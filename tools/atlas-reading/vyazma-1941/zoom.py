"""Usage: zoom.py MMDD LON LAT OUT.jpg

A 3x enlargement about 1.5 degrees of longitude wide, centred on LON/LAT, cut from that evening's
sheet, with the same 0.5-degree graticule as the reading tiles."""
import sys
import cv2
from georef import to_px
from sheets import SHEET_OF
from tiles import cut

WIDTH, HEIGHT, SCALE = 440, 360, 3.0

if __name__ == '__main__':
    date, lon, lat, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
    x, y, _ = to_px(lon, lat)
    cv2.imwrite(out, cut(SHEET_OF[date], x - WIDTH / 2, y - HEIGHT / 2, WIDTH, HEIGHT, SCALE), [cv2.IMWRITE_JPEG_QUALITY, 90])
    print('wrote', out)
