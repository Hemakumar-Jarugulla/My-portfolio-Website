import React from 'react';
import { 
  User, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  Rocket, 
  HeartHandshake,
  Download,
  FileText,
  ExternalLink
} from 'lucide-react';

export default function About({ portfolioData }) {
  const { aboutMe, personal } = portfolioData;

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <User size={14} />
            <span>Profile & Background</span>
          </div>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A passionate AI/ML engineering graduate driven by innovation, continuous learning, and crafting impactful software.
          </p>
        </div>

        <div className="about-grid">
          {/* Narrative Content */}
          <div className="about-narrative">
            <p className="about-para">
              Hi, I’m <strong>{personal.name}</strong>, a recent B.Tech Computer Science and Engineering (AI/ML) graduate from <strong>Avanthi’s Research And Technological Academy, Vizianagaram, Andhra Pradesh</strong>.
            </p>

            <p className="about-para">
              I have built a solid foundation across <strong>Python, Flask, HTML, CSS, JavaScript, React JS, MySQL, Git, and GitHub</strong>. My core technical interest lies in <strong>Software Development, Artificial Intelligence, Machine Learning, and Generative AI</strong>.
            </p>

            <p className="about-para">
              I truly enjoy creating practical, real-world projects and solving engineering problems using technology. Currently, I am expanding my horizons into next-generation AI architectures by actively learning <strong>FastAPI, Large Language Models (LLMs), AI Agents, LangChain, LangGraph, and CrewAI</strong>.
            </p>

            <p className="about-para">
              As a <strong>quick learner, self-motivated, and passionate continuous learner</strong>, I am actively seeking <strong>internships and entry-level opportunities</strong> where I can collaborate with talented engineering teams, contribute high-quality solutions, and grow professionally.
            </p>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '0.7rem 1.4rem', fontSize: '0.9rem' }}
              >
                <FileText size={16} />
                <span>View Full Resume</span>
                <ExternalLink size={13} />
              </a>

              <a
                href="#contact"
                className="btn-secondary"
                style={{ padding: '0.7rem 1.4rem', fontSize: '0.9rem' }}
              >
                <Rocket size={16} />
                <span>Let's Connect</span>
              </a>
            </div>
          </div>

          {/* Quick Info & Highlights Card */}
          <div className="about-summary-box">
            <h3 className="summary-box-title">
              <Sparkles size={18} />
              <span>Academic & Candidate Profile</span>
            </h3>

            <div className="summary-list">
              <div className="summary-item">
                <span className="summary-label">Name</span>
                <span className="summary-value">{personal.name}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Specialization</span>
                <span className="summary-value">B.Tech CSE (AI/ML)</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">College CGPA</span>
                <span className="summary-value" style={{ color: '#fbbf24' }}>8.09 / 10</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Institution</span>
                <span className="summary-value" style={{ maxWidth: '240px' }}>
                  Avanthi's RTA, Vizianagaram
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Location</span>
                <span className="summary-value">{personal.location}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Current Status</span>
                <span className="summary-value" style={{ color: 'var(--accent-emerald)' }}>
                  Open for Opportunities
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Top Skills</span>
                <span className="summary-value">Python, Flask, React, MySQL, AI/ML</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
