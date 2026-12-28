/**
 * ============================================================================
 * DIGITAL TEMPLATES & PRODUCTS MARKETPLACE CATALOG
 * ============================================================================
 * Easily add, edit, or update pricing and payment links here.
 *
 * Niche slugs sync directly with clean hash routes:
 * - 'all'          -> /templates
 * - 'education'    -> /templates/education
 * - 'finance'      -> /templates/finance
 * - 'productivity' -> /templates/productivity
 * - 'creator'      -> /templates/creator
 * - 'websites'     -> /websites
 *
 * To connect live payment checkouts, replace '#' in `razorpayUrl` or
 * `gumroadUrl` with your live Razorpay Payment Page or Gumroad product URL.
 */

export type TemplateNiche =
  | 'all'
  | 'education'
  | 'finance'
  | 'productivity'
  | 'creator'
  | 'websites';

export type TemplateFormat =
  | 'All Formats'
  | 'Excel'
  | 'Notion'
  | 'Word'
  | 'Website'
  | 'Icons'
  | 'Markdown';

export type TemplatePreviewKey =
  | 'family-budget'
  | 'payoff-os'
  | 'social-icons'
  | 'solo-founder-ai'
  | 'html-portfolio'
  | 'student-os'
  | 'proposal-word'
  | 'weekly-focus';

export interface NicheTab {
  id: TemplateNiche;
  label: string;
  slug: string;
}

export interface TemplateProduct {
  id: string;
  title: string;
  description: string;
  niche: Exclude<TemplateNiche, 'all'>;
  categoryLabel: string;
  format: Exclude<TemplateFormat, 'All Formats'>;
  priceInr: string;
  priceUsd: string;
  isFree?: boolean;
  razorpayUrl: string;
  gumroadUrl: string;
  highlights: string[];
  previewKey: TemplatePreviewKey;
}

export const nicheTabs: NicheTab[] = [
  { id: 'all', label: 'All', slug: '/templates' },
  { id: 'education', label: 'Education', slug: '/templates/education' },
  { id: 'finance', label: 'Finance', slug: '/templates/finance' },
  { id: 'productivity', label: 'Productivity', slug: '/templates/productivity' },
  { id: 'creator', label: 'Creator', slug: '/templates/creator' },
  { id: 'websites', label: 'Websites', slug: '/websites' },
];

export const formatFilters: TemplateFormat[] = [
  'All Formats',
  'Excel',
  'Notion',
  'Word',
  'Website',
  'Icons',
  'Markdown',
];

export const templates: TemplateProduct[] = [
  {
    id: 'monthly-family-budget',
    title: 'Monthly Family Budget & Savings Tracker',
    description:
      'Automated household income, expense, and savings-rate spreadsheet with clean monthly summaries and zero formula friction.',
    niche: 'finance',
    categoryLabel: 'Finance',
    format: 'Excel',
    priceInr: '₹149',
    priceUsd: '$5',
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      '12-month automated summary dashboard',
      'Fixed, variable & emergency fund split',
      'Works in Microsoft Excel & Google Sheets',
    ],
    previewKey: 'family-budget',
  },
  {
    id: 'payoff-os-debt-tracker',
    title: 'PayOff OS — Smart EMI & Debt Freedom Tracker',
    description:
      'Compare snowball vs. avalanche payoff schedules, simulate extra prepayments, and visualize your exact debt-free date.',
    niche: 'finance',
    categoryLabel: 'Finance',
    format: 'Excel',
    priceInr: '₹199',
    priceUsd: '$7',
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      'Home loan, car EMI & credit card planner',
      'Prepayment interest savings calculator',
      'Clean printable amortization schedule',
    ],
    previewKey: 'payoff-os',
  },
  {
    id: '500-social-media-icons',
    title: '500+ Social Media Icons Pack',
    description:
      'Crisp, pixel-aligned vector icon library in outline, solid, and monochrome styles ready for Figma, Canva, and web builds.',
    niche: 'creator',
    categoryLabel: 'Creator',
    format: 'Icons',
    priceInr: 'Free',
    priceUsd: '$7',
    isFree: false,
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      'SVG + transparent PNG in 24px & 48px grids',
      'Consistent 1.75px stroke geometry',
      'Commercial license for client projects',
    ],
    previewKey: 'social-icons',
  },
  {
    id: 'solo-founders-ai-os',
    title: 'The Solo Founder’s AI Operating System',
    description:
      'Structured Markdown playbooks, prompt workflows, and weekly operating rituals built for one-person digital businesses.',
    niche: 'creator',
    categoryLabel: 'Creator',
    format: 'Markdown',
    priceInr: '₹499',
    priceUsd: '$19',
    razorpayUrl: '#',
    gumroadUrl: 'https://prashanth8.gumroad.com/l/solo-founders-ai-os',
    highlights: [
      'Ready for Obsidian, Notion & local folders',
      'Product, marketing & SOP workflow templates',
      'Lifetime updates included',
    ],
    previewKey: 'solo-founder-ai',
  },
  {
    id: 'free-html-portfolio-templates',
    title: 'Free HTML Portfolio Templates',
    description:
      'Lightweight, zero-dependency HTML and Tailwind CSS starter kits for designers, developers, and freelancers launching fast.',
    niche: 'websites',
    categoryLabel: 'Portfolio',
    format: 'Website',
    priceInr: 'Free',
    priceUsd: 'Free',
    isFree: true,
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      'Responsive desktop & mobile grid layouts',
      'Clean semantic HTML with easy JSON edits',
      'Deploy free on GitHub Pages or Vercel',
    ],
    previewKey: 'html-portfolio',
  },
  {
    id: 'student-os-workspace',
    title: 'Student OS Workspace',
    description:
      'All-in-one semester dashboard for lecture notes, exam revision trackers, assignment deadlines, and GPA monitoring.',
    niche: 'education',
    categoryLabel: 'Education',
    format: 'Notion',
    priceInr: '₹199',
    priceUsd: '$7',
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      'Course hub with spaced-repetition tracker',
      'Deadline calendar & study session log',
      'One-click duplicate into your Notion account',
    ],
    previewKey: 'student-os',
  },
  {
    id: 'client-proposal-word-kit',
    title: 'Studio Proposal & Scope Document Kit',
    description:
      'Clean, client-ready Microsoft Word templates for project proposals, pricing schedules, and creative briefs.',
    niche: 'productivity',
    categoryLabel: 'Productivity',
    format: 'Word',
    priceInr: '₹149',
    priceUsd: '$5',
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      'A4 & US Letter print-ready DOCX layouts',
      'Editable pricing tables & milestone charts',
      'Clean minimalist typography styles',
    ],
    previewKey: 'proposal-word',
  },
  {
    id: 'weekly-focus-planner-notion',
    title: 'Weekly Focus & Deep Work Planner',
    description:
      'Minimal Notion planning system to map quarterly goals into calm daily priorities, time blocks, and Friday reviews.',
    niche: 'productivity',
    categoryLabel: 'Productivity',
    format: 'Notion',
    priceInr: '₹149',
    priceUsd: '$5',
    razorpayUrl: '#',
    gumroadUrl: '#',
    highlights: [
      'Daily top-3 priority focus view',
      'Weekly reflection & bottleneck review',
      'Zero clutter mobile-friendly dashboard',
    ],
    previewKey: 'weekly-focus',
  },
];
