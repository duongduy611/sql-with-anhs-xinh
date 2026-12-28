import { SCHEMA_TABLES } from '../db/schema';

interface Props {
  onInsert?: (text: string) => void;
}

/** Thanh tham chiếu lược đồ (tên bảng + cột) hiển thị cạnh trình soạn thảo. */
export function SchemaReference({ onInsert }: Props) {
  return (
    <div className="flex max-h-[min(28rem,70vh)] flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6.5rem)]">
      <div className="shrink-0 border-b border-slate-100 dark:border-slate-800 px-4 pb-3 pt-4">
        <h3 className="mb-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
          Lược đồ cơ sở dữ liệu
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Mô hình CMS/IST mẫu. Bấm vào tên cột để chèn nhanh.
        </p>
      </div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3">
        {SCHEMA_TABLES.map((table) => (
          <div
            key={table.name}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60"
          >
            <button
              type="button"
              onClick={() => onInsert?.(table.name)}
              className="flex w-full items-start justify-between gap-3 rounded-t-lg px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span className="shrink-0 font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                {table.name}
              </span>
              <span className="min-w-0 text-right text-xs text-slate-400 dark:text-slate-500">
                {table.description}
              </span>
            </button>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 px-3 pb-2">
              {table.columns.map((col) => (
                <li
                  key={col.name}
                  className="flex items-start justify-between gap-3 py-1"
                >
                  <button
                    type="button"
                    onClick={() => onInsert?.(col.name)}
                    className="shrink-0 font-mono text-xs text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
                  >
                    {col.name}
                  </button>
                  <span className="min-w-0 break-words text-right text-[11px] leading-4 text-slate-400 dark:text-slate-500">
                    {col.type}
                    {col.note ? ` · ${col.note}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
