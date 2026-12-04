import { useState } from 'react';
import {
  AlertCircle,
  Award,
  Briefcase,
  Download,
  Eye,
  FileCheck2,
  FileText,
  GraduationCap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { triggerFileDownload, useAssetAvailability } from '../utils/assetUtils';
import Reveal from './Reveal';

function getAchievementClass(achievement) {
  const lower = achievement.toLowerCase();
  if (lower.includes('gold')) return 'achievement-gold';
  if (lower.includes('silver')) return 'achievement-silver';
  if (lower.includes('elite')) return 'achievement-elite';
  return 'achievement-completion';
}

function NptelCard({ cert, onOpenDocument }) {
  const { available, checking } = useAssetAvailability(cert.pdfPath);

  const handleDownload = () => {
    if (available) {
      triggerFileDownload(cert.pdfPath, cert.fileName);
    } else {
      onOpenDocument({
        title: cert.course,
        subtitle: `${cert.organization} · ${cert.courseCode}`,
        path: cert.pdfPath,
        fileName: cert.fileName,
        emptyMessage: 'Certificate will be added soon.',
      });
    }
  };

  return (
    <article className="cert-card">
      <div className={`cert-preview-box ${available ? 'ready' : ''}`}>
        <div className="cert-preview-left">
          <div className="cert-preview-icon">
            {available ? <FileCheck2 size={20} /> : <FileText size={20} />}
          </div>
          <div>
            <div className="cert-preview-status">
              {checking
                ? 'Checking certificate file...'
                : available
                  ? 'Original Certificate PDF Ready'
                  : 'Certificate will be added soon.'}
            </div>
            <div className="cert-preview-sub">public/{cert.pdfPath}</div>
          </div>
        </div>
        <span className="mono-tag">PDF</span>
      </div>

      <div className="cert-top-row">
        <span className={`achievement-badge ${getAchievementClass(cert.achievement)}`}>
          <Award size={13} />
          {cert.achievement}
        </span>
        <span className="mono-tag mono-tag-accent">Score: {cert.score}</span>
      </div>

      <h4 className="cert-title">{cert.course}</h4>
      <p className="cert-issuer">Issued by {cert.organization}</p>

      <div className="cert-meta-grid">
        <div className="cert-meta-cell">
          <span className="cert-meta-label">Course Code</span>
          <span className="cert-meta-val">{cert.courseCode}</span>
        </div>
        <div className="cert-meta-cell">
          <span className="cert-meta-label">Score Breakdown</span>
          <span className="cert-meta-val">{cert.breakdown}</span>
        </div>
        <div className="cert-meta-cell">
          <span className="cert-meta-label">Period</span>
          <span className="cert-meta-val">{cert.period}</span>
        </div>
        <div className="cert-meta-cell">
          <span className="cert-meta-label">{cert.dateLabel}</span>
          <span className="cert-meta-val">{cert.date}</span>
        </div>
        {cert.rollNo && (
          <div className="cert-meta-cell" style={{ gridColumn: '1 / -1' }}>
            <span className="cert-meta-label">Certificate Roll No</span>
            <span className="cert-meta-val">{cert.rollNo}</span>
          </div>
        )}
      </div>

      {cert.dateVerificationNote && (
        <p className="cert-verify-note">
          <AlertCircle size={14} />
          <span>{cert.dateVerificationNote}</span>
        </p>
      )}

      <div className="cert-actions">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() =>
            onOpenDocument({
              title: cert.course,
              subtitle: `${cert.organization} · ${cert.courseCode} · ${cert.achievement} (${cert.score})`,
              path: cert.pdfPath,
              fileName: cert.fileName,
              emptyMessage: 'Certificate will be added soon.',
            })
          }
        >
          <Eye size={15} />
          <span>View Certificate</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={handleDownload}
          disabled={!available}
          title={
            available
              ? `Download ${cert.fileName}`
              : 'Upload the original certificate PDF to enable download'
          }
        >
          <Download size={15} />
          <span>Download Certificate</span>
        </button>
      </div>
    </article>
  );
}

function InternshipCertCard({ cert, onOpenDocument }) {
  const { available, checking } = useAssetAvailability(cert.pdfPath);

  const handleDownload = () => {
    if (available) {
      triggerFileDownload(cert.pdfPath, cert.fileName);
    } else {
      onOpenDocument({
        title: cert.title,
        subtitle: `${cert.organization} · ${cert.duration}`,
        path: cert.pdfPath,
        fileName: cert.fileName,
        emptyMessage: 'Certificate will be added soon.',
      });
    }
  };

  return (
    <article className="cert-card">
      <div className={`cert-preview-box ${available ? 'ready' : ''}`}>
        <div className="cert-preview-left">
          <div className="cert-preview-icon">
            {available ? <FileCheck2 size={20} /> : <FileText size={20} />}
          </div>
          <div>
            <div className="cert-preview-status">
              {checking
                ? 'Checking certificate file...'
                : available
                  ? 'Original Certificate PDF Ready'
                  : 'Certificate will be added soon.'}
            </div>
            <div className="cert-preview-sub">public/{cert.pdfPath}</div>
          </div>
        </div>
        <span className="mono-tag">PDF</span>
      </div>

      <div className="cert-top-row">
        <span className="mono-tag mono-tag-accent">Internship Certificate</span>
        {cert.remark && (
          <span className="achievement-badge achievement-gold">
            <Award size={13} />
            {cert.remark}
          </span>
        )}
      </div>

      <h4 className="cert-title">{cert.title}</h4>
      <p className="cert-issuer">{cert.organization}</p>

      <div className="cert-meta-grid">
        <div className="cert-meta-cell">
          <span className="cert-meta-label">Role</span>
          <span className="cert-meta-val">{cert.role}</span>
        </div>
        <div className="cert-meta-cell">
          <span className="cert-meta-label">Duration</span>
          <span className="cert-meta-val">{cert.duration}</span>
        </div>
      </div>

      <div className="cert-actions">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() =>
            onOpenDocument({
              title: cert.title,
              subtitle: `${cert.organization} · ${cert.duration}`,
              path: cert.pdfPath,
              fileName: cert.fileName,
              emptyMessage: 'Certificate will be added soon.',
            })
          }
        >
          <Eye size={15} />
          <span>View Certificate</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={handleDownload}
          disabled={!available}
          title={
            available
              ? `Download ${cert.fileName}`
              : 'Upload the original certificate PDF to enable download'
          }
        >
          <Download size={15} />
          <span>Download Certificate</span>
        </button>
      </div>
    </article>
  );
}

export default function Certifications({ onOpenDocument }) {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Verified Credentials</div>
            <h2 className="section-title">CERTIFICATIONS GALLERY</h2>
            <p className="section-subtitle">
              NPTEL academic certifications and industry internship completion certificates.
            </p>
          </div>
        </Reveal>

        <div className="cert-tabs" role="tablist" aria-label="Certificate categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            className={`cert-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Certificates ({portfolioData.nptelCertifications.length + portfolioData.internshipCertificates.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'nptel'}
            className={`cert-tab-btn ${activeTab === 'nptel' ? 'active' : ''}`}
            onClick={() => setActiveTab('nptel')}
          >
            <GraduationCap size={16} />
            NPTEL ({portfolioData.nptelCertifications.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'internships'}
            className={`cert-tab-btn ${activeTab === 'internships' ? 'active' : ''}`}
            onClick={() => setActiveTab('internships')}
          >
            <Briefcase size={16} />
            Internships ({portfolioData.internshipCertificates.length})
          </button>
        </div>

        {(activeTab === 'all' || activeTab === 'nptel') && (
          <div className="cert-group-block">
            <div className="cert-group-heading">
              <h3 className="cert-group-title">
                <GraduationCap size={20} color="var(--accent-cyan)" />
                <span>NPTEL Certifications</span>
              </h3>
              <span className="mono-tag">4 Courses</span>
            </div>

            <div className="cert-grid">
              {portfolioData.nptelCertifications.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 60}>
                  <NptelCard cert={cert} onOpenDocument={onOpenDocument} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'all' || activeTab === 'internships') && (
          <div className="cert-group-block">
            <div className="cert-group-heading">
              <h3 className="cert-group-title">
                <Briefcase size={20} color="var(--accent-cyan)" />
                <span>Internship Certificates</span>
              </h3>
              <span className="mono-tag">3 Internships</span>
            </div>

            <div className="cert-grid">
              {portfolioData.internshipCertificates.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 60}>
                  <InternshipCertCard cert={cert} onOpenDocument={onOpenDocument} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
