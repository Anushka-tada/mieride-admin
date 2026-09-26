import { setupWorker } from 'msw/browser';

import { handlers } from './handlers';

/** Mock Service Worker for the browser. Started in src/main.tsx when VITE_API_MOCKING=enabled. */
export const worker = setupWorker(...handlers);
