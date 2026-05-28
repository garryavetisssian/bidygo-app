# Bidygo — Homepage Prototype

Real interactive Next.js prototype of the Bidygo mobile homepage.
One page, populated power-user state, real photos, real motion.

## Run it

```bash
cd /Users/garryavetissian/Desktop/Claude/bidygo-app
npm install
npm run dev
```

Then open **http://localhost:3000** — you'll see the mobile-frame'd homepage in your browser.

## What's interactive

- **Hero carousel** — auto-cycles every 5s; tap the dots to jump
- **Savings ticker** — the "14,840 ֏" number counts up on first view
- **Negotiation moment** — the Listed → Approved price flips on a 2.6s loop (the brand's signature animation)
- **Make an offer button** — works (currently alerts; offer flow is out of this scope)
- **Vertical orange rail labels** — slide in from the left edge as their shelf scrolls into view
- **Product cards** — scroll horizontally with snap, animate in on entry, scale on tap
- **Marketplaces Hub** — fully active (not "Coming Soon"); shows tracked-item counts and live sparklines
- **Price Tracking** — active green alert card for the dropped iPhone case
- **Wallet** — Go balance counts up, progress bar animates in
- **Bottom tab bar** — actually navigates between Home and placeholder screens for Products / Scan / Offers / Wallet
- **Scan FAB** — soft pulsing orange glow

## Project structure

```
bidygo-app/
├── app/
│   ├── globals.css          # Tailwind 4 + design tokens
│   ├── layout.tsx           # Root layout, fonts, metadata
│   └── page.tsx             # The entire homepage (single client component)
├── next.config.mjs          # Image domain whitelist (Unsplash)
├── postcss.config.mjs       # Tailwind 4 PostCSS plugin
├── tsconfig.json
├── package.json
├── context/                 # Product understanding docs (brand, UX, preservation rules)
└── docs/superpowers/specs/  # Approved design spec
```

## Design tokens (in `app/globals.css`)

All Tailwind color/font/shadow tokens are defined under `@theme`. Reuse across landing page later by importing `globals.css`:

- Colors: `orange`, `orange-deep`, `orange-soft`, `peach`, `navy`, `navy-soft`, `cream`, `pos` (price-down), `gold` (tier)
- Fonts: `font-display` (Bricolage Grotesque), `font-body` (Manrope)
- Radii: `--radius-card`, `--radius-card-lg`
- Shadows: `--shadow-card`, `--shadow-card-hi`, `--shadow-warm`, `--shadow-elev`

## Stack

- Next.js 15 (App Router) + React 19
- Tailwind CSS 4 (CSS-based config, no `tailwind.config.js`)
- Motion (`motion/react`, the modern Framer Motion) — for spring animations and scroll-into-view triggers
- next/image with Unsplash domain — real product photography, optimized and lazy-loaded

## Brand DNA preserved

- Bidygo orange + navy
- Generously rounded geometry, warm cream surfaces
- Vertical orange rail labels (signature)
- Central elevated Scan FAB in the 5-tab bottom bar
- Handshake icon = negotiation verb
- AMD `֏` currency, Armenian display copy in heroes
- Bricolage Grotesque + Manrope typography (no generic Inter/Roboto)
- Springy motion, never linear

## Notes

- Mock data is inlined in `app/page.tsx` at the top — easy to swap for real API later
- All product photos come from Unsplash via configured domain (`next.config.mjs`)
- Other tabs (Products / Scan / Offers / Wallet) show placeholder screens — scope was "homepage only"
- The "Make an offer" button alerts — the offer flow is out of this scope
