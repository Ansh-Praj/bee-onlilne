import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">

        {/* Left Column: Content */}
        <div className="hero-content">
          <span className="hero-subtitle">YOUR VISION, OUR EXPERTISE!</span>
          <h1 className="hero-title">
            Award-Winning Digital<br />
            Marketing Agency for<br />
            High-Growth Brands
          </h1>
          <h1 className="mobile-hero-title">
            We Help Company Grow
          </h1>
          <p className="hero-description">
            We help brands in speeding up their growth through strategic marketing, brand experiences that are powerful and focused on performance execution. Our solutions are designed to deliver real, measurable ROI as we build like driving traffic, improving conversions and creating digital assets.
          </p>
          <p className='mobile-hero-description'>
            Empowering bold ideas, we guide startups from concept to market leadership, propelling them toward success with expert support and strategic direction.
          </p>
          <button className="hero-cta">
            Get A Free Quote <ArrowUpRight size={18} strokeWidth={2.5} />
          </button>
          <button className="btn learn-more">
            Learn More <ArrowRight size={18} strokeWidth={2.5} />
          </button>
          <p className='mobile-hero-join'>
            Join 5,000+ companies already growing
          </p>
        </div>

        {/* Right Column: Floating Visual */}
        <div className="hero-visual">
          <div className="floating-stat-card">

            {/* Avatars Top Row */}
            <div className="avatar-group">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&q=80" alt="User" className="avatar" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&q=80" alt="User" className="avatar" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&q=80" alt="User" className="avatar" />
              <div className="avatar more-count">5k+</div>
            </div>

            {/* Stat Text */}
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Awards Winning</p>

            {/* Chart Bars */}
            <div className="stat-chart">
              {[40, 60, 30, 80, 50, 90, 40, 70, 50, 80, 60, 40, 50].map((height, i) => (
                <div
                  key={i}
                  className={`chart-bar ${i >= 3 && i <= 6 ? 'active' : ''}`}
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>

            {/* Decorative Curved Line to Background */}
            <svg className="connection-line" width="80" height="150" viewBox="0 0 80 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20,0 Q30,80 70,140" stroke="rgba(255,255,255,0.4)" strokeWidth="2" fill="none" />
              <circle cx="70" cy="140" r="6" fill="rgba(255,255,255,0.6)" />
            </svg>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;