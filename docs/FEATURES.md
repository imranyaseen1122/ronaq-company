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
