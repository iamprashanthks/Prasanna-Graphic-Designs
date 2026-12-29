/**
 * ============================================================================
 * PORTABLE ANALYTICS WRAPPER (NO-OP BY DEFAULT)
 * ============================================================================
 * Vendor-agnostic client analytics hook. Does nothing unless configured via
 * Vite environment variables at build time (no external scripts are loaded and
 * no network calls are made when unset).
 *
 * Supported env vars (all optional):
 *   VITE_ANALYTICS_PROVIDER    = "plausible" | "umami" | "ga4"
 *   VITE_ANALYTICS_SCRIPT_URL  = Script URL (Plausible / Umami)
 *   VITE_ANALYTICS_DOMAIN      = Domain name (Plausible)
 *   VITE_ANALYTICS_WEBSITE_ID  = Website UUID (Umami)
 *   VITE_ANALYTICS_MEASUREMENT_ID = Measurement ID (GA4, e.g. G-XXXXXXXXXX)
 */

export type AnalyticsProps = Record<string, string | number | boolean>;

type AnalyticsProvider = 'plausible' | 'umami' | 'ga4';

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: AnalyticsProps; u?: string }
    ) => void;
    umami?: {
      track: (eventName?: string, eventData?: AnalyticsProps) => void;
    };
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const provider = (
  import.meta.env.VITE_ANALYTICS_PROVIDER as string | undefined
)
  ?.trim()
  .toLowerCase() as AnalyticsProvider | undefined;

const scriptUrl = (
  import.meta.env.VITE_ANALYTICS_SCRIPT_URL as string | undefined
)?.trim();

const domain = (
  import.meta.env.VITE_ANALYTICS_DOMAIN as string | undefined
)?.trim();

const websiteId = (
  import.meta.env.VITE_ANALYTICS_WEBSITE_ID as string | undefined
)?.trim();

const measurementId = (
  import.meta.env.VITE_ANALYTICS_MEASUREMENT_ID as string | undefined
)?.trim();

let initialized = false;

function appendScript(
  src: string,
  attributes: Record<string, string> = {}
): void {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement('script');
  script.defer = true;
  script.src = src;
  for (const [key, value] of Object.entries(attributes)) {
    script.setAttribute(key, value);
  }
  document.head.appendChild(script);
}

/**
 * Initializes the configured analytics provider once in the browser.
 * Safely returns as a no-op when no provider or required env vars are set.
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined' || !provider) {
    return;
  }

  if (provider === 'plausible' && domain && scriptUrl) {
    appendScript(scriptUrl, { 'data-domain': domain });
    initialized = true;
    return;
  }

  if (provider === 'umami' && websiteId && scriptUrl) {
    appendScript(scriptUrl, { 'data-website-id': websiteId });
    initialized = true;
    return;
  }

  if (provider === 'ga4' && measurementId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: false });
    appendScript(
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
    );
    initialized = true;
  }
}

/**
 * Tracks a virtual page view for client-side route changes.
 * Safe no-op when analytics is not initialized.
 */
export function trackPageView(path: string): void {
  if (!initialized || typeof window === 'undefined') {
    return;
  }

  const normalizedPath = path || '/';

  if (provider === 'plausible' && typeof window.plausible === 'function') {
    window.plausible('pageview', {
      u: `${window.location.origin}${normalizedPath}`,
    });
    return;
  }

  if (provider === 'umami' && window.umami?.track) {
    window.umami.track();
    return;
  }

  if (provider === 'ga4' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: normalizedPath,
      page_location: `${window.location.origin}${normalizedPath}`,
    });
  }
}

/**
 * Tracks a custom storefront interaction (e.g. external checkout click).
 * Safe no-op when analytics is not initialized.
 */
export function trackEvent(name: string, props?: AnalyticsProps): void {
  if (!initialized || typeof window === 'undefined') {
    return;
  }

  if (provider === 'plausible' && typeof window.plausible === 'function') {
    window.plausible(name, props ? { props } : undefined);
    return;
  }

  if (provider === 'umami' && window.umami?.track) {
    window.umami.track(name, props);
    return;
  }

  if (provider === 'ga4' && typeof window.gtag === 'function') {
    window.gtag('event', name, props);
  }
}
