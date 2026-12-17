import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'Custom Software',
  'AI Solutions',
  'Business Automation',
  'Graphic Design',
  'Video Production',
  'Audio & Voice',
  'Multiple Services',
];

const ADDON_OPTIONS = [
  'Logo & Brand Kit',
  'WhatsApp Lead Alerts',
  'Promo Video / Reel',
  'AI Document / FAQ Chatbot',
  'Admin Dashboard',
];

const FEATURE_SUGGESTIONS: Record<string, string[]> = {
  'Website Development': [
    'Mobile-responsive pages',
    'Contact / booking forms',
    'Admin dashboard',
    'Online payments / store',
    'Blog or catalog',
  ],
  'Mobile App Development': [
    'Android & iOS support',
    'User login & profiles',
    'Push notifications',
    'Order / booking tracking',
    'Admin web panel',
  ],
  'Custom Software': [
    'Billing & GST invoicing',
    'Inventory management',
    'Staff roles & permissions',
    'Excel / PDF export',
    'Customer records',
  ],
  'AI Solutions': [
    'Document Q&A chatbot',
    'Website chat widget',
    'Smart catalog search',
    'Automated summaries',
    'WhatsApp AI replies',
  ],
  'Business Automation': [
    'WhatsApp auto-replies',
    'Lead capture to Google Sheets',
    'Email follow-ups',
    'Automated reports',
    'App-to-app sync',
  ],
  'Graphic Design': [
    'Logo & brand kit',
    'Social media creatives',
    'Marketing posters / banners',
    'Pitch deck',
    'Product graphics',
  ],
  'Video Production': [
    'Promotional ad',
    'Social media reels',
    'Explainer video',
    'Captions & motion graphics',
    'AI-assisted visuals',
  ],
  'Audio & Voice': [
    'Promo voiceover',
    'Audio cleanup & editing',
    'Multilingual voice',
    'Text-to-speech setup',
    'App voice integration',
  ],
  'Multiple Services': [
    'Website + Branding',
    'App + Admin Panel',
    'Website + WhatsApp Automation',
    'Promo Video + Voiceover',
    'Full launch bundle',
  ],
};

const COMPLEXITY_LEVELS = [
  { id: 'Starter', label: 'Starter / Focused', desc: 'Single page, simple automation, or a focused creative asset.', weight: 1 },
  { id: 'Standard', label: 'Standard / Multi-Feature', desc: 'Multi-page site, connected workflow, or small team tool.', weight: 2 },
  { id: 'Comprehensive', label: 'Comprehensive / Custom', desc: 'Full web/mobile app, custom software, or multi-service build.', weight: 3 },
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

const TIMELINES = [
  'Flexible',
  'Within 2 weeks',
  '2–4 weeks',
  '1–2 months',
  'Urgent (discuss feasibility)',
];

function getEffortAnalysis(complexityId: string, featureCount: number, addonCount: number, service: string) {
  const base = COMPLEXITY_LEVELS.find((c) => c.id === complexityId)?.weight || 2;
  const score = base + (featureCount >= 3 ? 1 : 0) + (addonCount >= 1 ? 1 : 0) + (service === 'Multiple Services' ? 1 : 0);

  let level = 'Moderate Scope';
  let segments = 2;
  if (score <= 1) {
    level = 'Focused Scope';
    segments = 1;
  } else if (score === 2) {
    level = 'Moderate Scope';
    segments = 2;
  } else if (score <= 4) {
    level = 'Substantial Scope';
    segments = 3;
  } else {
    level = 'Comprehensive Scope';
    segments = 4;
  }

  const isCreative = ['Graphic Design', 'Video Production', 'Audio & Voice'].includes(service);
  const format = isCreative && addonCount === 0
    ? 'Creative Production Sprint'
    : segments <= 2
      ? 'Focused Delivery Sprint'
      : 'Multi-Stage Phased Build';

  const milestones = isCreative && addonCount === 0
    ? [
        'Brief & visual/script direction',
        'First draft & style preview',
        'Agreed revisions & final high-res export',
      ]
    : [
        'Scope alignment & screen/workflow outline',
        'Core build & feature integration',
        'Testing, feedback & agreed refinements',
        'Deployment & full handover',
      ];

  return { level, segments, format, milestones };
}

export default function EstimatorPage() {
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [goal, setGoal] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [addons, setAddons] = useState<string[]>([]);
  const [complexity, setComplexity] = useState('Standard');
  const [budget, setBudget] = useState('Not sure yet');
  const [timeline, setTimeline] = useState('2–4 weeks');
  const [toast, setToast] = useState('');

  const availableFeatures = FEATURE_SUGGESTIONS[service] || FEATURE_SUGGESTIONS['Website Development'];
  const effort = getEffortAnalysis(complexity, features.length, addons.length, service);

  const handleServiceChange = (nextService: string) => {
    setService(nextService);
    setFeatures([]);
  };

  const toggleFeature = (feat: string) => {
    setFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const toggleAddon = (addon: string) => {
    setAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const compiledDescription = [
    `[Project Estimator Summary]`,
    `Primary Service: ${service}`,
    `Scope Level: ${effort.level} (${complexity})`,
    `Recommended Format: ${effort.format}`,
    goal.trim() ? `Main Goal: ${goal.trim()}` : null,
    features.length > 0 ? `Desired Features: ${features.join(', ')}` : null,
    addons.length > 0 ? `Add-on Services: ${addons.join(', ')}` : null,
    `Approximate Budget: ${budget}`,
    `Preferred Timeline: ${timeline}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(compiledDescription);
    } catch {
      // ignore clipboard errors
    }
    setToast('Copied scope summary to clipboard');
    window.setTimeout(() => setToast(''), 2500);
  };

  const whatsappUrl = `https://wa.me/917900921775?text=${encodeURIComponent(
    `Hi Ardium, I used your Project Estimator:\n\n${compiledDescription}`
  )}`;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="mono-badge section-eyebrow">INTERACTIVE PROJECT ESTIMATOR</span>
          <h1 className="page-title">Plan your scope in two minutes.</h1>
          <p className="page-subtitle">
            Select what you want to build, add optional features, and see a structured milestone plan you can send straight to us for a quote.
          </p>
        </div>
      </section>

      <section className="section-editorial">
        <div className="container">
          <div className="estimator-layout">
            {/* Left: Interactive Controls */}
            <div className="estimator-controls">
              {/* 1. Primary Service */}
              <div className="estimator-block">
                <span className="mono-label" style={{ color: '#6E72FF', marginBottom: '12px' }}>
                  01 // PRIMARY SERVICE
                </span>
                <div className="chip-grid">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip${service === opt ? ' active' : ''}`}
                      onClick={() => handleServiceChange(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Main Requirement */}
              <div className="estimator-block">
                <label htmlFor="est-goal" className="mono-label" style={{ color: '#6E72FF', marginBottom: '10px' }}>
                  02 // WHAT ARE YOU TRYING TO ACHIEVE?
                </label>
                <input
                  id="est-goal"
                  type="text"
                  className="form-input"
                  placeholder="e.g. A website where customers can book appointments and pay online"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                />
              </div>

              {/* 3. Desired Features */}
              <div className="estimator-block">
                <span className="mono-label" style={{ color: '#6E72FF', marginBottom: '12px' }}>
                  03 // DESIRED FEATURES (OPTIONAL)
                </span>
                <div className="chip-grid">
                  {availableFeatures.map((feat) => {
                    const active = features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        className={`choice-chip${active ? ' active' : ''}`}
                        onClick={() => toggleFeature(feat)}
                      >
                        {active ? '✓ ' : '+ '}
                        {feat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Add-On Services */}
              <div className="estimator-block">
                <span className="mono-label" style={{ color: '#6E72FF', marginBottom: '12px' }}>
                  04 // OPTIONAL ADD-ONS (BUNDLE SERVICES)
                </span>
                <div className="chip-grid">
                  {ADDON_OPTIONS.map((addon) => {
                    const active = addons.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        className={`choice-chip${active ? ' active' : ''}`}
                        onClick={() => toggleAddon(addon)}
                      >
                        {active ? '✓ ' : '+ '}
                        {addon}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Complexity */}
              <div className="estimator-block">
                <span className="mono-label" style={{ color: '#6E72FF', marginBottom: '12px' }}>
                  05 // PROJECT COMPLEXITY
                </span>
                <div className="complexity-grid">
                  {COMPLEXITY_LEVELS.map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      className={`complexity-card${complexity === lvl.id ? ' active' : ''}`}
                      onClick={() => setComplexity(lvl.id)}
                    >
                      <strong>{lvl.label}</strong>
                      <span>{lvl.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. Budget & Timeline */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="est-budget" className="form-label">Approximate budget</label>
                  <select
                    id="est-budget"
                    className="form-select"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="est-timeline" className="form-label">Preferred timeline</label>
                  <select
                    id="est-timeline"
                    className="form-select"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    {TIMELINES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Right: Live Scope & Milestone Summary */}
            <aside className="estimator-summary-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span className="mono-badge" style={{ color: '#6E72FF' }}>
                  PRELIMINARY SCOPE
                </span>
                <button type="button" className="copy-btn" onClick={handleCopySummary}>
                  Copy
                </button>
              </div>

              <h2 className="hairline-title" style={{ marginTop: '10px', marginBottom: '12px' }}>
                {service}
              </h2>

              {/* Effort Meter */}
              <div className="effort-meter-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="mono-label">EFFORT LEVEL</span>
                  <span className="mono-badge" style={{ color: '#FAFAFA' }}>{effort.level}</span>
                </div>
                <div className="effort-bars" aria-hidden="true">
                  {[1, 2, 3, 4].map((seg) => (
                    <span
                      key={seg}
                      className={`effort-seg${seg <= effort.segments ? ' filled' : ''}`}
                    />
                  ))}
                </div>
              </div>

              <dl className="summary-dl">
                <div>
                  <dt className="mono-label">SUGGESTED FORMAT</dt>
                  <dd>{effort.format}</dd>
                </div>
                <div>
                  <dt className="mono-label">BUDGET RANGE</dt>
                  <dd>{budget}</dd>
                </div>
                <div>
                  <dt className="mono-label">TIMELINE</dt>
                  <dd>{timeline}</dd>
                </div>
                <div>
                  <dt className="mono-label">SUGGESTED MILESTONES</dt>
                  <dd>
                    <ol className="milestone-mini-list">
                      {effort.milestones.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ol>
                  </dd>
                </div>
              </dl>

              <p className="estimator-disclaimer">
                Note: This summary is preliminary—not a fixed quote or guaranteed delivery date. Final pricing and timeline depend on a feasibility review of your exact requirements.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Link
                  to="/contact"
                  state={{
                    presetCategory: addons.length > 0 ? 'Multiple Services' : service,
                    presetDescription: compiledDescription,
                    presetBudget: budget,
                    presetTimeline: timeline,
                  }}
                  className="btn btn-mono btn-full"
                >
                  Request Consultation With This Scope &rarr;
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-full whatsapp-btn"
                >
                  Send Scope on WhatsApp
                </a>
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
