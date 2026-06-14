import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaRegClock, FaRegCalendarAlt, FaWhatsapp, FaStar, FaSearch, FaFireAlt } from 'react-icons/fa';
import './FoodCorner.css';

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks", "Beverages", "Desserts"];

const foodItems = [
  { 
    id: 1, name: 'Classic English Breakfast', price: 12.99, category: 'Breakfast', 
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=600',
    rating: 4.8, reviews: 124, badge: 'Best Seller',
    startTime: '07:00', endTime: '11:00', displayTime: '7:00 AM - 11:00 AM'
  },
  { 
    id: 2, name: 'Grilled Salmon Plate', category: 'Lunch', 
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600',
    rating: 4.9, reviews: 89, badge: "Today's Special",
    startTime: '11:30', endTime: '15:00', displayTime: '11:30 AM - 3:00 PM'
  },
  { 
    id: 3, name: 'Spicy Chicken Burger', price: 8.99, category: 'Lunch', 
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    rating: 4.6, reviews: 215, badge: 'Popular',
    startTime: '11:00', endTime: '22:00', displayTime: '11:00 AM - 10:00 PM'
  },
  { 
    id: 4, name: 'Steak & Garlic Mash', price: 24.99, category: 'Dinner', 
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    rating: 4.9, reviews: 67, badge: 'Premium',
    startTime: '18:00', endTime: '23:00', displayTime: '6:00 PM - 11:00 PM'
  },
  { 
    id: 5, name: 'Margherita Pizza', price: 14.99, category: 'Dinner', 
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
    rating: 4.7, reviews: 342, badge: 'Limited Time Offer',
    startTime: '16:00', endTime: '23:00', displayTime: '4:00 PM - 11:00 PM'
  },
  { 
    id: 6, name: 'Crispy French Fries', price: 4.99, category: 'Snacks', 
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=600',
    rating: 4.5, reviews: 430, badge: null,
    startTime: '10:00', endTime: '22:00', displayTime: '10:00 AM - 10:00 PM'
  },
  { 
    id: 7, name: 'Fresh Orange Juice', category: 'Beverages', 
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=600',
    rating: 4.8, reviews: 156, badge: null,
    startTime: '07:00', endTime: '22:00', displayTime: '7:00 AM - 10:00 PM'
  },
  { 
    id: 8, name: 'Chocolate Lava Cake', price: 6.99, category: 'Desserts', 
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=600',
    rating: 4.9, reviews: 201, badge: 'Best Seller',
    startTime: '12:00', endTime: '23:00', displayTime: '12:00 PM - 11:00 PM'
  }
];

const FoodCorner = () => {
  const [activeCat, setActiveCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const isAvailable = (startTime, endTime) => {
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

  const filteredItems = foodItems.filter(item => {
    const matchCat = activeCat === "All" || item.category === activeCat;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleEnquiry = (item) => {
    const phoneNumber = '31612345678';
    const categoryName = item.category || 'Food Corner';
    const weight = item.weight || 'N/A';
    const price = item.price ? `€${item.price.toFixed(2)}` : '€0.00'; 
    
    const message = `Hello 👋\n\nI would like to enquire about the following product:\n\n🛒 Product Name: ${item.name}\n📦 Category: ${categoryName}\n⚖️ Weight/Size: ${weight}\n💰 Price: ${price}\n\nPlease provide more details regarding availability and ordering.\n\nThank you.`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="restaurant-page">
      {/* Premium Hero Banner */}
      <div className="restaurant-hero">
        <div className="restaurant-hero-overlay"></div>
        <div className="container restaurant-hero-content">
          <div className="hero-text-content">
            <div className="premium-badge">
              <FaFireAlt className="fire-icon" /> Premium Dining
            </div>
            <h1>Freshly Prepared Meals,<br/><span>Snacks & Beverages</span></h1>
            <p>Experience restaurant-quality food delivered straight from our kitchen to your table. Explore our delicious categories.</p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Dishes</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Fresh</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4.8</span>
                <span className="stat-label">Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container restaurant-main-content">
        
        {/* Search and Filters */}
        <div className="restaurant-controls">
          <div className="search-wrapper">
            <FaSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search for delicious food..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="category-filters">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`category-pill ${activeCat === cat ? 'active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="restaurant-menu-grid">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => {
              const available = isAvailable(item.startTime, item.endTime);
              return (
                <div className="menu-card" key={item.id}>
                  <div className="menu-card-image">
                    <img src={item.image} alt={item.name} />
                    {item.badge && <span className="item-badge">{item.badge}</span>}
                    <div className="overlay-gradient"></div>
                  </div>
                  
                  <div className="menu-card-body">
                    <div className="menu-header">
                      <h3>{item.name}</h3>
                    </div>
                    
                    <div className="menu-meta">
                      <div className="rating">
                        <FaStar className="star-icon" />
                        <span>{item.rating}</span>
                        <span className="reviews">({item.reviews} reviews)</span>
                      </div>
                      <div className="category-tag">{item.category}</div>
                    </div>

                    <div className={`availability-status ${available ? 'is-available' : 'is-unavailable'}`}>
                      {available ? (
                        <>
                          <span className="status-dot green"></span>
                          <strong>Available Now</strong> | {item.displayTime}
                        </>
                      ) : (
                        <>
                          <span className="status-dot red"></span>
                          <strong>Currently Unavailable</strong> | Opens at {item.startTime}
                        </>
                      )}
                    </div>

                    <button 
                      className={`order-btn ${!available ? 'disabled' : ''}`} 
                      disabled={!available}
                      onClick={() => handleEnquiry(item)}
                    >
                      <FaWhatsapp className="btn-icon" /> 
                      {available ? 'Order Now' : 'Currently Unavailable'}
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-results">
              <h3>No food items found matching your search.</h3>
              <p>Try searching for something else or browse our categories.</p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="restaurant-info-section">
          <div className="info-card">
            <FaRegClock className="info-icon" />
            <h3>Operating Hours</h3>
            <p>Mon-Fri: 8:00 AM - 10:00 PM</p>
            <p>Sat-Sun: 9:00 AM - 11:00 PM</p>
          </div>
          <div className="info-card">
            <FaRegCalendarAlt className="info-icon" />
            <h3>Events & Catering</h3>
            <p>We provide food for all kinds of special events and parties.</p>
          </div>
          <div className="info-card">
            <FaWhatsapp className="info-icon" />
            <h3>Quick Delivery</h3>
            <p>Order directly via WhatsApp for lightning-fast delivery.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FoodCorner;
