import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Video, Calendar, Check, X, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface Props {
  isCompact?: boolean;
}

type WeaveFilter = 'All' | 'Banarasi' | 'Kanjeevaram' | 'Organza';

interface SareeItem {
  id: string;
  name: string;
  weave: Exclude<WeaveFilter, 'All'>;
  price: string;
  zari: string;
  origin: string;
  motifColor: string;
  accent: string;
}

const SAREE_COLLECTION: SareeItem[] = [
  {
    id: 'kadhua-sindoori',
    name: 'Sindoori Kadhua Jangla',
    weave: 'Banarasi',
    price: '₹48,500',
    zari: 'Pure Tested Gold Zari',
    origin: 'Varanasi Loom #14',
    motifColor: '#5B1423',
    accent: '#C59B47',
  },
  {
    id: 'kanjee-temple',
    name: 'Kovil Gold Korvai Silk',
    weave: 'Kanjeevaram',
    price: '₹62,000',
    zari: '3-Ply Mulberry & Zari',
    origin: 'Kanchipuram Guild',
    motifColor: '#3B0A16',
    accent: '#D4AF37',
  },
  {
    id: 'organza-gulab',
    name: 'Gulab Zardozi Organza',
    weave: 'Organza',
    price: '₹34,900',
    zari: 'Hand-Aari Pearl Border',
    origin: 'Jaipur Atelier',
    motifColor: '#7C2D3D',
    accent: '#E6C687',
  },
  {
    id: 'banarasi-shikargah',
    name: 'Rani Shikargah Brocade',
    weave: 'Banarasi',
    price: '₹74,000',
    zari: '120-Hour Meenakari Weave',
    origin: 'Varanasi Loom #03',
    motifColor: '#4A0E1B',
    accent: '#C59B47',
  },
];

const LOOKBOOK_CARDS = [
  { label: 'Phera Ensemble', subtitle: 'Red Katan + Veil', bg: '#5B1423', gold: '#C59B47' },
  { label: 'Sangeet Drape', subtitle: 'Hand-Painted Organza', bg: '#742031', gold: '#E5C687' },
  { label: 'Reception Heirloom', subtitle: 'Kanjeevaram Tissue', bg: '#3B0A16', gold: '#D4AF37' },
];

export default function JainSareeDemo({ isCompact = false }: Props) {
  const [weave, setWeave] = useState<WeaveFilter>('All');
  const [fannedHover, setFannedHover] = useState(false);
  const [selectedSaree, setSelectedSaree] = useState<SareeItem>(SAREE_COLLECTION[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [slot, setSlot] = useState('4:30 PM IST');
  const [booked, setBooked] = useState(false);

  const filtered = weave === 'All'
    ? SAREE_COLLECTION
    : SAREE_COLLECTION.filter((s) => s.weave === weave);

  return (
    <div
      style={{
        backgroundColor: '#FAF6F0',
        color: '#2B0B12',
        fontFamily: 'var(--font-body)',
        minHeight: '100%',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {/* Top Heritage Bar */}
      <div
        style={{
          background: '#5B1423',
          color: '#FAF6F0',
          padding: '8px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        <span>Chandni Chowk &bull; Est. 1968</span>
        <span style={{ color: '#E5C687' }}>Silk Mark Certified Looms</span>
      </div>

      {/* Navigation */}
      <header
        style={{
          padding: isCompact ? '14px 18px' : '18px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(197, 155, 71, 0.28)',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: isCompact ? '24px' : '30px',
              letterSpacing: '0.02em',
              color: '#5B1423',
              lineHeight: 1,
            }}
          >
            JAIN SAREE
          </div>
          <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#8A6A2A', marginTop: '3px' }}>
            HERITAGE COUTURE
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setBooked(false);
            setDrawerOpen(true);
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '9px 16px',
            borderRadius: '999px',
            border: '1px solid #C59B47',
            background: '#5B1423',
            color: '#FAF6F0',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <Video size={14} />
          <span>{isCompact ? 'Bridal Call' : 'Book Bridal Video Drape'}</span>
        </button>
      </header>

      {/* Gopuram Arch Hero + Fanned Lookbook */}
      <section
        style={{
          padding: isCompact ? '24px 18px' : '40px 40px',
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1.15fr 0.85fr',
          gap: '32px',
          alignItems: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#8A6A2A',
              fontWeight: 600,
            }}
          >
            <Sparkles size={13} color="#C59B47" />
            Shubh Vivah Trousseau &apos;26
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: isCompact ? '36px' : '54px',
              lineHeight: 1.02,
              color: '#5B1423',
              marginTop: '10px',
              fontWeight: 400,
            }}
          >
            Heirloom weaves,{' '}
            <span style={{ fontStyle: 'italic', color: '#9D7326' }}>draped</span> for your
            pheras.
          </h1>
          <p
            style={{
              marginTop: '14px',
              fontSize: '14.5px',
              lineHeight: 1.65,
              color: '#5E3B42',
              maxWidth: '48ch',
            }}
          >
            Handpicked pure katan Banarasi, temple Kanjeevaram, and Zardozi organzas—experience live
            4K loom video calls with our senior master drapers before you visit.
          </p>

          {/* Fanned Lookbook Bundle Cards */}
          <div
            onMouseEnter={() => setFannedHover(true)}
            onMouseLeave={() => setFannedHover(false)}
            onClick={() => setFannedHover((p) => !p)}
            style={{
              marginTop: '26px',
              position: 'relative',
              height: '132px',
              maxWidth: '380px',
              cursor: 'pointer',
            }}
          >
            {LOOKBOOK_CARDS.map((card, i) => {
              const baseRotate = (i - 1) * 5;
              const hoverRotate = (i - 1) * 14;
              const hoverX = (i - 1) * 54;
              return (
                <motion.div
                  key={card.label}
                  animate={{
                    rotate: fannedHover ? hoverRotate : baseRotate,
                    x: fannedHover ? hoverX : i * 16,
                    y: fannedHover && i === 1 ? -8 : 0,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  style={{
                    position: 'absolute',
                    left: isCompact ? '36px' : '56px',
                    top: '8px',
                    width: '180px',
                    height: '112px',
                    borderRadius: '12px',
                    background: card.bg,
                    border: `1.5px solid ${card.gold}`,
                    padding: '14px',
                    color: '#FAF6F0',
                    boxShadow: '0 14px 30px rgba(91, 20, 35, 0.22)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '9.5px', letterSpacing: '0.14em', color: card.gold }}>
                    LOOKBOOK 0{i + 1}
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '18px' }}>
                      {card.label}
                    </div>
                    <div style={{ fontSize: '11px', opacity: 0.8 }}>{card.subtitle}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div style={{ fontSize: '11px', color: '#8A6A2A', marginTop: '6px' }}>
            {isCompact ? 'Tap cards to fan lookbook' : 'Hover cards to fan bridal lookbook'}
          </div>
        </motion.div>

        {/* Gopuram Arch SVG Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '340px',
              background: '#5B1423',
              borderRadius: '180px 180px 18px 18px',
              border: '2px solid #C59B47',
              padding: '24px 22px 20px',
              color: '#FAF6F0',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(91, 20, 35, 0.24)',
              position: 'relative',
            }}
          >
            <svg
              viewBox="0 0 240 160"
              style={{ width: '100%', height: '140px', display: 'block' }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="jainZariGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5E3B3" />
                  <stop offset="50%" stopColor="#C59B47" />
                  <stop offset="100%" stopColor="#8A6A2A" />
                </linearGradient>
              </defs>
              {/* Gopuram Arch Frame */}
              <path
                d="M20 150 L20 90 Q20 20 120 10 Q220 20 220 90 L220 150"
                fill="none"
                stroke="url(#jainZariGrad)"
                strokeWidth="2"
              />
              <path
                d="M34 150 L34 94 Q34 36 120 26 Q206 36 206 94 L206 150"
                fill="none"
                stroke="rgba(197,155,71,0.45)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              {/* Lotus Mandala Motif */}
              <circle cx="120" cy="88" r="28" fill="none" stroke="url(#jainZariGrad)" strokeWidth="1.5" />
              <circle cx="120" cy="88" r="14" fill="rgba(197,155,71,0.2)" stroke="#E5C687" strokeWidth="1" />
              <path
                d="M120 50 L128 76 L156 88 L128 100 L120 126 L112 100 L84 88 L112 76 Z"
                fill="rgba(197,155,71,0.28)"
                stroke="#E5C687"
                strokeWidth="1"
              />
            </svg>
            <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: '#E5C687', marginTop: '6px' }}>
              FEATURED LOOM
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', marginTop: '2px' }}>
              {selectedSaree.name}
            </div>
            <div style={{ fontSize: '12.5px', color: 'rgba(250,246,240,0.8)', marginTop: '4px' }}>
              {selectedSaree.zari} &bull; {selectedSaree.price}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Interactive Fabric & Weave Filter */}
      <section
        style={{
          padding: isCompact ? '18px 18px 34px' : '24px 40px 44px',
          borderTop: '1px solid rgba(197, 155, 71, 0.25)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: '#5B1423' }}>
            Curated Weave Archive
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(['All', 'Banarasi', 'Kanjeevaram', 'Organza'] as WeaveFilter[]).map((tab) => {
              const active = weave === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWeave(tab)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: `1px solid ${active ? '#5B1423' : 'rgba(197, 155, 71, 0.45)'}`,
                    background: active ? '#5B1423' : '#FFFFFF',
                    color: active ? '#FAF6F0' : '#5B1423',
                    fontSize: '12.5px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isCompact ? '1fr' : 'repeat(2, minmax(0, 1fr))',
            gap: '14px',
          }}
        >
          {filtered.map((item) => {
            const isSelected = selectedSaree.id === item.id;
            return (
              <motion.div
                layout
                key={item.id}
                onClick={() => setSelectedSaree(item)}
                style={{
                  background: '#FFFFFF',
                  border: `1.5px solid ${isSelected ? '#5B1423' : 'rgba(197, 155, 71, 0.3)'}`,
                  borderRadius: '14px',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '14px',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div
                    style={{
                      width: '54px',
                      height: '66px',
                      borderRadius: '10px',
                      background: `linear-gradient(145deg, ${item.motifColor}, #2B0B12)`,
                      border: `1.5px solid ${item.accent}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        border: `1px solid ${item.accent}`,
                        transform: 'rotate(45deg)',
                      }}
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: '10.5px', letterSpacing: '0.1em', color: '#8A6A2A', textTransform: 'uppercase' }}>
                      {item.weave} &bull; {item.origin}
                    </div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: '#5B1423' }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6E4C53' }}>{item.zari}</div>
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: '#5B1423' }}>
                    {item.price}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSaree(item);
                      setBooked(false);
                      setDrawerOpen(true);
                    }}
                    style={{
                      marginTop: '6px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      color: '#8A6A2A',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <span>Drape Live</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Slide-out Bridal Drape & WhatsApp Video-Call Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(43, 11, 18, 0.52)',
              display: 'flex',
              justifyContent: 'flex-end',
              zIndex: 30,
            }}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '340px',
                background: '#FAF6F0',
                borderLeft: '2px solid #C59B47',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#8A6A2A', textTransform: 'uppercase' }}>
                    Private Bridal Salon
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#5B1423' }}
                  >
                    <X size={18} />
                  </button>
                </div>

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', color: '#5B1423', marginTop: '8px' }}>
                  {selectedSaree.name}
                </h3>
                <p style={{ fontSize: '13px', color: '#5E3B42', marginTop: '4px' }}>
                  {selectedSaree.weave} &bull; {selectedSaree.price} &bull; {selectedSaree.zari}
                </p>

                <div style={{ marginTop: '18px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#5B1423', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={14} />
                    <span>Select WhatsApp Video Drape Slot</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {['11:30 AM IST', '2:00 PM IST', '4:30 PM IST', '7:00 PM IST'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        style={{
                          padding: '8px',
                          borderRadius: '8px',
                          border: `1px solid ${slot === s ? '#5B1423' : 'rgba(197,155,71,0.5)'}`,
                          background: slot === s ? '#5B1423' : '#FFFFFF',
                          color: slot === s ? '#FAF6F0' : '#5B1423',
                          fontSize: '12px',
                          cursor: 'pointer',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#6E4C53', marginBottom: '12px' }}>
                  <ShieldCheck size={14} color="#8A6A2A" />
                  <span>Insured pan-India &amp; global bridal dispatch</span>
                </div>
                <button
                  type="button"
                  onClick={() => setBooked(true)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '10px',
                    border: 'none',
                    background: booked ? '#15803D' : '#5B1423',
                    color: '#FAF6F0',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  {booked ? (
                    <>
                      <Check size={16} />
                      <span>Video Drape Reserved ({slot})</span>
                    </>
                  ) : (
                    <>
                      <Video size={16} />
                      <span>Confirm WhatsApp Video Call</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
