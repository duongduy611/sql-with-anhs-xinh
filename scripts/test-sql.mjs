import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import initSqlJs from 'sql.js';

const { code } = await transform(readFileSync('src/lib/sqlExecution.ts', 'utf8'), {
  loader: 'ts', format: 'esm',
});
const { runSql, isBlankSql } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
const SQL = await initSqlJs();

test('blank SQL and comments are rejected', () => {
  assert.equal(isBlankSql(' -- comment\n /* note */ ; '), true);
  const db = new SQL.Database();
  try { assert.ok(runSql(db, '').error); } finally { db.close(); }
});

test('empty SELECT retains columns and can be followed by another statement', () => {
  const db = new SQL.Database();
  try {
    const result = runSql(db, 'SELECT 1 AS n WHERE 0; SELECT 2 AS n;');
    assert.equal(result.error, null);
    assert.deepEqual(result.results, [
      { columns: ['n'], rows: [] },
      { columns: ['n'], rows: [[2]] },
    ]);
  } finally { db.close(); }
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
