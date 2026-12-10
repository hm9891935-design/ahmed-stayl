import { NavLink, Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="snapx-header">
      <div className="snapx-container header-flex">
        <Link to="/" className="snapx-brand">
          <div className="brand-title">
            Snap<span>X</span>
          </div>
          <small>Photography Contest</small>
        </Link>

        <nav className="snapx-blue-nav">
          <NavLink to="/" end className="blue-nav-item">
            HOME
          </NavLink>

          <div className="blue-nav-dropdown">
            <span className="blue-nav-item">PHOTOS &amp; VIDEOS ▾</span>
            <div className="dropdown-menu-box">
              <Link to="/contests">Contests</Link>
              <Link to="/contest-details">Single Contest</Link>
            </div>
          </div>

          <NavLink to="/categories" className="blue-nav-item">
            CATEGORIES
          </NavLink>

          <NavLink to="/users" className="blue-nav-item">
            USERS
          </NavLink>
        </nav>

        <Link to="/users" className="signin-outline-btn">
          👤 Sign In/Up
        </Link>
      </div>
    </header>
  );
};

export default Header;