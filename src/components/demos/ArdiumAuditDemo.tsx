import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Languages, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const COPY = {
  en: {
    badge: 'ARDIUM DIAGNOSTIC REPORT • REDACTED CLIENT',
    title: 'Website Speed, SEO & Security Audit',
    beforeLabel: 'Before Ardium',
    afterLabel: 'After Ardium',
    metrics: [
      { label: 'Performance', before: 42, after: 96 },
      { label: 'Local SEO', before: 51, after: 98 },
      { label: 'Security', before: 38, after: 100 },
    ],
    findingsTitle: 'Critical Findings & Fixes',
    findings: [
      {
        issue: '4.8s Mobile LCP — Uncompressed hero PNGs blocking first paint',
        fix: 'Converted to inline SVG + WebP pipeline; LCP dropped to 0.9s',
      },
      {
        issue: 'Missing LocalBusiness Schema & broken WhatsApp deep-link',
        fix: 'Added JSON-LD schema + pre-filled WhatsApp lead routing',
      },
      {
        issue: 'Exposed /wp-json user endpoints & missing CSP headers',
        fix: 'Hardened Cloudflare edge rules & strict HSTS/CSP headers',
      },
    ],
  },
  hi: {
    badge: 'ARDIUM ऑडिट रिपोर्ट • गोपनीय क्लाइंट',
    title: 'वेबसाइट स्पीड, SEO और सुरक्षा ऑडिट',
    beforeLabel: 'Ardium से पहले',
    afterLabel: 'Ardium के बाद',
    metrics: [
      { label: 'परफॉर्मेंस', before: 42, after: 96 },
      { label: 'लोकल SEO', before: 51, after: 98 },
      { label: 'सुरक्षा', before: 38, after: 100 },
    ],
    findingsTitle: 'मुख्य कमियाँ और समाधान',
    findings: [
      {
        issue: '4.8 सेकंड मोबाइल लोडिंग — भारी इमेज से ग्राहक वापस जा रहे थे',
        fix: 'SVG और हल्के मीडिया से लोडिंग समय 0.9 सेकंड किया गया',
      },
      {
        issue: 'Google मैप्स स्कीमा गायब था और WhatsApp लिंक काम नहीं कर रहा था',
        fix: 'सही JSON-LD स्कीमा और 1-क्लिक WhatsApp बुकिंग जोड़ी गई',
      },
      {
        issue: 'एडमिन एंडपॉइंट खुला था और सुरक्षा हेडर मौजूद नहीं थे',
        fix: 'Cloudflare सुरक्षा नियम और सख्त SSL/CSP हेडर लागू किए गए',
      },
    ],
  },
};

export default function ArdiumAuditDemo({ isCompact = false }: Props) {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [mode, setMode] = useState<'before' | 'after'>('after');

  const t = COPY[lang];
  const isAfter = mode === 'after';

  return (
    <div
      style={{
        background: '#09090B',
        color: '#FAFAFA',
        fontFamily: 'var(--font-body)',
        padding: isCompact ? '18px' : '32px',
        minHeight: '100%',
      }}
    >
      {/* Top Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          paddingBottom: '18px',
          borderBottom: '1px solid #27272A',
        }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#A7A2FF', letterSpacing: '0.1em' }}>
            {t.badge}
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: isCompact ? '22px' : '28px', marginTop: '4px' }}>
            {t.title}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 12px',
              borderRadius: '9px',
              border: '1px solid #3F3F46',
              background: '#18181B',
              color: '#FAFAFA',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Languages size={14} color="#A7A2FF" />
            <span>{lang === 'en' ? 'Switch to हिन्दी' : 'Switch to English'}</span>
          </button>

          {/* Before vs After Toggle */}
          <div style={{ display: 'inline-flex', padding: '3px', borderRadius: '9px', background: '#18181B', border: '1px solid #27272A' }}>
            {(['before', 'after'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={{
                  padding: '5px 11px',
                  borderRadius: '7px',
                  border: 'none',
                  background: mode === m ? '#5950FC' : 'transparent',
                  color: mode === m ? '#FFFFFF' : '#A1A1AA',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {m === 'before' ? t.beforeLabel : t.afterLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Radial Score Gauges */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : 'repeat(3, 1fr)',
          gap: '16px',
          marginTop: '22px',
        }}
      >
        {t.metrics.map((metric) => {
          const val = isAfter ? metric.after : metric.before;
          const color = isAfter ? '#4ADE80' : '#F87171';
          const radius = 36;
          const circ = 2 * Math.PI * radius;
          const offset = circ - (val / 100) * circ;

          return (
            <div
              key={metric.label}
              style={{
                background: '#18181B',
                border: '1px solid #27272A',
                borderRadius: '14px',
                padding: '18px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              <svg width="88" height="88" viewBox="0 0 88 88" style={{ flexShrink: 0 }}>
                <circle cx="44" cy="44" r={radius} fill="none" stroke="#27272A" strokeWidth="7" />
                <motion.circle
                  cx="44"
                  cy="44"
                  r={radius}
                  fill="none"
                  stroke={color}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  transform="rotate(-90 44 44)"
                />
                <text
                  x="44"
                  y="49"
                  textAnchor="middle"
                  fill="#FAFAFA"
                  fontSize="18"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {val}
                </text>
              </svg>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>{metric.label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color, marginTop: '4px' }}>
                  {isAfter ? 'OPTIMIZED ✓' : 'CRITICAL LEAK'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Findings List */}
      <div style={{ marginTop: '24px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#A1A1AA', marginBottom: '10px' }}>
          {t.findingsTitle}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {t.findings.map((f, idx) => (
            <div
              key={idx}
              style={{
                background: '#18181B',
                border: `1px solid ${isAfter ? 'rgba(74, 222, 128, 0.3)' : 'rgba(248, 113, 113, 0.3)'}`,
                borderRadius: '12px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              {isAfter ? (
                <CheckCircle2 size={18} color="#4ADE80" style={{ flexShrink: 0, marginTop: '2px' }} />
              ) : (
                <ShieldAlert size={18} color="#F87171" style={{ flexShrink: 0, marginTop: '2px' }} />
              )}
              <div style={{ fontSize: '13.5px', lineHeight: 1.55 }}>
                {isAfter ? f.fix : f.issue}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
