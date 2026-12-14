"""Usage: tiles.py [MMDD ...]  ->  $ATLAS_WORK/tiles/MMDD/<tile>.jpg and overview.jpg

Reading tiles with a longitude/latitude graticule. They are cut from the scans resampled into the
reference frame, at the scan's own resolution, so the same pixel is the same place on every
evening. A tile is about 1100 x 960 pixels (about 47 x 41 km); neighbours overlap by 12 to 15 %.
Tiles that lie entirely over open sea are not made.

The graticule is a thin, translucent red line every 0.05 degrees (a little stronger at each 0.1),
so the black hand-drawn lines underneath stay visible; every 0.1 degree is labelled where the line
leaves the tile. Names run A (north) to C (south) and 1 (west) to 4 (east)."""
import os
import sys
import cv2
import numpy as np
import georef
from frame import sheet_in_ref
from sheets import DATES, EAST, NORTH, SOUTH, WEST, work

TILE_W, TILE_H = 1100, 960
RED = (40, 40, 235)  # BGR
LABEL = (20, 20, 170)
# The northern edge of the land, generously (degrees): beyond it only sea, so no tiles.
SEA_EDGE = [(-2.0, 49.80), (-1.25, 49.80), (-1.2, 49.62), (-1.1, 49.44), (-0.8, 49.42), (-0.5, 49.38), (-0.3, 49.34), (0.0, 49.40),
            (0.05, 49.52), (0.1, 49.56), (0.25, 49.85)]


def window_px():
    """The chapter's window in reference pixels: (x0, y0, x1, y1), clipped to the sheet."""
    corners = np.array([georef.to_px(lon, lat) for lon in (WEST, EAST) for lat in (SOUTH, NORTH)])
    return 0, 0, 3900, int(min(corners[:, 1].max(), 2900))


def is_land(x, y):
    lon, lat = georef.to_lonlat(x, y)
    edge = np.interp(lon, *zip(*SEA_EDGE))
    return lat <= edge


def tile_origins():
    x0, y0, x1, y1 = window_px()
    columns = [round(x0 + i * (x1 - x0 - TILE_W) / 3) for i in range(4)]
    rows = [round(y0 + j * (y1 - y0 - TILE_H) / 2) for j in range(3)]
    tiles = {}
    for j, y in enumerate(rows):
        for i, x in enumerate(columns):
            samples = [(x + a * TILE_W / 4, y + b * TILE_H / 4) for a in range(5) for b in range(5)]
            if any(is_land(*s) for s in samples):
                tiles['ABC'[j] + str(i + 1)] = (x, y)
    return tiles


def _decimals(step):
    return 2 if step < 0.1 else 1


def draw_graticule(image, x0, y0, scale, step, strong, label_step, thickness=1):
    """Lines every `step` degrees; every `strong` degrees stronger; labels every `label_step`."""
    height, width = image.shape[:2]
    layer = image.copy()
    labels = []
    lon_a, lat_a = georef.to_lonlat(x0, y0 + 0)  # only used to bound the range of lines
    corners = [georef.to_lonlat(x0 + a * width / scale, y0 + b * height / scale) for a in (0, 1) for b in (0, 1)]
    lons = [c[0] for c in corners]
    lats = [c[1] for c in corners]
    lines = []
    for k in range(int(np.floor(min(lons) / step)), int(np.ceil(max(lons) / step)) + 1):
        lon = k * step
        lines.append(('lon', lon, np.array([georef.to_px(lon, lat) for lat in np.linspace(min(lats) - 0.02, max(lats) + 0.02, 40)])))
    for k in range(int(np.floor(min(lats) / step)), int(np.ceil(max(lats) / step)) + 1):
        lat = k * step
        lines.append(('lat', lat, np.array([georef.to_px(lon, lat) for lon in np.linspace(min(lons) - 0.02, max(lons) + 0.02, 40)])))
    for kind, value, points in lines:
        pixels = np.int32(np.round((points - (x0, y0)) * scale))
        whole = abs(value / strong - round(value / strong)) < 1e-6
        cv2.polylines(layer, [pixels], False, RED, thickness + (1 if whole else 0), cv2.LINE_AA)
        if abs(value / label_step - round(value / label_step)) < 1e-6:
            labels.append((kind, value, pixels))
    out = cv2.addWeighted(layer, 0.5, image, 0.5, 0)
    font = cv2.FONT_HERSHEY_SIMPLEX
    for kind, value, pixels in labels:
        text = f'{value:.{_decimals(label_step)}f}'
        (tw, th), _ = cv2.getTextSize(text, font, 0.4, 1)
        # Where the line crosses the tile edge: put the label just inside, at both ends.
        inside = (pixels[:, 0] >= 0) & (pixels[:, 0] < width) & (pixels[:, 1] >= 0) & (pixels[:, 1] < height)
        if not inside.any():
            continue
        ends = pixels[inside][[0, -1]]
        for end in ends:
            x, y = int(end[0]), int(end[1])
            if kind == 'lon':
                x = min(max(x - tw // 2, 2), width - tw - 2)
                y = th + 4 if y < height / 2 else height - 5
            else:
                y = min(max(y + th // 2, th + 2), height - 3)
                x = 3 if x < width / 2 else width - tw - 4
            cv2.rectangle(out, (x - 2, y - th - 2), (x + tw + 2, y + 3), (255, 255, 255), -1)
            cv2.putText(out, text, (x, y), font, 0.4, LABEL, 1, cv2.LINE_AA)
    return out


def caption(image, text):
    (tw, th), _ = cv2.getTextSize(text, cv2.FONT_HERSHEY_SIMPLEX, 0.55, 1)
    cv2.rectangle(image, (0, 0), (tw + 12, th + 14), (255, 255, 255), -1)
    cv2.putText(image, text, (6, th + 6), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 0, 0), 1, cv2.LINE_AA)


def cut(date, x0, y0, width, height, scale=1.0, step=0.05, strong=0.1, label_step=0.1):
    sheet = sheet_in_ref(date)
    pad = cv2.copyMakeBorder(sheet, 0, height, 0, width, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    part = pad[int(y0):int(y0) + height, int(x0):int(x0) + width]
    if scale != 1.0:
        part = cv2.resize(part, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)
    return draw_graticule(part, int(x0), int(y0), scale, step, strong, label_step)


def overview(date, tiles):
    sheet = sheet_in_ref(date)
    x0, y0, x1, y1 = window_px()
    scale = 1900 / (x1 - x0)
    small = cv2.resize(sheet[y0:y1, x0:x1], None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    image = draw_graticule(small, x0, y0, scale, 0.5, 0.5, 0.5, thickness=1)
    for name, (x, y) in tiles.items():
        a, b = (int((x - x0) * scale), int((y - y0) * scale)), (int((x + TILE_W - x0) * scale), int((y + TILE_H - y0) * scale))
        cv2.rectangle(image, a, b, (200, 90, 0), 2)
        cv2.putText(image, name, (a[0] + 8, b[1] - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (200, 90, 0), 2, cv2.LINE_AA)
    caption(image, f'{date}  overview, tiles outlined')
    return image


def render(date):
    tiles = tile_origins()
    folder = os.path.dirname(work('tiles', date, 'x'))
    for name, (x, y) in tiles.items():
        image = cut(date, x, y, TILE_W, TILE_H)
        caption(image, f'{date}  {name}')
        cv2.imwrite(os.path.join(folder, f'{name}.jpg'), image, [cv2.IMWRITE_JPEG_QUALITY, 90])
    cv2.imwrite(os.path.join(folder, 'overview.jpg'), overview(date, tiles), [cv2.IMWRITE_JPEG_QUALITY, 88])
    return tiles


if __name__ == '__main__':
    for date in sys.argv[1:] or DATES:
        print(date, len(render(date)), 'tiles + overview')
