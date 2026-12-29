import { ArrowUpRight, Check, Copy, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';
import { isLiveCheckoutUrl } from '../config/checkout';
import {
  formatFilters,
  nicheTabs,
  templates,
  type TemplateFormat,
  type TemplateNiche,
  type TemplateProduct,
} from '../data/templates';
import { trackEvent } from '../lib/analytics';
import { TemplatePreview } from './TemplatePreview';

interface TemplatesSectionProps {
  activeNiche: TemplateNiche;
  onSelectNiche: (niche: TemplateNiche) => void;
  onRequestTemplateSupport: (product: TemplateProduct, gateway: 'Razorpay' | 'Gumroad') => void;
}

interface CheckoutModalState {
  product: TemplateProduct;
  gateway: 'Razorpay' | 'Gumroad';
}

export function TemplatesSection({
  activeNiche,
  onSelectNiche,
  onRequestTemplateSupport,
}: TemplatesSectionProps) {
  const [selectedFormat, setSelectedFormat] = useState<TemplateFormat>('All Formats');
  const [copiedSlug, setCopiedSlug] = useState(false);
  const [checkoutModal, setCheckoutModal] = useState<CheckoutModalState | null>(null);

  const currentNicheTab =
    nicheTabs.find((tab) => tab.id === activeNiche) ?? nicheTabs[0];

  const filteredTemplates = templates.filter((item) => {
    const matchesNiche = activeNiche === 'all' || item.niche === activeNiche;
    const matchesFormat =
      selectedFormat === 'All Formats' || item.format === selectedFormat;
    return matchesNiche && matchesFormat;
  });

  const handleCopySlug = () => {
    const shareUrl = `${window.location.origin}${currentNicheTab.slug}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopiedSlug(true);
    window.setTimeout(() => setCopiedSlug(false), 1800);
  };

  return (
    <section id="templates" className="bg-slate-50 border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header + live slug route indicator */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 mb-2">
              Templates &amp; Digital Products
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Ready-to-use spreadsheets, workspaces &amp; starter kits.
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 self-start md:self-auto">
            <span>Catalog path: {currentNicheTab.slug}</span>
            <button
              type="button"
              onClick={handleCopySlug}
              aria-label="Copy filtered catalog link"
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {copiedSlug ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Filter Controls: Niche Tabs + Format Filters */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 mb-8 space-y-4">
          {/* Niche / Category filter buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-semibold text-slate-500 w-20 shrink-0">
              Category
            </span>
            <div
              role="tablist"
              aria-label="Filter templates by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {nicheTabs.map((tab) => {
                const isActive = activeNiche === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onSelectNiche(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-100" />

          {/* Format / Platform filter buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-semibold text-slate-500 w-20 shrink-0">
              Platform
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {formatFilters.map((format) => {
                const isActive = selectedFormat === format;
                return (
                  <button
                    key={format}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedFormat(format)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200'
                        : 'bg-slate-50 text-slate-600 border border-transparent hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {format}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid or Clean Empty State */}
        {filteredTemplates.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <p className="text-base font-semibold text-slate-900">
              No templates match {currentNicheTab.label} + {selectedFormat}.
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Try switching the platform filter or viewing all templates.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectNiche('all');
                setSelectedFormat('All Formats');
              }}
              className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((product) => {
              const hasLiveRazorpay = isLiveCheckoutUrl(product.razorpayUrl);
              const hasLiveGumroad = isLiveCheckoutUrl(product.gumroadUrl);

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-md transition-all duration-200"
                >
                  <TemplatePreview previewKey={product.previewKey} />

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    {/* Platform + category quiet unboxed metadata & dual price */}
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-slate-500">
                        <span className="text-blue-600 font-semibold">{product.format}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{product.categoryLabel}</span>
                      </p>

                      <p className="text-sm font-bold text-slate-900 font-mono tabular-nums whitespace-nowrap shrink-0">
                        {product.priceInr === product.priceUsd ? (
                          <span>{product.priceInr}</span>
                        ) : (
                          <>
                            <span>{product.priceInr}</span>
                            <span aria-hidden="true" className="mx-1 text-slate-300 font-normal">
                              /
                            </span>
                            <span className="text-slate-600 font-medium">{product.priceUsd}</span>
                          </>
                        )}
                      </p>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold text-slate-900 leading-snug">
                      {product.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {product.description}
                    </p>

                    {/* Side-by-side Dual Payment Buttons */}
                    <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {hasLiveRazorpay ? (
                        <a
                          href={product.razorpayUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('checkout_click', {
                              product: product.id,
                              gateway: 'razorpay',
                            })
                          }
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                        >
                          Buy in India (Razorpay)
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent('checkout_preview', {
                              product: product.id,
                              gateway: 'razorpay',
                            });
                            setCheckoutModal({ product, gateway: 'Razorpay' });
                          }}
                          className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Buy in India (Razorpay)
                        </button>
                      )}

                      {hasLiveGumroad ? (
                        <a
                          href={product.gumroadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('checkout_click', {
                              product: product.id,
                              gateway: 'gumroad',
                            })
                          }
                          className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white rounded-lg transition-colors whitespace-nowrap"
                        >
                          Buy Globally (Gumroad)
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            trackEvent('checkout_preview', {
                              product: product.id,
                              gateway: 'gumroad',
                            });
                            setCheckoutModal({ product, gateway: 'Gumroad' });
                          }}
                          className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Buy Globally (Gumroad)
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Checkout & Instant Access Modal (for configurable payment links) */}
      {checkoutModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCheckoutModal(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-blue-600">
                  {checkoutModal.gateway === 'Razorpay'
                    ? 'India Checkout · UPI / Cards (Razorpay)'
                    : 'Global Checkout · Cards / PayPal (Gumroad)'}
                </p>
                <h3
                  id="checkout-modal-title"
                  className="text-lg font-bold text-slate-900 mt-0.5"
                >
                  {checkoutModal.product.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close checkout dialog"
                onClick={() => setCheckoutModal(null)}
                className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-baseline justify-between pb-4 border-b border-slate-100">
                <span className="text-sm text-slate-600">
                  {checkoutModal.product.format} · {checkoutModal.product.categoryLabel}
                </span>
                <span className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                  {checkoutModal.gateway === 'Razorpay'
                    ? checkoutModal.product.priceInr
                    : checkoutModal.product.priceUsd}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-900 mb-2.5">
                  Included in this download
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  {checkoutModal.product.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                Direct {checkoutModal.gateway} checkout link can be connected in{' '}
                <code className="font-mono text-slate-700">src/config/checkout.ts</code>.
                Fulfillment is handled strictly via external checkout confirmation—or you can
                request an invoice directly below.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const { product, gateway } = checkoutModal;
                    setCheckoutModal(null);
                    onRequestTemplateSupport(product, gateway);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  {checkoutModal.product.isFree
                    ? 'Request Free Download Info'
                    : `Request ${checkoutModal.gateway} Checkout Link`}
                </button>

                {isLiveCheckoutUrl(checkoutModal.product.gumroadUrl) &&
                  checkoutModal.gateway === 'Razorpay' && (
                    <a
                      href={checkoutModal.product.gumroadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      Open Gumroad
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
