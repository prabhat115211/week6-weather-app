// Endpoint can be overridden with VITE_WEATHER_API_URL in a .env file; otherwise the public API is used.
const BASE_URL = import.meta.env.VITE_WEATHER_API_URL || 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetches current conditions for a city from the Open-Meteo REST API.
 * No API key is required.
 *
 * @param {{latitude:number, longitude:number}} city
 * @param {AbortSignal} [signal] lets callers cancel stale requests
 */
export async function fetchCurrentWeather(city, signal) {
  // URLSearchParams builds and safely encodes the query string (?latitude=...&longitude=...).
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day',
    timezone: 'auto',
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal });

  // fetch only rejects on network failure, so HTTP errors (404, 500...) must be checked manually.
  if (!response.ok) {
    throw new Error(`The weather service responded with status ${response.status}.`);
  }

  const json = await response.json();
  const current = json.current;

  if (!current) {
    throw new Error('The weather service returned an unexpected response.');
  }

  // Return only the fields the UI needs, with friendlier names than the raw API response.
  return {
    temperatureC: current.temperature_2m,
    feelsLikeC: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windKmh: current.wind_speed_10m,
    weatherCode: current.weather_code,
    isDay: current.is_day === 1,
    observedAt: current.time,
    timezone: json.timezone,
  };
}
