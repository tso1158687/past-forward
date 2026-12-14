"""Usage: register.py [MMDD ...]  ->  reg/MMDD.json  (all 25 evenings when none are named)

Finds the affine transform taking reference-sheet pixels to the pixels of another evening's scan.
Every evening is the same printed base map with different hand-drawn ink on top, so only the
printed detail can be matched. The recipe:

1. High-pass the grey image (printed linework, lettering and coast stay; paper tint and scan
   brightness go) and blank everything that is black ink, which is hand-drawn and differs.
2. A coarse global shift from phase correlation of the reduced images.
3. Cut ink-free patches of the reference on a grid, find each one in the other scan by template
   matching around the coarse shift (sub-pixel by a parabola), and drop weak matches and patches
   that the other evening's ink lies on.
4. Solve an affine transform from the surviving patches, trimming outliers until all residuals
   are small. The result records how many patches survived and the residual in pixels."""
import json
import sys
import cv2
import numpy as np
from sheets import DATES, REFERENCE, here, scan

PATCH, STEP, SEARCH = 96, 110, 45  # patch size, grid step, search radius around the coarse shift
INK = 95  # grey level below which a pixel is hand-drawn black ink (printed linework is lighter)
MIN_SCORE = 0.55


def prepare(path):
    grey = cv2.imread(path, cv2.IMREAD_GRAYSCALE)
    ink = cv2.dilate((grey < INK).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    high = grey.astype(np.float32) - cv2.GaussianBlur(grey, (0, 0), 12).astype(np.float32)
    high[ink] = 0
    return high, ink


def coarse_shift(a, b):
    small = lambda x: cv2.resize(x, None, fx=0.25, fy=0.25, interpolation=cv2.INTER_AREA)
    window = cv2.createHanningWindow((a.shape[1] // 4, a.shape[0] // 4), cv2.CV_32F)
    (dx, dy), _ = cv2.phaseCorrelate(small(a), small(b), window)
    return dx * 4, dy * 4  # reference pixel p is at about p + (dx, dy) in the other scan


def reference_patches(high, ink):
    """Ink-free, textured patches of the reference on a regular grid."""
    height, width = high.shape
    margin = SEARCH + PATCH
    patches = []
    for y in range(margin, height - margin, STEP):
        for x in range(margin, width - margin, STEP):
            if ink[y:y + PATCH, x:x + PATCH].any():
                continue
            texture = high[y:y + PATCH, x:x + PATCH].std()
            if texture > 3.0:
                patches.append((texture, x, y))
    return [(x, y) for _, x, y in sorted(patches, reverse=True)]


def match_patch(high, ink, other_high, other_ink, x, y, shift):
    template = high[y:y + PATCH, x:x + PATCH]
    cx, cy = int(round(x + shift[0])), int(round(y + shift[1]))
    x0, y0 = cx - SEARCH, cy - SEARCH
    window = other_high[y0:y0 + PATCH + 2 * SEARCH, x0:x0 + PATCH + 2 * SEARCH]
    if window.shape[0] != PATCH + 2 * SEARCH or window.shape[1] != PATCH + 2 * SEARCH:
        return None
    score = cv2.matchTemplate(window, template, cv2.TM_CCOEFF_NORMED)
    _, best, _, (bx, by) = cv2.minMaxLoc(score)
    if best < MIN_SCORE or not (0 < bx < score.shape[1] - 1 and 0 < by < score.shape[0] - 1):
        return None
    if other_ink[y0 + by:y0 + by + PATCH, x0 + bx:x0 + bx + PATCH].mean() > 0.01:
        return None
    # Parabola through the peak and its neighbours gives the sub-pixel position.
    sub = []
    for left, mid, right in ((score[by, bx - 1], best, score[by, bx + 1]), (score[by - 1, bx], best, score[by + 1, bx])):
        denominator = left - 2 * mid + right
        sub.append(0.5 * (left - right) / denominator if denominator else 0.0)
    centre = PATCH / 2 - 0.5
    return (x + centre, y + centre), (x0 + bx + sub[0] + centre, y0 + by + sub[1] + centre), float(best)


def solve(pairs):
    """Affine transform from reference points to the other scan, trimming outliers."""
    src = np.float32([p[0] for p in pairs])
    dst = np.float32([p[1] for p in pairs])
    keep = np.ones(len(src), bool)
    for _ in range(10):
        a = np.hstack([src[keep], np.ones((keep.sum(), 1), np.float32)])
        matrix = np.linalg.lstsq(a, dst[keep], rcond=None)[0].T
        error = np.linalg.norm(src @ matrix[:, :2].T + matrix[:, 2] - dst, axis=1)
        limit = max(1.5, 2.5 * np.sqrt((error[keep] ** 2).mean()))
        new_keep = error < limit
        if (new_keep == keep).all() or new_keep.sum() < 10:
            break
        keep = new_keep
    return matrix, keep, error


def register(date, reference):
    high, ink = reference
    if date == REFERENCE:
        return {'date': date, 'matrix': [[1, 0, 0], [0, 1, 0]], 'patches': 0, 'inliers': 0, 'rms_px': 0.0, 'max_px': 0.0}
    other_high, other_ink = prepare(scan(date))
    shift = coarse_shift(high, other_high)
    pairs = [m for m in (match_patch(high, ink, other_high, other_ink, x, y, shift) for x, y in reference_patches(high, ink)) if m]
    if len(pairs) < 10:
        raise SystemExit(f'{date}: only {len(pairs)} patches matched')
    matrix, keep, error = solve(pairs)
    return {'date': date, 'matrix': matrix.tolist(), 'coarse_shift': [float(shift[0]), float(shift[1])], 'patches': len(pairs),
            'inliers': int(keep.sum()), 'rms_px': float(np.sqrt((error[keep] ** 2).mean())), 'max_px': float(error[keep].max())}


if __name__ == '__main__':
    reference = prepare(scan(REFERENCE))
    for date in sys.argv[1:] or DATES:
        result = register(date, reference)
        json.dump(result, open(here('reg', f'{date}.json'), 'w'), indent=1)
        m = np.array(result['matrix'])
        print(f"{date}  patches {result['patches']:3d}  inliers {result['inliers']:3d}  rms {result['rms_px']:.2f} px  max {result['max_px']:.2f} px"
              f"  shift ({m[0, 2]:+.1f}, {m[1, 2]:+.1f})  scale {np.sqrt(abs(np.linalg.det(m[:, :2]))):.4f}")
