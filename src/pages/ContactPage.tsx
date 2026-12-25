import React, { useState, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';

const SERVICE_CATEGORIES = [
  'Website Development',
  'Mobile App Development',
  'Custom Software',
  'AI Solutions',
  'Business Automation',
  'Graphic & Creative Design',
  'Video Production',
  'Audio & Voice',
  'Multiple Services',
  'Not Sure Yet / Other',
];

function normalizeCategory(raw?: string): string | undefined {
  if (!raw) return undefined;
  if (raw === 'Graphic Design') return 'Graphic & Creative Design';
  return SERVICE_CATEGORIES.includes(raw) ? raw : undefined;
}

const BUDGET_RANGES = [
  '₹5,000–₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  '₹3,000–₹8,000',
  '₹8,000–₹15,000',
  '₹15,000–₹30,000',
  '₹30,000–₹60,000',
  'Above ₹60,000',
  '₹1,00,000–₹2,50,000',
  'Above ₹2,50,000',
  'Not sure yet',
];

interface ContactLocationState {
  presetCategory?: string;
  presetDescription?: string;
  presetBudget?: string;
  presetTimeline?: string;
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit,
  timeoutMs = 12000
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

export default function ContactPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const state = location.state as ContactLocationState | null;
  const queryService = searchParams.get('service');
  const rawPreset = state?.presetCategory || queryService || undefined;
  const presetCategory = normalizeCategory(rawPreset);

  const hasPresetOptional = Boolean(state?.presetBudget || state?.presetTimeline);
  const [showOptional, setShowOptional] = useState(hasPresetOptional);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    serviceCategory:
      presetCategory && SERVICE_CATEGORIES.includes(presetCategory)
        ? presetCategory
        : SERVICE_CATEGORIES[0],
    description: state?.presetDescription || '',
    phone: '',
    organization: '',
    budget:
      state?.presetBudget && BUDGET_RANGES.includes(state.presetBudget)
        ? state.presetBudget
        : 'Not sure yet',
    timeline: state?.presetTimeline || '',
    referenceUrl: '',
    botcheck: '',
  });

  const [status, setStatus] = useState<{
    type: '' | 'success' | 'error';
    message: string;
    timestamp?: string;
  }>({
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

    setSubmitting(true);

    try {
      // 1. Server-side validation, spam honeypot check, categorization & timestamping
      const validationRes = await fetchWithTimeout('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const validation = (await validationRes.json()) as {
        ok?: boolean;
        message?: string;
        submittedAt?: string;
        sanitized?: {
          fullName: string;
          email: string;
          serviceCategory: string;
          description: string;
          phone: string;
          organization: string;
          budget: string;
          timeline: string;
          referenceUrl: string;
        };
      };

      if (!validationRes.ok || !validation.ok || !validation.sanitized) {
        setStatus({
          type: 'error',
          message: validation.message || 'Please check your form details and try again.',
        });
        return;
      }

      // 2. Deliver via Web3Forms using environment-configured key (no hardcoded key in source)
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        setStatus({
          type: 'error',
          message:
            'Form delivery is not configured yet. Please email hello@ardium.tech or chat on WhatsApp.',
        });
        return;
      }

      const s = validation.sanitized;
      const web3Res = await fetchWithTimeout('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Ardium] ${s.serviceCategory} — ${s.fullName}`,
          from_name: s.fullName,
          replyto: s.email,
          name: s.fullName,
          email: s.email,
          service_category: s.serviceCategory,
          phone_whatsapp: s.phone,
          organization: s.organization,
          budget_range: s.budget,
          expected_timeline: s.timeline,
          reference_url: s.referenceUrl,
          submitted_at: validation.submittedAt,
          message: s.description,
        }),
      });

      const web3Result = (await web3Res.json()) as { success?: boolean; message?: string };

      if (web3Res.ok && web3Result.success) {
        setStatus({
          type: 'success',
          message: `Thank you, ${s.fullName}. Your ${s.serviceCategory} inquiry has been received.`,
          timestamp: validation.submittedAt,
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
          botcheck: '',
        });
      } else {
        setStatus({
          type: 'error',
          message:
            web3Result.message ||
            'Unable to send right now. Please message us on WhatsApp or email hello@ardium.tech.',
        });
      }
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setStatus({
        type: 'error',
        message: isTimeout
          ? 'The request timed out. Please try again or message us directly on WhatsApp.'
          : 'Network error while sending. Please message us on WhatsApp or email hello@ardium.tech.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-header-light">
        <div className="container">
          <span className="eyebrow-mono accent">START A PROJECT</span>
          <h1 className="page-title-xl">
            Let&apos;s talk about what you&apos;re <span className="serif-italic">building</span>.
          </h1>
          <p className="editorial-lead">
            Fill out the quick form or message us directly on WhatsApp. No pushy sales calls—just an honest look at how we can help.
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="contact-layout">
            {/* Left Column: Lead-Generation Form */}
            <div className="editorial-form-card">
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot spam protection */}
                <input
                  type="text"
                  name="botcheck"
                  value={formData.botcheck}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
                />

                <div className="form-grid-2">
                  <div className="form-field">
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

                  <div className="form-field">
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

                <div className="form-field">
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

                <div className="form-field">
                  <label htmlFor="description" className="form-label">Project description *</label>
                  <textarea
                    id="description"
                    name="description"
                    className="form-textarea"
                    placeholder="Describe what you're looking to build, any key features or goals, and links to examples you like..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    aria-expanded={Boolean(showOptional)}
                    aria-controls="optional-details-panel"
                    onClick={() => setShowOptional((prev) => !prev)}
                  >
                    {showOptional
                      ? '− Hide optional details'
                      : '+ Add optional details (phone/WhatsApp, budget, timeline)'}
                  </button>
                </div>

                {showOptional && (
                  <div id="optional-details-panel" style={{ paddingTop: '14px', borderTop: '1px solid var(--border-light)', marginBottom: '12px' }}>
                    <div className="form-grid-2">
                      <div className="form-field">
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

                      <div className="form-field">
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

                    <div className="form-grid-2">
                      <div className="form-field">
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

                      <div className="form-field">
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
                    </div>

                    <div className="form-field">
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

                    <p style={{ fontSize: '12.5px', color: 'var(--ink-muted)', lineHeight: 1.5, marginBottom: '12px' }}>
                      Budget options are inquiry ranges to help understand your goals—final quotes are confirmed after reviewing project scope and feasibility.
                    </p>
                  </div>
                )}

                {status.message && (
                  <div className={`form-alert ${status.type}`} role="status" aria-live="polite">
                    <p>{status.message}</p>
                    {status.timestamp && (
                      <p style={{ fontSize: '11.5px', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                        Reference timestamp: {new Date(status.timestamp).toLocaleString()}
                      </p>
                    )}
                  </div>
                )}

                <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                  {submitting ? 'Sending inquiry...' : 'Send Inquiry →'}
                </button>
              </form>
            </div>

            {/* Right Column: Direct Contact Sidebar */}
            <aside className="contact-sidebar-card">
              <div>
                <span className="eyebrow-mono">DIRECT EMAIL</span>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: '8px' }}>
                  <a href="mailto:hello@ardium.tech" style={{ fontSize: '16px', fontWeight: 600 }}>
                    hello@ardium.tech
                  </a>
                  <button type="button" className="btn btn-sm btn-outline" onClick={handleCopyEmail}>
                    Copy
                  </button>
                </div>
              </div>

              <div style={{ paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
                <span className="eyebrow-mono" style={{ marginBottom: '10px' }}>WHATSAPP</span>
                <a
                  href={`https://wa.me/918920347603?text=${encodeURIComponent(
                    `Hi Ardium, I'd like to discuss a ${formData.serviceCategory} project.${
                      formData.description.trim() ? `\n\n${formData.description.trim()}` : ''
                    }`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-full"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>

              <div style={{ paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
                <span className="eyebrow-mono">REGISTRATION &amp; LOCATION</span>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                  MSME (Udyam) Registered: <strong style={{ color: 'var(--ink-dark)' }}>UDYAM-HR-05-0222018</strong>
                  <br />
                  Gurugram, Haryana, India
                </p>
              </div>

              <div style={{ paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
                <span className="eyebrow-mono">GOOD TO KNOW</span>
                <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginTop: '8px', lineHeight: 1.6 }}>
                  Not sure about the technical details or budget? That&apos;s completely fine. Just explain what you want to achieve—we&apos;ll help you figure out the simplest practical scope.
                </p>
              </div>

              <div style={{ paddingTop: '18px', borderTop: '1px solid var(--border-light)' }}>
                <span className="eyebrow-mono" style={{ marginBottom: '10px' }}>CONNECT</span>
                <SocialLinks className="footer-socials" />
              </div>
            </aside>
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
