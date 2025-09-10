import { Github, Linkedin, Sun, Moon } from 'lucide-react';
import { socials } from '@data/socials';
import { useEffect, useState } from 'react';
import { initTheme, setTheme } from '@lib/theme';

export const Header = () => {
  const [mode, setMode] = useState<'light'|'dark'>('dark');

  useEffect(() => { initTheme(); const isLight = document.documentElement.classList.contains('light'); setMode(isLight ? 'light' : 'dark'); }, []);
  const toggle = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    setTheme(next);
  };

  return (
    <header style={{ position: 'sticky', top: 0, backdropFilter: 'blur(8px)', background: 'rgba(11,14,21,0.6)', borderBottom: '1px solid var(--border)', zIndex: 50 }}>
      <nav className="section" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, paddingBottom: 16 }}>
        <a href="#top" style={{ fontWeight: 800, letterSpacing: 0.3 }}>VIGNAN</a>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          {socials.map(s => (
            <a key={s.name} href={s.href} aria-label={s.name} target="_blank" rel="noreferrer">
              {s.name === 'GitHub' && <Github size={18} />}
              {s.name === 'LinkedIn' && <Linkedin size={18} />}
            </a>
          ))}
          <button onClick={toggle} aria-label="Toggle theme" className="button" style={{ padding: '8px 10px' }}>
            {mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span style={{ fontSize: 12 }}>{mode}</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
