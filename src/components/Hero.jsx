import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { triggerFileDownload, useAssetAvailability } from '../utils/assetUtils';
import ProfilePhoto from './ProfilePhoto';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Hero({ onOpenDocument }) {
  const { personal, hero } = portfolioData;
  const { available: resumeAvailable } = useAssetAvailability(personal.resumePath);

  const handleResumeDownload = () => {
    if (resumeAvailable) {
      triggerFileDownload(personal.resumePath, personal.resumeFileName);
    } else {
      onOpenDocument({
        title: 'Resume — Asvathan M',
        subtitle: 'PDF Document',
        path: personal.resumePath,
        fileName: personal.resumeFileName,
        emptyMessage: portfolioData.resume.unavailableMessage,
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-entrance">
            <div className="hero-status-pill">
              <span className="hero-status-dot" aria-hidden="true" />
              <span>{hero.availabilityTag}</span>
            </div>

            <h1 className="hero-title">{hero.heading}</h1>
            <p className="hero-headline">{hero.headline}</p>
            <p className="hero-description">{hero.supportingText}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>View My Projects</span>
                <ArrowRight size={17} />
              </a>

              <button type="button" className="btn btn-secondary" onClick={handleResumeDownload}>
                <Download size={17} />
                <span>Download My Resume</span>
              </button>

              <a href="#contact" className="btn btn-outline">
                <Mail size={17} />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-meta-row">
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <LinkedInIcon size={16} color="var(--accent-cyan)" />
                <span>LinkedIn</span>
              </a>

              {personal.socials.github ? (
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <GitHubIcon size={16} color="var(--accent-cyan)" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span
                  className="social-pill social-pill-placeholder"
                  title="Add your GitHub URL in src/data/portfolioData.js"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub (Link Placeholder)</span>
                </span>
              )}

              <span className="mono-tag">
                <MapPin size={13} color="var(--accent-cyan)" />
                {personal.location}
              </span>
            </div>
          </div>

          <div className="hero-photo-wrap hero-entrance-delay">
            <ProfilePhoto
              src={personal.profilePhoto}
              alt={`${personal.name} – ${personal.shortDegree}`}
              initials={personal.initials}
              className="hero-photo-box"
            />
            <div className="hero-photo-caption">
              <span className="mono-tag mono-tag-accent">CGPA: {personal.cgpa}</span>
              <span className="mono-tag">{personal.collegeDuration}</span>
              <span className="mono-tag">{personal.backlogs}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
