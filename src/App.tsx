import './App.css';
import { useLayoutEffect, useState } from 'react';
import { About, Header, Body, Footer } from './components';
import type { Contact } from './interfaces';
import { applyTheme, getInitialTheme, saveTheme, type Theme } from './utilities';

const contact: Contact = {
  phone: '+1-774-319-9111',
  email: 'email@mramos.dev'
};

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [aboutOpen, setAboutOpen] = useState(false);

  useLayoutEffect(() => applyTheme(theme), [theme]);

  const handleToggleDark = (useDark: boolean) => {
    const nextTheme: Theme = useDark ? 'dark' : 'light';
    saveTheme(nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="Viewport">
      <About isOpen={aboutOpen} onToggleAbout={setAboutOpen} />
      <Header
        contact={contact}
        useDarkTheme={theme === 'dark'}
        onToggleDark={handleToggleDark}
        onToggleAbout={setAboutOpen}
      />
      <Body />
      <Footer />
    </div>
  );
}
