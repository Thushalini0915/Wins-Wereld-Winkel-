import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRegClock } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <div className="hero-text">
          <h1 className="hero-title">
            FRESH PRODUCTS <br />
            <span>BETTER LIVING</span>
          </h1>
          <p className="hero-subtitle">
            Your one-stop supermarket for quality products and great offers.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary btn-large" onClick={() => navigate('/products')}>EXPLORE PRODUCTS</button>
            <button className="btn-secondary btn-large" onClick={() => navigate('/food-corner')}>EXPLORE FOOD CORNER</button>
          </div>
          <div className="hero-timings">
            <div className="timing-item">
              <FaRegClock className="timing-icon" />
              <div>
                <span className="timing-label">Supermarket</span>
                <span className="timing-value">8:00 AM - 10:00 PM</span>
              </div>
            </div>
            <div className="timing-divider"></div>
            <div className="timing-item">
              <FaRegClock className="timing-icon" />
              <div>
                <span className="timing-label">Food Corner</span>
                <span className="timing-value">11:00 AM - 11:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
