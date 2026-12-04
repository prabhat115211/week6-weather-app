// The build stack is stored as data so the list below is generated with .map().
const STACK = [
  { name: 'React 18', detail: 'Component model and hooks (useState, useEffect, useContext, useMemo, useCallback).' },
  { name: 'React Router v6', detail: 'Client-side routing for /, /about and /contact, with NavLink for active states.' },
  { name: 'Vite', detail: 'Development server and production bundler.' },
  { name: 'Open-Meteo REST API', detail: 'Free third-party weather data that needs no API key.' },
  { name: 'Fetch API + AbortController', detail: 'Asynchronous requests that are cancelled when they become stale.' },
  { name: 'Web Storage (localStorage)', detail: 'Keeps the temperature unit and theme across refreshes and restarts.' },
  { name: 'Plain CSS with variables', detail: 'Responsive layout and the light and dark themes.' },
];

// Static informational page: no state, no API calls.
export default function About() {
  return (
    <section aria-labelledby="about-title">
      <h1 id="about-title">About this app</h1>
      <p className="lead">
        Skyline Weather is a client-side single-page application. It has no backend: the browser talks directly to the
        Open-Meteo API and stores your preferences locally.
      </p>

      <h2>Build stack</h2>
      <ul className="stack-list">
        {/* `key` helps React track list items efficiently between renders. */}
        {STACK.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            <span>{item.detail}</span>
          </li>
        ))}
      </ul>

      <h2>How it works</h2>
      <ol className="steps">
        <li>On first load, the Home page fetches weather for the default city inside a useEffect hook.</li>
        <li>Choosing another city changes state, which re-runs the effect and requests fresh data.</li>
        <li>Unit and theme choices are saved to localStorage and restored the next time you open the app.</li>
      </ol>
    </section>
  );
}
