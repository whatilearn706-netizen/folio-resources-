# CodexBase — AI & Contributor Guardrails

You are working on **CodexBase** (*Built by Kollabrix*).

## STRICT RULES (DO NOT VIOLATE)
1. **NEVER** edit, rename, or delete files inside:
   - `src/lib/supabase/`
   - `src/types/database.ts`
   - `src/app/auth/`
   - `.github/`
   - `package.json` (ask the project owner before adding dependencies)
2. **NEVER** invent new Supabase table names or columns in frontend code. Only use tables and fields defined in `src/types/database.ts`. If a new table is needed, write a SQL proposal in `supabase/migrations/` for the owner to review.
3. **NEVER** commit `.env`, `.env.local`, or API keys.
4. Always run `npx tsc --noEmit` before opening a Pull Request.
