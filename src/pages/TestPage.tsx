import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SqlEditor } from '../components/SqlEditor';
import { ResultsTable, ResultGrid } from '../components/ResultsTable';
import { SchemaReference } from '../components/SchemaReference';
import {
  countByDifficulty,
  countByKind,
  getTest,
  isAnswered,
  type ChoiceTestQuestion,
  type TestDifficulty,
  type TestLevel,
  type TestQuestion,
} from '../content/tests';
import { useDatabase } from '../db/DatabaseProvider';
import type { RunOutcome } from '../lib/sqlEngine';
import { type CheckResult } from '../lib/check';
import { gradeTestQuestion } from '../lib/gradeTest';
import {
  clearTestAttempt,
  getTestAttempt,
  saveTestAttempt,
} from '../lib/testProgress';

const levelStyles: Record<TestLevel, string> = {
  'Cơ bản': 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
  'Trung cấp': 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
  'Nâng cao': 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300',
  'Tổng hợp': 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300',
};

const difficultyStyles: Record<TestDifficulty, string> = {
  Dễ: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
  'Trung bình': 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
  Khó: 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300',
};

interface GradedQuestion {
  id: string;
  result: CheckResult;
}

function optionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

function ChoiceList({
  question,
  value,
  submitted,
  onChange,
}: {
  question: ChoiceTestQuestion;
  value: string;
  submitted: boolean;
  onChange: (optionId: string) => void;
}) {
  return (
    <div className="space-y-2">
      {question.options.map((option, optionIndex) => {
        const selected = value === option.id;
        const isCorrect = option.id === question.correctOptionId;
        let tone =
          'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/60';
        if (submitted) {
          if (isCorrect) {
            tone = 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50';
          } else if (selected) {
            tone = 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50';
          } else {
            tone = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900';
          }
        } else if (selected) {
          tone = 'border-indigo-400 bg-indigo-50 dark:bg-indigo-950/50';
        }

        return (
          <button
            key={option.id}
            type="button"
            disabled={submitted}
            onClick={() => onChange(option.id)}
            className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm text-slate-700 dark:text-slate-200 transition disabled:cursor-default ${tone}`}
          >
            <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {optionLetter(optionIndex)}
            </span>
            <span>{option.text}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function TestPage() {
  const { slug } = useParams();
  const test = slug ? getTest(slug) : undefined;
  const { runIsolated, ready } = useDatabase();

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [graded, setGraded] = useState<GradedQuestion[] | null>(null);
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const [grading, setGrading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!test) {
      setHydrated(true);
      return;
    }
    const saved = getTestAttempt(test.id);
    const stale = Boolean(saved?.submitted && saved.total !== test.questions.length);
    setIndex(0);
    setAnswers(saved?.answers ?? {});
    setSubmitted(Boolean(saved?.submitted) && !stale);
    setGraded(null);
    setOutcome(null);
    setHydrated(true);
  }, [test]);

  useEffect(() => {
    if (!test || !hydrated || submitted) return;
    saveTestAttempt(test.id, {
      answers,
      submitted: false,
      correctIds: [],
      score: 0,
      total: test.questions.length,
    });
  }, [answers, hydrated, submitted, test]);

  useEffect(() => {
    if (!test || !submitted || graded) return;
    let cancelled = false;
    void (async () => {
      const saved = getTestAttempt(test.id);
      const source = saved?.answers ?? answers;
      const nextGraded: GradedQuestion[] = [];
      for (const item of test.questions) {
        const result = await gradeTestQuestion(item, source[item.id] ?? '');
        nextGraded.push({ id: item.id, result });
      }
      if (!cancelled) setGraded(nextGraded);
    })();
    return () => {
      cancelled = true;
    };
  }, [answers, graded, submitted, test]);

  const question = test?.questions[index];
  const sql = question?.kind === 'sql' ? (answers[question.id] ?? '') : '';
  const answeredCount = useMemo(() => {
    if (!test) return 0;
    return test.questions.filter((item) => isAnswered(item, answers[item.id]))
      .length;
  }, [answers, test]);

  if (!test || !question) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center">
        <p className="text-slate-600 dark:text-slate-300">Không tìm thấy bài kiểm tra này.</p>
        <Link
          to="/tests"
          className="mt-3 inline-block text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          ← Về danh sách kiểm tra
        </Link>
      </div>
    );
  }

  const currentTest = test;
  const currentQuestion = question;

  async function handleRun() {
    if (currentQuestion.kind !== 'sql') return;
    setOutcome(await runIsolated(sql));
  }

  function insert(text: string) {
    if (submitted || currentQuestion.kind !== 'sql') return;
    setAnswers((prev) => {
      const current = prev[currentQuestion.id] ?? '';
      const needsSpace = current.length > 0 && !/\s$/.test(current);
      return {
        ...prev,
        [currentQuestion.id]: current + (needsSpace ? ' ' : '') + text,
      };
    });
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setOutcome(null);
  }

  async function handleSubmit() {
    if (grading) return;
    const blank = currentTest.questions.length - answeredCount;
    if (blank > 0) {
      const ok = window.confirm(
        `Còn ${blank} câu chưa trả lời. Nộp bài vẫn chấm các câu đó là sai. Tiếp tục nộp?`,
      );
      if (!ok) return;
    }

    setGrading(true);
    setOutcome(null);
    try {
      const nextGraded: GradedQuestion[] = [];
      for (const item of currentTest.questions) {
        const result = await gradeTestQuestion(item, answers[item.id] ?? '');
        nextGraded.push({ id: item.id, result });
      }
      const correctIds = nextGraded
        .filter((item) => item.result.correct)
        .map((item) => item.id);
      setGraded(nextGraded);
      setSubmitted(true);
      saveTestAttempt(currentTest.id, {
        answers,
        submitted: true,
        correctIds,
        score: correctIds.length,
        total: currentTest.questions.length,
      });
    } finally {
      setGrading(false);
    }
  }

  function handleRetake() {
    clearTestAttempt(currentTest.id);
    setAnswers({});
    setSubmitted(false);
    setGraded(null);
    setIndex(0);
    setOutcome(null);
  }

  const currentGrade = graded?.find((item) => item.id === currentQuestion.id);
  const score = graded?.filter((item) => item.result.correct).length ?? 0;
  const passMark = Math.ceil(currentTest.questions.length * 0.8);
  const passed = score >= passMark;
  const mix = countByDifficulty(currentTest.questions);
  const kinds = countByKind(currentTest.questions);
  const isSql = currentQuestion.kind === 'sql';

  return (
    <div>
      <Link to="/tests" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
        ← Danh sách kiểm tra
      </Link>

      <header className="mt-3 mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{currentTest.title}</h1>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${ levelStyles[currentTest.level] }`}
            >
              {currentTest.level}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{currentTest.summary}</p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            {[
              kinds.choice > 0 ? `${kinds.choice} câu trắc nghiệm` : '',
              kinds.sql > 0 ? `${kinds.sql} câu viết SQL` : '',
              mix.Dễ > 0 ? `${mix.Dễ} câu dễ` : '',
              mix['Trung bình'] > 0 ? `${mix['Trung bình']} câu trung bình` : '',
              mix.Khó > 0 ? `${mix.Khó} câu khó` : '',
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
        <div className="rounded-full bg-slate-100 dark:bg-slate-800 px-4 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
          {submitted
            ? `Điểm ${score}/${currentTest.questions.length}`
            : `Đã trả lời ${answeredCount}/${currentTest.questions.length} câu`}
        </div>
      </header>

      {submitted && graded && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm ${
            passed
              ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
              : 'border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
          }`}
        >
          <p className="font-semibold">
            {passed
              ? `Đạt. Bạn làm đúng ${score}/${currentTest.questions.length} câu.`
              : `Chưa đạt. Bạn làm đúng ${score}/${currentTest.questions.length} câu. Cần ít nhất ${passMark} câu đúng.`}
          </p>
          <button
            type="button"
            onClick={handleRetake}
            className="mt-2 text-sm font-medium underline"
          >
            Làm lại đề này
          </button>
        </div>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {currentTest.questions.map((item, itemIndex) => {
          const written = isAnswered(item, answers[item.id]);
          const grade = graded?.find((row) => row.id === item.id);
          const active = itemIndex === index;
          let tone = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
          if (grade) {
            tone = grade.result.correct
              ? 'bg-emerald-500 text-white'
              : 'bg-rose-500 text-white';
          } else if (written) {
            tone = 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300';
          }
          if (active) tone += ' ring-2 ring-indigo-400 ring-offset-1 dark:ring-offset-slate-950';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(itemIndex)}
              className={`h-9 w-9 rounded-full text-sm font-semibold ${tone}`}
              aria-label={`Câu ${itemIndex + 1}, ${item.kind === 'choice' ? 'trắc nghiệm' : 'viết SQL'}, ${item.difficulty}`}
            >
              {itemIndex + 1}
            </button>
          );
        })}
      </div>

      <div className={`grid gap-6 ${isSql ? 'lg:grid-cols-3' : ''}`}>
        <div className={`space-y-4 ${isSql ? 'lg:col-span-2' : ''}`}>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Câu {index + 1} · {currentQuestion.topic}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
                {currentQuestion.title}
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${ difficultyStyles[currentQuestion.difficulty] }`}
              >
                {currentQuestion.difficulty}
              </span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                {kindLabel(currentQuestion)}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 text-slate-700 dark:text-slate-200">
            {currentQuestion.prompt}
          </div>

          {currentQuestion.kind === 'choice' ? (
            <ChoiceList
              question={currentQuestion}
              value={answers[currentQuestion.id] ?? ''}
              submitted={submitted}
              onChange={(optionId) => {
                if (submitted) return;
                setAnswers((prev) => ({
                  ...prev,
                  [currentQuestion.id]: optionId,
                }));
              }}
            />
          ) : (
            <SqlEditor
              key={currentQuestion.id}
              value={sql}
              onChange={(value) => {
                if (submitted) return;
                setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
              }}
              onRun={handleRun}
              height="200px"
              readOnly={submitted}
            />
          )}

          <div className="flex flex-wrap items-center gap-3">
            {isSql && (
              <button
                type="button"
                onClick={handleRun}
                disabled={!ready}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                ▶ Chạy thử
              </button>
            )}
            {!submitted && (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!ready || grading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {grading ? 'Đang chấm…' : 'Nộp bài'}
              </button>
            )}
            {!submitted && (
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {isSql
                  ? 'Chạy thử để xem kết quả. Điểm chỉ tính khi nộp bài.'
                  : 'Chọn một đáp án. Điểm chỉ tính khi nộp bài.'}
              </span>
            )}
          </div>

          {currentGrade && (
            <div
              className={`rounded-lg border px-4 py-3 text-sm ${
                currentGrade.result.correct
                  ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                  : 'border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300'
              }`}
            >
              <span className="font-semibold">
                {currentGrade.result.correct ? '✓ Đúng. ' : '✗ Chưa đúng. '}
              </span>
              {currentQuestion.kind === 'choice'
                ? currentGrade.result.message
                : currentGrade.result.correct
                  ? 'Kết quả khớp với đáp án.'
                  : currentGrade.result.message}
            </div>
          )}

          {currentGrade &&
            currentQuestion.kind === 'sql' &&
            !currentGrade.result.correct &&
            currentGrade.result.userResult && (
              <div>
                <p className="mb-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                  Kết quả của bạn
                </p>
                <ResultGrid
                  result={currentGrade.result.userResult}
                  maxHeight="240px"
                />
              </div>
            )}

          {currentGrade &&
            currentQuestion.kind === 'sql' &&
            !currentGrade.result.correct &&
            currentGrade.result.expectedResult && (
              <div>
                <p className="mb-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                  Kết quả mong đợi
                </p>
                <ResultGrid
                  result={currentGrade.result.expectedResult}
                  maxHeight="240px"
                />
              </div>
            )}

          {submitted && currentQuestion.kind === 'sql' && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-900 px-4 py-3">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
                Đáp án mẫu
              </p>
              <pre className="overflow-auto whitespace-pre-wrap font-mono text-sm text-emerald-300">
                {currentQuestion.solutionSql}
              </pre>
            </div>
          )}

          {outcome && isSql && (
            <div>
              <p className="mb-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                Kết quả chạy thử
              </p>
              <ResultsTable outcome={outcome} />
            </div>
          )}

          <nav className="flex items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-700 pt-5">
            {index > 0 ? (
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                className="text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                ← Câu trước
              </button>
            ) : (
              <span />
            )}
            {index < currentTest.questions.length - 1 ? (
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                className="text-sm text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Câu tiếp →
              </button>
            ) : (
              <span />
            )}
          </nav>
        </div>

        {isSql && (
          <div className="lg:col-span-1 lg:self-start">
            <SchemaReference onInsert={insert} />
          </div>
        )}
      </div>
    </div>
  );
}

function kindLabel(question: TestQuestion): string {
  return question.kind === 'choice' ? 'Trắc nghiệm' : 'Viết SQL';
}
