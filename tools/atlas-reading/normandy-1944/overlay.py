"""Usage: overlay.py MMDD OUT.jpg [READER ...] [--box WEST SOUTH EAST NORTH] [--final] [--no-units]

Draws what was read back onto that evening's sheet, to see whether a reading follows the ink:
each reader's fronts as a thin coloured line with a dot at every point read, and each unit symbol
as a small ring where the reader put it (at the dot of its staff if it has one), with the label
beside it. Group A is drawn in red, group B in blue; with --final the arbitrated evening of
final.json is drawn in green. Without READER, every reader who read that evening is drawn.

--box cuts out a part of the sheet (degrees) and enlarges it; without it the whole chapter window
is drawn, reduced to 1900 pixels across."""
import glob
import json
import os
import sys
import cv2
import numpy as np
import georef
from frame import sheet_in_ref
from sheets import EAST, NORTH, SOUTH, WEST, here

COLOURS = {'A': (40, 40, 230), 'B': (230, 110, 30), 'F': (40, 170, 40)}  # BGR


def readings(date):
    found = {}
    for path in sorted(glob.glob(here('read', '*.json'))):
        data = json.load(open(path, encoding='utf-8'))
        if date in data:
            found[os.path.basename(path)[:-5]] = data[date]
    return found


def main():
    arguments = sys.argv[1:]
    box = (WEST, SOUTH, EAST, NORTH)
    if '--box' in arguments:
        i = arguments.index('--box')
        box = tuple(float(v) for v in arguments[i + 1:i + 5])
        del arguments[i:i + 5]
    with_final = '--final' in arguments
    with_units = '--no-units' not in arguments
    arguments = [a for a in arguments if not a.startswith('--')]
    date, out, wanted = arguments[0], arguments[1], arguments[2:]

    west, south, east, north = box
    corners = np.array([georef.to_px(lon, lat) for lon in (west, east) for lat in (south, north)])
    x0, y0 = np.floor(corners.min(axis=0)).astype(int)
    x1, y1 = np.ceil(corners.max(axis=0)).astype(int)
    sheet = sheet_in_ref(date)
    x0, y0 = max(x0, 0), max(y0, 0)
    x1, y1 = min(x1, sheet.shape[1]), min(y1, sheet.shape[0])
    scale = 1900 / (x1 - x0)
    image = cv2.resize(sheet[y0:y1, x0:x1], None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA if scale < 1 else cv2.INTER_CUBIC)

    def at(point):
        x, y = georef.to_px(point[0], point[1])
        return int(round((x - x0) * scale)), int(round((y - y0) * scale))

    drawn = {name: reading for name, reading in readings(date).items() if not wanted or name in wanted}
    layers = [(name, COLOURS[name[0]], reading.get('front', []), reading.get('units', [])) for name, reading in drawn.items()]
    if with_final:
        final = json.load(open(here('final.json'), encoding='utf-8'))
        evening = next(e for e in final['evenings'] if e['date'][5:].replace('-', '') == date)
        fronts = [{'points': f['points']} for f in evening.get('fronts', [])] + [{'points': r['points'] + r['points'][:1]} for r in evening.get('rings', [])]
        layers.append(('final', COLOURS['F'], fronts, []))
    for name, colour, fronts, units in layers:
        for front in fronts:
            points = np.int32([at(p) for p in front.get('points', [])])
            if len(points) > 1:
                cv2.polylines(image, [points], False, colour, 2, cv2.LINE_AA)
            for p in points:
                cv2.circle(image, tuple(int(v) for v in p), 3, colour, -1, cv2.LINE_AA)
        if not with_units:
            continue
        for unit in units:
            place = unit.get('dot') or unit.get('box')
            if not place:
                continue
            x, y = at(place)
            cv2.circle(image, (x, y), 9, colour, 2, cv2.LINE_AA)
            cv2.putText(image, str(unit.get('label', ''))[:14], (x + 11, y + (4 if name[0] == 'A' else 18)), cv2.FONT_HERSHEY_SIMPLEX, 0.45, colour, 1, cv2.LINE_AA)
    cv2.putText(image, f'{date}  ' + '  '.join(name for name, *_ in layers), (10, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 0), 2, cv2.LINE_AA)
    cv2.imwrite(out, image, [cv2.IMWRITE_JPEG_QUALITY, 88])
    print('wrote', out, image.shape[1], 'x', image.shape[0])


if __name__ == '__main__':
    main()
