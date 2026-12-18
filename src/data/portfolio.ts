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
 * Genuine projects built by Ardium.
 * Only publish real projects with verified links and permission.
 * Do not fabricate client case studies, metrics, or screenshots.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ardium-web',
    name: 'Ardium Digital Platform',
    category: 'Web Application & Brand System',
    year: '2026',
    whatItDoes:
      'A multi-page digital studio platform that guides visitors from rough ideas to scoped project inquiries across eight service disciplines.',
    problem:
      'Individuals and small businesses often struggle to understand technical agency offerings or figure out how to scope a project before reaching out.',
    solution:
      'Designed and engineered a fast single-page web application with an interactive eight-service catalog, a preliminary project scope estimator, and a server-validated inquiry pipeline on Cloudflare Workers.',
    technologies: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers'],
    liveUrl: 'https://ardium.tech',
    note: 'In-House Studio Build',
    hasScreenshot: false,
  },
];
