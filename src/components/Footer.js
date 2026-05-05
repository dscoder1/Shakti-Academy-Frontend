import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <polygon points="16,2 30,28 2,28" fill="none" stroke="#FF6B35" strokeWidth="2.5"/>
                <line x1="16" y1="10" x2="16" y2="22" stroke="#FFD700" strokeWidth="2"/>
                <circle cx="16" cy="24" r="1.5" fill="#FFD700"/>
              </svg>
              <div>
                <div className="footer-logo-main">Shakti Academy</div>
                <div className="footer-logo-sub">Excellence in Education</div>
              </div>
            </div>
            <p className="footer-desc">
              Empowering aspirants with quality education and expert guidance since our establishment. 
              Your success is our mission.
            </p>
            <div className="footer-badges">
              <span className="badge">⭐ Top Rated</span>
              <span className="badge">🏆 Result Oriented</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Courses</h4>
            <ul>
              <li><Link to="/courses">SSC CGL</Link></li>
              <li><Link to="/courses">SSC CHSL</Link></li>
              <li><Link to="/courses">CUET UG & PG</Link></li>
              <li><Link to="/courses">JEE (Main & Adv)</Link></li>
              <li><Link to="/courses">NEET</Link></li>
              <li><Link to="/courses">NIMCET</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <span className="contact-icon">📍</span>
                <span>Boring Road, Patna – 800001, Bihar</span>
              </div>
              <div className="footer-contact-item">
                <span className="contact-icon">📞</span>
                <span>+91 98765 43210</span>
              </div>
              <div className="footer-contact-item">
                <span className="contact-icon">✉️</span>
                <span>info@shaktiacademy.in</span>
              </div>
              <div className="footer-contact-item">
                <span className="contact-icon">⏰</span>
                <span>Mon–Sat: 7 AM – 9 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Shakti Academy. All rights reserved. | Boring Road, Patna 800001</p>
          <p>Made with ❤️ for the aspirants of Bihar</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
