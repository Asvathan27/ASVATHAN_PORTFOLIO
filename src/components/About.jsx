import { Award, BookOpen, Briefcase, Code2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProfilePhoto from './ProfilePhoto';
import Reveal from './Reveal';

export default function About() {
  const { personal, about } = portfolioData;

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Profile Overview</div>
            <h2 className="section-title">{about.heading}</h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal delay={60}>
            <div className="about-photo-card">
              <ProfilePhoto
                src={personal.profilePhoto}
                alt={`${personal.name} portrait`}
                initials={personal.initials}
                className="about-photo-box"
              />
              <div className="about-quick-meta">
                <div className="about-quick-item">
                  <span className="about-quick-label">Degree</span>
                  <span className="about-quick-value">B.Tech CSBS</span>
                </div>
                <div className="about-quick-item">
                  <span className="about-quick-label">Academic Year</span>
                  <span className="about-quick-value">{personal.currentYear}</span>
                </div>
                <div className="about-quick-item">
                  <span className="about-quick-label">CGPA</span>
                  <span className="about-quick-value">{personal.cgpa}</span>
                </div>
                <div className="about-quick-item">
                  <span className="about-quick-label">Backlogs</span>
                  <span className="about-quick-value">{personal.backlogs}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <div className="about-prose">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="about-stats-grid">
                <div className="about-stat-card">
                  <div className="about-stat-label">
                    <BookOpen size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Institution
                  </div>
                  <div className="about-stat-value">{personal.college}</div>
                </div>
                <div className="about-stat-card">
                  <div className="about-stat-label">
                    <Award size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Academic Standing
                  </div>
                  <div className="about-stat-value">
                    CGPA {personal.cgpa} · {personal.backlogs}
                  </div>
                </div>
                <div className="about-stat-card">
                  <div className="about-stat-label">
                    <Briefcase size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Internship Experience
                  </div>
                  <div className="about-stat-value">
                    {portfolioData.internships.length} Industry Internships
                  </div>
                </div>
                <div className="about-stat-card">
                  <div className="about-stat-label">
                    <Code2 size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Project Experience
                  </div>
                  <div className="about-stat-value">
                    {portfolioData.projects.length} Technical Projects
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h3 className="interests-block-title">Hackathons & Recognition</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  {about.hackathons.map((hack) => (
                    <div key={hack.title} className="about-stat-card" style={{ padding: '14px 16px' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          gap: 8,
                          marginBottom: 4,
                        }}
                      >
                        <strong style={{ color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                          {hack.title}
                        </strong>
                        <span className="mono-tag mono-tag-accent">{hack.date}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                        {hack.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="interests-block-title">Technical Interests</h3>
                <div className="interests-list">
                  {about.interests.map((interest) => (
                    <span key={interest} className="mono-tag mono-tag-accent">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
