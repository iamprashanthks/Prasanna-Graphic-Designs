import { ArrowRight, Globe, Layers, LayoutTemplate } from 'lucide-react';
import { useState } from 'react';
import type { NavSectionId } from './Navbar';

interface HeroSectionProps {
  onNavigate: (section: NavSectionId) => void;
}

const HERO_IMAGE = '/src/assets/images/office-image.jpg';

const highlights: {
  title: string;
  subtitle: string;
  target: NavSectionId;
  icon: typeof Layers;
}[] = [
    {
      title: 'Print & Brand Design',
      subtitle: 'Brochures, Posters, Visiting Cards',
      target: 'gallery',
      icon: Layers,
    },
    {
      title: 'Live Web Projects',
      subtitle: 'Interactive tools & web apps',
      target: 'projects',
      icon: Globe,
    },
    {
      title: 'Ready-to-Use Templates',
      subtitle: 'Finance, Education, Productivity & Creator',
      target: 'templates',
      icon: LayoutTemplate,
    },
  ];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-32 lg:pb-32">
        {/* Split-screen editorial hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-500 mb-4">
              Established 2020 <span aria-hidden="true" className="mx-1.5">·</span> Founded by Prashanth in honour of Prasanna
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 leading-[1.1] max-w-xl">
              Graphic Design Studio &amp; Digital Templates.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              From brochures, posters, and brand visuals to ready-to-use finance, education,
              productivity, and creator templates—crafted with clarity since 2020.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('templates')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Templates
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Design Gallery
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Prasanna Graphic Designs studio desk showcasing editorial posters, folded brochures, cotton visiting cards, and digital layout grids"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-slate-50 to-blue-50/60">
                  <Layers className="w-10 h-10 text-blue-600 mb-3" />
                  <p className="text-base font-semibold text-slate-900">
                    Prasanna Graphic Designs
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Print Identity · Web Projects · Digital Templates
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Compact 3-column highlight strip */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.target)}
                className="group text-left p-5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all duration-200 flex items-start gap-4 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 text-slate-700 group-hover:text-blue-600 group-hover:border-blue-200 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 leading-snug">{item.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
