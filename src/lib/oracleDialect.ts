/**
 * Dịch SQL Oracle sang SQLite trước khi chạy trên sql.js.
 * Học viên viết phương ngữ Oracle; engine trong trình duyệt vẫn là SQLite.
 */

const LITERAL =
  /('(?:''|[^'])*'|"(?:[^"]|"")*"|--[^\n]*|\/\*[\s\S]*?\*\/)/g;

function protectLiterals(sql: string): { text: string; literals: string[] } {
  const literals: string[] = [];
  const text = sql.replace(LITERAL, (match) => {
    literals.push(match);
    return `\u0000${literals.length - 1}\u0000`;
  });
  return { text, literals };
}

function restoreLiterals(sql: string, literals: string[]): string {
  return sql.replace(/\u0000(\d+)\u0000/g, (_, index) => literals[Number(index)]);
}

function literalValue(token: string, literals: string[]): string | null {
  const match = token.match(/^\u0000(\d+)\u0000$/);
  if (!match) return null;
  return literals[Number(match[1])] ?? null;
}

function unquote(literal: string): string {
  if (literal.startsWith("'") && literal.endsWith("'")) {
    return literal.slice(1, -1).replace(/''/g, "'");
  }
  return literal;
}

function rewriteDateLiterals(sql: string, literals: string[]): string {
  let next = sql.replace(/\bDATE\s+(\u0000\d+\u0000)/gi, (_, token: string) => token);
  next = next.replace(
    /\bTO_DATE\s*\(\s*(\u0000\d+\u0000)\s*,\s*(\u0000\d+\u0000)\s*\)/gi,
    (full, valueToken: string, formatToken: string) => {
      const format = literalValue(formatToken, literals);
      if (!format) return full;
      const normalized = unquote(format).toUpperCase().replace(/[-/.\s]/g, '');
      if (normalized === 'YYYYMMDD') return valueToken;
      return full;
    },
  );
  return next;
}

function rewriteFetch(sql: string): string {
  let next = sql.replace(
    /\bOFFSET\s+(\d+)\s+ROWS?\s+FETCH\s+(?:FIRST|NEXT)\s+(\d+)\s+ROWS?\s+ONLY\b/gi,
    'LIMIT $2 OFFSET $1',
  );
  next = next.replace(
    /\bFETCH\s+(?:FIRST|NEXT)\s+(\d+)\s+ROWS?\s+ONLY\b/gi,
    'LIMIT $1',
  );
  next = next.replace(/\bOFFSET\s+(\d+)\s+ROWS?\b/gi, 'LIMIT -1 OFFSET $1');
  return next;
}

function findMatchingParen(sql: string, openIndex: number): number {
  let depth = 0;
  for (let i = openIndex; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitArgs(argSql: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of argSql) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      args.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

function rewriteFunction(
  sql: string,
  name: string,
  rewrite: (args: string[]) => string | null,
): string {
  const pattern = new RegExp(`\\b${name}\\s*\\(`, 'gi');
  let result = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(sql))) {
    const openIndex = match.index + match[0].length - 1;
    const closeIndex = findMatchingParen(sql, openIndex);
    if (closeIndex < 0) break;
    const args = splitArgs(sql.slice(openIndex + 1, closeIndex));
    const replacement = rewrite(args);
    result += sql.slice(lastIndex, match.index);
    result += replacement ?? sql.slice(match.index, closeIndex + 1);
    lastIndex = closeIndex + 1;
    pattern.lastIndex = closeIndex + 1;
  }
  return result + sql.slice(lastIndex);
}

function rewriteNvl2(sql: string): string {
  return rewriteFunction(sql, 'NVL2', (args) => {
    if (args.length !== 3) return null;
    return `(CASE WHEN ${args[0]} IS NOT NULL THEN ${args[1]} ELSE ${args[2]} END)`;
  });
}

function rewriteDecode(sql: string): string {
  return rewriteFunction(sql, 'DECODE', (args) => {
    if (args.length < 3) return null;
    const expr = args[0];
    const pairs = args.slice(1);
    const hasElse = pairs.length % 2 === 1;
    const elseExpr = hasElse ? pairs[pairs.length - 1] : 'NULL';
    const cases: string[] = [];
    const limit = hasElse ? pairs.length - 1 : pairs.length;
    for (let i = 0; i < limit; i += 2) {
      cases.push(`WHEN ${expr} = ${pairs[i]} THEN ${pairs[i + 1]}`);
    }
    return `(CASE ${cases.join(' ')} ELSE ${elseExpr} END)`;
  });
}

function sqliteDialectError(sql: string): string | null {
  if (/\bLIMIT\b/i.test(sql)) {
    return 'Trong Oracle hãy dùng FETCH FIRST n ROWS ONLY, không dùng LIMIT.';
  }
  if (/\bIFNULL\s*\(/i.test(sql)) {
    return 'Trong Oracle hãy dùng NVL hoặc COALESCE, không dùng IFNULL.';
  }
  if (/\bstrftime\s*\(/i.test(sql)) {
    return 'Trong Oracle hãy dùng TO_CHAR, không dùng strftime.';
  }
  return null;
}

export function toSqliteSql(sql: string): { sql: string; error: string | null } {
  const { text, literals } = protectLiterals(sql);
  const dialectError = sqliteDialectError(text);
  if (dialectError) return { sql, error: dialectError };

  let next = text;
  next = rewriteDateLiterals(next, literals);
  next = next.replace(/\bNVL\s*\(/gi, 'IFNULL(');
  next = rewriteNvl2(next);
  next = rewriteDecode(next);
  next = next.replace(/\bSYSDATE\b/gi, "date('now')");
  next = next.replace(/\bMINUS\b/gi, 'EXCEPT');
  next = rewriteFetch(next);
  return { sql: restoreLiterals(next, literals), error: null };
}
