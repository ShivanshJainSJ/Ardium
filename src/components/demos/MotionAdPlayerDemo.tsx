import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, CheckCircle2, MessageSquareWarning, ShoppingBag } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const SCENES = [
  {
    id: 0,
    label: '0:00 Problem',
    range: [0, 5],
    tag: 'SCENE 01 // 0:00 – 0:05',
    headline: 'Manual WhatsApp Chaos',
    sub: '42 unread DMs. Lost screenshots. Late replies costing ₹40k/mo.',
    accent: '#F87171',
    bg: 'linear-gradient(160deg, #270A0A 0%, #09090B 100%)',
  },
  {
    id: 1,
    label: '0:05 System',
    range: [5, 10],
    tag: 'SCENE 02 // 0:05 – 0:10',
    headline: 'Automated Storefront',
    sub: 'Ardium launches a 0.9s catalog + instant WhatsApp quote bot.',
    accent: '#5950FC',
    bg: 'linear-gradient(160deg, #1E1B4B 0%, #09090B 100%)',
  },
  {
    id: 2,
    label: '0:10 Result',
    range: [10, 15],
    tag: 'SCENE 03 // 0:10 – 0:15',
    headline: 'Confirmed Payment ✓',
    sub: '₹18,500 UPI order confirmed automatically while you sleep.',
    accent: '#4ADE80',
    bg: 'linear-gradient(160deg, #052E16 0%, #09090B 100%)',
  },
];

export default function MotionAdPlayerDemo({ isCompact = false }: Props) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTime((prev) => (prev >= 15 ? 0 : Number((prev + 0.25).toFixed(2))));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing]);

  const activeScene =
    time < 5 ? SCENES[0] : time < 10 ? SCENES[1] : SCENES[2];

  const playerCard = (
    <div
      style={{
        width: isCompact ? '100%' : '330px',
        aspectRatio: '9 / 16',
        maxHeight: isCompact ? '560px' : '580px',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid #27272A',
        background: activeScene.bg,
        color: '#FAFAFA',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '20px',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: activeScene.accent }}>
          {activeScene.tag}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A1A1AA' }}>
          0:{String(Math.floor(time)).padStart(2, '0')} / 0:15
        </span>
      </div>

      {/* Kinetic Center Visual */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScene.id}
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.96 }}
          transition={{ duration: 0.35 }}
          style={{ textAlign: 'center', padding: '16px 4px' }}
        >
          <div
            style={{
              width: '62px',
              height: '62px',
              borderRadius: '18px',
              margin: '0 auto 16px',
              background: 'rgba(255,255,255,0.06)',
              border: `1.5px solid ${activeScene.accent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {activeScene.id === 0 && <MessageSquareWarning size={28} color={activeScene.accent} />}
            {activeScene.id === 1 && <ShoppingBag size={28} color={activeScene.accent} />}
            {activeScene.id === 2 && <CheckCircle2 size={28} color={activeScene.accent} />}
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', lineHeight: 1.08 }}>
            {activeScene.headline}
          </h3>
          <p style={{ fontSize: '13.5px', color: '#D4D4D8', marginTop: '10px', lineHeight: 1.5 }}>
            {activeScene.sub}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Scrubber & Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="range"
          min={0}
          max={15}
          step={0.25}
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          style={{ width: '100%', accentColor: activeScene.accent }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            style={{
              padding: '7px 12px',
              borderRadius: '9px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)',
              color: '#FFFFFF',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTime(0);
              setPlaying(true);
            }}
            style={{
              padding: '7px 10px',
              borderRadius: '9px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'transparent',
              color: '#A1A1AA',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <RotateCcw size={12} /> Restart
          </button>
        </div>
      </div>
    </div>
  );

  if (isCompact) {
    return (
      <div style={{ background: '#09090B', padding: '14px', minHeight: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {playerCard}
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#09090B',
        color: '#FAFAFA',
        padding: '32px',
        display: 'grid',
        gridTemplateColumns: '1fr 340px',
        gap: '32px',
        alignItems: 'center',
        minHeight: '100%',
      }}
    >
      <div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A7A2FF', letterSpacing: '0.12em' }}>
          9:16 REEL &amp; AD STORYBOARD ENGINE
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', lineHeight: 1.08, marginTop: '10px' }}>
          Motion Ad &amp; 2D Explainer Storyboard
        </h2>
        <p style={{ marginTop: '12px', fontSize: '15px', color: '#A1A1AA', lineHeight: 1.65, maxWidth: '46ch' }}>
          We script, animate, and export high-retention 15-second kinetic product reels for
          Instagram, YouTube Shorts, and Meta performance ads.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '22px' }}>
          {SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setTime(s.range[0] + 0.5)}
              style={{
                padding: '9px 14px',
                borderRadius: '10px',
                border: `1px solid ${activeScene.id === s.id ? s.accent : '#27272A'}`,
                background: activeScene.id === s.id ? 'rgba(255,255,255,0.08)' : '#18181B',
                color: '#FAFAFA',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Jump to {s.label}
            </button>
          ))}
        </div>
      </div>

      {playerCard}
    </div>
  );
}
