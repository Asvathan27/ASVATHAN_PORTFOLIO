import { CheckCircle2, Download, Eye, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { triggerFileDownload, useAssetAvailability } from '../utils/assetUtils';
import Reveal from './Reveal';

export default function Resume({ onOpenDocument }) {
  const { resume, personal } = portfolioData;
  const { available, checking, url } = useAssetAvailability(resume.filePath);

  const handleDownload = () => {
    if (available) {
      triggerFileDownload(resume.filePath, resume.fileName);
    } else {
      onOpenDocument({
        title: `${personal.name} — Curriculum Vitae`,
        subtitle: 'Resume PDF',
        path: resume.filePath,
        fileName: resume.fileName,
        emptyMessage: resume.unavailableMessage,
      });
    }
  };

  return (
    <section id="resume" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Curriculum Vitae</div>
            <h2 className="section-title">{resume.heading}</h2>
            <p className="section-subtitle">{resume.description}</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="resume-panel">
            <div className="resume-info">
              <div>
                <span className="mono-tag mono-tag-accent">PDF Document Integration</span>
                <h3
                  style={{
                    margin: '14px 0 8px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {personal.name} — Resume
                </h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  {personal.degree} · {personal.college} ({personal.collegeDuration})
                </p>

                <ul className="resume-highlights">
                  <li>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span>CGPA {personal.cgpa} ({personal.backlogs})</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span>Java, Python, C, Web Technologies & Power BI</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span>{portfolioData.projects.length} Technical Projects &amp; {portfolioData.about.hackathons.length} Hackathons</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} color="var(--accent-cyan)" />
                    <span>{portfolioData.internships.length} Internships &amp; {portfolioData.nptelCertifications.length} NPTEL Certifications</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="resume-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleDownload}
                    disabled={!available}
                    title={
                      available
                        ? 'Download Resume PDF'
                        : 'Upload your PDF to public/assets/resume/Asvathan_Resume.pdf'
                    }
                  >
                    <Download size={17} />
                    <span>Download Resume</span>
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      onOpenDocument({
                        title: `${personal.name} — Resume`,
                        subtitle: 'PDF Preview',
                        path: resume.filePath,
                        fileName: resume.fileName,
                        emptyMessage: resume.unavailableMessage,
                      })
                    }
                  >
                    <Eye size={17} />
                    <span>View Resume</span>
                  </button>
                </div>

                <div
                  style={{
                    marginTop: 14,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-dim)',
                  }}
                >
                  Expected file: public/{resume.filePath}
                </div>
              </div>
            </div>

            <div className="resume-preview-container">
              {checking ? (
                <div className="resume-empty-state">
                  <p className="resume-empty-text">Checking resume availability...</p>
                </div>
              ) : available ? (
                <iframe
                  src={url}
                  title="Asvathan M Resume PDF Preview"
                  className="resume-iframe"
                />
              ) : (
                <div className="resume-empty-state">
                  <div className="resume-empty-icon">
                    <FileText size={26} />
                  </div>
                  <h4 className="resume-empty-title">{resume.unavailableMessage}</h4>
                  <p className="resume-empty-text">
                    Upload your original PDF resume at the path below to enable instant inline
                    viewing and one-click download.
                  </p>
                  <span className="mono-tag">public/{resume.filePath}</span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
