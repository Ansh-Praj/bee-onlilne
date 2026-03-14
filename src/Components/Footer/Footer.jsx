import { MapPin, ArrowUpRight } from 'lucide-react';
import './Footer.css';
import logo from '../../assets/footer logo.png';

const Footer = () => {
  return (
    <div className="footer-wrapper">
      
      {/* --- Overlapping CTA Banner --- */}
      <div className="cta-overlap-container">
        <div className="cta-card">
          {/* Decorative faint pluses */}
          <div className="decor-plus plus-left">+</div>
          <div className="decor-plus plus-right">+</div>

          <h2 className="cta-title">Do you want truly impressive results?</h2>
          <p className="cta-subtitle">
            Ready to elevate your online presence? Get in touch with us today for personalized<br />
            solutions tailored to your business needs.
          </p>
          
          <div className="cta-features">
            <span className="feature-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#060b19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feature-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
              60+ Team Members
            </span>
            <span className="feature-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#060b19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feature-icon"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 18V6"></path></svg>
              Affordable Pricing Plan
            </span>
            <span className="feature-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#060b19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feature-icon"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
              Growth Oriented Strategies
            </span>
          </div>

          <button className="cta-btn">Book a Free Consultation</button>
        </div>
      </div>

      {/* --- Main Dark Footer --- */}
      <footer className="site-footer">
        <div className="footer-container">
          
          <div className="footer-grid">
            {/* Column 1: Brand & Socials */}
            <div className="footer-col brand-col">
              <div className="footer-logo">
                <img src={logo} alt="logo" />
              </div>
              <p className="brand-desc">
                Bee Online takes pride in being a valued partner, providing customized solutions designed to help you drive revenue and reach your goals.
              </p>
              <div className="social-links">
                <a href="#linkedin" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                <a href="#discord" aria-label="Discord"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/></svg></a>
                <a href="#x" aria-label="X (Twitter)"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
                <a href="#telegram" aria-label="Telegram"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg></a>
                <a href="#facebook" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg></a>
              </div>
            </div>

            {/* Column 2: Company */}
            <div className="footer-col links-col">
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>

            {/* Column 3: Support */}
            <div className="footer-col links-col">
              <h4 className="footer-heading">Support</h4>
              <ul className="footer-links">
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms Conditions</a></li>
              </ul>
            </div>

            {/* Column 4: Subscribe */}
            <div className="footer-col subscribe-col">
              <h4 className="footer-heading">Subscribe Now</h4>
              <form className="subscribe-form">
                <input type="email" placeholder="Enter email address" required />
                <button type="submit" aria-label="Subscribe">
                  <ArrowUpRight size={20} strokeWidth={2} />
                </button>
              </form>
              <label className="checkbox-label">
                <input type="checkbox" required />
                <span className="checkmark"></span>
                by signing up, you agree to receive mail
              </label>
            </div>
          </div>

          {/* Footer Bottom Line */}
          <div className="footer-bottom">
            <p className="copyright">© Copyright 2024 Beeonline</p>
            <div className="address">
              <MapPin size={18} className="address-icon" />
              <p>103,Quantum Tower, Off, Swami Vivekananda Rd, Malad West, Mumbai,<br />Maharashtra 400064</p>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Footer;