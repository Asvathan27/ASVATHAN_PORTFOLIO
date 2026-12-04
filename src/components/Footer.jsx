import { useEffect, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Footer() {
  const { personal, navigation } = portfolioData;
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFab(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <h2 className="footer-brand">{personal.name.toUpperCase()}</h2>
              <p className="footer-role">{personal.shortDegree}</p>
            </div>

            <nav aria-label="Footer navigation" className="footer-links">
              {navigation.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="footer-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="footer-actions">
              <a
                href={`mailto:${personal.email}`}
                className="social-pill"
                aria-label="Email Asvathan M"
              >
                <Mail size={15} color="var(--accent-cyan)" />
                <span>Email</span>
              </a>

              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Asvathan M LinkedIn Profile"
              >
                <LinkedInIcon size={15} color="var(--accent-cyan)" />
                <span>LinkedIn</span>
              </a>

              {personal.socials.github ? (
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                  aria-label="Asvathan M GitHub Profile"
                >
                  <GitHubIcon size={15} color="var(--accent-cyan)" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span
                  className="social-pill social-pill-placeholder"
                  title="GitHub URL placeholder in src/data/portfolioData.js"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub Placeholder</span>
                </span>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">© 2026 Asvathan M. All Rights Reserved.</p>

            <button type="button" className="btn btn-secondary btn-sm" onClick={scrollToTop}>
              <ArrowUp size={15} />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top-fab ${showFab ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
