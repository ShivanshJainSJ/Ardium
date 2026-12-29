import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ChevronDown,
  MessageCircle,
  FileDown,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import type { AuditReportData } from '../../data/auditData';
import BilingualReportPreview from './BilingualReportPreview';

interface AuditResultsDashboardProps {
  report: AuditReportData;
}

function RadialGauge({
  label,
  value,
  isAfter,
}: {
  label: string;
  value: number;
  isAfter: boolean;
}) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const strokeColor = isAfter ? '#16A34A' : value >= 58 ? '#D97706' : '#DC2626';

  return (
    <div className="audit-gauge-card">
      <svg width="96" height="96" viewBox="0 0 96 96" aria-label={`${label}: ${value} out of 100`}>
        <circle cx="48" cy="48" r={radius} fill="none" stroke="#F4F4F5" strokeWidth="8" />
        <motion.circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          transform="rotate(-90 48 48)"
        />
        <text
          x="48"
          y="53"
          textAnchor="middle"
          fill="#09090B"
          fontSize="20"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          {value}
        </text>
      </svg>
      <div>
        <div style={{ fontWeight: 700, fontSize: '14.5px', color: '#09090B' }}>{label}</div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            color: strokeColor,
            marginTop: '3px',
          }}
        >
          {value}/100 {isAfter ? '• OPTIMIZED' : '• NEEDS FIX'}
        </div>
      </div>
    </div>
  );
}

export default function AuditResultsDashboard({ report }: AuditResultsDashboardProps) {
  const [showAfter, setShowAfter] = useState(false);
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [openLeakId, setOpenLeakId] = useState<string>(report.leaks[0]?.id ?? '');

  // Unlock PDF Report form state
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('+91 ');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{ type: '' | 'success' | 'error'; msg: string }>({
    type: '',
    msg: '',
  });

  const activeScores = showAfter ? report.afterScores : report.beforeScores;

  const waPitch = `Hi Ardium! I ran the Free 111-Point Audit for ${report.url}.\n\nScores:\n- Performance: ${report.beforeScores.performance}/100\n- Security & Trust: ${report.beforeScores.security}/100\n- Mobile UX: ${report.beforeScores.mobile}/100\n- Lead Conversion: ${report.beforeScores.conversion}/100\n\nPlease send me the full bilingual (English + Hindi) PDF report and a 10-min walkthrough!`;
  const waHref = `https://wa.me/919616817576?text=${encodeURIComponent(waPitch)}`;

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState({ type: '', msg: '' });

    if (!name.trim() || !email.trim() || whatsapp.trim().length < 8) {
      setSubmitState({
        type: 'error',
        msg: 'Please enter your name, WhatsApp number, and email address.',
      });
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitState({
        type: 'error',
        msg: 'Form delivery key is not configured in this environment. Use the WhatsApp button below for instant delivery!',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `111-Point Audit PDF Request: ${report.domain}`,
          from_name: name.trim(),
          email: email.trim(),
          message: `Audited URL: ${report.url}\nWhatsApp: ${whatsapp.trim()}\nScores: Perf ${report.beforeScores.performance}, Sec ${report.beforeScores.security}, Mobile ${report.beforeScores.mobile}, Conv ${report.beforeScores.conversion}\nPreferred Language: ${lang === 'hi' ? 'Hindi + English' : 'English + Hindi'}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.success) {
        setSubmitState({
          type: 'success',
          msg: 'Request received! Your bilingual 111-point PDF report is being prepared and sent.',
        });
      } else {
        setSubmitState({
          type: 'error',
          msg: data?.message || 'Could not submit right now. Please tap Get Report on WhatsApp Now.',
        });
      }
    } catch {
      setSubmitState({
        type: 'error',
        msg: 'Network error while submitting. Please tap Get Report on WhatsApp Now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="audit-dashboard"
    >
      {/* Top Diagnostic Bar */}
      <div className="audit-dash-topbar">
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#5950FC', fontWeight: 600 }}>
            {report.source === 'live-api' ? 'LIVE API SCAN COMPLETE' : 'DIAGNOSTIC PREVIEW COMPLETE'}
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', marginTop: '2px' }}>
            {report.domain}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setShowAfter((prev) => !prev)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            borderRadius: '10px',
            border: `1px solid ${showAfter ? '#16A34A' : '#5950FC'}`,
            background: showAfter ? '#16A34A' : '#5950FC',
            color: '#FFFFFF',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <Sparkles size={15} />
          <span>{showAfter ? 'Showing After Ardium Rebuild (Reset)' : 'Preview After Ardium Rebuild'}</span>
        </button>
      </div>

      {/* 4 Animated Radial Score Gauges */}
      <div className="audit-gauges-grid">
        <RadialGauge label="Performance" value={activeScores.performance} isAfter={showAfter} />
        <RadialGauge label="Security & Trust" value={activeScores.security} isAfter={showAfter} />
        <RadialGauge label="Mobile Experience" value={activeScores.mobile} isAfter={showAfter} />
        <RadialGauge label="Lead Conversion" value={activeScores.conversion} isAfter={showAfter} />
      </div>

      {/* Bilingual Executive Summary */}
      <BilingualReportPreview
        report={report}
        lang={lang}
        onChangeLang={setLang}
        showAfter={showAfter}
      />

      {/* Top 4 Leaks Accordion + Unlock PDF Form */}
      <div className="audit-main-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: '#52525B', letterSpacing: '0.08em' }}>
            {lang === 'hi' ? 'शीर्ष 4 पहचानी गई कमियाँ (क्लिक करें)' : 'TOP 4 DETECTED LEAKS (CLICK TO EXPAND)'}
          </div>

          {report.leaks.map((leak) => {
            const isOpen = openLeakId === leak.id;
            const sevColor =
              leak.severity === 'CRITICAL' ? '#DC2626' : leak.severity === 'HIGH' ? '#D97706' : '#5950FC';

            return (
              <div key={leak.id} className="audit-leak-card">
                <button
                  type="button"
                  onClick={() => setOpenLeakId(isOpen ? '' : leak.id)}
                  className="audit-leak-trigger"
                  aria-expanded={isOpen}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <AlertTriangle size={17} color={sevColor} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            fontWeight: 700,
                            padding: '2px 7px',
                            borderRadius: '6px',
                            background: 'rgba(9, 9, 11, 0.06)',
                            color: sevColor,
                          }}
                        >
                          {leak.severity}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#71717A' }}>
                          {leak.metricLabel}
                        </span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '4px' }}>
                        {lang === 'hi' ? leak.titleHi : leak.titleEn}
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    size={18}
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '0 18px 18px',
                          borderTop: '1px solid #F4F4F5',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px',
                          paddingTop: '14px',
                          fontSize: '13.5px',
                          lineHeight: 1.55,
                        }}
                      >
                        <div>
                          <strong style={{ color: '#DC2626' }}>
                            {lang === 'hi' ? 'व्यापार पर असर: ' : 'Business Impact: '}
                          </strong>
                          <span style={{ color: '#3F3F46' }}>
                            {lang === 'hi' ? leak.impactHi : leak.impactEn}
                          </span>
                        </div>
                        <div
                          style={{
                            background: 'rgba(89, 80, 252, 0.08)',
                            border: '1px solid rgba(89, 80, 252, 0.22)',
                            borderRadius: '10px',
                            padding: '10px 12px',
                          }}
                        >
                          <strong style={{ color: '#5950FC' }}>
                            {lang === 'hi' ? 'Ardium समाधान: ' : 'Ardium Fix: '}
                          </strong>
                          <span style={{ color: '#09090B' }}>
                            {lang === 'hi' ? leak.fixHi : leak.fixEn}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Unlock Full 111-Point PDF Report CTA Card */}
        <div className="audit-unlock-card">
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#5950FC', fontWeight: 600 }}>
              FULL 111-POINT PDF + 10-MIN WALKTHROUGH
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', marginTop: '4px' }}>
              Unlock Complete Bilingual PDF Report
            </h3>
            <p style={{ fontSize: '13.5px', color: '#52525B', marginTop: '4px' }}>
              Get every check, waterfall screenshot, and English + हिन्दी action plan for{' '}
              <strong>{report.domain}</strong>.
            </p>
          </div>

          <form onSubmit={handleUnlockSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="text"
              className="audit-input"
              placeholder="Your Name"
              aria-label="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="tel"
              className="audit-input"
              placeholder="+91 98XXXXXXXX"
              aria-label="WhatsApp Number"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            <input
              type="email"
              className="audit-input"
              placeholder="you@company.com"
              aria-label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                border: 'none',
                background: '#09090B',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <FileDown size={16} />
              <span>{submitting ? 'Sending...' : 'Email Me the 111-Point PDF'}</span>
            </button>
          </form>

          {submitState.msg && (
            <div
              style={{
                fontSize: '12.5px',
                padding: '10px 12px',
                borderRadius: '10px',
                background: submitState.type === 'success' ? '#ECFDF5' : '#FEF2F2',
                color: submitState.type === 'success' ? '#065F46' : '#991B1B',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '7px',
              }}
            >
              {submitState.type === 'success' && <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: '2px' }} />}
              <span>{submitState.msg}</span>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11.5px', color: '#71717A' }}>
            <span style={{ flex: 1, height: '1px', background: '#E4E4E7' }} />
            <span>OR INSTANTLY</span>
            <span style={{ flex: 1, height: '1px', background: '#E4E4E7' }} />
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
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
            <span>Get Report on WhatsApp Now</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
