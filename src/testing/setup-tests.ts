import '@testing-library/jest-dom/vitest';

import { cleanup, configure } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { useSessionStore } from '@/auth/session-store';
import { server } from '@/mocks/server';

// jsdom has no <dialog> behaviour yet; give it the basics the UI relies on.
if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
}

// Pages load lazily and their data through the mock API: give findBy… queries a little longer than 1 s.
configure({ asyncUtilTimeout: 3000 });

// jsdom lacks a few browser APIs that Radix primitives use (positioning, pointer capture, scrolling).
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
Element.prototype.hasPointerCapture ??= () => false;
Element.prototype.releasePointerCapture ??= () => {};
Element.prototype.scrollIntoView ??= () => {};
// jsdom logs "not implemented" for scrolling the window (React Router's scroll restoration).
window.scrollTo = () => {};

// A request without a handler fails the test instead of reaching the network.
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  useSessionStore.setState({ session: null });
  localStorage.clear();
});

afterAll(() => server.close());
