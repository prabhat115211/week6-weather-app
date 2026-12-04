# Skyline Weather

A responsive, client-side multi-page weather app built with **React**, **React Router**, and the **Open-Meteo** REST API. Preferences (temperature unit and theme) persist in the browser's Local Storage.

## Features

| Requirement | Where it lives |
| --- | --- |
| Three routes: `/`, `/about`, `/contact` | `src/App.jsx`, `src/pages/` |
| Shared navbar, no full-page reloads | `src/components/Navbar.jsx` (React Router `NavLink`) |
| Contact form with paired `<label>`/`<input>`/`<textarea>` | `src/pages/Contact.jsx` |
| Default city fetched on mount with `useEffect` | `src/hooks/useWeather.js`, `src/pages/Home.jsx` |
| Controlled `<select>` with seven cities | `src/components/CitySelect.jsx`, `src/data/cities.js` |
| Live temperature, humidity, and conditions from a REST API | `src/services/weatherApi.js` |
| Unit (°C/°F) **and** theme (light/dark) saved to Local Storage | `src/hooks/useLocalStorage.js`, `src/context/SettingsContext.jsx` |

## API choice

**Open-Meteo** (`https://api.open-meteo.com/v1/forecast`) was chosen because it is free for non-commercial use, supports browser (CORS) requests, and **requires no API key**, so the project runs immediately after `npm install`. It returns temperature, relative humidity, and a WMO weather code that the app maps to a readable condition. Temperatures are fetched in Celsius and converted to Fahrenheit in the UI, so switching units never triggers a new request.

## Local setup

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Vite prints a local address (default `http://localhost:5173`) and opens it in your browser.

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

### Opening in WebStorm

1. **File > Open**, then select the `weather-app` folder.
2. When prompted, let WebStorm run `npm install` (or run it in the built-in Terminal).
3. Open `package.json`, click the green run arrow beside the `dev` script, or run `npm run dev` in the Terminal.

## Environment variables

None are required. An optional override is listed in `.env.example`:

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_WEATHER_API_URL` | Weather endpoint to call | `https://api.open-meteo.com/v1/forecast` |

To use it, copy `.env.example` to `.env`. Vite only exposes variables that start with `VITE_`. Do not put secret keys in a client-side app: anything bundled into the browser can be read by visitors.

## Project structure

```
src/
  components/   Navbar, CitySelect, SegmentedControl, WeatherCard
  context/      SettingsContext (unit + theme, shared app-wide)
  data/         cities.js (names and coordinates)
  hooks/        useLocalStorage, useWeather
  pages/        Home, About, Contact, NotFound
  services/     weatherApi.js (fetch logic, no React)
  utils/        temperature.js, weatherCodes.js
  App.jsx       route table
  main.jsx      entry point (BrowserRouter + SettingsProvider)
```

## Avoiding infinite render loops

- `useWeather` runs its effect only when the `city` object or a manual refresh token changes. City objects are module-level constants, so their identity is stable.
- Each request uses an `AbortController`; the effect's cleanup cancels stale requests when the city changes or the component unmounts.
- `useLocalStorage` reads storage once through a lazy `useState` initialiser and writes in an effect that depends only on `[key, value]`.
- The context value is memoised with `useMemo`.

## Credits

Weather data by [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0).
