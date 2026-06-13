import React, { useEffect } from 'react';
import { FiHome, FiTarget, FiEye, FiHeart, FiAward, FiTag, FiHeadphones } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';
import './AboutPage.css';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <div className="about-hero-section">
        
        {/* Left Content */}
        <div className="about-left-content">
          <div className="breadcrumb-pill">
            <FiHome className="home-icon" /> <span className="breadcrumb-text">Home <span className="arrow">&gt;</span> About Us</span>
          </div>

          <h4 className="welcome-text">Welcome to Wins Wereld Winkel</h4>
          <h1 className="main-title">
            Your Trusted<br />
            <span className="text-green">Supermarket</span>
          </h1>
          <p className="main-description">
            We are committed to providing high-quality products, fresh groceries, and excellent customer service to our community.
          </p>

          <div className="about-list">
            <div className="list-item">
              <div className="list-icon-wrapper">
                <FiTarget />
              </div>
              <div className="list-text">
                <h3>Our Mission</h3>
                <p>To provide quality products at affordable prices and exceed customer expectations every day.</p>
              </div>
            </div>

            <div className="list-item">
              <div className="list-icon-wrapper">
                <FiEye />
              </div>
              <div className="list-text">
                <h3>Our Vision</h3>
                <p>To be the most trusted supermarket by delivering freshness, variety and value to our customers.</p>
              </div>
            </div>

            <div className="list-item">
              <div className="list-icon-wrapper">
                <FiHeart />
              </div>
              <div className="list-text">
                <h3>Our Promise</h3>
                <p>We promise to always put our customers first and deliver the best shopping experience.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="about-right-image">
          <img src="/images/premium_supermarket_hero.png" alt="Premium Supermarket Interior" />
          
          <div className="freshness-banner">
            <FaLeaf className="banner-icon" />
            <span>FRESHNESS</span>
            <span className="yellow-text">YOU CAN</span>
            <span className="yellow-text">TRUST</span>
            <div className="banner-line"></div>
          </div>
        </div>

      </div>

      {/* Overlapping Feature Bar */}
      <div className="container about-features-container">
        <div className="features-overlap-card">
          <div className="feature-item">
            <div className="feature-icon-circle"><FiAward /></div>
            <h3>Quality Products</h3>
            <p>Best Quality Assured</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon-circle"><FaLeaf /></div>
            <h3>Fresh & Healthy</h3>
            <p>Freshness You Can Trust</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon-circle"><FiTag /></div>
            <h3>Best Offers</h3>
            <p>Save More Every Day</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon-circle"><FiHeadphones /></div>
            <h3>Customer Support</h3>
            <p>We're Here to Help</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AboutPage;
