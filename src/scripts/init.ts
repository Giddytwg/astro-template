// Central script initializer — imported once by Base.astro.
//
// With Astro's <ClientRouter />, page navigations no longer reload the
// document, so module-level code runs only ONCE per session. Per-page
// initializers (slider, tabs) must therefore re-fire on each `astro:page-load`
// event — emitted by ClientRouter after the new page's DOM is swapped in.
//
// The navbar itself uses `transition:persist` and survives navigations, so
// `initNav()` only needs to run on the very first load — its event bindings
// stay attached to the persisted DOM.
//
// Reference: https://docs.astro.build/en/guides/view-transitions/#script-behavior-with-view-transitions

import { initNav } from './nav';

// One-shot: navbar persists across navigations, so its listeners only need
// to be wired up once on the initial document load.
initNav();

/**
 * Re-runs every time Astro mounts a new page (initial load + every
 * `<ClientRouter />` transition). Lazy-loads the slider and tabs only on
 * pages that actually have the relevant markup — preserves the existing
 * "ship zero JS when not needed" pattern.
 */
function onPageReady(): void {
  if (document.querySelector('[data-slider]')) {
    import('./slider').then(({ initSliders }) => initSliders());
  }
  if (document.querySelector('[data-tabs]')) {
    import('./tabs').then(({ initTabs }) => initTabs());
  }
}

// Fire on initial document load AND on every subsequent view transition.
// `astro:page-load` is dispatched by ClientRouter after the new page's
// DOM is in place (similar to `DOMContentLoaded` but for SPA navigations).
onPageReady();
document.addEventListener('astro:page-load', onPageReady);
