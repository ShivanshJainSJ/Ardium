import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, FileText, Flame, Calendar, Check, X } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const CHAPTERS = [
  { id: 'c1', title: '01. Pricing High-Ticket Retainers', dur: '14:20', progress: 100 },
  { id: 'c2', title: '02. WhatsApp Funnel Scripts', dur: '18:45', progress: 64 },
  { id: 'c3', title: '03. Client Onboarding Automation', dur: '11:10', progress: 15 },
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
      {/* Top Bar */}
      <div
        style={{
          padding: '14px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px' }}>CreatorHub Pro</div>
          <div style={{ fontSize: '11px', color: '#38BDF8' }}>Cohort #09 &bull; Paid Member</div>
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
            fontSize: '11.5px',
            fontWeight: 600,
          }}
        >
          <Flame size={13} color="#F59E0B" /> 14-Day Streak
        </div>
      </div>

      {/* Scrollable Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Video Lesson Player Mockup */}
        <div
          style={{
            borderRadius: '16px',
            background: 'linear-gradient(145deg, #1E1B4B 0%, #0F172A 100%)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            padding: '16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10.5px', color: '#94A3B8' }}>
            <span>NOW PLAYING</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>{activeChap.dur}</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '6px' }}>{activeChap.title}</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '14px' }}>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              style={{
                width: '38px',
                height: '38px',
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
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: playing ? '88%' : `${activeChap.progress}%` }}
                  transition={{ duration: 1.5 }}
                  style={{ height: '100%', background: 'linear-gradient(90deg, #6366F1, #38BDF8)' }}
                />
              </div>
              <div style={{ fontSize: '10.5px', color: '#94A3B8', marginTop: '5px' }}>
                {playing ? 'Playing HD stream...' : `${activeChap.progress}% completed`}
              </div>
            </div>
          </div>
        </div>

        {/* Chapters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {CHAPTERS.map((c) => {
            const active = activeChap.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveChap(c)}
                style={{
                  padding: '10px 12px',
                  borderRadius: '11px',
                  border: `1px solid ${active ? '#6366F1' : 'rgba(148,163,184,0.14)'}`,
                  background: active ? 'rgba(99, 102, 241, 0.14)' : 'rgba(255,255,255,0.03)',
                  color: '#F8FAFC',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '12.5px', fontWeight: 500 }}>{c.title}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#94A3B8' }}>{c.dur}</span>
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
              <div style={{ fontSize: '12px', fontWeight: 600, marginTop: '6px' }}>{wb.name}</div>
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
