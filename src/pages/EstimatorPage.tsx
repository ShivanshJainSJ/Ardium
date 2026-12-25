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

function getBudgetRangesForService(service: string): string[] {
  if (['Graphic Design', 'Video Production', 'Audio & Voice'].includes(service)) {
    return [
      '₹3,000–₹8,000',
      '₹8,000–₹15,000',
      '₹15,000–₹30,000',
      '₹30,000–₹60,000',
      'Above ₹60,000',
      'Not sure yet',
    ];
  }
  if (['Mobile App Development', 'Custom Software'].includes(service)) {
    return [
      '₹25,000–₹50,000',
      '₹50,000–₹1,00,000',
      '₹1,00,000–₹2,50,000',
      'Above ₹2,50,000',
      'Not sure yet',
    ];
  }
  return [
    '₹10,000–₹25,000',
    '₹25,000–₹50,000',
    '₹50,000–₹1,00,000',
    'Above ₹1,00,000',
    'Not sure yet',
  ];
}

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
  const budgetRanges = getBudgetRangesForService(service);
  const effort = getEffortAnalysis(complexity, features.length, addons.length, service);

  const handleServiceChange = (nextService: string) => {
    setService(nextService);
    setFeatures([]);
    const nextBudgets = getBudgetRangesForService(nextService);
    if (!nextBudgets.includes(budget)) {
      setBudget('Not sure yet');
    }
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

  const whatsappUrl = `https://wa.me/919616817576?text=${encodeURIComponent(
    `Hi Ardium, I used your Project Estimator:\n\n${compiledDescription}`
  )}`;

  return (
    <>
      <section className="page-header-light">
        <div className="container">
          <span className="eyebrow-mono accent">INTERACTIVE PROJECT ESTIMATOR</span>
          <h1 className="page-title-xl">
            Plan your <span className="serif-italic">scope</span> in two minutes.
          </h1>
          <p className="editorial-lead">
            Select what you want to build, add optional features, and see a structured milestone plan you can send straight to us for a quote.
          </p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="estimator-grid">
            {/* Left: Interactive Controls */}
            <div className="estimator-panel" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div>
                <span className="eyebrow-mono accent">01 // PRIMARY SERVICE</span>
                <div className="chip-grid">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip${service === opt ? ' selected' : ''}`}
                      onClick={() => handleServiceChange(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field" style={{ marginBottom: 0 }}>
                <label htmlFor="est-goal" className="eyebrow-mono accent" style={{ marginBottom: '6px' }}>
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

              <div>
                <span className="eyebrow-mono accent">03 // DESIRED FEATURES (OPTIONAL)</span>
                <div className="chip-grid">
                  {availableFeatures.map((feat) => {
                    const active = features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        className={`choice-chip${active ? ' selected' : ''}`}
                        onClick={() => toggleFeature(feat)}
                      >
                        {active ? '✓ ' : '+ '}
                        {feat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="eyebrow-mono accent">04 // OPTIONAL ADD-ONS (BUNDLE SERVICES)</span>
                <div className="chip-grid">
                  {ADDON_OPTIONS.map((addon) => {
                    const active = addons.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        className={`choice-chip${active ? ' selected' : ''}`}
                        onClick={() => toggleAddon(addon)}
                      >
                        {active ? '✓ ' : '+ '}
                        {addon}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="eyebrow-mono accent">05 // PROJECT COMPLEXITY</span>
                <div style={{ display: 'grid', gap: '10px', marginTop: '10px' }}>
                  {COMPLEXITY_LEVELS.map((lvl) => {
                    const active = complexity === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setComplexity(lvl.id)}
                        style={{
                          textAlign: 'left',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-sm)',
                          border: active ? '1.5px solid var(--ardium-purple)' : '1px solid var(--border-light-strong)',
                          backgroundColor: active ? 'var(--ardium-lavender-soft)' : 'var(--bg-light)',
                          cursor: 'pointer',
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: '14.5px', fontFamily: 'var(--font-display)' }}>
                          {lvl.label}
                        </strong>
                        <span style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>{lvl.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field" style={{ marginBottom: 0 }}>
                  <label htmlFor="est-budget" className="form-label">Approximate budget</label>
                  <select
                    id="est-budget"
                    className="form-select"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {budgetRanges.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field" style={{ marginBottom: 0 }}>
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
            <aside className="estimator-summary-sticky">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span className="eyebrow-mono" style={{ color: 'var(--ardium-lavender)' }}>
                  PRELIMINARY SCOPE
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  style={{
                    border: '1px solid var(--border-dark-strong)',
                    background: 'transparent',
                    color: 'var(--ink-light)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '11.5px',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                  }}
                >
                  Copy
                </button>
              </div>

              <h2 className="display-title" style={{ fontSize: '24px', marginTop: '12px', marginBottom: '18px' }}>
                {service}
              </h2>

              <div style={{ padding: '14px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-charcoal-elevated)', border: '1px solid var(--border-dark)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span className="eyebrow-mono" style={{ color: 'var(--ink-light-muted)' }}>EFFORT LEVEL</span>
                  <span className="eyebrow-mono" style={{ color: 'var(--ink-light)' }}>{effort.level}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }} aria-hidden="true">
                  {[1, 2, 3, 4].map((seg) => (
                    <span
                      key={seg}
                      style={{
                        height: '5px',
                        borderRadius: '3px',
                        backgroundColor: seg <= effort.segments ? 'var(--ardium-lavender)' : 'rgba(255,255,255,0.12)',
                      }}
                    />
                  ))}
                </div>
              </div>

              <dl style={{ display: 'grid', gap: '14px', marginBottom: '20px' }}>
                <div>
                  <dt className="eyebrow-mono" style={{ color: 'var(--ink-light-muted)' }}>SUGGESTED FORMAT</dt>
                  <dd style={{ fontSize: '14.5px', marginTop: '3px' }}>{effort.format}</dd>
                </div>
                <div>
                  <dt className="eyebrow-mono" style={{ color: 'var(--ink-light-muted)' }}>BUDGET RANGE</dt>
                  <dd style={{ fontSize: '14.5px', marginTop: '3px' }}>{budget}</dd>
                </div>
                <div>
                  <dt className="eyebrow-mono" style={{ color: 'var(--ink-light-muted)' }}>TIMELINE</dt>
                  <dd style={{ fontSize: '14.5px', marginTop: '3px' }}>{timeline}</dd>
                </div>
                <div>
                  <dt className="eyebrow-mono" style={{ color: 'var(--ink-light-muted)' }}>SUGGESTED MILESTONES</dt>
                  <dd style={{ marginTop: '6px' }}>
                    <ol style={{ display: 'grid', gap: '6px', paddingLeft: '18px', listStyle: 'decimal', fontSize: '13.5px', color: 'var(--ink-light-secondary)' }}>
                      {effort.milestones.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ol>
                  </dd>
                </div>
              </dl>

              <p style={{ fontSize: '12px', color: 'var(--ink-light-muted)', lineHeight: 1.55, marginBottom: '18px' }}>
                Note: This summary is preliminary—not a fixed quote or guaranteed delivery date. Final pricing and timeline depend on a feasibility review.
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
                  className="btn btn-accent btn-full"
                >
                  Request Consultation &rarr;
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-full"
                  style={{ borderColor: 'var(--border-dark-strong)', color: 'var(--ink-light)' }}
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
