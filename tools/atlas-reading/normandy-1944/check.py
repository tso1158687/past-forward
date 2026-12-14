"""Usage: check.py MMDD  ->  $ATLAS_WORK/check/MMDD.jpg

Independent test of the georeferencing. The towns under "check" in cp.json were not used in the
fit. Each is drawn as a cross where georef.py (and, for other evenings, reg/MMDD.json) puts it, on
a 4x enlargement; the cross is open in the middle so the printed town symbol stays visible. For
the reference sheet it also prints how far the model is from the symbol position read by eye."""
import json
import sys
import cv2
import numpy as np
import georef
from sheets import REFERENCE, here, scan, work

HALF, SCALE, COLUMNS = 60, 4, 4
INK = 95  # grey level below which a pixel is hand-drawn ink (as in register.py)


def to_sheet(date, x, y):
    m = np.array(json.load(open(here('reg', f'{date}.json')))['matrix'])
    return m[:, :2] @ (x, y) + m[:, 2]


def render(date):
    image = cv2.imread(scan(date))
    pad = cv2.copyMakeBorder(image, HALF, 2 * HALF, HALF, 2 * HALF, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    cp = json.load(open(here('cp.json')))['check']
    tiles = []
    for name, (lon, lat, sx, sy) in cp.items():
        x, y = to_sheet(date, *georef.to_px(lon, lat))
        xi, yi = int(round(x)), int(round(y))
        tile = cv2.resize(pad[yi:yi + 2 * HALF, xi:xi + 2 * HALF], None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_CUBIC)
        c, gap = HALF * SCALE, 12
        red = (0, 0, 255)
        for p, q in (((c - gap - 40, c), (c - gap, c)), ((c + gap, c), (c + gap + 40, c)), ((c, c - gap - 40), (c, c - gap)), ((c, c + gap), (c, c + gap + 40))):
            cv2.line(tile, p, q, red, 1, cv2.LINE_AA)
        cv2.putText(tile, f'{date} {name}', (6, tile.shape[0] - 8), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 0, 200), 1, cv2.LINE_AA)
        # 10-pixel ticks along the edges, for reading the offset of the symbol from the cross.
        for k in range(-HALF + 10, HALF, 10):
            for a, b in (((c + k * SCALE, 0), (c + k * SCALE, 10)), ((0, c + k * SCALE), (10, c + k * SCALE))):
                cv2.line(tile, a, b, red, 1)
        tiles.append(tile)
    while len(tiles) % COLUMNS:
        tiles.append(np.full_like(tiles[0], 255))
    return np.vstack([np.hstack(tiles[i:i + COLUMNS]) for i in range(0, len(tiles), COLUMNS)])


def symbol_on_sheet(date, sx, sy, patch=21, search=12):
    """Where the town symbol read at (sx, sy) on the reference sits on another evening's scan.

    The symbol's surroundings on the reference are cut out and matched on the other scan near the
    registered position; None when the other evening's ink covers it or the match is weak."""
    ref = cv2.cvtColor(cv2.imread(scan(REFERENCE)), cv2.COLOR_BGR2GRAY)
    other = cv2.cvtColor(cv2.imread(scan(date)), cv2.COLOR_BGR2GRAY)
    ex, ey = to_sheet(date, sx, sy)
    ix, iy, jx, jy = int(round(sx)), int(round(sy)), int(round(ex)), int(round(ey))
    template = ref[iy - patch:iy + patch + 1, ix - patch:ix + patch + 1]
    window = other[jy - patch - search:jy + patch + search + 1, jx - patch - search:jx + patch + search + 1]
    if template.min() < INK or window.min() < INK:
        return None
    score = cv2.matchTemplate(window, template, cv2.TM_CCOEFF_NORMED)
    _, best, _, (bx, by) = cv2.minMaxLoc(score)
    return (jx - search + bx, jy - search + by, best) if best > 0.6 else None


if __name__ == '__main__':
    date = sys.argv[1]
    out = work('check', f'{date}.jpg')
    cv2.imwrite(out, render(date), [cv2.IMWRITE_JPEG_QUALITY, 90])
    print('wrote', out)
    if date == REFERENCE:
        cp = json.load(open(here('cp.json')))['check']
        km = []
        for name, (lon, lat, sx, sy) in cp.items():
            px = georef.to_px(lon, lat)
            d = georef.km_error(lon, lat, px[0] - sx, px[1] - sy)
            km.append(d)
            print(f'{name:22s} off by {np.hypot(px[0] - sx, px[1] - sy):5.1f} px  {d:4.2f} km')
        print(f'median {np.median(km):.2f} km, mean {np.mean(km):.2f}, max {max(km):.2f}, {len(km)} towns')
    else:
        cp = json.load(open(here('cp.json')))['check']
        km = []
        for name, (lon, lat, sx, sy) in cp.items():
            found = symbol_on_sheet(date, sx, sy)
            if found is None:
                print(f'{name:22s} symbol covered by ink or no match')
                continue
            px = to_sheet(date, *georef.to_px(lon, lat))
            d = georef.km_error(lon, lat, *(np.array(px) - found[:2]))
            km.append(d)
            print(f'{name:22s} off by {np.hypot(*(np.array(px) - found[:2])):5.1f} px  {d:4.2f} km  (match {found[2]:.2f})')
        print(f'median {np.median(km):.2f} km, mean {np.mean(km):.2f}, max {max(km):.2f}, {len(km)} towns')
