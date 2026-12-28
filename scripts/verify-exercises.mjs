// Kiểm tra: thực thi solutionSql của bài tập và ví dụ bài giảng sau khi dịch Oracle sang SQLite.
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import initSqlJs from 'sql.js';

async function loadTs(path) {
  const src = readFileSync(path, 'utf8');
  const { code } = await transform(src, { loader: 'ts', format: 'esm' });
  const url = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  return import(url);
}

async function loadExercises() {
  const bundled = await transform(readFileSync('src/content/exercises.ts', 'utf8'), {
    loader: 'ts',
    format: 'esm',
  });
  const extra = await transform(readFileSync('src/content/exercises-extra.ts', 'utf8'), {
    loader: 'ts',
    format: 'esm',
  });
  const extraUrl = 'data:text/javascript;base64,' + Buffer.from(extra.code.replace(/import type \{ Exercise \} from '\.\/exercises';\r?\n/, '')).toString('base64');
  const code = bundled.code.replace(
    /import \{ EXTRA_EXERCISES \} from ['"]\.\/exercises-extra['"];/,
    `import { EXTRA_EXERCISES } from ${JSON.stringify(extraUrl)};`,
  );
  const url = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  return import(url);
}

async function loadSqlExecution() {
  const dialect = await transform(readFileSync('src/lib/oracleDialect.ts', 'utf8'), {
    loader: 'ts',
    format: 'esm',
  });
  const dialectUrl =
    'data:text/javascript;base64,' + Buffer.from(dialect.code).toString('base64');
  const execution = await transform(readFileSync('src/lib/sqlExecution.ts', 'utf8'), {
    loader: 'ts',
    format: 'esm',
  });
  const code = execution.code.replace(
    /from ['"]\.\/oracleDialect['"]/,
    `from ${JSON.stringify(dialectUrl)}`,
  );
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}

const { SCHEMA_SQL } = await loadTs('src/db/schema.ts');
const { EXERCISES } = await loadExercises();
const { LESSONS } = await loadTs('src/content/lessons.ts');
const { CONTENT_COUNTS } = await loadTs('src/content/counts.ts');
const { runSql } = await loadSqlExecution();

if (CONTENT_COUNTS.lessons !== LESSONS.length || CONTENT_COUNTS.exercises !== EXERCISES.length) {
  throw new Error('Content counts are out of date. Update src/content/counts.ts.');
}
if (new Set(EXERCISES.map((ex) => ex.id)).size !== EXERCISES.length ||
    new Set(LESSONS.map((lesson) => lesson.slug)).size !== LESSONS.length) {
  throw new Error('Duplicate exercise IDs or lesson slugs.');
}

const SQL = await initSqlJs({ locateFile: (f) => 'node_modules/sql.js/dist/' + f });

let fails = 0;
let empty = 0;
for (const ex of EXERCISES) {
  const db = new SQL.Database();
  db.run(SCHEMA_SQL);
  try {
    const outcome = runSql(db, ex.solutionSql);
    if (outcome.error) throw new Error(outcome.error);
    const rows = outcome.results.at(-1)?.rows.length ?? 0;
    if (rows === 0) {
      empty++;
      console.log(`EMPTY  ${ex.id}  ${ex.title}  (0 dòng)`);
    }
  } catch (e) {
    fails++;
    console.log(`FAIL   ${ex.id}  ${ex.title}  ::  ${e.message}`);
  }
  db.close();
}

for (const lesson of LESSONS) {
  for (const block of lesson.blocks) {
    if (block.kind !== 'code') continue;
    const db = new SQL.Database();
    db.run(SCHEMA_SQL);
    try {
      const outcome = runSql(db, block.sql);
      if (outcome.error) throw new Error(outcome.error);
    } catch (e) {
      fails++;
      console.log(`FAIL   lesson:${lesson.slug}  ::  ${e.message}`);
    }
    db.close();
  }
}

console.log('--------------------------------------------------');
console.log(`Tổng bài tập: ${EXERCISES.length} | Lỗi: ${fails} | Rỗng: ${empty}`);
process.exit(fails > 0 ? 1 : 0);
