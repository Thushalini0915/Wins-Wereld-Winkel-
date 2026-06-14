import React, { useState } from 'react';
import { FiSearch, FiX, FiMenu } from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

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
          <nav className={`navigation ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <ul className="nav-list">
              <li><Link to="/" onClick={closeMobileMenu} className={`nav-link ${path === '/' ? 'active' : ''}`}>Home</Link></li>
              <li><Link to="/products" onClick={closeMobileMenu} className={`nav-link ${path === '/products' ? 'active' : ''}`}>Products</Link></li>
              <li><Link to="/food-corner" onClick={closeMobileMenu} className={`nav-link ${path === '/food-corner' ? 'active' : ''}`}>Food Corner</Link></li>
              <li><Link to="/offers" onClick={closeMobileMenu} className={`nav-link ${path === '/offers' ? 'active' : ''}`}>Offers</Link></li>
              <li><Link to="/about" onClick={closeMobileMenu} className={`nav-link ${path === '/about' ? 'active' : ''}`}>About Us</Link></li>
              <li><Link to="/faq" onClick={closeMobileMenu} className={`nav-link ${path === '/faq' ? 'active' : ''}`}>FAQ</Link></li>
              <li><Link to="/contact" onClick={closeMobileMenu} className={`nav-link ${path === '/contact' ? 'active' : ''}`}>Contact Us</Link></li>
              <li className="mobile-only-link"><Link to="/login" onClick={closeMobileMenu} className={`nav-link ${path === '/login' ? 'active' : ''}`}>Login</Link></li>
              <li className="mobile-only-link"><Link to="/register" onClick={closeMobileMenu} className={`nav-link ${path === '/register' ? 'active' : ''}`}>Register</Link></li>
            </ul>
          </nav>

          {/* Utilities */}
          <div className="header-utils">
            {isSearchOpen ? (
              <form className="search-form" onSubmit={handleSearchSubmit}>
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button type="button" className="util-btn close-btn" onClick={toggleSearch} aria-label="Close Search">
                  <FiX />
                </button>
              </form>
            ) : (
              <button className="util-btn" aria-label="Search" onClick={toggleSearch}>
                <FiSearch />
              </button>
            )}
            <div className="auth-buttons">
              <Link to="/login" className={`auth-nav-btn ${path === '/login' ? 'active' : ''}`}>Login</Link>
              <Link to="/register" className={`auth-nav-btn ${path === '/register' ? 'active' : ''}`}>Register</Link>
            </div>
            
            <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Menu">
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
