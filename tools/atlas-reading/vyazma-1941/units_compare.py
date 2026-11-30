"""Usage: units_compare.py [MMDD ...]  ->  units-raw.json, and a table on the screen

Pairs the two independent readings of the mobile divisions, the motorized corps labels and the
headquarters flags (read/AU*.json and read/BU*.json). Symbols are paired by formation, nearest
first; what only one reader has, and pairs further apart than FAR_KM, are the ones to look at on
the scan."""
import json
import re
import sys

from merge import km, load
from sheets import here

FAR_KM = 20
KINDS = {'mobile': 'unit', 'corps': 'label', 'hq': 'label', 'soviet_hq': 'label'}


def formation(label, kind):
    """What a label names, without the prefixes for a part of it (Tle., Ma., V.A., Rest., ...)."""
    text = label.lower().replace('„', '').replace('“', '').replace('"', '')
    if kind == 'mobile':
        numbered = re.search(r'(\d+)\s*\.?\s*(pz|k\.?\s*d|m)\b', text)
        if numbered:
            return numbered.group(1) + re.sub(r'[^a-z]', '', numbered.group(2))
        for name, pattern in (('ssr', r'ss.*r'), ('grd', r'gr\.?\s*d'), ('br900', r'900'), ('lah', r'a\.?\s*h')):
            if re.search(pattern, text):
                return name
    return re.sub(r'[^0-9a-z]', '', text)


def has_place(symbol):
    return isinstance(symbol.get('lon'), (int, float)) and isinstance(symbol.get('lat'), (int, float))


def pair(a, b, kind):
    key = KINDS[kind]
    left = [s for s in a.get(kind, []) if has_place(s)]
    right = [s for s in b.get(kind, []) if has_place(s)]
    candidates = sorted((km((s['lon'], s['lat']), (t['lon'], t['lat'])), i, j)
                        for i, s in enumerate(left) for j, t in enumerate(right)
                        if formation(s[key], kind) == formation(t[key], kind))
    used_left, used_right, rows = set(), set(), []
    for apart, i, j in candidates:
        if i in used_left or j in used_right:
            continue
        used_left.add(i)
        used_right.add(j)
        rows.append({'formation': formation(left[i][key], kind), 'A': left[i], 'B': right[j], 'apart_km': round(apart)})
    rows += [{'formation': formation(s[key], kind), 'A': s} for i, s in enumerate(left) if i not in used_left]
    rows += [{'formation': formation(t[key], kind), 'B': t} for j, t in enumerate(right) if j not in used_right]
    return sorted(rows, key=lambda row: -(row.get('A') or row.get('B'))['lat'])


def show(kind, rows):
    key = KINDS[kind]
    print(f'  -- {kind}')
    for row in rows:
        a, b = row.get('A'), row.get('B')
        place = lambda s: f"{s[key]!r} ({s['lon']:.2f},{s['lat']:.2f}) {s.get('faces', s.get('place', ''))} [{s.get('conf', '')}]"
        if a and b:
            flag = '  <-- far apart' if row['apart_km'] > FAR_KM else ''
            print(f"     {row['formation']:<10} A {place(a)}  B {place(b)}  {row['apart_km']} km{flag}")
        else:
            who, s = ('A', a) if a else ('B', b)
            print(f"     {row['formation']:<10} only {who}: {place(s)} {s.get('note', '')[:60]}")
        if kind == 'corps':
            for who, s in (('A', a), ('B', b)):
                if s:
                    print(f"                  {who} divisions: {', '.join(s.get('divisions', []))}")


if __name__ == '__main__':
    A, B = load('AU'), load('BU')
    out = {}
    for day in sys.argv[1:] or sorted(set(A) & set(B)):
        if day not in A or day not in B:
            print(day, 'missing', day in A, day in B)
            continue
        print(f'== {day}')
        out[day] = {kind: pair(A[day], B[day], kind) for kind in KINDS}
        for kind, rows in out[day].items():
            show(kind, rows)
    json.dump(out, open(here('units-raw.json'), 'w'), ensure_ascii=False, indent=1)
