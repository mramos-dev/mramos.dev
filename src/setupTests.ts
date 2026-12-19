// jest-dom adds custom matchers for asserting on DOM nodes,
// e.g. expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';

// jsdom has no window.matchMedia. This stub reports every media query as not
// matching; tests that need a match can replace it with vi.stubGlobal.
const matchMedia = (query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
});
Object.defineProperty(window, 'matchMedia', { writable: true, value: matchMedia });

afterEach(() => {
  localStorage.clear();
  document.body.className = '';
  vi.unstubAllGlobals();
});
