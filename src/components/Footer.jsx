import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const hideFooterPaths = ['/login', '/register'];
  if (hideFooterPaths.includes(location.pathname)) return null;

  return (
    <footer className="footer-main" id="footer">
      <div className="container" style={{ maxWidth: '1400px' }}>
        <div className="footer-main-grid">
          {/* Column 1 - Brand */}
          <div className="footer-main-col brand-col">
            <img src="/logo.png" alt="Ins Wereld Winkel Logo" className="footer-main-logo" />
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer-main-col">
            <h4 className="footer-main-title">QUICK LINKS</h4>
            <div className="footer-main-links">
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#products">Products</a>
              <a href="#food-corner">Food Corner</a>
              <a href="#offers">Offers</a>
              <Link to="/terms">Terms & Conditions</Link>
            </div>
          </div>

          {/* Column 3 - Categories */}
          <div className="footer-main-col">
            <h4 className="footer-main-title">CATEGORIES</h4>
            <div className="footer-main-links">
              <a href="#grocery">Grocery Items</a>
              <a href="#masala">Masala Items</a>
              <a href="#vegetables">Vegetables</a>
              <a href="#sweets">Sweets</a>
              <a href="#frozen">Frozen Items</a>
            </div>
          </div>

          {/* Column 4 - Follow Us */}
          <div className="footer-main-col">
            <h4 className="footer-main-title">FOLLOW US</h4>
            <div className="social-row">
              <a href="#" aria-label="Facebook" className="social-icon facebook"><FaFacebook /></a>
              <a href="#" aria-label="Instagram" className="social-icon instagram"><FaInstagram /></a>
              <a href="#" aria-label="WhatsApp" className="social-icon whatsapp"><FaWhatsapp /></a>
              <a href="#" aria-label="LinkedIn" className="social-icon linkedin"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-main-bottom">
          <div className="footer-legal-links" style={{ marginBottom: '15px' }}>
            <Link to="/terms" style={{ color: '#cbd5e1', textDecoration: 'none', margin: '0 15px', fontSize: '0.9rem' }}>Terms & Conditions</Link>
          </div>
          &copy; 2026 Ins Wereld Winkel. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
