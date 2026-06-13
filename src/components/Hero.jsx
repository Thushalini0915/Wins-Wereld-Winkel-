import React from 'react';
import { useNavigate } from 'react-router-dom';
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
            <button className="btn-primary btn-large" onClick={() => navigate('/products')}>SHOP NOW</button>
            <button className="btn-secondary btn-large" onClick={() => navigate('/food-corner')}>EXPLORE FOOD CORNER</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
