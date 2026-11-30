"""Sheets resampled into the reference frame, so the same pixel is the same place on every sheet."""
import json
import cv2
import numpy as np
import georef
from georef import FOLD_Y
from sheets import OTHER_BASE, here, work

_cache = {}
WHITE = (255, 255, 255)


def _registered(n):
    """A sheet printed on the reference base map: one affine transform for each side of the fold."""
    reg = json.load(open(here('reg', f'{n}.json')))
    image = cv2.imread(work('full', f'{n}.jpg'))
    size = tuple(reg['size'])
    warp = lambda side: cv2.warpAffine(image, np.float32(reg[side]['matrix']), size, flags=cv2.INTER_LINEAR, borderValue=WHITE)
    out = warp('south')
    out[:FOLD_Y] = warp('north')[:FOLD_Y]
    return out


def _cubic(xy):
    x, y = xy[..., 0] / 1000.0, xy[..., 1] / 1000.0
    return np.stack([np.ones_like(x), x, y, x * x, x * y, y * y, x ** 3, x * x * y, x * y * y, y ** 3], -1)


def _through_places(n):
    """A sheet on another base map: each reference pixel is looked up by the place it stands for.

    Both sheets have a longitude/latitude model. Sampling places every 0.1 degrees gives pairs of
    (reference pixel, this sheet's pixel); a cubic fitted to the pairs carries every pixel across."""
    image = cv2.imread(work('full', f'{n}.jpg'))
    reference = json.load(open(here('reg', '106.json')))['size']
    lon, lat = np.meshgrid(np.arange(27.0, 44.01, 0.1), np.arange(49.0, 59.01, 0.1))
    there = georef.other_base_px(lon.ravel(), lat.ravel())
    width, height = reference
    ys, xs = np.mgrid[0:height, 0:width].astype(np.float32)
    grid = np.stack([xs, ys], -1)
    out = None
    for model, rows in ((georef.south_px, slice(FOLD_Y, height)), (georef.north_px, slice(0, FOLD_Y))):
        here_px = model(lon.ravel(), lat.ravel())
        coefficients = np.linalg.lstsq(_cubic(here_px), there, rcond=None)[0]
        mapped = (_cubic(grid[rows]) @ coefficients).astype(np.float32)
        part = cv2.remap(image, mapped[..., 0], mapped[..., 1], cv2.INTER_LINEAR, borderValue=WHITE)
        out = part if out is None else np.vstack([part, out])
    return out


def sheet_in_ref(n):
    if n not in _cache:
        _cache[n] = _through_places(n) if n in OTHER_BASE else _registered(n)
    return _cache[n]
