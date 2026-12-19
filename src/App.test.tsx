import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import App from './App';
import { About } from './components';
import type { State } from './interfaces';

// Writing tests for your own website that only you will support is a bit silly... right??

test('renders my name in the header', () => {
  render(<App />);
  expect(screen.getByText(/marco ramos/i)).toBeInTheDocument();
});

describe('About dialog', () => {
  test('shows the version from package.json', async () => {
    const { version } = (await import('../package.json')).default;
    render(<About state={{ themeName: '', aboutOpen: true } as State} onToggleAbout={() => {}} />);
    expect(screen.getByText(`Version ${version}`)).toBeInTheDocument();
  });
});
