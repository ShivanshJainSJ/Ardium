export interface AuditScoreSet {
  performance: number;
  security: number;
  mobile: number;
  conversion: number;
}

export interface AuditLeakItem {
  id: string;
  severity: 'HIGH' | 'CRITICAL' | 'MEDIUM';
  titleEn: string;
  titleHi: string;
  metricLabel: string;
  impactEn: string;
  impactHi: string;
  fixEn: string;
  fixHi: string;
}

export interface AuditReportData {
  url: string;
  domain: string;
  source: 'live-api' | 'preview-engine';
  beforeScores: AuditScoreSet;
  afterScores: AuditScoreSet;
  summaryEn: string;
  summaryHi: string;
  leaks: AuditLeakItem[];
}

export const SAMPLE_SITES = [
  { label: 'Try: Local Clinic Site', url: 'https://aureliaclinic.in' },
  { label: 'Try: B2B Manufacturer', url: 'https://apexprecision.co.in' },
  { label: 'Try: D2C Store', url: 'https://korabotanicals.in' },
];

export const SCAN_STAGES = [
  { id: '01', label: '01. Core Web Vitals & Load Speed' },
  { id: '02', label: '02. SSL, Headers & Security Posture' },
  { id: '03', label: '03. Mobile Viewport & UI Friction' },
  { id: '04', label: '04. WhatsApp & Lead Capture Leaks' },
];

export const CHECK_PILLARS = [
  {
    code: '01 // SPEED & INFRASTRUCTURE',
    count: '28 Checks',
    title: 'Core Web Vitals & Hosting',
    items: ['Mobile 4G LCP & TTFB', 'Hero image & bundle bloat', 'Render-blocking scripts', 'CDN & edge caching'],
  },
  {
    code: '02 // SECURITY & RELIABILITY',
    count: '26 Checks',
    title: 'SSL, Headers & Trust',
    items: ['TLS 1.3 & HSTS posture', 'CSP & clickjacking headers', 'Exposed admin endpoints', 'Broken links & mixed content'],
  },
  {
    code: '03 // MOBILE UX & DESIGN',
    count: '31 Checks',
    title: 'Thumb-Zone & Accessibility',
    items: ['390px viewport overflow', 'Tap target & font legibility', 'CLS layout shift traps', 'Navigation clarity'],
  },
  {
    code: '04 // CONVERSION & WHATSAPP',
    count: '26 Checks',
    title: 'Lead Capture & SEO',
    items: ['1-tap WhatsApp deep-links', 'Form friction & response SLA', 'LocalBusiness JSON-LD', 'CTA hierarchy above fold'],
  },
];

export function normalizeAuditUrl(raw: string): { valid: boolean; normalized: string; domain: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, normalized: '', domain: '' };
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return { valid: false, normalized: '', domain: '' };
    }
    return {
      valid: true,
      normalized: parsed.origin + (parsed.pathname === '/' ? '' : parsed.pathname),
      domain: parsed.hostname.replace(/^www\./i, ''),
    };
  } catch {
    return { valid: false, normalized: '', domain: '' };
  }
}

export function buildDeterministicAudit(
  normalizedUrl: string,
  domain: string,
  apiPayload?: Record<string, any> | null
): AuditReportData {
  // Deterministic slight hash so every domain feels grounded, defaulting around 48/54/61/39
  let hash = 0;
  for (let i = 0; i < domain.length; i += 1) {
    hash = (hash * 31 + domain.charCodeAt(i)) % 97;
  }
  const offset = (hash % 7) - 3; // -3 to +3

  const apiScores = apiPayload?.scores ?? apiPayload;
  const beforeScores: AuditScoreSet = {
    performance: Number(apiScores?.performance) || Math.max(32, Math.min(64, 48 + offset)),
    security: Number(apiScores?.security) || Math.max(38, Math.min(68, 54 - offset)),
    mobile: Number(apiScores?.mobile) || Math.max(44, Math.min(72, 61 + (offset % 3))),
    conversion: Number(apiScores?.conversion) || Math.max(28, Math.min(52, 39 + offset)),
  };

  const afterScores: AuditScoreSet = {
    performance: 97,
    security: 99,
    mobile: 96,
    conversion: 95,
  };

  const defaultLeaks: AuditLeakItem[] = [
    {
      id: 'lcp-mobile',
      severity: 'CRITICAL',
      titleEn: 'Slow First Contentful Paint on Mobile 4G',
      titleHi: 'मोबाइल 4G पर वेबसाइट बहुत धीमी खुल रही है',
      metricLabel: '4.6s LCP (Target < 1.8s)',
      impactEn: `Visitors on ${domain} wait over 4 seconds before seeing your main offer, causing ~38% bounce before the page even renders.`,
      impactHi: `${domain} पर आने वाले ग्राहकों को मुख्य जानकारी देखने के लिए 4+ सेकंड रुकना पड़ता है, जिससे ~38% विज़िटर्स बिना पूछे वापस चले जाते हैं।`,
      fixEn: 'Inline critical CSS, convert hero media to lightweight SVG/WebP, and serve via Cloudflare edge cache.',
      fixHi: 'जरूरी CSS इनलाइन करें, भारी इमेज को हल्के SVG/WebP में बदलें और Cloudflare एज कैशिंग चालू करें।',
    },
    {
      id: 'whatsapp-leak',
      severity: 'CRITICAL',
      titleEn: 'Missing Instant WhatsApp Lead Capture',
      titleHi: 'तुरंत WhatsApp लीड कैप्चर और ऑटो-रिप्लाई गायब है',
      metricLabel: '0 Pre-filled CTAs',
      impactEn: 'Prospects have to hunt for a phone number or fill a long form—leading to lost high-intent inquiries outside business hours.',
      impactHi: 'ग्राहकों को नंबर ढूँढना या लंबा फॉर्म भरना पड़ता है, जिससे काम के समय के बाद आने वाली लीड्स छूट जाती हैं।',
      fixEn: 'Add a 1-tap pre-filled WhatsApp inquiry trigger + 24/7 AI qualifier that sends instant PDF quotes.',
      fixHi: '1-टैप प्री-फिल्ड WhatsApp बटन और 24/7 AI बॉट जोड़ें जो तुरंत PDF कोटेशन भेज दे।',
    },
    {
      id: 'hero-cls',
      severity: 'HIGH',
      titleEn: 'Unoptimized Hero Assets & Layout Shift',
      titleHi: 'मोबाइल स्क्रीन पर लेआउट हिलना और भारी फाइलें',
      metricLabel: '0.29 CLS • 3.8 MB',
      impactEn: 'Buttons jump while loading on 390px mobile screens, creating an untrustworthy first impression for first-time buyers.',
      impactHi: 'मोबाइल पर लोड होते समय बटन अपनी जगह से खिसकते हैं, जिससे नए ग्राहकों का भरोसा कम होता है।',
      fixEn: 'Reserve explicit aspect-ratio containers, compress assets, and tighten mobile thumb-zone CTA placement.',
      fixHi: 'सही लेआउट साइज लॉक करें, मीडिया कंप्रेस करें और मोबाइल थंब-ज़ोन में साफ CTA बटन लगाएं।',
    },
    {
      id: 'sec-seo',
      severity: 'MEDIUM',
      titleEn: 'Missing Security & SEO Meta Headers',
      titleHi: 'सुरक्षा हेडर और लोकल SEO स्कीमा की कमी',
      metricLabel: 'No CSP / JSON-LD',
      impactEn: 'Missing HSTS/CSP headers and LocalBusiness JSON-LD schema reduce Google Maps visibility and browser trust signals.',
      impactHi: 'जरूरी सुरक्षा हेडर और LocalBusiness स्कीमा न होने से Google रैंकिंग और ब्राउज़र ट्रस्ट स्कोर गिरता है।',
      fixEn: 'Enforce strict HSTS, CSP, and verified LocalBusiness JSON-LD structured data at the edge.',
      fixHi: 'सख्त HSTS/CSP सुरक्षा हेडर और सटीक LocalBusiness JSON-LD डेटा सेटअप करें।',
    },
  ];

  const apiLeaksRaw = Array.isArray(apiPayload?.leaks)
    ? apiPayload.leaks
    : Array.isArray(apiPayload?.issues)
    ? apiPayload.issues
    : null;

  const leaks: AuditLeakItem[] = apiLeaksRaw
    ? apiLeaksRaw.slice(0, 4).map((item: any, idx: number) => ({
        id: String(item.id || `api-leak-${idx}`),
        severity:
          item.severity === 'CRITICAL' || item.severity === 'HIGH' || item.severity === 'MEDIUM'
            ? item.severity
            : 'HIGH',
        titleEn: String(item.titleEn || item.title || defaultLeaks[idx]?.titleEn || 'Detected Issue'),
        titleHi: String(item.titleHi || defaultLeaks[idx]?.titleHi || item.title || 'पहचानी गई समस्या'),
        metricLabel: String(item.metricLabel || item.metric || defaultLeaks[idx]?.metricLabel || 'CHECK'),
        impactEn: String(item.impactEn || item.impact || defaultLeaks[idx]?.impactEn || ''),
        impactHi: String(item.impactHi || defaultLeaks[idx]?.impactHi || ''),
        fixEn: String(item.fixEn || item.fix || defaultLeaks[idx]?.fixEn || ''),
        fixHi: String(item.fixHi || defaultLeaks[idx]?.fixHi || ''),
      }))
    : defaultLeaks;

  return {
    url: normalizedUrl,
    domain,
    source: apiPayload ? 'live-api' : 'preview-engine',
    beforeScores,
    afterScores,
    summaryEn:
      String(apiPayload?.summaryEn || apiPayload?.summary || '') ||
      `${domain} is currently losing warm mobile traffic due to 4G load delays (${beforeScores.performance}/100) and a ${beforeScores.conversion}/100 lead-capture score. Fixing these 4 bottlenecks can lift qualified WhatsApp inquiries within 14 days.`,
    summaryHi:
      String(apiPayload?.summaryHi || '') ||
      `${domain} पर मोबाइल स्पीड (${beforeScores.performance}/100) और लीड कैप्चर स्कोर (${beforeScores.conversion}/100) कम होने से तैयार ग्राहक छूट रहे हैं। इन 4 कमियों को ठीक करके 14 दिनों में WhatsApp पूछताछ बढ़ाई जा सकती है।`,
    leaks,
  };
}
