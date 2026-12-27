const KEY = 'sqlmaster.tests';

export interface SavedTestAttempt {
  answers: Record<string, string>;
  submitted: boolean;
  correctIds: string[];
  score: number;
  total: number;
}

type Store = Record<string, SavedTestAttempt>;

function readStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
}

function writeStore(store: Store): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* bỏ qua nếu localStorage không khả dụng */
  }
}

export function getTestAttempt(testId: string): SavedTestAttempt | null {
  return readStore()[testId] ?? null;
}

export function saveTestAttempt(testId: string, attempt: SavedTestAttempt): void {
  const store = readStore();
  store[testId] = attempt;
  writeStore(store);
}

export function clearTestAttempt(testId: string): void {
  const store = readStore();
  delete store[testId];
  writeStore(store);
}

export function getAllTestAttempts(): Store {
  return readStore();
}
