# Testing & Security Checklist

## Acceptance tests — status
- [x] Public app loads (200) at ronaq-company.vercel.app, all nav routes render
- [x] Six division pages open; brand cards link to them
- [x] Services/products/pricing/portfolio render from data layer
- [x] Cart add/remove, demo checkout creates order, tracking finds it
- [x] Forms (contact/support/partner/affiliate/franchise/careers) submit + save
- [x] Client demo login, dashboard, addresses, course progress
- [x] Admin restricted to ONE owner email (demo layer): other emails refused
      with "This admin area is restricted to the owner email."; stale
      non-owner admin sessions cleared; owner email blocked at public
      signup and redirected from public login to the Admin Dashboard;
      owner email not written in code or shown on pages (hash compare only)
- [x] Admin demo login; all sections render; brand/content/service/product/
      pricing/task/course/coupon/variant/media CRUD works in demo layer
- [x] Admin edits reflect on public site (same origin, localStorage)
- [x] Light/dark mode both apps; mobile layout + burger menu
- [x] JS syntax checked (node --check) for both apps + data layer
- [ ] Admin app on ronaq-company-admin.vercel.app (Vercel project to create:
      import repo, root directory `apps/admin`, name `ronaq-company-admin`)
- [ ] Real auth/DB (needs owner Supabase project + his own admin password)
- [ ] Real payments (needs JazzCash/Easypaisa merchant approval + API keys)
- [ ] Cross-device content sync (arrives with Supabase)

## Security checklist
- [x] No secrets/keys in frontend code; `.env.example` documents server-only keys
- [x] Admin app `noindex,nofollow` (meta + vercel.json header)
- [x] RLS policies written for every table (migrations 002/003)
- [x] Plain wa.me links only, no prefilled order data in stored links
- [x] Demo mode labelled; no fake data presented as real
- [ ] Enable Supabase Auth email confirmation + rate limits at setup
- [ ] Owner sets admin password himself (secure card); enable 2FA
- [ ] Production RLS enforces owner-email + super_admin role server-side
      (admin granted only to the one owner email; test with a second account)
- [ ] Test RLS with two test users before launch (own-row isolation)
- [ ] Backup restore test (export/import JSON in demo; pg_dump in production)

## Deployment
Public: Vercel project `ronaq-company` (repo root) — LIVE, auto-deploys from main.
Admin: create Vercel project `ronaq-company-admin`, root directory `apps/admin`,
no build command, no env vars for demo. GitHub: imranyaseen1122/ronaq-company.
Admin setup (production): create Supabase project → run migrations 001/002/003
→ seed.sql → sign up owner → promote to super_admin (line in seed.sql).
