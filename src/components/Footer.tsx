import type { TemplateNiche } from '../data/templates';
import type { NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (section: NavSectionId, niche?: TemplateNiche) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleTemplateQuickLink = (niche: TemplateNiche) => {
    onNavigate('templates', niche);
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Brand & tagline */}
          <div>
            <a
              href="/"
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
                  { id: 'home', label: 'Home', href: '/' },
                  { id: 'projects', label: 'Live Web Projects', href: '/projects' },
                  { id: 'gallery', label: 'Design Gallery', href: '/gallery' },
                  { id: 'templates', label: 'Digital Templates', href: '/templates' },
                  { id: 'contact', label: 'Contact & Inquiries', href: '/contact' },
                ] as const
              ).map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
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
                  <a
                    href="/templates/finance"
                    onClick={(e) => {
                      e.preventDefault();
                      handleTemplateQuickLink('finance');
                    }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    Finance Spreadsheets
                  </a>
                </li>
                <li>
                  <a
                    href="/templates/education"
                    onClick={(e) => {
                      e.preventDefault();
                      handleTemplateQuickLink('education');
                    }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    Education Workspaces
                  </a>
                </li>
                <li>
                  <a
                    href="/templates/productivity"
                    onClick={(e) => {
                      e.preventDefault();
                      handleTemplateQuickLink('productivity');
                    }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    Productivity Systems
                  </a>
                </li>
                <li>
                  <a
                    href="/templates/creator"
                    onClick={(e) => {
                      e.preventDefault();
                      handleTemplateQuickLink('creator');
                    }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    Creator Systems &amp; Icons
                  </a>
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
