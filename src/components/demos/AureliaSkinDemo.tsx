import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Clock, Shield, CheckCircle2, QrCode } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const PROTOCOLS = [
  {
    id: 'pico-glass',
    name: 'PicoSure Glass-Skin',
    sessions: '3 Sessions',
    downtime: '0 hrs downtime',
    price: '₹8,500 / session',
    metric: '94% Pigment Clarity',
  },
  {
    id: 'hydra-gold',
    name: 'HydraFacial MD + LED',
    sessions: '1 Session',
    downtime: 'Instant Glow',
    price: '₹5,200 / session',
    metric: '72h Barrier Hydration',
  },
  {
    id: 'diode-lhr',
    name: 'Ice-Cool Diode LHR',
    sessions: '6 Sessions',
    downtime: 'Zero redness',
    price: '₹4,900 / session',
    metric: '-88% Follicle Density',
  },
];

const SLOTS = ['10:30 AM', '12:15 PM', '3:30 PM', '5:45 PM'];

export default function AureliaSkinDemo({ isCompact = false }: Props) {
  const [selectedProtocol, setSelectedProtocol] = useState(PROTOCOLS[0]);
  const [selectedDay, setSelectedDay] = useState('Thu, 14 May');
  const [selectedSlot, setSelectedSlot] = useState('12:15 PM');
  const [passIssued, setPassIssued] = useState(false);

  return (
    <div
      style={{
        backgroundColor: '#F7F4EF',
        color: '#1C1917',
        fontFamily: 'var(--font-body)',
        minHeight: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Drifting Gold Light Caustic */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 36, -18, 0], y: [0, -24, 18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-80px',
          right: '-60px',
          width: '340px',
          height: '340px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(180,131,90,0.22) 0%, rgba(247,244,239,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Clinical Header */}
      <header
        style={{
          padding: isCompact ? '16px 18px' : '20px 36px',
          borderBottom: '1px solid rgba(28, 25, 23, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Rotating Cellular Crest SVG */}
          <motion.svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="16" cy="16" r="13" fill="none" stroke="#B4835A" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="16" cy="16" r="6" fill="none" stroke="#1C1917" strokeWidth="1.2" />
            <circle cx="16" cy="16" r="2" fill="#B4835A" />
          </motion.svg>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '0.08em' }}>
              AURELIA
            </div>
            <div style={{ fontSize: '10px', color: '#78716C', letterSpacing: '0.14em' }}>
              SKIN &amp; LASER CLINIC &bull; SOUTH DELHI
            </div>
          </div>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10.5px',
            padding: '5px 10px',
            borderRadius: '999px',
            border: '1px solid rgba(180,131,90,0.45)',
            color: '#8C6239',
            background: '#FFFFFF',
          }}
        >
          US-FDA APPROVED
        </span>
      </header>

      {/* Main Split Content */}
      <div
        style={{
          padding: isCompact ? '20px 18px 32px' : '32px 36px 44px',
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.1fr 0.9fr',
          gap: '28px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Left: Protocols with Sweeping Laser-Scan Indicator */}
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.12em',
              color: '#B4835A',
              textTransform: 'uppercase',
            }}
          >
            MD DERMATOLOGY PROTOCOLS
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: isCompact ? '32px' : '44px',
              lineHeight: 1.06,
              marginTop: '8px',
              fontWeight: 400,
            }}
          >
            Precision laser care,{' '}
            <span style={{ fontStyle: 'italic', color: '#B4835A' }}>zero</span> guesswork.
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '22px' }}>
            {PROTOCOLS.map((p) => {
              const active = selectedProtocol.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedProtocol(p);
                    setPassIssued(false);
                  }}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    background: active ? '#1C1917' : '#FFFFFF',
                    color: active ? '#F7F4EF' : '#1C1917',
                    border: `1px solid ${active ? '#B4835A' : 'rgba(28,25,23,0.12)'}`,
                    borderRadius: '14px',
                    padding: '16px 18px',
                    cursor: 'pointer',
                    transition: 'background 0.2s ease, color 0.2s ease',
                  }}
                >
                  {/* Sweeping Laser-Scan Line on active protocol */}
                  {active && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ x: ['-100%', '220%'] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        width: '36%',
                        background:
                          'linear-gradient(90deg, transparent, rgba(180,131,90,0.22), transparent)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '15.5px' }}>{p.name}</div>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '10px',
                          marginTop: '6px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          opacity: 0.78,
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={11} /> {p.downtime}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Shield size={11} /> {p.sessions}
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '14px', color: '#B4835A' }}>{p.price}</div>
                      <div style={{ fontSize: '11px', opacity: 0.75 }}>{p.metric}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Slot Picker + Instant VIP Boarding Pass */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid rgba(28, 25, 23, 0.12)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            alignSelf: 'start',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#B4835A' }}>
              LIVE CLINIC SCHEDULE
            </span>
            <span style={{ fontSize: '11px', color: '#78716C' }}>Dr. Meera Kapoor, MD</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Thu, 14 May', 'Fri, 15 May', 'Sat, 16 May'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setSelectedDay(d);
                  setPassIssued(false);
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: '9px',
                  border: `1px solid ${selectedDay === d ? '#1C1917' : '#E7E5E4'}`,
                  background: selectedDay === d ? '#1C1917' : '#FAF9F6',
                  color: selectedDay === d ? '#FFFFFF' : '#1C1917',
                  fontSize: '12px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                {d}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {SLOTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSelectedSlot(s);
                  setPassIssued(false);
                }}
                style={{
                  padding: '9px',
                  borderRadius: '9px',
                  border: `1px solid ${selectedSlot === s ? '#B4835A' : '#E7E5E4'}`,
                  background: selectedSlot === s ? 'rgba(180,131,90,0.12)' : '#FFFFFF',
                  color: '#1C1917',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPassIssued(true)}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              border: 'none',
              background: '#1C1917',
              color: '#F7F4EF',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Sparkles size={15} color="#B4835A" />
            <span>{passIssued ? 'VIP Boarding Pass Active' : 'Generate VIP Clinic Pass'}</span>
          </button>

          {/* VIP Boarding Pass with Animated QR Scan Line */}
          <motion.div
            initial={false}
            animate={{ opacity: passIssued ? 1 : 0.65, scale: passIssued ? 1 : 0.98 }}
            style={{
              background: '#1C1917',
              color: '#F7F4EF',
              borderRadius: '14px',
              padding: '16px',
              border: '1px dashed #B4835A',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#B4835A', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <CheckCircle2 size={12} />
                <span>{passIssued ? 'CONFIRMED PRIORITY PASS' : 'PREVIEW PASS'}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px', marginTop: '4px' }}>
                {selectedProtocol.name}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: '#D6D3D1', marginTop: '3px' }}>
                {selectedDay} &bull; {selectedSlot}
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                width: '56px',
                height: '56px',
                borderRadius: '10px',
                background: '#FFFFFF',
                color: '#1C1917',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              <QrCode size={42} />
              <motion.div
                animate={{ y: [-24, 24, -24] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: '#B4835A',
                  boxShadow: '0 0 8px #B4835A',
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
