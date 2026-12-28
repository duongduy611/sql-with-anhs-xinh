import type { Database } from 'sql.js';
import { toSqliteSql } from './oracleDialect';

export interface QueryResult {
  columns: string[];
  rows: unknown[][];
}

export interface RunOutcome {
  results: QueryResult[];
  error: string | null;
  elapsedMs: number;
  rowsAffected: number;
}

export function isBlankSql(sql: string): boolean {
  const withoutComments = sql
    .replace(/--[^\n]*/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '');
  return withoutComments.replace(/;/g, '').trim() === '';
}

/** Execute each statement while retaining column names for empty result sets. */
export function runSql(db: Database, sql: string): RunOutcome {
  if (isBlankSql(sql)) {
    return { results: [], error: 'Hãy nhập câu SQL trước khi chạy.', elapsedMs: 0, rowsAffected: 0 };
  }

  const translated = toSqliteSql(sql);
  if (translated.error) {
    return { results: [], error: translated.error, elapsedMs: 0, rowsAffected: 0 };
  }

  const start = performance.now();
  try {
    const results: QueryResult[] = [];
    const changesBefore = Number(db.exec('SELECT total_changes()')[0].values[0][0]);
    for (const statement of db.iterateStatements(translated.sql)) {
      try {
        const columns = statement.getColumnNames();
        const rows: unknown[][] = [];
        while (statement.step()) rows.push(statement.get());
        if (columns.length) results.push({ columns, rows });
      } finally {
        statement.free();
      }
    }
    const changesAfter = Number(db.exec('SELECT total_changes()')[0].values[0][0]);
    return { results, error: null, elapsedMs: performance.now() - start, rowsAffected: changesAfter - changesBefore };
  } catch (e) {
    return {
      results: [],
      error: e instanceof Error ? e.message : String(e),
      elapsedMs: performance.now() - start,
      rowsAffected: 0,
    };
  }
}
