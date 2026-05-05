import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { value: '5000+', label: 'Students Enrolled' },
  { value: '95%', label: 'Success Rate' },
  { value: '50+', label: 'Expert Faculty' },
  { value: '10+', label: 'Years of Excellence' },
];

const features = [
  { icon: '🎯', title: 'Targeted Preparation', desc: 'Exam-focused curriculum designed by toppers and domain experts.' },
  { icon: '📚', title: 'Comprehensive Study Material', desc: 'Meticulously curated notes, practice papers, and mock tests.' },
  { icon: '👨‍🏫', title: 'Expert Faculty', desc: 'Learn from IIT/IIM alumni and government exam toppers.' },
  { icon: '📊', title: 'Regular Assessments', desc: 'Weekly tests, doubt sessions, and performance analytics.' },
  { icon: '🕐', title: 'Flexible Batches', desc: 'Morning, evening, and weekend batches to suit your schedule.' },
  { icon: '🏆', title: 'Proven Track Record', desc: 'Thousands of selections in SSC, JEE, NEET, CUET every year.' },
];

const AnimatedStat = ({ value, label }) => {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const Home = () => {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-orb orb-1" />
          <div className="hero-orb orb-2" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-content">
          <div className={`hero-text ${visible ? 'visible' : ''}`}>
            <div className="hero-badge">
              <span className="badge-dot" />
              Bihar's #1 Coaching Institute
            </div>
            <h1 className="hero-title">
              Unlock Your
              <span className="hero-highlight"> Potential</span>
              <br />with Shakti Academy
            </h1>
            <p className="hero-desc">
              Premier coaching institute at Boring Road, Patna. Expert guidance for 
              SSC CGL/CHSL, CUET UG & PG, JEE, NEET, and NIMCET. 
              Transform your dreams into achievements.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">
                Start Your Journey
                <span className="btn-arrow">→</span>
              </Link>
              <Link to="/courses" className="btn-outline">Explore Courses</Link>
            </div>
            <div className="hero-location">
              <span>📍</span>
              <span>Boring Road, Patna – 800001, Bihar</span>
            </div>
          </div>

          <div className={`hero-visual ${visible ? 'visible' : ''}`}>
            <div className="hero-card-float">
              <div className="float-card card-top">
                <span>🎉</span>
                <div>
                  <div className="float-title">New Batch Starting</div>
                  <div className="float-sub">Enroll Now!</div>
                </div>
              </div>
              <div className="hero-emblem">
                <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="90" r="85" stroke="rgba(255,107,53,0.2)" strokeWidth="1"/>
                  <circle cx="90" cy="90" r="70" stroke="rgba(255,107,53,0.15)" strokeWidth="1"/>
                  <polygon points="90,20 160,155 20,155" fill="none" stroke="rgba(255,107,53,0.6)" strokeWidth="2.5"/>
                  <polygon points="90,45 140,140 40,140" fill="rgba(255,107,53,0.05)" stroke="rgba(255,215,0,0.4)" strokeWidth="1.5"/>
                  <circle cx="90" cy="90" r="25" fill="rgba(255,107,53,0.1)" stroke="#FF6B35" strokeWidth="2"/>
                  <text x="90" y="97" textAnchor="middle" fill="#FF6B35" fontSize="20" fontWeight="bold">S</text>
                </svg>
              </div>
              <div className="float-card card-bottom">
                <span>🏆</span>
                <div>
                  <div className="float-title">95% Success Rate</div>
                  <div className="float-sub">Proven Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="scroll-indicator">
            <div className="scroll-dot" />
          </div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => <AnimatedStat key={i} {...s} />)}
          </div>
        </div>
      </section>

      {/* Why Shakti */}
      <section className="why-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Why Choose Us</div>
            <h2 className="section-title">The Shakti Advantage</h2>
            <p className="section-desc">
              We combine expert knowledge, proven methodologies, and relentless support 
              to help you crack any competitive exam.
            </p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-line" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="courses-preview">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Programs</div>
            <h2 className="section-title">Our Flagship Courses</h2>
          </div>
          <div className="preview-grid">
            {[
              { tag: 'Government Jobs', title: 'SSC CGL & CHSL', icon: '🏛️', color: '#FF6B35', desc: 'Comprehensive prep for Staff Selection Commission exams' },
              { tag: 'University Entry', title: 'CUET UG & PG', icon: '🎓', color: '#00D4FF', desc: 'Central Universities Entrance Test complete program' },
              { tag: 'Engineering', title: 'JEE Main & Advanced', icon: '⚙️', color: '#FFD700', desc: 'India\'s premier engineering entrance mastery course' },
              { tag: 'Medical', title: 'NEET', icon: '🩺', color: '#00FF88', desc: 'Medical entrance exam preparation with expert faculty' },
              { tag: 'MCA', title: 'NIMCET', icon: '💻', color: '#FF6B88', desc: 'NIT MCA Common Entrance Test specialized coaching' },
            ].map((c, i) => (
              <div key={i} className="preview-card" style={{ '--card-color': c.color }}>
                <div className="preview-icon">{c.icon}</div>
                <div className="preview-tag">{c.tag}</div>
                <h3 className="preview-title">{c.title}</h3>
                <p className="preview-desc">{c.desc}</p>
                <Link to="/courses" className="preview-link">Learn More →</Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/courses" className="btn-primary">View All Courses</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-glow" />
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Begin Your Success Story?</h2>
            <p>Join thousands of students who transformed their careers with Shakti Academy.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary btn-large">Enquire Now</Link>
              <Link to="/about" className="btn-ghost">Know More</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
