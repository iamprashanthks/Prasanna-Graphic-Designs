/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import {
  ContactSection,
  type InquiryPrefill,
  type InquiryServiceOption,
} from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TemplatesSection } from './components/TemplatesSection';
import type { GalleryItem } from './data/gallery';
import { nicheTabs, type TemplateNiche, type TemplateProduct } from './data/templates';
import { trackPageView } from './lib/analytics';

function parseRoutePath(pathname: string, hash = ''): {
  section?: NavSectionId;
  niche?: TemplateNiche;
  normalizedPath?: string;
} {
  // Support legacy hash links (e.g. /#/gallery) and normalize them to clean paths
  const raw = hash ? hash.replace(/^#/, '') : pathname;
  const cleaned = raw.replace(/\/+$/, '').toLowerCase() || '/';

  if (cleaned === '/' || cleaned === '/home' || cleaned === 'home') {
    return { section: 'home', normalizedPath: '/' };
  }
  if (cleaned.startsWith('/templates/')) {
    const slugNiche = cleaned.replace('/templates/', '') as TemplateNiche;
    const matchedTab = nicheTabs.find((t) => t.id === slugNiche && t.id !== 'all');
    if (matchedTab) {
      return {
        section: 'templates',
        niche: matchedTab.id,
        normalizedPath: matchedTab.slug,
      };
    }
    return {
      section: 'templates',
      niche: 'all',
      normalizedPath: '/templates',
    };
  }
  if (cleaned === '/templates' || cleaned === 'templates') {
    return { section: 'templates', niche: 'all', normalizedPath: '/templates' };
  }
  if (cleaned === '/projects' || cleaned === 'projects') {
    return { section: 'projects', normalizedPath: '/projects' };
  }
  if (cleaned === '/gallery' || cleaned === 'gallery') {
    return { section: 'gallery', normalizedPath: '/gallery' };
  }
  if (cleaned === '/contact' || cleaned === 'contact') {
    return { section: 'contact', normalizedPath: '/contact' };
  }
  return {};
}

function mapGalleryCategoryToService(category: GalleryItem['category']): InquiryServiceOption {
  switch (category) {
    case 'Brochures':
      return 'Brochure';
    case 'Posters':
      return 'Poster';
    case 'Visiting Cards':
      return 'Visiting Card';
    default:
      return 'Custom Project';
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeNiche, setActiveNiche] = useState<TemplateNiche>('all');
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const scrollToSection = useCallback((section: NavSectionId) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (section: NavSectionId, nicheOverride?: TemplateNiche) => {
      const targetNiche = nicheOverride ?? activeNiche;
      if (nicheOverride) {
        setActiveNiche(nicheOverride);
      }

      const targetPath =
        section === 'home'
          ? '/'
          : section === 'templates'
            ? (nicheTabs.find((t) => t.id === targetNiche)?.slug ?? '/templates')
            : `/${section}`;

      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
        trackPageView(targetPath);
      }
      scrollToSection(section);
    },
    [activeNiche, scrollToSection]
  );

  const handleSelectNiche = useCallback((niche: TemplateNiche) => {
    setActiveNiche(niche);
    const tab = nicheTabs.find((t) => t.id === niche);
    if (tab && (window.location.pathname !== tab.slug || window.location.hash)) {
      window.history.pushState(null, '', tab.slug);
      trackPageView(tab.slug);
    }
  }, []);

  // Sync initial URL path & browser back/forward navigation (also normalizes legacy #/ links)
  useEffect(() => {
    const syncFromLocation = (shouldScroll: boolean, scrollHomeToo = false) => {
      const parsed = parseRoutePath(window.location.pathname, window.location.hash);
      if (
        parsed.normalizedPath &&
        (window.location.hash || window.location.pathname !== parsed.normalizedPath)
      ) {
        window.history.replaceState(null, '', parsed.normalizedPath);
      }
      trackPageView(parsed.normalizedPath ?? window.location.pathname);
      if (parsed.niche) {
        setActiveNiche(parsed.niche);
      }
      if (parsed.section) {
        setActiveSection(parsed.section);
        if (shouldScroll && (scrollHomeToo || parsed.section !== 'home')) {
          window.requestAnimationFrame(() => {
            document
              .getElementById(parsed.section!)
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      }
    };

    syncFromLocation(true, false);

    const onPopState = () => syncFromLocation(true, true);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Keep active navbar link in sync while scrolling
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'home',
      'projects',
      'gallery',
      'templates',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-dismiss confirmation toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleRequestSimilarDesign = (item: GalleryItem) => {
    setInquiryPrefill({
      service: mapGalleryCategoryToService(item.category),
      message: `Hi Prashanth, I saw "${item.title}" (${item.category}) in your gallery and would like to request a similar design for my brand.`,
      nonce: Date.now(),
    });
    handleNavigate('contact');
  };

  const handleRequestTemplateSupport = (
    product: TemplateProduct,
    gateway: 'Razorpay' | 'Gumroad'
  ) => {
    setInquiryPrefill({
      service: 'Template Support',
      message: product.isFree
        ? `Hi Prashanth, I would like the download link for "${product.title}" (${product.format}).`
        : `Hi Prashanth, I would like to purchase "${product.title}" (${product.format}) via ${gateway} (${gateway === 'Razorpay' ? product.priceInr : product.priceUsd}). Please share the checkout link.`,
      nonce: Date.now(),
    });
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <ProjectsSection />
        <GallerySection onRequestSimilar={handleRequestSimilarDesign} />
        <TemplatesSection
          activeNiche={activeNiche}
          onSelectNiche={handleSelectNiche}
          onRequestTemplateSupport={handleRequestTemplateSupport}
        />
        <ContactSection
          prefill={inquiryPrefill}
          onInquirySubmitted={(msg) => setToastMessage(msg)}
        />
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Accessible Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-md bg-zinc-900 text-white rounded-xl shadow-lg border border-zinc-800 px-4 py-3.5 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-sm leading-snug flex-1">{toastMessage}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
