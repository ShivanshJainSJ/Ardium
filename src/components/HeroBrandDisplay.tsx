import React, { useEffect, useRef, useState } from 'react';
import ArdiumLogoSvg from './ArdiumLogoSvg';
import { shouldPlayPreloader } from './Preloader';

const LETTERS = ['a', 'r', 'd', 'i', 'u', 'm'];

export default function HeroBrandDisplay() {
  const [baseDelay] = useState(() => (shouldPlayPreloader() ? 1860 : 0));

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({
    spotX: 0,
    spotY: 0,
    rotX: 0,
    rotY: 0,
    active: false,
  });

  const [sheenActive, setSheenActive] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scheduleUpdate = () => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const el = containerRef.current;
      if (!el) return;
      const { spotX, spotY, rotX, rotY, active } = targetRef.current;
      el.style.setProperty('--spot-x', `${spotX}px`);
      el.style.setProperty('--spot-y', `${spotY}px`);
      el.style.setProperty('--tilt-x', `${active ? rotX : 0}deg`);
      el.style.setProperty('--tilt-y', `${active ? rotY : 0}deg`);
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    targetRef.current = {
      spotX: e.clientX,
      spotY: e.clientY,
      rotX: Number((-normY * 6).toFixed(2)), // max ±3deg
      rotY: Number((normX * 6).toFixed(2)),  // max ±3deg
      active: true,
    };

    if (!sheenActive) setSheenActive(true);
    scheduleUpdate();
  };

  const handleMouseLeave = () => {
    targetRef.current.active = false;
    setSheenActive(false);
    scheduleUpdate();
  };

  return (
    <div className="hero-architectural-frame">
      <div className="hero-arch-grid-bg" aria-hidden="true" />
      <div
        ref={containerRef}
        className={`hero-brand-display${sheenActive ? ' sheen-active' : ''}`}
        style={{ '--hero-base-delay': `${baseDelay}ms` } as React.CSSProperties}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label="ardium"
      >
        <div className="hero-icon-wrap">
          <div className="hero-icon-glow" aria-hidden="true" />
          <ArdiumLogoSvg size={76} className="hero-brand-svg" animateTrace />
        </div>

        <div className="hero-wordmark-display" aria-hidden="true">
          {LETTERS.map((char, idx) => (
            <span key={`${char}-${idx}`} className="hero-letter-mask">
              <span
                className="hero-letter"
                style={{ '--char-stagger': `${idx * 35}ms` } as React.CSSProperties}
              >
                {char}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
