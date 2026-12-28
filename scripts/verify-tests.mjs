// Kiểm tra: thực thi solutionSql của câu viết SQL, và kiểm tra câu trắc nghiệm.
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import initSqlJs from 'sql.js';

async function loadTs(path) {
  const src = readFileSync(path, 'utf8');
  const { code } = await transform(src, { loader: 'ts', format: 'esm' });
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
const { TESTS, countTestQuestions, countByDifficulty, countByKind } = await loadTs(
  'src/content/tests.ts',
);
const { CONTENT_COUNTS } = await loadTs('src/content/counts.ts');
const { runSql } = await loadSqlExecution();

if (CONTENT_COUNTS.tests !== TESTS.length) {
  throw new Error('Content counts are out of date. Update src/content/counts.ts.');
}

const questionIds = TESTS.flatMap((item) => item.questions.map((q) => q.id));
if (
  new Set(TESTS.map((item) => item.id)).size !== TESTS.length ||
  new Set(TESTS.map((item) => item.slug)).size !== TESTS.length ||
  new Set(questionIds).size !== questionIds.length
) {
  throw new Error('Duplicate test IDs, slugs, or question IDs.');
}

const comprehensive = TESTS.find((item) => item.slug === 'tong-hop');
if (!comprehensive) {
  throw new Error('Missing comprehensive test tong-hop.');
}
const sqlQuestions = comprehensive.questions.filter((item) => item.kind === 'sql');
const choiceQuestions = comprehensive.questions.filter((item) => item.kind === 'choice');
const mix = countByDifficulty(sqlQuestions);
if (
  sqlQuestions.length !== 30 ||
  mix['Dễ'] !== 15 ||
  mix['Trung bình'] !== 10 ||
  mix['Khó'] !== 5
) {
  throw new Error(
    `Comprehensive SQL section must have 30 questions: 15 easy, 10 medium, 5 hard. Got ${sqlQuestions.length} (${mix['Dễ']}/${mix['Trung bình']}/${mix['Khó']}).`,
  );
}
if (choiceQuestions.length !== 10) {
  throw new Error(
    `Comprehensive test must have 10 theory multiple-choice questions. Got ${choiceQuestions.length}.`,
  );
}

for (const exam of TESTS) {
  const kinds = countByKind(exam.questions);
  if (kinds.choice < 1 || kinds.sql < 1) {
    throw new Error(
      `${exam.slug} must include both theory multiple-choice and SQL writing questions.`,
    );
  }
}

const SQL = await initSqlJs({ locateFile: (f) => 'node_modules/sql.js/dist/' + f });

let fails = 0;
let empty = 0;
for (const exam of TESTS) {
  for (const question of exam.questions) {
    if (question.kind === 'choice') {
      const optionIds = question.options.map((option) => option.id);
      if (
        question.options.length < 2 ||
        new Set(optionIds).size !== optionIds.length ||
        !optionIds.includes(question.correctOptionId) ||
        !question.explanation?.trim() ||
        question.options.some((option) => !option.text?.trim())
      ) {
        fails++;
        console.log(`FAIL   ${question.id}  ${question.title}  ::  câu trắc nghiệm không hợp lệ`);
      }
      continue;
    }

    if (question.kind !== 'sql' || !question.solutionSql?.trim()) {
      fails++;
      console.log(`FAIL   ${question.id}  ${question.title}  ::  thiếu solutionSql`);
      continue;
    }

    const db = new SQL.Database();
    db.run(SCHEMA_SQL);
    try {
      const outcome = runSql(db, question.solutionSql);
      if (outcome.error) throw new Error(outcome.error);
      const rows = outcome.results.at(-1)?.rows.length ?? 0;
      if (rows === 0) {
        empty++;
        console.log(`EMPTY  ${question.id}  ${question.title}  (0 dòng)`);
      }
    } catch (e) {
      fails++;
      console.log(`FAIL   ${question.id}  ${question.title}  ::  ${e.message}`);
    }
    db.close();
  }
}

console.log('--------------------------------------------------');
console.log(
  `Tổng đề: ${TESTS.length} | Câu: ${countTestQuestions()} | Lỗi: ${fails} | Rỗng: ${empty}`,
);
process.exit(fails > 0 || empty > 0 ? 1 : 0);
