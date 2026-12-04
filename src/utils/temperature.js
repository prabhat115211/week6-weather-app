// The API always returns Celsius. Conversion happens in the UI so that
// switching units never triggers a network request.
// Formula: F = C × 9/5 + 32
export const celsiusToFahrenheit = (c) => (c * 9) / 5 + 32;

// Returns a display string such as "21°C" or "70°F"; shows "--" when there is no value.
export function formatTemperature(celsius, unit) {
  if (celsius === null || celsius === undefined) return '--';
  const value = unit === 'F' ? celsiusToFahrenheit(celsius) : celsius;
  return `${Math.round(value)}°${unit}`; // round to a whole number for a cleaner display
}
