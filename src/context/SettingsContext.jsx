import { createContext, useContext, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

// Context lets any component read the settings without passing props down through every level.
const SettingsContext = createContext(null);

// Used only when nothing is saved yet: follow the operating system's colour-scheme setting.
const prefersDark = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

// Holds the two persisted preferences. useLocalStorage saves them automatically.
export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage('weather-app:unit', 'C');
  const [theme, setTheme] = useLocalStorage('weather-app:theme', () => (prefersDark() ? 'dark' : 'light'));

  // Reflect the theme on <html> so CSS variables switch for the whole app.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // useMemo keeps the same object between renders unless a setting changes,
  // so consumers are not re-rendered needlessly.
  const value = useMemo(() => ({ unit, setUnit, theme, setTheme }), [unit, setUnit, theme, setTheme]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

// Convenience hook so components can call useSettings() instead of useContext(SettingsContext).
export function useSettings() {
  const context = useContext(SettingsContext);
  // Helps catch the mistake of using the hook outside the provider.
  if (!context) throw new Error('useSettings must be used inside <SettingsProvider>.');
  return context;
}
