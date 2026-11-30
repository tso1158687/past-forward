"""Usage: register.py N...  ->  reg/N.json

Finds the affine transforms taking sheet N's pixels to the reference sheet's. The printed base
map is the same on every sheet; only the scan differs. The pages north and south of the fold are
matched separately, because each sheet lies a little differently in the binding.

Sheet 105 has a different base map and cannot be matched this way; frame.py places it through
its own control points instead."""
import json
import sys
import cv2
import numpy as np
from georef import FOLD_Y
from sheets import OTHER_BASE, REFERENCE, here, work

MARGIN = 40  # pixels either side of the fold left out of the matching
SAME_PLACE = 160  # how far a place can sit from its reference position on another sheet


def load(n):
    image = cv2.imread(work('full', f'{n}.jpg'))
    if image is None:
        raise SystemExit(f'full/{n}.jpg is missing: run fetch.sh {n}')
    return image


def base_map(image):
    # Contrast-equalised grey: the blue and red overprint differs from sheet to sheet, the base does not.
    return cv2.createCLAHE(2.0, (8, 8)).apply(cv2.cvtColor(image, cv2.COLOR_BGR2GRAY))


def match(reference, sheet, y0, y1, slack=SAME_PLACE):
    a = reference[y0:y1]
    b0 = max(y0 - slack, 0)
    b = sheet[b0:y1 + slack]
    sift = cv2.SIFT_create(14000)
    ka, da = sift.detectAndCompute(a, None)
    kb, db = sift.detectAndCompute(b, None)
    pairs = cv2.BFMatcher().knnMatch(db, da, k=2)
    good = [p for p, q in pairs if p.distance < 0.7 * q.distance]
    src = np.float32([kb[g.queryIdx].pt for g in good]) + [0, b0]
    dst = np.float32([ka[g.trainIdx].pt for g in good]) + [0, y0]
    matrix, inliers = cv2.estimateAffine2D(src, dst, method=cv2.RANSAC, ransacReprojThreshold=3.0)
    inliers = inliers.ravel().astype(bool)
    error = np.linalg.norm((src[inliers] @ matrix[:, :2].T + matrix[:, 2]) - dst[inliers], axis=1)
    return {'matrix': matrix.tolist(), 'matches': len(good), 'inliers': int(inliers.sum()),
            'rms_px': float(np.sqrt((error ** 2).mean()))}


def register(n):
    reference, sheet = load(REFERENCE), load(n)
    size = [reference.shape[1], reference.shape[0]]
    if n == REFERENCE:
        same = {'matrix': [[1, 0, 0], [0, 1, 0]], 'matches': 0, 'inliers': 0, 'rms_px': 0.0}
        return {'sheet': n, 'size': size, 'south': same, 'north': same}
    a, b = base_map(reference), base_map(sheet)
    return {'sheet': n, 'size': size,
            'south': match(a, b, FOLD_Y + MARGIN, reference.shape[0]),
            'north': match(a, b, 0, FOLD_Y - MARGIN)}


if __name__ == '__main__':
    for n in map(int, sys.argv[1:]):
        if n in OTHER_BASE:
            print(n, 'has its own base map: nothing to register')
            continue
        result = register(n)
        json.dump(result, open(here('reg', f'{n}.json'), 'w'))
        print(n, *(f"{side}: {result[side]['inliers']}/{result[side]['matches']} rms {result[side]['rms_px']:.2f}" for side in ('south', 'north')))
