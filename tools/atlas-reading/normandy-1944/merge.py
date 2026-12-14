"""Merges the two independent readings of each evening's front and applies my arbitration.

Usage (from the project root; plain Python, no packages):
    python3 tools/atlas-reading/normandy-1944/merge.py
        read/A*.json, read/B*.json, overrides.json, dday-evening.json
            -> final.json          the fronts of every evening, for make-fronts.mjs
            -> merge-report.json   how far the two readings lay apart, and what was decided

The rule. A stretch of front is used when both readers drew it. The two lines are walked together:
where they lie within AGREE_KM of each other the merged line runs half-way between them; where they
lie further apart it follows the reader named in overrides.json for that span, or my own reading of
the sheet given there, and the span is listed in the report. A span that lies further apart and has
no ruling stops the run: nothing is guessed. Stretches drawn as a dashed line are left out (the
sheets of 7 and 8 June label that line AIR RCN LINE), and so is a stretch only one reader drew,
unless overrides.json keeps it and says why. Where a reader's line goes back over itself (two points
of it within DOUBLING_KM of each other and no more than DOUBLING_REACH_KM apart along the line), the
loop between them is taken out.

overrides.json, by evening (MMDD); every entry carries a "why":
  "drop":    [{"reader": "A", "near": [lon, lat]}]        a stretch not to use (nearest stretch of that reader)
  "single":  [{"reader": "A", "near": [lon, lat]}]        a stretch only one reader drew, used as read
  "prefer":  [{"reader": "B", "from": [lon, lat], "to": [lon, lat]}]   whose line to follow over a span
  "replace": [{"from": [lon, lat], "to": [lon, lat], "points": [...]}] my own reading over a span
  "leave":   [{"from": [lon, lat], "to": [lon, lat]}]     a span only one reader drew, left out (it is not front)
  "extend":  [{"near": [lon, lat], "points": [...]}]      carries the end of a front nearest `near` on to the coast;
                                                          with "from": [lon, lat] the front is first cut back to there
  "borrow":  [{"date": "0606", "name": "..."}]            a front kept from another evening
  "rings":   [{"name": "...", "points": [...]}]           ground held away from the coast
  "pocket":  [{"near": [lon, lat], "description": "..."}] what a cut-off stretch of front bounds
  "basis":   "..."                                         added to the evening's note on its basis
6 June has no front on the sheet; its outlines come from dday-evening.json (README.md).
"""
import json
import math
import os
import sys

from compare import HERE, densified, km, length_km, line_difference, readings, to_segment_km

AGREE_KM = 3.0
PAIR_MEAN_KM = 6.0
STEP_KM = 0.5
SIMPLIFY_KM = 0.15
JOIN_KM = 1.5
DOUBLING_KM = 0.6
DOUBLING_REACH_KM = 12.0
SOURCE_ID = '12ag-situation-maps'
BASIS = '第 12 集團軍群工兵處 6 月 {day} 日 24 時的態勢圖，兩組讀圖者各自讀出戰線，相距 3 公里以內的地方取兩者中間。'


def nearest_on_line(p, line):
    """The point of a line nearest to p: (distance in km, the point, position along the line)."""
    best = (float('inf'), line[0], 0.0)
    for i in range(1, len(line)):
        a, b = line[i - 1], line[i]
        scale = math.cos(math.radians((a[1] + b[1]) / 2))
        ax, ay, bx, by, px, py = a[0] * scale, a[1], b[0] * scale, b[1], p[0] * scale, p[1]
        length = (bx - ax) ** 2 + (by - ay) ** 2
        t = 0 if length == 0 else max(0, min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / length))
        q = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
        d = km(p, q)
        if d < best[0]:
            best = (d, q, i - 1 + t)
    return best


def part_of(line, start, end):
    """The line between the points of it nearest to `start` and to `end`, in that order."""
    s, e = nearest_on_line(start, line)[2], nearest_on_line(end, line)[2]
    whole = line if s <= e else line[::-1]
    if s > e:
        s, e = len(line) - 1 - s, len(line) - 1 - e
    at = lambda pos: [whole[int(pos)][0] + (whole[min(int(pos) + 1, len(whole) - 1)][0] - whole[int(pos)][0]) * (pos - int(pos)),
                      whole[int(pos)][1] + (whole[min(int(pos) + 1, len(whole) - 1)][1] - whole[int(pos)][1]) * (pos - int(pos))]
    return [at(s)] + [whole[i] for i in range(math.floor(s) + 1, math.ceil(e))] + [at(e)]


def simplified(line, tolerance_km=SIMPLIFY_KM):
    if len(line) < 3:
        return line
    far, index = max((to_segment_km(line[i], line[0], line[-1]), i) for i in range(1, len(line) - 1))
    if far <= tolerance_km:
        return [line[0], line[-1]]
    return simplified(line[: index + 1], tolerance_km)[:-1] + simplified(line[index:], tolerance_km)


def stretches(reading, reader, rulings):
    """The stretches of one reading that may be used: [(points, style)]."""
    kept = []
    dropped = [r for r in rulings.get('drop', []) if r['reader'] == reader]
    singles = [r for r in rulings.get('single', []) if r['reader'] == reader]
    lines = [f for f in reading.get('front', []) if len(f.get('points', [])) > 1]
    drop_these = {min(range(len(lines)), key=lambda i: nearest_on_line(r['near'], lines[i]['points'])[0]) for r in dropped if lines}
    keep_these = {min(range(len(lines)), key=lambda i: nearest_on_line(r['near'], lines[i]['points'])[0]) for r in singles if lines}
    for i, front in enumerate(lines):
        if i in drop_these or (front.get('style') == 'dashed' and i not in keep_these):
            continue
        kept.append({'points': front['points'], 'single': i in keep_these})
    return kept


def nearest_of(p, lines):
    """The point nearest to p on any of several lines: (km, point, line)."""
    return min(((*nearest_on_line(p, line)[:2], line) for line in lines), key=lambda found: found[0], default=(float('inf'), p, None))


def covers(ruling, point, line):
    """Whether a point of `line` lies between the two ends of a ruling's span, or beside it."""
    s, e = nearest_on_line(ruling['from'], line)[2], nearest_on_line(ruling['to'], line)[2]
    return min(s, e) - 0.5 <= nearest_on_line(point, line)[2] <= max(s, e) + 0.5


def ruling_for(rulings, point, line):
    return next((r for kind in ('prefer', 'replace', 'leave') for r in rulings.get(kind, []) if covers(r, point, line)), None)


def said(ruling):
    return ('my reading: ' if 'points' in ruling else 'left out: ' if 'reader' not in ruling else ruling['reader'] + ': ') + ruling['why']


def walked(line, others, rulings, notes):
    """The pieces of a stretch of reader A, half-way to what reader B drew where the two agree."""
    merged, runs, run = [], [], None
    for p in densified(line, STEP_KM):
        d, q, _ = nearest_of(p, others)
        if d <= AGREE_KM:
            merged.append([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])
            run = None
            continue
        if run is None:
            run = {'from': p, 'to': p, 'worstKm': d, 'at': p, 'start': len(merged)}
            runs.append(run)
        run['to'], run['end'] = p, len(merged) + 1
        if d > run['worstKm']:
            run['worstKm'], run['at'] = d, p
        merged.append(p)
    cuts = []
    for run in runs:
        ruling = ruling_for(rulings, run['at'], line)
        notes.append({'reader': 'A', 'from': rounded(run['from']), 'to': rounded(run['to']),
                      'worstKm': round(run['worstKm'], 1), 'ruling': said(ruling) if ruling else None})
        if ruling is not None and 'reader' not in ruling and 'points' not in ruling:
            cuts.append((run['start'], run['end']))
    # A span left out splits the stretch.
    pieces, start = [], 0
    for cut_start, cut_end in cuts + [(len(merged), len(merged))]:
        if cut_start - start > 1:
            pieces.append(merged[start:cut_start])
        start = cut_end
    return pieces


def only_b(line, others, rulings, notes):
    """Lists the parts of a stretch of reader B that reader A drew nothing near."""
    run = None
    for p in densified(line, STEP_KM) + [None]:
        d = 0 if p is None else nearest_of(p, others)[0]
        if d > AGREE_KM:
            run = run or {'points': [], 'worstKm': 0}
            run['points'].append(p)
            run['worstKm'] = max(run['worstKm'], d)
        elif run is not None:
            ruling = ruling_for(rulings, run['points'][len(run['points']) // 2], line)
            notes.append({'reader': 'B', 'from': rounded(run['points'][0]), 'to': rounded(run['points'][-1]),
                          'worstKm': round(run['worstKm'], 1), 'ruling': said(ruling) if ruling else None})
            run = None


def ruled(pieces, rulings, lines):
    """Applies the rulings: over each span the line follows the reader named, or my own reading."""
    pieces = [list(p) for p in pieces]
    for ruling in rulings.get('prefer', []) + rulings.get('replace', []):
        if 'points' in ruling:
            span = ruling['points']
        else:
            source = min(lines[ruling['reader']], key=lambda l: nearest_on_line(ruling['from'], l)[0] + nearest_on_line(ruling['to'], l)[0])
            span = part_of(source, ruling['from'], ruling['to'])
        i, s = min(((i, k) for i, piece in enumerate(pieces) for k in range(len(piece))), key=lambda at: km(pieces[at[0]][at[1]], ruling['from']))
        j, e = min(((i, k) for i, piece in enumerate(pieces) for k in range(len(piece))), key=lambda at: km(pieces[at[0]][at[1]], ruling['to']))
        if i == j:
            piece = pieces[i]
            if s > e:
                s, e, span = e, s, span[::-1]
            pieces[i] = piece[:s] + span + piece[e + 1 :]
            continue
        # The span bridges two pieces: keep the longer side of each and put the span between them.
        first = pieces[i][:s] if s >= len(pieces[i]) / 2 else pieces[i][s + 1 :][::-1]
        second = pieces[j][e + 1 :] if e < len(pieces[j]) / 2 else pieces[j][:e][::-1]
        for index in sorted((i, j), reverse=True):
            del pieces[index]
        pieces.append(first + span + second)
    return pieces


def rounded(point):
    return [round(point[0], 3), round(point[1], 3)]


def joined(pieces):
    """Pieces whose ends meet within JOIN_KM become one line."""
    pieces = [list(p) for p in pieces]
    while True:
        for i, j in ((i, j) for i in range(len(pieces)) for j in range(len(pieces)) if i < j):
            a, b = pieces[i], pieces[j]
            ways = [(km(a[-1], b[0]), a + b), (km(a[-1], b[-1]), a + b[::-1]), (km(a[0], b[-1]), b + a), (km(a[0], b[0]), a[::-1] + b)]
            gap, line = min(ways, key=lambda way: way[0])
            if gap <= JOIN_KM:
                pieces[i] = line
                del pieces[j]
                break
        else:
            return pieces


def without_doubling(line):
    """The line without the places where a reader's hand went back over what it had just drawn."""
    result, i = [], 0
    while i < len(line):
        result.append(line[i])
        ahead, along = i, 0.0
        for j in range(i + 1, len(line)):
            along += km(line[j - 1], line[j])
            if along > DOUBLING_REACH_KM:
                break
            if j > i + 1 and km(line[i], line[j]) < DOUBLING_KM:
                ahead = j
        i = ahead if ahead > i else i + 1
    return result


def pocket_of(points, rulings):
    for ruling in rulings.get('pocket', []):
        if nearest_on_line(ruling['near'], points)[0] < 5:
            return ruling['description']
    return None


def merge_evening(date, a, b, rulings, report):
    lines_a, lines_b = stretches(a[1], 'A', rulings), stretches(b[1], 'B', rulings)
    paired_a = [f['points'] for f in lines_a if not f['single']]
    paired_b = [f['points'] for f in lines_b if not f['single']]
    notes, pieces = [], [f['points'] for f in lines_a + lines_b if f['single']]
    for line in paired_a:
        pieces += walked(line, paired_b, rulings, notes)
    for line in paired_b:
        only_b(line, paired_a, rulings, notes)
    whole = joined(ruled(pieces, rulings, {'A': paired_a, 'B': paired_b}))
    fronts = [without_doubling(f) for f in whole]
    doubled = round(sum(length_km(f) for f in whole) - sum(length_km(f) for f in fronts), 1)
    for ruling in rulings.get('extend', []):
        front = min(fronts, key=lambda f: min(km(ruling['near'], f[0]), km(ruling['near'], f[-1])))
        at_start = km(ruling['near'], front[0]) < km(ruling['near'], front[-1])
        if at_start:
            front.reverse()
        if 'from' in ruling:
            front[:] = part_of(front, front[0], ruling['from'])
        front += ruling['points']
        if at_start:
            front.reverse()
    report[date] = {
        'readers': [a[0], b[0]],
        'lengthKm': round(sum(length_km(f) for f in fronts), 1),
        'meanKm': round(sum(d for line in paired_a for d in [nearest_of(p, paired_b)[0] for p in densified(line, STEP_KM)] if d <= AGREE_KM)
                        / max(1, sum(1 for line in paired_a for p in densified(line, STEP_KM) if nearest_of(p, paired_b)[0] <= AGREE_KM)), 2) if paired_b else None,
        'apart': notes,
        'doubledBackKm': doubled,
    }
    result = []
    for i, front in enumerate(sorted(fronts, key=lambda f: -length_km(f))):
        points = [[round(lon, 4), round(lat, 4)] for lon, lat in simplified(front)]
        pocket = pocket_of(points, rulings)
        result.append({'name': f'{date}-{i + 1}', 'points': points, **({'pocket': pocket} if pocket else {})})
    return result


def main():
    rulings_all = json.load(open(os.path.join(HERE, 'overrides.json'), encoding='utf-8'))
    dday = json.load(open(os.path.join(HERE, 'dday-evening.json'), encoding='utf-8'))
    a_readings, b_readings = readings('A'), readings('B')
    evenings, report, by_date = [], {}, {}
    for day in range(6, 31):
        date = f'06{day:02d}'
        rulings = rulings_all.get(date, {})
        if date == '0606':
            evening = {'date': '1944-06-06', 'basis': dday['basis'], 'sourceIds': dday['sourceIds'],
                       'fronts': dday['fronts'], 'rings': dday.get('rings', [])}
        else:
            if date not in a_readings or date not in b_readings:
                print(f'{date}: not read by both groups yet, left out')
                continue
            fronts = merge_evening(date, a_readings[date], b_readings[date], rulings, report)
            source_ids = [SOURCE_ID]
            for ruling in rulings.get('borrow', []):
                kept = next(f for f in by_date[ruling['date']]['fronts'] if f['name'] == ruling['name'])
                fronts.append(kept)
                source_ids = sorted(set(source_ids) | set(by_date[ruling['date']]['sourceIds']))
            evening = {'date': f'1944-06-{day:02d}',
                       'basis': BASIS.format(day=day) + rulings.get('basis', ''),
                       'sourceIds': source_ids, 'fronts': fronts, 'rings': rulings.get('rings', [])}
        by_date[date] = evening
        evenings.append(evening)
    json.dump({'evenings': evenings}, open(os.path.join(HERE, 'final.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump(report, open(os.path.join(HERE, 'merge-report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    open_spans = 0
    for date, entry in sorted(report.items()):
        for r in entry['apart']:
            if r['ruling'] is None:
                open_spans += 1
                what = 'the line follows reader A' if r['reader'] == 'A' else 'only reader B drew this; left out'
                print(f"{date}: {r['worstKm']} km apart between {r['from']} and {r['to']}: no ruling, {what}")
    print(f'final.json: {len(evenings)} evenings; {open_spans} spans without a ruling')
    return 1 if '--strict' in sys.argv and open_spans else 0


if __name__ == '__main__':
    sys.exit(main())
