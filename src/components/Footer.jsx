import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h2 className="footer-logo">
            ✦ StaySphere
          </h2>

          <p>
            Discover comfortable stays,
            amazing destinations and memorable
            travel experiences.
          </p>
        </div>

        <div>
          <h4>Explore</h4>

          <Link to="/">Home</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/deals">Deals</Link>
          <Link to="/favorites">
            Favorites
          </Link>
        </div>

        <div>
          <h4>Support</h4>

          <a href="#help">Help Center</a>
          <a href="#contact">Contact Us</a>
          <a href="#terms">Terms</a>
          <a href="#privacy">Privacy</a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 StaySphere. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;