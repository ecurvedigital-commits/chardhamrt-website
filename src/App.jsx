import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { routes } from './routes.js';
import PageShell from './components/PageShell.jsx';
import NotFound from './pages/NotFound.jsx';

const home = routes.find((r) => r.path === '/index.html');

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<PageShell Page={home.Component} />} />
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<PageShell Page={Component} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
