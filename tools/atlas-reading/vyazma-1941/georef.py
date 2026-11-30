"""pixel = f(longitude, latitude) on the reference sheet, from the control points in cp.json.

The sheet is a double page. South of the fold a quadratic in longitude and latitude fits the town
symbols. North of the fold the page curves into the binding, so the scan is squeezed towards the
fold; there the southern model is corrected with an affine fit to the towns on that side."""
import json
import numpy as np
from sheets import here

_cp = json.load(open(here('cp.json')))
FOLD_Y = _cp['fold_y']


def _design(lon, lat):
    u, v = np.asarray(lon, float) - 35.0, np.asarray(lat, float) - 54.0
    return np.stack([np.ones_like(u), u, v, u * u, u * v, v * v], -1)


def _fit_south(points):
    a = _design([p[0] for p in points], [p[1] for p in points])
    xy = np.array([[p[2], p[3]] for p in points], float)
    return np.linalg.lstsq(a, xy, rcond=None)[0]


def _north_design(xy):
    x, y = xy[..., 0], xy[..., 1]
    a = np.stack([np.ones_like(x), x, y], -1)
    return a, a


def _fit_north(points, south):
    predicted = _design([p[0] for p in points], [p[1] for p in points]) @ south
    ax, ay = _north_design(predicted)
    return (np.linalg.lstsq(ax, np.array([p[2] for p in points], float), rcond=None)[0],
            np.linalg.lstsq(ay, np.array([p[3] for p in points], float), rcond=None)[0])


SOUTH_POINTS = list(_cp['south'].values())
NORTH_POINTS = list(_cp['north'].values())
_south = _fit_south(SOUTH_POINTS)
_north_x, _north_y = _fit_north(NORTH_POINTS, _south)


_other = json.load(open(here('cp105.json')))['points']
OTHER_POINTS = list(_other.values())
_other_model = _fit_south(OTHER_POINTS)


def other_base_px(lon, lat):
    """Pixel of a place on sheet 105, which has its own base map and its own town symbols."""
    return _design(lon, lat) @ _other_model


def south_px(lon, lat):
    return _design(lon, lat) @ _south


def north_px(lon, lat):
    ax, ay = _north_design(south_px(lon, lat))
    return np.stack([ax @ _north_x, ay @ _north_y], -1)


def to_px(lon, lat):
    """Reference-sheet pixel of a place, and which side of the fold it falls on.

    A strip of ground about 15 km deep is hidden in the binding: the southern model puts it above
    the fold and the northern one below. Such a place is reported on the fold line, side 'fold'."""
    s = south_px(lon, lat)
    if s[1] >= FOLD_Y:
        return float(s[0]), float(s[1]), 'south'
    n = north_px(lon, lat)
    if n[1] < FOLD_Y:
        return float(n[0]), float(n[1]), 'north'
    return float(n[0]), float(FOLD_Y), 'fold'


def to_lonlat(x, y):
    """The place at a reference-sheet pixel, by Newton iteration on the model for its side."""
    model = north_px if y < FOLD_Y else south_px
    lon, lat = 35.0, 54.0 if y >= FOLD_Y else 57.0
    for _ in range(40):
        p, e = model(lon, lat), 1e-4
        jac = np.array([(model(lon + e, lat) - p) / e, (model(lon, lat + e) - p) / e]).T
        step = np.linalg.solve(jac, np.array([x, y]) - p)
        lon, lat = lon + step[0], lat + step[1]
        if abs(step).max() < 1e-9:
            break
    return float(lon), float(lat)


def residuals():
    """Fit and leave-one-out errors in pixels and kilometres, for the research document."""
    km_per_px = 0.2235
    out = {}
    for side, points in (('south', SOUTH_POINTS), ('north', NORTH_POINTS), ('sheet 105', OTHER_POINTS)):
        model = {'south': south_px, 'north': north_px, 'sheet 105': other_base_px}[side]
        fit = np.array([model(p[0], p[1]) - p[2:4] for p in points])
        loo = []
        for i, p in enumerate(points):
            rest = points[:i] + points[i + 1:]
            if side != 'north':
                q = _design(p[0], p[1]) @ _fit_south(rest)
            else:
                nx, ny = _fit_north(rest, _south)
                ax, ay = _north_design(south_px(p[0], p[1]))
                q = np.array([ax @ nx, ay @ ny])
            loo.append(q - p[2:4])
        loo = np.array(loo)
        rms = lambda a: float(np.sqrt((a ** 2).sum(1).mean()))
        out[side] = {'points': len(points), 'fit_rms_px': rms(fit), 'fit_max_px': float(np.abs(fit).max()),
                     'loo_rms_px': rms(loo), 'fit_rms_km': rms(fit) * km_per_px, 'loo_rms_km': rms(loo) * km_per_px}
    return out


if __name__ == '__main__':
    for side, stats in residuals().items():
        print(side, {k: round(v, 1) for k, v in stats.items()})
    names = {**_cp['south'], **_cp['north']}
    worst = sorted(((np.hypot(*(np.array(to_px(v[0], v[1])[:2]) - v[2:4])), n) for n, v in names.items()), reverse=True)[:6]
    print('largest:', [(n, round(float(d), 1)) for d, n in worst])
