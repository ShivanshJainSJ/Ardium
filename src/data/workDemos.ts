export type DemoCategoryId =
  | 'all'
  | 'websites'
  | 'mobile-apps'
  | 'whatsapp-ai'
  | 'audits-tools'
  | 'creative-brand';

export type AudienceTag =
  | 'All'
  | 'Local & Retail'
  | 'B2B & Industrial'
  | 'Professionals'
  | 'Creators & D2C';

export interface WorkDemoMeta {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<DemoCategoryId, 'all'>;
  categoryLabel: string;
  audience: Exclude<AudienceTag, 'All'>[];
  pillarTag: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  defaultViewport: 'desktop' | 'mobile' | 'reel';
  highlights: string[];
  estimatedDelivery: string;
}

export const DEMO_CATEGORIES: { id: DemoCategoryId; label: string; count: number }[] = [
  { id: 'all', label: 'All Demos', count: 12 },
  { id: 'websites', label: 'Custom Websites', count: 4 },
  { id: 'mobile-apps', label: 'Mobile Apps', count: 2 },
  { id: 'whatsapp-ai', label: 'WhatsApp & AI Bots', count: 2 },
  { id: 'audits-tools', label: 'Audits & Growth Tools', count: 2 },
  { id: 'creative-brand', label: 'Creative & Brand Kits', count: 2 },
];

export const AUDIENCE_TAGS: AudienceTag[] = [
  'All',
  'Local & Retail',
  'B2B & Industrial',
  'Professionals',
  'Creators & D2C',
];

export const WORK_DEMOS: WorkDemoMeta[] = [
  {
    id: 'jain-saree',
    title: 'Jain Saree & Heritage Couture',
    subtitle: 'Gopuram-arch lookbook, weave filter & bridal video-call booking drawer.',
    category: 'websites',
    categoryLabel: 'Custom Website',
    audience: ['Local & Retail', 'Creators & D2C'],
    pillarTag: 'PILLAR A · ETHNIC RETAIL',
    accentColor: '#5B1423',
    bgColor: '#FAF6F0',
    textColor: '#5B1423',
    borderColor: '#C59B47',
    defaultViewport: 'desktop',
    highlights: ['Weave Filter', 'Fanned Lookbook', 'Bridal Video Slot'],
    estimatedDelivery: '10–14 Days',
  },
  {
    id: 'aurelia-skin',
    title: 'Aurelia Skin & Laser Clinic',
    subtitle: 'Laser-scan protocol cards, live slot picker & instant VIP Boarding Pass.',
    category: 'websites',
    categoryLabel: 'Custom Website',
    audience: ['Professionals', 'Local & Retail'],
    pillarTag: 'PILLAR A · AESTHETIC CLINIC',
    accentColor: '#B4835A',
    bgColor: '#F7F4EF',
    textColor: '#1C1917',
    borderColor: '#B4835A',
    defaultViewport: 'desktop',
    highlights: ['Laser Scan UI', 'Slot Picker', 'VIP QR Pass'],
    estimatedDelivery: '7–12 Days',
  },
  {
    id: 'artisan-crust',
    title: 'Artisan Crust & Cafe Platform',
    subtitle: 'Full cafe food & D2C ordering with type/size motion, cart checkout & WhatsApp order.',
    category: 'websites',
    categoryLabel: 'Custom Website',
    audience: ['Local & Retail', 'Creators & D2C'],
    pillarTag: 'PILLAR A · CAFE & D2C',
    accentColor: '#E85D2A',
    bgColor: '#14110F',
    textColor: '#F5EFE6',
    borderColor: '#E85D2A',
    defaultViewport: 'desktop',
    highlights: ['Type/Size Motion', 'Live Website Cart', 'WhatsApp Order'],
    estimatedDelivery: '10–14 Days',
  },
  {
    id: 'form-vaastu',
    title: 'Form & Vaastu Architects',
    subtitle: 'Swiss grid studio with 5600K/2700K lighting toggle & live BOQ calculator.',
    category: 'websites',
    categoryLabel: 'Custom Website',
    audience: ['B2B & Industrial', 'Professionals'],
    pillarTag: 'PILLAR A · ARCHITECTURE B2B',
    accentColor: '#0A0A0A',
    bgColor: '#FFFFFF',
    textColor: '#0A0A0A',
    borderColor: '#E4E4E7',
    defaultViewport: 'desktop',
    highlights: ['Self-Draw Plan', 'Day/Evening Toggle', 'Turnkey BOQ'],
    estimatedDelivery: '12–16 Days',
  },
  {
    id: 'quickbite-kirana',
    title: 'QuickBite & Kirana Store App',
    subtitle: 'Flutter local commerce simulator with cart bounce & live rider ETA map.',
    category: 'mobile-apps',
    categoryLabel: 'Mobile App (Flutter)',
    audience: ['Local & Retail'],
    pillarTag: 'PILLAR B · LOCAL COMMERCE APP',
    accentColor: '#10B981',
    bgColor: '#ECFDF5',
    textColor: '#064E3B',
    borderColor: '#10B981',
    defaultViewport: 'mobile',
    highlights: ['Spring Cart', '4-Tab Nav', 'Live Rider Map'],
    estimatedDelivery: '3–5 Weeks',
  },
  {
    id: 'kinetix-fit',
    title: 'Kinetix Fit & Studio App',
    subtitle: 'Boutique Pilates & fitness app with readiness ring, mat booking & QR check-in.',
    category: 'mobile-apps',
    categoryLabel: 'Mobile App (Flutter)',
    audience: ['Creators & D2C', 'Professionals'],
    pillarTag: 'PILLAR B · FITNESS & STUDIO APP',
    accentColor: '#A3E635',
    bgColor: '#09090B',
    textColor: '#FAFAFA',
    borderColor: '#A3E635',
    defaultViewport: 'mobile',
    highlights: ['Readiness Ring', 'Mat Booking', 'QR Studio Pass'],
    estimatedDelivery: '3–5 Weeks',
  },
  {
    id: 'whatsapp-quote-bot',
    title: '24/7 Lead Qualifier & PDF Quote Bot',
    subtitle: 'WhatsApp Business AI + real-time Ardium CRM lead scoring & PDF estimate.',
    category: 'whatsapp-ai',
    categoryLabel: 'WhatsApp & AI Bot',
    audience: ['B2B & Industrial', 'Local & Retail', 'Professionals'],
    pillarTag: 'PILLAR C · WHATSAPP AUTOMATION',
    accentColor: '#075E54',
    bgColor: '#ECE5DD',
    textColor: '#111B21',
    borderColor: '#25D366',
    defaultViewport: 'desktop',
    highlights: ['Typing Indicator', 'PDF Estimate', 'Live CRM Sync'],
    estimatedDelivery: '5–8 Days',
  },
  {
    id: 'insta-reel-funnel',
    title: 'Instagram Reel-to-WhatsApp Funnel',
    subtitle: 'Comment "PRICE" on Reel -> instant DM trigger -> WhatsApp checkout with code.',
    category: 'whatsapp-ai',
    categoryLabel: 'WhatsApp & AI Bot',
    audience: ['Creators & D2C', 'Local & Retail'],
    pillarTag: 'PILLAR C · SOCIAL CONVERSION',
    accentColor: '#E1306C',
    bgColor: '#121212',
    textColor: '#FAFAFA',
    borderColor: '#E1306C',
    defaultViewport: 'desktop',
    highlights: ['Reel Comment Hook', 'Instant Auto-DM', 'REEL15 Checkout'],
    estimatedDelivery: '4–7 Days',
  },
  {
    id: 'ardium-audit',
    title: 'Ardium Audit — Bilingual Report',
    subtitle: 'English + हिन्दी live-translating performance, SEO & security diagnostic.',
    category: 'audits-tools',
    categoryLabel: 'Audit & Growth Tool',
    audience: ['B2B & Industrial', 'Local & Retail', 'Professionals'],
    pillarTag: 'PILLAR D · BILINGUAL AUDIT',
    accentColor: '#5950FC',
    bgColor: '#09090B',
    textColor: '#FAFAFA',
    borderColor: '#5950FC',
    defaultViewport: 'desktop',
    highlights: ['EN / हिन्दी Toggle', 'Radial Gauges', 'Before vs After'],
    estimatedDelivery: 'Free 48h Audit',
  },
  {
    id: 'missed-leads-calc',
    title: '60-Second "Missed Leads" Calculator',
    subtitle: 'Interactive revenue-leak diagnostic showing monthly ₹ lost to slow replies.',
    category: 'audits-tools',
    categoryLabel: 'Audit & Growth Tool',
    audience: ['B2B & Industrial', 'Local & Retail', 'Professionals'],
    pillarTag: 'PILLAR D · ROI DIAGNOSTIC',
    accentColor: '#5950FC',
    bgColor: '#FAFAFA',
    textColor: '#09090B',
    borderColor: '#5950FC',
    defaultViewport: 'desktop',
    highlights: ['3 Live Sliders', '₹ Leak Counter', 'Recovery Plan'],
    estimatedDelivery: 'Included Growth Tool',
  },
  {
    id: 'brand-kit-generator',
    title: 'Brand Identity & Style System Board',
    subtitle: '3-brand live switcher with copyable hex tokens, logo grid & social mockups.',
    category: 'creative-brand',
    categoryLabel: 'Creative & Brand Kit',
    audience: ['Creators & D2C', 'Professionals'],
    pillarTag: 'PILLAR E · BRAND SYSTEMS',
    accentColor: '#5950FC',
    bgColor: '#FFFFFF',
    textColor: '#09090B',
    borderColor: '#E4E4E7',
    defaultViewport: 'desktop',
    highlights: ['3 Brand Themes', 'Click-to-Copy Hex', 'Logo Grid'],
    estimatedDelivery: '5–9 Days',
  },
  {
    id: 'motion-ad-player',
    title: 'Motion Ad & 2D Explainer Storyboard',
    subtitle: '9:16 kinetic-typography player with 0:00–0:15 scrubber & scene jumps.',
    category: 'creative-brand',
    categoryLabel: 'Creative & Brand Kit',
    audience: ['Creators & D2C', 'Local & Retail'],
    pillarTag: 'PILLAR E · MOTION & REELS',
    accentColor: '#5950FC',
    bgColor: '#09090B',
    textColor: '#FAFAFA',
    borderColor: '#5950FC',
    defaultViewport: 'reel',
    highlights: ['9:16 Storyboard', '15s Scrubber', 'Kinetic Type'],
    estimatedDelivery: '3–6 Days',
  },
];
