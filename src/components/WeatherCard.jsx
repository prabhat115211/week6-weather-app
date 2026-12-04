import { useSettings } from '../context/SettingsContext.jsx';
import { formatTemperature } from '../utils/temperature.js';
import { getConditionLabel, getSkyGroup, getSkyIcon } from '../utils/weatherCodes.js';

function formatObservedTime(isoString) {
  if (!isoString) return '';
  // Open-Meteo returns local time for the city (timezone=auto), e.g. "2026-12-04T14:30".
  const [date, time] = isoString.split('T');
  return `${date} ${time}`;
}

// Presentational component: it only displays the data it receives and holds no state of its own.
export default function WeatherCard({ city, weather, isRefreshing }) {
  // Read the chosen unit from context; the card re-renders automatically when it changes.
  const { unit } = useSettings();
  const group = getSkyGroup(weather.weatherCode, weather.isDay); // e.g. "rain" or "clear-night"

  return (
    // data-sky lets the CSS choose the background gradient; aria-busy flags a refresh in progress.
    <article className="weather-card" data-sky={group} aria-busy={isRefreshing}>
      <header className="weather-card__header">
        <h2>
          {city.name}
          <span className="weather-card__country">{city.country}</span>
        </h2>
        <p className="weather-card__time">Local time {formatObservedTime(weather.observedAt)}</p>
      </header>

      <div className="weather-card__main">
        <span className="weather-card__icon" aria-hidden="true">
          {getSkyIcon(group)}
        </span>
        <div>
          <p className="weather-card__temp">{formatTemperature(weather.temperatureC, unit)}</p>
          <p className="weather-card__condition">{getConditionLabel(weather.weatherCode)}</p>
        </div>
      </div>

      {/* A description list (dl/dt/dd) is the semantic way to show label/value pairs. */}
      <dl className="weather-card__stats">
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Feels like</dt>
          <dd>{formatTemperature(weather.feelsLikeC, unit)}</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(weather.windKmh)} km/h</dd>
        </div>
      </dl>
    </article>
  );
}
