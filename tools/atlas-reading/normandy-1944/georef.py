"""pixel = f(longitude, latitude) on the reference sheet, from the control points in cp.json.

The base map is a conical orthomorphic projection. Over this 2.25 x 1.1 degree window it is close
to linear, but the parallels visibly sag (about 15 px across the sheet), so the model is a
quadratic in longitude and latitude. The control points are the printed graticule intersections
and about fifty town symbols; towns whose symbol the base map itself draws too far from the real
place are listed under "excluded" in cp.json and left out of the fit."""
import json
import numpy as np
from sheets import REFERENCE, here

_cp = json.load(open(here('cp.json')))
GRATICULE = _cp['graticule']
TOWNS = _cp['towns']
EXCLUDED = _cp.get('excluded', {})
LON0, LAT0 = -0.9, 49.4  # centre of the window; keeps the quadratic well conditioned
KM_PER_DEG_LAT = 111.2


def _design(lon, lat, order=2):
    u, v = np.asarray(lon, float) - LON0, np.asarray(lat, float) - LAT0
    cols = [np.ones_like(u), u, v]
    if order >= 2:
        cols += [u * u, u * v, v * v]
    return np.stack(cols, -1)


def _fit(points, order=2):
    a = _design([p[0] for p in points], [p[1] for p in points], order)
    xy = np.array([[p[2], p[3]] for p in points], float)
    return np.linalg.lstsq(a, xy, rcond=None)[0]


POINTS = list(GRATICULE.values()) + list(TOWNS.values())
NAMES = list(GRATICULE) + list(TOWNS)
_model = _fit(POINTS)


def to_px(lon, lat):
    """Reference-sheet pixel of a place. Accepts scalars or arrays."""
    return _design(lon, lat) @ _model


def to_lonlat(x, y):
    """The place at a reference-sheet pixel, by Newton iteration on the model."""
    lon, lat = LON0, LAT0
    for _ in range(40):
        p, e = to_px(lon, lat), 1e-5
        jac = np.array([(to_px(lon + e, lat) - p) / e, (to_px(lon, lat + e) - p) / e]).T
        step = np.linalg.solve(jac, np.array([x, y]) - p)
        lon, lat = lon + step[0], lat + step[1]
        if abs(step).max() < 1e-10:
            break
    return float(lon), float(lat)


def km_error(lon, lat, dx, dy):
    """Length in kilometres of a pixel displacement (dx, dy) made at this place."""
    e = 1e-5
    p = to_px(lon, lat)
    jac = np.array([(to_px(lon + e, lat) - p) / e, (to_px(lon, lat + e) - p) / e]).T
    d_lon, d_lat = np.linalg.solve(jac, [dx, dy])
    return float(np.hypot(d_lon * KM_PER_DEG_LAT * np.cos(np.radians(lat)), d_lat * KM_PER_DEG_LAT))


def km_per_px(lon=-0.9, lat=49.4):
    return km_error(lon, lat, 1.0, 0.0)


def residuals(points=POINTS, names=NAMES, order=2):
    """Per point: (name, fit error km, leave-one-out error km), the latter refitting without it."""
    rows = []
    for i, (name, p) in enumerate(zip(names, points)):
        fit = to_px(p[0], p[1]) - p[2:4] if order == 2 else _design(p[0], p[1], order) @ _fit(points, order) - p[2:4]
        rest = points[:i] + points[i + 1:]
        loo = _design(p[0], p[1], order) @ _fit(rest, order) - p[2:4]
        rows.append((name, km_error(p[0], p[1], *fit), km_error(p[0], p[1], *loo)))
    return rows


def summary(rows):
    fit = np.array([r[1] for r in rows])
    loo = np.array([r[2] for r in rows])
    return {'points': len(rows), 'fit_rms_km': float(np.sqrt((fit ** 2).mean())), 'fit_max_km': float(fit.max()),
            'loo_rms_km': float(np.sqrt((loo ** 2).mean())), 'loo_max_km': float(loo.max())}


if __name__ == '__main__':
    print(f'{len(GRATICULE)} graticule intersections, {len(TOWNS)} towns; about {km_per_px():.4f} km per pixel')
    for order, label in ((1, 'affine'), (2, 'quadratic (used)')):
        rows = residuals(order=order)
        print(label, {k: round(v, 3) if isinstance(v, float) else v for k, v in summary(rows).items()})
    rows = residuals()
    print('\npoint                              fit km   leave-one-out km')
    for name, fit, loo in sorted(rows, key=lambda r: -r[1]):
        print(f'{name:34s} {fit:6.2f}   {loo:6.2f}')
    for name, (lon, lat, x, y, why) in EXCLUDED.items():
        p = to_px(lon, lat)
        print(f'excluded {name}: {km_error(lon, lat, *(p - (x, y))):.2f} km off  ({why})')
