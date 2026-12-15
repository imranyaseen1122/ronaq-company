# RONAQ COMPANY — Multi-Brand Digital Corporate Group

RONAQ COMPANY is the **parent corporation** of six independent divisions —
RONAQ WEB, RONAQ AI, RONAQ CREATIVE, RONAQ MARKETING, RONAQ MART and
RONAQ ACADEMY. It is **not an online store**: shopping, cart, checkout and
Cash on Delivery belong only to the RONAQ MART division (`#/mart`).

Two separate deployable apps, one shared backend design. English only.
Design: dark navy / red / gold / white, light + dark mode, mobile-first, PWA.
Corporate navigation (Home, About, Divisions, Services, Solutions, Portfolio,
News, Careers, Partners, Contact) carries no shop/cart links.

## Apps
| App | Code | Target URL | Fallback (live today) |
|---|---|---|---|
| Public Website | `apps/public/` (also repo root) | https://ronaq-company.vercel.app | https://imranyaseen1122.github.io/ronaq-company/ |
| Private Admin Dashboard | `apps/admin/` (also `admin-app/`) | https://ronaq-company-admin.vercel.app | https://imranyaseen1122.github.io/ronaq-company/admin-app/ |

Six independent brands, managed from one Super Admin panel:
RONAQ WEB · RONAQ AI · RONAQ CREATIVE · RONAQ MARKETING · RONAQ MART · RONAQ ACADEMY.

Public pages: corporate Home, About, Vision/Mission/Leadership, Divisions +
dedicated page per division, Services, Solutions, Portfolio, News, Careers,
Partners, Affiliate, Franchise, Pricing, Academy, Support, FAQ,
Contact/Inquiry + Client Dashboard. Shopping (products, cart, checkout,
order tracking) exists only inside RONAQ MART (`#/mart`).

Super Admin: dashboard/analytics, reports, independent control of all six
divisions (identity, branding, logo icon, colour, text, status), services
CRUD, products under MART only, orders, clients, projects, inquiries,
employees & departments, partners/affiliates, pages/content, news/careers,
pricing/coupons, academy, tickets, settings/security, activity log.
franchise, careers, tickets, notifications, SEO, reports, settings, activity logs.

## Demo mode (current, clearly labelled on both apps)
- Data layer: browser `localStorage` (`shared/ronaq-data.js`). Forms really submit;
  admin edits reflect on the public site on the same origin/device immediately.
- Auth is demo-only (this device only). **Admin access is restricted to ONE
  owner email** (chosen by the owner 2026-12-15): the Admin app refuses every
  other email with "This admin area is restricted to the owner email.", the
  owner email cannot register as a normal public account, and using it at
  public login redirects to the Admin Dashboard. The email itself is not
  written in the code or shown on any page — only a hash is compared
  (`RonaqDB.isOwnerEmail` in `shared/ronaq-data.js`). This is device-local
  demo enforcement only.
- Demo records are labelled DEMO. No fake history, founder, reviews, jobs or sales.
- Payments: manual only (COD / JazzCash / Easypaisa). Nothing simulated as paid.

## Production backend (code included, needs owner setup)
`backend/supabase/migrations/001_schema.sql` (normalized tables),
`002_rls.sql` (Row Level Security: public catalogue read, clients own-rows only,
super_admin full), `003_ecosystem.sql`, `004_google_auth.sql` (Google Sign-In
profiles: avatar/provider/last-login, auto-profile trigger, role guard),
`backend/supabase/seed.sql` (six brands).
Next.js/TypeScript migration path: move `apps/*` into Next.js app-router projects,
replace `RonaqDB` localStorage calls with Supabase client queries (same table names),
server actions for writes, Supabase Auth for login/password-reset/optional 2FA.
The static apps are the complete working UI for that migration — no redesign needed.

### Owner setup steps (free tier)
1. Create free Supabase project; run 001, 002, 003, 004, seed.sql in SQL Editor.
   Google Sign-In: Google Cloud Console (owner account) → OAuth consent screen
   + Web OAuth client with redirect URI
   `https://<project-ref>.supabase.co/auth/v1/callback`; paste client ID/secret
   into Supabase → Authentication → Providers → Google (secret stays there,
   never in code). Supabase → Authentication → URL Configuration: Site URL
   `https://ronaq-company.vercel.app`, redirect URLs
   `https://ronaq-company.vercel.app/**` and
   `https://ronaq-company-admin.vercel.app/**`. Then fill `supabaseUrl` +
   `supabaseAnonKey` in `shared/ronaq-auth.js` (all copies) and push — the
   "Continue with Google" buttons (public login/signup + admin login) and the
   admin Accounts → Google signed-in users list (search, role change, delete)
   switch on. Until then the UI honestly shows "Setup pending".
2. Sign up with the ONE owner email + his own password (he sets it — never
   invented), then run the promote-to-super_admin line at the bottom of
   seed.sql with that email. **Production must enforce owner-email +
   super_admin role server-side**: RLS/`is_admin()` must grant admin only
   when the authenticated email is the owner email AND the profile role is
   `super_admin`; no other account may hold `super_admin`/`ceo` access, and
   public signup must reject the owner email. Never rely on the frontend
   check alone.
3. Vercel: import this repo twice —
   project `ronaq-company` (root `apps/public`) and `ronaq-company-admin` (root `apps/admin`).
4. Env vars (see `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` (safe in frontend with RLS),
   `SUPABASE_SERVICE_ROLE_KEY` (server only — NEVER in frontend).
5. Real payments only after JazzCash/Easypaisa merchant approval + official API keys.

## Free-tier limits (honest)
Vercel Hobby + Supabase Free: limited bandwidth/database/storage, projects may pause
when idle, no SLA. Fine for launch; upgrade when traffic/revenue justifies it.
