"""Usage: merge.py [MMDD ...]  ->  final-raw.json (and $ATLAS_WORK/final/MMDD.jpg when the scans are there)

Merges the two independent readings of each evening (read/AF*.json and read/BF*.json) and applies
my arbitration (overrides.json).

Front: both readers' symbols are pooled; two that lie within MERGE_KM of each other, or carry the
same unit number within SAME_UNIT_KM, count as one symbol at the mean position. The reading rule is
then applied to the pool: a symbol stays if no pooled symbol within BAND degrees of latitude lies
further east. The line joins the symbols that stay, north to south.

Rings: a red ring is used only when both readers drew it and its centre lies west of the line.

overrides.json: { "MMDD": { "drop_front": [[lon, lat], ...],        pooled symbols to leave out (within 6 km)
                            "add_front":  [[lon, lat, "unit"], ...], symbols both readers missed
                            "drop_rings": [[lon, lat], ...],        rings to leave out, by centre (within 15 km)
                            "ring_from":  {"lon,lat": "A" | "B"},   whose outline to use when both drew it
                            "why":        {"lon,lat": "reason"} } }"""
import glob
import json
import math
import os
import re
import sys

from sheets import SHEET_OF, WORK, here, work

MERGE_KM, SAME_UNIT_KM, BAND = 8, 25, 0.15
RING_PAIR_KM = 40
DROP_FRONT_KM, DROP_RING_KM = 6, 15
# The line has to leave the map (57.2N to 51.0N) at both ends.
NORTH_END, SOUTH_END = 57.3, 50.9
FAR_WEST = 20.0
SLIT_DEPTH_KM, SLIT_WIDTH_DEG, KM_PER_LON = 50, 1.0, 64


def load(prefix):
    readings = {}
    for path in sorted(glob.glob(here('read', f'{prefix}*.json'))):
        readings.update({day: night for day, night in json.load(open(path)).items() if not day.startswith('_')})
    return readings


def km(a, b):
    return math.hypot((a[0] - b[0]) * 111.2 * math.cos(math.radians((a[1] + b[1]) / 2)), (a[1] - b[1]) * 111.2)


def norm(unit):
    return re.sub(r'[^0-9a-z]', '', unit.lower().replace('tle', '').replace('masse', ''))


def has_place(symbol):
    return isinstance(symbol.get('lon'), (int, float)) and isinstance(symbol.get('lat'), (int, float))


def pool_front(a, b):
    items = []
    for who, reading in (('A', a), ('B', b)):
        for symbol in filter(has_place, reading['front']):
            for item in items:
                apart = km((item['lon'], item['lat']), (symbol['lon'], symbol['lat']))
                same_unit = norm(symbol['unit']) != '' and norm(item['units'][0]) == norm(symbol['unit'])
                if who not in item['who'] and (apart <= MERGE_KM or (same_unit and apart <= SAME_UNIT_KM)):
                    item['lon'] = (item['lon'] + symbol['lon']) / 2
                    item['lat'] = (item['lat'] + symbol['lat']) / 2
                    item['who'] += who
                    item['units'].append(symbol['unit'])
                    item['conf'].append(symbol.get('conf', ''))
                    break
            else:
                items.append({'lon': symbol['lon'], 'lat': symbol['lat'], 'who': who, 'units': [symbol['unit']],
                              'conf': [symbol.get('conf', '')], 'note': symbol.get('note', '')})
    return items


def frontmost(items):
    # Coordinates are read to two decimals, so a latitude difference of exactly BAND is common; the
    # small allowance keeps floating-point rounding from deciding those cases at random.
    keep = [item for item in items
            if not any(other is not item and abs(other['lat'] - item['lat']) <= BAND + 1e-6
                       and other['lon'] > item['lon'] + 1e-9 for other in items)]
    return sorted(keep, key=lambda item: -item['lat'])


def remove_slits(front):
    """Drops a symbol that makes the line turn back west by more than SLIT_DEPTH_KM and come out
    east again within SLIT_WIDTH_DEG of latitude: a slit that narrow comes from a rear unit standing
    in a thin band of latitude where no foremost unit happens to be drawn."""
    front, changed = list(front), True
    while changed:
        changed = False
        for i in range(1, len(front) - 1):
            before, symbol, after = front[i - 1], front[i], front[i + 1]
            depth = (min(before['lon'], after['lon']) - symbol['lon']) * KM_PER_LON
            if depth > SLIT_DEPTH_KM and before['lat'] - after['lat'] < SLIT_WIDTH_DEG:
                front.pop(i)
                changed = True
                break
    return front


def centre(outline):
    return (sum(p[0] for p in outline) / len(outline), sum(p[1] for p in outline) / len(outline))


def inside(place, polygon):
    x, y = place
    within = False
    for (x1, y1), (x2, y2) in zip(polygon, polygon[1:] + polygon[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            within = not within
    return within


def same_ring(a, b):
    ca, cb = centre(a['outline']), centre(b['outline'])
    return km(ca, cb) <= RING_PAIR_KM or inside(ca, b['outline']) or inside(cb, a['outline'])


def pair_rings(a, b):
    pairs, used = [], set()
    for ring in a['red']:
        partners = [(km(centre(ring['outline']), centre(other['outline'])), j) for j, other in enumerate(b['red'])
                    if j not in used and same_ring(ring, other)]
        if partners:
            j = min(partners)[1]
            used.add(j)
            pairs.append({'who': 'AB', 'A': ring, 'B': b['red'][j]})
        else:
            pairs.append({'who': 'A', 'A': ring})
    return pairs + [{'who': 'B', 'B': ring} for j, ring in enumerate(b['red']) if j not in used]


def near(place, places, limit):
    return any(km(place, (other[0], other[1])) <= limit for other in places)


def descending(line):
    """The data file wants latitudes that strictly fall; two symbols read at the same latitude are
    put a hundredth of a degree apart."""
    out = []
    for lon, lat in line:
        if out and lat >= out[-1][1]:
            lat = round(out[-1][1] - 0.01, 2)
        out.append([lon, lat])
    return out


def build(a, b, decisions):
    items = [item for item in pool_front(a, b)
             if not near((item['lon'], item['lat']), decisions.get('drop_front', []), DROP_FRONT_KM)]
    items += [{'lon': lon, 'lat': lat, 'who': 'me', 'units': [unit], 'conf': ['clear'], 'note': 'added in arbitration'}
              for lon, lat, unit in decisions.get('add_front', [])]
    front = remove_slits(frontmost(items))
    line = [[round(symbol['lon'], 2), round(symbol['lat'], 2)] for symbol in front]
    if line[0][1] < NORTH_END:
        line.insert(0, [line[0][0], NORTH_END])
    if line[-1][1] > SOUTH_END:
        line.append([line[-1][0], SOUTH_END])
    line = descending(line)
    behind = [[FAR_WEST, line[0][1]]] + line + [[FAR_WEST, line[-1][1]]]
    pockets, others = [], []
    for pair in pair_rings(a, b):
        ring = pair.get('A') or pair.get('B')
        middle = centre(ring['outline'])
        if near(middle, decisions.get('drop_rings', []), DROP_RING_KM):
            continue
        choice = decisions.get('ring_from', {}).get(f'{middle[0]:.2f},{middle[1]:.2f}')
        if choice in pair:
            ring = pair[choice]
        entry = {'outline': [[round(p[0], 2), round(p[1], 2)] for p in ring['outline']], 'atlas': ring['text'],
                 'who': pair['who'], 'centre': [round(middle[0], 2), round(middle[1], 2)],
                 'texts': {who: pair[who]['text'] for who in ('A', 'B') if who in pair}}
        (pockets if pair['who'] == 'AB' and inside(middle, behind) else others).append(entry)
    return {'front': line, 'symbols': front, 'pool': items, 'pockets': pockets, 'rings_not_used': others}


def report(day, night):
    symbols = night['symbols']
    single = [s for s in symbols if len(s['who']) == 1 and s['who'] != 'me']
    print(f"== {day}: pool {len(night['pool'])}, line {len(symbols)} "
          f"({sum(len(s['who']) == 2 for s in symbols)} read by both, {len(single)} by one)")
    for s in single:
        print(f"   one reader [{s['who']}] {s['units'][0]!r} ({s['lon']:.2f},{s['lat']:.2f}) {s['conf'][0]} {s['note'][:70]}")
    for ring in night['pockets']:
        print(f"   ring used  [{ring['who']}] {ring['atlas'][:50]!r} centre {ring['centre']}")
    for ring in night['rings_not_used']:
        print(f"   ring not used [{ring['who']}] {ring['atlas'][:50]!r} centre {ring['centre']}")


def render(day, night):
    import cv2
    from tiles import cut, draw_lines

    x0, y0, x1, y1, scale = 300, 560, 2750, 3800, 0.62
    layers = [(night['front'], (0, 0, 0), False)]
    layers += [(ring['outline'], (0, 0, 255), True) for ring in night['pockets']]
    layers += [(ring['outline'], (130, 130, 130), True) for ring in night['rings_not_used']]
    image = cut(SHEET_OF[day], x0, y0, x1 - x0, y1 - y0, scale, draw_lines(layers))
    cv2.imwrite(work('final', f'{day}.jpg'), image, [cv2.IMWRITE_JPEG_QUALITY, 88])


if __name__ == '__main__':
    A, B = load('AF'), load('BF')
    overrides = json.load(open(here('overrides.json'))) if os.path.exists(here('overrides.json')) else {}
    days = sys.argv[1:] or sorted(set(A) & set(B))
    final = json.load(open(here('final-raw.json'))) if os.path.exists(here('final-raw.json')) else {}
    scans = os.path.isdir(os.path.join(WORK, 'full'))
    for day in days:
        if day not in A or day not in B:
            print(day, 'missing', day in A, day in B)
            continue
        final[day] = build(A[day], B[day], overrides.get(day, {}))
        report(day, final[day])
        if scans:
            render(day, final[day])
    json.dump(final, open(here('final-raw.json'), 'w'), ensure_ascii=False, indent=1)
