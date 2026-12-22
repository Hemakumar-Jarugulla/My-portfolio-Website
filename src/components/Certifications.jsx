import React from 'react';
import { 
  Award, 
  Cloud, 
  Cpu, 
  Brain, 
  Flame, 
  CheckCircle, 
  Database, 
  Code2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function Certifications({ portfolioData }) {
  const { certifications, achievements } = portfolioData;

  const getCertIcon = (iconName) => {
    switch (iconName) {
      case 'Cloud': return <Cloud size={24} color="#FF9900" />;
      case 'Cpu': return <Cpu size={24} color="#4285F4" />;
      case 'Brain': return <Brain size={24} color="#007CC3" />;
      default: return <Award size={24} color="var(--accent-secondary)" />;
    }
  };

  const getAchievementIcon = (iconName) => {
    switch (iconName) {
      case 'Flame': return <Flame size={20} color="#f59e0b" />;
      case 'CheckCircle': return <CheckCircle size={20} color="#10b981" />;
      case 'Database': return <Database size={20} color="#06b6d4" />;
      case 'Award': return <Award size={20} color="#f59e0b" />;
      default: return <Code2 size={20} color="var(--accent-primary)" />;
    }
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Award size={14} />
            <span>Credentials & Accolades</span>
          </div>
          <h2 className="section-title">Certifications & Achievements</h2>
          <p className="section-subtitle">
            Industry cloud credentials, AI foundation certifications, and competitive problem-solving recognitions.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="certs-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="cert-card">
              <div className="cert-card-top">
                <div className="cert-icon-container">
                  {getCertIcon(cert.icon)}
                </div>
                <span className="cert-badge-tag">{cert.badge}</span>
              </div>

              <div>
                <h3 className="cert-title">{cert.title}</h3>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>

              <p className="cert-desc">{cert.description}</p>
            </div>
          ))}
        </div>

        {/* Section Divider / Title for Achievements */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="section-tag" style={{ background: 'rgba(245, 158, 11, 0.1)', borderColor: 'rgba(245, 158, 11, 0.3)', color: '#fbbf24' }}>
            <Flame size={14} />
            <span>Problem Solving Honors</span>
          </div>
          <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Recognitions & Coding Badges
          </h3>
        </div>

        {/* Achievements Grid */}
        <div className="achievements-grid">
          {achievements.map((item, idx) => (
            <div key={idx} className="achievement-card">
              <div className="achievement-top">
                <div className="achievement-icon">
                  {getAchievementIcon(item.icon)}
                </div>
                <span className="achievement-badge">{item.badgeText}</span>
              </div>

              <div>
                <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-secondary)', textTransform: 'uppercase' }}>
                  {item.platform} • {item.category}
                </span>
                <h4 className="achievement-title">{item.title}</h4>
              </div>

              <p className="achievement-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
