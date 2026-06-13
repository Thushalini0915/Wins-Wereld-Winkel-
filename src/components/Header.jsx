import React from 'react';
import { FiSearch } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <header className="header">

      {/* Main Header */}
      <div className="main-header">
        <div className="main-header-content container">
          {/* Logo */}
          <div className="logo-container">
            <Link to="/">
              <img src="/logo.png?v=2" alt="Ins Wereld Winkel" className="logo" />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="navigation">
            <ul className="nav-list">
              <li><Link to="/" className={`nav-link ${path === '/' ? 'active' : ''}`}>Home</Link></li>
              <li><Link to="/products" className={`nav-link ${path === '/products' ? 'active' : ''}`}>Products</Link></li>
              <li><Link to="/food-corner" className={`nav-link ${path === '/food-corner' ? 'active' : ''}`}>Food Corner</Link></li>
              <li><Link to="/offers" className={`nav-link ${path === '/offers' ? 'active' : ''}`}>Offers</Link></li>
              <li><Link to="/about" className={`nav-link ${path === '/about' ? 'active' : ''}`}>About Us</Link></li>
              <li><Link to="/faq" className={`nav-link ${path === '/faq' ? 'active' : ''}`}>FAQ</Link></li>
              <li><Link to="/contact" className={`nav-link ${path === '/contact' ? 'active' : ''}`}>Contact Us</Link></li>
            </ul>
          </nav>

          {/* Utilities */}
          <div className="header-utils">
            <button className="util-btn" aria-label="Search">
              <FiSearch />
            </button>
            <div className="auth-buttons">
              <Link to="/login" className={`auth-nav-btn ${path === '/login' ? 'active' : ''}`}>Login</Link>
              <Link to="/register" className={`auth-nav-btn ${path === '/register' ? 'active' : ''}`}>Register</Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
