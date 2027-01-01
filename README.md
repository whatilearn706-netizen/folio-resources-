# CodeNapkin — Built by Kollabrix

A calm, distraction-free software engineering academy taking beginners from zero to real coding skills across **11 core tracks** (`Java`, `Python`, `HTML`, `CSS`, `JavaScript`, `SQL`, `MySQL`, `Excel`, `React`, `C++`, and `C`).

Live at **https://codenapkin.com**  
Staging (auto-deployed from `dev`): **https://dev.codenapkin.com**

## Architecture

- **Framework:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Hosting & Database:** Self-hosted VPS + SQLite (`better-sqlite3`) — no Vercel, no Supabase
- **Authentication:** Direct Google OAuth (`/api/auth/google`) with secure SQLite sessions
- **Key Routes:**
  - **`/` (Homepage):** Warm paper desk hero, scroll-guided 11-track owl journey, studio pillars (`Chapters`, `Videos`, `Notes`, `Practice`, `Compiler`), Rewards (`Napkin Streak`, `Napkin Coin`, `Napkin Themes`, `NappedOwl`), and `Why We?` comparison
  - **`/beginner` (Learning Studio):** Chapters, videos, notes, practice drills, and browser-based live compiler
  - **`/dashboard`:** Learner overview, weekly study planner, saved snippets, and themes
  - **`/login`:** Clean Google sign-in experience

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Visit `http://localhost:3000`. Configure the variable names listed in `.env.example` (never commit `.env.local` or secrets).

## Verification & Deployment

```bash
npm run typecheck
npm run build
```

- Work on the **`dev`** branch. Every `git push origin dev` automatically deploys to **https://dev.codenapkin.com**.
- When changes are verified on staging, open a Pull Request (**`dev → main`**) for review and merge. Merging to `main` deploys to **https://codenapkin.com**.

---

**CodeNapkin — Built by Kollabrix.**
