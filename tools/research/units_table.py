"""Lists every position in a chapter's unit data files as markdown tables, so that the research
document shows exactly what the data holds instead of a copy made by hand.

Usage, from the project root:
    python3 tools/research/units_table.py src/app/data/scenarios/<chapter>/ <file.ts> [<file.ts> ...]

It reads calls of the form `placed(may(14), lon, lat, 'description', SEEN | RELAYED, sources,
'estimate note'?)`, as written for the France chapter (unit-positions.ts there). A chapter that
names its helpers or its source constants differently needs the two tables below adjusted.
"""
import re, sys
if len(sys.argv) < 3:
    sys.exit(__doc__)
base = sys.argv[1].rstrip('/') + '/'
files = sys.argv[2:]
consts = {'HALDER': 'halder', 'ELLIS': 'ellis', 'USMA': 'usma-atlas', 'DOORMAN': 'doorman', 'BELGIUM': 'belgium-account',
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
    m = re.match(r'(may|june)\((\d+)\)', a)
    return f"{5 if m.group(1) == 'may' else 6}/{m.group(2)}"
out = []
for f in files:
    text = open(base + f, encoding='utf-8').read()
    names = [(m.start(), m.group(1)) for m in re.finditer(r"'([^']{3,24})',\s*'[A-Z0-9][A-Za-z0-9 ]*(?:Corps|Army|Force)'", text)]
    rows = {}
    for m in re.finditer(r'\bplaced\(', text):
        if text[m.start() - 9:m.start()] == 'function ': continue
        body, _ = call_at(text, m.end() - 1)
        a = split_args(body)
        if len(a) < 6 or not re.match(r'(may|june)\(', a[0]): continue
        unit = [n for pos, n in names if pos < m.start()][-1]
        rows.setdefault(unit, []).append(a)
    for unit, items in rows.items():
        out.append(f'\n**{unit}**\n')
        out.append('| 晚上 | 經度 | 緯度 | 這一筆說的是什麼 | 核對 | 來源 | 約略位置的原因 |')
        out.append('| --- | --- | --- | --- | --- | --- | --- |')
        for a in items:
            note = val(a[6]) if len(a) > 6 else '—'
            check = '親自看過' if a[4].strip() == 'SEEN' else '助手讀出'
            out.append(f'| {date(a[0])} | {a[1]} | {a[2]} | {val(a[3])} | {check} | {val(a[5])} | {note} |')
print('\n'.join(out))
