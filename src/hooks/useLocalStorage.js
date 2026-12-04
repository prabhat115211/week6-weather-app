import { useEffect, useState } from 'react';

/**
 * useState that mirrors its value into window.localStorage.
 * The initial value is read once (lazy initialiser), and the write happens
 * in an effect that only re-runs when the key or value actually changes,
 * so it cannot cause a render loop.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) return JSON.parse(stored);
    } catch {
      // Corrupt JSON or storage blocked: fall back to the default.
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be full or disabled (private mode). The app still works.
    }
  }, [key, value]);

  return [value, setValue];
}
