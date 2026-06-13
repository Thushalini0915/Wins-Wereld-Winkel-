import React from 'react';
import { FiChevronRight, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './Promotions.css';

const Promotions = () => {
  return (
    <section className="promotions pt-10 pb-20" id="offers">
      <div className="container">
        <div className="promotions-grid">
          
          {/* LEFT CARD: Special Offers */}
          <div className="modern-promo-card green-promo-card">
            <div className="modern-promo-content">
              <div className="modern-pill-badge">
                <span className="badge-icon">🛒</span> WEEKLY DEALS
              </div>
              <h2 className="modern-promo-title">
                SPECIAL OFFERS<br/><span className="highlight-text">THIS WEEK</span>
              </h2>
              <p className="modern-promo-desc">
                Stock up on your daily essentials with our exclusive supermarket deals. Freshness guaranteed!
              </p>
              <Link to="/offers" className="modern-promo-btn btn-green">
                <FiShoppingBag className="btn-icon" /> Shop Offers
              </Link>
            </div>
            <div className="modern-promo-image-wrapper">
              <div className="floating-discount-badge">
                <strong>30%</strong>
                <span>OFF</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=800&q=80" 
                alt="Grocery Basket" 
                className="modern-promo-img"
              />
            </div>
          </div>

          {/* RIGHT CARD: Food Corner */}
          <div className="modern-promo-card orange-promo-card">
            <div className="modern-promo-content">
              <div className="modern-pill-badge">
                <span className="badge-icon">👨‍🍳</span> RESTAURANT
              </div>
              <h2 className="modern-promo-title">
                DELICIOUS FOOD<br/><span className="highlight-text">MADE FRESH</span>
              </h2>
              <p className="modern-promo-desc">
                Tasty | Healthy | Affordable<br/>
                Experience premium biryani and authentic meals prepared by our expert chefs.
              </p>
              <Link to="/food-corner" className="modern-promo-btn btn-orange">
                Order Now <FiChevronRight className="btn-icon" />
              </Link>
            </div>
            <div className="modern-promo-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80" 
                alt="Premium Biryani" 
                className="modern-promo-img"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Promotions;
