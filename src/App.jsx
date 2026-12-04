import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

// Root layout: skip link, shared navbar, the page area (chosen by the router), and a footer.
export default function App() {
  return (
    <>
      {/* Lets keyboard and screen-reader users jump past the navigation. */}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* The Navbar is outside <Routes>, so it stays on screen while pages change. */}
      <Navbar />
      <main id="main" className="page">
        {/* Only the route that matches the current URL is rendered here. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* "*" is a catch-all for any address that matches no other route. */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {/* Open-Meteo's licence requires crediting the data source. */}
      <footer className="footer">Weather data by Open-Meteo.com</footer>
    </>
  );
}
