import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';

export default function Contact({ portfolioData, onCopy, copiedText }) {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Create a pre-filled mailto URL
    const mailSubject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const mailBody = encodeURIComponent(
      `Hi Hemakumar,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:${personal.email}?subject=${mailSubject}&body=${mailBody}`, '_blank');

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Send size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Contact Me ⭐</h2>
          <p className="section-subtitle">
            Let's discuss internship opportunities, entry-level engineering roles, or collaborative projects.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left Column: Direct Contact Cards */}
          <div className="contact-info-panel">
            {/* Email Card */}
            <div className="contact-card-item">
              <div className="contact-item-left">
                <div className="contact-icon-bubble" style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.12)' }}>
                  <Mail size={22} />
                </div>
                <div className="contact-item-meta">
                  <span className="contact-meta-label">Direct Email</span>
                  <a href={`mailto:${personal.email}`} className="contact-meta-value">
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                className="copy-icon-btn"
                onClick={() => onCopy(personal.email, 'Email address')}
                title="Copy Email"
              >
                {copiedText === personal.email ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="contact-card-item">
              <div className="contact-item-left">
                <div className="contact-icon-bubble" style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.12)' }}>
                  <Phone size={22} />
                </div>
                <div className="contact-item-meta">
                  <span className="contact-meta-label">Phone / WhatsApp</span>
                  <a href={`tel:${personal.phone}`} className="contact-meta-value">
                    {personal.phone}
                  </a>
                </div>
              </div>
              <button
                className="copy-icon-btn"
                onClick={() => onCopy(personal.phone, 'Phone number')}
                title="Copy Phone Number"
              >
                {copiedText === personal.phone ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
              </button>
            </div>

            {/* LinkedIn Card */}
            <div className="contact-card-item">
              <div className="contact-item-left">
                <div className="contact-icon-bubble" style={{ color: '#0284c7', background: 'rgba(2, 132, 199, 0.12)' }}>
                  <LinkedinIcon size={22} />
                </div>
                <div className="contact-item-meta">
                  <span className="contact-meta-label">LinkedIn Profile</span>
                  <a
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-meta-value"
                  >
                    linkedin.com/in/hemakumar-jarugulla
                  </a>
                </div>
              </div>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="copy-icon-btn"
                title="Open LinkedIn"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            {/* GitHub Card */}
            <div className="contact-card-item">
              <div className="contact-item-left">
                <div className="contact-icon-bubble">
                  <GithubIcon size={22} />
                </div>
                <div className="contact-item-meta">
                  <span className="contact-meta-label">GitHub Repository</span>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-meta-value"
                  >
                    github.com/Hemakumar-Jarugulla
                  </a>
                </div>
              </div>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="copy-icon-btn"
                title="Open GitHub"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            {/* Location Card */}
            <div className="contact-card-item">
              <div className="contact-item-left">
                <div className="contact-icon-bubble" style={{ color: '#a855f7', background: 'rgba(168, 85, 247, 0.12)' }}>
                  <MapPin size={22} />
                </div>
                <div className="contact-item-meta">
                  <span className="contact-meta-label">Current Location</span>
                  <span className="contact-meta-value">{personal.location}</span>
                </div>
              </div>
            </div>

            {/* Featured Resume Download Banner */}
            <div className="resume-featured-box">
              <div className="resume-box-text">
                <h4>Official Resume Available</h4>
                <p>Access the verified PDF copy hosted securely on Google Drive.</p>
              </div>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}
              >
                <FileText size={16} />
                <span>Open Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="contact-form-panel">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Send a Quick Message
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              Have an opening or a question? Send a note directly to my inbox.
            </p>

            {formSubmitted ? (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <Check size={36} color="var(--accent-emerald)" style={{ margin: '0 auto 0.75rem auto' }} />
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.35rem' }}>Email Client Opened!</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Your draft was prepared. Thank you for reaching out to Hemakumar!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group-row">
                  <div className="form-field">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-field">
                    <label className="form-label">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Job Opportunity / AI Project Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label className="form-label">Message</label>
                  <textarea
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Send size={16} />
                  <span>Send Message via Email</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
