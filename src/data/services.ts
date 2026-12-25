export interface ServiceCategory {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  contactCategory: string;
  summary: string;
  exampleUseCase: string;
  description: string;
  offerings: string[];
  deliverables: string[];
  suitableFor: string[];
  faq: { q: string; a: string };
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'websites',
    num: '01',
    title: 'Websites & Web Applications',
    shortTitle: 'Websites',
    contactCategory: 'Website Development',
    summary:
      'Professional websites, landing pages, e-commerce stores, booking platforms, and customer portals built to help you reach and convert your audience.',
    exampleUseCase: 'A clinic booking site, student portfolio, or online store.',
    description:
      'Need a website for your business, personal brand, or new idea? Ardium designs and develops websites that look sharp, work smoothly on mobile devices, and make it easy for visitors to contact or buy from you.',
    offerings: [
      'Business websites & portfolio websites',
      'High-converting landing pages',
      'E-commerce & educational websites',
      'Booking and appointment websites',
      'Custom web applications & customer portals',
      'Admin panels and dashboards',
    ],
    deliverables: [
      'Mobile-responsive design tailored to your brand',
      'Structured pages, sections, and clear navigation',
      'Contact, inquiry, or booking forms',
      'Admin controls where required',
      'Domain setup, deployment, and handover',
    ],
    suitableFor: [
      'Students & freelancers building a portfolio',
      'Local businesses, clinics, and service providers',
      'Startups launching a web product or portal',
    ],
    faq: {
      q: 'Can you also update or redesign my existing website?',
      a: 'Yes. We can refresh an outdated website, fix mobile layout issues, or add new pages and forms without starting from zero if your current setup allows it.',
    },
  },
  {
    id: 'mobile-apps',
    num: '02',
    title: 'Mobile Applications',
    shortTitle: 'Mobile Apps',
    contactCategory: 'Mobile App Development',
    summary:
      'Clean, fast Android and iOS mobile apps for customers, delivery teams, field staff, and startup MVPs.',
    exampleUseCase: 'A customer ordering app or field staff tracking app.',
    description:
      'Whether you need an Android app, an iOS app, or a cross-platform app that runs smoothly on both, we build mobile experiences designed around real everyday use.',
    offerings: [
      'Android, iOS & cross-platform applications',
      'Business & e-commerce applications',
      'Booking and appointment apps',
      'Delivery and operations management apps',
      'Startup MVP applications',
    ],
    deliverables: [
      'Clean mobile UI screens for all core flows',
      'User accounts, notifications, and backend sync',
      'Admin web panel to manage app content or orders',
      'Store-ready builds and deployment support',
    ],
    suitableFor: [
      'Founders launching a first mobile MVP',
      'Retailers and D2C brands wanting a dedicated app',
      'Operations teams coordinating delivery or field staff',
    ],
    faq: {
      q: 'Do I have to pay twice for Android and iOS?',
      a: 'Not necessarily. We often build cross-platform apps from a single codebase so you can launch on both Android and iOS more affordably.',
    },
  },
  {
    id: 'custom-software',
    num: '03',
    title: 'Custom Software',
    shortTitle: 'Custom Software',
    contactCategory: 'Custom Software',
    summary:
      'Tailored billing, inventory, ERP/CRM, and internal management systems built around how your business actually works.',
    exampleUseCase: 'A shop billing & stock system replacing messy spreadsheets.',
    description:
      'Off-the-shelf software often forces you to change how your team works—or pay for dozens of features you never touch. We build practical internal software tailored to your exact workflows.',
    offerings: [
      'Business management, ERP & CRM solutions',
      'Inventory management & billing/invoicing systems',
      'Employee and customer management portals',
      'Custom dashboards & data management systems',
      'Industry-specific software tailored to your operations',
    ],
    deliverables: [
      'Role-based access for owners, staff, and managers',
      'Clean databases replacing scattered Excel sheets',
      'PDF invoices, reports, and exportable records',
      'Training and full source handover',
    ],
    suitableFor: [
      'Shopkeepers, wholesalers, and distributors',
      'PG/hostel, clinic, or coaching operators',
      'Growing teams outgrowing spreadsheets',
    ],
    faq: {
      q: 'Is custom software only for large companies?',
      a: 'No. Even a focused billing, inventory, or tracking tool for a small team can be built cleanly without enterprise pricing.',
    },
  },
  {
    id: 'ai-solutions',
    num: '04',
    title: 'AI Solutions',
    shortTitle: 'AI Solutions',
    contactCategory: 'AI Solutions',
    summary:
      'Practical AI assistants, document Q&A chatbots, smart search, and AI-powered business tools explained in plain language.',
    exampleUseCase: 'A chatbot that answers questions from your own PDFs and catalogs.',
    description:
      'Want a chatbot that answers customer questions using your own price lists and documents? Or smart search across your company files? You do not need to understand AI models or APIs—just tell us what you want it to do.',
    offerings: [
      'AI chatbots & custom AI assistants',
      'Document-based Q&A systems (RAG applications)',
      'AI-powered search & intelligent recommendations',
      'AI integrations into existing websites or software',
      'AI-powered business applications & workflow automation',
    ],
    deliverables: [
      'Assistant trained/grounded on your approved docs or catalog',
      'Clear guardrails so replies stay accurate and helpful',
      'Web widget, internal dashboard, or messaging integration',
      'Easy way to update documents or knowledge later',
    ],
    suitableFor: [
      'Businesses with large catalogs, FAQs, or SOPs',
      'Teams answering the same customer questions daily',
      'Founders adding practical AI features to a product',
    ],
    faq: {
      q: 'Do I need to understand how AI models work?',
      a: 'Not at all. We handle all the technical setup and integration behind the scenes and give you a simple tool your team can use right away.',
    },
  },
  {
    id: 'business-automation',
    num: '05',
    title: 'Business Automation',
    shortTitle: 'Automation',
    contactCategory: 'Business Automation',
    summary:
      'WhatsApp automation, lead follow-ups, email workflows, report generation, and spreadsheet sync that save hours every week.',
    exampleUseCase: 'Auto-replying to WhatsApp leads and saving them to your sheet/CRM.',
    description:
      'If your team spends hours copying data between WhatsApp, emails, and spreadsheets, automation can handle that repetitive work reliably in the background.',
    offerings: [
      'WhatsApp automation & customer support workflows',
      'Lead management & email automation',
      'Data entry & spreadsheet automation',
      'Automated report generation',
      'API integrations & repetitive workflow automation',
    ],
    deliverables: [
      'Connected triggers between your forms, WhatsApp, email, and sheets',
      'Structured lead summaries and instant notifications',
      'Reliable error handling and activity logs',
      'Clear walkthrough so your team stays in control',
    ],
    suitableFor: [
      'Sales and service teams handling daily WhatsApp inquiries',
      'Founders tired of manual copy-paste reporting',
      'Businesses connecting two or more software tools',
    ],
    faq: {
      q: 'Can you automate workflows without replacing the tools we already use?',
      a: 'Yes. In most cases we connect your existing WhatsApp, email, Google Sheets, or CRM so your team does not have to relearn everything.',
    },
  },
  {
    id: 'design-creative',
    num: '06',
    title: 'Graphic & Creative Design',
    shortTitle: 'Design',
    contactCategory: 'Graphic & Creative Design',
    summary:
      'Logos, brand identity, social media graphics, ad creatives, posters, banners, and pitch presentations.',
    exampleUseCase: 'A cohesive brand kit, launch posters, and ad creatives.',
    description:
      'Great software and businesses still need sharp visuals to earn trust. We design clean logos, marketing creatives, product graphics, and presentations that make your brand look credible from day one.',
    offerings: [
      'Logo and brand identity design',
      'Social media graphics & advertising creatives',
      'Marketing posters & promotional banners',
      'Product graphics & presentation decks',
      'Image generation, retouching, and branding materials',
    ],
    deliverables: [
      'Print-ready and web-ready high-resolution exports',
      'Consistent typography, colors, and layout files',
      'Editable source assets where agreed',
    ],
    suitableFor: [
      'New startups needing a clean brand identity',
      'Creators and small businesses running ads or promotions',
      'Founders preparing pitch decks or product launches',
    ],
    faq: {
      q: 'Can I request only graphic design work without a website or app?',
      a: 'Yes. You can hire Ardium purely for branding, social creatives, posters, or presentations.',
    },
  },
  {
    id: 'video-production',
    num: '07',
    title: 'Video Production & Editing',
    shortTitle: 'Video',
    contactCategory: 'Video Production',
    summary:
      'Promotional videos, product ads, social media reels, explainer videos, and clean video editing.',
    exampleUseCase: 'A 45-second product launch video or Instagram reel.',
    description:
      'From product demos and explainer videos to crisp social media reels and promotional ads, we produce and edit video content that communicates your offer clearly.',
    offerings: [
      'Promotional videos & product advertisements',
      'Social media reels & short-form edits',
      'Explainer videos & business promo content',
      'AI-assisted video production & post-production editing',
    ],
    deliverables: [
      'Exported videos sized for web, Instagram, YouTube, or WhatsApp',
      'Clean captions, pacing, and brand-matched graphics',
      'Agreed revision rounds before final delivery',
    ],
    suitableFor: [
      'Businesses launching a new product or offer',
      'Creators and brands growing on short-form video',
      'Founders needing a clear website explainer video',
    ],
    faq: {
      q: 'Do I need to provide raw footage?',
      a: 'You can share your own clips or product screenshots, or we can combine motion graphics, screen recordings, and AI-assisted visuals depending on your project.',
    },
  },
  {
    id: 'audio-voice',
    num: '08',
    title: 'Audio & Voice Solutions',
    shortTitle: 'Audio & Voice',
    contactCategory: 'Audio & Voice',
    summary:
      'Voiceovers, promotional audio, clean audio editing, text-to-speech integrations, and voice-based experiences.',
    exampleUseCase: 'A clean promo voiceover or text-to-speech feature inside an app.',
    description:
      'Clear audio elevates ads, explainer videos, and customer experiences. We provide voiceovers, audio cleanup and editing, and text-to-speech or voice integrations for digital products.',
    offerings: [
      'Voiceovers & AI-generated voice content',
      'Audio editing & cleanup',
      'Promotional audio spots',
      'Text-to-speech integrations & custom voice experiences',
    ],
    deliverables: [
      'Broadcast-clean WAV/MP3 audio files',
      'Multilingual or accent-matched voice options where needed',
      'Integrated voice playback or API setup for web/mobile apps',
    ],
    suitableFor: [
      'Brands producing ads, reels, or explainer videos',
      'Educational platforms adding audio lessons',
      'Apps wanting voice output or accessibility features',
    ],
    faq: {
      q: 'Can audio work be combined with video or app projects?',
      a: 'Yes—we can deliver standalone voiceovers/audio or bundle them directly into your video production or software build.',
    },
  },
];
