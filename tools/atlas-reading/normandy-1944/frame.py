"""Every evening's scan resampled into the reference frame, so one pixel is the same place on all of them."""
import json
import cv2
import numpy as np
from sheets import REFERENCE, here, scan

_cache = {}


def sheet_in_ref(date):
    """The scan of this evening as seen from the reference sheet (reg/MMDD.json maps reference -> scan)."""
    if date not in _cache:
        image = cv2.imread(scan(date))
        if date != REFERENCE:
            matrix = np.float32(json.load(open(here('reg', f'{date}.json')))['matrix'])
            size = (image.shape[1], image.shape[0])
            # WARP_INVERSE_MAP: the matrix gives, for each output (reference) pixel, where to read the scan.
            image = cv2.warpAffine(image, matrix, size, flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderValue=(255, 255, 255))
        _cache[date] = image
    return _cache[date]
