/**
 * ============================================================================
 * EXTERNAL CHECKOUT CONFIGURATION (GUMROAD + RAZORPAY)
 * ============================================================================
 * Storefront buttons link out exclusively to external Gumroad (global USD)
 * and Razorpay (India INR / UPI) checkout pages.
 *
 * SECURITY RULE:
 * Never place private delivery links (such as Google Sheets `/copy` URLs)
 * in this file or anywhere in `src/` or `public/`. Configure product delivery
 * directly inside your Gumroad / Razorpay post-purchase settings instead.
 *
 * Leave a URL empty (`''`) or `'#'` until the live checkout page is published;
 * the storefront will automatically display an inquiry/preview modal instead
 * of a broken link. Replace with full `https://` URLs to enable direct links.
 */

export interface ProductCheckoutLinks {
  /** India INR / UPI checkout page URL (e.g. https://rzp.io/l/your-product) */
  razorpayUrl: string;
  /** Global USD checkout page URL (e.g. https://yourhandle.gumroad.com/l/slug) */
  gumroadUrl: string;
}

export const checkoutConfig: Record<string, ProductCheckoutLinks> = {
  finflow: {
    razorpayUrl: '',
    gumroadUrl: '',
  },
  'payoff-os': {
    razorpayUrl: '',
    gumroadUrl: '',
  },
  taxflow: {
    razorpayUrl: '',
    gumroadUrl: '',
  },
  '500-social-media-icons': {
    razorpayUrl: '',
    gumroadUrl: '',
  },
  'solo-founders-ai-os': {
    razorpayUrl: '',
    gumroadUrl: 'https://prashanth8.gumroad.com/l/solo-founders-ai-os',
  },
  'student-os-workspace': {
    razorpayUrl: '',
    gumroadUrl: '',
  },
  'client-proposal-word-kit': {
    razorpayUrl: '',
    gumroadUrl: '',
  },
  'weekly-focus-planner-notion': {
    razorpayUrl: '',
    gumroadUrl: '',
  },
};

/**
 * Returns true only for real external HTTPS/HTTP checkout URLs.
 * Rejects empty strings, '#', and unsafe schemes.
 */
export function isLiveCheckoutUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return false;
  return /^https?:\/\//i.test(trimmed);
}
