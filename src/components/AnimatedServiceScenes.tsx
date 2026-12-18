import React, { useEffect, useState } from 'react';

interface SceneProps {
  isPlaying: boolean;
  playKey: number;
  reducedMotion: boolean;
}

function useTypewriter(text: string, isPlaying: boolean, playKey: number, reducedMotion: boolean, startDelay = 300, speed = 28) {
  const [typed, setTyped] = useState(reducedMotion ? text : '');

  useEffect(() => {
    if (reducedMotion) {
      setTyped(text);
      return;
    }
    if (!isPlaying) {
      setTyped('');
      return;
    }

    setTyped('');
    let idx = 0;
    let intervalId: number | undefined;

    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        idx += 1;
        setTyped(text.slice(0, idx));
        if (idx >= text.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [text, isPlaying, playKey, reducedMotion, startDelay, speed]);

  return typed;
}

function useCountUp(target: number, isPlaying: boolean, playKey: number, reducedMotion: boolean, delay = 600, duration = 700) {
  const [val, setVal] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setVal(target);
      return;
    }
    if (!isPlaying) {
      setVal(0);
      return;
    }

    setVal(0);
    let rafId: number | undefined;
    const startTimer = window.setTimeout(() => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setVal(Math.round(target * eased));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(startTimer);
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
    };
  }, [target, isPlaying, playKey, reducedMotion, delay, duration]);

  return val;
}

/* =========================================================
   A. Website Development — Build a website in motion
   ========================================================= */
export function SceneWebsites({ isPlaying, playKey, reducedMotion }: SceneProps) {
  const headline = useTypewriter('Built around your business.', isPlaying, playKey, reducedMotion, 320, 30);

  return (
    <div className="scene-web-wrap">
      <div className="scene-web-browser anim-el anim-scale-in" style={{ '--d': '0ms' } as React.CSSProperties}>
        <div className="scene-web-chrome anim-el anim-fade-in" style={{ '--d': '160ms' } as React.CSSProperties}>
          <div className="sv-win-dots"><i /><i /><i /></div>
          <span className="sv-address">https://yourbrand.in</span>
          <span className="sv-vp-tag">DESKTOP</span>
        </div>

        <div className="scene-web-body">
          <div className="scene-web-nav anim-el anim-fade-up" style={{ '--d': '1150ms' } as React.CSSProperties}>
            <strong style={{ fontFamily: 'var(--font-display)' }}>Brand&trade;</strong>
            <div style={{ display: 'flex', gap: '10px', color: 'var(--ink-light-secondary)' }}>
              <span>Work</span>
              <span>Services</span>
              <span style={{ color: 'var(--ardium-lavender)' }}>Contact</span>
            </div>
          </div>

          <div className="scene-web-hero-grid">
            <div className="scene-web-typed">
              {headline}
              {isPlaying && headline.length < 27 && <span className="scene-cursor-blink" />}
            </div>
            <div className="scene-web-visual-box anim-el anim-scale-in" style={{ '--d': '1450ms' } as React.CSSProperties}>
              HERO VISUAL
            </div>
          </div>

          <div className="scene-web-sections">
            {['01 Overview', '02 Booking', '03 Reviews'].map((item, i) => (
              <div
                key={item}
                className="scene-web-sec-card anim-el anim-fade-up"
                style={{ '--d': `${1700 + i * 110}ms` } as React.CSSProperties}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive Mobile Breakpoint Adapts In */}
      <div className="scene-web-mobile anim-el anim-slide-left" style={{ '--d': '2100ms' } as React.CSSProperties}>
        <div className="sv-mobile-notch" />
        <div>
          <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>390PX MOBILE</span>
          <strong style={{ display: 'block', fontSize: '12px', margin: '6px 0' }}>Responsive</strong>
          <p style={{ fontSize: '10.5px', color: 'var(--ink-light-secondary)', lineHeight: 1.4 }}>
            Auto-adapts grid, nav &amp; CTAs.
          </p>
        </div>
        <div className="sv-mini-btn" style={{ textAlign: 'center', marginTop: '10px' }}>Book Now</div>
      </div>
    </div>
  );
}

/* =========================================================
   B. Mobile App Development — An application comes alive
   ========================================================= */
export function SceneMobileApps({ isPlaying }: SceneProps) {
  return (
    <div className="scene-mob-trio">
      {/* Screen 1: Home */}
      <div className="scene-mob-device primary anim-el anim-fade-up" style={{ '--d': '0ms' } as React.CSSProperties}>
        <div className="sv-phone-speaker" />
        <div>
          <span className="sv-app-sub anim-el anim-fade-in" style={{ '--d': '250ms' } as React.CSSProperties}>
            HOME SCREEN
          </span>
          <strong className="sv-app-title anim-el anim-fade-up" style={{ '--d': '450ms' } as React.CSSProperties}>
            Orders
          </strong>
          <div
            className="sv-app-card featured anim-el anim-fade-up"
            style={{ marginTop: '10px', '--d': '700ms' } as React.CSSProperties}
          >
            <span className="sv-pill-live">ACTIVE</span>
            <strong className="sv-app-card-name" style={{ marginTop: '4px' }}>#ORD-408</strong>
            <span className="sv-app-card-meta">Tap to track &rarr;</span>
          </div>
        </div>
        <div className="scene-tap-ring" />
        <div className="sv-app-tabbar anim-el anim-fade-in" style={{ '--d': '850ms' } as React.CSSProperties}>
          <span className="active">Home</span>
          <span>Track</span>
        </div>
      </div>

      {/* Screen 2: Live Tracking Transition */}
      <div className="scene-mob-device anim-el anim-slide-left" style={{ '--d': '1350ms' } as React.CSSProperties}>
        <div className="sv-phone-speaker" />
        <div>
          <span className="sv-app-sub">TRACKING</span>
          <strong className="sv-app-title" style={{ marginBottom: '10px' }}>Live Route</strong>
          <div className="sv-track-steps">
            <div className="sv-track-step done">
              <span className="sv-step-dot" />
              <div><strong>Confirmed</strong><span>10:14 AM</span></div>
            </div>
            <div className="sv-track-step active">
              <span className="sv-step-dot" />
              <div><strong>In Transit</strong><span>18 mins</span></div>
            </div>
          </div>
        </div>
        <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>IOS &amp; ANDROID</span>
      </div>

      {/* Screen 3: Profile / Adaptive View */}
      <div className="scene-mob-device anim-el anim-slide-left" style={{ '--d': '1750ms' } as React.CSSProperties}>
        <div className="sv-phone-speaker" />
        <div>
          <span className="sv-app-sub">ACCOUNT</span>
          <strong className="sv-app-title" style={{ marginBottom: '10px' }}>Summary</strong>
          <div className="sv-app-quick" style={{ textAlign: 'left', marginBottom: '6px' }}>
            Saved Addresses
          </div>
          <div className="sv-app-quick" style={{ textAlign: 'left' }}>
            Invoices (12)
          </div>
        </div>
        <span className="sv-mono-xs">PUSH ALERTS ON</span>
      </div>
    </div>
  );
}

/* =========================================================
   C. Custom Software — Dashboard in action
   ========================================================= */
export function SceneCustomSoftware({ isPlaying, playKey, reducedMotion }: SceneProps) {
  const rev = useCountUp(48250, isPlaying, playKey, reducedMotion, 600, 750);
  const orders = useCountUp(142, isPlaying, playKey, reducedMotion, 650, 700);
  const [filterPaid, setFilterPaid] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setFilterPaid(true);
      return;
    }
    if (!isPlaying) {
      setFilterPaid(false);
      return;
    }
    setFilterPaid(false);
    const t = window.setTimeout(() => setFilterPaid(true), 2100);
    return () => window.clearTimeout(t);
  }, [isPlaying, playKey, reducedMotion]);

  return (
    <div className="scene-dash-shell anim-el anim-scale-in" style={{ '--d': '0ms' } as React.CSSProperties}>
      <div className="sv-erp-sidebar anim-el anim-fade-in" style={{ '--d': '200ms' } as React.CSSProperties}>
        <span className="sv-erp-brand">ARDIUM // ERP</span>
        <span className="sv-erp-nav active">Overview</span>
        <span className="sv-erp-nav">Billing</span>
        <span className="sv-erp-nav">Inventory</span>
        <span className="sv-erp-nav">Staff</span>
      </div>

      <div className="sv-erp-main">
        <div className="scene-dash-kpis">
          <div className="scene-kpi-card anim-el anim-fade-up" style={{ '--d': '450ms' } as React.CSSProperties}>
            <span className="sv-mono-xs">REVENUE</span>
            <strong>&#8377;{rev.toLocaleString('en-IN')}</strong>
          </div>
          <div className="scene-kpi-card anim-el anim-fade-up" style={{ '--d': '550ms' } as React.CSSProperties}>
            <span className="sv-mono-xs">INVOICES</span>
            <strong>{orders}</strong>
          </div>
          <div className="scene-kpi-card anim-el anim-fade-up" style={{ '--d': '650ms' } as React.CSSProperties}>
            <span className="sv-mono-xs">FILTER</span>
            <span className={`scene-filter-pill${filterPaid ? ' active' : ''}`} style={{ display: 'inline-block', marginTop: '4px' }}>
              {filterPaid ? 'Paid Only ✓' : 'All Status'}
            </span>
          </div>
        </div>

        {/* Self-drawing SVG Chart */}
        <div style={{ padding: '8px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-dark)', marginBottom: '10px' }}>
          <svg viewBox="0 0 260 48" width="100%" height="44" fill="none" aria-hidden="true">
            <path
              d="M4 40 L44 32 L84 36 L128 20 L172 24 L214 10 L256 6"
              stroke="#A7A2FF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="scene-chart-line"
            />
          </svg>
        </div>

        {/* Populating Table */}
        <div className="sv-erp-table">
          <div className="sv-erp-row anim-el anim-fade-up" style={{ '--d': '1550ms' } as React.CSSProperties}>
            <span>#INV-1042</span>
            <span className="sv-status-ok">PAID</span>
            <span>&#8377;18,400</span>
          </div>
          {!filterPaid && (
            <div className="sv-erp-row anim-el anim-fade-up" style={{ '--d': '1720ms' } as React.CSSProperties}>
              <span>#INV-1043</span>
              <span className="sv-status-warn">PENDING</span>
              <span>&#8377;9,200</span>
            </div>
          )}
          <div className="sv-erp-row anim-el anim-fade-up" style={{ '--d': '1880ms' } as React.CSSProperties}>
            <span>#INV-1044</span>
            <span className="sv-status-ok">PAID</span>
            <span>&#8377;29,850</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   D. AI Solutions — Intelligence at work
   ========================================================= */
export function SceneAISolutions({ isPlaying, playKey, reducedMotion }: SceneProps) {
  const prompt = useTypewriter(
    'Summarize wholesale pricing & dispatch SLA from our docs',
    isPlaying,
    playKey,
    reducedMotion,
    250,
    22
  );
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'done'>(reducedMotion ? 'done' : 'idle');

  useEffect(() => {
    if (reducedMotion) {
      setPhase('done');
      return;
    }
    if (!isPlaying) {
      setPhase('idle');
      return;
    }
    setPhase('idle');
    const t1 = window.setTimeout(() => setPhase('scanning'), 1450);
    const t2 = window.setTimeout(() => setPhase('done'), 2050);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isPlaying, playKey, reducedMotion]);

  return (
    <div className="scene-ai-box">
      <div className="scene-ai-prompt-bar anim-el anim-fade-in" style={{ '--d': '0ms' } as React.CSSProperties}>
        <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)', marginRight: '8px' }}>PROMPT</span>
        <span>{prompt}</span>
        {isPlaying && prompt.length < 55 && <span className="scene-cursor-blink" />}
      </div>

      <div className="scene-ai-docs-row">
        {['price-list-2026.pdf', 'sop-handbook.docx', 'sku-catalog.csv'].map((doc) => (
          <span
            key={doc}
            className={`scene-ai-doc-chip${phase !== 'idle' ? ' scanned' : ''}`}
          >
            {phase === 'scanning' ? 'Scanning ' : phase === 'done' ? '✓ ' : ''}
            {doc}
          </span>
        ))}
      </div>

      {phase === 'scanning' && (
        <div className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>
          Extracting structured insights...
        </div>
      )}

      {phase === 'done' && (
        <div className="scene-ai-result anim-fade-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <strong style={{ color: '#FFFFFF' }}>Structured Result</strong>
            <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>GROUNDED</span>
          </div>
          <p style={{ color: 'var(--ink-light-secondary)' }}>
            Wholesale rate for 50+ units is <strong style={{ color: '#FFFFFF' }}>&#8377;420/unit</strong> with a <strong style={{ color: '#FFFFFF' }}>48-hour dispatch SLA</strong>.
          </p>
          <span className="sv-citation">Citation: price-list-2026.pdf &middot; p.4</span>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   E. Business Automation — Workflow in motion
   ========================================================= */
export function SceneAutomation({ isPlaying }: SceneProps) {
  return (
    <div className="scene-auto-board">
      <div className="scene-auto-node anim-el anim-fade-up" style={{ '--d': '0ms' } as React.CSSProperties}>
        <span className="sv-pipe-type">01 TRIGGER</span>
        <strong style={{ fontSize: '13px', display: 'block' }}>WhatsApp Lead</strong>
        <span className="sv-mono-xs">Message received</span>
      </div>

      <svg className="scene-auto-wire" viewBox="0 0 44 24" aria-hidden="true">
        <path d="M0 12 H44" stroke="#A7A2FF" strokeWidth="1.5" className="scene-wire-path" style={{ '--d': '300ms' } as React.CSSProperties} />
        <circle cx="4" cy="12" r="3.5" fill="#5950FC" className="scene-signal-dot" style={{ '--d': '900ms' } as React.CSSProperties} />
      </svg>

      <div className="scene-auto-node anim-el anim-scale-in" style={{ '--d': '750ms', borderColor: 'var(--ardium-purple)' } as React.CSSProperties}>
        <span className="sv-pipe-type">02 ROUTER</span>
        <strong style={{ fontSize: '13px', display: 'block' }}>Parse &amp; Sync</strong>
        <span className="sv-mono-xs">Auto-formatted</span>
      </div>

      <svg className="scene-auto-wire" viewBox="0 0 44 24" aria-hidden="true">
        <path d="M0 12 H44" stroke="#A7A2FF" strokeWidth="1.5" className="scene-wire-path" style={{ '--d': '1150ms' } as React.CSSProperties} />
        <circle cx="4" cy="12" r="3.5" fill="#4ADE80" className="scene-signal-dot" style={{ '--d': '1550ms' } as React.CSSProperties} />
      </svg>

      <div className="scene-auto-node done anim-el anim-fade-up" style={{ '--d': '1900ms' } as React.CSSProperties}>
        <span className="sv-pipe-type" style={{ color: '#4ADE80' }}>03 COMPLETE</span>
        <strong style={{ fontSize: '13px', display: 'block' }}>CRM + Reply Sent</strong>
        <span className="sv-mono-xs">Synced in 1.4s</span>
      </div>
    </div>
  );
}

/* =========================================================
   F. Design & Creative — Creativity takes shape
   ========================================================= */
export function SceneDesignCreative({ isPlaying }: SceneProps) {
  return (
    <div className="scene-design-canvas">
      <span className="sv-crop tl" /><span className="sv-crop tr" />
      <span className="sv-crop bl" /><span className="sv-crop br" />

      <div className="sv-type-specimen anim-el anim-fade-up" style={{ '--d': '0ms' } as React.CSSProperties}>
        <span className="sv-mono-xs">01 TYPOGRAPHY</span>
        <div className="sv-aa-display">
          Aa <span className="serif-italic">Bb</span>
        </div>
        <span className="sv-type-meta">Editorial Hierarchy</span>
        <div className="sv-palette-strip anim-el anim-fade-in" style={{ marginTop: '14px', '--d': '650ms' } as React.CSSProperties}>
          <div className="sv-swatch-chip"><i style={{ backgroundColor: '#5950FC' }} /></div>
          <div className="sv-swatch-chip"><i style={{ backgroundColor: '#A7A2FF' }} /></div>
          <div className="sv-swatch-chip"><i style={{ backgroundColor: '#F7F5F0' }} /></div>
          <div className="sv-swatch-chip"><i style={{ backgroundColor: '#111115', border: '1px solid rgba(255,255,255,0.25)' }} /></div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="sv-poster-mock anim-el anim-scale-in" style={{ flex: 1, '--d': '1050ms' } as React.CSSProperties}>
          <span className="sv-mono-xs" style={{ color: 'var(--ardium-lavender)' }}>POSTER &amp; SOCIAL</span>
          <strong>Brand Identity System.</strong>
          <span className="sv-mono-xs">Print &amp; Digital Ready</span>
        </div>
        <div
          className="anim-el anim-fade-up"
          style={{
            padding: '10px 12px',
            borderRadius: '4px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-dark)',
            fontSize: '11px',
            '--d': '1550ms',
          } as React.CSSProperties}
        >
          Brand Kit &middot; Pitch Deck &middot; Ad Creatives
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   G. Video Production & Editing — Stories in motion
   ========================================================= */
export function SceneVideoProduction({ isPlaying }: SceneProps) {
  return (
    <div className="scene-video-box">
      <div className="sv-nle-monitor anim-el anim-scale-in" style={{ '--d': '0ms' } as React.CSSProperties}>
        <div className="sv-safe-guides" />
        <div className="sv-nle-overlay-top">
          <span className="sv-rec-badge">16:9 &middot; 60FPS</span>
          <span className="sv-mono-xs">00:45 MASTER</span>
        </div>
        <div className="sv-nle-center">
          <span className="sv-play-icon">&#9654;</span>
          <strong>Product Launch Reel_Final</strong>
        </div>
      </div>

      <div className="sv-nle-timeline anim-el anim-fade-up" style={{ '--d': '350ms' } as React.CSSProperties}>
        <div className="scene-video-playhead" />
        <div className="sv-track-row anim-el anim-slide-left" style={{ '--d': '650ms' } as React.CSSProperties}>
          <span className="sv-track-label">V2</span>
          <div className="sv-clip accent">Motion Titles &amp; Captions</div>
        </div>
        <div className="sv-track-row anim-el anim-slide-left" style={{ '--d': '850ms' } as React.CSSProperties}>
          <span className="sv-track-label">V1</span>
          <div className="sv-clip">A-Roll &amp; Product Cuts</div>
        </div>
        <div className="sv-track-row anim-el anim-slide-left" style={{ '--d': '1000ms' } as React.CSSProperties}>
          <span className="sv-track-label">A1</span>
          <div className="sv-clip audio">Voiceover + Mastered Bed</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   H. Audio & Voice — Sound comes alive
   ========================================================= */
export function SceneAudioVoice({ isPlaying }: SceneProps) {
  const bars = [26, 48, 82, 42, 92, 68, 34, 78, 96, 56, 38, 88, 72, 46, 84, 62, 32, 74, 52, 28];

  return (
    <div className="scene-audio-box">
      <div className="sv-daw-header anim-el anim-fade-in" style={{ '--d': '0ms' } as React.CSSProperties}>
        <div>
          <span className="sv-mono-xs" style={{ color: '#4ADE80' }}>● STUDIO CAPTURE</span>
          <strong style={{ display: 'block', fontSize: '14px', marginTop: '2px' }}>VO_Master_Clean.wav</strong>
        </div>
        <span className="sv-lufs-badge anim-el anim-fade-in" style={{ '--d': '1750ms' } as React.CSSProperties}>
          -14 LUFS
        </span>
      </div>

      <div className="scene-wave-lane anim-el anim-fade-up" style={{ '--d': '250ms' } as React.CSSProperties}>
        {bars.map((h, i) => (
          <span
            key={i}
            className="scene-wave-bar"
            style={{
              height: `${h}%`,
              '--d': `${420 + i * 40}ms`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="scene-fader-row anim-el anim-fade-up" style={{ '--d': '1300ms' } as React.CSSProperties}>
        <div className="scene-fader-pill"><span>EQ</span><span>+2 dB</span></div>
        <div className="scene-fader-pill"><span>DE-ESS</span><span>ON</span></div>
        <div className="scene-fader-pill"><span>EXPORT</span><span>WAV/TTS</span></div>
      </div>
    </div>
  );
}
