/**
 * Subtle slide-up + fade-in for every top-level `<section>` in `<main>`
 * as it enters the viewport.
 *
 * Design notes
 *   - SSR-safe: the CSS animation kicks in ONLY after JS adds the
 *     `data-scroll-reveal` attribute, so the page is fully visible if
 *     JS fails or is disabled (no FOUC, no broken-content fallback).
 *   - Direct children only (`main > section`) — avoids hiding nested
 *     `<section>` elements inside MDX bodies or composed components,
 *     which can be very tall and confuse the IntersectionObserver on
 *     mobile.
 *   - One shared IntersectionObserver, generous trigger threshold —
 *     fires on ANY pixel of the section being visible, with no
 *     negative root-margin shrinkage. The previous `-8%` bottom
 *     rootMargin was leaving long mobile body sections stuck hidden:
 *     a section taller than the viewport never crossed the 10%
 *     threshold inside the shrunken intersection box.
 *   - Layout-settled initial measurement: `requestAnimationFrame`
 *     defers the above-fold check until after the browser has
 *     finished its first layout, so the hero never measures shorter
 *     than it actually is just because a video hasn't loaded yet.
 *   - Scroll-event safety net: even if the observer drops a callback
 *     (mobile Safari has had quirks here), a passive scroll listener
 *     periodically re-checks any still-hidden sections and reveals
 *     them as they enter the viewport. The listener removes itself
 *     once every section has been revealed.
 *   - GPU-only animation: transform + opacity. No layout thrash.
 *   - Unobserve on first reveal — zero ongoing work per section after
 *     it's been shown once.
 *   - Honors `prefers-reduced-motion: reduce` — the function returns
 *     early and content is never hidden.
 *   - Idempotent — re-running on `astro:page-load` (View Transitions)
 *     skips elements already marked.
 */

export function initScrollReveal(): void {
  if (
    typeof window === 'undefined' ||
    typeof IntersectionObserver === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const sections = document.querySelectorAll<HTMLElement>('main > section');
  if (sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    {
      // Fire on any pixel of the section becoming visible — the safest,
      // most predictable trigger across viewport sizes.
      threshold: 0,
    },
  );

  // Run after the next paint so getBoundingClientRect reflects the
  // settled layout (fonts loaded, images measured, video poster placed).
  requestAnimationFrame(() => {
    sections.forEach((section) => {
      // Idempotency for View Transitions — already-prepared sections
      // shouldn't be re-hidden on re-init.
      if (section.hasAttribute('data-scroll-reveal')) return;

      // CRITICAL: check visibility FIRST. If the section is already in
      // the viewport (hero / anything above the fold), leave it
      // completely untouched — no attribute, no hidden state, no
      // animation. Adding `data-scroll-reveal` even momentarily would
      // briefly hide the hero between setting the attribute and the
      // next paint, producing a "flash of invisible hero" on first
      // load.
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        return;
      }

      // Below the fold — hide it and observe for scroll-in.
      section.setAttribute('data-scroll-reveal', '');
      observer.observe(section);
    });

    // Safety net for any section the observer misses. Runs on each
    // user scroll, throttled implicitly by the browser. Self-removes
    // once every section is revealed.
    function safetyCheck() {
      const remaining = document.querySelectorAll<HTMLElement>(
        'main > section[data-scroll-reveal]:not(.is-visible)',
      );
      const vh = window.innerHeight;
      remaining.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          section.classList.add('is-visible');
          observer.unobserve(section);
        }
      });
      if (remaining.length === 0) {
        window.removeEventListener('scroll', safetyCheck);
      }
    }
    window.addEventListener('scroll', safetyCheck, { passive: true });
  });
}
