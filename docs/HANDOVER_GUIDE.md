# HARTITUDEH TECH SOLUTIONS — Developer Handover & Operations Guide

## 1. Architecture Overview

- **Presentation Layer (`src/components/`)**: Reusable Styled-Components primitives, MUI interactive widgets (Drawer, Dialog Lightbox, Accordion, Tabs, Inputs), React-Icons, and AOS scroll reveal integration.
- **Routing & SEO (`src/app/`)**: Next.js App Router pages with canonical metadata helpers (`src/lib/seo/metadata.ts`), JSON-LD structured data (`Organization`, `LocalBusiness`, `Service`, `Course`, `Article`), dynamic `sitemap.xml`, and `robots.txt`.
- **Business Logic & Data Access (`src/lib/db/`)**: Repository functions enforce that public endpoints return **published** records only, and testimonials publish only when `permissionConfirmed === true`.
- **Security (`src/lib/auth/`, `src/lib/security/`)**:
  - Passwords hashed with Node `crypto.scryptSync` + per-user 16-byte random salt.
  - Sessions signed via HMAC-SHA256 in `HttpOnly`, `SameSite=Lax` cookies.
  - Server-side RBAC enforced on every `/api/admin/*` route via `requireAdminSession()`.
  - Public forms protected by Zod validation, honeypot field, and sliding-window rate limits.

## 2. Admin CMS Roles & Initial Local Credentials

> **Security Requirement:** Rotate all seeded passwords immediately via `.env` and the Admin Users tab before going live.

| Role | Default Local Email | Permissions |
| --- | --- | --- |
| `OWNER` | `admin@hartitudehtech.com` (from `SEED_OWNER_EMAIL`) | Full access: content, enquiries, CSV export, site settings, user/role management, audit trail |
| `ADMIN` | `operations@hartitudehtech.com` | Manage services, portfolio, courses, insights, testimonials, enquiries, and site settings |
| `EDITOR` | `editor@hartitudehtech.com` | Create and edit portfolio items and insights articles; cannot access user security settings or CSV exports |

Default local passwords are defined in `.env.example` and `src/lib/db/seed.ts`.

## 3. Database Migration to Managed PostgreSQL (Production)

A complete PostgreSQL Prisma schema mirroring every entity is included in `prisma/schema.prisma`.
To migrate from the zero-config local `.data/db.json` store to managed PostgreSQL (e.g., Supabase Postgres or Neon):
1. Set `DATABASE_URL` in your hosting environment variables.
2. Install Prisma (`npm install prisma @prisma/client`).
3. Run `npx prisma migrate deploy`.
4. Swap the read/mutate helpers in `src/lib/db/store.ts` to delegate to `PrismaClient`.

## 4. Deployment, Backup & Rollback

- **Recommended Hosting:** Vercel (zero-config Next.js App Router, HTTPS, preview deployments, instant rollback to prior deployment).
- **Environment Variables:** Configure `NEXT_PUBLIC_SITE_URL`, `ADMIN_SESSION_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, `NOTIFICATION_RECIPIENT_EMAIL`, and `DATABASE_URL` in the hosting dashboard. Never commit `.env.local`.
- **Backups:** Enable automated daily point-in-time backups on your managed PostgreSQL instance and verify restore quarterly.
- **Rollback:** In Vercel Deployments, select the last verified production build and click **Instant Rollback**.

## 5. Pre-Launch Owner Content Sign-Off Checklist

Before removing placeholder banners and launching publicly:
- [ ] Confirm official vector logo, brand colours, and typography.
- [ ] Replace `Sample Showcase` portfolio items with real owner-approved client projects and written display permissions.
- [ ] Add approved client testimonials via `/admin` with written permission confirmed.
- [ ] Confirm official Tech Academy intake dates and approved tuition fees.
- [ ] Confirm public email (`hartitudeh@gmail.com`), phone lines (`07083777336 / 08139212462`), working hours, and official social media URLs in `/admin` → Site Settings.
- [ ] Connect a verified sending domain on Resend (`RESEND_API_KEY`) and test all 3 forms end-to-end.
