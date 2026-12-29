# HARTITUDEH TECH SOLUTIONS — Official Website & CMS

**Tagline:** Bringing Imaginations to Life.  
**Location:** Ikota Villa Estate, Behind Mega Chicken, Ajah, Lagos, Nigeria.

Built cleanly to the Complete Website Development Documentation & Project Blueprint (v1.0) using **Next.js (App Router)**, **TypeScript**, **Styled-Components**, **Material UI (MUI)**, **AOS Animations**, **React-Icons**, and **Zod** server-side validation.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server & Client Components)
- **Language:** TypeScript (strict mode)
- **Styling:** Styled-Components (SSR Registry) + Material UI v6 (`@mui/material` + `@mui/material-nextjs`) sharing unified design tokens (`#0B1630`, `#2563EB`, `#14B8A6`, `#F4F7FB`, `#182235`, `#5B667A`)
- **Typography:** Plus Jakarta Sans + Inter via `next/font/google`
- **Motion:** AOS scroll reveals strictly respecting `prefers-reduced-motion`
- **Icons:** `react-icons` (`Fi*` & `Fa*`)
- **Validation & Security:** Zod schemas, sliding-window rate limiting, honeypot bot protection, HMAC-SHA256 HttpOnly session cookies, `crypto.scryptSync` password hashing, and server-side RBAC (`OWNER`, `ADMIN`, `EDITOR`)
- **Database Layer:** Atomic local persistent store (`.data/db.json`) for instant zero-config operation + production-ready PostgreSQL `prisma/schema.prisma` blueprint

---

## Getting Started

1. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Key Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage & main conversion hub |
| `/about` | Company story, mission, vision, values & audiences |
| `/services` | Full Services Directory |
| `/services/[slug]` | Individual landing pages (`web-development`, `graphics-branding`, `video-editing`, `printing`, `tech-consultancy`, plus any new CMS services) |
| `/portfolio` | Filterable portfolio gallery with image lightbox |
| `/portfolio/[slug]` | Case study detail pages |
| `/academy` | Tech Academy overview & course catalogue |
| `/academy/courses/[slug]` | Course curriculum, prerequisites, tools & FAQs |
| `/academy/register` | Course interest / registration form |
| `/insights` & `/insights/[slug]` | Searchable Insights / Blog with categories |
| `/contact` | Verified Lagos address, phones, WhatsApp & contact form |
| `/request-a-quote` | Structured quote form with service preselection & file validation |
| `/privacy-policy` & `/terms` | Legal notices |
| `/thank-you` | Submission confirmation |
| `/admin/login` & `/admin` | Role-protected Admin Dashboard & CMS |

---

## Handover Documentation

See [`docs/HANDOVER_GUIDE.md`](./docs/HANDOVER_GUIDE.md) for:
- Admin CMS role descriptions & default local credentials (rotate before launch)
- PostgreSQL / Prisma migration & backup/restore procedures
- Deployment, rollback, and pre-launch owner approval checklist
