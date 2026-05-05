import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

const initialForm = {
  fullName: '', email: '', phone: '', course: '',
  city: '', qualification: '', queryType: '', message: ''
};

const courses = [
  'SSC CGL', 'SSC CHSL', 'CUET UG', 'CUET PG',
  'JEE Main', 'JEE Main + Advanced', 'NEET', 'NIMCET', 'Other'
];
const qualifications = [
  '10th Pass', '12th Pass (PCM)', '12th Pass (PCB)', '12th Pass (Commerce)',
  '12th Pass (Arts)', 'Graduation (Pursuing)', 'Graduate', 'Post-Graduate'
];
const queryTypes = [
  { value: 'admission', label: '🎓 Admission Enquiry' },
  { value: 'course-info', label: '📚 Course Information' },
  { value: 'fees', label: '💰 Fee Structure' },
  { value: 'scholarship', label: '🏆 Scholarship' },
  { value: 'other', label: '💬 Other Query' },
];

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Valid 10-digit phone required';
    if (!form.course) e.course = 'Please select a course';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.qualification) e.qualification = 'Please select qualification';
    if (!form.queryType) e.queryType = 'Please select query type';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true); setServerError('');
    try {
      const res = await axios.post('/api/contact', form);
      if (res.data.success) { setSubmitted(true); setForm(initialForm); }
      else setServerError(res.data.message || 'Something went wrong');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="contact-page">
        <div className="success-overlay">
          <div className="success-box">
            <div className="success-icon-wrap">
              <div className="success-ring" />
              <span className="success-icon">✓</span>
            </div>
            <h2 className="success-title">Form Submitted Successfully!</h2>
            <p className="success-msg">
              Thank you for reaching out to Shakti Academy.<br />
              <strong>We will contact you soon!</strong>
            </p>
            <div className="success-info">
              <div>📞 We'll call you within 24 hours</div>
              <div>✉️ Check your email for confirmation</div>
              <div>📍 Visit us: Boring Road, Patna – 800001</div>
            </div>
            <button className="success-btn" onClick={() => setSubmitted(false)}>
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="container">
          <div className="section-tag">Contact Us</div>
          <h1 className="contact-title">
            Begin Your <span className="contact-highlight">Success Journey</span>
          </h1>
          <p className="contact-desc">
            Fill in the form below and our counselors will get back to you with all the information 
            you need to take the first step towards your dream career.
          </p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Info Panel */}
            <div className="contact-info">
              <h3 className="info-heading">Get In Touch</h3>
              <p className="info-sub">Our counselors are available to help you choose the right course and start your preparation.</p>

              {[
                { icon: '📍', title: 'Address', lines: ['Shakti Academy', 'Boring Road, Patna – 800001', 'Bihar, India'] },
                { icon: '📞', title: 'Phone', lines: ['+91 98765 43210', '+91 87654 32109'] },
                { icon: '✉️', title: 'Email', lines: ['info@shaktiacademy.in', 'admissions@shaktiacademy.in'] },
                { icon: '⏰', title: 'Office Hours', lines: ['Monday – Saturday: 7 AM – 9 PM', 'Sunday: 10 AM – 4 PM'] },
              ].map((item, i) => (
                <div key={i} className="info-card">
                  <div className="info-icon">{item.icon}</div>
                  <div>
                    <div className="info-title">{item.title}</div>
                    {item.lines.map((l, j) => <div key={j} className="info-line">{l}</div>)}
                  </div>
                </div>
              ))}

              <div className="quick-courses">
                <div className="qc-title">Programs We Offer:</div>
                {['SSC CGL/CHSL', 'CUET UG & PG', 'JEE Main & Advanced', 'NEET', 'NIMCET'].map((c, i) => (
                  <div key={i} className="qc-tag">✓ {c}</div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="form-panel">
              <div className="form-header">
                <h3 className="form-title">Enquiry / Admission Form</h3>
                <p className="form-sub">All fields marked * are required</p>
              </div>

              {serverError && (
                <div className="server-error">{serverError}</div>
              )}

              <form onSubmit={handleSubmit} className="enquiry-form" noValidate>
                <div className="form-row">
                  <div className="field-group">
                    <label>Full Name *</label>
                    <input
                      type="text" name="fullName" placeholder="Enter your full name"
                      value={form.fullName} onChange={handleChange}
                      className={errors.fullName ? 'error' : ''}
                    />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>
                  <div className="field-group">
                    <label>Email Address *</label>
                    <input
                      type="email" name="email" placeholder="your@email.com"
                      value={form.email} onChange={handleChange}
                      className={errors.email ? 'error' : ''}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="field-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel" name="phone" placeholder="10-digit mobile number"
                      value={form.phone} onChange={handleChange}
                      className={errors.phone ? 'error' : ''}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                  <div className="field-group">
                    <label>City / District *</label>
                    <input
                      type="text" name="city" placeholder="Your city or district"
                      value={form.city} onChange={handleChange}
                      className={errors.city ? 'error' : ''}
                    />
                    {errors.city && <span className="field-error">{errors.city}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="field-group">
                    <label>Interested Course *</label>
                    <select name="course" value={form.course} onChange={handleChange} className={errors.course ? 'error' : ''}>
                      <option value="">— Select a Course —</option>
                      {courses.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.course && <span className="field-error">{errors.course}</span>}
                  </div>
                  <div className="field-group">
                    <label>Highest Qualification *</label>
                    <select name="qualification" value={form.qualification} onChange={handleChange} className={errors.qualification ? 'error' : ''}>
                      <option value="">— Select Qualification —</option>
                      {qualifications.map(q => <option key={q} value={q}>{q}</option>)}
                    </select>
                    {errors.qualification && <span className="field-error">{errors.qualification}</span>}
                  </div>
                </div>

                <div className="field-group">
                  <label>Query Type *</label>
                  <div className="query-types">
                    {queryTypes.map(qt => (
                      <label key={qt.value} className={`query-option ${form.queryType === qt.value ? 'selected' : ''}`}>
                        <input
                          type="radio" name="queryType" value={qt.value}
                          checked={form.queryType === qt.value} onChange={handleChange}
                        />
                        {qt.label}
                      </label>
                    ))}
                  </div>
                  {errors.queryType && <span className="field-error">{errors.queryType}</span>}
                </div>

                <div className="field-group">
                  <label>Your Message / Query *</label>
                  <textarea
                    name="message" rows={5}
                    placeholder="Tell us about your goals, doubts, or what you'd like to know about our programs..."
                    value={form.message} onChange={handleChange}
                    className={errors.message ? 'error' : ''}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? (
                    <span className="loading-wrap">
                      <span className="spinner" />
                      Submitting...
                    </span>
                  ) : (
                    <>Submit Enquiry <span>→</span></>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
