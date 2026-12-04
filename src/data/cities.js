// Coordinates are fixed so the app needs no geocoding request.
export const CITIES = [
  { id: 'kathmandu', name: 'Kathmandu', country: 'Nepal', latitude: 27.7172, longitude: 85.324 },
  { id: 'london', name: 'London', country: 'United Kingdom', latitude: 51.5072, longitude: -0.1276 },
  { id: 'new-york', name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006 },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { id: 'sydney', name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
  { id: 'cairo', name: 'Cairo', country: 'Egypt', latitude: 30.0444, longitude: 31.2357 },
  { id: 'reykjavik', name: 'Reykjavik', country: 'Iceland', latitude: 64.1466, longitude: -21.9426 },
];

// The city shown when the app first loads.
export const DEFAULT_CITY_ID = 'kathmandu';

// Look up a city by id; fall back to the first city if the id is unknown.
export const getCityById = (id) => CITIES.find((city) => city.id === id) ?? CITIES[0];
