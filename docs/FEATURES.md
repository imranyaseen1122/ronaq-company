# RONAQ COMPANY — Feature Documentation

Tagline: **CREATE. INNOVATE. GROW.** English only. Navy / red / gold / white,
light + dark mode, mobile-first, PWA (public app).

## Six divisions
- RONAQ WEB — websites, e-commerce, web apps, maintenance
- RONAQ AI — AI tools, automation, AI content, integrations
- RONAQ CREATIVE — logos, branding, design, posters, thumbnails, video editing
  (live store: ronaq-digital.vercel.app)
- RONAQ MARKETING — social media, digital marketing, campaigns, strategy
- RONAQ MART — products, shopping, inventory, cart, orders, COD, delivery
  (live store: ronaq-deals.vercel.app)
- RONAQ ACADEMY — courses, lessons, training, student accounts, enrollment, progress

Each division has its own page (`#/brand/<id>`) and is managed independently
from the Super Admin panel.

## Public app (ronaq-company.vercel.app)
Home (hero, intro, six brand cards, services, featured products, portfolio,
demo-labelled statistics, partners, demo-labelled testimonials, contact CTA),
About, Brands, division pages, Services + service details, Products +
categories + product details, Cart, Checkout (demo order), Order Tracking,
Pricing/Packages, Portfolio/Case Studies, Academy, Careers, Partners,
Affiliate, Franchise, Support, FAQ, Contact, Login/Register/Password recovery
(demo), Refund + Delivery policy (draft), Client Dashboard (orders, projects/
progress, payments, tickets, notifications, saved addresses, course progress).

## Admin app (ronaq-company-admin.vercel.app — to create)
Analytics, six-brand management, page builder/content, services, pricing,
products, inventory, variants, media manager, orders, COD orders, customers,
projects/tasks, payments, commissions, staff/team, roles, partners, affiliate,
franchise, academy courses/students, coupons, careers, tickets, notifications,
SEO, reports, backup/export-import, settings, admin profile/security, audit logs.
Admin edits reflect on the public site (same origin in demo; globally via Supabase).

## Roles
Super Admin, Brand Admin, Manager, Staff, Support Agent, Partner, Affiliate,
Customer, Student — enforced in production by Supabase RLS (`is_admin()` +
own-row policies in migrations 002/003).

**Owner-only admin:** Super Admin / CEO access is restricted to ONE owner
email (owner's choice, 2026-12-15). Demo layer enforces this on-device
(admin login refuses other emails; owner email cannot public-signup and
redirects from public login to the Admin Dashboard; email stored only as a
hash, never displayed). Production MUST enforce owner-email + `super_admin`
role server-side via Supabase Auth + RLS — frontend checks are not security.

## Auth & API design (production)
Supabase Auth (email/password, reset, optional TOTP 2FA). Frontend uses anon
key + RLS; service-role key server-side only. Next.js migration: app-router
projects per app, server actions/route handlers for writes, same table names
as `backend/supabase/migrations/*`. Demo CRUD today: `shared/ronaq-data.js`
localStorage layer with identical entity shapes.

## Honesty rules
Demo data is labelled DEMO everywhere. No invented history/founder/reviews/
jobs/sales. Payments manual (COD/JazzCash/Easypaisa) until official merchant
credentials exist; nothing simulated as paid. No secrets in frontend.

## Pictures, company colours and complete settings (2026-12-15)

- Every admin add/edit form has a picture field: upload from gallery
  (compressed in the browser to max 900px JPEG before demo localStorage)
  or paste an image URL, with preview and remove. Divisions have separate
  logo + banner pictures; settings hold company logo, favicon/app icon,
  homepage hero and founder pictures. Uploaded pictures show on the public
  site (division cards/pages, services, products, portfolio, news, jobs,
  courses, pricing, reviews, hero, leadership).
- Company colour control (Admin → Settings & Security): colour pickers for
  navy shades, red accent/hover, gold highlights, button + button text, and
  light/dark background, surface, text, muted and border. Live preview in
  admin; Apply saves `settings.colors` and both apps apply them as CSS
  variables. Reset restores default navy/red/gold.
- Complete settings: company name, tagline, phone, WhatsApp, email, address,
  footer text, social links, SEO title/description, language, currency,
  announcement bar (text + on/off), maintenance mode (+ notice text),
  registration open/closed, Cash on Delivery on/off, delivery charge, free
  delivery threshold, affiliate/partner commission %, reward points per
  order and point value — plus custom setting rows (add/edit/delete, with
  picture). Public site honours announcement, maintenance, registration,
  currency, delivery/COD and commission settings.
- Demo layer note: pictures/colours/settings persist in browser localStorage
  on the same origin until Supabase Storage + database are connected;
  storage-full saves now show a clear error instead of failing silently.

## Video beside every picture (2026-12-15)

- Every admin add/edit form that has a picture field also has a video
  field: paste a YouTube / TikTok / mp4 link (recommended) or upload a
  small video (max 1 MB in the demo localStorage layer, clear error above
  that), with preview and remove. This covers all generic CRUD sections
  (services, MART products, portfolio, solutions, innovation, news, jobs,
  courses, students, reviews, employees/staff, departments, policies,
  documents, invoices, expenses, CRM, tasks, media, pricing, coupons,
  partners/affiliates/franchises, applications, tickets, payments,
  notifications, languages, commissions, inquiries, orders, customers,
  projects, custom settings), division logo + banner, homepage hero,
  founder/leadership, company logo/favicon, navigation logo, role and
  account profile media.
- Public site shows the video where the picture shows (hero, division
  cards/pages, services, solutions, innovation, portfolio, news, jobs,
  courses, pricing, MART products, departments, reviews, leadership):
  YouTube/TikTok embeds, direct mp4/webm muted autoplay loop with the
  picture as poster/fallback.
- Production note: real video hosting needs Supabase Storage (or a video
  CDN) once the backend is connected; links keep working as-is.

## Home-screen ads (2026-12-15)

- Admin → 📢 Home Ads: add / edit / delete / reorder (⬆️⬇️) home-screen
  ads with title, text, picture (upload or URL), video (link or small
  upload), link opened on tap, start/end dates, active on/off and
  position. Dashboard quick-add included; Homepage Editor can hide the
  whole slider.
- Public homepage shows active, in-date ads in a banner/slider under the
  hero (video muted autoplay loop, picture as poster; tap opens the
  link; dots + auto-advance when more than one). No active ad = slider
  hidden. No ads are seeded — the admin creates the first one.

## Assistant + Contact Admin (2026-12-15)

- Floating 🤖 Ronaq Assistant on the public site (`shared/ronaq-assistant.js`):
  honest rule-based helper answering completely from the site's own data —
  divisions, services/prices, MART products/delivery/payment, offers/ads,
  courses, careers, partner/affiliate/franchise, account signup/login/
  recovery, order/track, contact. English replies; understands English,
  Roman Urdu and Urdu keywords; quick-reply buttons. It never invents
  prices or facts — unknown questions go to Contact Admin. Labelled Demo;
  a real AI backend can replace the rule engine later.
- Contact Admin: WhatsApp plain link (https://wa.me/923372856143) and
  leave-a-message form in the assistant and on the Contact page. Messages
  and inquiries save to Admin → ✉️ Inquiries & Messages with New/Read/
  Replied status, mark-read / mark-replied, WhatsApp reply link, edit and
  delete, plus an unread badge in the admin menu. No owner email is shown
  anywhere public.
