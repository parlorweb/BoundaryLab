import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

/** Mirrored by the inline script in index.html, which applies the theme before first paint. */
const KEY = 'bl2_theme';
const CANVAS: Record<Theme, string> = { light: '#f7f5f0', dark: '#111210' };
const DARK_QUERY = '(prefers-color-scheme: dark)';

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function deviceTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

export function useTheme() {
  const [choice, setChoiceState] = useState<Theme | null>(savedTheme);
  const [device, setDevice] = useState<Theme>(deviceTheme);
  const theme = choice ?? device;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CANVAS[theme]);
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY);
    const onDevice = () => setDevice(deviceTheme());
    const onOtherTab = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) setChoiceState(savedTheme());
    };
    query.addEventListener('change', onDevice);
    window.addEventListener('storage', onOtherTab);
    return () => {
      query.removeEventListener('change', onDevice);
      window.removeEventListener('storage', onOtherTab);
    };
  }, []);

  /** Pass null to follow the device again. */
  const setChoice = useCallback((next: Theme | null) => {
    setChoiceState(next);
    try {
      if (next) localStorage.setItem(KEY, next);
      else localStorage.removeItem(KEY);
    } catch {
      // Private browsing can refuse storage; the choice still holds for this visit.
    }
  }, []);

  return { theme, choice, setChoice };
}
