# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Employers and recruiters evaluating Siraphop for software development roles.
- Prospective freelance clients evaluating Siraphop for project work.

The owner confirmed that both audiences have equal priority.

## Product Purpose

A personal portfolio for Siraphop Sangkrit. Visitors can review work, engineering case studies, skills, and professional experience, download a Resume PDF, and contact the owner directly through an integrated inquiry form or direct profile links. Success means helping either audience assess suitability and initiate contact effortlessly.

## Positioning

The owner's confirmed professional focus and preferred title are “Software Developer.” Use this title consistently in future work.

## Operating Context

- The public portfolio at `/` is server-rendered with Next.js 16 App Router and dedicated sections for Hero (with availability status), Selected Work, Experience Timeline, Capabilities & Stack, About & Principles, and Contact.
- Detailed project case studies live at `/projects/[slug]` with Markdown technical write-ups and Cloudflare R2 image galleries.
- Owner-only authentication at `/login` (Better Auth with PostgreSQL sessions, supporting GitHub OAuth only with strict `ADMIN_EMAIL` allowlist; email/password and public sign-up disabled) protects the `/admin/*` CMS workspace and all write APIs via Next.js 16 `src/proxy.ts` + server session guards.
- Runtime & Infrastructure: Next.js 16 on **Cloudflare Workers** via `@opennextjs/cloudflare`, **Neon Serverless PostgreSQL** pooled via **Cloudflare Hyperdrive** with **Drizzle ORM**, **Cloudflare R2** for project imagery, avatar, and Resume PDF uploads, and **Cloudflare Turnstile** for public contact form protection.
- Local development (`npm run dev`) works immediately with bilingual starter fallback data when `DATABASE_URL` is not yet configured, and local media fallback `.local-r2/` when R2 is not bound.

## Capabilities and Constraints

- Full bilingual Thai (`th`, default) and English (`en`) support persisted via `portfolio_locale` cookie, with dual-language PostgreSQL columns and automatic fallback.
- Dual Dark (Warm Obsidian default) and Light (Warm Paper) theme toggle persisted via `portfolio_theme` cookie.
- Owner CMS at `/admin/*` covering Overview, Projects (with Markdown Live Preview, Draft/Published, R2 upload), Experience, Skills, Messages Inbox (from public contact form), and Profile/Availability/Resume Settings.
- Safe idempotent CLI seeding via `npm run db:seed` (`scripts/seed.ts`); public `/test-seed` and `/api/seed` routes have been removed.

## Brand Commitments

The portfolio identifies its owner as Siraphop Sangkrit (`สิรภพ สังข์กฤต`). Confirmed professional title: “Software Developer.” Primary language: Thai (`th`), secondary language: English (`en`). Visual identity: **Precision Engineer Editorial** (`DESIGN.md`).

## Product Principles

- Give employment and freelance evaluation equal priority.
- Prioritize Thai content and support English as the secondary language.
- Help visitors assess relevant work and skills and reach the owner with minimal friction.
- Protect all content management and media uploads strictly behind owner-only authentication.
- Ground professional claims in owner-confirmed facts and real work; keep starter sample entries clearly labeled until replaced via `/admin`.
