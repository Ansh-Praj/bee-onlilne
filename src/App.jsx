import React from 'react';
import './index.css';
import { 
  ArrowRight, CheckCircle2, ChevronRight, BarChart3, 
  MonitorSmartphone, PenTool, Settings, PlayCircle 
} from 'lucide-react';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Logoipsum from './Components/Logoipsum/Logoipsum';
import Service from './Components/Services/Service';
import Impact from './Components/Impact/Impact';
import Partners from './Components/Partners/Partners';
import Testimonial from './Components/Testimonial/Testimonial';
import Blog from './Components/Blog/Blog';
import Footer from './Components/Footer/Footer';

// --- Sub-Components --- //

// const Services = () => {
//   const servicesData = [
//     { title: "SEO", desc: "Maximize your online presence with data-driven SEO strategies that improve rankings and drive traffic.", icon: <BarChart3 />, highlight: true },
//     { title: "Performance Marketing", desc: "Our team implements targeted campaigns that optimize ROI and effectively reach your ideal audience.", icon: <MonitorSmartphone />, highlight: false },
//     { title: "Website Development", desc: "We build fast, responsive, and secure websites tailored to meet your unique business goals.", icon: <Settings />, highlight: false },
//     { title: "Website Maintenance", desc: "Ensure your website stays updated, secure, and running smoothly with our comprehensive support.", icon: <Settings />, highlight: false },
//     { title: "UI/UX Design", desc: "We deliver user-centric design that enhances customer journeys and improves overall engagement.", icon: <PenTool />, highlight: false }
//   ];

//   return (
//     <section className="services" id="services">
//       <div className="container">
//         <div className="services-header">
//           <div>
//             <h2>What We Offer</h2>
//             <p>We deliver extensive digital marketing solutions tailored specifically to help your business achieve unique objectives.</p>
//           </div>
//           <button className="btn btn-primary">See All Offerings</button>
//         </div>
        
//         <div className="services-grid">
//           {servicesData.map((service, idx) => (
//             <div key={idx} className={`service-card ${service.highlight ? 'highlight' : ''}`}>
//               <div className="service-icon">{service.icon}</div>
//               <h3>{service.title}</h3>
//               <p>{service.desc}</p>
//               <a href="#read" className="read-more">Read More <ArrowRight size={14} /></a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// const Impact = () => {
//   const impacts = [
//     { title: "Traffic & Leads", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400" },
//     { title: "Local visibility", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400" },
//     { title: "Cost per acquisition", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400" },
//     { title: "Conversion rate improvement", img: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&q=80&w=400" }
//   ];

//   return (
//     <section className="impact container">
//       <div className="impact-header">
//         <h2>Impact On <span style={{borderBottom: '4px solid var(--primary)'}}>Clients</span></h2>
//         <p style={{color: 'var(--text-body)'}}>Your Growth, Your KPIs, Our Commitment.</p>
//       </div>
//       <div className="impact-grid">
//         {impacts.map((item, idx) => (
//           <div key={idx} className="impact-card">
//             <img src={item.img} alt={item.title} />
//             <h4>{item.title}</h4>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// const Partners = () => {
//   const techPartners = ["Microsoft", "Apple", "Google Partner", "Meta", "AWS"];
//   const tools = ["SEMRUSH", "ahrefs", "Looker", "Meta", "Webflow", "Figma", "Shopify", "Zapier"];

//   return (
//     <section className="partners container">
//       <h3>Our <span style={{color: 'var(--primary)'}}>Technology</span> Partners</h3>
//       <div className="partners-grid">
//         {techPartners.map((p, i) => <div key={i} className="partner-logo">{p}</div>)}
//       </div>

//       <h3>Licensed + Partnered Tools</h3>
//       <div className="partners-grid">
//         {tools.map((t, i) => <div key={i} className="partner-logo">{t}</div>)}
//       </div>
//     </section>
//   );
// };

// const Testimonial = () => (
//   <section className="testimonial container">
//     <div>
//       <h2>Our Testimonial</h2>
//       <p style={{color: 'var(--text-body)', textTransform: 'uppercase', fontSize: '12px', letterSpacing: '1px', marginTop: '8px'}}>A Symphony of Satisfied Voices</p>
//     </div>
//     <div>
//       <div className="quote-icon">"</div>
//       <h3 style={{fontSize: '24px'}}>Superb Work! Amazing Performance!</h3>
//       <p className="testimonial-text">Implementation was swift and smooth, our web traffic doubled within the first three months. The best digital marketing agency out there!</p>
//       <div className="author">
//         <div style={{width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '50%'}}></div>
//         <div>
//           <h5 style={{fontSize: '16px'}}>Michael Chen-Director</h5>
//           <p style={{fontSize: '12px', color: 'var(--text-body)'}}>Acme Tech Solutions</p>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// const Blog = () => {
//   const blogs = [
//     { title: "The One Part of the Vision Pro That Apple Doesn't Want You to See", tag: "Technology", img: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=400" },
//     { title: "Intel's CEO Says AI is the Key to the Company's Comeback", tag: "Technology", img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=400" },
//     { title: "Face ID is the Face ID Rival for Android Phones", tag: "Mobile", img: "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?auto=format&fit=crop&q=80&w=400" }
//   ];

//   return (
//     <section className="blog">
//       <div className="container">
//         <div className="impact-header">
//           <h2>Our Latest Blog and News</h2>
//           <div style={{display: 'flex', gap: '8px'}}>
//              <button className="btn" style={{padding: '8px', border: '1px solid var(--border)'}}>&lt;</button>
//              <button className="btn" style={{padding: '8px', border: '1px solid var(--border)'}}>&gt;</button>
//           </div>
//         </div>
//         <div className="blog-grid">
//           {blogs.map((blog, idx) => (
//             <div key={idx} className="blog-card">
//               <div className="blog-image-wrapper">
//                 <img src={blog.img} alt={blog.title} />
//                 <span className="tag">{blog.tag}</span>
//               </div>
//               <h3 style={{fontSize: '18px', marginBottom: '12px', lineHeight: '1.4'}}>{blog.title}</h3>
//               <a href="#read" className="read-more" style={{color: 'var(--text-body)'}}>Read More <ChevronRight size={14} /></a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// const CtaBanner = () => (
//   <div className="container">
//     <div className="cta-banner">
//       <h2>Do you want truly impressive results?</h2>
//       <p>Ready to elevate your online presence? Get in touch with us today for personalized solutions tailored to your business needs.</p>
//       <div className="cta-features">
//         <span style={{display: 'flex', alignItems: 'center', gap: '6px'}}><CheckCircle2 size={18} /> 50+ Professionals</span>
//         <span style={{display: 'flex', alignItems: 'center', gap: '6px'}}><CheckCircle2 size={18} /> Affordable Prices Tier</span>
//         <span style={{display: 'flex', alignItems: 'center', gap: '6px'}}><CheckCircle2 size={18} /> Growth Focused Strategies</span>
//       </div>
//       <button className="btn btn-navy">Book a Free Consultation</button>
//     </div>
//   </div>
// );

// const Footer = () => (
//   <footer className="footer">
//     <div className="container">
//       <div className="footer-grid">
//         <div>
//           <div className="logo" style={{marginBottom: '24px'}}>
//             <MonitorSmartphone size={28} /> Be<span>Online</span>
//           </div>
//           <p style={{color: '#9ca3af', fontSize: '14px', marginBottom: '24px'}}>We deliver transformative digital marketing solutions. Harness our extensive experience to accelerate business growth.</p>
//         </div>
//         <div>
//           <h4>Company</h4>
//           <ul>
//             <li><a href="#about">About Us</a></li>
//             <li><a href="#services">Services</a></li>
//             <li><a href="#blog">Blog</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4>Support</h4>
//           <ul>
//             <li><a href="#contact">Contact Us</a></li>
//             <li><a href="#privacy">Privacy Policy</a></li>
//             <li><a href="#terms">Terms Conditions</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4>Subscribe Now</h4>
//           <form className="subscribe-form">
//             <input type="email" placeholder="Enter email address..." />
//             <button type="button" className="btn btn-primary"><ArrowRight size={18} /></button>
//           </form>
//           <label style={{fontSize: '12px', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '8px'}}>
//             <input type="checkbox" /> I agree to the terms and conditions.
//           </label>
//         </div>
//       </div>
//       <div className="footer-bottom">
//         <p>© Copyright 2024 BeOnline.</p>
//         <p>1234 Location Ave, #10 Ground Floor, CA 90210, United States</p>
//       </div>
//     </div>
//   </footer>
// );

// --- Main App Component --- //

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Logoipsum />
      <Service />
      <Impact />
      <Partners />
      <Testimonial />
      <Blog />
      {/* <CtaBanner /> */}
      <Footer />
    </div>
  );
}