"""Usage: graticule.py  ->  prints the printed 30-minute graticule intersections on the reference sheet.

The base map prints a faint grey line every 30 minutes of longitude and latitude. They are long
and thin, so each one is traced column by column (row by row) along its ridge, fitted robustly
(meridians as straight lines, parallels as parabolas: they sag), and the intersections are the
control points written to cp.json under "graticule". Only -1.5 to 0.0 degrees are used: the
-2.0 line coincides with the double neat-line frame, which does not trace cleanly, and the 50.0
and 48.5 parallels fall outside the cropped sheet."""
import cv2
import numpy as np
from sheets import REFERENCE, scan

# Where the lines are, roughly, on the 3900 x 2900 reference crop: (x at top, slope dx/dy).
MERIDIANS = {-1.5: (908, -0.0115), -1.0: (1760, -0.0059), -0.5: (2615, 0.0006), 0.0: (3467, 0.0069)}
PARALLELS = {49.5: 800, 49.0: 2112}


def ridge_map(image):
    grey = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    background = cv2.medianBlur(grey, 41).astype(np.float32)
    return cv2.GaussianBlur(background - grey.astype(np.float32), (0, 0), 1.2)


def _robust(points, degree):
    points = np.array(points, float)
    for _ in range(8):
        coefficients = np.polyfit(points[:, 0], points[:, 1], degree)
        residual = points[:, 1] - np.polyval(coefficients, points[:, 0])
        points = points[abs(residual) < max(1.5, 2 * np.median(abs(residual)))]
    return coefficients, len(points), float(np.std(residual[abs(residual) < max(1.5, 2 * np.median(abs(residual)))]))


def trace(ridge, start, slope, vertical, window=10):
    height, width = ridge.shape
    points = []
    for t in range(5, (height if vertical else width) - 5, 10):
        centre = start + slope * t
        candidates = np.arange(int(centre - window), int(centre + window) + 1)
        candidates = candidates[(candidates >= 0) & (candidates < (width if vertical else height))]
        profile = ridge[t - 2:t + 3, candidates].mean(0) if vertical else ridge[candidates, t - 2:t + 3].mean(1)
        if profile.max() > 6:
            points.append((t, candidates[profile.argmax()]))
    return _robust(points, 1 if vertical else 2)


def intersections(image):
    ridge = ridge_map(image)
    meridians = {lon: trace(ridge, x, s, True) for lon, (x, s) in MERIDIANS.items()}
    parallels = {lat: trace(ridge, y, 0.0, False) for lat, y in PARALLELS.items()}
    points = {}
    for lon, (m, m_n, m_sd) in meridians.items():
        for lat, (p, p_n, p_sd) in parallels.items():
            y = np.polyval(p, np.polyval(m, 1400))
            for _ in range(20):
                x = np.polyval(m, y)
                y = np.polyval(p, x)
            points[f'{lon:g} x {lat:g}'] = [lon, lat, round(float(x), 1), round(float(y), 1)]
    return points, meridians, parallels


if __name__ == '__main__':
    points, meridians, parallels = intersections(cv2.imread(scan(REFERENCE)))
    for lon, (_, n, sd) in meridians.items():
        print(f'meridian {lon:g}: {n} ridge points, scatter {sd:.2f} px')
    for lat, (_, n, sd) in parallels.items():
        print(f'parallel {lat:g}: {n} ridge points, scatter {sd:.2f} px')
    for name, p in points.items():
        print(name, p)
