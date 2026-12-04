import { Award, Briefcase, Calendar, Eye, FileCheck2, FileClock } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useAssetAvailability } from '../utils/assetUtils';
import Reveal from './Reveal';

function InternshipCard({ item, onOpenDocument }) {
  const { available } = useAssetAvailability(item.certificatePath);

  return (
    <article className="timeline-item">
      <div className="timeline-marker" aria-hidden="true">
        <span className="timeline-marker-dot" />
      </div>

      <div className="timeline-card">
        <div className="timeline-header">
          <div>
            <h3 className="timeline-title">{item.role}</h3>
            <p className="timeline-org">
              <Briefcase size={15} />
              <span>{item.organization}</span>
              {item.program && <span className="mono-tag">{item.program}</span>}
            </p>
          </div>

          <div className="timeline-meta-pills">
            <span className="mono-tag mono-tag-accent">
              <Calendar size={13} />
              {item.duration}
            </span>
            {item.performanceRemark && (
              <span className="achievement-badge achievement-gold">
                <Award size={13} />
                {item.performanceRemark}
              </span>
            )}
          </div>
        </div>

        <p className="timeline-description">{item.description}</p>

        <div className="timeline-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {item.technologies.map((tech) => (
              <span key={tech} className="mono-tag">
                {tech}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <span
              className="mono-tag"
              style={{
                color: available ? 'var(--emerald)' : 'var(--text-muted)',
                borderColor: available ? 'rgba(16, 185, 129, 0.35)' : undefined,
              }}
            >
              {available ? <FileCheck2 size={13} /> : <FileClock size={13} />}
              {available ? 'Certificate Ready' : 'Certificate will be added soon.'}
            </span>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() =>
                onOpenDocument({
                  title: item.certificateTitle,
                  subtitle: `${item.organization} · ${item.duration}`,
                  path: item.certificatePath,
                  fileName: item.certificatePath.split('/').pop(),
                  emptyMessage: 'Certificate will be added soon.',
                })
              }
            >
              <Eye size={15} />
              <span>View Certificate</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Internships({ onOpenDocument }) {
  return (
    <section id="internships" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Industry Exposure</div>
            <h2 className="section-title">INTERNSHIP EXPERIENCE</h2>
            <p className="section-subtitle">
              Hands-on training across Full Stack Java Development, Python Programming, and
              Embedded Arduino Systems.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {portfolioData.internships.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <InternshipCard item={item} onOpenDocument={onOpenDocument} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
