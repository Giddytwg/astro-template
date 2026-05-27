/**
 * Centralized navigation data — drives both the desktop and mobile menus
 * in src/components/Navbar.astro and the footer.
 *
 * `cms: true` marks a link whose destination page is not yet built (will be
 * driven by a future CMS migration). The link is rendered as a normal nav
 * item; if the user clicks it before content is migrated, the dynamic route
 * (e.g. `/services/[category]/[slug].astro`) will return 404 naturally.
 *
 * To wire this to a live CMS later: replace the hardcoded `items` arrays
 * below with calls into a content collection or Tina query that yields the
 * same shape.
 */

export interface NavLink {
  label: string;
  href: string;
  /** Marks a link as not-yet-implemented (waiting on CMS migration). */
  cms?: boolean;
  /** Emphasizes the link (used for category top-links in the IT Services dropdown). */
  emphasis?: boolean;
}

export interface NavColumn {
  /** Optional category header link (rendered with .toplinks emphasis). */
  header?: NavLink;
  /** Sub-items in this column. */
  items: NavLink[];
}

export interface NavGroup {
  /** Top-level label shown on the desktop bar. */
  label: string;
  /**
   * `big` = `.widget__biggerwidth` (4-column wide grid used by IT Services).
   * `small` = single-column compact dropdown (Industries, Our Story, Locations).
   */
  variant: 'big' | 'small';
  columns: NavColumn[];
}

export interface NavDirectLink {
  label: string;
  href: string;
}

export type NavItem =
  | (NavGroup & { kind: 'group' })
  | (NavDirectLink & { kind: 'link' });

// ── Primary nav (desktop + mobile share the same data) ────────────────────

export const PRIMARY_NAV: NavItem[] = [
  // ── IT Services (big 4-column dropdown) ────────────────────────────────
  {
    kind: 'group',
    label: 'IT Services',
    variant: 'big',
    columns: [
      {
        header: { label: 'Managed IT', href: '/services/managed-it', emphasis: true },
        items: [
          { label: 'Advanced Endpoint Management', href: '/services/managed-it/advanced-endpoint-management', cms: true },
          { label: 'Proactive IT Services', href: '/services/managed-it/proactive-it-services', cms: true },
          { label: '24/7/365 IT helpdesk', href: '/services/managed-it/24-7-365-it-helpdesk', cms: true },
          { label: 'Co-managed IT', href: '/services/managed-it/co-managed-it', cms: true },
          { label: 'Helpdesk', href: '/services/managed-it/help-desk' },
          { label: 'Data recovery and backup', href: '/services/managed-it/data-recovery-and-backup', cms: true },
        ],
      },
      {
        header: { label: 'Cybersecurity', href: '/services/cybersecurity', emphasis: true },
        items: [
          { label: 'Penetration Testing', href: '/services/cybersecurity/penetration-testing', cms: true },
          { label: 'Cybersecurity and Antivirus', href: '/services/cybersecurity/cybersecurity-and-antivirus', cms: true },
          { label: 'Security Awareness Training', href: '/services/cybersecurity/security-awareness-training', cms: true },
          { label: 'Managed Firewall', href: '/services/cybersecurity/managed-firewall', cms: true },
          { label: 'Email Security', href: '/services/cybersecurity/email-security', cms: true },
        ],
      },
      {
        header: { label: 'IT Consulting', href: '/services/it-consulting', emphasis: true },
        items: [
          { label: 'IT Audit & Compliance', href: '/services/it-consulting/it-audit-and-compliance', cms: true },
          { label: 'Virtual CIO Services', href: '/services/it-consulting/virtual-cio-services', cms: true },
          { label: 'Technology Alignment Process', href: '/services/it-consulting/technology-alignment-process', cms: true },
          { label: 'AI & Automation Services', href: '/services/it-consulting/ai-and-automation-services', cms: true },
          { label: 'App Development', href: '/services/it-consulting/app-development', cms: true },
          { label: 'Robotic Process Automation', href: '/services/it-consulting/robotic-process-automation', cms: true },
          { label: 'HIPAA Security', href: '/services/it-consulting/hipaa-security', cms: true },
        ],
      },
      {
        header: { label: 'Infrastructure & Cloud', href: '/services/it-infrastructure-and-cloud', emphasis: true },
        items: [
          { label: 'Infrastructure as a Service', href: '/services/it-infrastructure-and-cloud/infrastructure-as-a-service', cms: true },
          { label: 'Cloud Migration', href: '/services/it-infrastructure-and-cloud/cloud-migration', cms: true },
          { label: 'Network Cabling', href: '/services/it-infrastructure-and-cloud/network-cabling', cms: true },
          { label: 'VoIP Solutions', href: '/services/it-infrastructure-and-cloud/voip-solutions', cms: true },
          { label: 'Surveillance and DVR', href: '/services/it-infrastructure-and-cloud/surveillance-and-dvr', cms: true },
          { label: 'Server Management', href: '/services/it-infrastructure-and-cloud/server-management', cms: true },
          { label: 'Office 365 Optimization', href: '/services/it-infrastructure-and-cloud/office-365-optimization', cms: true },
        ],
      },
    ],
  },

  // ── Industries (small dropdown — all CMS placeholders) ─────────────────
  {
    kind: 'group',
    label: 'Industries',
    variant: 'small',
    columns: [
      {
        items: [
          { label: 'Manufacturing', href: '/industries/manufacturing', cms: true },
          { label: 'Entertainment & Media', href: '/industries/entertainment-and-media', cms: true },
          { label: 'Construction', href: '/industries/construction', cms: true },
          { label: 'Retail', href: '/industries/retail', cms: true },
          { label: 'Nonprofit', href: '/industries/nonprofit', cms: true },
          { label: 'Hospitality', href: '/industries/hospitality', cms: true },
          { label: 'Healthcare', href: '/industries/healthcare', cms: true },
          { label: 'Professional Services', href: '/industries/professional-services', cms: true },
        ],
      },
    ],
  },

  // ── Our Story ──────────────────────────────────────────────────────────
  {
    kind: 'group',
    label: 'Our Story',
    variant: 'small',
    columns: [
      {
        items: [
          { label: 'About Us', href: '/about-us' },
          { label: 'Why Us', href: '/why-choose-us' },
          { label: 'Testimonials', href: '/testimonials' },
          { label: 'Careers', href: '/careers' },
        ],
      },
    ],
  },

  // ── Locations ──────────────────────────────────────────────────────────
  {
    kind: 'group',
    label: 'Locations',
    variant: 'small',
    columns: [
      {
        items: [
          { label: 'Pasadena', href: '/locations/managed-it-services-pasadena' },
          { label: 'Los Angeles', href: '/locations/managed-it-services-los-angeles' },
          { label: 'Orange County', href: '/locations/managed-it-services-orange-county' },
        ],
      },
    ],
  },

  // ── Blog (direct link) ─────────────────────────────────────────────────
  { kind: 'link', label: 'Blog', href: '/blog' },
];

export const CONTACT_CTA = {
  label: 'Contact Us',
  href: '/contact-us',
} as const;
