import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, FileText, Flame, Calendar, Check, X, Wifi, Battery } from 'lucide-react';
import EditorialImage from './EditorialImage';

interface Props {
  isCompact?: boolean;
}

const CHAPTERS = [
  {
    id: 'c1',
    title: '01. Pricing High-Ticket Retainers',
    dur: '14:20',
    progress: 100,
    cover: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c2',
    title: '02. WhatsApp Funnel Scripts',
    dur: '18:45',
    progress: 64,
    cover: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c3',
    title: '03. Client Onboarding Automation',
    dur: '11:10',
    progress: 15,
    cover: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80',
  },
];

export default function CreatorHubDemo({ isCompact = false }: Props) {
  const [activeChap, setActiveChap] = useState(CHAPTERS[1]);
  const [playing, setPlaying] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const phoneUI = (
    <div
      style={{
        background: '#0B0F19',
        color: '#F8FAFC',
        fontFamily: 'var(--font-body)',
        display: 'flex',
        flexDirection: 'column',
        height: isCompact ? '100%' : '680px',
        minHeight: '580px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Status Bar */}
      <div
        style={{
          padding: '7px 16px 2px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          fontWeight: 600,
          color: '#CBD5E1',
        }}
      >
        <span>9:41</span>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Wifi size={12} />
          <Battery size={14} />
        </div>
      </div>

      {/* Top Bar with Mentor Avatar */}
      <div
        style={{
          padding: '8px 16px 12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <EditorialImage
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
            alt="Arjun Mehta"
            fallbackGradient="#312E81"
            style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1.5px solid #38BDF8', flexShrink: 0 }}
            scaleIn={false}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: '14px' }}>CreatorHub Pro</div>
            <div style={{ fontSize: '10.5px', color: '#38BDF8' }}>Arjun Mehta &bull; 12K+ Students</div>
          </div>
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '5px 10px',
            borderRadius: '999px',
            background: 'rgba(99, 102, 241, 0.2)',
            border: '1px solid rgba(99, 102, 241, 0.45)',
            fontSize: '11px',
            fontWeight: 600,
          }}
        >
          <Flame size={13} color="#F59E0B" /> 14d
        </div>
      </div>

      {/* Scrollable Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Video Lesson Player with Real Cover Frame */}
        <div
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            background: '#111827',
          }}
        >
          <div style={{ position: 'relative', height: '132px' }}>
            <EditorialImage
              key={activeChap.id}
              src={activeChap.cover}
              alt={activeChap.title}
              fallbackGradient="linear-gradient(145deg, #1E1B4B, #0F172A)"
              style={{ width: '100%', height: '100%' }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(11,15,25,0.2) 0%, rgba(11,15,25,0.88) 100%)',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#E2E8F0' }}>
                <span>HD LESSON</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{activeChap.dur}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '14.5px' }}>{activeChap.title}</div>
            </div>
          </div>

          <div style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: 'none',
                background: 'linear-gradient(135deg, #6366F1, #38BDF8)',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: playing ? '88%' : `${activeChap.progress}%` }}
                  transition={{ duration: 1.4 }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, #6366F1, #38BDF8)' }}
                />
              </div>
              <div style={{ fontSize: '10.5px', color: '#94A3B8', marginTop: '4px' }}>
                {playing ? 'Playing 1080p stream...' : `${activeChap.progress}% completed`}
              </div>
            </div>
          </div>
        </div>

        {/* Chapters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {CHAPTERS.map((c) => {
            const active = activeChap.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveChap(c)}
                style={{
                  padding: '9px 12px',
                  borderRadius: '11px',
                  border: `1px solid ${active ? '#6366F1' : 'rgba(148,163,184,0.14)'}`,
                  background: active ? 'rgba(99, 102, 241, 0.16)' : 'rgba(255,255,255,0.03)',
                  color: '#F8FAFC',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: 500 }}>{c.title}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8' }}>{c.dur}</span>
              </button>
            );
          })}
        </div>

        {/* Downloadable PDF Workbooks */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {[
            { id: 'wb1', name: 'Pricing Deck.pdf', size: '2.4 MB' },
            { id: 'wb2', name: 'CRM Notion.pdf', size: '1.8 MB' },
          ].map((wb) => (
            <button
              key={wb.id}
              type="button"
              onClick={() => setDownloadedId(wb.id)}
              style={{
                padding: '10px',
                borderRadius: '11px',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                background: 'rgba(15, 23, 42, 0.8)',
                color: '#F8FAFC',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <FileText size={15} color="#38BDF8" />
              <div style={{ fontSize: '12px', fontWeight: 600, marginTop: '5px' }}>{wb.name}</div>
              <div style={{ fontSize: '10.5px', color: downloadedId === wb.id ? '#34D399' : '#94A3B8' }}>
                {downloadedId === wb.id ? 'Saved offline ✓' : wb.size}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 1-Tap Book 1:1 Mentorship Footer */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(148,163,184,0.14)' }}>
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          style={{
            width: '100%',
            padding: '11px',
            borderRadius: '11px',
            border: 'none',
            background: 'linear-gradient(135deg, #6366F1, #38BDF8)',
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '7px',
          }}
        >
          <Calendar size={15} />
          <span>{bookedSlot ? `1:1 Booked (${bookedSlot})` : 'Book 1:1 Mentorship'}</span>
        </button>
      </div>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {sheetOpen && (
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
              background: '#111827',
              borderTop: '1px solid #38BDF8',
              borderRadius: '18px 18px 0 0',
              padding: '18px',
              zIndex: 25,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontWeight: 700, fontSize: '14px' }}>Pick 1:1 Review Slot</span>
              <button type="button" onClick={() => setSheetOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {['Fri 6:00 PM', 'Sat 11:00 AM', 'Sat 4:30 PM', 'Sun 10:00 AM'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setBookedSlot(s);
                    setSheetOpen(false);
                  }}
                  style={{
                    padding: '9px',
                    borderRadius: '9px',
                    border: '1px solid rgba(56,189,248,0.35)',
                    background: bookedSlot === s ? '#6366F1' : 'rgba(255,255,255,0.05)',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                  }}
                >
                  {bookedSlot === s && <Check size={12} />} {s}
                </button>
              ))}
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
        background: 'radial-gradient(circle at 20% 20%, #1E1B4B, #0B0F19 70%)',
        padding: '32px',
        display: 'grid',
        gridTemplateColumns: '1fr 370px',
        gap: '36px',
        alignItems: 'center',
        minHeight: '100%',
        color: '#F8FAFC',
      }}
    >
      <div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', color: '#38BDF8' }}>
          FLUTTER CREATOR APP &bull; PAID ACCESS
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: 1.08, marginTop: '10px' }}>
          CreatorHub &amp; Coaching App
        </h2>
        <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.65, color: '#CBD5E1', maxWidth: '46ch' }}>
          Your own white-label Android &amp; iOS academy for cohorts, offline PDF workbooks, streak
          gamification, and paid 1:1 mentorship bookings.
        </p>
      </div>

      <div
        style={{
          borderRadius: '34px',
          overflow: 'hidden',
          border: '7px solid #1E293B',
          boxShadow: '0 28px 70px rgba(56, 189, 248, 0.2)',
        }}
      >
        {phoneUI}
      </div>
    </div>
  );
}
