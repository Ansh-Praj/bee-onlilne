import React from 'react';
import './Partners.css';
import aws from '../../assets/aws.png';
import google from '../../assets/google.png';
import microsoft from '../../assets/microsoft.png';
import meta from '../../assets/meta.png';
import apple from '../../assets/apple.png';

import ahrefs from '../../assets/ahrefs.png';
import semrush from '../../assets/semrush.png';
import looker from '../../assets/looker.png';
import webflow from '../../assets/webflow.png';
import figma from '../../assets/figma.png';
import shopify from '../../assets/shopify.png';
import zapier from '../../assets/zapier.png';

const Partners = () => {
  const techPartners = [
    aws,
    google,
    microsoft,
    meta,
    apple,
  ];
//   const techPartners = [
//     { name: 'Microsoft', logo: 'https://cdn.simpleicons.org/microsoft/00A4EF', text: 'Microsoft' },
//     { name: 'Apple', logo: 'https://cdn.simpleicons.org/apple/000000', text: '' },
//     { name: 'Google Partner', logo: 'https://cdn.simpleicons.org/google/4285F4/DB4437/F4B400/0F9D58', text: 'Google Partner', isColumn: true },
//     { name: 'Meta', logo: 'https://cdn.simpleicons.org/meta/0668E1', text: 'Meta' },
//     { name: 'AWS', logo: 'https://cdn.simpleicons.org/amazonaws/232F3E', text: '' } // AWS logo usually includes the text in the icon itself
//   ];

  const licensedTools = [
    { logo: semrush, size: 84 },
    { logo: ahrefs, size: 84 },
    { logo: looker, size: 44 },
    { logo: meta, size: 104 },
    { logo: webflow, size: 88 },
    { logo: figma, size: 84 },
    { logo: shopify, size: 84 },
    { logo: zapier, size: 84 },
  ];

//   const licensedTools = [
//     semrush,
//     ahrefs,
//     looker,
//     meta,
//     webflow,
//     figma,
//     shopify,
//     zapier,
//   ];

  return (
    <section className="partners-section">
      <div className="partners-container">
        
        {/* Top Section: Technology Partners */}
        <div className="partners-block">
          <h2 className="partners-title">
            Our <span className="highlight-yellow">Technology</span> Partners
          </h2>
          
          <div className="tech-partners-scroll">
            {techPartners.map((partner, index) => (
              <div className="tech-card" key={index}>
                <div className={`logo-wrapper`}>
                  <img src={partner} alt='partner' className="brand-icon large-icon" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section: Licensed + Partnered Tools */}
        <div className="partners-block tools-block">
          <h2 className="partners-title tools-title">
            Licensed + Partnered Tools
          </h2>
          
          <div className="tools-scroll">
            {licensedTools.map((tool, index) => (
              <div className="tool-card" key={index}>
                <div className="logo-wrapper">
                  <img src={tool.logo} alt='tool' className="brand-icon small-icon" style={{ width: '100%', height: `${tool.size}px` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Partners;