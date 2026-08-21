import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useFavorites } from "../context/FavoritesContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { darkMode, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const { user, logout } = useAuth();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">

        {/* LOGO */}
        <Link
          to="/"
          className="logo"
          onClick={closeMenu}
        >
          <span>✦</span>
          Stay<span>Sphere</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* NAVIGATION LINKS */}
        <div
          className={`nav-links ${menuOpen ? "open" : ""}`}
        >
          <NavLink
            to="/"
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/hotels"
            onClick={closeMenu}
          >
            Stays
          </NavLink>

          {/* FLIGHTS */}
          <NavLink
            to="/flights"
            onClick={closeMenu}
          >
            Flights
          </NavLink>

          <NavLink
            to="/deals"
            onClick={closeMenu}
          >
            Deals
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="/my-bookings"
            onClick={closeMenu}
          >
            My Bookings
          </NavLink>

          {/* FAVORITES */}
          <NavLink
            to="/favorites"
            className="favorite-link"
            onClick={closeMenu}
          >
            ♥
            {favorites.length > 0 && (
              <span className="favorite-count">
                {favorites.length}
              </span>
            )}
          </NavLink>

          {/* DARK MODE */}
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* LOGIN */}
          {user ? (
            <div className="account-actions">
              <span className="account-name">Hi, {user.name.split(" ")[0]}</span>
              <button className="logout-btn" onClick={() => { logout(); closeMenu(); }}>Logout</button>
            </div>
          ) : (
            <div className="auth-links">
              <Link className="login-btn" to="/auth?mode=login" onClick={closeMenu}>Log in</Link>
              <Link className="signup-btn" to="/auth?mode=register" onClick={closeMenu}>Sign up</Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
