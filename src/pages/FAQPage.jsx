import React, { useState } from 'react';
import { FaPlusCircle, FaMinusCircle } from 'react-icons/fa';
import './FAQPage.css';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "1. What are your store opening hours?",
      answer: "Our store is open from Monday to Saturday 08:00 AM to 08:00 PM and on Sunday 10:00 AM to 06:00 PM."
    },
    {
      question: "2. Do you offer home delivery?",
      answer: "Yes, we offer home delivery within a 10km radius of our store. Delivery charges may apply based on the distance."
    },
    {
      question: "3. What payment methods do you accept?",
      answer: "We accept Cash, Debit/Credit Cards, Apple Pay, Google Pay, and other major contactless payment methods."
    },
    {
      question: "4. Can I place an order online?",
      answer: "Yes, you can place an order online through our website or mobile app for both pickup and home delivery."
    },
    {
      question: "5. Do you have parking facilities?",
      answer: "Yes, we have a dedicated parking lot for our customers right in front of the store."
    },
    {
      question: "6. How can I contact customer support?",
      answer: "You can contact our customer support team via the 'Contact Us' page on our website, or by calling our store directly."
    },
    {
      question: "7. Do you have special offers or discounts?",
      answer: "Yes, we regularly have special offers and seasonal discounts. Check out our 'Offers' page for the latest deals."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="faq-page">
      {/* Hero Section */}
      <div className="faq-hero">
        <div className="faq-hero-overlay"></div>
        <div className="container faq-hero-content">
          <h1>FREQUENTLY ASKED QUESTIONS</h1>
          <p className="faq-breadcrumb">Home <span className="arrow">&gt;</span> FAQ</p>
        </div>
      </div>

      {/* FAQ List Section */}
      <div className="container faq-container">
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item ${isOpen ? 'open' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <div className="faq-icon">
                    {isOpen ? <FaMinusCircle className="minus-icon" /> : <FaPlusCircle className="plus-icon" />}
                  </div>
                </div>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
