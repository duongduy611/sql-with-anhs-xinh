import initSqlJs from 'sql.js';
import type { Database, SqlJsStatic } from 'sql.js';
// Vite sẽ xử lý file WASM và trả về URL cuối cùng (đã hash khi build).
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { SCHEMA_SQL } from '../db/schema';
export { runSql, isBlankSql, type QueryResult, type RunOutcome } from './sqlExecution';

let sqlPromise: Promise<SqlJsStatic> | null = null;

/** Khởi tạo (một lần) engine SQLite biên dịch sang WebAssembly. */
export function getSqlEngine(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = initSqlJs({ locateFile: () => wasmUrl });
  }
  return sqlPromise;
}

/** Tạo một database mới trong bộ nhớ và nạp sẵn dữ liệu ngân hàng mẫu. */
export async function createDatabase(): Promise<Database> {
  const SQL = await getSqlEngine();
  const db = new SQL.Database();
  db.run(SCHEMA_SQL);
  return db;
}
