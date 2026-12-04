import { NavLink } from 'react-router-dom';

// Navigation items kept in an array so the links are generated with .map() instead of repeated JSX.
// `end` makes the Home link active only on exactly "/" (otherwise it would match every route).
const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

// Shared navigation bar. NavLink changes the URL without a full page reload
// and tells us whether it matches the current route (isActive).
export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand" end>
          <span aria-hidden="true">⛅</span> Skyline Weather
        </NavLink>
        {/* aria-label names this landmark for screen-reader users. */}
        <nav aria-label="Main navigation">
          <ul className="navbar__links">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  // NavLink passes { isActive } to className so we can highlight the current page.
                  className={({ isActive }) => (isActive ? 'navbar__link is-active' : 'navbar__link')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
