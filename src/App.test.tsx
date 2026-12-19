import { Classes } from '@blueprintjs/core';
import { render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import App from './App';
import { About } from './components';
import { getInitialTheme } from './utilities';

// Writing tests for your own website that only you will support is a bit silly... right??

const preferDark = (prefersDark: boolean) =>
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: prefersDark && query === '(prefers-color-scheme: dark)',
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

test('renders my name in the header', () => {
  render(<App />);
  expect(screen.getByText(/marco ramos/i)).toBeInTheDocument();
});

describe('About dialog', () => {
  test('shows the version from package.json', async () => {
    const { version } = (await import('../package.json')).default;
    render(<About isOpen={true} onToggleAbout={() => {}} />);
    expect(screen.getByText(`Version ${version}`)).toBeInTheDocument();
  });
});

describe('theme', () => {
  test('follows the system setting when the visitor never chose', () => {
    preferDark(true);
    expect(getInitialTheme()).toBe('dark');
    preferDark(false);
    expect(getInitialTheme()).toBe('light');
  });

  test("keeps the visitor's choice over the system setting", () => {
    preferDark(true);
    localStorage.setItem('mramos-dev-theme', 'light');
    expect(getInitialTheme()).toBe('light');
  });

  test('reads the class names older versions of the site saved', () => {
    localStorage.setItem('mramos-dev-theme', 'bp4-dark');
    expect(getInitialTheme()).toBe('dark');
    localStorage.setItem('mramos-dev-theme', '');
    expect(getInitialTheme()).toBe('light');
  });

  test('puts the dark class on <body> so dialogs and menus are dark too', () => {
    localStorage.setItem('mramos-dev-theme', 'dark');
    render(<App />);
    expect(document.body).toHaveClass(Classes.DARK);
  });
});
