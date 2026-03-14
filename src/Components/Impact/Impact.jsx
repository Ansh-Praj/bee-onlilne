import React from 'react';
import './Impact.css';

const impactData = [
  {
    id: 1,
    title: 'Traffic Growth',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    title: 'Lead quality',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    title: 'Cost per acquisition',
    img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 4,
    title: 'Conversion rate improvement',
    img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 5,
    title: 'Customer engagement',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=500&q=80'
  }
];

const Impact = () => {
  return (
    <section className="impact-section">
      <div className="impact-container">
        
        {/* Header Area */}
        <div className="impact-header">
          <h2 className="impact-title">
            Impact On <span className="highlight-text">Clients
              <svg className="impact-underline-svg" viewBox="0 0 160 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12C45 4 100 2 155 10" stroke="#fdb813" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="impact-subtitle">Your Growth. Your KPIs. Our Commitment.</p>
        </div>

      </div>

      {/* Horizontally Scrolling Container */}
      <div className="impact-carousel-wrapper">
        <div className="impact-carousel">
          {impactData.map((item) => (
            <div className="impact-card" key={item.id}>
              <div className="impact-card-image">
                <img src={item.img} alt={item.title} />
              </div>
              <div className="impact-card-content">
                <div className="circle-indicator"></div>
                <h4 className="impact-card-title">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;