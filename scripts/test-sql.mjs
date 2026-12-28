import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import initSqlJs from 'sql.js';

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

const { runSql, isBlankSql } = await loadSqlExecution();
const { toSqliteSql } = await import(
  'data:text/javascript;base64,' +
    Buffer.from(
      (
        await transform(readFileSync('src/lib/oracleDialect.ts', 'utf8'), {
          loader: 'ts',
          format: 'esm',
        })
      ).code,
    ).toString('base64')
);
const SQL = await initSqlJs();

test('blank SQL and comments are rejected', () => {
  assert.equal(isBlankSql(' -- comment\n /* note */ ; '), true);
  const db = new SQL.Database();
  try { assert.ok(runSql(db, '').error); } finally { db.close(); }
});

test('empty SELECT retains columns and can be followed by another statement', () => {
  const db = new SQL.Database();
  try {
    db.run("CREATE TABLE dual (dummy TEXT); INSERT INTO dual VALUES ('X');");
    const result = runSql(db, 'SELECT 1 AS n FROM dual WHERE 0; SELECT 2 AS n FROM dual;');
    assert.equal(result.error, null);
    assert.deepEqual(result.results, [
      { columns: ['n'], rows: [] },
      { columns: ['n'], rows: [[2]] },
    ]);
  } finally {
    db.close();
  }
});

test('changes are counted once and errors leave the database usable', () => {
  const db = new SQL.Database();
  try {
    assert.equal(runSql(db, 'CREATE TABLE t (n); INSERT INTO t VALUES (1), (2);').rowsAffected, 2);
    assert.equal(runSql(db, 'SELECT * FROM t; CREATE INDEX idx ON t(n);').rowsAffected, 0);
    assert.ok(runSql(db, 'SELECT missing FROM t;').error);
    assert.deepEqual(runSql(db, 'SELECT n FROM t ORDER BY n;').results[0].rows, [[1], [2]]);
  } finally { db.close(); }
});

test('Oracle FETCH, NVL and DATE literals run on the in-browser engine', () => {
  const db = new SQL.Database();
  try {
    db.run(`
      CREATE TABLE accounts (account_number TEXT, balance REAL, opened_date TEXT);
      INSERT INTO accounts VALUES ('A', 30, '2022-01-01'), ('B', 20, '2021-01-01'), ('C', 10, '2023-01-01');
      CREATE TABLE customers (full_name TEXT, email TEXT);
      INSERT INTO customers VALUES ('An', NULL);
      CREATE TABLE dual (dummy TEXT);
      INSERT INTO dual VALUES ('X');
    `);

    const top = runSql(
      db,
      'SELECT account_number FROM accounts ORDER BY balance DESC FETCH FIRST 2 ROWS ONLY',
    );
    assert.equal(top.error, null);
    assert.deepEqual(top.results[0].rows, [['A'], ['B']]);

    const page = runSql(
      db,
      'SELECT account_number FROM accounts ORDER BY balance DESC OFFSET 1 ROWS FETCH NEXT 1 ROWS ONLY',
    );
    assert.equal(page.error, null);
    assert.deepEqual(page.results[0].rows, [['B']]);

    const nvl = runSql(db, "SELECT NVL(email, 'chua co') AS email FROM customers");
    assert.equal(nvl.error, null);
    assert.deepEqual(nvl.results[0].rows, [['chua co']]);

    const dated = runSql(
      db,
      "SELECT account_number FROM accounts WHERE opened_date >= DATE '2022-01-01' ORDER BY account_number",
    );
    assert.equal(dated.error, null);
    assert.deepEqual(dated.results[0].rows, [['A'], ['C']]);

    const toDate = runSql(
      db,
      "SELECT account_number FROM accounts WHERE opened_date >= TO_DATE('2022-01-01', 'YYYY-MM-DD') ORDER BY account_number",
    );
    assert.equal(toDate.error, null);
    assert.deepEqual(toDate.results[0].rows, [['A'], ['C']]);

    assert.match(runSql(db, 'SELECT * FROM accounts LIMIT 1').error ?? '', /FETCH FIRST/);
    assert.equal(
      toSqliteSql("SELECT 'FETCH FIRST 9 ROWS ONLY' AS note FROM dual").sql.includes('LIMIT 9'),
      false,
    );
  } finally {
    db.close();
  }
});
