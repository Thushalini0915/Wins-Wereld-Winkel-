import React from 'react';
import { FiStar } from 'react-icons/fi';
import './Reviews.css';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Amazing quality! The fresh produce is always top-notch and delivery is super fast. Highly recommend this supermarket.',
      image: 'https://i.pravatar.cc/150?img=1'
    },
    {
      id: 2,
      name: 'Michael Chen',
      rating: 5,
      text: 'Great variety of international products. I can always find ingredients for any recipe here. The store is clean and well-organized.',
      image: 'https://i.pravatar.cc/150?img=11'
    },
    {
      id: 3,
      name: 'Emma Williams',
      rating: 4,
      text: 'Customer service is excellent. They helped me find exactly what I was looking for. Will definitely be coming back!',
      image: 'https://i.pravatar.cc/150?img=5'
    }
  ];

  return (
    <section className="reviews section-padding bg-light">
      <div className="container">
        <h2 className="section-title">Customer Reviews</h2>
        <div className="reviews-grid">
          {reviews.map(review => (
            <div className="review-card" key={review.id}>
              <div className="review-header">
                <img src={review.image} alt={review.name} className="reviewer-img" />
                <div className="reviewer-info">
                  <h4 className="reviewer-name">{review.name}</h4>
                  <div className="review-rating">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className={i < review.rating ? "star-icon filled" : "star-icon"} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="review-text">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
