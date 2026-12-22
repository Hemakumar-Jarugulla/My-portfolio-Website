import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  CheckCircle2, 
  MapPin, 
  Award, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Experience({ portfolioData }) {
  const { internships, education } = portfolioData;

  return (
    <section id="experience" className="section" style={{ background: 'rgba(0,0,0,0.08)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Briefcase size={14} />
            <span>Career Milestones</span>
          </div>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            Hands-on software and AI/ML internships alongside academic excellence.
          </p>
        </div>

        <div className="experience-edu-grid">
          {/* Column 1: Internship Experiences */}
          <div className="timeline-column">
            <div className="column-header-box">
              <div className="column-icon-box">
                <Briefcase size={22} />
              </div>
              <div>
                <h3 className="column-title">Internship Experiences</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  3 Completed Industry Roles
                </span>
              </div>
            </div>

            <div className="timeline-flow">
              {internships.map((internship, index) => (
                <div key={index} className="timeline-entry">
                  <div className="timeline-node-dot"></div>
                  <div className="timeline-card">
                    <div className="timeline-meta-bar">
                      <span className="timeline-period">
                        <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                        {internship.period}
                      </span>
                      <span className="timeline-score-badge">
                        {internship.type}
                      </span>
                    </div>

                    <h4 className="timeline-entry-title">{internship.role}</h4>
                    <p className="timeline-entry-org">{internship.company}</p>
                    <p className="timeline-entry-desc">{internship.description}</p>

                    {/* Contributions */}
                    <ul className="timeline-bullets">
                      {internship.contributions.map((bullet, idx) => (
                        <li key={idx} className="timeline-bullet-item">
                          <CheckCircle2 size={14} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="timeline-tech-tags">
                      {internship.technologies.map((tech) => (
                        <span key={tech} className="timeline-tag-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Academic Education */}
          <div id="education" className="timeline-column">
            <div className="column-header-box">
              <div className="column-icon-box" style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)' }}>
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="column-title">Academic Education</h3>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Engineering Specialization & Foundations
                </span>
              </div>
            </div>

            <div className="timeline-flow">
              {education.map((edu, index) => (
                <div key={index} className="timeline-entry">
                  <div className="timeline-node-dot" style={{ borderColor: 'var(--accent-secondary)' }}></div>
                  <div className="timeline-card">
                    <div className="timeline-meta-bar">
                      <span className="timeline-period">
                        <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                        {edu.period}
                      </span>
                      <span className="timeline-score-badge">
                        {edu.score}
                      </span>
                    </div>

                    <h4 className="timeline-entry-title">{edu.degree}</h4>
                    <p className="timeline-entry-org">{edu.institution}</p>
                    <p className="timeline-entry-desc">{edu.details}</p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <MapPin size={13} color="var(--accent-secondary)" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
