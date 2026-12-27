import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TESTS,
  countByDifficulty,
  countByKind,
  isAnswered,
  type TestLevel,
} from '../content/tests';
import { getAllTestAttempts } from '../lib/testProgress';

const levelStyles: Record<TestLevel, string> = {
  'Cơ bản': 'bg-emerald-100 text-emerald-700',
  'Trung cấp': 'bg-amber-100 text-amber-700',
  'Nâng cao': 'bg-rose-100 text-rose-700',
  'Tổng hợp': 'bg-indigo-100 text-indigo-700',
};

export default function TestsPage() {
  const [attempts] = useState(() => getAllTestAttempts());
  const finished = TESTS.filter((item) => {
    const attempt = attempts[item.id];
    return Boolean(attempt?.submitted) && attempt?.total === item.questions.length;
  }).length;

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Bài kiểm tra SQL</h1>
          <p className="mt-1 text-slate-500">
            Mỗi đề có câu trắc nghiệm lý thuyết và câu viết SQL. Đề tổng hợp gồm
            10 câu trắc nghiệm và 30 câu SQL: 15 dễ, 10 trung bình, 5 khó. Làm
            hết câu rồi nộp bài để xem điểm và đáp án.
          </p>
        </div>
        <div className="rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
          Đã nộp {finished}/{TESTS.length}
        </div>
      </header>

      <div className="grid gap-4">
        {TESTS.map((item, index) => {
          const attempt = attempts[item.id];
          const submitted =
            Boolean(attempt?.submitted) &&
            attempt?.total === item.questions.length;
          const inProgress =
            !submitted &&
            item.questions.some((question) =>
              isAnswered(question, attempt?.answers?.[question.id]),
            );
          const mix = countByDifficulty(item.questions);
          const kinds = countByKind(item.questions);
          return (
            <Link
              key={item.id}
              to={`/tests/${item.slug}`}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-indigo-50 font-bold text-indigo-600">
                {index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-800 group-hover:text-indigo-700">
                    {item.title}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      levelStyles[item.level]
                    }`}
                  >
                    {item.level}
                  </span>
                  {submitted && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                      {attempt?.score}/{attempt?.total} điểm
                    </span>
                  )}
                  {inProgress && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                      Đang làm
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500">{item.summary}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {item.questions.length} câu
                  {kinds.choice > 0 ? ` · ${kinds.choice} trắc nghiệm` : ''}
                  {kinds.sql > 0 ? ` · ${kinds.sql} viết SQL` : ''}
                  {mix.Dễ > 0 ? ` · ${mix.Dễ} dễ` : ''}
                  {mix['Trung bình'] > 0 ? ` · ${mix['Trung bình']} trung bình` : ''}
                  {mix.Khó > 0 ? ` · ${mix.Khó} khó` : ''}
                  {` · khoảng ${item.minutes} phút`}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
