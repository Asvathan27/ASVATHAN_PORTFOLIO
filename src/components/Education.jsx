import { Calendar, CheckCircle2, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Academic Background</div>
            <h2 className="section-title">EDUCATION</h2>
            <p className="section-subtitle">
              Academic progression from foundational schooling through my ongoing B.Tech in
              Computer Science and Business Systems.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {portfolioData.education.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <article className="timeline-item">
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-marker-dot" />
                </div>

                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-title">{item.degree}</h3>
                      <p className="timeline-org">
                        <GraduationCap size={16} />
                        <span>{item.institution}</span>
                      </p>
                    </div>

                    <div className="timeline-meta-pills">
                      <span className="mono-tag mono-tag-accent">
                        <Calendar size={13} />
                        {item.duration}
                      </span>
                      <span className="mono-tag">{item.status}</span>
                    </div>
                  </div>

                  <div className="timeline-metrics">
                    <div className="metric-chip">
                      <span>{item.metricLabel}:</span>
                      <strong>{item.metricValue}</strong>
                    </div>
                    <div className="metric-chip">
                      <CheckCircle2 size={15} color="var(--emerald)" />
                      <span>{item.remark}</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
