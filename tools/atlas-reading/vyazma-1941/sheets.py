"""The atlas sheets this chapter uses, and where the working images live.

Sheet N is the Library of Congress scan ca000N of map51000141. Its title gives the evening it
shows; the titles are listed in the Library's captions.txt for the atlas."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
# Scans and rendered images are not kept in the repository. Point ATLAS_WORK somewhere else to
# keep them out of the project folder altogether.
WORK = os.environ.get('ATLAS_WORK', os.path.join(HERE, 'work'))
REFERENCE = 109
DATES = {105: '0930', 106: '1001', 107: '1002', 108: '1004', 109: '1006', 110: '1007', 111: '1009', 112: '1013', 113: '1016'}
# Printed on a base map cut further west: the same scale, the ground elsewhere on the page.
OTHER_BASE = {105}
SHEET_OF = {date: sheet for sheet, date in DATES.items()}


def here(*parts):
    return os.path.join(HERE, *parts)


def work(*parts):
    path = os.path.join(WORK, *parts)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    return path
