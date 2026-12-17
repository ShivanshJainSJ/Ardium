import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';

const SERVICE_CATEGORIES = [
  'Website Development',
  'Mobile App Development',
  'Custom Software',
  'AI Solutions',
  'Business Automation',
  'Graphic Design',
  'Video Production',
  'Audio & Voice',
  'Multiple Services',
  'Not Sure Yet / Other',
];

const BUDGET_RANGES = [
  'Under ₹2,000',
  '₹2,000–₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  'Not sure yet',
];

export default function ContactPage() {
  const location = useLocation();
  const state = location.state as { presetCategory?: string } | null;
  const presetCategory = state?.presetCategory;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    serviceCategory:
      presetCategory && SERVICE_CATEGORIES.includes(presetCategory)
        ? presetCategory
        : SERVICE_CATEGORIES[0],
    description: '',
    phone: '',
    organization: '',
    budget: 'Not sure yet',
    timeline: '',
    referenceUrl: '',
  });

  const [status, setStatus] = useState<{ type: '' | 'success' | 'error'; message: string }>({
    type: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (presetCategory && SERVICE_CATEGORIES.includes(presetCategory)) {
      setFormData((prev) => ({ ...prev, serviceCategory: presetCategory }));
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

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.description.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill in your full name, email address, and short project description.',
      });
      return;
    }

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'ca43a16f-0533-459d-aba3-32a6c15b4278';

    setSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Ardium Inquiry: ${formData.serviceCategory} (${formData.fullName})`,
          from_name: formData.fullName,
          name: formData.fullName,
          email: formData.email,
          service_category: formData.serviceCategory,
          phone_whatsapp: formData.phone || 'Not provided',
          organization: formData.organization || 'Not provided',
          budget_range: formData.budget,
          expected_timeline: formData.timeline || 'Not specified',
          reference_url: formData.referenceUrl || 'None',
          message: formData.description,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: 'success',
          message: `Thank you, ${formData.fullName}. Your inquiry has been sent—we will review your requirements and get back to you soon.`,
        });
        setFormData({
          fullName: '',
          email: '',
          serviceCategory: SERVICE_CATEGORIES[0],
          description: '',
          phone: '',
          organization: '',
          budget: 'Not sure yet',
          timeline: '',
          referenceUrl: '',
        });
      } else {
        setStatus({
          type: 'error',
          message:
            result.message ||
            'Unable to send right now. Please message us on WhatsApp or email hello@ardium.tech.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending. Please message us on WhatsApp or email hello@ardium.tech.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">START A PROJECT</span>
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
                <span className="mono-label" style={{ marginBottom: '12px' }}>WHATSAPP</span>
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
                <span className="mono-label">GOOD TO KNOW</span>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                  Not sure about the technical details or budget? That&apos;s completely fine. Just explain what you want to achieve.
                </p>
              </div>

              <div className="contact-block">
                <span className="mono-label" style={{ marginBottom: '12px' }}>CONNECT</span>
                <SocialLinks />
              </div>
            </aside>

            {/* Right Column: Lead-Generation Form */}
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName" className="form-label">Full name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className="form-input"
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="serviceCategory" className="form-label">Service category *</label>
                    <select
                      id="serviceCategory"
                      name="serviceCategory"
                      className="form-select"
                      value={formData.serviceCategory}
                      onChange={handleChange}
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget" className="form-label">Budget range (optional)</label>
                    <select
                      id="budget"
                      name="budget"
                      className="form-select"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone / WhatsApp (optional)</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="organization" className="form-label">Business / Organization (optional)</label>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      className="form-input"
                      placeholder="Company, startup, or personal"
                      value={formData.organization}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="timeline" className="form-label">Expected timeline (optional)</label>
                    <input
                      id="timeline"
                      name="timeline"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Within 2–4 weeks"
                      value={formData.timeline}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="referenceUrl" className="form-label">Reference website / link (optional)</label>
                    <input
                      id="referenceUrl"
                      name="referenceUrl"
                      type="url"
                      className="form-input"
                      placeholder="https://..."
                      value={formData.referenceUrl}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="description" className="form-label">Short project description *</label>
                  <textarea
                    id="description"
                    name="description"
                    className="form-input form-textarea"
                    placeholder="Not sure about the technical details or budget? That's completely fine. Just explain what you want to achieve."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Budget options are inquiry ranges to help understand your goals—final quotes are confirmed after reviewing project scope and feasibility.
                </p>

                <button type="submit" className="btn btn-mono btn-full" disabled={submitting}>
                  {submitting ? 'Sending inquiry...' : 'Send Inquiry'}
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
