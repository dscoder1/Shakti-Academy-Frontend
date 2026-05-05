import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const teamMembers = [
  { name: 'Dr. Rajesh Kumar', role: 'Director & Founder', subject: 'Mathematics & General Studies', exp: '18+ Years', icon: '👨‍🏫' },
  { name: 'Prof. Priya Singh', role: 'Senior Faculty', subject: 'English & Reasoning', exp: '12+ Years', icon: '👩‍🏫' },
  { name: 'Mr. Amit Verma', role: 'JEE/NEET Head', subject: 'Physics & Chemistry', exp: '15+ Years', icon: '👨‍🔬' },
  { name: 'Ms. Neha Sharma', role: 'CUET Expert', subject: 'Domain Subjects & Aptitude', exp: '10+ Years', icon: '👩‍🎓' },
];

const milestones = [
  { year: '2014', title: 'Foundation', desc: 'Shakti Academy established at Boring Road, Patna with a mission to democratize quality education.' },
  { year: '2016', title: 'Expansion', desc: 'Added JEE and NEET batches with dedicated labs and expert faculty from IITs.' },
  { year: '2019', title: '1000+ Selections', desc: 'Crossed the milestone of 1000 successful selections in government and competitive exams.' },
  { year: '2021', title: 'CUET Launch', desc: 'Launched comprehensive CUET UG & PG program as top universities adopted this exam.' },
  { year: '2024', title: '5000+ Students', desc: 'Currently mentoring 5000+ students with a 95% success rate across all programs.' },
];

const About = () => (
  <div className="about-page">
    {/* Hero */}
    <section className="about-hero">
      <div className="about-hero-bg">
        <div className="about-orb" />
      </div>
      <div className="container">
        <div className="section-tag">About Us</div>
        <h1 className="about-hero-title">
          Shaping <span className="about-highlight">Champions</span><br />Since 2014
        </h1>
        <p className="about-hero-desc">
          For over a decade, Shakti Academy has been the cornerstone of academic excellence 
          in Patna. Located at the heart of Boring Road, we have guided thousands of students 
          to their dream careers through unwavering dedication and expert mentorship.
        </p>
      </div>
    </section>

    {/* Mission Values */}
    <section className="mission-section">
      <div className="container">
        <div className="mission-grid">
          <div className="mission-text">
            <div className="section-tag">Our Mission</div>
            <h2 className="section-title" style={{textAlign:'left', marginBottom:'20px'}}>
              Education That Empowers
            </h2>
            <p style={{color:'var(--text-muted)', lineHeight:1.8, marginBottom:24}}>
              At Shakti Academy, we believe every student carries the potential for greatness. 
              Our role is to ignite that potential through structured learning, personalized attention, 
              and a nurturing environment that breeds confidence.
            </p>
            <p style={{color:'var(--text-muted)', lineHeight:1.8, marginBottom:32}}>
              We go beyond textbooks — we teach students how to think, how to strategize, 
              and how to perform under pressure. Our approach has produced toppers across 
              SSC, CUET, JEE, NEET, and NIMCET every single year.
            </p>
            <div className="mission-points">
              {['Personalized mentorship for each student', 'Regular mock tests & performance tracking', 'Doubt-clearing sessions 7 days a week', 'Scholarship programs for meritorious students'].map((p, i) => (
                <div key={i} className="mission-point">
                  <span className="point-check">✓</span>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mission-values">
            {[
              { icon: '🔥', title: 'Excellence', desc: 'We pursue the highest standards in everything we do — teaching, material, and results.' },
              { icon: '🤝', title: 'Integrity', desc: 'Honest guidance, transparent fee structures, and genuine care for every student.' },
              { icon: '💡', title: 'Innovation', desc: 'Modern teaching techniques combined with time-tested methodologies.' },
              { icon: '🌟', title: 'Inclusivity', desc: 'Quality education accessible to students from all economic backgrounds.' },
            ].map((v, i) => (
              <div key={i} className="value-card" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="value-icon">{v.icon}</div>
                <div>
                  <h4 className="value-title">{v.title}</h4>
                  <p className="value-desc">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="timeline-section">
      <div className="container">
        <div className="section-header" style={{textAlign:'center', marginBottom:60}}>
          <div className="section-tag">Our Journey</div>
          <h2 className="section-title">A Decade of Excellence</h2>
        </div>
        <div className="timeline">
          {milestones.map((m, i) => (
            <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-content">
                <div className="timeline-year">{m.year}</div>
                <h3 className="timeline-title">{m.title}</h3>
                <p className="timeline-desc">{m.desc}</p>
              </div>
              <div className="timeline-dot" />
            </div>
          ))}
          <div className="timeline-line" />
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="team-section">
      <div className="container">
        <div className="section-header" style={{textAlign:'center', marginBottom:60}}>
          <div className="section-tag">Our Faculty</div>
          <h2 className="section-title">Learn From The Best</h2>
          <p className="section-desc">Our faculty comprises IIT/IIM alumni, government exam toppers, and subject matter experts with decades of teaching experience.</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((m, i) => (
            <div key={i} className="team-card">
              <div className="team-avatar">{m.icon}</div>
              <div className="team-badge">{m.exp} Experience</div>
              <h3 className="team-name">{m.name}</h3>
              <div className="team-role">{m.role}</div>
              <div className="team-subject">{m.subject}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Patna */}
    <section className="location-section">
      <div className="container">
        <div className="location-card">
          <div className="location-info">
            <div className="section-tag">Our Location</div>
            <h2 className="section-title" style={{textAlign:'left'}}>Right in the Heart of Patna</h2>
            <p style={{color:'var(--text-muted)', lineHeight:1.8, margin:'16px 0 24px'}}>
              Situated on Boring Road — one of Patna's most accessible and vibrant educational 
              corridors — Shakti Academy is easily reachable from all parts of the city.
            </p>
            <div className="location-details">
              <div className="location-row"><span>📍</span><span>Boring Road, Patna – 800001, Bihar, India</span></div>
              <div className="location-row"><span>📞</span><span>+91 98765 43210</span></div>
              <div className="location-row"><span>✉️</span><span>info@shaktiacademy.in</span></div>
              <div className="location-row"><span>⏰</span><span>Monday–Saturday: 7:00 AM – 9:00 PM</span></div>
            </div>
            <Link to="/contact" className="btn-primary" style={{display:'inline-flex', marginTop:24}}>
              Get Directions & Contact
            </Link>
          </div>
          <div className="location-map-placeholder">
            <div className="map-pin">📍</div>
            <div className="map-text">Boring Road, Patna</div>
            <div className="map-subtext">800001, Bihar</div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
