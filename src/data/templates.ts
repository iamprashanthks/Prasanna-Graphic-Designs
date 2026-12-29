/**
 * ============================================================================
 * DIGITAL TEMPLATES & PRODUCTS MARKETPLACE CATALOG
 * ============================================================================
 * Sample storefront catalog for Prasanna Graphic Designs.
 * Add, edit, or reorder products here and manage external Gumroad (USD) /
 * Razorpay (INR/UPI) URLs in `src/config/checkout.ts`.
 *
 * Active category routes:
 * - 'all'          -> /templates
 * - 'finance'      -> /templates/finance
 * - 'education'    -> /templates/education
 * - 'productivity' -> /templates/productivity
 * - 'creator'      -> /templates/creator
 *
 * SECURITY RULE:
 * Never place Google Sheets `/copy` links or private asset URLs in this file.
 * Fulfill files strictly through Gumroad or Razorpay post-purchase delivery.
 */

import { checkoutConfig } from '../config/checkout';

export type TemplateNiche =
  | 'all'
  | 'finance'
  | 'education'
  | 'productivity'
  | 'creator';

export type TemplateFormat =
  | 'All Formats'
  | 'Spreadsheet'
  | 'Word'
  | 'Icons'
  | 'Markdown'
  | 'Workspace';

export type TemplatePreviewKey =
  | 'finflow'
  | 'payoff-os'
  | 'taxflow'
  | 'social-icons'
  | 'solo-founder-ai'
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
  { id: 'finance', label: 'Finance', slug: '/templates/finance' },
  { id: 'education', label: 'Education', slug: '/templates/education' },
  { id: 'productivity', label: 'Productivity', slug: '/templates/productivity' },
  { id: 'creator', label: 'Creator', slug: '/templates/creator' },
];

export const formatFilters: TemplateFormat[] = [
  'All Formats',
  'Spreadsheet',
  'Workspace',
  'Word',
  'Icons',
  'Markdown',
];

export const templates: TemplateProduct[] = [
  {
    id: 'finflow',
    title: 'FinFlow — Personal Cashflow & Budget OS',
    description:
      'Sample finance template for automated monthly income, expense, SIP allocation, and savings-rate dashboards with zero formula friction.',
    niche: 'finance',
    categoryLabel: 'Finance',
    format: 'Spreadsheet',
    priceInr: '₹199',
    priceUsd: '$7',
    razorpayUrl: checkoutConfig.finflow.razorpayUrl,
    gumroadUrl: checkoutConfig.finflow.gumroadUrl,
    highlights: [
      '12-month automated cashflow & savings dashboard',
      'Fixed, variable & emergency fund allocation',
      'Delivered securely via checkout confirmation',
    ],
    previewKey: 'finflow',
  },
  {
    id: 'payoff-os',
    title: 'PayOff OS — Smart EMI & Debt Freedom Tracker',
    description:
      'Sample debt payoff template to compare snowball vs. avalanche schedules, simulate extra prepayments, and map your debt-free date.',
    niche: 'finance',
    categoryLabel: 'Finance',
    format: 'Spreadsheet',
    priceInr: '₹199',
    priceUsd: '$7',
    razorpayUrl: checkoutConfig['payoff-os'].razorpayUrl,
    gumroadUrl: checkoutConfig['payoff-os'].gumroadUrl,
    highlights: [
      'Home loan, car EMI & credit card planner',
      'Prepayment interest savings simulator',
      'Printable monthly amortization schedule',
    ],
    previewKey: 'payoff-os',
  },
  {
    id: 'taxflow',
    title: 'TaxFlow — Annual Tax & Deduction Organizer',
    description:
      'Sample tax-prep spreadsheet to track freelance invoices, quarterly estimates, eligible deductions, and year-end filing summaries.',
    niche: 'finance',
    categoryLabel: 'Finance',
    format: 'Spreadsheet',
    priceInr: '₹249',
    priceUsd: '$9',
    razorpayUrl: checkoutConfig.taxflow.razorpayUrl,
    gumroadUrl: checkoutConfig.taxflow.gumroadUrl,
    highlights: [
      'Income, TDS & deductible expense ledger',
      'Old vs. new regime comparison summary',
      'Ready-to-share accountant export sheet',
    ],
    previewKey: 'taxflow',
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
    razorpayUrl: checkoutConfig['500-social-media-icons'].razorpayUrl,
    gumroadUrl: checkoutConfig['500-social-media-icons'].gumroadUrl,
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
    razorpayUrl: checkoutConfig['solo-founders-ai-os'].razorpayUrl,
    gumroadUrl: checkoutConfig['solo-founders-ai-os'].gumroadUrl,
    highlights: [
      'Portable plain Markdown folder structure',
      'Product, marketing & SOP workflow templates',
      'Lifetime updates included',
    ],
    previewKey: 'solo-founder-ai',
  },
  {
    id: 'student-os-workspace',
    title: 'Student OS Workspace',
    description:
      'All-in-one semester dashboard for lecture notes, exam revision trackers, assignment deadlines, and GPA monitoring.',
    niche: 'education',
    categoryLabel: 'Education',
    format: 'Workspace',
    priceInr: '₹199',
    priceUsd: '$7',
    razorpayUrl: checkoutConfig['student-os-workspace'].razorpayUrl,
    gumroadUrl: checkoutConfig['student-os-workspace'].gumroadUrl,
    highlights: [
      'Course hub with spaced-repetition tracker',
      'Deadline calendar & study session log',
      'Instant post-purchase setup instructions',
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
    razorpayUrl: checkoutConfig['client-proposal-word-kit'].razorpayUrl,
    gumroadUrl: checkoutConfig['client-proposal-word-kit'].gumroadUrl,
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
      'Minimal planning system to map quarterly goals into calm daily priorities, time blocks, and Friday reviews.',
    niche: 'productivity',
    categoryLabel: 'Productivity',
    format: 'Workspace',
    priceInr: '₹149',
    priceUsd: '$5',
    razorpayUrl: checkoutConfig['weekly-focus-planner-notion'].razorpayUrl,
    gumroadUrl: checkoutConfig['weekly-focus-planner-notion'].gumroadUrl,
    highlights: [
      'Daily top-3 priority focus view',
      'Weekly reflection & bottleneck review',
      'Zero-clutter mobile-friendly dashboard',
    ],
    previewKey: 'weekly-focus',
  },
];
