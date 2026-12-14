"""Compares the two independent readings of each evening's sheet.

Usage (from the project root; plain Python, no packages):
    python3 tools/atlas-reading/normandy-1944/compare.py [MMDD ...] [--units] [--json OUT]

For every evening read by a reader of group A and one of group B it prints
- the front: how many stretches each reader drew, and for each stretch of A the stretch of B that
  lies closest, with the mean and the largest distance between the two lines (km) and where the
  largest one is;
- with --units, the unit symbols: those both readers recorded (same number, same way of drawing)
  with the distance between the two positions, and those only one of them recorded.

Nothing is decided here. Where the readers differ the sheet is looked at again and the choice is
written into overrides.json (see README.md).
"""
import glob
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
KM_PER_DEGREE = 111.195


def km(a, b):
    scale = math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((a[0] - b[0]) * scale, a[1] - b[1]) * KM_PER_DEGREE


def to_segment_km(p, a, b):
    scale = math.cos(math.radians((a[1] + b[1]) / 2))
    px, py, ax, ay, bx, by = p[0] * scale, p[1], a[0] * scale, a[1], b[0] * scale, b[1]
    length = (bx - ax) ** 2 + (by - ay) ** 2
    t = 0 if length == 0 else max(0, min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / length))
    return math.hypot(px - (ax + t * (bx - ax)), py - (ay + t * (by - ay))) * KM_PER_DEGREE


def to_line_km(p, line):
    if len(line) == 1:
        return km(p, line[0])
    return min(to_segment_km(p, line[i - 1], line[i]) for i in range(1, len(line)))


def densified(line, step_km=0.5):
    points = [line[0]]
    for i in range(1, len(line)):
        a, b = line[i - 1], line[i]
        pieces = max(1, int(km(a, b) / step_km))
        points += [[a[0] + (b[0] - a[0]) * k / pieces, a[1] + (b[1] - a[1]) * k / pieces] for k in range(1, pieces + 1)]
    return points


def length_km(line):
    return sum(km(line[i - 1], line[i]) for i in range(1, len(line)))


def line_difference(a, b):
    """Mean and largest distance from the points of line a to line b, and where the largest is."""
    distances = [(to_line_km(p, b), p) for p in densified(a)]
    worst = max(distances, key=lambda d: d[0])
    return sum(d for d, _ in distances) / len(distances), worst[0], worst[1]


def readings(group):
    """Every evening read by a reader of this group: {MMDD: (reader, reading)}."""
    found = {}
    for path in sorted(glob.glob(os.path.join(HERE, 'read', group + '*.json'))):
        reader = os.path.basename(path)[:-5]
        for date, reading in json.load(open(path, encoding='utf-8')).items():
            found[date] = (reader, reading)
    return found


def key_of(unit):
    """What identifies a symbol across the two readings: its number or name and how it is drawn."""
    label = re.sub(r'\(.*?\)|\?', '', unit.get('label', '')).upper()
    label = re.sub(r'[^A-Z0-9]', '', label)
    return label, unit.get('drawn', '')


def where(unit):
    return unit.get('dot') or unit.get('box')


def compare_units(a_units, b_units):
    rows, unmatched_b = [], list(b_units)
    for unit in a_units:
        same = [other for other in unmatched_b if key_of(other) == key_of(unit) and where(other) and where(unit)]
        if not same or not where(unit):
            rows.append(('A only', unit, None, None))
            continue
        nearest = min(same, key=lambda other: km(where(unit), where(other)))
        unmatched_b.remove(nearest)
        rows.append(('both', unit, nearest, km(where(unit), where(nearest))))
    rows += [('B only', None, other, None) for other in unmatched_b]
    return rows


def main():
    arguments = [a for a in sys.argv[1:] if not a.startswith('--')]
    with_units = '--units' in sys.argv
    out = sys.argv[sys.argv.index('--json') + 1] if '--json' in sys.argv else None
    if out in arguments:
        arguments.remove(out)
    a_readings, b_readings = readings('A'), readings('B')
    dates = arguments or sorted(set(a_readings) | set(b_readings))
    summary = {}
    for date in dates:
        if date not in a_readings or date not in b_readings:
            print(f'{date}: read by {"A" if date in a_readings else "B" if date in b_readings else "nobody"} only')
            continue
        (a_reader, a), (b_reader, b) = a_readings[date], b_readings[date]
        a_fronts = [f['points'] for f in a.get('front', []) if len(f.get('points', [])) > 1]
        b_fronts = [f['points'] for f in b.get('front', []) if len(f.get('points', [])) > 1]
        print(f'\n== {date}  {a_reader}: {len(a_fronts)} stretches, {b_reader}: {len(b_fronts)} stretches')
        summary[date] = {'front': [], 'units': {}}
        for i, line in enumerate(a_fronts):
            if not b_fronts:
                print(f'  A#{i} {length_km(line):.0f} km: B drew no front')
                continue
            j = min(range(len(b_fronts)), key=lambda n: line_difference(line, b_fronts[n])[0])
            mean_ab, worst_ab, at_ab = line_difference(line, b_fronts[j])
            mean_ba, worst_ba, at_ba = line_difference(b_fronts[j], line)
            print(
                f'  A#{i} {length_km(line):.0f} km ~ B#{j} {length_km(b_fronts[j]):.0f} km: '
                f'mean {mean_ab:.1f}/{mean_ba:.1f} km, worst {worst_ab:.1f} km at {at_ab[0]:.2f},{at_ab[1]:.2f} '
                f'(A beyond B) and {worst_ba:.1f} km at {at_ba[0]:.2f},{at_ba[1]:.2f} (B beyond A)'
            )
            summary[date]['front'].append(
                {'a': i, 'b': j, 'meanKm': round((mean_ab + mean_ba) / 2, 2), 'worstKm': round(max(worst_ab, worst_ba), 2)}
            )
        if with_units:
            rows = compare_units(a.get('units', []), b.get('units', []))
            both = [r for r in rows if r[0] == 'both']
            far = [r for r in both if r[3] > 3]
            print(f'  units: {len(both)} read by both ({len(far)} more than 3 km apart), '
                  f'{sum(r[0] == "A only" for r in rows)} by A only, {sum(r[0] == "B only" for r in rows)} by B only')
            for kind, unit, other, apart in rows:
                if kind == 'both' and apart > 3:
                    print(f'    {apart:5.1f} km  {unit["label"]} [{unit.get("drawn")}]  A {where(unit)}  B {where(other)}')
                elif kind != 'both':
                    one = unit or other
                    print(f'    {kind}: {one.get("label")} [{one.get("drawn")}, {one.get("echelon")}] at {where(one)}  {one.get("note", "")}')
            summary[date]['units'] = {'both': len(both), 'far': len(far), 'aOnly': sum(r[0] == 'A only' for r in rows), 'bOnly': sum(r[0] == 'B only' for r in rows)}
    if out:
        json.dump(summary, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
