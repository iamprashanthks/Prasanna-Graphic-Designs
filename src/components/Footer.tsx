import type { TemplateNiche } from '../data/templates';
import type { NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (section: NavSectionId) => void;
  onSelectNiche: (niche: TemplateNiche) => void;
}

export function Footer({ onNavigate, onSelectNiche }: FooterProps) {
  const handleTemplateQuickLink = (niche: TemplateNiche) => {
    onSelectNiche(niche);
    onNavigate('templates');
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Brand & tagline */}
          <div>
            <a
              href="#/home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-base font-bold tracking-tight text-slate-900"
            >
              Prasanna Graphic Designs
            </a>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-xs">
              Independent graphic design studio &amp; digital templates storefront—crafted with
              clarity since 2020.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <p className="text-sm font-semibold text-slate-900 mb-3">Studio Navigation</p>
            <ul className="space-y-2 text-sm text-slate-600">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'projects', label: 'Live Web Projects' },
                  { id: 'gallery', label: 'Design Gallery' },
                  { id: 'templates', label: 'Digital Templates' },
                  { id: 'contact', label: 'Contact & Inquiries' },
                ] as const
              ).map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Template Collections & Copyright */}
          <div className="flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-slate-900 mb-3">Popular Collections</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <button
                    type="button"
                    onClick={() => handleTemplateQuickLink('finance')}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    Finance Spreadsheets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleTemplateQuickLink('education')}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    Education Workspaces
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleTemplateQuickLink('creator')}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    Creator Systems &amp; Icons
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleTemplateQuickLink('websites')}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    HTML Website Kits
                  </button>
                </li>
              </ul>
            </div>

            <p className="text-xs text-slate-500 pt-4 border-t border-slate-200">
              © 2026 Prasanna Graphic Designs. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
