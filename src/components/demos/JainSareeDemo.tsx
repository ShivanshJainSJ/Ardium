import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Calendar, Check, X, ShieldCheck, Star, Sparkles, MessageCircle } from 'lucide-react';
import EditorialImage from './EditorialImage';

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
  loomHours: string;
  origin: string;
  photo: string;
  rating: string;
  tag: string;
}

const SAREE_COLLECTION: SareeItem[] = [
  {
    id: 'kadhua-sindoori',
    name: 'Sindoori Kadhua Jangla',
    weave: 'Banarasi',
    price: '₹48,500',
    zari: 'Pure Tested Gold Zari • 100% Katan Silk',
    loomHours: '140 Loom Hours',
    origin: 'Varanasi Loom #14',
    photo: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    rating: '4.9 ★',
    tag: 'BRIDAL PHERA',
  },
  {
    id: 'kanjee-temple',
    name: 'Kovil Gold Korvai Silk',
    weave: 'Kanjeevaram',
    price: '₹62,000',
    zari: '3-Ply Mulberry Silk • Temple Border',
    loomHours: '180 Loom Hours',
    origin: 'Kanchipuram Guild',
    photo: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85',
    rating: '5.0 ★',
    tag: 'HEIRLOOM',
  },
  {
    id: 'organza-gulab',
    name: 'Gulab Zardozi Organza',
    weave: 'Organza',
    price: '₹34,900',
    zari: 'Hand-Aari Pearl & Dabka Border',
    loomHours: '85 Loom Hours',
    origin: 'Jaipur Atelier',
    photo: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85',
    rating: '4.8 ★',
    tag: 'SANGEET',
  },
  {
    id: 'banarasi-shikargah',
    name: 'Rani Shikargah Brocade',
    weave: 'Banarasi',
    price: '₹74,000',
    zari: 'Meenakari Resham & Real Zari',
    loomHours: '210 Loom Hours',
    origin: 'Varanasi Loom #03',
    photo: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85',
    rating: '5.0 ★',
    tag: 'RECEPTION',
  },
];

export default function JainSareeDemo({ isCompact = false }: Props) {
  const [weave, setWeave] = useState<WeaveFilter>('All');
  const [selectedSaree, setSelectedSaree] = useState<SareeItem>(SAREE_COLLECTION[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [slot, setSlot] = useState('4:30 PM IST');
  const [booked, setBooked] = useState(false);

  const filtered =
    weave === 'All' ? SAREE_COLLECTION : SAREE_COLLECTION.filter((s) => s.weave === weave);

  const waConcierge = `https://wa.me/918920347603?text=${encodeURIComponent(
    `Namaste Jain Saree! I'd like to book a private 4K video drape for "${selectedSaree.name}" (${selectedSaree.price}) at ${slot}.`
  )}`;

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
      {/* Top Heritage Announcement */}
      <div
        style={{
          background: '#3B0A16',
          color: '#E5C687',
          padding: '7px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '10.5px',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        <span>Chandni Chowk Flagship &bull; Est. 1968</span>
        <span>Silk Mark Certified &bull; Worldwide Insured Shipping</span>
      </div>

      {/* Editorial Navigation */}
      <header
        style={{
          padding: isCompact ? '14px 18px' : '18px 44px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(197, 155, 71, 0.3)',
          background: 'rgba(250, 246, 240, 0.92)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: isCompact ? '24px' : '30px', color: '#5B1423', lineHeight: 1 }}>
            JAIN SAREE
          </div>
          <div style={{ fontSize: '9.5px', letterSpacing: '0.24em', color: '#8A6A2A', marginTop: '3px' }}>
            ATELIER &amp; BRIDAL TROUSSEAU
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
            padding: '9px 18px',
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
          <span>{isCompact ? 'Video Drape' : 'Private Video Drape'}</span>
        </button>
      </header>

      {/* Full-Bleed Luxury Editorial Banner */}
      <section style={{ position: 'relative', height: isCompact ? '360px' : '430px', overflow: 'hidden' }}>
        <EditorialImage
          key={selectedSaree.id}
          src={selectedSaree.photo}
          alt={selectedSaree.name}
          fallbackGradient="linear-gradient(135deg, #5B1423, #2B0B12)"
          style={{ width: '100%', height: '100%' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isCompact
              ? 'linear-gradient(180deg, rgba(43,11,18,0.2) 0%, rgba(43,11,18,0.9) 100%)'
              : 'linear-gradient(90deg, rgba(43,11,18,0.92) 0%, rgba(43,11,18,0.55) 55%, rgba(43,11,18,0.18) 100%)',
            padding: isCompact ? '24px 18px' : '44px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            color: '#FAF6F0',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            style={{ maxWidth: '560px' }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                letterSpacing: '0.18em',
                color: '#E5C687',
                textTransform: 'uppercase',
              }}
            >
              <Sparkles size={13} /> Shubh Vivah Collection &apos;26
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: isCompact ? '34px' : '56px',
                lineHeight: 1.0,
                fontWeight: 400,
                marginTop: '10px',
              }}
            >
              Woven in Varanasi,{' '}
              <span style={{ fontStyle: 'italic', color: '#E5C687' }}>draped</span> for generations.
            </h1>
            <p style={{ marginTop: '12px', fontSize: '14.5px', color: 'rgba(250,246,240,0.86)', lineHeight: 1.6 }}>
              Inspect real zari sheen, border fall, and blouse pairing over a live 4K WhatsApp
              video appointment with our master drapers.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => {
                  setBooked(false);
                  setDrawerOpen(true);
                }}
                style={{
                  padding: '11px 20px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#E5C687',
                  color: '#2B0B12',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                Drape &ldquo;{selectedSaree.name}&rdquo; Live
              </button>
              <span
                style={{
                  padding: '8px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(8px)',
                  fontSize: '12px',
                  border: '1px solid rgba(229,198,135,0.35)',
                }}
              >
                {selectedSaree.price} &bull; {selectedSaree.loomHours}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Curated Weave Archive */}
      <section style={{ padding: isCompact ? '24px 18px 36px' : '36px 44px 48px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '14px',
            marginBottom: '22px',
            paddingBottom: '16px',
            borderBottom: '1px solid rgba(197, 155, 71, 0.25)',
          }}
        >
          <div>
            <div style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: '#8A6A2A', textTransform: 'uppercase' }}>
              HANDLOOM ARCHIVE
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: isCompact ? '28px' : '34px', color: '#5B1423', fontWeight: 400, marginTop: '2px' }}>
              Select Your Trousseau Weave
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {(['All', 'Banarasi', 'Kanjeevaram', 'Organza'] as WeaveFilter[]).map((tab) => {
              const active = weave === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWeave(tab)}
                  style={{
                    position: 'relative',
                    padding: '7px 15px',
                    borderRadius: '999px',
                    border: `1px solid ${active ? '#5B1423' : 'rgba(197, 155, 71, 0.45)'}`,
                    background: 'transparent',
                    color: active ? '#FAF6F0' : '#5B1423',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    zIndex: 1,
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="jainWeaveTab"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      style={{ position: 'absolute', inset: 0, borderRadius: '999px', background: '#5B1423', zIndex: -1 }}
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Luxury Editorial Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isCompact ? '1fr' : 'repeat(4, minmax(0, 1fr))',
            gap: '16px',
          }}
        >
          {filtered.map((item) => {
            const isSelected = selectedSaree.id === item.id;
            return (
              <motion.article
                layout
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                key={item.id}
                onClick={() => setSelectedSaree(item)}
                style={{
                  background: '#FFFFFF',
                  border: `1px solid ${isSelected ? '#5B1423' : 'rgba(197, 155, 71, 0.3)'}`,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: isSelected
                    ? '0 20px 40px -15px rgba(91, 20, 35, 0.22)'
                    : '0 8px 20px -12px rgba(0, 0, 0, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
                  <EditorialImage
                    src={item.photo}
                    alt={item.name}
                    fallbackGradient="linear-gradient(145deg, #5B1423, #2B0B12)"
                    style={{ width: '100%', height: '100%' }}
                    scaleIn={false}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: 'rgba(43, 11, 18, 0.78)',
                      backdropFilter: 'blur(8px)',
                      color: '#E5C687',
                      fontSize: '10px',
                      letterSpacing: '0.1em',
                      fontWeight: 600,
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8A6A2A' }}>
                    <span>{item.weave}</span>
                    <span>{item.rating}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: '#5B1423', fontWeight: 400, lineHeight: 1.15 }}>
                    {item.name}
                  </h3>
                  <p style={{ fontSize: '12px', color: '#6E4C53', flex: 1 }}>{item.zari}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid #F5EFE6' }}>
                    <span style={{ fontWeight: 700, fontSize: '15px', color: '#5B1423' }}>{item.price}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSaree(item);
                        setBooked(false);
                        setDrawerOpen(true);
                      }}
                      style={{
                        padding: '5px 11px',
                        borderRadius: '999px',
                        border: '1px solid #5B1423',
                        background: isSelected ? '#5B1423' : 'transparent',
                        color: isSelected ? '#FAF6F0' : '#5B1423',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Drape Live
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Verified Client Review Strip */}
        <div
          style={{
            marginTop: '24px',
            padding: '14px 20px',
            borderRadius: '12px',
            background: '#FFFFFF',
            border: '1px solid rgba(197, 155, 71, 0.35)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            fontSize: '13px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: '#5B1423' }}>
            <Star size={14} fill="#C59B47" color="#C59B47" />
            &ldquo;Finalized my phera Banarasi over a 15-min WhatsApp video drape from Bengaluru—zero guesswork.&rdquo; — <strong>Ananya S.</strong>
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8A6A2A' }}>
            1,240+ VERIFIED BRIDES
          </span>
        </div>
      </section>

      {/* Slide-out Bridal Drape Concierge Drawer */}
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
              background: 'rgba(43, 11, 18, 0.58)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              justifyContent: 'flex-end',
              zIndex: 30,
            }}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '350px',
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
                    Private Bridal Concierge
                  </span>
                  <button type="button" onClick={() => setDrawerOpen(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#5B1423' }}>
                    <X size={18} />
                  </button>
                </div>

                <EditorialImage
                  src={selectedSaree.photo}
                  alt={selectedSaree.name}
                  fallbackGradient="linear-gradient(145deg, #5B1423, #2B0B12)"
                  style={{ height: '145px', borderRadius: '12px', marginTop: '12px', border: '1px solid #C59B47' }}
                  scaleIn={false}
                />

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#5B1423', marginTop: '12px' }}>
                  {selectedSaree.name}
                </h3>
                <p style={{ fontSize: '13px', color: '#5E3B42', marginTop: '4px' }}>
                  {selectedSaree.price} &bull; {selectedSaree.loomHours}
                </p>

                <div style={{ marginTop: '16px' }}>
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: '#6E4C53' }}>
                  <ShieldCheck size={14} color="#8A6A2A" />
                  <span>Custom blouse stitching &amp; fall-pico included</span>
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
                  {booked ? <><Check size={16} /><span>Slot Reserved ({slot})</span></> : <><Video size={16} /><span>Confirm Video Drape</span></>}
                </button>
                <a
                  href={waConcierge}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1px solid #C59B47',
                    background: '#FFFFFF',
                    color: '#5B1423',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <MessageCircle size={14} /> Message Stylist on WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
