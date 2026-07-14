/**
 * Submit handler for the HRIS whitepaper form.
 *
 * Binds to any `<form data-hris-form>` on the page. Behavior matches
 * Webflow's `wf-form-HRIS-Whitepaper`:
 *   - On load: populates the hidden source_url with the page URL
 *   - On submit: POSTs FormData to `/api/hris-whitepaper`
 *     - 200 + `ok: true` → hide form, show the `.hris-done` success block
 *       (contains the inline PDF download link — no redirect)
 *     - anything else  → show inline `.hris-fail` error block
 *
 * Idempotent. Re-runs after view transitions (`astro:page-load`) and
 * uses a per-element `data-hris-bound` flag so handlers aren't bound
 * twice when ClientRouter swaps the DOM.
 */
export function initHrisForms(): void {
  const forms = document.querySelectorAll<HTMLFormElement>(
    'form[data-hris-form]:not([data-hris-bound])',
  );

  forms.forEach((form) => {
    form.setAttribute('data-hris-bound', '1');

    const sourceUrlInput = form.querySelector<HTMLInputElement>(
      'input[name="source_url"]',
    );
    if (sourceUrlInput) sourceUrlInput.value = window.location.href;

    // Stamp the timing-gate `_ts` field with page-mount timestamp.
    // Server rejects (silent 200) if the form submits < 3s after this.
    const tsInput = form.querySelector<HTMLInputElement>('input[name="_ts"]');
    if (tsInput) tsInput.value = String(Date.now());

    // The success/error blocks live in the same `.hris-form` wrapper as
    // the form itself (matches Webflow's `w-form` markup).
    const wrap = form.parentElement;
    const successEl = wrap?.querySelector<HTMLElement>('.hris-done');
    const errorEl = wrap?.querySelector<HTMLElement>('.hris-fail');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector<HTMLInputElement>(
        'input[type="submit"]',
      );
      const originalBtnText = submitBtn?.value;
      const waitText = submitBtn?.getAttribute('data-wait') || 'Sending...';

      if (sourceUrlInput) sourceUrlInput.value = window.location.href;
      successEl?.setAttribute('hidden', '');
      errorEl?.setAttribute('hidden', '');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.value = waitText;
      }

      try {
        const res = await fetch('/api/hris-whitepaper', {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        const data = (await res.json().catch(() => ({ ok: false }))) as {
          ok?: boolean;
        };

        if (res.ok && data.ok) {
          // Webflow's `w-form-done` pattern: hide the form, reveal the
          // download block. The PDF link inside it opens in a new tab.
          form.setAttribute('hidden', '');
          if (successEl) successEl.removeAttribute('hidden');
          return;
        }

        if (errorEl) errorEl.removeAttribute('hidden');
      } catch {
        if (errorEl) errorEl.removeAttribute('hidden');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          if (originalBtnText) submitBtn.value = originalBtnText;
        }
        // Reset Turnstile so the next attempt gets a fresh token.
        const tsAPI = (
          window as unknown as {
            turnstile?: { reset: (el: Element | string) => void };
          }
        ).turnstile;
        const widget = form.querySelector('.cf-turnstile');
        if (tsAPI && widget) tsAPI.reset(widget);
      }
    });
  });
}

// Auto-init on first script execution + after every view transition.
initHrisForms();
document.addEventListener('astro:page-load', initHrisForms);
