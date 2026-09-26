import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/app';
import { env } from '@/config/env';

import '@fontsource-variable/nunito-sans';
import '@/styles/globals.css';

// A tab still running the previous release can ask for code files the new release removed. Reloading
// picks up the new release.
window.addEventListener('vite:preloadError', () => window.location.reload());

// Development only: answer the requests that have a mock handler (src/mocks/handlers.ts) in the browser.
// Production builds drop this block and the mocks entirely.
if (import.meta.env.DEV && env.VITE_API_MOCKING === 'enabled') {
  const { worker } = await import('@/mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

const container = document.getElementById('root');
if (!container) throw new Error('index.html has no #root element');

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
