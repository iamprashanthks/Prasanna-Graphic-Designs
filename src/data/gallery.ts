/**
 * ============================================================================
 * GRAPHIC DESIGN GALLERY CATALOG
 * ============================================================================
 * Add or update graphic design portfolio pieces below.
 * Supported categories: 'Posters' | 'Brochures' | 'Visiting Cards' | 'Social Media'
 *
 * Each item supports either:
 * - `image`: path to a studio mockup or design export
 * - `artworkKey`: built-in crisp typographic/editorial print composition
 */

export type GalleryCategory =
  | 'All'
  | 'Posters'
  | 'Brochures'
  | 'Visiting Cards'
  | 'Social Media';

export type GalleryArtworkKey =
  | 'poster-cultural-fest'
  | 'brochure-healthcare'
  | 'visiting-card-minimal'
  | 'social-launch-carousel';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  client: string;
  year: string;
  deliverable: string;
  description: string;
  image?: string;
  artworkKey?: GalleryArtworkKey;
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Posters',
  'Brochures',
  'Visiting Cards',
  'Social Media',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'architectural-trifold-brochure',
    title: 'Studio Portfolio & Tri-Fold Brochure',
    category: 'Brochures',
    client: 'Atelier North Architecture',
    year: '2025',
    deliverable: 'Tri-Fold Brochure & 16-Page Booklet',
    description:
      'Modular 9-point Swiss grid print system balancing architectural photography, line-art floor plans, and restrained royal blue section dividers.',
    image: '/src/assets/images/gallery_brochure_editorial_1798431557982.jpg',
  },
  {
    id: 'swiss-geometric-exhibition-poster',
    title: 'Geometric Form Exhibition Poster',
    category: 'Posters',
    client: 'Design Collective Annual Showcase',
    year: '2025',
    deliverable: 'A2 Uncoated Litho Print Poster',
    description:
      'High-contrast geometric print poster pairing a saturated cobalt focal sphere with structural diagonal grid lines on 220gsm cotton stock.',
    image: '/src/assets/images/gallery_poster_typography_1798431558414.jpg',
  },
  {
    id: 'edge-painted-visiting-cards',
    title: 'Edge-Painted Cotton Visiting Cards',
    category: 'Visiting Cards',
    client: 'Arthur Oliver Studio',
    year: '2024',
    deliverable: '600gsm Duplex Cotton Cards',
    description:
      'Blind-debossed monogram and cobalt edge painting crafted for tactile clarity and immediate legibility at standard 85 × 55mm dimensions.',
    image: '/src/assets/images/gallery_visiting_cards_1798431559564.jpg',
  },
  {
    id: 'brand-social-editorial-kit',
    title: 'Cohesive Brand Social Media Grid',
    category: 'Social Media',
    client: 'Cobalt Creative Labs',
    year: '2025',
    deliverable: '24-Card Carousel & Story System',
    description:
      'Reusable typographic template kit for Instagram stories, launch announcements, quote cards, and editorial product breakdowns.',
    image: '/src/assets/images/gallery_social_kit_1798431561091.jpg',
  },
  {
    id: 'orion-stationery-brochure-suite',
    title: 'Orion Print Identity & Folder Suite',
    category: 'Brochures',
    client: 'Orion Structural Consultants',
    year: '2024',
    deliverable: 'Presentation Folder, Letterhead & Spec Sheet',
    description:
      'Complete corporate print kit designed for client handover meetings, pairing slate grey presentation folders with crisp blue stationery accents.',
    image: '/src/assets/images/gallery_brand_stationery_1798431558774.jpg',
  },
  {
    id: 'symposium-typographic-poster',
    title: 'South India Craft & Design Symposium',
    category: 'Posters',
    client: 'Annual Regional Print Forum',
    year: '2024',
    deliverable: 'Event Poster Series (Print + Digital)',
    description:
      'Editorial event poster built on strong typographic hierarchy, high whitespace breathing room, and structured timetable indexing.',
    artworkKey: 'poster-cultural-fest',
  },
  {
    id: 'executive-monogram-visiting-card',
    title: 'Minimal Dual-Face Visiting Card',
    category: 'Visiting Cards',
    client: 'Prasanna Advisory & Legal',
    year: '2025',
    deliverable: 'Matte Laminated Business Card',
    description:
      'Front-and-back visiting card layout separating a bold minimal emblem on the front from crisp, scannable contact details on the reverse.',
    artworkKey: 'visiting-card-minimal',
  },
  {
    id: 'product-launch-social-pack',
    title: 'SaaS Product Launch Social Cards',
    category: 'Social Media',
    client: 'Solo Maker Collective',
    year: '2026',
    deliverable: 'LinkedIn, X & Product Hunt Banner Kit',
    description:
      'Clean feature-announcement graphics engineered for high feed readability without visual noise or cluttered gradients.',
    artworkKey: 'social-launch-carousel',
  },
];
