import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Grid, MapPin, Tag, ShoppingCart, Plus, Bell, Navigation } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

const CATEGORIES = ['All', 'Fresh Dairy', 'Atta & Dal', 'Snacks'];

const ITEMS = [
  { id: 'milk', name: 'A2 Gir Cow Milk (1L)', cat: 'Fresh Dairy', price: 92, time: '8 mins' },
  { id: 'atta', name: 'Chakki Fresh Atta (5kg)', cat: 'Atta & Dal', price: 245, time: '10 mins' },
  { id: 'paneer', name: 'Malai Paneer (200g)', cat: 'Fresh Dairy', price: 98, time: '8 mins' },
  { id: 'makhana', name: 'Roasted Peri-Peri Makhana', cat: 'Snacks', price: 115, time: '10 mins' },
];

export default function QuickBiteKiranaDemo({ isCompact = false }: Props) {
  const [tab, setTab] = useState<'Home' | 'Catalog' | 'Track' | 'Offers'>('Home');
  const [cat, setCat] = useState('All');
  const [cartCount, setCartCount] = useState(2);
  const [cartTotal, setCartTotal] = useState(337);
  const [toast, setToast] = useState<string | null>(null);
  const [riderPct, setRiderPct] = useState(68);

  const visibleItems = cat === 'All' ? ITEMS : ITEMS.filter((i) => i.cat === cat);

  const handleAdd = (item: (typeof ITEMS)[0]) => {
    setCartCount((c) => c + 1);
    setCartTotal((t) => t + item.price);
    setToast(`Added ${item.name} • ETA ${item.time}`);
    setTimeout(() => setToast(null), 2200);
  };

  const phoneContent = (
    <div
      style={{
        background: '#FFFFFF',
        color: '#064E3B',
        fontFamily: 'var(--font-body)',
        display: 'flex',
        flexDirection: 'column',
        height: isCompact ? '100%' : '680px',
        minHeight: '580px',
        position: 'relative',
      }}
    >
      {/* Top Status & App Bar */}
      <div
        style={{
          background: '#064E3B',
          color: '#FFFFFF',
          padding: '14px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: '10px', opacity: 0.8, letterSpacing: '0.08em' }}>
            DELIVERING IN 10 MINS
          </div>
          <div style={{ fontWeight: 700, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={13} color="#34D399" /> Sector 56, Gurugram
          </div>
        </div>

        <motion.div
          key={cartCount}
          initial={{ scale: 0.75 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 450, damping: 16 }}
          style={{
            background: '#10B981',
            color: '#022C22',
            padding: '6px 11px',
            borderRadius: '999px',
            fontWeight: 700,
            fontSize: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <ShoppingCart size={13} />
          <span>{cartCount} &bull; ₹{cartTotal}</span>
        </motion.div>
      </div>

      {/* Push Notification Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            style={{
              position: 'absolute',
              top: '68px',
              left: '14px',
              right: '14px',
              zIndex: 20,
              background: '#022C22',
              color: '#ECFDF5',
              padding: '9px 12px',
              borderRadius: '10px',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
            }}
          >
            <Bell size={14} color="#34D399" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px' }}>
        {tab === 'Track' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ fontWeight: 700, fontSize: '16px' }}>Live Rider Tracker</div>
            <div
              style={{
                background: '#ECFDF5',
                border: '1px solid #A7F3D0',
                borderRadius: '14px',
                padding: '16px',
              }}
            >
              <svg viewBox="0 0 300 130" style={{ width: '100%', height: 'auto' }}>
                <path d="M20 100 Q90 25 160 72 T280 32" fill="none" stroke="#A7F3D0" strokeWidth="6" strokeLinecap="round" />
                <motion.path
                  d="M20 100 Q90 25 160 72 T280 32"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.2 }}
                  animate={{ pathLength: riderPct / 100 }}
                />
                <circle cx="20" cy="100" r="7" fill="#064E3B" />
                <circle cx="280" cy="32" r="7" fill="#10B981" />
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 600 }}>Rohan (2-Wheeler) &bull; 4 mins away</span>
                <button
                  type="button"
                  onClick={() => setRiderPct((p) => (p >= 96 ? 40 : p + 14))}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#064E3B',
                    color: '#FFFFFF',
                    fontSize: '11px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Navigation size={11} /> Ping ETA
                </button>
              </div>
            </div>
          </div>
        ) : tab === 'Offers' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: 700, fontSize: '16px' }}>Neighbourhood Deals</div>
            {[
              { code: 'KIRANA50', desc: 'Flat ₹50 off on orders above ₹499' },
              { code: 'MORNINGMILK', desc: 'Free 7 AM dairy subscription trial' },
            ].map((o) => (
              <div key={o.code} style={{ padding: '14px', borderRadius: '12px', border: '1px dashed #10B981', background: '#ECFDF5' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '13px', color: '#064E3B' }}>{o.code}</div>
                <div style={{ fontSize: '12.5px', color: '#047857', marginTop: '4px' }}>{o.desc}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Swipeable Category Pills */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '10px' }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: `1px solid ${cat === c ? '#064E3B' : '#D1FAE5'}`,
                    background: cat === c ? '#064E3B' : '#ECFDF5',
                    color: cat === c ? '#FFFFFF' : '#064E3B',
                    fontSize: '12px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '6px' }}>
              {visibleItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px',
                    background: '#FFFFFF',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: '#10B981', fontWeight: 600 }}>
                      {item.time}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F172A', marginTop: '3px' }}>
                      {item.name}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: '14px' }}>₹{item.price}</span>
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#10B981',
                        color: '#FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Bottom 4-Tab Flutter Nav */}
      <nav
        style={{
          borderTop: '1px solid #E2E8F0',
          background: '#FFFFFF',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          padding: '8px 4px',
        }}
      >
        {(
          [
            { id: 'Home', icon: Home },
            { id: 'Catalog', icon: Grid },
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
                fontSize: '11px',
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
          FLUTTER CROSS-PLATFORM &bull; ANDROID + iOS
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '38px', lineHeight: 1.08, marginTop: '10px' }}>
          QuickBite &amp; Kirana Store App
        </h2>
        <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.65, color: '#065F46', maxWidth: '46ch' }}>
          Built for local supermarkets, pharmacies, and cloud kitchens—zero aggregator commissions,
          instant UPI checkout, and live rider tracking.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
          {['Tap + to test spring cart', 'Switch to Track tab for live map', 'Push notification toasts'].map((f) => (
            <span
              key={f}
              style={{
                padding: '7px 12px',
                borderRadius: '999px',
                background: '#FFFFFF',
                border: '1px solid #A7F3D0',
                fontSize: '12.5px',
                fontWeight: 500,
              }}
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          borderRadius: '34px',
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
