/**
 * Render Tina rich-text content to an HTML string.
 *
 * Tina's `rich-text` field stores content as a TinaMarkdown JSON tree
 * (a Lexical-ish AST). We walk the tree and emit HTML. No deps.
 *
 * Backwards-compat: if the value is a plain string, it's treated as
 * pre-rendered markdown/HTML and returned with paragraph wrapping +
 * basic inline-link parsing. This lets components accept either the
 * legacy string shape (existing JSON files) or the new rich-text JSON
 * (after the editor re-saves in Tina admin).
 *
 * The handled node types match what Tina's default rich-text editor
 * produces — paragraphs, headings, emphasis, links, lists. Unknown
 * nodes render their children (graceful degradation, no crash).
 */

interface RichTextNode {
  type: string;
  children?: RichTextNode[];
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  code?: boolean;
  url?: string;
  ordered?: boolean;
  /**
   * Optional per-link opt-out from auto-nofollow. Set to `true` on a
   * `trustedLink` node (or on a `link` node with explicit trust) to skip
   * the default `rel="nofollow"` treatment applied to external hosts.
   */
  trusted?: boolean;
}

/**
 * Internal-host allowlist for external-link detection. Anything not in
 * this list is treated as external and gets `rel="nofollow noopener
 * noreferrer" target="_blank"` (auto-applied by `renderAnchor`). Add
 * subdomains here (e.g. `blog.allsafeit.com`) if they should be treated
 * as first-party.
 */
const INTERNAL_HOSTS = new Set<string>([
  'allsafeit.com',
  'www.allsafeit.com',
]);

/** Non-http protocols that should never receive nofollow/target=_blank. */
const NON_WEB_PROTOCOL_RE = /^(mailto:|tel:|sms:|#)/i;

function isExternalUrl(rawHref: string): boolean {
  const href = rawHref.trim();
  if (!href) return false;
  if (NON_WEB_PROTOCOL_RE.test(href)) return false;
  if (href.startsWith('/')) return false;
  // Relative path with no scheme (`about-us`, `services/managed-it`) —
  // treat as internal.
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    const host = new URL(href).host.toLowerCase();
    return !INTERNAL_HOSTS.has(host);
  } catch {
    return false;
  }
}

/**
 * Render an anchor tag with the site's link-attribute policy applied.
 * External links get `rel="nofollow noopener noreferrer" target="_blank"`
 * unless `trusted` is true (partner/press links you want to endorse for
 * SEO — Google will count them as an endorsement rather than an ad).
 */
function renderAnchor(
  rawHref: string | undefined,
  innerHtml: string,
  opts?: { trusted?: boolean },
): string {
  const href = rawHref ?? '#';
  const attrs = [`href="${escapeAttr(href)}"`];
  if (isExternalUrl(href)) {
    const rel = opts?.trusted
      ? 'noopener noreferrer'
      : 'nofollow noopener noreferrer';
    attrs.push(`rel="${rel}"`, 'target="_blank"');
  }
  return `<a ${attrs.join(' ')}>${innerHtml}</a>`;
}

export type RichTextValue =
  | string
  | { type?: string; children?: RichTextNode[] }
  | RichTextNode
  | null
  | undefined;

const escapeHtml = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const escapeAttr = (s: string): string => escapeHtml(s);

function renderText(node: RichTextNode): string {
  let html = escapeHtml(node.text ?? '');
  if (node.code) html = `<code>${html}</code>`;
  if (node.bold) html = `<strong>${html}</strong>`;
  if (node.italic) html = `<em>${html}</em>`;
  if (node.underline) html = `<u>${html}</u>`;
  return html;
}

function renderChildren(children: RichTextNode[] | undefined): string {
  if (!children) return '';
  return children.map(renderNode).join('');
}

function renderNode(node: RichTextNode): string {
  switch (node.type) {
    case 'text':
      return renderText(node);
    case 'p':
    case 'paragraph':
      return `<p>${renderChildren(node.children)}</p>`;
    case 'h1':
      // Body content never owns the page <h1> (the hero does) — render a body
      // h1 as h2 to avoid duplicate/empty top-level headings on the page.
      return `<h2>${renderChildren(node.children)}</h2>`;
    case 'h2':
      return `<h2>${renderChildren(node.children)}</h2>`;
    case 'h3':
      return `<h3>${renderChildren(node.children)}</h3>`;
    case 'h4':
      return `<h4>${renderChildren(node.children)}</h4>`;
    case 'h5':
      return `<h5>${renderChildren(node.children)}</h5>`;
    case 'h6':
      return `<h6>${renderChildren(node.children)}</h6>`;
    case 'a':
    case 'link':
      return renderAnchor(node.url, renderChildren(node.children), {
        trusted: node.trusted,
      });
    case 'trustedLink':
    case 'trusted_link':
      // Editor-marked trusted external link — external rel/target still
      // applied, but nofollow is suppressed so SEO endorsement passes.
      return renderAnchor(node.url, renderChildren(node.children), {
        trusted: true,
      });
    case 'ul':
      return `<ul>${renderChildren(node.children)}</ul>`;
    case 'ol':
      return `<ol>${renderChildren(node.children)}</ol>`;
    case 'lic':
    case 'li':
      return `<li>${renderChildren(node.children)}</li>`;
    case 'br':
      return '<br />';
    case 'hr':
      return '<hr />';
    case 'blockquote':
      return `<blockquote>${renderChildren(node.children)}</blockquote>`;
    case 'code_block':
      return `<pre><code>${escapeHtml((node as any).value ?? '')}</code></pre>`;
    case 'root':
    case undefined:
      return renderChildren(node.children);
    default:
      // Unknown node type — render children so editor content isn't lost.
      return renderChildren(node.children);
  }
}

/**
 * Render a string-shape rich-text value.
 *
 * Three flavors of string input exist:
 *   1. Tina MDX rich-text fields stored as pre-rendered HTML in YAML
 *      frontmatter (e.g. `overviewOfContent: <p>…</p>`).
 *      → Detect via HAS_HTML_TAG, pass through verbatim.
 *   2. Tina JSON rich-text fields saved from the admin editor's WYSIWYG.
 *      → Stored as MARKDOWN (`## H2`, `**bold**`, `- list`, `[link](url)`).
 *   3. Hand-authored legacy plain-string bodies with newline-separated
 *      paragraphs and inline `[label](url)` links.
 *      → Renders identically to case 2 (markdown is a superset).
 *
 * `parseMarkdown` covers cases 2 + 3.
 */
const HAS_HTML_TAG = /<\/?\w+[^>]*>/;

/**
 * Parse inline marks: bold (**foo**), italic (*foo* / _foo_), and links
 * ([label](url)). Order matters — bold must run before italic since `**`
 * contains `*`.
 */
function parseInlineMarkdown(escaped: string): string {
  return escaped
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/_([^_\n]+)_/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) =>
      // Same link policy for markdown-authored links: external URLs get
      // auto-nofollow via renderAnchor.
      renderAnchor(url, label),
    );
}

/** Parse a single line (no block detection — used for inline contexts). */
function parseMarkdownInline(line: string): string {
  return parseInlineMarkdown(escapeHtml(line));
}

/**
 * Block-aware markdown parser. Handles:
 *   - Headings:  #..######
 *   - Unordered lists: lines starting with `-` or `*`
 *   - Ordered lists:   lines starting with `1.` etc.
 *   - Paragraphs (everything else; lines within a block join with spaces)
 *   - Inline: bold, italic, links via parseInlineMarkdown
 */
function parseMarkdown(s: string): string {
  if (HAS_HTML_TAG.test(s)) return s;

  const blocks = s.split(/\n\s*\n/);
  return blocks
    .map((rawBlock) => {
      const lines = rawBlock
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length === 0) return '';

      // Single-line heading: # foo … ###### foo
      if (lines.length === 1) {
        const m = lines[0].match(/^(#{1,6})\s+(.+)$/);
        if (m) {
          // Never emit a body <h1> — the page hero owns the single h1.
          const level = Math.max(2, m[1].length);
          return `<h${level}>${parseMarkdownInline(m[2])}</h${level}>`;
        }
      }

      // Unordered list — every line starts with `- ` or `* `
      if (lines.every((l) => /^[-*]\s+/.test(l))) {
        const items = lines
          .map((l) => `<li>${parseMarkdownInline(l.replace(/^[-*]\s+/, ''))}</li>`)
          .join('');
        return `<ul>${items}</ul>`;
      }

      // Ordered list — every line starts with `N. `
      if (lines.every((l) => /^\d+\.\s+/.test(l))) {
        const items = lines
          .map((l) => `<li>${parseMarkdownInline(l.replace(/^\d+\.\s+/, ''))}</li>`)
          .join('');
        return `<ol>${items}</ol>`;
      }

      // Paragraph — join lines with a single space (CommonMark soft break)
      return `<p>${parseMarkdownInline(lines.join(' '))}</p>`;
    })
    .join('');
}

/**
 * Flatten any rich-text input to a plain string (no tags, no markdown
 * marks). Useful for SEO `<meta description>` fallbacks and og:* tags,
 * which must be plain text.
 *
 * - Strings (markdown OR HTML): tags stripped, entities decoded enough for
 *   common cases.
 * - JSON tree: recursively concatenate `text` nodes.
 * - Empty/missing input: empty string.
 */
export function richTextToPlainText(value: RichTextValue): string {
  if (!value) return '';
  if (typeof value === 'string') {
    return value
      .replace(/<[^>]+>/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return collectText(value as RichTextNode).replace(/\s+/g, ' ').trim();
}

function collectText(node: RichTextNode): string {
  if (typeof node.text === 'string') return node.text;
  if (!node.children) return '';
  return node.children.map(collectText).join(' ');
}

/**
 * Convert any Tina rich-text value to HTML. Safe to call with undefined
 * (returns empty string) or with markdown / HTML string input.
 */
export function richTextToHtml(value: RichTextValue): string {
  if (!value) return '';
  if (typeof value === 'string') return parseMarkdown(value);
  return renderNode(value as RichTextNode);
}

/**
 * Inline-only render — strips block wrappers (p, h1-h6, ul, ol, blockquote)
 * and keeps only inline marks (bold, italic, links).
 *
 * Use inside `<h1>` / `<h2>` etc. where you want the editor's bold/italic/
 * links but the heading tag is fixed by the section component. Editors
 * cannot accidentally nest a `<p>` or `<h2>` inside the heading.
 *
 * For string input from the Tina editor (markdown), this strips leading
 * `#+ ` heading markers per line and joins multiple lines with `<br/>`.
 * That means an editor pasting `## Industries We Serve:\n\n## Managed IT`
 * into a heading field renders as
 *   `Industries We Serve:<br/>Managed IT`
 * inside the surrounding `<h2>` — no literal `##` leaks through.
 */
export function richTextToHtmlInline(value: RichTextValue): string {
  if (!value) return '';
  if (typeof value === 'string') {
    if (HAS_HTML_TAG.test(value)) return value;
    return value
      .split(/\r?\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.replace(/^#{1,6}\s+/, ''))
      .map((line) => parseMarkdownInline(line))
      .join('<br/>');
  }
  return renderInlineNode(value as RichTextNode);
}

function renderInlineNode(node: RichTextNode): string {
  switch (node.type) {
    case 'text':
      return renderText(node);
    case 'a':
    case 'link':
      return renderAnchor(node.url, renderInlineChildren(node.children), {
        trusted: node.trusted,
      });
    case 'trustedLink':
    case 'trusted_link':
      return renderAnchor(node.url, renderInlineChildren(node.children), {
        trusted: true,
      });
    case 'br':
      return '<br />';
    // Block-level wrappers: drop the wrapper, keep the inline content.
    case 'p':
    case 'paragraph':
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6':
    case 'blockquote':
    case 'root':
    case undefined:
      return renderInlineChildren(node.children);
    // Lists inside headings get collapsed to space-separated children.
    case 'ul':
    case 'ol':
    case 'li':
    case 'lic':
      return renderInlineChildren(node.children);
    default:
      return renderInlineChildren(node.children);
  }
}

function renderInlineChildren(children: RichTextNode[] | undefined): string {
  if (!children) return '';
  return children.map(renderInlineNode).join('');
}

/**
 * Lightweight "is this empty?" check for conditionals in templates.
 * Returns true for null/undefined, "", whitespace-only strings, and
 * empty rich-text trees.
 */
export function richTextIsEmpty(value: RichTextValue): boolean {
  if (!value) return true;
  if (typeof value === 'string') return value.trim() === '';
  const node = value as RichTextNode;
  if (!node.children || node.children.length === 0) return true;
  return richTextToHtml(value).trim() === '';
}
