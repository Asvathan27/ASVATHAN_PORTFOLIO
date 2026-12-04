import { useState } from 'react';
import {
  BarChart2,
  Car,
  Check,
  Cpu,
  ExternalLink,
  Info,
  Radio,
  ScanFace,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { resolveAssetUrl } from '../utils/assetUtils';
import Reveal from './Reveal';
import { GitHubIcon } from './SocialIcons';

const PROJECT_ICONS = {
  'smart-parking': Car,
  'automated-attendance': ScanFace,
  'line-tracking-robot': Cpu,
  'covid-19-analysis': BarChart2,
  'traffic-signal-iot': Radio,
};

function ProjectPreview({ project }) {
  const [imgError, setImgError] = useState(false);
  const Icon = PROJECT_ICONS[project.id] || Car;
  const imgUrl = resolveAssetUrl(project.image);

  if (!imgError && imgUrl) {
    return (
      <img
        src={imgUrl}
        alt={`${project.title} preview`}
        className="project-media-img"
        loading="lazy"
        onError={() => setImgError(true)}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth === 0) {
            setImgError(true);
          }
        }}
      />
    );
  }

  return (
    <div className="project-blueprint" aria-label={`${project.title} visual placeholder`}>
      <div className="project-blueprint-top">
        <div className="project-blueprint-icon">
          <Icon size={22} />
        </div>
        <span className="project-blueprint-hint">Screenshot Placeholder</span>
      </div>
      <div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.73rem',
            color: 'var(--accent-cyan)',
            marginBottom: 4,
          }}
        >
          {project.category}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            wordBreak: 'break-all',
          }}
        >
          Add image at: public/{project.image}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [placeholderNotice, setPlaceholderNotice] = useState(null);

  const handleLinkClick = (project, kind) => {
    const url = kind === 'github' ? project.githubUrl : project.liveDemoUrl;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setPlaceholderNotice({
      projectTitle: project.title,
      linkType: kind === 'github' ? 'GitHub Repository' : 'Live Demo',
      fieldKey: kind === 'github' ? 'githubUrl' : 'liveDemoUrl',
    });
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Selected Work</div>
            <h2 className="section-title">MY PROJECTS</h2>
            <p className="section-subtitle">
              Practical academic and engineering implementations spanning full-stack Java web
              applications, embedded robotics, and Power BI data analytics.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {portfolioData.projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 80}>
              <article className="project-card">
                <div className="project-media">
                  <ProjectPreview project={project} />
                </div>

                <div className="project-body">
                  <div className="project-category">{project.category}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <ul className="project-features" aria-label={`${project.title} key features`}>
                    {project.features.map((feature) => (
                      <li key={feature} className="project-feature-item">
                        <Check size={14} className="project-feature-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="mono-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleLinkClick(project, 'github')}
                    >
                      <GitHubIcon size={15} />
                      <span>GitHub Repo</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => handleLinkClick(project, 'demo')}
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {placeholderNotice && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-link-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPlaceholderNotice(null);
            }}
          >
            <div className="modal-dialog" style={{ maxWidth: 480 }}>
              <div className="modal-header">
                <h3 id="project-link-modal-title" className="modal-title">
                  {placeholderNotice.linkType} Placeholder
                </h3>
                <button
                  type="button"
                  className="modal-close"
                  aria-label="Close notice"
                  onClick={() => setPlaceholderNotice(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="modal-body">
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Info size={20} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <p style={{ margin: '0 0 10px', color: 'var(--text-primary)', fontWeight: 600 }}>
                      {placeholderNotice.projectTitle}
                    </p>
                    <p style={{ margin: '0 0 12px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      This {placeholderNotice.linkType.toLowerCase()} button uses an editable
                      placeholder so no fake URL is published. Add your actual link in{' '}
                      <code>src/data/portfolioData.js</code> under{' '}
                      <code>{placeholderNotice.fieldKey}</code>.
                    </p>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setPlaceholderNotice(null)}
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
