import React from 'react';
import { Link, useLocation } from 'react-router-dom';


export default function Navbar() {
  const location = useLocation();

  return (
    <header className="nav-header">
      <Link to="/" className="nav-logo">
        DevLog.
      </Link>

      <nav className="nav-links">
        <Link
          to="/"
          className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
        >
          Articles
        </Link>
        <Link
          to="/contact"
          className={`nav-item ${location.pathname === '/contact' ? 'active' : ''}`}
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
