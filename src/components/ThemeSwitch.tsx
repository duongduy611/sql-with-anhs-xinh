import { useTheme } from './ThemeProvider';
import type { ThemePreference } from '../lib/theme';

const options: { id: ThemePreference; label: string; icon: string }[] = [
  { id: 'light', label: 'Sáng', icon: '☀' },
  { id: 'dark', label: 'Tối', icon: '☾' },
  { id: 'system', label: 'Hệ thống', icon: '▣' },
];

export function ThemeSwitch() {
  const { preference, setPreference } = useTheme();

  return (
    <div
      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800"
      role="radiogroup"
      aria-label="Giao diện"
    >
      {options.map((option) => {
        const selected = preference === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.label}
            title={option.label}
            onClick={() => setPreference(option.id)}
            className={`rounded-md px-2 py-1 text-xs font-medium transition ${
              selected
                ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-700 dark:text-indigo-200'
                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <span aria-hidden="true">{option.icon}</span>
            <span className="ml-1 hidden sm:inline">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
