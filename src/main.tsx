import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import './index.css';

const rootEl = document.getElementById('root');

if (rootEl) {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const app = (
    <StrictMode>
      <BrowserRouter basename={baseUrl}>
        <AppRoutes />
      </BrowserRouter>
    </StrictMode>
  );

  const normalizedBase = baseUrl === '/' ? '' : baseUrl.replace(/\/+$/, '');
  let routePath = window.location.pathname;
  if (normalizedBase && routePath.startsWith(normalizedBase)) {
    routePath = routePath.slice(normalizedBase.length) || '/';
  }
  const cleanPathname = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
  const ssrRoute = rootEl.getAttribute('data-ssr-route');
  const canHydrate =
    rootEl.firstElementChild !== null &&
    ssrRoute !== null &&
    ssrRoute === cleanPathname;

  if (canHydrate) {
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
}
