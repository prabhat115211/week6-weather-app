import { CITIES } from '../data/cities.js';

// Controlled <select>: React state (value) is the single source of truth,
// and every change is reported to the parent through onChange.
export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      {/* htmlFor must match the select's id so the label is announced and clickable. */}
      <label htmlFor="city-select">City</label>
      <select id="city-select" value={value} onChange={(event) => onChange(event.target.value)}>
        {/* One <option> per city; the id is the value, the readable name is the label. */}
        {CITIES.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}, {city.country}
          </option>
        ))}
      </select>
    </div>
  );
}
