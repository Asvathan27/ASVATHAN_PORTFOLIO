import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export default function Contact() {
  const { personal, contact } = portfolioData;
  const formspreeEndpoint = (
    import.meta.env.VITE_FORMSPREE_ENDPOINT ||
    contact.formspreeEndpoint ||
    ''
  ).trim();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isSubmitting = submitState.status === 'submitting';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter a message.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitState({ status: 'idle', message: '' });
      return;
    }

    if (!formspreeEndpoint || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+\/?$/i.test(formspreeEndpoint)) {
      setSubmitState({
        status: 'error',
        message:
          'Contact form endpoint is not configured yet. Please add your Formspree endpoint URL in src/data/portfolioData.js (contact.formspreeEndpoint).',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          _subject: `Portfolio Contact: ${formData.subject.trim()}`,
          message: formData.message.trim(),
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const apiError =
          payload?.errors?.map((err) => err.message).join(' ') ||
          payload?.error ||
          'Unable to send your message right now. Please try again shortly.';
        setSubmitState({
          status: 'error',
          message: apiError,
        });
        return;
      }

      setFormData({
        fullName: '',
        email: '',
        subject: '',
        message: '',
      });
      setErrors({});
      setSubmitState({
        status: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network error while sending your message. Please check your connection and try again.',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <div className="section-eyebrow">Get In Touch</div>
            <h2 className="section-title">{contact.heading}</h2>
            <p className="section-subtitle">{contact.description}</p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={60}>
            <div className="contact-cards">
              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-icon-box">
                    <Mail size={19} />
                  </div>
                  <div>
                    <div className="contact-label">Email</div>
                    <div className="contact-value">{personal.email}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-icon-box">
                    <Phone size={19} />
                  </div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-value">{personal.phone}</div>
                  </div>
                </div>
                <a
                  href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                  className="btn btn-outline btn-sm"
                >
                  Call
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-left">
                  <div className="contact-icon-box">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-value">{personal.location}</div>
                  </div>
                </div>
                <span className="mono-tag">IST (UTC+5:30)</span>
              </div>

              <div className="contact-social-row">
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  <LinkedInIcon size={17} color="var(--accent-cyan)" />
                  <span>LinkedIn Profile</span>
                </a>

                {personal.socials.github ? (
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    <GitHubIcon size={17} color="var(--accent-cyan)" />
                    <span>GitHub Profile</span>
                  </a>
                ) : (
                  <span
                    className="social-pill social-pill-placeholder"
                    style={{ flex: 1, justifyContent: 'center', padding: '11px 16px' }}
                    title="Set socials.github in src/data/portfolioData.js"
                  >
                    <GitHubIcon size={17} />
                    <span>GitHub (Placeholder)</span>
                  </span>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="contact-form-card">
              <form
                className="form-grid"
                action={formspreeEndpoint || undefined}
                method="POST"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="contact-fullName">Full Name</label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      className={`form-input ${errors.fullName ? 'form-control-error' : ''}`}
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      required
                    />
                    {errors.fullName && (
                      <div id="error-fullName" className="form-error" role="alert">
                        {errors.fullName}
                      </div>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`form-input ${errors.email ? 'form-control-error' : ''}`}
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      required
                    />
                    {errors.email && (
                      <div id="error-email" className="form-error" role="alert">
                        {errors.email}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className={`form-input ${errors.subject ? 'form-control-error' : ''}`}
                    placeholder="Internship opportunity / Project collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    required
                  />
                  {errors.subject && (
                    <div id="error-subject" className="form-error" role="alert">
                      {errors.subject}
                    </div>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`form-textarea ${errors.message ? 'form-control-error' : ''}`}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    required
                  />
                  {errors.message && (
                    <div id="error-message" className="form-error" role="alert">
                      {errors.message}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {submitState.status === 'success' && (
                <div className="form-status form-status-success" role="status" aria-live="polite">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div className="form-status form-status-error" role="alert">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>{submitState.message}</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
