import { Link } from 'react-router-dom';
import { HeartIcon } from '../components/HeartIcon';
import { RunnableQuery } from '../components/RunnableQuery';
import { CONTENT_COUNTS } from '../content/counts';

function FeatureCard({
  to,
  title,
  desc,
  cta,
  icon,
}: {
  to: string;
  title: string;
  desc: string;
  cta: string;
  icon: string;
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500 hover:shadow-md"
    >
      <div className="mb-3 text-3xl">{icon}</div>
      <h3 className="mb-1 text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      <p className="mb-4 flex-1 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
      <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400 group-hover:underline">
        {cta} →
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-8 py-14 text-white shadow-lg">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            Chạy Oracle SQL ngay trên trình duyệt · Dữ liệu nghiệp vụ ngân hàng
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            Học Oracle SQL cùng Ánh Xinh <HeartIcon className="text-rose-200" />
          </h1>
          <p className="mt-4 text-lg text-indigo-100">
            Đọc bài giảng có ví dụ chạy được, thử truy vấn trực tiếp trên mô
            hình CMS/IST (khách hàng, tài khoản, thẻ, phí, chi nhánh) và tự
            chấm điểm với các bài tập từ dễ đến khó — không cần cài đặt gì.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/learn"
              className="rounded-xl bg-white px-5 py-2.5 font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              Bắt đầu học
            </Link>
            <Link
              to="/practice"
              className="rounded-xl bg-indigo-500/40 px-5 py-2.5 font-semibold text-white ring-1 ring-inset ring-white/40 transition hover:bg-indigo-500/60"
            >
              Mở sân chơi SQL
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        <FeatureCard
          to="/learn"
          icon="📘"
          title="Bài học"
          desc={`${CONTENT_COUNTS.lessons} bài giảng từ SELECT đến JOIN, truy vấn con và CTE — đủ các lệnh dùng trong bài tập, kèm ví dụ chạy được ngay.`}
          cta="Xem bài học"
        />
        <FeatureCard
          to="/practice"
          icon="⚡"
          title="Sân chơi SQL"
          desc="Trình soạn thảo có gợi ý cú pháp, chạy truy vấn tức thì trên dữ liệu CMS/IST mẫu và xem kết quả dạng bảng."
          cta="Thử ngay"
        />
        <FeatureCard
          to="/exercises"
          icon="🎯"
          title="Bài tập"
          desc={`${CONTENT_COUNTS.exercises} bài tập CMS/IST, gồm bộ luyện cũ và bài inquiry, phát hành, dập thẻ, PIN, báo cáo phí. Tự chấm điểm, có gợi ý và đáp án mẫu.`}
          cta="Luyện tập"
        />
        <FeatureCard
          to="/tests"
          icon="📝"
          title="Kiểm tra"
          desc={`${CONTENT_COUNTS.tests} đề kiểm tra, mỗi đề có trắc nghiệm lý thuyết và câu viết SQL. Đề tổng hợp gồm 10 câu trắc nghiệm và 30 câu SQL: 15 dễ, 10 trung bình, 5 khó.`}
          cta="Vào làm bài"
        />
      </section>

      <section>
        <h2 className="mb-1 text-xl font-semibold text-slate-800 dark:text-slate-100">
          Thử ngay một truy vấn
        </h2>
        <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
          Chỉnh sửa câu lệnh bên dưới rồi bấm “Chạy thử”. Dữ liệu là mô hình
          CMS/IST mẫu.
        </p>
        <RunnableQuery
          initialSql={
            'SELECT ENTITY_ID, LEDGER_BALANCE\nFROM IST_ACCOUNT\nWHERE LEDGER_BALANCE > 100000000\nORDER BY LEDGER_BALANCE DESC;'
          }
        />
      </section>
    </div>
  );
}
