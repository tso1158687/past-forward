"""Lists every position in a chapter's unit data files as markdown tables, so that the research
document shows exactly what the data holds instead of a copy made by hand.

Usage, from the project root:
    python3 tools/research/units_table.py src/app/data/scenarios/<chapter>/ <file.ts> [<file.ts> ...]

It reads calls of the form `placed(may(14), lon, lat, 'description', SEEN | RELAYED, sources,
'estimate note'?)`, as written for the France and Vyazma chapters (unit-positions.ts there), and
the Vyazma chapter's `flagAt([days], lon, lat, 'atlas name', 'place')`, which stands for one
`placed` per day with the description written in that helper. A position wrapped in
`replacing(...)` is marked as a change of marker. A chapter that names its helpers, its months or
its source constants differently needs the tables below adjusted.
"""
import re, sys
if len(sys.argv) < 3:
    sys.exit(__doc__)
base = sys.argv[1].rstrip('/') + '/'
files = sys.argv[2:]
MONTHS = {'may': 5, 'june': 6, 'sept': 9, 'oct': 10}
DAY = r'(' + '|'.join(MONTHS) + r')\((\d+)\)'
consts = {'ATLAS': 'okh-atlas', 'HALDER': 'halder', 'ELLIS': 'ellis', 'USMA': 'usma-atlas', 'DOORMAN': 'doorman', 'BELGIUM': 'belgium-account',
          'BOX_NOTE': '圖上的番號是標籤，不是司令部的位置。', 'LINE_NOTE': '來源給的是防線的兩端，標記放在這條線的中央。'}
def split_args(body):
    args, depth, cur, quote = [], 0, '', None
    for ch in body:
        if quote:
            cur += ch
            if ch == quote: quote = None
            continue
        if ch in "'\"`": quote = ch; cur += ch; continue
        if ch in '([{': depth += 1
        if ch in ')]}': depth -= 1
        if ch == ',' and depth == 0: args.append(cur.strip()); cur = ''
        else: cur += ch
    if cur.strip(): args.append(cur.strip())
    return args
def call_at(text, start):
    depth, i = 0, start
    while True:
        if text[i] == '(': depth += 1
        if text[i] == ')':
            depth -= 1
            if depth == 0: return text[start + 1:i], i
        i += 1
def val(a):
    a = a.strip()
    if a in consts: return consts[a]
    if a.startswith("'"): return a[1:-1]
    if a.startswith('['): return '、'.join(x.strip().strip("'") for x in a[1:-1].split(',') if x.strip())
    return a
def date(a):
    m = re.match(DAY, a)
    return f"{MONTHS[m.group(1)]}/{m.group(2)}"
out = []
for f in files:
    text = open(base + f, encoding='utf-8').read()
    names = [(m.start(), m.group(1)) for m in re.finditer(r"'([^']{3,24})',\s*'[A-Z0-9][A-Za-z0-9 ]*(?:Corps|Army|Force)'", text)]
    rows = {}
    found = []
    for m in re.finditer(r'\bplaced\(', text):
        if text[m.start() - 9:m.start()] == 'function ': continue
        body, _ = call_at(text, m.end() - 1)
        a = split_args(body)
        if len(a) < 6 or not re.match(DAY, a[0]): continue
        replaced = bool(re.search(r'replacing\(\s*$', text[:m.start()]))
        found.append((m.start(), a, replaced))
    # flagAt([days], lon, lat, atlasName, place): the description is the template in its definition.
    template = re.search(r'placed\(\s*day,\s*lon,\s*lat,\s*`([^`]*)`,\s*(\w+),\s*(\w+)', text)
    for m in re.finditer(r'\bflagAt\(', text):
        body, _ = call_at(text, m.end() - 1)
        a = split_args(body)
        if len(a) != 5 or not a[0].startswith('['): continue
        said = template.group(1).replace('${place}', val(a[4])).replace('${atlasName}', val(a[3]))
        for day in split_args(a[0][1:-1]):
            found.append((m.start(), [day, a[1], a[2], f"'{said}'", template.group(2), template.group(3)], False))
    for start, a, replaced in sorted(found, key=lambda item: item[0]):
        unit = [n for pos, n in names if pos < start][-1]
        rows.setdefault(unit, []).append((a, replaced))
    for unit, items in rows.items():
        out.append(f'\n**{unit}**\n')
        out.append('| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |')
        out.append('| --- | --- | --- | --- | --- | --- | --- |')
        for a, replaced in items:
            note = val(a[6]) if len(a) > 6 else '—'
            if replaced: note = '（標記換成另一個師，不畫移動的線）' + ('' if note == '—' else note)
            check = '親自看過' if a[4].strip() == 'SEEN' else '助手讀出'
            out.append(f'| {date(a[0])} | {a[1]} | {a[2]} | {val(a[3])} | {check} | {val(a[5])} | {note} |')
print('\n'.join(out))
