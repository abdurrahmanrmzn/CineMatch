import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./SiteHeader.css";

function SiteHeader() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isHomeActive =
    location.pathname === "/" && location.hash !== "#movies";

  const isMoviesActive =
    location.pathname === "/" && location.hash === "#movies";

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={closeMenu}>
        <span className="brand-icon" aria-hidden="true">▶</span>
        <span>
          Cine<span className="brand-accent">Match</span>
        </span>
      </Link>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
      </button>

      <nav
        className={`main-nav ${isMenuOpen ? "mobile-open" : ""}`}
        id="main-navigation"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className={isHomeActive ? "active" : ""}
          aria-current={isHomeActive ? "page" : undefined}
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="/#movies"
          className={isMoviesActive ? "active" : ""}
          aria-current={isMoviesActive ? "location" : undefined}
          onClick={closeMenu}
        >
          Movies
        </Link>

        <NavLink to="/my-bookings" onClick={closeMenu}>
          My Bookings
        </NavLink>
      </nav>
    </header>
  );
}

export default SiteHeader;