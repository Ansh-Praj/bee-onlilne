import React from 'react';
import { 
  ArrowUpRight, 
  ArrowRight, 
  Settings, 
  TrendingUp, 
  Monitor, 
  Package, 
  LayoutTemplate 
} from 'lucide-react';
import './service.css';

const servicesData = [
  {
    title: "SEO",
    description: "We improve your website's ranking, increase organic traffic, and build long-term visibility through technical excellence, strategic content, and continuous optimization.",
    icon: <Settings size={24} strokeWidth={1.5} />
  },
  {
    title: "Performance Marketing",
    description: "Our team increases your ROI by creating results-based paid advertising campaigns on Google, Meta, and other platforms.",
    icon: <TrendingUp size={24} strokeWidth={1.5} />
  },
  {
    title: "Website Development",
    description: "At Bee Online, we offer customised website development options that are suitable for your business needs and goals.",
    icon: <Monitor size={24} strokeWidth={1.5} />
  },
  {
    title: "Website Maintenance",
    description: "We take care of security updates, backups, monitoring, and fixes in order to maintain your online presence that operates without interruption at all 24/7.",
    icon: <Package size={24} strokeWidth={1.5} />
  },
  {
    title: "UI/UX Design",
    description: "We deliver user-centered design that transforms customer journeys, improves engagement, and improves conversion rates across your entire digital ecosystem.",
    icon: <LayoutTemplate size={24} strokeWidth={1.5} />
  }
];

const Services = () => {
  return (
    <section className="offer-section">
      <div className="offer-container">
        
        {/* Intro Text Block */}
        <div className="offer-intro">
          <h2 className="offer-title">
            What We <span className="highlight-text">Offer
              <svg className="underline-svg" viewBox="0 0 140 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12.5C40 4.5 95 2.5 137 10.5" stroke="#fdb813" strokeWidth="5" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>
          <p className="offer-description">
            "Bee Online delivers tailored digital marketing, MLM strategies, website development and AI/ML-driven campaigns for your business."
          </p>
          <button className="talk-btn">
            Let's Talk <ArrowUpRight size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Service Cards */}
        {servicesData.map((service, index) => (
          <div className="offer-card" key={index}>
            <div className="card-header">
              <div className="icon-wrapper">
                {service.icon}
              </div>
              <h3 className="card-title">{service.title}</h3>
            </div>
            <p className="card-text">{service.description}</p>
            <a href="#learn-more" className="card-link">
              Learn More <ArrowRight size={16} strokeWidth={2} />
            </a>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Services;