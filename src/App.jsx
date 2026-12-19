import { Suspense } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { routes } from './routes.js';
import PageShell from './components/PageShell.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<PageShell Page={Component} />} />
        ))}
        {/* Automatic redirects from old .html URLs to clean slugs */}
        {routes.map(({ legacyPath, path }) => (
          <Route
            key={`legacy-${legacyPath}`}
            path={legacyPath}
            element={<Navigate to={path} replace />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
