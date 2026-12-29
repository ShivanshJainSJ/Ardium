import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Search, MapPin, Tag, Plus, Minus, Bell, Navigation, Wifi, Battery, Zap } from 'lucide-react';
import EditorialImage from './EditorialImage';

interface Props {
  isCompact?: boolean;
}

const CATEGORIES = ['All', 'Fresh Dairy', 'Artisan Bakery', 'Snacks'];

const ITEMS = [
  {
    id: 'milk',
    name: 'A2 Gir Cow Milk',
    unit: '1 Litre Bottle',
    cat: 'Fresh Dairy',
    price: 92,
    time: '8m',
    photo: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'atta',
    name: 'Sourdough Loaf',
    unit: '450g Fresh',
    cat: 'Artisan Bakery',
    price: 210,
    time: '10m',
    photo: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'paneer',
    name: 'Malai Paneer',
    unit: '200g Pack',
    cat: 'Fresh Dairy',
    price: 98,
    time: '8m',
    photo: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'makhana',
    name: 'Peri-Peri Makhana',
    unit: '90g Jar',
    cat: 'Snacks',
    price: 115,
    time: '10m',
    photo: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=400&q=80',
  },
];

export default function QuickBiteKiranaDemo({ isCompact = false }: Props) {
  const [tab, setTab] = useState<'Home' | 'Browse' | 'Track' | 'Offers'>('Home');
  const [cat, setCat] = useState('All');
  const [quantities, setQuantities] = useState<Record<string, number>>({ milk: 1, atta: 1 });
  const [toast, setToast] = useState<string | null>(null);
  const [riderPct, setRiderPct] = useState(68);

  const visibleItems = cat === 'All' ? ITEMS : ITEMS.filter((i) => i.cat === cat);

  const updateQty = (item: (typeof ITEMS)[0], delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[item.id] || 0) + delta);
      if (delta > 0) {
        setToast(`Added ${item.name} • ETA ${item.time}`);
        setTimeout(() => setToast(null), 1800);
      }
      return { ...prev, [item.id]: next };
    });
  };

  const totalCount = Object.values(quantities).reduce((a, b) => a + b, 0);
  const totalAmount = ITEMS.reduce((sum, item) => sum + (quantities[item.id] || 0) * item.price, 0);

  const phoneContent = (
    <div
      style={{
        background: '#F8FAFC',
        color: '#0F172A',
        fontFamily: 'var(--font-body)',
        display: 'flex',
        flexDirection: 'column',
        height: isCompact ? '100%' : '680px',
        minHeight: '590px',
        position: 'relative',
      }}
    >
      {/* Dynamic Island + Status Bar */}
      <div
        style={{
          background: '#064E3B',
          color: '#FFFFFF',
          padding: '8px 18px 4px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          fontWeight: 600,
        }}
      >
        <span>9:41</span>
        <div style={{ width: '74px', height: '18px', borderRadius: '999px', background: '#022C22', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontSize: '9px', color: '#34D399' }}>
          <Zap size={9} fill="#34D399" /> 9 MINS
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
          <Wifi size={12} />
          <Battery size={14} />
        </div>
      </div>

      {/* Location Header */}
      <div
        style={{
          background: 'linear-gradient(180deg, #064E3B 0%, #047857 100%)',
          color: '#FFFFFF',
          padding: '8px 16px 14px',
          borderRadius: '0 0 22px 22px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '10px', opacity: 0.8, letterSpacing: '0.08em' }}>HOME &bull; SECTOR 56</div>
            <div style={{ fontWeight: 700, fontSize: '14.5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={13} color="#34D399" /> Gurugram, HR
            </div>
          </div>
          <div style={{ padding: '6px 11px', borderRadius: '999px', background: 'rgba(255,255,255,0.14)', fontSize: '11px', fontWeight: 600 }}>
            ₹0 Delivery
          </div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            style={{
              position: 'absolute',
              top: '94px',
              left: '14px',
              right: '14px',
              zIndex: 25,
              background: '#0F172A',
              color: '#ECFDF5',
              padding: '9px 12px',
              borderRadius: '12px',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 14px 28px rgba(0,0,0,0.22)',
            }}
          >
            <Bell size={14} color="#34D399" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scrollable Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 86px' }}>
        {tab === 'Track' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontWeight: 700, fontSize: '16px' }}>Live Rider GPS</div>
            <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '16px' }}>
              <svg viewBox="0 0 300 130" style={{ width: '100%', height: 'auto' }}>
                <path d="M20 100 Q90 25 160 72 T280 32" fill="none" stroke="#D1FAE5" strokeWidth="7" strokeLinecap="round" />
                <motion.path
                  d="M20 100 Q90 25 160 72 T280 32"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.2 }}
                  animate={{ pathLength: riderPct / 100 }}
                />
                <circle cx="20" cy="100" r="7" fill="#064E3B" />
                <circle cx="280" cy="32" r="7" fill="#10B981" />
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px' }}>Rohan is 320m away</div>
                  <div style={{ fontSize: '11px', color: '#64748B' }}>Arriving in 3 mins</div>
                </div>
                <button
                  type="button"
                  onClick={() => setRiderPct((p) => (p >= 96 ? 40 : p + 14))}
                  style={{
                    padding: '7px 12px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#064E3B',
                    color: '#FFFFFF',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Navigation size={11} /> Ping
                </button>
              </div>
            </div>
          </div>
        ) : tab === 'Offers' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '16px' }}>Flash Coupons</div>
            {[
              { code: 'QUICK50', desc: 'Flat ₹50 off on orders above ₹499' },
              { code: 'DAIRY7AM', desc: 'Free 7 AM milk & bread subscription trial' },
            ].map((o) => (
              <div key={o.code} style={{ padding: '14px', borderRadius: '14px', border: '1px dashed #10B981', background: '#ECFDF5' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '13px', color: '#064E3B' }}>{o.code}</div>
                <div style={{ fontSize: '12.5px', color: '#047857', marginTop: '4px' }}>{o.desc}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Flash Promo Bento Card */}
            <div
              style={{
                background: 'linear-gradient(135deg, #064E3B 0%, #0F766E 100%)',
                borderRadius: '16px',
                padding: '14px',
                color: '#FFFFFF',
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#6EE7B7' }}>MORNING DROP</div>
                <div style={{ fontWeight: 700, fontSize: '15px', marginTop: '2px' }}>Fresh Farm &amp; Bakery</div>
                <div style={{ fontSize: '11.5px', opacity: 0.85 }}>20% off first 3 orders</div>
              </div>
              <span style={{ padding: '6px 10px', borderRadius: '10px', background: '#10B981', color: '#022C22', fontWeight: 800, fontSize: '11px' }}>
                QUICK20
              </span>
            </div>

            {/* Category Pills */}
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '10px' }}>
              {CATEGORIES.map((c) => {
                const active = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    style={{
                      position: 'relative',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: `1px solid ${active ? '#064E3B' : '#E2E8F0'}`,
                      background: 'transparent',
                      color: active ? '#FFFFFF' : '#334155',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                      zIndex: 1,
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="qbCatPill2"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        style={{ position: 'absolute', inset: 0, borderRadius: '999px', background: '#064E3B', zIndex: -1 }}
                      />
                    )}
                    {c}
                  </button>
                );
              })}
            </div>

            {/* 2-Column Tactile Product Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {visibleItems.map((item) => {
                const qty = quantities[item.id] || 0;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: '16px',
                      padding: '9px',
                      border: '1px solid #E2E8F0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '7px',
                    }}
                  >
                    <div style={{ position: 'relative' }}>
                      <EditorialImage
                        src={item.photo}
                        alt={item.name}
                        fallbackGradient="#ECFDF5"
                        style={{ height: '86px', borderRadius: '11px' }}
                        scaleIn={false}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          top: '6px',
                          left: '6px',
                          padding: '2px 6px',
                          borderRadius: '6px',
                          background: 'rgba(255,255,255,0.9)',
                          fontSize: '9.5px',
                          fontWeight: 700,
                          color: '#064E3B',
                        }}
                      >
                        ⚡ {item.time}
                      </span>
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '12.5px', lineHeight: 1.2 }}>{item.name}</div>
                      <div style={{ fontSize: '10.5px', color: '#64748B', marginTop: '2px' }}>{item.unit}</div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <span style={{ fontWeight: 800, fontSize: '13.5px' }}>₹{item.price}</span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateQty(item, 1)}
                          style={{
                            padding: '5px 12px',
                            borderRadius: '8px',
                            border: '1px solid #10B981',
                            background: '#ECFDF5',
                            color: '#064E3B',
                            fontWeight: 700,
                            fontSize: '11.5px',
                            cursor: 'pointer',
                          }}
                        >
                          ADD
                        </button>
                      ) : (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', background: '#064E3B', color: '#FFFFFF', padding: '4px 8px', borderRadius: '8px', fontSize: '12px', fontWeight: 700 }}>
                          <button type="button" onClick={() => updateQty(item, -1)} style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', display: 'flex' }}>
                            <Minus size={12} />
                          </button>
                          <span>{qty}</span>
                          <button type="button" onClick={() => updateQty(item, 1)} style={{ background: 'none', border: 'none', color: '#FFFFFF', cursor: 'pointer', display: 'flex' }}>
                            <Plus size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Floating Cart Pill */}
      {totalCount > 0 && (
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => setTab('Track')}
          style={{
            position: 'absolute',
            bottom: '64px',
            left: '14px',
            right: '14px',
            background: '#064E3B',
            color: '#FFFFFF',
            borderRadius: '14px',
            padding: '10px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 14px 28px rgba(6, 78, 59, 0.35)',
            cursor: 'pointer',
          }}
        >
          <span style={{ fontSize: '12.5px', fontWeight: 600 }}>
            {totalCount} items &bull; <strong>₹{totalAmount}</strong>
          </span>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#34D399' }}>Track / Checkout &rarr;</span>
        </motion.div>
      )}

      {/* Frosted Bottom Dock */}
      <nav
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid #E2E8F0',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          padding: '8px 4px',
        }}
      >
        {(
          [
            { id: 'Home', icon: Home },
            { id: 'Browse', icon: Search },
            { id: 'Track', icon: MapPin },
            { id: 'Offers', icon: Tag },
          ] as const
        ).map(({ id, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              style={{
                background: 'none',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
                color: active ? '#064E3B' : '#94A3B8',
                fontWeight: active ? 700 : 500,
                fontSize: '10.5px',
                cursor: 'pointer',
              }}
            >
              <Icon size={17} />
              <span>{id}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  if (isCompact) return phoneContent;

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)',
        padding: '32px',
        display: 'grid',
        gridTemplateColumns: '1fr 370px',
        gap: '36px',
        alignItems: 'center',
        minHeight: '100%',
      }}
    >
      <div style={{ color: '#064E3B' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', color: '#047857' }}>
          FLUTTER QUICK-COMMERCE &bull; ANDROID + iOS
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: 1.08, marginTop: '10px' }}>
          QuickBite &amp; Kirana Store App
        </h2>
        <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.65, color: '#065F46', maxWidth: '46ch' }}>
          Modern 10-minute delivery UX for local supermarkets, bakeries, and pharmacies—zero
          aggregator fees, UPI checkout, and live GPS rider tracking.
        </p>
      </div>

      <div
        style={{
          borderRadius: '38px',
          overflow: 'hidden',
          border: '7px solid #064E3B',
          boxShadow: '0 28px 60px rgba(6, 78, 59, 0.28)',
        }}
      >
        {phoneContent}
      </div>
    </div>
  );
}
