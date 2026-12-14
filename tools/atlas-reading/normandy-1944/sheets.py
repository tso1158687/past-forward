"""The sheets this chapter uses, and where the working images live.

Each evening 6-30 June 1944 is one HQ Twelfth Army Group situation map, all printed on the same
base map (12 AG Outline Maps 1:500,000, Sheet 3). The scans are cut to one fixed pixel frame
(3900 x 2900, offset x700 y800 of the 6682 x 5971 originals) covering Cherbourg to Le Havre."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
# Scans and rendered images are not kept in the repository. ATLAS_WORK overrides the default.
WORK = os.environ.get('ATLAS_WORK', '/tmp/pf-normandy/maps/12ag')
REFERENCE = '0615'
DATES = [f'06{d:02d}' for d in range(6, 31)]
# The map window of the chapter, degrees.
WEST, EAST, SOUTH, NORTH = -2.0, 0.25, 48.8, 49.9


def here(*parts):
    return os.path.join(HERE, *parts)


def scan(mmdd):
    return os.path.join(WORK, f'1944-{mmdd[:2]}-{mmdd[2:]}-normandy.jpg')


def work(*parts):
    path = os.path.join(WORK, *parts)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    return path
