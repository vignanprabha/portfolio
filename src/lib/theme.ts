export function setTheme(mode: 'light' | 'dark') {
    const root = document.documentElement;
    root.classList.remove('light');
    if (mode === 'light') root.classList.add('light');
    localStorage.setItem('theme', mode);
  }
  
  export function initTheme() {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    setTheme(saved ?? (prefersLight ? 'light' : 'dark'));
  }
  