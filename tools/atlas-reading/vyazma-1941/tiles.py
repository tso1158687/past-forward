"""Usage: tiles.py N...  ->  $ATLAS_WORK/tiles/MMDD-<tile>.jpg

Reading tiles with a longitude/latitude graticule. They are cut from sheets resampled into the
reference frame, so the same pixel is the same place on every evening."""
import sys
import cv2
import numpy as np
from frame import sheet_in_ref
from georef import FOLD_Y, to_px
from sheets import DATES, work

# Top-left corners in reference pixels. Neighbours overlap by about 100 pixels.
TILES = {'NW': (300, 620), 'NE': (1450, 620), 'CW': (300, 1650), 'CE': (1450, 1650), 'SW': (300, 2680), 'SE': (1450, 2680)}
TILE_WIDTH, TILE_HEIGHT, SCALE = 1250, 1100, 1.25
GRID = (60, 200, 60)  # BGR: a green the map does not use
LABEL = (0, 110, 0)
LONGITUDES = np.arange(28.0, 42.01, 0.5)
LATITUDES = np.arange(50.0, 58.51, 0.5)
STEP = 0.02


def _runs(places):
    """Reference pixels along a graticule line, cut where the line crosses the fold in the page."""
    runs, current, side = [], [], None
    for lon, lat in places:
        x, y, here = to_px(lon, lat)
        if here == 'fold' or here != side:
            if len(current) > 1:
                runs.append(current)
            current, side = [], None if here == 'fold' else here
        if here != 'fold':
            current.append((x, y))
    if len(current) > 1:
        runs.append(current)
    return runs


def graticule_lines():
    lines = []
    for lon in LONGITUDES:
        lines.append((f'{lon:g}E', lon % 1 == 0, _runs([(lon, lat) for lat in np.arange(50.0, 58.51, STEP)])))
    for lat in LATITUDES:
        lines.append((f'{lat:g}N', lat % 1 == 0, _runs([(lon, lat) for lon in np.arange(28.0, 42.01, STEP)])))
    return lines


_lines = graticule_lines()


def draw_graticule(image, x0, y0, scale):
    """Lines every 0.5 degrees, with labels where they leave the tile. The fold is marked in grey."""
    out, layer = image.copy(), image.copy()
    height, width = out.shape[:2]
    labels = []
    for text, whole, runs in _lines:
        for run in runs:
            points = np.int32(np.round((np.array(run) - (x0, y0)) * scale))
            inside = (points[:, 0] >= 0) & (points[:, 0] < width) & (points[:, 1] >= 0) & (points[:, 1] < height)
            if not inside.any():
                continue
            cv2.polylines(layer, [points], False, GRID, 2 if whole else 1, cv2.LINE_AA)
            visible = points[inside]
            labels += [(text, visible[0]), (text, visible[-1])]
    fold = int(round((FOLD_Y - y0) * scale))
    if 0 <= fold < height:
        for x in range(0, width, 24):
            cv2.line(layer, (x, fold), (x + 12, fold), (120, 120, 120), 2)
    out = cv2.addWeighted(layer, 0.55, out, 0.45, 0)
    for text, (x, y) in labels:
        (text_width, text_height), _ = cv2.getTextSize(text, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
        x = int(min(max(x + 3, 2), width - text_width - 2))
        y = int(min(max(y - 3, text_height + 2), height - 3))
        cv2.rectangle(out, (x - 2, y - text_height - 2), (x + text_width + 2, y + 3), (255, 255, 255), -1)
        cv2.putText(out, text, (x, y), cv2.FONT_HERSHEY_SIMPLEX, 0.5, LABEL, 1, cv2.LINE_AA)
    return out


def cut(n, x0, y0, width, height, scale, extra=None):
    sheet = sheet_in_ref(n)
    x0, y0 = max(int(x0), 0), max(int(y0), 0)
    image = cv2.resize(sheet[y0:y0 + height, x0:x0 + width], None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)
    if extra:
        extra(image, x0, y0, scale)
    return draw_graticule(image, x0, y0, scale)


def tile(n, name, extra=None):
    return cut(n, *TILES[name], TILE_WIDTH, TILE_HEIGHT, SCALE, extra)


def draw_lines(lines):
    """An overlay for cut(): lines is a list of (points [[lon, lat], ...], BGR colour, closed)."""
    def overlay(image, x0, y0, scale):
        for places, colour, closed in lines:
            points = np.int32([[(to_px(lon, lat)[0] - x0) * scale, (to_px(lon, lat)[1] - y0) * scale] for lon, lat in places])
            cv2.polylines(image, [points], closed, colour, 3, cv2.LINE_AA)
            for point in points:
                cv2.circle(image, tuple(int(v) for v in point), 5, colour, -1)
    return overlay


if __name__ == '__main__':
    for n in map(int, sys.argv[1:]):
        for name in TILES:
            cv2.imwrite(work('tiles', f'{DATES[n]}-{name}.jpg'), tile(n, name), [cv2.IMWRITE_JPEG_QUALITY, 90])
        print(n, DATES[n], 'ok')
