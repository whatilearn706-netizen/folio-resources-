# CodeNapkin — Built by Kollabrix

A calm, distraction-free software engineering academy taking beginners from zero to market-ready skills across **11 core tracks** (`Java`, `Python`, `HTML`, `CSS`, `JavaScript`, `SQL`, `MySQL`, `Excel`, `React`, `C++`, and `C`).

Live at **https://codenapkin.vercel.app/**

## Architecture

- **Framework:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Typography:** `Playfair Display`, `Plus Jakarta Sans`, `Space Grotesk`, `JetBrains Mono`, `IBM Plex Mono`
- **Motion:** Shared GPU-accelerated easing tokens in `src/lib/motion.ts` (`cubic-bezier(0.22, 1, 0.36, 1)`) with `prefers-reduced-motion` support
- **Auth & Persistence:** Supabase free-tier OAuth (**Google**, **GitHub**, **Discord** via PKCE `/auth/callback`) with `localStorage` fallback for guest learners
- **Dual Atmosphere:**
  - **`/` (Homepage):** Dark obsidian (`#040406` + `#161617` spotlight) with Three-Tier Roadmap, 11 Core Tracks filterable index, 6-step Study Flow preview, and scroll-triggered `FooterDoorReveal` curtain
  - **`/beginner` (Learning Studio):** Vintage notebook framed in `3.5px` Deep Umber (`#411E04`), Oxblood Burgundy (`#6B2323`) foundation headings, unified top pill bar (`Chapters`, `Videos`, `Notes`, `Practice`, `Compiler`), `Dashboard / Planner`, and carved liquid-notch bottom dock with macOS-style magnification

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Visit `http://localhost:3000`. Guest mode works out of the box even without Supabase credentials.

## Database Setup (Supabase)

1. Enable **Google**, **GitHub**, and/or **Discord** under **Authentication → Providers** in Supabase.
2. Add your redirect URL: `https://<your-domain>/auth/callback` (and `http://localhost:3000/auth/callback` for local dev).
3. Review and execute `supabase/migrations/20261227_codenapkin_schema.sql` in the Supabase SQL Editor to create `user_progress`, `user_snippets`, and `user_planner` with strict RLS policies (`auth.uid() = user_id`).

## Verification & Deployment

```bash
npm run typecheck
npm run build
vercel --prod --yes
```

Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and optional `GOOGLE_SITE_VERIFICATION` in your Vercel project environment variables.

---

**CodeNapkin — Built by Kollabrix.**
