import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, Layers, Ruler } from 'lucide-react';
import EditorialImage from './EditorialImage';

interface Props {
  isCompact?: boolean;
}

const MATERIALS = [
  {
    id: 'statuario',
    name: 'Statuario Marble',
    ratePerSqft: 3450,
    swatch: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)',
    spec: '20mm Bookmatched Italian Slab',
    photo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'teak',
    name: 'Fluted Burma Teak',
    ratePerSqft: 2950,
    swatch: 'linear-gradient(135deg, #854D27 0%, #5C3317 60%, #3E210D 100%)',
    spec: 'Kiln-Seasoned Acoustic Louvers',
    photo: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'brass',
    name: 'PVD Brushed Brass',
    ratePerSqft: 4100,
    swatch: 'linear-gradient(135deg, #EAB308 0%, #CA8A04 55%, #854D0E 100%)',
    spec: '304 Stainless Inlay Trim',
    photo: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=85',
  },
];

export default function FormVaastuDemo({ isCompact = false }: Props) {
  const [lighting, setLighting] = useState<'day' | 'evening'>('day');
  const [material, setMaterial] = useState(MATERIALS[0]);
  const [areaSqft, setAreaSqft] = useState(2800);

  const isEvening = lighting === 'evening';
  const boqTotal = areaSqft * material.ratePerSqft;
  const weeks = Math.round(14 + areaSqft / 450);

  return (
    <div
      style={{
        backgroundColor: isEvening ? '#12100E' : '#FFFFFF',
        color: isEvening ? '#F5EFE6' : '#0A0A0A',
        fontFamily: 'var(--font-body)',
        minHeight: '100%',
        transition: 'background-color 0.45s ease, color 0.45s ease',
      }}
    >
      {/* Swiss Grid Header */}
      <header
        style={{
          padding: isCompact ? '14px 18px' : '18px 36px',
          borderBottom: `1px solid ${isEvening ? 'rgba(255,255,255,0.14)' : '#E4E4E7'}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.16em' }}>
            FORM &amp; VAASTU
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.65, marginLeft: '10px' }}>
            BENGALURU / GURUGRAM
          </span>
        </div>

        {/* 5600K Daylight vs 2700K Evening Toggle */}
        <div
          style={{
            display: 'inline-flex',
            padding: '3px',
            borderRadius: '8px',
            border: `1px solid ${isEvening ? 'rgba(255,255,255,0.18)' : '#E4E4E7'}`,
            background: isEvening ? '#1E1B18' : '#F4F4F5',
          }}
        >
          <button
            type="button"
            onClick={() => setLighting('day')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '5px 10px',
              borderRadius: '6px',
              border: 'none',
              background: !isEvening ? '#0A0A0A' : 'transparent',
              color: !isEvening ? '#FFFFFF' : '#A1A1AA',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            <Sun size={12} /> 5600K
          </button>
          <button
            type="button"
            onClick={() => setLighting('evening')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '5px 10px',
              borderRadius: '6px',
              border: 'none',
              background: isEvening ? '#F59E0B' : 'transparent',
              color: isEvening ? '#0A0A0A' : '#52525B',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            <Moon size={12} /> 2700K
          </button>
        </div>
      </header>

      {/* Main Swiss Architectural Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.1fr 0.9fr',
          borderBottom: `1px solid ${isEvening ? 'rgba(255,255,255,0.14)' : '#E4E4E7'}`,
        }}
      >
        {/* Left: Real Travertine/Timber Architecture Photo + Self-Drawing SVG Floorplan */}
        <div
          style={{
            padding: isCompact ? '20px 18px' : '28px 36px',
            borderRight: isCompact ? 'none' : `1px solid ${isEvening ? 'rgba(255,255,255,0.14)' : '#E4E4E7'}`,
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.65, letterSpacing: '0.1em' }}>
            ELEVATION SPEC // NORTH-EAST VAASTU AXIS
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isCompact ? '28px' : '36px',
              lineHeight: 1.08,
              marginTop: '8px',
            }}
          >
            Turnkey residences engineered to the millimetre.
          </h1>

          {/* Architectural Photography with 5600K/2700K Color Temperature Filter */}
          <div
            style={{
              marginTop: '16px',
              height: isCompact ? '170px' : '210px',
              position: 'relative',
              border: `1px solid ${isEvening ? 'rgba(255,255,255,0.16)' : '#E4E4E7'}`,
              filter: isEvening ? 'sepia(0.28) brightness(0.86)' : 'none',
              transition: 'filter 0.45s ease',
            }}
          >
            <EditorialImage
              key={material.id}
              src={material.photo}
              alt={material.name}
              fallbackGradient="linear-gradient(135deg, #E4E4E7, #A1A1AA)"
              style={{ width: '100%', height: '100%' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                background: 'rgba(10,10,10,0.72)',
                backdropFilter: 'blur(8px)',
                color: '#FFFFFF',
                padding: '4px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
              }}
            >
              {material.name.toUpperCase()} &bull; {isEvening ? '2700K WARM' : '5600K DAYLIGHT'}
            </div>
          </div>

          {/* Self-drawing SVG Floorplan */}
          <div
            style={{
              marginTop: '14px',
              border: `1px solid ${isEvening ? 'rgba(255,255,255,0.16)' : '#E4E4E7'}`,
              padding: '12px',
              background: isEvening ? 'rgba(245, 158, 11, 0.05)' : '#FAFAFA',
            }}
          >
            <svg viewBox="0 0 360 120" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <motion.rect
                x="14"
                y="12"
                width="332"
                height="96"
                fill="none"
                stroke={isEvening ? '#F59E0B' : '#0A0A0A'}
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
              />
              <motion.path
                d="M140 12 L140 108 M140 60 L346 60 M240 12 L240 60"
                fill="none"
                stroke={isEvening ? '#F5EFE6' : '#0A0A0A'}
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, delay: 0.25, ease: 'easeInOut' }}
              />
              <text x="26" y="34" fill={isEvening ? '#F5EFE6' : '#52525B'} fontSize="9" fontFamily="monospace">
                LIVING PAVILION 24&apos;×18&apos;
              </text>
              <text x="152" y="34" fill={isEvening ? '#F5EFE6' : '#52525B'} fontSize="9" fontFamily="monospace">
                COURTYARD
              </text>
              <text x="152" y="84" fill={isEvening ? '#F5EFE6' : '#52525B'} fontSize="9" fontFamily="monospace">
                MASTER SUITE + DECK
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Sticky Material Swatch Switcher + Live Turnkey BOQ Calculator */}
        <div style={{ padding: isCompact ? '20px 18px' : '28px 36px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.7 }}>
              <Layers size={13} /> PRIMARY FINISH PALETTE
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginTop: '10px' }}>
              {MATERIALS.map((m) => {
                const active = material.id === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMaterial(m)}
                    style={{
                      padding: '8px',
                      border: `1.5px solid ${active ? (isEvening ? '#F59E0B' : '#0A0A0A') : (isEvening ? 'rgba(255,255,255,0.14)' : '#E4E4E7')}`,
                      background: 'transparent',
                      color: 'inherit',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ height: '32px', background: m.swatch, marginBottom: '6px', border: '1px solid rgba(0,0,0,0.08)' }} />
                    <div style={{ fontSize: '11.5px', fontWeight: 600 }}>{m.name}</div>
                  </button>
                );
              })}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', opacity: 0.72, marginTop: '8px' }}>
              SPEC: {material.spec} (₹{material.ratePerSqft}/sq.ft)
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '11px', marginBottom: '6px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Ruler size={13} /> BUILT-UP AREA
              </span>
              <span>{areaSqft.toLocaleString('en-IN')} SQ.FT</span>
            </div>
            <input
              type="range"
              min={1200}
              max={6500}
              step={100}
              value={areaSqft}
              onChange={(e) => setAreaSqft(Number(e.target.value))}
              style={{ width: '100%', accentColor: isEvening ? '#F59E0B' : '#0A0A0A' }}
            />
          </div>

          <div
            style={{
              border: `1px solid ${isEvening ? 'rgba(255,255,255,0.18)' : '#0A0A0A'}`,
              padding: '16px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', opacity: 0.65 }}>
                EST. TURNKEY BOQ
              </div>
              <motion.div
                key={boqTotal}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, marginTop: '4px' }}
              >
                ₹{(boqTotal / 100000).toFixed(1)}L
              </motion.div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', opacity: 0.65 }}>
                HANDOVER TIMELINE
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>
                {weeks} Weeks
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
