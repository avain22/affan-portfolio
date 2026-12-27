# AFFAN MANGI L — Personal Brand Website

> **Beyond Code, Building Impact.**

Bilingual (`EN` / `ID`) personal portfolio website for **Affan Mangi L** — Informatics Student at Telkom University ('25), Bandung, Indonesia. Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GPU-accelerated 3D traveling card stage, React Hook Form, Zod, and Resend.

## Highlights

- **Bilingual Routing (`EN` / `ID`)**: Clean `/en` and `/id` routes with context-preserving language switching and translated SEO metadata.
- **Interactive Traveling 3D Card**: Lightweight native GPU CSS 3D card anchored across alternating page columns with hover pop/tilt, specular glare, click-to-flip, and reduced-motion support.
- **Verified Projects & Case Studies**:
  - **Tel-U Pseudocode (Go Edition)** — 3-person team VS Code extension for Telkom University `.alg` algorithmic notation & Go conversion.
  - **All-in-One Photo Sorter Bot** — Zero-disk, zero-quota Telegram + Google Drive event photo organizer (Node.js, grammY, Sharp, EXIF).
  - **Olist E-Commerce Sales Decline — Root Cause Analysis** — End-to-end Python/SciPy statistical RCA on 99,441 Kaggle Olist orders with RFM segmentation, volume-vs-price decomposition, revenue leakage funnel, and live interactive dashboard.
  - Transparently labeled upcoming concepts (**Smart WiFi Management System**, **Algorithm Learning Platform**).
- **Experience, Skills & Journey**: Organizational leadership at **HIMAMIRA** (Public Relations & Head of Sponsorship Division), 3-developer software teamwork, and leadership development at **HIPMI**.
- **Contact Form API + Fallback**: Server-side Zod validation, honeypot spam protection, Resend integration, and direct `mailto:` fallback.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (dark futuristic cobalt-cyan design tokens)
- **Motion & 3D:** Framer Motion + Native GPU CSS 3D Card Stage
- **Forms & Validation:** React Hook Form + Zod + Next.js Route Handler (`/api/contact`) + Resend
- **Deployment:** GitHub + Vercel

## Quick Start (Local)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects automatically to `/en`).

## Content Configuration Files

- `src/content/profile.ts` — Personal identity, email, LinkedIn, GitHub, CV path, portrait image
- `src/content/projects.ts` — Completed builds and planned concepts
- `src/content/experience.ts` — HIMAMIRA, collaborative software engineering, and HIPMI timeline
- `src/content/skills.ts` — Technical & professional capabilities linked to projects
- `src/content/journey.ts` — Development milestones from 2025 onward
- `public/documents/` — Drop `affan-cv.pdf` here and set `cvUrl: "/documents/affan-cv.pdf"` in `src/content/profile.ts`

## Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local` to GitHub):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g. `https://affan-portfolio.vercel.app`) |
| `RESEND_API_KEY` | Resend API key for server-side contact email delivery |
| `CONTACT_FROM_EMAIL` | Verified sender address in Resend |
| `CONTACT_TO_EMAIL` | Destination inbox (`affanmangi22@gmail.com`) |

## Live Website & Deployment

- **Live (GitHub Pages):** [https://avain22.github.io/affan-portfolio/](https://avain22.github.io/affan-portfolio/) (auto-deployed via `.github/workflows/pages.yml` on every push to `main`).
- **Optional Full-Stack Deploy (Vercel):** Import `avain22/affan-portfolio` at [vercel.com/new](https://vercel.com/new) and add the environment variables from `.env.example` under **Project Settings → Environment Variables** to enable server-side Resend delivery on `/api/contact`.
