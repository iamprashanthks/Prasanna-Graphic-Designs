/**
 * ============================================================================
 * LIVE WEB PROJECTS CATALOG
 * ============================================================================
 * Add, edit, or reorder live web projects here.
 * Each item renders automatically in the Projects Showcase (/projects).
 *
 * previewKey selects a bespoke miniature UI preview in ProjectPreview.tsx.
 * You can also set an optional `previewImage` path (e.g. "/images/my-og.jpg")
 * to display a custom 16:9 OpenGraph screenshot instead.
 */

export type ProjectPreviewKey =
  | 'easyresume'
  | 'birthday'
  | 'graha-sthithi'
  | 'bookmarks'
  | 'streakflow'
  | 'sol-luna'
  | 'chronos';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  url: string;
  type: string;
  stack: string;
  previewKey: ProjectPreviewKey;
  previewImage?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'easyresume-ai',
    title: 'EasyResume AI',
    description:
      'Free 4-module AI career platform featuring a Resume Builder, ATS Checker, sub-30s job tailoring, and Cover Letter Generator.',
    url: 'https://easyresume-ai.vercel.app/',
    type: 'Career Platform',
    stack: 'AI Web App',
    previewKey: 'easyresume',
  },
  {
    id: 'whose-birthday-is-today',
    title: 'Whose Birthday Is Today?',
    description:
      'Zero-build web app powered by Wikidata, Wikipedia, and TMDB APIs to discover notable celebrity birthdays every day.',
    url: 'https://whose-birthday-is-today.vercel.app/',
    type: 'Discovery Tool',
    stack: 'Public APIs',
    previewKey: 'birthday',
  },
  {
    id: 'graha-sthithi',
    title: 'Graha Sthithi (Live Kerala Panchangam)',
    description:
      'Interactive Vedic ephemeris and Kerala Panchangam application with Combustion exports and a live Planet Transit tracker.',
    url: 'https://iamprashanthks.github.io/Graha-Sthithi-Live-Kerala-Panchangam/',
    type: 'Vedic Ephemeris',
    stack: 'Interactive Utility',
    previewKey: 'graha-sthithi',
  },
  {
    id: 'smart-bookmark-manager',
    title: 'Smart Bookmark Manager (AI)',
    description:
      'Zero-backend bookmark organizer with custom folder hierarchies, automatic page metadata extraction, and JSON import/export.',
    url: 'https://ai-bookmark-manager-smart.vercel.app/',
    type: 'Productivity',
    stack: 'Local-First App',
    previewKey: 'bookmarks',
  },
  {
    id: 'streakflow',
    title: 'StreakFlow',
    description:
      'Clean, distraction-free daily habit and streak-tracking web application engineered for speed and clarity on GitHub Pages.',
    url: 'https://iamprashanthks.github.io/StreakFlow/',
    type: 'Habit Tracker',
    stack: 'GitHub Pages',
    previewKey: 'streakflow',
  },
  {
    id: 'sol-luna',
    title: 'Sol Luna',
    description:
      'Minimal solar and lunar utility web application deployed on Vercel with crisp daylight-inspired typography and responsive layout.',
    url: 'https://sol-luna-seven.vercel.app/',
    type: 'Web Application',
    stack: 'Vercel Live',
    previewKey: 'sol-luna',
  },
  {
    id: 'chronos-countdown-timer',
    title: 'Chronos Countdown Timer',
    description:
      'Focused, minimalist countdown timer web app designed for deep work sessions, product launches, and event milestones.',
    url: 'https://chronos-countdown-timer.vercel.app/',
    type: 'Time Utility',
    stack: 'Minimal Web App',
    previewKey: 'chronos',
  },
];
