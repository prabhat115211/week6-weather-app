import { Link } from 'react-router-dom';

// Shown by the catch-all route when the URL matches no page.
export default function NotFound() {
  return (
    <section aria-labelledby="notfound-title">
      <h1 id="notfound-title">Page not found</h1>
      <p className="lead">That address does not match a page in this app.</p>
      {/* Link navigates client-side, so there is no full page reload. */}
      <Link to="/" className="button">
        Back to Home
      </Link>
    </section>
  );
}
