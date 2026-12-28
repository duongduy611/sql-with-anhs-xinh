import { Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';

const LearnPage = lazy(() => import('./pages/LearnPage'));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const PracticePage = lazy(() => import('./pages/PracticePage'));
const ExercisesPage = lazy(() => import('./pages/ExercisesPage'));
const ExercisePage = lazy(() => import('./pages/ExercisePage'));
const TestsPage = lazy(() => import('./pages/TestsPage'));
const TestPage = lazy(() => import('./pages/TestPage'));

function LoadingPage() {
  return <p role="status" className="py-6 text-slate-500 dark:text-slate-400">Đang tải trang…</p>;
}

export default function App() {
  return (
    <Suspense fallback={<LoadingPage />}>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/learn/ham-sqlite" element={<Navigate to="/learn/ham-oracle" replace />} />
        <Route path="/learn/:slug" element={<LessonPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        <Route path="/exercises/:id" element={<ExercisePage />} />
        <Route path="/tests" element={<TestsPage />} />
        <Route path="/tests/:slug" element={<TestPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
