import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './Testimonial.css';

import testimonialImage from '../../assets/testimonial img.png';

const testimonialsData = [
  {
    id: 1,
    headline: "Superb Work! Amazing Performance!",
    body: "Explore BO’s behind-the-scenes impact when we lowered the CAC from INR 9,960 to INR 4,500 through strategic digital marketing.",
    logo: testimonialImage,
    companyName: "Candere | Kalyan Jewellers",
    companySubtext: "A Kalyan Jewellers Company"
  },
  {
    id: 2,
    headline: "Superb Work! Amazing Performance!",
    body: "Explore BO’s behind-the-scenes impact when we lowered the CAC from INR 9,960 to INR 4,500 through strategic digital marketing.",
    logo: testimonialImage, 
    companyName: "Candere | Kalyan Jewellers",
    companySubtext: "A Kalyan Jewellers Company"
  },
  {
    id: 3,
    headline: "Superb Work! Amazing Performance!",
    body: "Explore BO’s behind-the-scenes impact when we lowered the CAC from INR 9,960 to INR 4,500 through strategic digital marketing.",
    logo: testimonialImage, 
    companyName: "Candere | Kalyan Jewellers",
    companySubtext: "A Kalyan Jewellers Company"
  },
];

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        
        {/* Left Column: Heading */}
        <div className="testimonial-left">
          <h2 className="testimonial-title">Our Testimonial</h2>
          <p className="testimonial-subtitle">A SYMPHONY OF SATISFIED VOICES!</p>
        </div>

        {/* Right Column: Slider */}
        <div className="testimonial-right">
          <div className="slider-layout">
            
            {/* Giant Static Quote Mark */}
            <div className="quote-mark large-quote">“</div>

            <div className="slider-main-content">
              
              {/* Sliding Track Viewport */}
              <div className="slider-viewport">
                <div 
                  className="slider-track" 
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {testimonialsData.map((item) => (
                    <div className="slide-item" key={item.id}>
                      <h3 className="slide-headline">{item.headline}</h3>
                      <p className="slide-body">{item.body}</p>
                      
                      <div className="closing-quote-container">
                        <span className="quote-mark small-quote">”</span>
                      </div>

                      <div className="slide-divider"></div>

                      <div className="slide-client-info">
                        <img src={item.logo} alt={item.companyName} className="client-logo" />
                        <div className="client-text-wrapper">
                          <h4 className="client-name">{item.companyName}</h4>
                          <p className="client-subtext">{item.companySubtext}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slider Controls */}
              <div className="slider-controls">
                <button className="control-btn" onClick={prevSlide} aria-label="Previous Testimonial">
                  <ArrowLeft size={24} strokeWidth={1.5} color="#9ca3af" />
                </button>
                <span className="slider-pagination">
                  <span className="current-page">{currentIndex + 1}</span> / {testimonialsData.length}
                </span>
                <button className="control-btn" onClick={nextSlide} aria-label="Next Testimonial">
                  <ArrowRight size={24} strokeWidth={1.5} color="#111827" />
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;