import { useCallback, useEffect, useState } from 'react';
import { fetchCurrentWeather } from '../services/weatherApi.js';

/**
 * Loads weather for a city whenever the city changes (and on first mount).
 * Pass a stable `city` object (the entries in data/cities.js are constants)
 * so the effect only re-runs on a real change.
 */
export function useWeather(city) {
  // One state object keeps status, data and error together: 'loading' | 'success' | 'error'.
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  // Incrementing this number re-runs the effect, which is how the Refresh button works.
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    // AbortController lets us cancel the request if it becomes outdated.
    const controller = new AbortController();

    // Keep the previous data on screen while loading, so the card does not flicker.
    setState((previous) => ({ status: 'loading', data: previous.data, error: null }));

    fetchCurrentWeather(city, controller.signal)
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return; // a newer request replaced this one
        setState({ status: 'error', data: null, error: error.message || 'Something went wrong.' });
      });

    // Cleanup: cancel the in-flight request if the city changes or the page unmounts.
    return () => controller.abort();
  }, [city, reloadToken]);

  // useCallback keeps the same function between renders, so it is safe to pass to child components.
  const refresh = useCallback(() => setReloadToken((token) => token + 1), []);

  return { ...state, refresh };
}
