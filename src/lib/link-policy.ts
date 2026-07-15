/**
 * Site-wide anchor-attribute policy for links rendered through the
 * rich-text walker (Tina CMS content: page bodies, blog posts, service
 * pages, card bodies, etc.).
 *
 * Rules
 *   • Internal / mailto / tel / anchor-only links → emit `<a href="…">`
 *     with no rel or target — as the editor wrote them.
 *   • External http(s) links → always add `rel="noopener noreferrer"
 *     target="_blank"`.
 *   • External + host in NOFOLLOW_HOSTS → also add `nofollow`.
 *   • Editor sentinels appended to the href (per-link opt-in):
 *       – `#nofollow`    → add `rel="nofollow"`. Works on both external
 *         and internal links — an editor can nofollow an internal path.
 *       – `#targetblank` → force `target="_blank"` + `rel="noopener
 *         noreferrer"` on any link, including internal ones.
 *     Both may appear on the same href in either order — e.g. both
 *     `url#nofollow#targetblank` and `url#targetblank#nofollow` work.
 *     All recognized sentinels are stripped from the rendered href so
 *     none reach the browser.
 *
 * Hand-authored `<a>` tags in .astro components are NOT touched by this
 * policy — component authors write the exact attributes they want.
 */

/**
 * Hosts considered first-party. Anything not in this set is external
 * and receives the external-link attribute policy. Add subdomains
 * explicitly (`blog.allsafeit.com`, etc.) if they should be treated
 * as first-party.
 */
const INTERNAL_HOSTS = new Set<string>([
  'allsafeit.com',
  'www.allsafeit.com',
]);

/**
 * External hosts that always get `rel="nofollow"`. Match is EXACT on
 * host — `blog.example.com` does NOT match `example.com`. Add
 * subdomains explicitly when needed. Grows over time as more link
 * targets need nofollow.
 */
const NOFOLLOW_HOSTS = new Set<string>([
  'clutch.co',
  'expertise.com',
  'inc.com',
  'crn.com',
  'maps.app.goo.gl',
]);

/** Non-http schemes that skip the external-link attribute policy. */
const NON_WEB_PROTOCOL_RE = /^(mailto:|tel:|sms:|#)/i;

/**
 * Editor sentinels appended to a URL for per-link opt-in behavior.
 * Both are stripped from the rendered href and may co-occur in either
 * order (see the strip loop in classifyHref).
 *   • `#nofollow`    — force `rel="nofollow"` on any link (external
 *     or internal).
 *   • `#targetblank` — force `target="_blank"` + `rel="noopener
 *     noreferrer"` on any link, including internal ones.
 */
const NOFOLLOW_SUFFIX = '#nofollow';
const TARGETBLANK_SUFFIX = '#targetblank';

interface HrefClassification {
  /** The href to actually write into the `<a>` — sentinels stripped. */
  href: string;
  /** True for http(s) URLs whose host is NOT in INTERNAL_HOSTS. */
  isExternal: boolean;
  /** True when the link should receive `rel="nofollow"`. */
  shouldNofollow: boolean;
  /** True when the link should open in a new tab (`target="_blank"`). */
  openInNewTab: boolean;
}

/**
 * Inspect a raw href and return the classification the anchor renderer
 * needs. Exported for tests / diagnostic tooling; regular callers use
 * `renderAnchor` instead.
 */
export function classifyHref(rawHref: string): HrefClassification {
  const trimmed = (rawHref ?? '').trim();

  // 0. Defensive href cleanup — strip a stray leading `(` (and any matched
  //    trailing `)`) that occasionally survives WF-export → MDX conversion
  //    or a copy-paste in the Tina admin. Standard hrefs never begin with
  //    `(`, so this cannot break a valid URL; it turns visibly-broken
  //    hrefs like `(/services/foo` into `/services/foo` so the anchor
  //    still lands and the link-policy classification below is meaningful.
  //    Applies uniformly whether the link came from MDX (via rehype), a
  //    rich-text JSON tree, or a hand-authored markdown string.
  let href = trimmed;
  while (href.startsWith('(')) {
    href = href.slice(1);
    if (href.endsWith(')')) href = href.slice(0, -1);
  }

  // 1. Strip recognized editor sentinels from the end. Loops so both
  //    `url#nofollow#targetblank` and `url#targetblank#nofollow` are
  //    handled — order doesn't matter. Only exact-suffix matches; a
  //    real fragment like `#section` is left untouched, and neither
  //    `#nofollowextra` nor `#targetblanks` counts.
  let manualNofollow = false;
  let manualTargetBlank = false;
  for (;;) {
    if (href.endsWith(NOFOLLOW_SUFFIX)) {
      href = href.slice(0, -NOFOLLOW_SUFFIX.length);
      manualNofollow = true;
      continue;
    }
    if (href.endsWith(TARGETBLANK_SUFFIX)) {
      href = href.slice(0, -TARGETBLANK_SUFFIX.length);
      manualTargetBlank = true;
      continue;
    }
    break;
  }

  // 2. Classify as external. Anchor-only (`#foo`), mailto:, tel:, sms:,
  //    root-relative (`/x`), and bare relative (`about-us`) paths are
  //    all internal. Only http(s) with a non-INTERNAL_HOSTS host is
  //    external.
  let isExternal = false;
  let host = '';
  if (
    href &&
    !NON_WEB_PROTOCOL_RE.test(href) &&
    !href.startsWith('/') &&
    /^https?:\/\//i.test(href)
  ) {
    try {
      host = new URL(href).host.toLowerCase();
      isExternal = !INTERNAL_HOSTS.has(host);
    } catch {
      // Malformed URL — treat as internal (won't get target=_blank).
    }
  }

  // 3. Determine nofollow. `#nofollow` sentinel opts any link in —
  //    external OR internal — per the editor's explicit choice. The
  //    dev-managed NOFOLLOW_HOSTS auto-list only applies to external
  //    hosts (there's no meaningful host lookup for internal paths).
  //    `www.` prefix is stripped before lookup so `crn.com` in the list
  //    matches both `crn.com` and `www.crn.com` (widely-treated-as-
  //    cosmetic subdomain). Sub-subdomains like `blog.crn.com` still
  //    require an explicit list entry.
  const nofollowLookupHost = host.replace(/^www\./, '');
  const shouldNofollow =
    manualNofollow || (isExternal && NOFOLLOW_HOSTS.has(nofollowLookupHost));

  // 4. New-tab decision. External always opens in a new tab (existing
  //    behavior); `#targetblank` opts any link in — including internal
  //    ones the editor wants to launch separately (e.g. a PDF or
  //    partner portal path served from our own origin).
  const openInNewTab = isExternal || manualTargetBlank;

  return { href, isExternal, shouldNofollow, openInNewTab };
}

const escapeAttr = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Render an `<a>` tag with the site's link-attribute policy applied.
 * Used by every anchor emission in the rich-text walker (see
 * `src/lib/rich-text.ts`).
 */
export function renderAnchor(
  rawHref: string | undefined,
  innerHtml: string,
): string {
  const { href, isExternal, shouldNofollow, openInNewTab } = classifyHref(rawHref ?? '#');
  const finalHref = href || '#';
  const attrs = [`href="${escapeAttr(finalHref)}"`];
  // rel handling:
  //  - External + new tab: always add `noopener noreferrer` — required
  //    to defuse reverse-tabnabbing across origins. Layer `nofollow`
  //    on when applicable.
  //  - Internal + `#targetblank`: emit `target="_blank"` alone. Same
  //    origin means noopener/noreferrer add nothing (opener has full
  //    same-origin access already, referrer is same-site) — matches the
  //    editor's "just open in a new tab" intent without extra noise.
  //    `nofollow` still added when the editor requested it via sentinel.
  //  - Internal without `#targetblank` but with `#nofollow`: rel="nofollow"
  //    only. No target.
  if (openInNewTab) {
    const relParts: string[] = [];
    if (shouldNofollow) relParts.push('nofollow');
    if (isExternal) relParts.push('noopener', 'noreferrer');
    if (relParts.length > 0) attrs.push(`rel="${relParts.join(' ')}"`);
    attrs.push('target="_blank"');
  } else if (shouldNofollow) {
    // Nofollow-only path — an editor's `#nofollow` on an internal link,
    // or (rarely) an external host in NOFOLLOW_HOSTS that we want to
    // stay in-tab for some reason.
    attrs.push('rel="nofollow"');
  }
  return `<a ${attrs.join(' ')}>${innerHtml}</a>`;
}
