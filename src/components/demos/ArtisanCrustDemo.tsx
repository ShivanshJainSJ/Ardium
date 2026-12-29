import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  ShoppingBag,
  Plus,
  Minus,
  Truck,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import EditorialImage from './EditorialImage';

interface Props {
  isCompact?: boolean;
}

type CafeCat = 'All' | 'Coffee & Matcha' | 'Croissants & Bakes' | 'Sourdough & Bowls' | 'D2C Boxes';

interface MenuItem {
  id: string;
  name: string;
  cat: Exclude<CafeCat, 'All'>;
  basePrice: number;
  desc: string;
  types: string[];
  photo: string;
  tag: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'pour-over',
    name: 'Chikmagalur Pour-Over',
    cat: 'Coffee & Matcha',
    basePrice: 280,
    desc: 'Single-estate V60 brew with roasted hazelnut & jaggery notes.',
    types: ['Hot V60', 'Iced Flash Brew'],
    photo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=85',
    tag: 'BESTSELLER',
  },
  {
    id: 'pistachio-croissant',
    name: 'Pistachio Pain au Chocolat',
    cat: 'Croissants & Bakes',
    basePrice: 310,
    desc: '27-layer French cultured butter pastry with roasted Iran pistachio praline.',
    types: ['Warm Oven-Crisp', 'Room Temp'],
    photo: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85',
    tag: 'FRESH 8 AM',
  },
  {
    id: 'truffle-toastie',
    name: 'Truffle Burrata Sourdough',
    cat: 'Sourdough & Bowls',
    basePrice: 460,
    desc: '48-hour fermented country loaf, creamy burrata, confit garlic & arugula.',
    types: ['Panini Toasted', 'Open Tartine'],
    photo: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85',
    tag: 'CHEF SPECIAL',
  },
  {
    id: 'tiramisu-latte',
    name: 'Ceremonial Matcha Cloud',
    cat: 'Coffee & Matcha',
    basePrice: 340,
    desc: 'Uji first-harvest matcha whisked over cold oat cream & vanilla bean.',
    types: ['Iced Cloud', 'Hot Whisked'],
    photo: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=700&q=85',
    tag: 'NEW',
  },
  {
    id: 'd2c-brunch-box',
    name: 'Weekend Roastery & Bake Box',
    cat: 'D2C Boxes',
    basePrice: 890,
    desc: '250g Whole/Ground Coffee + 2 Butter Croissants + 1 Sea-Salt Sourdough.',
    types: ['Whole Bean', 'Pour-Over Grind'],
    photo: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=85',
    tag: 'D2C GIFT BOX',
  },
];

const SIZES = [
  { label: 'Regular', delta: 0, scale: 0.96 },
  { label: 'Large', delta: 70, scale: 1.03 },
  { label: 'Sharing Box', delta: 190, scale: 1.08 },
];

const ADDONS = [
  { label: 'Oat Milk', price: 50 },
  { label: 'Extra Espresso Shot', price: 45 },
  { label: 'Truffle Butter', price: 40 },
];

interface CartLine {
  key: string;
  name: string;
  type: string;
  size: string;
  addons: string[];
  unitPrice: number;
  qty: number;
}

export default function ArtisanCrustDemo({ isCompact = false }: Props) {
  const [cat, setCat] = useState<CafeCat>('All');
  const [activeItem, setActiveItem] = useState<MenuItem>(MENU_ITEMS[1]);
  const [selectedType, setSelectedType] = useState<string>(MENU_ITEMS[1].types[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[0]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [cart, setCart] = useState<CartLine[]>([
    {
      key: 'init-1',
      name: 'Chikmagalur Pour-Over',
      type: 'Iced Flash Brew',
      size: 'Large',
      addons: ['Oat Milk'],
      unitPrice: 400,
      qty: 1,
    },
  ]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const visibleMenu = cat === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.cat === cat);

  const handleSelectItem = (item: MenuItem) => {
    setActiveItem(item);
    setSelectedType(item.types[0]);
    setSelectedSize(SIZES[0]);
    setSelectedAddons([]);
    setOrderPlaced(false);
  };

  const toggleAddon = (label: string) => {
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((a) => a !== label) : [...prev, label]
    );
  };

  const addonsTotal = selectedAddons.reduce(
    (sum, label) => sum + (ADDONS.find((a) => a.label === label)?.price ?? 0),
    0
  );
  const configuredPrice = activeItem.basePrice + selectedSize.delta + addonsTotal;

  const addToCart = () => {
    const key = `${activeItem.id}-${selectedType}-${selectedSize.label}-${selectedAddons.join(',')}`;
    setCart((prev) => {
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          key,
          name: activeItem.name,
          type: selectedType,
          size: selectedSize.label,
          addons: selectedAddons,
          unitPrice: configuredPrice,
          qty: 1,
        },
      ];
    });
    setOrderPlaced(false);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const FREE_AT = 999;
  const progress = Math.min(100, Math.round((cartTotal / FREE_AT) * 100));
  const remaining = Math.max(0, FREE_AT - cartTotal);

  const waOrderText = `Hi Artisan Crust! I'd like to place an order:\n${cart
    .map(
      (c) =>
        `• ${c.qty}x ${c.name} (${c.type}, ${c.size}${
          c.addons.length ? `, +${c.addons.join(' +')}` : ''
        }) — ₹${c.unitPrice * c.qty}`
    )
    .join('\n')}\n\nTotal: ₹${cartTotal.toLocaleString('en-IN')}`;
  const waOrderUrl = `https://wa.me/918920347603?text=${encodeURIComponent(waOrderText)}`;

  const isIced = selectedType.toLowerCase().includes('iced');

  return (
    <div style={{ backgroundColor: '#14110F', color: '#F5EFE6', fontFamily: 'var(--font-body)', minHeight: '100%' }}>
      {/* Header */}
      <header
        style={{
          padding: isCompact ? '14px 18px' : '18px 36px',
          borderBottom: '1px solid rgba(245, 239, 230, 0.12)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Flame size={20} color="#E85D2A" />
          <div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '17px' }}>
              ARTISAN CRUST &amp; CAFE
            </span>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#C8BEB2' }}>
              ALL-DAY BAKERY &bull; SPECIALTY COFFEE &bull; D2C PAN-INDIA
            </div>
          </div>
        </div>
        <div
          style={{
            padding: '6px 12px',
            borderRadius: '999px',
            background: '#1E1916',
            border: '1px solid rgba(232,93,42,0.45)',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            color: '#E85D2A',
          }}
        >
          {cart.reduce((s, c) => s + c.qty, 0)} Items &bull; ₹{cartTotal.toLocaleString('en-IN')}
        </div>
      </header>

      {/* Category Filter Strip */}
      <div style={{ padding: isCompact ? '14px 18px 0' : '18px 36px 0', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {(['All', 'Coffee & Matcha', 'Croissants & Bakes', 'Sourdough & Bowls', 'D2C Boxes'] as CafeCat[]).map(
          (c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                style={{
                  position: 'relative',
                  padding: '7px 13px',
                  borderRadius: '999px',
                  border: `1px solid ${active ? '#E85D2A' : 'rgba(245,239,230,0.16)'}`,
                  background: 'transparent',
                  color: active ? '#FFFFFF' : '#C8BEB2',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  zIndex: 1,
                }}
              >
                {active && (
                  <motion.span
                    layoutId="cafeCatPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    style={{ position: 'absolute', inset: 0, borderRadius: '999px', background: '#E85D2A', zIndex: -1 }}
                  />
                )}
                {c}
              </button>
            );
          }
        )}
      </div>

      {/* Main 3-Zone Ordering Workspace */}
      <div
        style={{
          padding: isCompact ? '16px 18px 30px' : '22px 36px 36px',
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : '1fr 1.05fr 0.95fr',
          gap: '18px',
          alignItems: 'start',
        }}
      >
        {/* 1. Menu List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#C8BEB2' }}>
            1. SELECT CAFE ITEM OR BOX
          </div>
          {visibleMenu.map((item) => {
            const active = activeItem.id === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ x: 3 }}
                onClick={() => handleSelectItem(item)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px',
                  borderRadius: '14px',
                  border: `1px solid ${active ? '#E85D2A' : 'rgba(245,239,230,0.12)'}`,
                  background: active ? 'rgba(232,93,42,0.14)' : '#1C1714',
                  color: '#F5EFE6',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <EditorialImage
                  src={item.photo}
                  alt={item.name}
                  fallbackGradient="#2A1D17"
                  style={{ width: '58px', height: '58px', borderRadius: '10px', flexShrink: 0 }}
                  scaleIn={false}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', color: '#E85D2A' }}>
                    {item.tag}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '14px', marginTop: '1px' }}>{item.name}</div>
                  <div style={{ fontSize: '11.5px', color: '#C8BEB2', marginTop: '2px' }}>
                    From ₹{item.basePrice}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 2. Motion-Reactive Customizer (Type + Size + Add-ons) */}
        <div
          style={{
            background: '#1C1714',
            borderRadius: '18px',
            border: '1px solid rgba(245,239,230,0.14)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ position: 'relative', height: '165px', borderRadius: '14px', overflow: 'hidden' }}>
            <motion.div
              animate={{ scale: selectedSize.scale }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              style={{ width: '100%', height: '100%' }}
            >
              <EditorialImage
                key={activeItem.id}
                src={activeItem.photo}
                alt={activeItem.name}
                fallbackGradient="#2A1D17"
                style={{ width: '100%', height: '100%' }}
              />
            </motion.div>

            {/* Temperature / Prep Motion Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(20,17,15,0.1) 20%, rgba(20,17,15,0.92) 100%)',
                padding: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: isIced ? 'rgba(56,189,248,0.22)' : 'rgba(232,93,42,0.28)',
                    color: isIced ? '#7DD3FC' : '#FDBA74',
                    border: `1px solid ${isIced ? '#38BDF8' : '#E85D2A'}`,
                  }}
                >
                  {selectedType} &bull; {selectedSize.label}
                </span>
                <div style={{ fontWeight: 700, fontSize: '16px', marginTop: '5px' }}>{activeItem.name}</div>
              </div>

              {/* Steam vs Ice Pulse */}
              {!isIced ? (
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                  {[0, 1].map((i) => (
                    <motion.path
                      key={i}
                      d={`M${10 + i * 10} 28 Q${7 + i * 10} 18 ${12 + i * 10} 6`}
                      fill="none"
                      stroke="#E85D2A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      animate={{ y: [3, -5, 3], opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.8, delay: i * 0.35, repeat: Infinity }}
                    />
                  ))}
                </svg>
              ) : (
                <motion.div
                  animate={{ rotate: [0, 12, -12, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                  style={{ fontSize: '18px' }}
                >
                  ❄️
                </motion.div>
              )}
            </div>
          </div>

          <p style={{ fontSize: '12.5px', color: '#C8BEB2', lineHeight: 1.5 }}>{activeItem.desc}</p>

          {/* Type Selector */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#C8BEB2', marginBottom: '6px' }}>
              PREP / TYPE
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {activeItem.types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  style={{
                    flex: 1,
                    padding: '7px 10px',
                    borderRadius: '9px',
                    border: `1px solid ${selectedType === t ? '#E85D2A' : 'rgba(245,239,230,0.16)'}`,
                    background: selectedType === t ? '#E85D2A' : 'transparent',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#C8BEB2', marginBottom: '6px' }}>
              SIZE / PORTION
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
              {SIZES.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  style={{
                    padding: '7px 6px',
                    borderRadius: '9px',
                    border: `1px solid ${selectedSize.label === s.label ? '#E85D2A' : 'rgba(245,239,230,0.16)'}`,
                    background: selectedSize.label === s.label ? 'rgba(232,93,42,0.2)' : 'transparent',
                    color: '#F5EFE6',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {s.label}
                  {s.delta > 0 && <span style={{ display: 'block', fontSize: '10px', color: '#E85D2A' }}>+₹{s.delta}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Add-ons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {ADDONS.map((a) => {
              const active = selectedAddons.includes(a.label);
              return (
                <button
                  key={a.label}
                  type="button"
                  onClick={() => toggleAddon(a.label)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '999px',
                    border: `1px solid ${active ? '#E85D2A' : 'rgba(245,239,230,0.16)'}`,
                    background: active ? 'rgba(232,93,42,0.22)' : 'transparent',
                    color: '#F5EFE6',
                    fontSize: '11px',
                    cursor: 'pointer',
                  }}
                >
                  + {a.label} (₹{a.price})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={addToCart}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '11px',
              border: 'none',
              background: '#E85D2A',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Plus size={16} /> Add to Order &bull; ₹{configuredPrice}
          </button>
        </div>

        {/* 3. Live Website Cart + Direct Checkout OR WhatsApp Order */}
        <div
          style={{
            background: '#1C1714',
            borderRadius: '18px',
            border: '1px solid rgba(245,239,230,0.14)',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#E85D2A', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ShoppingBag size={14} /> YOUR ORDER BAG
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#C8BEB2' }}>
              25m Delivery
            </span>
          </div>

          {/* Free Shipping Progress */}
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', marginBottom: '6px' }}>
              <Truck size={13} color="#E85D2A" />
              <span>
                {remaining === 0 ? 'Unlocked: Free Express Delivery!' : `Add ₹${remaining} for Free Delivery`}
              </span>
            </div>
            <div style={{ height: '5px', borderRadius: '999px', background: 'rgba(245,239,230,0.12)', overflow: 'hidden' }}>
              <motion.div animate={{ width: `${progress}%` }} style={{ height: '100%', background: remaining === 0 ? '#22C55E' : '#E85D2A' }} />
            </div>
          </div>

          {/* Cart Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
            {cart.length === 0 ? (
              <div style={{ fontSize: '12.5px', color: '#9CA3AF', padding: '16px 0', textAlign: 'center' }}>
                Your bag is empty. Add an item to order.
              </div>
            ) : (
              cart.map((c) => (
                <div
                  key={c.key}
                  style={{
                    padding: '10px',
                    borderRadius: '11px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(245,239,230,0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>{c.name}</div>
                    <div style={{ fontSize: '11px', color: '#C8BEB2' }}>
                      {c.type} &bull; {c.size}
                      {c.addons.length > 0 && ` • +${c.addons.join(', ')}`}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button type="button" onClick={() => updateCartQty(c.key, -1)} style={{ background: 'none', border: 'none', color: '#C8BEB2', cursor: 'pointer' }}>
                      {c.qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                    </button>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{c.qty}</span>
                    <button type="button" onClick={() => updateCartQty(c.key, 1)} style={{ background: 'none', border: 'none', color: '#E85D2A', cursor: 'pointer' }}>
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Actions */}
          <div style={{ borderTop: '1px solid rgba(245,239,230,0.12)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '16px' }}>
              <span>Total</span>
              <span style={{ color: '#E85D2A' }}>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <button
              type="button"
              disabled={cart.length === 0}
              onClick={() => setOrderPlaced(true)}
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '10px',
                border: 'none',
                background: orderPlaced ? '#16A34A' : '#F5EFE6',
                color: orderPlaced ? '#FFFFFF' : '#14110F',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
              }}
            >
              {orderPlaced ? (
                <><CheckCircle2 size={15} /> Order #AC-4092 Confirmed! (25m)</>
              ) : (
                <><Sparkles size={15} /> Pay &amp; Order on Website</>
              )}
            </button>

            <a
              href={waOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '10px',
                border: '1px solid #25D366',
                background: 'rgba(37, 211, 102, 0.12)',
                color: '#86EFAC',
                fontWeight: 600,
                fontSize: '12.5px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
              }}
            >
              <MessageCircle size={15} /> Order via WhatsApp Instead
            </a>
          </div>

          <AnimatePresence>
            {orderPlaced && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  background: 'rgba(22, 163, 74, 0.16)',
                  border: '1px solid #16A34A',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  fontSize: '12px',
                  color: '#DCFCE7',
                }}
              >
                Kitchen ticket <strong>#AC-4092</strong> sent to Bandra Barista &amp; Bakery station. Live tracking SMS sent!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
