import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon, Layers, Ruler } from 'lucide-react';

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
  },
  {
    id: 'teak',
    name: 'Fluted Burma Teak',
    ratePerSqft: 2950,
    swatch: 'linear-gradient(135deg, #854D27 0%, #5C3317 60%, #3E210D 100%)',
    spec: 'Kiln-Seasoned Acoustic Louvers',
  },
  {
    id: 'brass',
    name: 'PVD Brushed Brass',
    ratePerSqft: 4100,
    swatch: 'linear-gradient(135deg, #EAB308 0%, #CA8A04 55%, #854D0E 100%)',
    spec: '304 Stainless Inlay Trim',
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
        {/* Left: Self-Drawing SVG Floorplan */}
        <div
          style={{
            padding: isCompact ? '20px 18px' : '32px 36px',
            borderRight: isCompact ? 'none' : `1px solid ${isEvening ? 'rgba(255,255,255,0.14)' : '#E4E4E7'}`,
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', opacity: 0.65, letterSpacing: '0.1em' }}>
            ELEVATION SPEC // NORTH-EAST VAASTU AXIS
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isCompact ? '28px' : '38px',
              lineHeight: 1.08,
              marginTop: '10px',
            }}
          >
            Turnkey residences engineered to the millimetre.
          </h1>

          {/* Self-drawing SVG Floorplan */}
          <div
            style={{
              marginTop: '20px',
              border: `1px solid ${isEvening ? 'rgba(255,255,255,0.16)' : '#E4E4E7'}`,
              padding: '16px',
              background: isEvening ? 'rgba(245, 158, 11, 0.05)' : '#FAFAFA',
            }}
          >
            <svg viewBox="0 0 360 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <motion.rect
                x="16"
                y="16"
                width="328"
                height="118"
                fill="none"
                stroke={isEvening ? '#F59E0B' : '#0A0A0A'}
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
              <motion.path
                d="M140 16 L140 134 M140 74 L344 74 M240 16 L240 74"
                fill="none"
                stroke={isEvening ? '#F5EFE6' : '#0A0A0A'}
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.3, ease: 'easeInOut' }}
              />
              <text x="28" y="38" fill={isEvening ? '#F5EFE6' : '#52525B'} fontSize="9" fontFamily="monospace">
                LIVING PAVILION 24&apos;×18&apos;
              </text>
              <text x="152" y="38" fill={isEvening ? '#F5EFE6' : '#52525B'} fontSize="9" fontFamily="monospace">
                COURTYARD
              </text>
              <text x="152" y="98" fill={isEvening ? '#F5EFE6' : '#52525B'} fontSize="9" fontFamily="monospace">
                MASTER SUITE + DECK
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Material Swatch Switcher + Live Turnkey BOQ Calculator */}
        <div style={{ padding: isCompact ? '20px 18px' : '32px 36px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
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

          {/* Live BOQ & Timeline Readout */}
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
