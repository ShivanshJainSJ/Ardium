import React, { useEffect, useState } from 'react';

export interface SigSceneProps {
  active: boolean;
  exiting: boolean;
  reducedMotion: boolean;
}

function useTypedText(text: string, active: boolean, reducedMotion: boolean, delay = 150, speed = 50) {
  const [len, setLen] = useState(reducedMotion ? text.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setLen(text.length);
      return;
    }
    if (!active) {
      setLen(0);
      return;
    }
    setLen(0);
    let interval: number | undefined;
    const t = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setLen((prev) => {
          if (prev >= text.length) {
            if (interval !== undefined) window.clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, delay);

    return () => {
      window.clearTimeout(t);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, [text, active, reducedMotion, delay, speed]);

  return text.slice(0, len);
}

function SceneTypedTitle({
  title,
  active,
  exiting,
  reducedMotion,
}: {
  title: string;
  active: boolean;
  exiting: boolean;
  reducedMotion: boolean;
}) {
  const typed = useTypedText(title, active, reducedMotion, 120, 48);
  return (
    <div className={`sig-web-typed${exiting ? ' exiting' : ''}`}>
      {typed}
      {active && !reducedMotion && <span className="sig-cursor" />}
    </div>
  );
}

/* =========================================================
   Scene 1 — Website Development
   ========================================================= */
export function SceneWebsite({ active, exiting, reducedMotion }: SigSceneProps) {
  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Create Websites..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 360 150" aria-hidden="true">
        <rect
          x="20"
          y="10"
          width="320"
          height="130"
          rx="8"
          stroke="#141418"
          strokeWidth="1.25"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '920', '--dur': '1100ms', '--d': '450ms' } as React.CSSProperties}
        />
        <line
          x1="20"
          y1="36"
          x2="340"
          y2="36"
          stroke="rgba(20,20,24,0.22)"
          strokeWidth="1"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '320', '--dur': '600ms', '--d': '850ms' } as React.CSSProperties}
        />
        <circle cx="36" cy="23" r="2.5" fill="#5950FC" className="sig-anim-up" style={{ '--d': '1000ms' } as React.CSSProperties} />
        <circle cx="46" cy="23" r="2.5" fill="rgba(20,20,24,0.25)" className="sig-anim-up" style={{ '--d': '1080ms' } as React.CSSProperties} />
        <circle cx="56" cy="23" r="2.5" fill="rgba(20,20,24,0.25)" className="sig-anim-up" style={{ '--d': '1160ms' } as React.CSSProperties} />

        <rect x="40" y="54" width="120" height="8" rx="4" fill="#5950FC" className="sig-anim-up" style={{ '--d': '1250ms' } as React.CSSProperties} />
        <rect x="40" y="70" width="160" height="5" rx="2.5" fill="rgba(20,20,24,0.2)" className="sig-anim-up" style={{ '--d': '1380ms' } as React.CSSProperties} />
        <rect x="40" y="82" width="110" height="5" rx="2.5" fill="rgba(20,20,24,0.14)" className="sig-anim-up" style={{ '--d': '1480ms' } as React.CSSProperties} />
        <rect
          x="220"
          y="54"
          width="100"
          height="64"
          rx="4"
          stroke="#5950FC"
          strokeWidth="1"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '340', '--dur': '700ms', '--d': '1400ms' } as React.CSSProperties}
        />
      </svg>
    </div>
  );
}

/* =========================================================
   Scene 2 — Mobile Applications
   ========================================================= */
export function SceneMobile({ active, exiting, reducedMotion }: SigSceneProps) {
  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Create Apps..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 360 220" aria-hidden="true">
        <rect
          x="118"
          y="10"
          width="124"
          height="200"
          rx="18"
          stroke="#141418"
          strokeWidth="1.4"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '660', '--dur': '950ms', '--d': '150ms' } as React.CSSProperties}
        />
        <line x1="166" y1="22" x2="194" y2="22" stroke="rgba(20,20,24,0.3)" strokeWidth="2" strokeLinecap="round" className="sig-anim-up" style={{ '--d': '450ms' } as React.CSSProperties} />
        <line x1="132" y1="40" x2="228" y2="40" stroke="rgba(20,20,24,0.14)" strokeWidth="1" className="sig-anim-up" style={{ '--d': '600ms' } as React.CSSProperties} />

        <rect
          x="132"
          y="52"
          width="96"
          height="46"
          rx="6"
          stroke="#5950FC"
          strokeWidth="1.2"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '290', '--dur': '650ms', '--d': '750ms' } as React.CSSProperties}
        />
        <rect x="142" y="64" width="44" height="5" rx="2.5" fill="#5950FC" className="sig-anim-up" style={{ '--d': '1000ms' } as React.CSSProperties} />
        <rect x="142" y="76" width="68" height="4" rx="2" fill="rgba(20,20,24,0.22)" className="sig-anim-up" style={{ '--d': '1100ms' } as React.CSSProperties} />

        <rect x="132" y="108" width="44" height="36" rx="6" stroke="rgba(20,20,24,0.25)" strokeWidth="1" fill="none" className="sig-anim-up" style={{ '--d': '1250ms' } as React.CSSProperties} />
        <rect x="184" y="108" width="44" height="36" rx="6" stroke="rgba(20,20,24,0.25)" strokeWidth="1" fill="none" className="sig-anim-up" style={{ '--d': '1350ms' } as React.CSSProperties} />

        <rect x="132" y="158" width="96" height="22" rx="11" fill="#5950FC" className="sig-anim-up" style={{ '--d': '1500ms' } as React.CSSProperties} />
        <circle
          cx="180"
          cy="169"
          r="14"
          stroke="#5950FC"
          strokeWidth="1.2"
          fill="none"
          className="sig-anim-scale"
          style={{ '--d': '1950ms' } as React.CSSProperties}
        />
        <line x1="158" y1="198" x2="202" y2="198" stroke="rgba(20,20,24,0.25)" strokeWidth="2.5" strokeLinecap="round" className="sig-anim-up" style={{ '--d': '1600ms' } as React.CSSProperties} />
      </svg>
    </div>
  );
}

/* =========================================================
   Scene 3 — Custom Software
   ========================================================= */
export function SceneSoftware({ active, exiting, reducedMotion }: SigSceneProps) {
  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Custom Software..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 380 210" aria-hidden="true">
        <rect
          x="14"
          y="12"
          width="352"
          height="186"
          rx="8"
          stroke="#141418"
          strokeWidth="1.3"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '1100', '--dur': '900ms', '--d': '150ms' } as React.CSSProperties}
        />
        <line
          x1="92"
          y1="12"
          x2="92"
          y2="198"
          stroke="rgba(20,20,24,0.16)"
          strokeWidth="1"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '190', '--dur': '500ms', '--d': '450ms' } as React.CSSProperties}
        />
        {[36, 56, 76, 96].map((y, i) => (
          <line
            key={y}
            x1="28"
            y1={y}
            x2="76"
            y2={y}
            stroke={i === 0 ? '#5950FC' : 'rgba(20,20,24,0.25)'}
            strokeWidth={i === 0 ? '2.5' : '1.8'}
            strokeLinecap="round"
            className="sig-anim-up"
            style={{ '--d': `${550 + i * 90}ms` } as React.CSSProperties}
          />
        ))}

        <rect x="110" y="28" width="238" height="78" rx="4" stroke="rgba(20,20,24,0.14)" strokeWidth="1" fill="none" className="sig-anim-up" style={{ '--d': '650ms' } as React.CSSProperties} />
        <path
          d="M 124 90 L 166 72 L 208 78 L 252 50 L 294 58 L 334 38"
          stroke="#5950FC"
          strokeWidth="1.8"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '260', '--dur': '900ms', '--d': '900ms' } as React.CSSProperties}
        />
        {[128, 150, 172, 194].map((x, i) => {
          const heights = [18, 28, 22, 34];
          const h = heights[i];
          return (
            <rect
              key={x}
              x={x}
              y={96 - h}
              width="10"
              height={h}
              rx="2"
              fill="rgba(89, 80, 252, 0.22)"
              className="sig-anim-up"
              style={{ '--d': `${1050 + i * 80}ms` } as React.CSSProperties}
            />
          );
        })}

        {[126, 150, 174].map((y, i) => (
          <g key={y} className="sig-anim-up" style={{ '--d': `${1350 + i * 120}ms` } as React.CSSProperties}>
            <circle cx="118" cy={y} r="3" fill={i === 1 ? '#141418' : '#5950FC'} />
            <line x1="130" y1={y} x2="270" y2={y} stroke="rgba(20,20,24,0.25)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="298" y1={y} x2="342" y2={y} stroke="#5950FC" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* =========================================================
   Scene 4 — AI Solutions
   ========================================================= */
export function SceneAI({ active, exiting, reducedMotion }: SigSceneProps) {
  const prompt = useTypedText('Summarize Q4 demand forecast', active, reducedMotion, 550, 42);
  const [showResult, setShowResult] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setShowResult(true);
      return;
    }
    if (!active) {
      setShowResult(false);
      return;
    }
    setShowResult(false);
    const t = window.setTimeout(() => setShowResult(true), 1950);
    return () => window.clearTimeout(t);
  }, [active, reducedMotion]);

  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="AI Solutions..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <div className="sig-ai-wrap">
        <div className="sig-ai-heading sig-anim-up" style={{ '--d': '200ms', fontSize: 'clamp(20px, 2.2vw, 26px)' } as React.CSSProperties}>
          Think beyond.
        </div>

        <div className="sig-ai-input sig-anim-up" style={{ '--d': '350ms' } as React.CSSProperties}>
          <span style={{ color: 'var(--ardium-purple)', marginRight: '8px' }}>&gt;</span>
          {prompt}
          {active && !reducedMotion && prompt.length < 28 && <span className="sig-cursor" />}
        </div>

        <svg width="160" height="16" viewBox="0 0 160 16" aria-hidden="true">
          <line
            x1="12"
            y1="8"
            x2="148"
            y2="8"
            stroke="rgba(89,80,252,0.35)"
            strokeWidth="1"
            className="sig-stroke sig-anim-draw"
            style={{ '--len': '140', '--dur': '700ms', '--d': '1250ms' } as React.CSSProperties}
          />
          {[12, 58, 104, 148].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy="8"
              r="3"
              fill="#5950FC"
              className="sig-anim-scale"
              style={{ '--d': `${1300 + i * 110}ms` } as React.CSSProperties}
            />
          ))}
        </svg>

        <div className="sig-ai-lines" style={{ opacity: showResult ? 1 : 0, transition: 'opacity 420ms ease' }}>
          <div className="sig-ai-line" style={{ width: '92%' }} />
          <div className="sig-ai-line" style={{ width: '74%', opacity: 0.6 }} />
          <div className="sig-ai-line" style={{ width: '58%', opacity: 0.35 }} />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   Scene 5 — Video & Image Creation
   ========================================================= */
export function SceneVideoImage({ active, exiting, reducedMotion }: SigSceneProps) {
  const [phase, setPhase] = useState<'timeline' | 'canvas'>(reducedMotion ? 'canvas' : 'timeline');

  useEffect(() => {
    if (reducedMotion) {
      setPhase('canvas');
      return;
    }
    if (!active) {
      setPhase('timeline');
      return;
    }
    setPhase('timeline');
    const t = window.setTimeout(() => setPhase('canvas'), 1650);
    return () => window.clearTimeout(t);
  }, [active, reducedMotion]);

  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Video & Image..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 380 200" aria-hidden="true">
        {phase === 'timeline' ? (
          <g>
            <rect x="24" y="24" width="332" height="106" rx="6" stroke="#141418" strokeWidth="1.25" className="sig-stroke sig-anim-draw" style={{ '--len': '900', '--dur': '700ms', '--d': '150ms' } as React.CSSProperties} />
            <polygon points="184,66 184,88 202,77" fill="#5950FC" className="sig-anim-scale" style={{ '--d': '350ms' } as React.CSSProperties} />
            <rect x="24" y="146" width="140" height="16" rx="3" stroke="#5950FC" strokeWidth="1.2" fill="rgba(89,80,252,0.12)" className="sig-anim-up" style={{ '--d': '450ms' } as React.CSSProperties} />
            <rect x="174" y="146" width="182" height="16" rx="3" stroke="rgba(20,20,24,0.3)" strokeWidth="1" fill="none" className="sig-anim-up" style={{ '--d': '600ms' } as React.CSSProperties} />
            <rect x="64" y="170" width="230" height="12" rx="3" stroke="rgba(20,20,24,0.22)" strokeWidth="1" fill="none" className="sig-anim-up" style={{ '--d': '750ms' } as React.CSSProperties} />
            <line x1="150" y1="138" x2="150" y2="190" stroke="#5950FC" strokeWidth="1.8" className="sig-anim-up" style={{ '--d': '850ms' } as React.CSSProperties} />
          </g>
        ) : (
          <g>
            <rect x="54" y="20" width="272" height="140" rx="4" stroke="#141418" strokeWidth="1.3" fill="none" className="sig-anim-scale" style={{ '--d': '0ms' } as React.CSSProperties} />
            <path d="M54 34 V20 H68 M312 20 H326 V34 M54 146 V160 H68 M312 160 H326 V146" stroke="#5950FC" strokeWidth="2.2" fill="none" />
            <path
              d="M190 66 L195 82 L211 87 L195 92 L190 108 L185 92 L169 87 L185 82 Z"
              stroke="#5950FC"
              strokeWidth="1.4"
              fill="rgba(89,80,252,0.12)"
              className="sig-anim-scale"
              style={{ '--d': '180ms' } as React.CSSProperties}
            />
            <line x1="84" y1="180" x2="296" y2="180" stroke="rgba(20,20,24,0.22)" strokeWidth="1.5" />
            <circle cx="212" cy="180" r="4.5" fill="#5950FC" />
          </g>
        )}
      </svg>
    </div>
  );
}

/* =========================================================
   Scene 6 — Graphic Design
   ========================================================= */
export function SceneGraphicDesign({ active, exiting, reducedMotion }: SigSceneProps) {
  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Graphic Design..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 360 220" aria-hidden="true">
        <rect
          x="85"
          y="12"
          width="190"
          height="196"
          stroke="rgba(20,20,24,0.2)"
          strokeWidth="1"
          fill="none"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '780', '--dur': '700ms', '--d': '150ms' } as React.CSSProperties}
        />
        <circle
          cx="198"
          cy="96"
          r="44"
          stroke="#5950FC"
          strokeWidth="1.4"
          fill="none"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '280', '--dur': '800ms', '--d': '400ms' } as React.CSSProperties}
        />
        <rect
          x="114"
          y="108"
          width="68"
          height="68"
          stroke="#141418"
          strokeWidth="1.2"
          fill="none"
          className="sig-anim-scale"
          style={{ '--d': '650ms' } as React.CSSProperties}
        />
        <line
          x1="102"
          y1="142"
          x2="258"
          y2="142"
          stroke="rgba(20,20,24,0.2)"
          strokeWidth="1"
          strokeDasharray="3 4"
          className="sig-anim-up"
          style={{ '--d': '850ms' } as React.CSSProperties}
        />
        <text
          x="112"
          y="76"
          fill="#141418"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="36"
          className="sig-anim-up"
          style={{ '--d': '950ms' } as React.CSSProperties}
        >
          Aa
        </text>
        <circle cx="222" cy="186" r="5" fill="#5950FC" className="sig-anim-scale" style={{ '--d': '1200ms' } as React.CSSProperties} />
        <circle cx="238" cy="186" r="5" fill="#A7A2FF" className="sig-anim-scale" style={{ '--d': '1300ms' } as React.CSSProperties} />
        <circle cx="254" cy="186" r="5" fill="#141418" className="sig-anim-scale" style={{ '--d': '1400ms' } as React.CSSProperties} />
      </svg>
    </div>
  );
}

/* =========================================================
   Scene 7 — Business Automation
   ========================================================= */
export function SceneAutomation({ active, exiting, reducedMotion }: SigSceneProps) {
  const [step, setStep] = useState(reducedMotion ? 3 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setStep(3);
      return;
    }
    if (!active) {
      setStep(0);
      return;
    }
    setStep(1);
    const t1 = window.setTimeout(() => setStep(2), 950);
    const t2 = window.setTimeout(() => setStep(3), 1850);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [active, reducedMotion]);

  const dotX = step === 1 ? 68 : step === 2 ? 190 : 312;

  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Business Automation..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 380 150" aria-hidden="true">
        <line
          x1="96"
          y1="72"
          x2="160"
          y2="72"
          stroke="rgba(20,20,24,0.28)"
          strokeWidth="1.25"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '70', '--dur': '500ms', '--d': '200ms' } as React.CSSProperties}
        />
        <line
          x1="220"
          y1="72"
          x2="284"
          y2="72"
          stroke="rgba(20,20,24,0.28)"
          strokeWidth="1.25"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '70', '--dur': '500ms', '--d': '550ms' } as React.CSSProperties}
        />

        {[
          { cx: 68, label: 'Trigger', idx: 1 },
          { cx: 190, label: 'Process', idx: 2 },
          { cx: 312, label: 'Done', idx: 3 },
        ].map((node) => {
          const isLit = step >= node.idx;
          return (
            <g key={node.label}>
              <circle
                cx={node.cx}
                cy="72"
                r="26"
                stroke={isLit ? '#5950FC' : 'rgba(20,20,24,0.28)'}
                strokeWidth={isLit ? '1.8' : '1.2'}
                fill={isLit ? 'rgba(89,80,252,0.08)' : 'none'}
                style={{ transition: 'stroke 320ms ease, fill 320ms ease' }}
              />
              <text
                x={node.cx}
                y="118"
                textAnchor="middle"
                fill={isLit ? '#141418' : '#71717A'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        <circle
          cx={dotX}
          cy="72"
          r="5"
          fill="#5950FC"
          style={{ transition: reducedMotion ? 'none' : 'cx 680ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
    </div>
  );
}

/* =========================================================
   Scene 8 — Audio
   ========================================================= */
export function SceneAudio({ active, exiting, reducedMotion }: SigSceneProps) {
  const eqHeights = [22, 42, 68, 34, 78, 54, 28, 64, 74, 40, 58, 30, 48, 24];

  return (
    <div className="sig-web-box">
      <SceneTypedTitle
        title="Audio & Voice..."
        active={active}
        exiting={exiting}
        reducedMotion={reducedMotion}
      />

      <svg className="sig-svg" viewBox="0 0 380 180" aria-hidden="true">
        <path
          d="M 24 44 Q 54 18 84 44 T 144 44 T 204 44 T 264 44 T 324 44 L 356 44"
          stroke="#5950FC"
          strokeWidth="1.4"
          className="sig-stroke sig-anim-draw"
          style={{ '--len': '420', '--dur': '950ms', '--d': '150ms' } as React.CSSProperties}
        />

        {eqHeights.map((h, i) => (
          <rect
            key={i}
            x={52 + i * 20}
            y={132 - h}
            width="6"
            height={h}
            rx="3"
            fill={i % 3 === 0 ? '#5950FC' : 'rgba(20,20,24,0.28)'}
            className="sig-eq-bar"
            style={{ '--d': `${i * 75}ms` } as React.CSSProperties}
          />
        ))}

        <g className="sig-anim-up" style={{ '--d': '550ms' } as React.CSSProperties}>
          <polygon points="48,154 48,168 60,161" fill="#141418" />
          <line x1="78" y1="161" x2="332" y2="161" stroke="rgba(20,20,24,0.18)" strokeWidth="2" strokeLinecap="round" />
          <line
            x1="78"
            y1="161"
            x2="248"
            y2="161"
            stroke="#5950FC"
            strokeWidth="2"
            strokeLinecap="round"
            className="sig-stroke sig-anim-draw"
            style={{ '--len': '180', '--dur': '2200ms', '--d': '700ms' } as React.CSSProperties}
          />
        </g>
      </svg>
    </div>
  );
}
