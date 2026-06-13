import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './OffersPage.css';

const OffersPage = () => {
  const [activeTab, setActiveTab] = useState('All Offers');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    window.scrollTo(0, 0);
    // Update time every minute to keep food availability accurate
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const productOffers = [
    {
      id: 1,
      title: 'GROCERY ITEMS',
      discount: '10% OFF',
      description: 'Get 10% OFF on all Grocery Items',
      validTill: '31 May 2024',
      image: '/images/basmati_rice.png',
      categoryId: 'grocery',
      type: 'product',
      stock: 50,
    },
    {
      id: 2,
      title: 'MASALA ITEMS',
      discount: '15% OFF',
      description: 'Get 15% OFF on all Masala Items',
      validTill: '31 May 2024',
      image: '/images/curry_powder.png',
      categoryId: 'masala',
      type: 'product',
      stock: 0,
    },
    {
      id: 3,
      title: 'FRESH VEGETABLES',
      discount: '20% OFF',
      description: 'Get 20% OFF on all Vegetables',
      validTill: '31 May 2024',
      image: '/images/fresh_tomatoes.png',
      categoryId: 'vegetables',
      type: 'product',
      stock: 120,
    },
    {
      id: 4,
      title: 'SWEETS',
      discount: '10% OFF',
      description: 'Get 10% OFF on all Sweets',
      validTill: '31 May 2024',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400',
      categoryId: 'sweets',
      type: 'product',
      stock: 0,
    }
  ];

  const foodCornerOffers = [
    {
      id: 5,
      title: 'BURGER COMBO',
      discount: '15% OFF',
      description: 'Get 15% OFF on Burger Combos',
      validTill: '31 May 2024',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
      categoryId: 'burgers',
      type: 'food',
      startTime: '08:00',
      endTime: '22:00',
      displayTime: '8:00 AM - 10:00 PM',
      availableAgain: '8:00 AM'
    },
    {
      id: 6,
      title: 'FRESH PIZZA',
      discount: '20% OFF',
      description: 'Get 20% OFF on all Large Pizzas',
      validTill: '31 May 2024',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400',
      categoryId: 'pizza',
      type: 'food',
      startTime: '11:00',
      endTime: '23:00',
      displayTime: '11:00 AM - 11:00 PM',
      availableAgain: '11:00 AM'
    },
    {
      id: 7,
      title: 'FRESH JUICES',
      discount: 'Buy 1 Get 1',
      description: 'Buy 1 Get 1 Free on all fresh juices',
      validTill: '31 May 2024',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=400',
      categoryId: 'beverages',
      type: 'food',
      startTime: '07:00',
      endTime: '20:00',
      displayTime: '7:00 AM - 8:00 PM',
      availableAgain: '7:00 AM'
    }
  ];

  const allOffers = [...productOffers, ...foodCornerOffers];

  const filteredOffers = activeTab === 'All Offers' 
    ? allOffers 
    : activeTab === 'Product Offers' 
      ? productOffers 
      : foodCornerOffers;

  const isFoodAvailable = (startTime, endTime) => {
    const currentHour = currentTime.getHours();
    const currentMinute = currentTime.getMinutes();
    const currentTotalMinutes = currentHour * 60 + currentMinute;
    
    const [startH, startM] = startTime.split(':').map(Number);
    const startTotal = startH * 60 + startM;
    
    const [endH, endM] = endTime.split(':').map(Number);
    const endTotal = endH * 60 + endM;
    
    if (startTotal <= endTotal) {
      return currentTotalMinutes >= startTotal && currentTotalMinutes <= endTotal;
    } else {
      return currentTotalMinutes >= startTotal || currentTotalMinutes <= endTotal;
    }
  };

  const renderAvailability = (offer) => {
    if (offer.type === 'product') {
      const isAvailable = offer.stock > 0;
      return (
        <div className={`availability-badge ${isAvailable ? 'available' : 'unavailable'}`}>
          {isAvailable ? 'Available ✅' : 'Unavailable ❌'}
        </div>
      );
    } else if (offer.type === 'food') {
      const isAvailable = isFoodAvailable(offer.startTime, offer.endTime);
      return (
        <div className={`availability-badge ${isAvailable ? 'available' : 'unavailable'}`}>
          {isAvailable 
            ? `Available ✅ | ${offer.displayTime}` 
            : `Unavailable ❌ | Available again at ${offer.availableAgain}`}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="offers-page">
      {/* Premium Hero Banner */}
      <div className="offers-hero-banner">
        <div className="offers-hero-overlay"></div>
        <div className="container offers-hero-content">
          <div className="hero-text-side">
            <div className="hero-small-badge">
              <span>🔥</span> LIMITED TIME OFFERS
            </div>
            <h1 className="hero-main-title">BEST DEALS FOR YOU</h1>
            <h2 className="hero-sub-title" style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Product Offers</h2>
            <p className="hero-desc" style={{ marginBottom: '20px' }}>
              Discover amazing discounts on groceries, fresh produce, dairy products, beverages, household essentials, and more.
            </p>
            <h2 className="hero-sub-title" style={{ fontSize: '1.5rem', marginBottom: '10px' }}>🍔 Food Corner Offers</h2>
            <p className="hero-desc">
              Enjoy special deals on ready-to-eat meals, snacks, bakery items, beverages, fast food, and seasonal food corner specials.
            </p>
            <div className="hero-action-buttons">
              <a href="#current-offers" className="hero-btn-primary">Shop Offers</a>
              <Link to="/products" className="hero-btn-secondary">Browse Products</Link>
            </div>
          </div>
          <div className="hero-badge-side">
            <div className="premium-glass-badge">
              <span className="glass-upto">UP TO</span>
              <span className="glass-percent">30%</span>
              <span className="glass-off">OFF</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Offers Section */}
      <div className="current-offers-section container" id="current-offers">
        <div className="section-header">
          <span className="line"></span>
          <h2>CURRENT OFFERS</h2>
          <span className="line"></span>
        </div>

        <div className="offers-tabs">
          {['All Offers', 'Product Offers', 'Food Corner Offers'].map(tab => (
            <button 
              key={tab} 
              className={`offer-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="offers-grid">
          {filteredOffers.map((offer) => (
            <div className="offer-card" key={offer.id}>
              <div className="offer-badge">
                {offer.discount}
              </div>
              <div className="offer-img-wrapper">
                <img src={offer.image} alt={offer.title} />
              </div>
              <div className="offer-details">
                <h3>{offer.title}</h3>
                <p dangerouslySetInnerHTML={{ __html: offer.description.replace(offer.discount, `<strong>${offer.discount}</strong>`) }}></p>
                {renderAvailability(offer)}
                <div className="validity">Valid Till: {offer.validTill}</div>
                <Link to={offer.type === 'food' ? `/food-corner` : `/products?category=${offer.categoryId}`} className="shop-now-btn">SHOP NOW</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekend Special Banner */}
      <div className="container">
        <div className="weekend-banner">
          <div className="weekend-content">
            <h2>WEEKEND SPECIAL OFFER</h2>
            <p>Flat 30% OFF on Select Products</p>
            <Link to="/products" className="shop-now-btn-outline">SHOP NOW</Link>
          </div>
          <div className="weekend-badge">
            <span className="up-to">UP TO</span>
            <span className="percent">30%</span>
            <span className="off">OFF</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersPage;
