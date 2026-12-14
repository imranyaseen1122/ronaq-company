# RONAQ COMPANY

Premium multi-business company platform (Phase 1 + dashboard breadth, demo-mode backend).

- `index.html` — public website: Home, About, Businesses, Brands, Services, Future Projects,
  News, Contact, Founder & CEO (blank placeholders), Investors, Careers (no fake jobs),
  Reviews (no fake reviews), Help, Marketplace, and draft legal pages. English only,
  red/white/black, light + dark mode, responsive, PWA.
- `admin.html` — Super Admin / Customer / Vendor / Affiliate dashboards.
  DEMO MODE: sessions and form submissions are saved only in the browser (localStorage)
  until Supabase Auth + database are connected (Phase 2). No fake sales/orders/earnings.
- Brands: Ronaq Deals (ronaq-deals.vercel.app), Ronaq Digital (ronaq-digital.vercel.app),
  Ronaq Agency (link to be added). WhatsApp +92 337 2856143.

## Deploy (free)
Import this repo in Vercel (Hobby, no card), project name `ronaqcompany`
-> https://ronaqcompany.vercel.app. No build command; static site.

## Needed from owner for Phase 2+
1. Set the real Super Admin password himself (secure card) — never invented.
2. Supabase project (free) for auth, database, storage, row-level security.
3. JazzCash/Easypaisa merchant accounts + official API credentials for real payments
   (until then manual payment mode only; nothing is simulated as paid).
