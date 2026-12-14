"""Usage: zoom.py MMDD LON LAT OUT.jpg [SCALE]

An enlargement (3x unless SCALE is given) about 440 x 360 reference pixels, 19 x 15 km, centred on
LON/LAT, cut from that evening's scan, with a graticule every 0.01 degree (labelled every 0.05).
For looking at the detail of a symbol while deciding what a reader saw."""
import sys
import cv2
import georef
from tiles import cut

WIDTH, HEIGHT = 440, 360

if __name__ == '__main__':
    date, lon, lat, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
    scale = float(sys.argv[5]) if len(sys.argv) > 5 else 3.0
    x, y = georef.to_px(lon, lat)
    image = cut(date, x - WIDTH / 2, y - HEIGHT / 2, WIDTH, HEIGHT, scale, step=0.01, strong=0.05, label_step=0.05)
    cv2.imwrite(out, image, [cv2.IMWRITE_JPEG_QUALITY, 90])
    print('wrote', out)
