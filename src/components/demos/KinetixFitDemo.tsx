import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Droplets, Calendar, CheckCircle2, Wifi, Battery, QrCode, X } from 'lucide-react';
import EditorialImage from './EditorialImage';

interface Props {
  isCompact?: boolean;
}

const CLASSES = [
  {
    id: 'pilates',
    title: 'Reformer Sculpt & Core',
    time: '6:30 PM • Studio A',
    trainer: 'Rhea Kapoor',
    spots: 3,
    photo: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'hiit',
    title: 'Metabolic HIIT Burn',
    time: '7:45 PM • Turf Zone',
    trainer: 'Kabir Sen',
    spots: 5,
    photo: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 'recovery',
    title: 'Contrast Ice Bath + Sauna',
    time: '8:30 PM • Recovery',
    trainer: 'Self-Guided',
    spots: 2,
    photo: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=700&q=85',
  },
];

export default function KinetixFitDemo({ isCompact = false }: Props) {
  const [selectedClass, setSelectedClass] = useState(CLASSES[0]);
  const [waterMl, setWaterMl] = useState(1750);
  const [bookedId, setBookedId] = useState<string | null>(null);
  const [passOpen, setPassOpen] = useState(false);

  const waterPct = Math.min(100, Math.round((waterMl / 2500) * 100));

  const phoneUI = (
    <div
      style={{
        background: '#09090B',
        color: '#FAFAFA',
        fontFamily: 'var(--font-body)',
        display: 'flex',
        flexDirection: 'column',
        height: isCompact ? '100%' : '680px',
        minHeight: '590px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Island + Status Bar */}
      <div
        style={{
          padding: '8px 18px 4px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          fontWeight: 600,
        }}
      >
        <span>9:41</span>
        <div style={{ width: '74px', height: '18px', borderRadius: '999px', background: '#18181B', border: '1px solid #27272A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', color: '#A3E635' }}>
          ● 88% PEAK
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <Wifi size={12} />
          <Battery size={14} />
        </div>
      </div>

      {/* Scrollable Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '11px', color: '#A1A1AA' }}>KINETIX STUDIO &bull; BANDRA</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700 }}>
              Hey, Aarav
            </div>
          </div>
          <EditorialImage
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
            alt="Aarav"
            fallbackGradient="#27272A"
            style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1.5px solid #A3E635' }}
            scaleIn={false}
          />
        </div>

        {/* Bento Metrics: Readiness Ring + Hydration Tap */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div style={{ background: '#18181B', borderRadius: '16px', padding: '12px', border: '1px solid #27272A', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg width="46" height="46" viewBox="0 0 46 46">
              <circle cx="23" cy="23" r="18" fill="none" stroke="#27272A" strokeWidth="5" />
              <circle
                cx="23"
                cy="23"
                r="18"
                fill="none"
                stroke="#A3E635"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={113}
                strokeDashoffset={14}
                transform="rotate(-90 23 23)"
              />
              <text x="23" y="27" textAnchor="middle" fill="#FAFAFA" fontSize="11" fontWeight="700">88</text>
            </svg>
            <div>
              <div style={{ fontSize: '10px', color: '#A1A1AA' }}>READINESS</div>
              <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#A3E635' }}>Peak Zone</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setWaterMl((w) => (w >= 2500 ? 1000 : w + 250))}
            style={{
              background: '#18181B',
              borderRadius: '16px',
              padding: '12px',
              border: '1px solid #27272A',
              color: '#FAFAFA',
              textAlign: 'left',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Droplets size={14} color="#38BDF8" />
              <span style={{ fontSize: '10px', color: '#38BDF8', fontWeight: 700 }}>+250ml</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '13.5px', marginTop: '5px' }}>{waterMl} ml</div>
            <div style={{ height: '4px', borderRadius: '999px', background: '#27272A', marginTop: '5px', overflow: 'hidden' }}>
              <motion.div animate={{ width: `${waterPct}%` }} style={{ height: '100%', background: '#38BDF8' }} />
            </div>
          </button>
        </div>

        {/* Featured Studio Class Card */}
        <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1px solid #27272A', background: '#18181B' }}>
          <div style={{ position: 'relative', height: '138px' }}>
            <EditorialImage
              key={selectedClass.id}
              src={selectedClass.photo}
              alt={selectedClass.title}
              fallbackGradient="#18181B"
              style={{ width: '100%', height: '100%' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(9,9,11,0.12) 0%, rgba(9,9,11,0.92) 100%)',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#A3E635' }}>
                {selectedClass.spots} MATS LEFT &bull; {selectedClass.time}
              </span>
              <div style={{ fontWeight: 700, fontSize: '16px', marginTop: '2px' }}>{selectedClass.title}</div>
            </div>
          </div>

          <div style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#A1A1AA' }}>Coach: {selectedClass.trainer}</span>
            <button
              type="button"
              onClick={() => {
                setBookedId(selectedClass.id);
                setPassOpen(true);
              }}
              style={{
                padding: '7px 14px',
                borderRadius: '999px',
                border: 'none',
                background: bookedId === selectedClass.id ? '#22C55E' : '#A3E635',
                color: '#09090B',
                fontWeight: 800,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              {bookedId === selectedClass.id ? 'Reserved ✓' : 'Reserve Mat'}
            </button>
          </div>
        </div>

        {/* Evening Schedule List */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#A1A1AA', marginTop: '2px' }}>
          TODAY&apos;S STUDIO SESSIONS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {CLASSES.map((c) => {
            const active = selectedClass.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedClass(c)}
                style={{
                  padding: '10px 12px',
                  borderRadius: '13px',
                  border: `1px solid ${active ? '#A3E635' : '#27272A'}`,
                  background: active ? 'rgba(163, 230, 53, 0.1)' : '#18181B',
                  color: '#FAFAFA',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '13px' }}>{c.title}</div>
                  <div style={{ fontSize: '11px', color: '#A1A1AA' }}>{c.time}</div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#A3E635' }}>
                  {c.spots} left
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Check-In Pass Modal Sheet */}
      <AnimatePresence>
        {passOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              background: '#18181B',
              borderTop: '2px solid #A3E635',
              borderRadius: '20px 20px 0 0',
              padding: '18px',
              zIndex: 25,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#A3E635', fontWeight: 700 }}>
                <CheckCircle2 size={13} /> STUDIO PASS READY
              </div>
              <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '3px' }}>{selectedClass.title}</div>
              <div style={{ fontSize: '11.5px', color: '#A1A1AA' }}>{selectedClass.time}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ background: '#FFFFFF', color: '#09090B', padding: '6px', borderRadius: '10px' }}>
                <QrCode size={38} />
              </div>
              <button type="button" onClick={() => setPassOpen(false)} style={{ background: 'none', border: 'none', color: '#A1A1AA', cursor: 'pointer' }}>
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  if (isCompact) return phoneUI;

  return (
    <div
      style={{
        background: 'radial-gradient(circle at 20% 20%, #1F2937, #09090B 70%)',
        padding: '32px',
        display: 'grid',
        gridTemplateColumns: '1fr 370px',
        gap: '36px',
        alignItems: 'center',
        minHeight: '100%',
        color: '#FAFAFA',
      }}
    >
      <div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', color: '#A3E635' }}>
          FLUTTER STUDIO &amp; WELLNESS APP &bull; ANDROID + iOS
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: 1.08, marginTop: '10px' }}>
          Kinetix Fit &amp; Pilates Studio App
        </h2>
        <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.65, color: '#CBD5E1', maxWidth: '46ch' }}>
          Built for boutique gyms, Pilates studios, and wellness clubs—live mat booking, QR
          turnstile check-in, hydration tracking, and recovery readiness metrics.
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '18px' }}>
          <span style={{ padding: '7px 12px', borderRadius: '999px', background: '#18181B', border: '1px solid #27272A', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={13} color="#A3E635" /> Tap +250ml to log hydration
          </span>
          <span style={{ padding: '7px 12px', borderRadius: '999px', background: '#18181B', border: '1px solid #27272A', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={13} color="#A3E635" /> Reserve Mat for QR Pass
          </span>
        </div>
      </div>

      <div
        style={{
          borderRadius: '38px',
          overflow: 'hidden',
          border: '7px solid #27272A',
          boxShadow: '0 28px 70px rgba(163, 230, 53, 0.14)',
        }}
      >
        {phoneUI}
      </div>
    </div>
  );
}
