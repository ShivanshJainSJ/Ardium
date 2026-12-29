import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const BRANDS = [
  {
    id: 'wellness',
    label: 'Luxury Wellness',
    name: 'PRANA AYURVEDA',
    tagline: 'Botanical Rituals & Clinical Calm',
    headingFont: 'var(--font-serif)',
    bg: '#F4F1EA',
    surface: '#FFFFFF',
    ink: '#1C2B24',
    accent: '#8B6F47',
    swatches: ['#1C2B24', '#8B6F47', '#F4F1EA', '#D9CFC1'],
    postHeadline: 'Cold-Pressed Ashwagandha Elixir',
  },
  {
    id: 'saas',
    label: 'Modern Tech SaaS',
    name: 'KINETIX CLOUD',
    tagline: 'Sub-Millisecond Edge Telemetry',
    headingFont: 'var(--font-display)',
    bg: '#09090B',
    surface: '#18181B',
    ink: '#FAFAFA',
    accent: '#5950FC',
    swatches: ['#09090B', '#5950FC', '#A7A2FF', '#27272A'],
    postHeadline: 'Deploy Global Workers in 12s',
  },
  {
    id: 'food',
    label: 'Artisanal Food',
    name: 'NIZAM BAKEHOUSE',
    tagline: 'Stone-Milled Sourdough & Chai',
    headingFont: 'var(--font-serif)',
    bg: '#FFF8F0',
    surface: '#FFFFFF',
    ink: '#3B1E0E',
    accent: '#D95D39',
    swatches: ['#3B1E0E', '#D95D39', '#F4A261', '#FFF8F0'],
    postHeadline: 'Weekend Cardamom Brioche Drop',
  },
];

export default function BrandKitGeneratorDemo({ isCompact = false }: Props) {
  const [brand, setBrand] = useState(BRANDS[0]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // ignore
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div
      style={{
        background: brand.bg,
        color: brand.ink,
        fontFamily: 'var(--font-body)',
        padding: isCompact ? '18px' : '32px',
        minHeight: '100%',
        transition: 'background-color 0.35s ease, color 0.35s ease',
        position: 'relative',
      }}
    >
      {/* Toast */}
      <AnimatePresence>
        {copiedHex && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            style={{
              position: 'fixed',
              top: '72px',
              right: '24px',
              zIndex: 50,
              background: '#09090B',
              color: '#FAFAFA',
              padding: '8px 14px',
              borderRadius: '999px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 10px 24px rgba(0,0,0,0.25)',
            }}
          >
            <Check size={13} color="#4ADE80" /> Copied {copiedHex}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Theme Switcher Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: brand.accent, letterSpacing: '0.1em' }}>
            BRAND IDENTITY &amp; STYLE SYSTEM
          </span>
          <h2 style={{ fontFamily: brand.headingFont, fontSize: isCompact ? '26px' : '34px', marginTop: '4px' }}>
            {brand.name}
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {BRANDS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBrand(b)}
              style={{
                padding: '7px 13px',
                borderRadius: '999px',
                border: `1px solid ${brand.id === b.id ? brand.accent : 'rgba(128,128,128,0.3)'}`,
                background: brand.id === b.id ? brand.accent : brand.surface,
                color: brand.id === b.id ? '#FFFFFF' : brand.ink,
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Guideline Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: isCompact ? '1fr' : '1fr 1fr', gap: '18px' }}>
        {/* Left: Swatches + Typography */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: brand.surface, borderRadius: '14px', padding: '18px', border: '1px solid rgba(128,128,128,0.2)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.7, marginBottom: '12px' }}>
              COLOR TOKENS (CLICK TO COPY)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {brand.swatches.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => copyHex(hex)}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(128,128,128,0.22)',
                    borderRadius: '10px',
                    padding: '6px',
                    cursor: 'pointer',
                    color: brand.ink,
                    textAlign: 'left',
                  }}
                >
                  <div style={{ height: '42px', borderRadius: '7px', background: hex, border: '1px solid rgba(128,128,128,0.18)' }} />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', marginTop: '6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span>{hex}</span>
                    <Copy size={10} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ background: brand.surface, borderRadius: '14px', padding: '18px', border: '1px solid rgba(128,128,128,0.2)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.7 }}>
              TYPOGRAPHY PAIRING
            </div>
            <div style={{ fontFamily: brand.headingFont, fontSize: '28px', marginTop: '8px', lineHeight: 1.15 }}>
              Aa Bb Cc — {brand.tagline}
            </div>
            <div style={{ fontSize: '13px', opacity: 0.75, marginTop: '8px' }}>
              Body: DM Sans 16px / 1.6 &bull; Metadata: JetBrains Mono 11px
            </div>
          </div>
        </div>

        {/* Right: Logo Construction Grid + Social Post Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: brand.surface, borderRadius: '14px', padding: '18px', border: '1px solid rgba(128,128,128,0.2)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.7, marginBottom: '10px' }}>
              LOGO CONSTRUCTION GRID
            </div>
            <svg viewBox="0 0 280 96" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <line x1="0" y1="48" x2="280" y2="48" stroke={brand.accent} strokeOpacity="0.28" strokeDasharray="3 3" />
              <line x1="140" y1="0" x2="140" y2="96" stroke={brand.accent} strokeOpacity="0.28" strokeDasharray="3 3" />
              <circle cx="140" cy="48" r="30" fill="none" stroke={brand.accent} strokeWidth="1.5" />
              <rect x="116" y="24" width="48" height="48" fill="none" stroke={brand.ink} strokeOpacity="0.35" strokeWidth="1" />
              <polygon points="140,26 160,64 120,64" fill={brand.accent} fillOpacity="0.85" />
            </svg>
          </div>

          <div
            style={{
              background: brand.accent,
              color: '#FFFFFF',
              borderRadius: '14px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '118px',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', opacity: 0.85 }}>
              INSTAGRAM STORY / POST TEMPLATE
            </span>
            <div style={{ fontFamily: brand.headingFont, fontSize: '22px', marginTop: '8px' }}>
              {brand.postHeadline}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
