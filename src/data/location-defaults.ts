/**
 * Location-page defaults registry.
 *
 * The 3 `src/content/pages/locations/*.json` files are the editor-facing
 * source of truth (Tina admin reads/writes them). But each location page
 * has city-specific copy that doesn't live in any component default —
 * if an editor accidentally clears a field via Tina admin, the rendered
 * page would lose that content with no way to recover it without
 * re-typing.
 *
 * This file pins the per-city defaults in code so the location page
 * route can fall back field-by-field when a CMS field is blank. The
 * editor still owns the JSON; this is purely a safety net for accidental
 * clearing. See `src/pages/locations/[slug].astro` for the merge.
 *
 * Adding a new location:
 *   1. Create the JSON file under `src/content/pages/locations/`.
 *   2. Add an entry here keyed by the same basename.
 *   3. Mirror the block content. If a block isn't present here, the CMS
 *      block renders as-is (no fallback for that block).
 *
 * To avoid drift between JSON and defaults: the defaults are the
 * SHIPPED copy. The JSON files are intentionally seeded with the same
 * content so editors see what's there in Tina admin — but the route
 * never trusts the JSON beyond field-presence checks.
 */
export type LocationBlock = { _template: string } & Record<string, unknown>;

/** Single 5-step onboarding sequence shared by all 3 location pages. */
const SHARED_ONBOARDING_PHASES = [
  {
    number: 1,
    title: 'Discovery and planning',
    body:
      "We start with a conversation about your business, current technology, what's working. This is where we learn what you need. Not what we want to sell. Expert guidance ensures strategic IT planning from day one.",
  },
  {
    number: 2,
    title: 'Understanding your environment',
    body:
      'Our team maps your IT infrastructure, documents what exists, identifies gaps, establishes baselines. By the end, we know your network as well as you do.',
  },
  {
    number: 3,
    title: 'Team integration',
    body:
      'We talk to your people about how they work, what breaks, what slows them down. This is where we stop being a vendor and start being your partner providing dedicated support.',
  },
  {
    number: 4,
    title: 'Protection and monitoring',
    body:
      'We deploy 24/7 network monitoring, endpoint security, tools that catch problems before you feel them. This includes backup and disaster recovery, managed firewall, email security, dark web monitoring, vulnerability scanning, and penetration testing. Your business continuity is protected.',
  },
  {
    number: 5,
    title: 'Service delivery',
    body:
      "Everything goes live. Your team gains access to support, meets people helping them, understands how to get help. We clean up technical debt and make sure your foundation is solid. You're live. Technology is finally working for you.",
  },
];

export const LOCATION_DEFAULTS: Record<string, LocationBlock[]> = {
  'managed-it-services-los-angeles': [
    {
      _template: 'heroService',
      heading: 'Managed IT Services Los Angeles',
      lead:
        "You're tired of talking about tech support. We hear that. It's time for tech to support you.\n\nAllSafe IT operates from 1800 North Vine Street in Hollywood. We deliver SOC 2-compliant managed IT services Los Angeles companies depend on, enterprise-grade cyber security, and AllSafe Intelligence. Complete technology coverage from a single trusted partner.",
      image: '/images/losangeles.webp',
      imageAlt: 'AllSafe IT Los Angeles Hollywood office — managed IT services',
    },
    {
      _template: 'breadcrumb',
      crumbs: [
        { label: 'Home', href: '/' },
        { label: 'Managed IT Services Los Angeles' },
      ],
    },
    {
      _template: 'introSplit',
      heading: 'Top-Rated Managed Services Provider in Los Angeles',
      body:
        'AllSafe IT has powered Los Angeles businesses for over two decades from our Hollywood headquarters. We manage IT infrastructure, eliminate cyber threats, and build AI solutions turning technology into competitive advantage. SOC2 certified, meaning independent auditors verify our security practices annually. This certification separates us in the Los Angeles market. Your technology should drive your mission forward. We make certain it does.',
      image: '/images/allsafeitdreamteam.jpg',
      imageAlt:
        'our team of it professionals providing managed IT services Los Angeles near Hollywood Vine Street.',
    },
    { _template: 'onboardingProcess', phases: SHARED_ONBOARDING_PHASES },
  ],
  'managed-it-services-orange-county': [
    {
      _template: 'heroService',
      heading: 'Managed IT Services Orange County',
      lead:
        "You're tired of talking about tech support. We hear that. It's time for tech to support you.\n\nAllSafe IT operates from Newport Beach, bringing the SOC 2-compliant managed IT services Orange County companies rely on. Complete cybersecurity. AllSafe Intelligence. Your entire tech stack managed by one trusted partner.",
      image: '/images/Orange_county.avif',
      imageAlt:
        'AllSafe IT Orange County Newport Beach office — managed IT services',
    },
    {
      _template: 'breadcrumb',
      crumbs: [
        { label: 'Home', href: '/' },
        { label: 'Managed IT Services Orange County' },
      ],
    },
    {
      _template: 'introSplit',
      heading: 'Top-Rated Managed Services Provider in Orange County',
      body:
        'For two decades, AllSafe IT has kept Orange County businesses running strong. We handle IT infrastructure management, neutralize cyber threats, and deploy AI solutions that turn technology into your competitive advantage. Based in Newport Beach, we reach Irvine, Costa Mesa, and Tustin faster than you can sit through OC traffic. Technology exists to serve your mission. We guarantee it does.',
      image: '/images/allsafeitdreamteam.jpg',
      imageAlt:
        'AllSafe IT technicians providing managed IT services in Orange County near Newport Beach.',
    },
    { _template: 'onboardingProcess', phases: SHARED_ONBOARDING_PHASES },
  ],
  'managed-it-services-pasadena': [
    {
      _template: 'heroService',
      heading: 'Managed IT Services Pasadena',
      lead:
        "You're tired of talking about tech support. We hear that. It's time for tech to support you.\n\n<a href=\"/\">AllSafe IT</a> is headquartered at 70 South Lake Avenue in Pasadena's Downtown Financial District. We deliver SOC 2-compliant managed IT services in Pasadena, cybersecurity, and AllSafe Intelligence. Everything your business needs from technology under one roof.",
      image: '/images/AllSafeITinPasadena.webp',
      imageAlt: 'AllSafe IT Pasadena headquarters — managed IT services',
    },
    {
      _template: 'breadcrumb',
      crumbs: [
        { label: 'Home', href: '/' },
        { label: 'Managed IT Services Pasadena' },
      ],
    },
    {
      _template: 'introSplit',
      heading: 'Top-Rated Managed Services Provider in Pasadena',
      body:
        '<a href="/">AllSafe IT</a> has served Pasadena, Los Angeles, and Orange County for over 20 years managing IT infrastructure, protecting against cyber threats, and building AI solutions that amplify what teams can do. Our Pasadena headquarters means response time to Old Town, Playhouse Village, or South Pasadena is measured in minutes, not hours. Your technology should support your mission. We make sure it does.',
      image: '/images/allsafeitdreamteam.jpg',
      imageAlt:
        'AllSafe IT technicians providing managed IT services at our Pasadena headquarters',
    },
    { _template: 'onboardingProcess', phases: SHARED_ONBOARDING_PHASES },
  ],
};
