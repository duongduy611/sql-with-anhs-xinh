import { useLayoutEffect } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { useDatabase } from '../db/DatabaseProvider';
import { HeartIcon } from './HeartIcon';
import { ThemeSwitch } from './ThemeSwitch';

function Logo() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-indigo-600 dark:text-indigo-400"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
    </svg>
  );
}

const linkBase =
  'px-3 py-2 rounded-lg text-sm font-medium transition-colors';

function navClass({ isActive }: { isActive: boolean }) {
  return `${linkBase} ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
  }`;
}

function DatabaseStatus() {
  const { ready, error } = useDatabase();
  if (error) {
    return (
      <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300">
        Không khởi tạo được cơ sở dữ liệu: {error}
      </div>
    );
  }
  if (!ready) {
    return (
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
        Đang khởi tạo cơ sở dữ liệu Oracle trong trình duyệt…
      </div>
    );
  }
  return null;
}

export function Layout() {
  const { key } = useLocation();

  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
  }, [key]);

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-bold text-slate-800 dark:text-slate-100"
          >
            <Logo />
            Học SQL cùng Ánh Xinh <HeartIcon className="text-rose-500" />
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <ThemeSwitch />
            <nav className="flex flex-wrap items-center justify-end gap-1">
              <NavLink to="/" end className={navClass}>
                Trang chủ
              </NavLink>
              <NavLink to="/learn" className={navClass}>
                Học
              </NavLink>
              <NavLink to="/practice" className={navClass}>
                Luyện tập
              </NavLink>
              <NavLink to="/exercises" className={navClass}>
                Bài tập
              </NavLink>
              <NavLink to="/tests" className={navClass}>
                Kiểm tra
              </NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <DatabaseStatus />
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
        Học SQL cùng Ánh Xinh <HeartIcon className="text-rose-500" /> · Luyện SQL
        Oracle ngay trên trình duyệt
      </footer>
    </div>
  );
}
