import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Monitor,
  Smartphone,
  Clapperboard,
  EyeOff,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  MessageCircle,
  Mail,
  Sparkles,
} from 'lucide-react';
import {
  DEMO_CATEGORIES,
  AUDIENCE_TAGS,
  WORK_DEMOS,
  type DemoCategoryId,
  type AudienceTag,
  type WorkDemoMeta,
} from '../data/workDemos';
import DemoRenderer from '../components/demos/DemoRenderer';
import '../styles/work-studio.css';

type ViewportMode = 'desktop' | 'mobile' | 'reel';

function DemoThumbArt({ demo }: { demo: WorkDemoMeta }) {
  return (
    <div
      className="work-card-thumb"
      style={{
        background: demo.bgColor,
        color: demo.textColor,
      }}
    >
      <div className="work-card-thumb-top">
        <span
          className="work-card-pillar-badge"
          style={{
            background: 'rgba(9, 9, 11, 0.08)',
            color: demo.textColor,
            border: `1px solid ${demo.borderColor}`,
          }}
        >
          {demo.pillarTag}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            color: demo.accentColor,
            fontWeight: 700,
          }}
        >
          {demo.categoryLabel}
        </span>
      </div>

      {/* Niche-specific vector motif */}
      <svg
        viewBox="0 0 280 78"
        style={{ width: '100%', height: '74px', display: 'block' }}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="8"
          width="176"
          height="62"
          rx="10"
          fill="none"
          stroke={demo.borderColor}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle cx="24" cy="28" r="10" fill={demo.accentColor} fillOpacity="0.85" />
        <rect x="44" y="21" width="96" height="6" rx="3" fill={demo.textColor} fillOpacity="0.7" />
        <rect x="44" y="33" width="64" height="5" rx="2.5" fill={demo.textColor} fillOpacity="0.35" />
        <rect x="16" y="48" width="144" height="12" rx="6" fill={demo.accentColor} fillOpacity="0.22" />
        <rect
          x="192"
          y="8"
          width="84"
          height="62"
          rx="10"
          fill={demo.accentColor}
          fillOpacity="0.14"
          stroke={demo.accentColor}
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <path
          d="M210 48 L226 32 L240 42 L258 24"
          fill="none"
          stroke={demo.accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<DemoCategoryId>('all');
  const [audience, setAudience] = useState<AudienceTag>('All');

  const demoParam = searchParams.get('demo');
  const reelParam = searchParams.get('reel');

  const [activeDemoId, setActiveDemoId] = useState<string | null>(demoParam);
  const [viewport, setViewport] = useState<ViewportMode>(
    reelParam === '1' ? 'reel' : 'desktop'
  );
  const [cleanCapture, setCleanCapture] = useState(false);

  // Quick-inquiry drawer state
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [bizName, setBizName] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [copiedPitch, setCopiedPitch] = useState(false);

  // Sync URL query params -> active demo
  useEffect(() => {
    const d = searchParams.get('demo');
    const r = searchParams.get('reel');
    if (d && WORK_DEMOS.some((item) => item.id === d)) {
      setActiveDemoId(d);
      const found = WORK_DEMOS.find((item) => item.id === d);
      if (r === '1') {
        setViewport('reel');
      } else if (found) {
        setViewport(found.defaultViewport);
      }
    } else if (!d) {
      setActiveDemoId(null);
    }
  }, [searchParams]);

  // Escape key handling: exit clean capture first, otherwise close stage
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (inquiryOpen) {
        setInquiryOpen(false);
        return;
      }
      if (cleanCapture) {
        setCleanCapture(false);
        return;
      }
      if (activeDemoId) {
        closeStage();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cleanCapture, activeDemoId, inquiryOpen]);

  // Lock body scroll when stage is open
  useEffect(() => {
    if (activeDemoId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDemoId]);

  const filteredDemos = useMemo(() => {
    return WORK_DEMOS.filter((d) => {
      const catMatch = category === 'all' || d.category === category;
      const audMatch = audience === 'All' || d.audience.includes(audience);
      return catMatch && audMatch;
    });
  }, [category, audience]);

  const activeDemo = useMemo(
    () => WORK_DEMOS.find((d) => d.id === activeDemoId) ?? null,
    [activeDemoId]
  );

  const openDemo = (demo: WorkDemoMeta) => {
    setActiveDemoId(demo.id);
    setViewport(demo.defaultViewport);
    setCleanCapture(false);
    setSearchParams({ demo: demo.id });
  };

  const closeStage = () => {
    setActiveDemoId(null);
    setCleanCapture(false);
    setInquiryOpen(false);
    setSearchParams({});
  };

  const stepDemo = (dir: -1 | 1) => {
    if (!activeDemo) return;
    const idx = WORK_DEMOS.findIndex((d) => d.id === activeDemo.id);
    const nextIdx = (idx + dir + WORK_DEMOS.length) % WORK_DEMOS.length;
    openDemo(WORK_DEMOS[nextIdx]);
  };

  const buildPitchText = () => {
    const templateTitle = activeDemo ? activeDemo.title : 'Ardium Custom System';
    const bizPart = bizName.trim() ? ` for ${bizName.trim()}` : '';
    const cityPart = city.trim() ? ` (${city.trim()})` : '';
    const notesPart = notes.trim() ? `\nNotes: ${notes.trim()}` : '';
    return `Hi Ardium team! I explored the "${templateTitle}" live demo on ardium.tech/work and want a similar system${bizPart}${cityPart}.${notesPart}\n\nContact: hello@ardium.tech`;
  };

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(buildPitchText());
    } catch {
      // ignore clipboard errors
    }
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2000);
  };

  const whatsappUrl = `https://wa.me/918920347603?text=${encodeURIComponent(buildPitchText())}`;
  const mailtoUrl = `mailto:hello@ardium.tech?subject=${encodeURIComponent(
    `Project Inquiry: ${activeDemo?.title ?? 'Ardium Demo'}`
  )}&body=${encodeURIComponent(buildPitchText())}`;

  return (
    <div className="work-studio-page">
      <div className="work-shell-container">
        {/* Header */}
        <header className="work-hero-header">
          <div className="work-hero-top">
            <div>
              <span className="work-eyebrow">
                <span className="work-eyebrow-dot" />
                ARDIUM LIVE DEMO STUDIO &bull; /work
              </span>
              <h1 className="work-main-title">
                Live Client Systems.{' '}
                <span className="serif-italic" style={{ color: '#5950FC' }}>
                  Built to Convert.
                </span>
              </h1>
            </div>
            <p className="work-main-sub">
              Click any system below to interact with it inside our live Desktop, Mobile, or 9:16
              Reel Studio. Every template is engineered with its own brand language, motion physics,
              and conversion flow.
            </p>
          </div>

          <div className="work-pillar-strip" aria-label="Ardium service pillars">
            <span className="work-pillar-chip">01 / Custom Websites</span>
            <span className="work-pillar-chip">02 / Flutter Mobile Apps</span>
            <span className="work-pillar-chip">03 / WhatsApp &amp; AI Bots</span>
            <span className="work-pillar-chip">04 / Audits &amp; Growth Tools</span>
            <span className="work-pillar-chip">05 / Creative &amp; Brand Kits</span>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="work-filter-bar">
          <div className="work-category-tabs" role="tablist" aria-label="Demo categories">
            {DEMO_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`work-cat-tab${active ? ' active' : ''}`}
                >
                  {active && (
                    <motion.span
                      layoutId="workCatActivePill"
                      className="work-cat-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{cat.label}</span>
                  <span className="work-cat-count">{cat.count}</span>
                </button>
              );
            })}
          </div>

          <div className="work-audience-row">
            <div className="work-audience-pills">
              <span className="work-audience-label">Audience:</span>
              {AUDIENCE_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setAudience(tag)}
                  className={`work-audience-btn${audience === tag ? ' active' : ''}`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <span className="work-results-meta">
              Showing {filteredDemos.length} of {WORK_DEMOS.length} live systems
            </span>
          </div>
        </div>

        {/* 12-Template Catalog Grid */}
        <motion.div layout className="work-demos-catalog-grid">
          {filteredDemos.map((demo) => (
            <motion.button
              layout
              key={demo.id}
              type="button"
              onClick={() => openDemo(demo)}
              className="work-demo-catalog-card"
              whileTap={{ scale: 0.99 }}
            >
              <DemoThumbArt demo={demo} />

              <div className="work-card-body">
                <h2 className="work-card-title">{demo.title}</h2>
                <p className="work-card-desc">{demo.subtitle}</p>

                <div className="work-card-highlights">
                  {demo.highlights.map((h) => (
                    <span key={h} className="work-card-chip">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="work-card-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    Launch Live Demo <ArrowUpRight size={15} />
                  </span>
                  <span className="work-card-delivery">{demo.estimatedDelivery}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Interactive Live Preview Stage */}
      <AnimatePresence>
        {activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="work-stage-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeDemo.title} live preview`}
          >
            {/* Studio Control Bar (hidden in Clean Capture mode) */}
            {!cleanCapture && (
              <div className="work-stage-topbar">
                <div className="work-stage-left">
                  <button type="button" onClick={closeStage} className="work-stage-btn">
                    <X size={15} />
                    <span>Close</span>
                  </button>

                  <div style={{ display: 'inline-flex', gap: '4px' }}>
                    <button
                      type="button"
                      onClick={() => stepDemo(-1)}
                      className="work-stage-btn"
                      aria-label="Previous demo"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepDemo(1)}
                      className="work-stage-btn"
                      aria-label="Next demo"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>

                  <div className="work-stage-title-group">
                    <span className="work-stage-title">{activeDemo.title}</span>
                    <span className="work-stage-subtitle">
                      {activeDemo.pillarTag} &bull; {activeDemo.estimatedDelivery}
                    </span>
                  </div>
                </div>

                <div className="work-stage-controls">
                  {/* Viewport Switcher */}
                  <div className="work-viewport-group" role="group" aria-label="Viewport switcher">
                    <button
                      type="button"
                      onClick={() => setViewport('desktop')}
                      className={`work-vp-btn${viewport === 'desktop' ? ' active' : ''}`}
                    >
                      <Monitor size={13} />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport('mobile')}
                      className={`work-vp-btn${viewport === 'mobile' ? ' active' : ''}`}
                    >
                      <Smartphone size={13} />
                      <span>390×844</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport('reel')}
                      className={`work-vp-btn${viewport === 'reel' ? ' active' : ''}`}
                    >
                      <Clapperboard size={13} />
                      <span>9:16 Reel</span>
                    </button>
                  </div>

                  {/* Clean Capture Toggle */}
                  <button
                    type="button"
                    onClick={() => setCleanCapture(true)}
                    className="work-stage-btn"
                    title="Hide studio chrome for clean screen recording (Esc to exit)"
                  >
                    <EyeOff size={14} />
                    <span>Clean Capture</span>
                  </button>

                  {/* Conversion CTA */}
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(true)}
                    className="work-stage-btn cta"
                  >
                    <Sparkles size={14} />
                    <span>Want This System for Your Business?</span>
                  </button>
                </div>
              </div>
            )}

            {/* Stage Canvas */}
            <div
              className={`work-stage-canvas${viewport === 'reel' ? ' reel-mode' : ''}${
                cleanCapture ? ' clean-capture' : ''
              }`}
            >
              {viewport === 'desktop' && (
                <div className="work-frame-desktop">
                  <DemoRenderer demoId={activeDemo.id} isCompact={false} />
                </div>
              )}

              {viewport === 'mobile' && (
                <div className="work-frame-mobile">
                  <DemoRenderer demoId={activeDemo.id} isCompact={true} />
                </div>
              )}

              {viewport === 'reel' && (
                <div className="work-frame-reel-wrap">
                  <div className="work-frame-reel">
                    <DemoRenderer demoId={activeDemo.id} isCompact={true} />
                  </div>
                </div>
              )}
            </div>

            {cleanCapture && (
              <button
                type="button"
                onClick={() => setCleanCapture(false)}
                className="work-clean-exit-hint"
              >
                Esc to exit Clean Capture
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Conversion Quick-Inquiry Drawer */}
      <AnimatePresence>
        {inquiryOpen && activeDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInquiryOpen(false)}
            className="work-inquiry-backdrop"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="work-inquiry-drawer"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="work-eyebrow">QUICK PROJECT INQUIRY</span>
                <button
                  type="button"
                  onClick={() => setInquiryOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#09090B' }}
                >
                  <X size={20} />
                </button>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', lineHeight: 1.15 }}>
                  Build &ldquo;{activeDemo.title}&rdquo; for your brand
                </h3>
                <p style={{ fontSize: '13.5px', color: '#52525B', marginTop: '6px' }}>
                  Typical turnaround: <strong>{activeDemo.estimatedDelivery}</strong>. Send your
                  details on WhatsApp or copy the formatted brief.
                </p>
              </div>

              <div>
                <label className="work-inquiry-label">Selected System</label>
                <input
                  className="work-inquiry-input"
                  value={activeDemo.title}
                  readOnly
                  style={{ background: '#F4F4F5', fontWeight: 600 }}
                />
              </div>

              <div>
                <label className="work-inquiry-label" htmlFor="inq-biz">
                  Business / Brand Name
                </label>
                <input
                  id="inq-biz"
                  className="work-inquiry-input"
                  placeholder="e.g. Kapoor Heritage Jewels"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                />
              </div>

              <div>
                <label className="work-inquiry-label" htmlFor="inq-city">
                  City / Market
                </label>
                <input
                  id="inq-city"
                  className="work-inquiry-input"
                  placeholder="e.g. Delhi NCR / Pan-India"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div>
                <label className="work-inquiry-label" htmlFor="inq-notes">
                  Custom Requirements (Optional)
                </label>
                <textarea
                  id="inq-notes"
                  rows={3}
                  className="work-inquiry-input"
                  placeholder="Need Hindi/English support, UPI checkout, or CRM integration..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '12px 16px',
                    borderRadius: '11px',
                    background: '#5950FC',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    fontSize: '14px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <MessageCircle size={17} />
                  <span>Send Brief on WhatsApp &rarr;</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPitch}
                  style={{
                    padding: '11px 16px',
                    borderRadius: '11px',
                    border: '1px solid #E4E4E7',
                    background: '#FFFFFF',
                    color: '#09090B',
                    fontWeight: 600,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  {copiedPitch ? <Check size={16} color="#16A34A" /> : <Copy size={16} />}
                  <span>{copiedPitch ? 'Pitch Copied!' : 'Copy Formatted Pitch'}</span>
                </button>

                <a
                  href={mailtoUrl}
                  style={{
                    padding: '10px 16px',
                    borderRadius: '11px',
                    border: '1px solid #E4E4E7',
                    background: '#FAFAFA',
                    color: '#52525B',
                    fontWeight: 500,
                    fontSize: '13px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <Mail size={15} />
                  <span>Email hello@ardium.tech</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
