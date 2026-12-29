import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, ShoppingBag, Plus, Minus, Truck } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const ROAST_PROFILES = [
  {
    id: 'chikmagalur',
    name: 'Chikmagalur Velvet Dark',
    notes: 'Roasted Hazelnut, Dark Cocoa & Jaggery',
    price: 540,
    body: 92,
    acidity: 32,
    sweetness: 76,
  },
  {
    id: 'coorg-light',
    name: 'Coorg Honey Pour-Over',
    notes: 'Mandarin Peel, Cane Sugar & Jasmine',
    price: 620,
    body: 58,
    acidity: 84,
    sweetness: 88,
  },
  {
    id: 'sourdough-box',
    name: 'Morning Croissant & Loaf Box',
    notes: '24h Cultured Butter + Rosemary Sea Salt',
    price: 490,
    body: 80,
    acidity: 45,
    sweetness: 68,
  },
];

const GRINDS = ['Whole Bean', 'Pour Over', 'AeroPress', 'French Press'];

export default function ArtisanCrustDemo({ isCompact = false }: Props) {
  const [selectedRoast, setSelectedRoast] = useState(ROAST_PROFILES[0]);
  const [grind, setGrind] = useState('Pour Over');
  const [qty, setQty] = useState(2);

  const FREE_SHIPPING_AT = 999;
  const total = selectedRoast.price * qty;
  const progress = Math.min(100, Math.round((total / FREE_SHIPPING_AT) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_AT - total);

  return (
    <div
      style={{
        backgroundColor: '#14110F',
        color: '#F5EFE6',
        fontFamily: 'var(--font-body)',
        minHeight: '100%',
      }}
    >
      {/* Top Bar */}
      <header
        style={{
          padding: isCompact ? '14px 18px' : '18px 36px',
          borderBottom: '1px solid rgba(245, 239, 230, 0.12)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Flame size={20} color="#E85D2A" />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '17px' }}>
            ARTISAN CRUST
          </span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#E85D2A' }}>
          BANDRA &bull; SMALL-BATCH ROASTERY
        </span>
      </header>

      {/* Hero with Animated Rising SVG Steam Wisps */}
      <section
        style={{
          padding: isCompact ? '22px 18px' : '34px 36px',
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.05fr 0.95fr',
          gap: '26px',
          alignItems: 'center',
        }}
      >
        <div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: '#E85D2A',
              letterSpacing: '0.12em',
            }}
          >
            ROASTED EVERY TUESDAY &amp; FRIDAY
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: isCompact ? '30px' : '44px',
              lineHeight: 1.06,
              marginTop: '8px',
            }}
          >
            Wood-fired crust &amp; single-estate pour-overs.
          </h1>
          <p style={{ marginTop: '12px', fontSize: '14px', color: '#C8BEB2', lineHeight: 1.6 }}>
            Match your morning palate in 10 seconds, customize your grind, and get same-day warm
            delivery across Mumbai.
          </p>

          {/* Animated SVG Coffee + Croissant Illustration with Rising Steam */}
          <div
            style={{
              marginTop: '20px',
              background: '#1E1916',
              border: '1px solid rgba(232, 93, 42, 0.3)',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <svg width="88" height="88" viewBox="0 0 90 90" aria-hidden="true" style={{ flexShrink: 0 }}>
              {/* Rising Steam Wisps */}
              {[0, 1, 2].map((i) => (
                <motion.path
                  key={i}
                  d={`M${30 + i * 14} 38 Q${25 + i * 14} 26 ${32 + i * 14} 16`}
                  fill="none"
                  stroke="#E85D2A"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{ y: [4, -8, 4], opacity: [0.2, 0.9, 0.2] }}
                  transition={{ duration: 2.4, delay: i * 0.45, repeat: Infinity, ease: 'easeInOut' }}
                />
              ))}
              {/* Cup */}
              <path d="M22 44 L66 44 L60 72 Q58 78 44 78 Q30 78 28 72 Z" fill="#F5EFE6" />
              <path d="M65 48 Q76 48 76 58 Q76 66 63 66" fill="none" stroke="#F5EFE6" strokeWidth="3.5" />
              <ellipse cx="44" cy="44" rx="22" ry="5" fill="#E85D2A" />
            </svg>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#E85D2A' }}>
                FRESH BATCH #408
              </div>
              <div style={{ fontWeight: 700, fontSize: '16px', marginTop: '3px' }}>
                {selectedRoast.name}
              </div>
              <div style={{ fontSize: '12.5px', color: '#C8BEB2', marginTop: '2px' }}>
                {selectedRoast.notes}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Flavor & Roast Matchmaker + Box Builder */}
        <div
          style={{
            background: '#1C1714',
            borderRadius: '18px',
            border: '1px solid rgba(245, 239, 230, 0.14)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#E85D2A', marginBottom: '8px' }}>
              1. PICK ROAST OR BAKERY BOX
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ROAST_PROFILES.map((r) => {
                const active = selectedRoast.id === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRoast(r)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: `1px solid ${active ? '#E85D2A' : 'rgba(245,239,230,0.12)'}`,
                      background: active ? 'rgba(232,93,42,0.14)' : 'rgba(255,255,255,0.03)',
                      color: '#F5EFE6',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontSize: '13.5px', fontWeight: 600 }}>{r.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: '#E85D2A' }}>
                      ₹{r.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Body / Acidity / Sweetness Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { label: 'Body', val: selectedRoast.body },
              { label: 'Acidity', val: selectedRoast.acidity },
              { label: 'Sweetness', val: selectedRoast.sweetness },
            ].map((bar) => (
              <div key={bar.label} style={{ display: 'grid', gridTemplateColumns: '76px 1fr 34px', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '11.5px', color: '#C8BEB2' }}>{bar.label}</span>
                <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(245,239,230,0.12)', overflow: 'hidden' }}>
                  <motion.div
                    animate={{ width: `${bar.val}%` }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                    style={{ height: '100%', background: '#E85D2A', borderRadius: '999px' }}
                  />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textAlign: 'right' }}>
                  {bar.val}%
                </span>
              </div>
            ))}
          </div>

          {/* Grind Selector */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#C8BEB2', marginBottom: '6px' }}>
              2. GRIND STYLE
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {GRINDS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrind(g)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    border: `1px solid ${grind === g ? '#E85D2A' : 'rgba(245,239,230,0.14)'}`,
                    background: grind === g ? '#E85D2A' : 'transparent',
                    color: '#F5EFE6',
                    fontSize: '11.5px',
                    cursor: 'pointer',
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Free-Shipping Progress Bar */}
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', marginBottom: '7px' }}>
              <Truck size={14} color="#E85D2A" />
              <span>
                {remaining === 0
                  ? 'Unlocked: Free Express Roastery Delivery!'
                  : `Add ₹${remaining} more for Free Express Delivery`}
              </span>
            </div>
            <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(245,239,230,0.12)', overflow: 'hidden' }}>
              <motion.div
                animate={{ width: `${progress}%` }}
                style={{ height: '100%', background: remaining === 0 ? '#22C55E' : '#E85D2A' }}
              />
            </div>
          </div>

          {/* Qty & Instant Order Summary */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', border: '1px solid rgba(245,239,230,0.2)', borderRadius: '10px', padding: '6px 10px' }}>
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', color: '#F5EFE6', cursor: 'pointer' }}>
                <Minus size={14} />
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} style={{ background: 'none', border: 'none', color: '#F5EFE6', cursor: 'pointer' }}>
                <Plus size={14} />
              </button>
            </div>

            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ fontSize: '11px', color: '#C8BEB2' }}>{grind} &bull; {qty}x</div>
              <div style={{ fontWeight: 700, fontSize: '18px', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShoppingBag size={16} /> ₹{total.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
