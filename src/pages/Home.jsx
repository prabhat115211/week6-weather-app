import { useState } from 'react';
import CitySelect from '../components/CitySelect.jsx';
import SegmentedControl from '../components/SegmentedControl.jsx';
import WeatherCard from '../components/WeatherCard.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { DEFAULT_CITY_ID, getCityById } from '../data/cities.js';
import { useWeather } from '../hooks/useWeather.js';

// Homepage: city selection, settings toggles, and the live weather display.
export default function Home() {
  // Only the city's id is stored in state; the full city object is derived from it below.
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const { unit, setUnit, theme, setTheme } = useSettings();

  // The same object is returned for the same id, so its identity is stable between renders.
  // That stability is what stops the effect in useWeather from re-running on every render.
  const city = getCityById(cityId);
  // Fetches on first mount and again whenever `city` changes.
  const { status, data, error, refresh } = useWeather(city);

  return (
    <section aria-labelledby="home-title">
      <h1 id="home-title">Current weather</h1>
      <p className="lead">Pick a city to see live conditions. Your unit and theme are remembered on this device.</p>

      {/* Location and preference controls. Unit and theme are saved to localStorage by the context. */}
      <div className="controls">
        <CitySelect value={cityId} onChange={setCityId} />
        <SegmentedControl
          legend="Temperature unit"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'C', label: '°C' },
            { value: 'F', label: '°F' },
          ]}
        />
        <SegmentedControl
          legend="Theme"
          value={theme}
          onChange={setTheme}
          options={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
      </div>

      {/* aria-live announces loading and error messages to screen readers without moving focus. */}
      <div className="status-region" aria-live="polite">
        {/* First load only: once data exists we keep showing it while a refresh is in progress. */}
        {status === 'loading' && !data && <p className="notice">Loading weather for {city.name}…</p>}

        {status === 'error' && (
          <div className="notice notice--error" role="alert">
            <p>Could not load weather for {city.name}. {error}</p>
            <button type="button" className="button" onClick={refresh}>
              Try again
            </button>
          </div>
        )}
      </div>

      {/* Show the card whenever we have data, even while an update is loading. */}
      {data && status !== 'error' && (
        <>
          <WeatherCard city={city} weather={data} isRefreshing={status === 'loading'} />
          <button type="button" className="button button--ghost" onClick={refresh} disabled={status === 'loading'}>
            {status === 'loading' ? 'Updating…' : 'Refresh'}
          </button>
        </>
      )}
    </section>
  );
}
