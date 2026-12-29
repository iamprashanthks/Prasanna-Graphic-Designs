# Prasanna Graphic Designs — Storefront

Minimalist graphic design studio portfolio, curated design gallery, and digital templates storefront for **Prasanna Graphic Designs**, configured for **GitHub + Netlify** deployment.

## Active Routes

Client-side routing is served via `public/_redirects` (`/*    /index.html   200`) so hard reloads work on every route:

- `/` — Studio hero & overview
- `/projects` — Live web projects showcase
- `/gallery` — Graphic design gallery (posters, brochures, visiting cards, social media)
- `/templates` — All digital templates
- `/templates/finance` — Finance templates (includes sample items: **FinFlow**, **PayOff OS**, **TaxFlow**)
- `/templates/education` — Education templates
- `/templates/productivity` — Productivity templates
- `/templates/creator` — Creator templates
- `/contact` — Studio contact details & inquiry form

## Tech Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React icons
- Portable, opt-in analytics wrapper (`src/lib/analytics.ts`, no-op when unconfigured)

## Local Setup

**Prerequisites:** Node.js 20+ and npm

```bash
npm install
npm run dev
```

Available scripts:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run lint` | Run TypeScript type checks (`tsc --noEmit`) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

## Environment Variables

All environment variables are **optional**. No API keys or server secrets are required in the frontend build.

Copy `.env.example` to `.env.local` if you want to enable privacy-friendly analytics:

```bash
# Plausible (optional)
VITE_ANALYTICS_PROVIDER=plausible
VITE_ANALYTICS_DOMAIN=yourdomain.com
VITE_ANALYTICS_SCRIPT_URL=https://plausible.io/js/script.js

# OR Umami (optional)
# VITE_ANALYTICS_PROVIDER=umami
# VITE_ANALYTICS_WEBSITE_ID=your-website-uuid
# VITE_ANALYTICS_SCRIPT_URL=https://analytics.yourdomain.com/script.js

# OR GA4 (optional)
# VITE_ANALYTICS_PROVIDER=ga4
# VITE_ANALYTICS_MEASUREMENT_ID=G-XXXXXXXXXX
```

When `VITE_ANALYTICS_PROVIDER` is unset, `src/lib/analytics.ts` is a complete **no-op** (zero scripts loaded, zero network calls).

## Checkout & Product Delivery (Gumroad + Razorpay)

All external checkout URLs are centralized in [`src/config/checkout.ts`](src/config/checkout.ts) and wired into the sample catalog in [`src/data/templates.ts`](src/data/templates.ts):

- **India (INR / UPI):** Replace each product's `razorpayUrl` with your Razorpay Payment Page link (e.g. `https://rzp.io/l/your-product`).
- **Global (USD):** Replace each product's `gumroadUrl` with your Gumroad product link (e.g. `https://yourhandle.gumroad.com/l/your-product`).
- Leaving a URL blank (`''`) opens a safe preview/inquiry modal instead of a broken link.

> **Security Note:** Never place private delivery URLs (such as Google Sheets `/copy` links) in `src/config/checkout.ts`, `src/data/templates.ts`, or anywhere in the frontend repository. Configure file/template delivery strictly inside Gumroad and Razorpay post-purchase fulfillment settings.

## Netlify Deployment

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Netlify reads [`netlify.toml`](netlify.toml) automatically:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `20`
4. SPA hard-reload routing is handled by [`public/_redirects`](public/_redirects) (`/*    /index.html   200`).
5. Add optional `VITE_ANALYTICS_*` variables under **Site configuration → Environment variables** only if you want analytics enabled.

## Repository Structure

```text
├── public/
│   └── _redirects          # Netlify SPA fallback rule
├── src/
│   ├── assets/images/      # Studio & gallery visual assets
│   ├── components/         # Sections, navbar, footer & UI previews
│   ├── config/
│   │   └── checkout.ts     # Gumroad & Razorpay external checkout URLs
│   ├── data/
│   │   ├── gallery.ts      # Portfolio gallery catalog
│   │   ├── projects.ts     # Live web projects catalog
│   │   └── templates.ts    # Sample storefront catalog (FinFlow, PayOff OS, TaxFlow, etc.)
│   ├── lib/
│   │   └── analytics.ts    # Portable, opt-in analytics wrapper (no-op by default)
│   ├── App.tsx             # Clean-path routing & layout
│   ├── index.css           # Tailwind CSS entry
│   └── main.tsx            # App mount & optional analytics init
├── .env.example            # Safe optional environment variable template
├── .gitignore              # Ignores .env*, node_modules, dist, OS/editor files
├── netlify.toml            # Netlify build configuration
└── vite.config.ts          # Vite configuration (copies src/assets into dist/)
```
