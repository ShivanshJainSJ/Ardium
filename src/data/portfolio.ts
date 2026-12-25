export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  year: string;
  whatItDoes: string;
  problem: string;
  solution: string;
  technologies: string[];
  liveUrl?: string;
  note?: string;
  hasScreenshot?: boolean;
}

/**
 * Genuine projects, products, and working demos built by Ardium.
 * Only publish real builds with verified details.
 * Do not fabricate client case studies, metrics, or screenshots.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ardium-web',
    name: 'Ardium Digital Platform',
    category: 'Web Application & Brand System',
    year: '2026',
    whatItDoes:
      'A multi-page web application that guides visitors from rough ideas to scoped project inquiries across eight service disciplines.',
    problem:
      'Individuals and small businesses often struggle to understand technical offerings or figure out how to scope a project before reaching out.',
    solution:
      'Designed and engineered a multi-page React web application at ardium.tech with an interactive eight-service catalog, a preliminary project scope estimator, and a server-validated inquiry pipeline on Cloudflare Workers.',
    technologies: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers'],
    note: 'In-House Platform Build',
    hasScreenshot: true,
  },
];

export interface ProductDemoCard {
  id: string;
  name: string;
  tag: 'PRODUCT BUILD' | 'WORKING DEMO';
  stack: string[];
  summary: string;
}

export const PRODUCT_AND_DEMO_CARDS: ProductDemoCard[] = [
  {
    id: 'tonnex',
    name: 'TonneX',
    tag: 'PRODUCT BUILD',
    stack: ['FastAPI', 'Flutter', 'PostgreSQL'],
    summary:
      'B2B Indian steel & scrap mandi intelligence platform with automated price normalization, deduplication, and admin AUTO/MANUAL pricing controls.',
  },
  {
    id: 'whatsapp-ai-agent',
    name: 'WhatsApp AI Lead & Support Agent',
    tag: 'WORKING DEMO',
    stack: ['Python', 'RAG', 'WhatsApp Cloud API', 'Google Sheets'],
    summary:
      'Automated inbound lead qualification, document Q&A assistant, and instant CRM/spreadsheet sync.',
  },
  {
    id: 'ops-billing-portal',
    name: 'Operations & Billing Portal',
    tag: 'WORKING DEMO',
    stack: ['React', 'TypeScript', 'FastAPI'],
    summary:
      'Role-based ERP and inventory dashboard with live analytics, invoicing, and staff access controls.',
  },
];
