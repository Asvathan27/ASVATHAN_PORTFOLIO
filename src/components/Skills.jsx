import {
  BarChart3,
  Braces,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode,
  FolderGit2,
  GitBranch,
  Globe,
  Grid3x3,
  LayoutDashboard,
  LineChart,
  Palette,
  PieChart,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';

const ICON_MAP = {
  Code2,
  Terminal,
  Coffee,
  Cpu,
  Globe,
  FileCode,
  Palette,
  Braces,
  LayoutDashboard,
  BarChart3,
  Table2,
  PieChart,
  Grid3x3,
  Database,
  LineChart,
  Wrench,
  GitBranch,
  FolderGit2,
  Code,
};

function RenderIcon({ name, size = 18, className = '' }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
}

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Technical Toolkit</div>
            <h2 className="section-title">TECHNICAL SKILLS</h2>
            <p className="section-subtitle">
              Core programming languages, web technologies, data analytics libraries, and
              development tools applied across academic and internship work.
            </p>
          </div>
        </Reveal>

        <div className="skills-grid">
          {portfolioData.skillCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 70}>
              <article className="skill-category-card">
                <div className="skill-category-header">
                  <div className="skill-category-icon">
                    <RenderIcon name={category.icon} size={22} />
                  </div>
                  <div>
                    <h3 className="skill-category-title">{category.title}</h3>
                    <p className="skill-category-subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-items-grid">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-pill-card">
                      <RenderIcon name={skill.icon} size={18} className="skill-pill-icon" />
                      <div>
                        <div className="skill-pill-name">{skill.name}</div>
                        <div className="skill-pill-note">{skill.note}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
