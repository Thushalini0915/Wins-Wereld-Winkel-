import React from 'react';
import { FiStar, FiMessageCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './FeaturedProducts.css';

const FeaturedProducts = () => {
  const products = [
    { id: 1, name: 'Premium Basmati Rice', price: 12.99, image: '/images/basmati_rice.png', oldPrice: 15.99, stock: 50 },
    { id: 2, name: 'Organic Cooking Oil', price: 8.49, image: '/images/sunflower_oil.png', oldPrice: null, stock: 0 },
    { id: 3, name: 'Fresh Yellow Lentils', price: 4.99, image: '/images/toor_dal.png', oldPrice: 5.99, stock: 20 },
    { id: 4, name: 'Farm Fresh Apples', price: 6.99, image: '/images/apples_fruits.png', oldPrice: null, stock: 15 },
    { id: 5, name: 'Organic Whole Milk', price: 3.49, image: '/images/fresh_milk.png', oldPrice: 4.49, stock: 0 },
    { id: 6, name: 'Fresh Vegetables Bundle', price: 9.99, image: '/images/fresh_tomatoes.png', oldPrice: null, stock: 30 },
    { id: 7, name: 'Mixed Seasonal Fruits', price: 11.99, image: '/images/apples_fruits.png', oldPrice: 14.99, stock: 10 },
    { id: 8, name: 'Everyday Grocery Items', price: 19.99, image: '/images/fresh_potatoes.png', oldPrice: null, stock: 25 },
    { id: 9, name: 'Premium Ground Coffee', price: 14.99, image: '/images/brown_bread.png', oldPrice: 17.99, stock: 5 },
    { id: 10, name: 'Whole Wheat Bread', price: 3.99, image: '/images/brown_bread.png', oldPrice: null, stock: 0 },
  ];

  const handleEnquiry = (productName) => {
    const phoneNumber = '1234567890'; // Store's WhatsApp number
    const message = `Hello, I would like to know more about this product.\n\nProduct Name: ${productName}\n\nIs this product currently available?\nCould you please provide more details regarding price, stock availability, and delivery options?\n\nThank you.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="featured-products pt-40 pb-10" id="products">
      <div className="container">
        <div className="featured-header">
          <h2 className="section-title" style={{ marginBottom: 0, textAlign: 'left' }}>Featured Products</h2>
          <Link to="/products" className="view-all-btn">View All</Link>
        </div>
        <div className="products-slider-container">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={5}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            loop={true}
            className="products-swiper"
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 10, navigation: false },
              480: { slidesPerView: 2, spaceBetween: 15 },
              768: { slidesPerView: 3, spaceBetween: 15 },
              1024: { slidesPerView: 5, spaceBetween: 16 }
            }}
          >
            {products.map(product => (
              <SwiperSlide key={product.id}>
                <div className="product-card">
                  {/* Removed Badge and Wishlist as requested */}
                  <div className="product-img-container">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="product-img"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800';
                      }}
                    />
                  </div>
                  <div className="product-info">
                    <div className="product-rating">
                      <FiStar className="star-icon filled" />
                      <FiStar className="star-icon filled" />
                      <FiStar className="star-icon filled" />
                      <FiStar className="star-icon filled" />
                      <FiStar className="star-icon" />
                      <span>(4.0)</span>
                    </div>
                    <h3 className="product-name">{product.name}</h3>
                    <div className={`product-availability ${product.stock > 0 ? 'available' : 'unavailable'}`}>
                      <span className={`status-dot ${product.stock > 0 ? 'green' : 'red'}`}></span>
                      {product.stock > 0 ? 'Available' : 'Currently Unavailable'}
                    </div>
                    <div className="product-price-row">
                      <button 
                        className={`enquiry-btn ${product.stock === 0 ? 'disabled' : ''}`} 
                        aria-label="Enquire about product"
                        disabled={product.stock === 0}
                        title={product.stock === 0 ? "Enquiry is unavailable because this product is currently out of stock." : "Enquire via WhatsApp"}
                        onClick={() => handleEnquiry(product.name)}
                      >
                        <FaWhatsapp className="whatsapp-icon" /> Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
