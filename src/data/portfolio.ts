export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  problem: string;
  solution: string;
  technologies: string[];
  liveUrl?: string;
  note?: string;
}

/**
 * Add new genuine projects here to automatically render them in the Work Showcase.
 * Only publish real projects with verified links and permission.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ardium-web',
    name: 'Ardium Digital Platform',
    category: 'Website Development & Brand Design',
    problem:
      'Individuals and small businesses often struggle to understand technical agency offerings or estimate where to start.',
    solution:
      'Designed and built a fast, accessible multi-page web platform featuring an eight-category service catalogue, an interactive project estimator, and a server-validated inquiry pipeline.',
    technologies: ['React', 'TypeScript', 'Vite', 'Cloudflare Workers'],
    liveUrl: 'https://ardium.tech',
    note: 'Built in-house by Ardium',
  },
];
