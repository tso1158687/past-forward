// Lists every unit position a chapter's data holds as markdown tables, so that the research
// document shows exactly what the data holds instead of a copy made by hand.
//
// Usage, from the project root:
//   node tools/research/units-table.mjs <chapter-id>                     print the tables
//   node tools/research/units-table.mjs <chapter-id> --check <file.md>   check a document has them
//
// Unlike units_table.py, which reads the TypeScript source of the France and Vyazma chapters, this
// one loads the chapter itself, so it does not depend on how a chapter names its helpers. It was
// written for the Shanghai chapter. It bundles the chapter with the esbuild that Angular's build
// tooling installs; nothing is written inside the project.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const [chapterId, flag, documentPath] = process.argv.slice(2);
if (!chapterId || (flag && (flag !== '--check' || !documentPath))) {
  console.error('Usage: node tools/research/units-table.mjs <chapter-id> [--check <file.md>]');
  process.exit(2);
}

const scenario = await loadScenario(chapterId);
const tables = scenario.units.map((unit) => unitTable(unit, scenario.epoch));
const positions = scenario.units.flatMap((unit) => unit.positions);
const seen = positions.filter((position) => position.certainty === 'confirmed').length;
const summary = `${scenario.units.length} units, ${positions.length} positions, ${seen} read first-hand`;

if (flag === '--check') {
  const document = readFileSync(documentPath, 'utf8');
  const missing = tables
    .flatMap((table) => table.split('\n'))
    .filter((line) => line && !document.includes(line));
  for (const line of missing) console.error(`not in the document: ${line}`);
  console.error(`${summary}; ${missing.length} line(s) missing from ${documentPath}`);
  process.exit(missing.length ? 1 : 0);
}
console.log(tables.join('\n\n'));
console.error(summary);

/** Bundles the chapter's data into a temporary module and returns its scenario. */
async function loadScenario(id) {
  const folder = mkdtempSync(join(tmpdir(), 'units-table-'));
  try {
    const bundle = join(folder, 'chapter.mjs');
    execFileSync('node_modules/.bin/esbuild', [
      `src/app/data/scenarios/${id}/chapter.ts`,
      '--bundle',
      '--format=esm',
      '--log-level=error',
      `--outfile=${bundle}`,
    ]);
    const module = await import(pathToFileURL(bundle).href);
    const chapter = Object.values(module).find((value) => value?.scenario?.units);
    if (!chapter) throw new Error(`The chapter "${id}" exports nothing with a scenario`);
    return chapter.scenario;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

function unitTable(unit, epoch) {
  const heading = `### ${unit.name['zh-TW']}（\`${unit.id}\`）`;
  const stands = `代表什麼：${unit.placement['zh-TW']}`;
  const header =
    '| 日期 | 經度 | 緯度 | 核對 | 約略 | 接續前一筆 | 說明（資料裡的文字） | 約略的原因 | 來源 |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- |';
  const rows = unit.positions.map((position) =>
    [
      '',
      dateOf(epoch, position.day),
      position.location.lon,
      position.location.lat,
      position.certainty === 'confirmed' ? '親自看過' : '助手讀出',
      position.estimated ? '是' : '否',
      position.breaksMovement ? '否（換了代表的部隊）' : '是',
      cell(position.description['zh-TW']),
      cell(position.note?.['zh-TW']) || '—',
      position.sourceIds.map((sourceId) => `\`${sourceId}\``).join('、'),
      '',
    ]
      .join(' | ')
      .trim(),
  );
  return [heading, '', stands, '', header, ...rows].join('\n');
}

/** Month and day of a scenario day, counted from the scenario's first day. */
function dateOf(epoch, day) {
  const date = new Date(Date.UTC(epoch.year, epoch.month - 1, epoch.day + day));
  return `${date.getUTCMonth() + 1}/${date.getUTCDate()}`;
}

/** Text that is safe inside a table cell. */
function cell(text) {
  return (text ?? '').replace(/\|/g, '／');
}
