# CodexBase Engineering & Release Quality Standards

Every update to CodexBase (web platform & upcoming mobile app) MUST automatically satisfy these non-negotiable gates before shipping:

1. **Lighthouse >= 85 Across All Categories (Target 95–100):**
   - Run Chrome Lighthouse (`Performance`, `Accessibility`, `Best Practices`, `SEO`) on production builds and keep every category strictly `>= 85`.
   - Maintain WCAG AA color contrast (`>= 4.5:1` for normal text on `#050608`) and valid accessible names matching visible labels.

2. **Multi-Device Responsive Verification (Zero Overflow / Zero Clipping):**
   - Test every layout change across Phone (`375px` / `390px`), Tablet (`768px` / `820px`), Laptop/Mac (`1280px`), and Wide Desktop (`1440px+`).
   - Verify `document.documentElement.scrollWidth <= window.innerWidth` on every tested viewport.

3. **Zero Broken Controls & Interactive Reliability:**
   - Test every visible button, anchor, track focus interaction, category filter, tooltip, and scroll choreography after edits.
   - Protect smooth scroll targets against hover hijacking and avoid listener churn during high-frequency scroll/touch events.

4. **Scale, Stability & Crash Prevention:**
   - Keep scroll/animation work on GPU-composited transforms (`transform`, `opacity`) with minimal React re-renders and cleanup of all timers/RAF handles/listeners.
   - Maintain resilient error boundaries (`src/app/error.tsx`, `src/app/not-found.tsx`) and `0` console/page/network errors.

5. **Build & Type Safety:**
   - Run `./node_modules/.bin/tsc --noEmit` (`npx tsc --noEmit`) and production `./node_modules/.bin/next build` after the final edit.
