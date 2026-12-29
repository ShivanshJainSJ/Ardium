import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Clock, Shield, CheckCircle2, QrCode, Star, MessageCircle, Award } from 'lucide-react';
import EditorialImage from './EditorialImage';

interface Props {
  isCompact?: boolean;
}

const CONCERNS = [
  {
    id: 'pigment',
    concern: 'Pigmentation & Melasma',
    protocol: 'PicoSure Pro Glass-Skin',
    sessions: '3 Sessions',
    downtime: '0 hrs downtime',
    price: '₹8,500',
    metric: '94% Pigment Clarity',
    device: 'Cynosure PicoSure 755nm',
    photo: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'hydration',
    concern: 'Dullness & Open Pores',
    protocol: 'HydraFacial MD + Dermal LED',
    sessions: '1 Session',
    downtime: 'Instant Glow',
    price: '₹5,200',
    metric: '72h Barrier Hydration',
    device: 'HydraFacial Syndeo MD',
    photo: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'lhr',
    concern: 'Laser Hair Reduction',
    protocol: 'Soprano Titanium Ice-Cool',
    sessions: '6 Sessions',
    downtime: 'Zero redness',
    price: '₹4,900',
    metric: '-88% Follicle Density',
    device: 'Alma Soprano Titanium',
    photo: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'bridal',
    concern: 'Bridal 30-Day Radiance',
    protocol: 'Aurelia Bespoke Glass Plan',
    sessions: '4 Sessions',
    downtime: 'Event-Ready',
    price: '₹24,000',
    metric: 'Custom MD Regimen',
    device: 'VISIA 3D Skin Analysis',
    photo: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85',
  },
];

const SLOTS = ['10:30 AM', '12:15 PM', '3:30 PM', '5:45 PM'];

export default function AureliaSkinDemo({ isCompact = false }: Props) {
  const [selected, setSelected] = useState(CONCERNS[0]);
  const [selectedDay, setSelectedDay] = useState('Thu, 14 May');
  const [selectedSlot, setSelectedSlot] = useState('12:15 PM');
  const [passIssued, setPassIssued] = useState(false);

  const waClinicUrl = `https://wa.me/918920347603?text=${encodeURIComponent(
    `Hi Aurelia Clinic! I'd like to book "${selected.protocol}" (${selected.price}) on ${selectedDay} at ${selectedSlot}.`
  )}`;

  return (
    <div
      style={{
        backgroundColor: '#F7F4EF',
        color: '#1C1917',
        fontFamily: 'var(--font-body)',
        minHeight: '100%',
      }}
    >
      {/* Minimalist MedSpa Header */}
      <header
        style={{
          padding: isCompact ? '14px 18px' : '18px 40px',
          borderBottom: '1px solid rgba(28, 25, 23, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(247, 244, 239, 0.92)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="16" cy="16" r="13" fill="none" stroke="#B4835A" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="16" cy="16" r="5.5" fill="none" stroke="#1C1917" strokeWidth="1.2" />
            <circle cx="16" cy="16" r="2" fill="#B4835A" />
          </motion.svg>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '0.12em' }}>AURELIA</div>
            <div style={{ fontSize: '10px', color: '#78716C', letterSpacing: '0.14em' }}>
              MD DERMATOLOGY &amp; LASER &bull; SOUTH DELHI
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              padding: '5px 11px',
              borderRadius: '999px',
              border: '1px solid rgba(180,131,90,0.45)',
              color: '#8C6239',
              background: '#FFFFFF',
            }}
          >
            US-FDA &bull; 4.9★ (640+)
          </span>
        </div>
      </header>

      {/* Architectural Split Hero */}
      <section
        style={{
          padding: isCompact ? '20px 18px' : '32px 40px',
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.05fr 0.95fr',
          gap: '28px',
          alignItems: 'center',
        }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.14em', color: '#B4835A' }}>
            CLINICAL AESTHETICS &bull; GK-II FLAGSHIP
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: isCompact ? '34px' : '50px',
              lineHeight: 1.02,
              fontWeight: 400,
              marginTop: '10px',
            }}
          >
            Evidence-led skin architecture,{' '}
            <span style={{ fontStyle: 'italic', color: '#9D6B43' }}>tailored</span> by MDs.
          </h1>
          <p style={{ marginTop: '12px', fontSize: '14.5px', color: '#57534E', lineHeight: 1.65, maxWidth: '48ch' }}>
            Every session starts with a 3D VISIA dermal scan. Choose your primary skin goal below
            to preview clinical downtime, US-FDA technology, and instant priority slots.
          </p>

          {/* Doctor Trust Card */}
          <div
            style={{
              marginTop: '20px',
              background: '#FFFFFF',
              border: '1px solid rgba(28, 25, 23, 0.1)',
              borderRadius: '14px',
              padding: '12px 16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 12px 28px -16px rgba(28,25,23,0.12)',
            }}
          >
            <EditorialImage
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80"
              alt="Dr. Meera Kapoor"
              fallbackGradient="#E7E0D5"
              style={{ width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0 }}
              scaleIn={false}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: '13.5px' }}>Dr. Meera Kapoor, MD (AIIMS)</div>
              <div style={{ fontSize: '11.5px', color: '#78716C', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Award size={12} color="#B4835A" /> 11+ Years &bull; 14,000+ Laser Procedures
              </div>
            </div>
          </div>
        </div>

        {/* Visual Editorial Photo Card */}
        <div
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            height: isCompact ? '220px' : '280px',
            position: 'relative',
            border: '1px solid rgba(180,131,90,0.4)',
            boxShadow: '0 24px 50px -18px rgba(28, 25, 23, 0.25)',
          }}
        >
          <EditorialImage
            key={selected.id}
            src={selected.photo}
            alt={selected.protocol}
            fallbackGradient="linear-gradient(135deg, #E7E0D5, #CBB9A4)"
            style={{ width: '100%', height: '100%' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 35%, rgba(28,25,23,0.88) 100%)',
              padding: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              color: '#F7F4EF',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#E5C687' }}>
                {selected.device}
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', marginTop: '2px' }}>
                {selected.protocol}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, fontSize: '18px', color: '#E5C687' }}>{selected.price}</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>{selected.downtime}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Concern Selector + Slot Booking & VIP Pass */}
      <section
        style={{
          padding: isCompact ? '0 18px 32px' : '0 40px 44px',
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.1fr 0.9fr',
          gap: '24px',
        }}
      >
        {/* Left: Skin Concern Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#78716C', letterSpacing: '0.1em' }}>
            1. SELECT YOUR SKIN CONCERN
          </div>
          {CONCERNS.map((c) => {
            const active = selected.id === c.id;
            return (
              <motion.div
                key={c.id}
                whileHover={{ y: -2 }}
                onClick={() => {
                  setSelected(c);
                  setPassIssued(false);
                }}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: active ? '#1C1917' : '#FFFFFF',
                  color: active ? '#F7F4EF' : '#1C1917',
                  border: `1px solid ${active ? '#B4835A' : 'rgba(28,25,23,0.1)'}`,
                  borderRadius: '14px',
                  padding: '14px 16px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                {active && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      width: '34%',
                      background: 'linear-gradient(90deg, transparent, rgba(180,131,90,0.22), transparent)',
                      pointerEvents: 'none',
                    }}
                  />
                )}
                <div>
                  <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', color: '#B4835A' }}>
                    {c.concern.toUpperCase()}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '15px', marginTop: '2px' }}>{c.protocol}</div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '4px', fontSize: '11.5px', opacity: 0.78 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Clock size={11} /> {c.downtime}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Shield size={11} /> {c.sessions}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: '#B4835A' }}>{c.price}</div>
                  <div style={{ fontSize: '11px', opacity: 0.75 }}>{c.metric}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right: Booking + VIP Boarding Pass */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '18px',
            border: '1px solid rgba(28, 25, 23, 0.1)',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.08)',
            alignSelf: 'start',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#B4835A' }}>
              2. RESERVE PRIORITY SLOT
            </span>
            <span style={{ fontSize: '11px', color: '#78716C', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Star size={12} fill="#B4835A" color="#B4835A" /> Free VISIA Scan
            </span>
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
                  background: selectedSlot === s ? 'rgba(180,131,90,0.14)' : '#FFFFFF',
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
            <span>{passIssued ? 'VIP Clinic Pass Issued ✓' : 'Generate VIP Clinic Pass'}</span>
          </button>

          <a
            href={waClinicUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '10px',
              border: '1px solid #B4835A',
              background: '#FAF9F6',
              color: '#1C1917',
              fontSize: '12.5px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <MessageCircle size={14} color="#B4835A" /> Confirm on WhatsApp
          </a>

          <div
            style={{
              background: '#1C1917',
              color: '#F7F4EF',
              borderRadius: '14px',
              padding: '14px 16px',
              border: '1px dashed #B4835A',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#B4835A', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <CheckCircle2 size={12} />
                <span>{passIssued ? 'CONFIRMED PRIORITY PASS' : 'PREVIEW PASS'}</span>
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px', marginTop: '4px' }}>{selected.protocol}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: '#D6D3D1', marginTop: '3px' }}>
                {selectedDay} &bull; {selectedSlot}
              </div>
            </div>
            <div style={{ position: 'relative', width: '52px', height: '52px', borderRadius: '10px', background: '#FFFFFF', color: '#1C1917', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
              <QrCode size={38} />
              <motion.div
                animate={{ y: [-20, 20, -20] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: '#B4835A' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
