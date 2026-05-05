import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Courses.css';

const courses = [
  {
    id: 'ssc-cgl',
    category: 'Government Jobs',
    title: 'SSC CGL',
    fullTitle: 'Staff Selection Commission – Combined Graduate Level',
    icon: '🏛️',
    color: '#FF6B35',
    duration: '10-12 Months',
    mode: 'Offline + Online',
    batchSize: '30-35 Students',
    badge: 'Most Popular',
    desc: 'The most sought-after government exam prep covering Tier I, II, III & IV with comprehensive coverage of all subjects.',
    features: [
      'Complete coverage of all 4 Tiers (Pre + Mains + Descriptive + Skill Test)',
      'Daily practice with previous year papers (2010-2024)',
      'Reasoning, Quantitative Aptitude, English & GK modules',
      '200+ mock tests with detailed performance analytics',
      'Current affairs daily updates and weekly quizzes',
      'Personal mentor assigned to each student',
      'Special sessions for document verification & interview',
      'Telegram group with daily MCQs and updates',
    ],
    syllabus: ['General Intelligence & Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English Comprehension', 'Statistics (Tier II)', 'General Studies (Tier II)']
  },
  {
    id: 'ssc-chsl',
    category: 'Government Jobs',
    title: 'SSC CHSL',
    fullTitle: 'Staff Selection Commission – Combined Higher Secondary Level',
    icon: '📋',
    color: '#FF8C5F',
    duration: '8-10 Months',
    mode: 'Offline + Online',
    batchSize: '30-35 Students',
    badge: 'High Demand',
    desc: 'Focused preparation for LDC, JSA, PA, SA and DEO posts under SSC CHSL with exhaustive practice material.',
    features: [
      'Dedicated Tier I & Tier II preparation modules',
      'Typing test training (English & Hindi) for DEO/PA roles',
      'English Language & Comprehension advanced sessions',
      'Quantitative Aptitude speed-building workshops',
      '150+ full-length mock tests',
      'Weekly elimination tests for performance tracking',
      'Doubt clearing sessions every Saturday & Sunday',
      'Free study material worth ₹5000 included',
    ],
    syllabus: ['English Language', 'Quantitative Aptitude', 'General Intelligence', 'General Awareness', 'Typing Test Prep']
  },
  {
    id: 'cuet',
    category: 'University Entrance',
    title: 'CUET UG & PG',
    fullTitle: 'Central Universities Entrance Test – Undergraduate & Postgraduate',
    icon: '🎓',
    color: '#00D4FF',
    duration: '6-8 Months',
    mode: 'Offline + Online',
    batchSize: '25-30 Students',
    badge: 'New & Growing',
    desc: 'Comprehensive prep for CUET covering Language, Domain, and General Test sections for both UG & PG admissions to central universities.',
    features: [
      'Separate batches for UG and PG aspirants',
      'Domain subject specialization (PCM, PCB, Commerce, Arts, Science)',
      'Language proficiency modules (English & Hindi)',
      'General Test: Quantitative Reasoning, Logical Reasoning, General Knowledge',
      'University-specific mock tests (DU, JNU, BHU, HCU, etc.)',
      '100+ chapter-wise tests per domain subject',
      'NTA pattern-based practice sets',
      'Revision crash courses before exam',
    ],
    syllabus: ['Language Proficiency', 'Domain Subjects (your chosen stream)', 'General Test', 'Quantitative Reasoning', 'General Knowledge & Current Affairs']
  },
  {
    id: 'jee',
    category: 'Engineering',
    title: 'JEE Main & Advanced',
    fullTitle: 'Joint Entrance Examination – Main & Advanced',
    icon: '⚙️',
    color: '#FFD700',
    duration: '1-2 Years',
    mode: 'Offline + Online',
    batchSize: '20-25 Students',
    badge: 'Flagship Program',
    desc: 'India\'s most prestigious engineering entrance exam preparation with IIT-level teaching methodology and rigorous problem-solving sessions.',
    features: [
      'Separate tracks for JEE Main only and JEE Main + Advanced',
      'IIT alumni faculty for Physics, Chemistry, and Mathematics',
      'Concept-to-application teaching methodology',
      '500+ hours of classroom instruction per subject',
      'Daily assignment sheets with increasing difficulty',
      'Weekly chapter tests and monthly full-length mock tests',
      'JEE Advanced problem archives (20 years)',
      'Doubt classes 6 days a week with dedicated faculty',
      'Online portal access for recorded lectures',
    ],
    syllabus: ['Physics (Class 11 & 12)', 'Chemistry (Physical, Organic, Inorganic)', 'Mathematics (Calculus, Algebra, Coordinate Geometry, etc.)']
  },
  {
    id: 'neet',
    category: 'Medical',
    title: 'NEET',
    fullTitle: 'National Eligibility cum Entrance Test',
    icon: '🩺',
    color: '#00FF88',
    duration: '1-2 Years',
    mode: 'Offline + Online',
    batchSize: '20-25 Students',
    badge: 'Highly Selective',
    desc: 'Rigorous NEET preparation with NCERT-focused teaching, biology mastery sessions, and intensive practice for Physics and Chemistry.',
    features: [
      'NCERT line-by-line coverage for Biology (Botany & Zoology)',
      'Physics — concept clarity + numerical problem solving',
      'Chemistry — NCERT + additional concept building',
      'Diagram-based learning for complex biological processes',
      'Previous 20 years NEET papers analyzed & solved',
      '300+ topic-wise tests with instant evaluation',
      'AIIMS & JIPMER level questions for advanced students',
      'Regular parent-teacher meetings for progress updates',
      'Medical career counseling and college selection guidance',
    ],
    syllabus: ['Biology – Botany & Zoology (Class 11 & 12)', 'Physics (Class 11 & 12)', 'Chemistry – Physical, Organic & Inorganic']
  },
  {
    id: 'nimcet',
    category: 'MCA Entrance',
    title: 'NIMCET',
    fullTitle: 'NIT MCA Common Entrance Test',
    icon: '💻',
    color: '#FF6B88',
    duration: '6-8 Months',
    mode: 'Offline + Online',
    batchSize: '20-25 Students',
    badge: 'Specialized',
    desc: 'Specialized coaching for NIMCET — the gateway to MCA programs at NITs. Focus on Mathematics, Analytical Ability, Computer Awareness & English.',
    features: [
      'Complete Mathematics coverage (Discrete Math, Linear Algebra, Calculus)',
      'Analytical Ability & Logical Reasoning intensive training',
      'Computer Awareness: OS, DBMS, Networking, Programming basics',
      'English usage & comprehension special sessions',
      'NIT-specific exam strategy and time management',
      '80+ NIMCET-pattern full-length mock tests',
      'Previous year papers of all participating NITs',
      'Interview preparation for shortlisted candidates',
    ],
    syllabus: ['Mathematics', 'Analytical Ability & Logical Reasoning', 'Computer Awareness', 'General English', 'General Knowledge']
  },
];

const Courses = () => {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Government Jobs', 'University Entrance', 'Engineering', 'Medical', 'MCA Entrance'];
  const filtered = filter === 'All' ? courses : courses.filter(c => c.category === filter);

  return (
    <div className="courses-page">
      {/* Header */}
      <section className="courses-hero">
        <div className="courses-hero-bg" />
        <div className="container">
          <div className="section-tag">Our Programs</div>
          <h1 className="courses-title">
            Courses Designed for <span className="courses-highlight">Achievers</span>
          </h1>
          <p className="courses-desc">
            From government jobs to medical colleges, from engineering institutes to central universities — 
            we have a program crafted exactly for your aspirations.
          </p>
        </div>
      </section>

      {/* Filter */}
      <div className="courses-filter-bar">
        <div className="container">
          <div className="filter-row">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards */}
      <section className="courses-section">
        <div className="container">
          <div className="courses-grid">
            {filtered.map((course, i) => (
              <div key={course.id} className="course-card" style={{ '--course-color': course.color, animationDelay: `${i * 0.1}s` }}>
                <div className="course-card-top">
                  <div className="course-icon-wrap">
                    <span className="course-icon">{course.icon}</span>
                  </div>
                  {course.badge && <div className="course-badge">{course.badge}</div>}
                </div>
                <div className="course-category">{course.category}</div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-full-title">{course.fullTitle}</p>
                <p className="course-desc">{course.desc}</p>

                <div className="course-meta">
                  <div className="meta-item"><span>⏱</span>{course.duration}</div>
                  <div className="meta-item"><span>📡</span>{course.mode}</div>
                  <div className="meta-item"><span>👥</span>{course.batchSize}</div>
                </div>

                <div className="course-features">
                  <h4 className="features-heading">What You Get:</h4>
                  <ul className="features-list">
                    {course.features.slice(0, 4).map((f, j) => (
                      <li key={j} className="features-item">
                        <span className="feature-bullet" />
                        {f}
                      </li>
                    ))}
                    {course.features.length > 4 && (
                      <li className="features-more" onClick={() => setSelected(course)}>
                        +{course.features.length - 4} more benefits →
                      </li>
                    )}
                  </ul>
                </div>

                <div className="course-actions">
                  <button className="btn-details" onClick={() => setSelected(course)}>View Full Details</button>
                  <Link to="/contact" className="btn-enroll">Enroll Now →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ '--course-color': selected.color }}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-header">
              <div className="modal-icon">{selected.icon}</div>
              <div>
                <div className="modal-category">{selected.category}</div>
                <h2 className="modal-title">{selected.title}</h2>
                <p className="modal-subtitle">{selected.fullTitle}</p>
              </div>
            </div>
            <div className="modal-meta">
              <div className="meta-item"><span>⏱</span>{selected.duration}</div>
              <div className="meta-item"><span>📡</span>{selected.mode}</div>
              <div className="meta-item"><span>👥</span>{selected.batchSize}</div>
            </div>
            <p className="modal-desc">{selected.desc}</p>
            <h4 className="features-heading">All Features & Benefits:</h4>
            <ul className="features-list">
              {selected.features.map((f, i) => (
                <li key={i} className="features-item"><span className="feature-bullet" />{f}</li>
              ))}
            </ul>
            <h4 className="features-heading" style={{marginTop:24}}>Syllabus Highlights:</h4>
            <div className="syllabus-tags">
              {selected.syllabus.map((s, i) => (
                <span key={i} className="syllabus-tag">{s}</span>
              ))}
            </div>
            <div className="modal-footer">
              <Link to="/contact" className="btn-enroll" onClick={() => setSelected(null)}>Enquire & Enroll Now</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
