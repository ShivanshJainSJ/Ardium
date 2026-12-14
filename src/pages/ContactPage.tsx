import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';

const PROJECT_TYPES = [
  'Web / Mobile App',
  'AI & WhatsApp Automation',
  'MVP Sprint',
  'Product Early Access / Co-Build',
];

const BUDGETS = [
  'Under ₹50k / < $1k',
  '₹50k – ₹2L / $1k – $3k',
  '₹2L – ₹5L+ / $3k – $8k+',
  'Equity / Venture Partnership',
];

export default function ContactPage() {
  const location = useLocation();
  const state = location.state as { presetCategory?: string } | null;
  const presetCategory = state?.presetCategory;

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    projectType:
      presetCategory && PROJECT_TYPES.includes(presetCategory)
        ? presetCategory
        : PROJECT_TYPES[0],
    budget: BUDGETS[1],
    brief: '',
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (presetCategory && PROJECT_TYPES.includes(presetCategory)) {
      setFormData((prev) => ({ ...prev, projectType: presetCategory }));
    }
  }, [presetCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@ardium.tech');
    } catch {
      // ignore clipboard errors
    }
    setToast('Copied hello@ardium.tech');
    window.setTimeout(() => setToast(''), 2500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!formData.name.trim() || !formData.contact.trim() || !formData.brief.trim()) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    setSubmitting(true);
    const ACCESS_KEY =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'ca43a16f-0533-459d-aba3-32a6c15b4278';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New Ardium Project Inquiry: ${formData.projectType} (${formData.name})`,
          from_name: formData.name,
          name: formData.name,
          contact: formData.contact,
          ...(formData.contact.includes('@') ? { email: formData.contact } : {}),
          project_type: formData.projectType,
          budget: formData.budget,
          message: formData.brief,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: 'success',
          message: `Thanks, ${formData.name}. We received your note and will reply within 24 hours.`,
        });
        setFormData({
          name: '',
          contact: '',
          projectType: PROJECT_TYPES[0],
          budget: BUDGETS[1],
          brief: '',
        });
      } else {
        setStatus({
          type: 'error',
          message: result.message || 'Unable to submit right now. Please email hello@ardium.tech directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending. Please chat on WhatsApp or email hello@ardium.tech.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">CONTACT</span>
          <h1 className="page-title">Let&apos;s talk about what you&apos;re building.</h1>
          <p className="page-subtitle">
            Fill out the quick form or message us directly on WhatsApp. No pushy sales calls—just an honest look at how we can help.
          </p>
        </div>
      </section>

      <section className="section-editorial">
        <div className="container">
          <div className="contact-layout">
            {/* Left Column: Direct Contact */}
            <aside className="contact-sidebar">
              <div>
                <span className="mono-label">DIRECT EMAIL</span>
                <div className="copy-row">
                  <a href="mailto:hello@ardium.tech" style={{ fontSize: '16px', fontWeight: 500 }}>
                    hello@ardium.tech
                  </a>
                  <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                    Copy
                  </button>
                </div>
              </div>

              <div className="contact-block">
                <span className="mono-label" style={{ marginBottom: '12px' }}>INSTANT MESSAGING</span>
                <a
                  href="https://wa.me/917900921775?text=Hi%20Ardium%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-full whatsapp-btn"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>

              <div className="contact-block">
                <span className="mono-label">RESPONSE TIME</span>
                <p style={{ fontSize: '15px', fontWeight: 500, marginTop: '6px' }}>
                  Within 24 hours
                </p>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  You&apos;ll hear back directly from Shivansh or Aagam.
                </p>
              </div>

              <div className="contact-block">
                <span className="mono-label" style={{ marginBottom: '12px' }}>FOLLOW ARDIUM</span>
                <SocialLinks />
              </div>
            </aside>

            {/* Right Column: Web3Forms Project Intake */}
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact" className="form-label">Email or WhatsApp Number *</label>
                    <input
                      id="contact"
                      name="contact"
                      type="text"
                      className="form-input"
                      placeholder="you@company.com or +91..."
                      value={formData.contact}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="projectType" className="form-label">Project Type *</label>
                    <select
                      id="projectType"
                      name="projectType"
                      className="form-select"
                      value={formData.projectType}
                      onChange={handleChange}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget" className="form-label">Estimated Budget *</label>
                    <select
                      id="budget"
                      name="budget"
                      className="form-select"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="brief" className="form-label">What are you looking to build? *</label>
                  <textarea
                    id="brief"
                    name="brief"
                    className="form-input form-textarea"
                    placeholder="Share a quick summary of your idea, workflow, or timeline..."
                    value={formData.brief}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-mono btn-full" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>

                {status.message && (
                  <p className={`form-feedback ${status.type}`} role="status" aria-live="polite">
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
