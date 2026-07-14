const CDN = '/images/webflow-migrated/';

export interface Industry {
  heading: string;
  href: string;
  desc: string;
  iconWhite: string;
  iconBlue: string;
}

export const INDUSTRIES: Industry[] = [
  {
    heading: 'Manufacturing',
    href: '/industries/it-services-for-manufacturing-los-angeles',
    desc: 'Your ERP, production line, supply chain visibility. Every minute of uptime represents revenue. We keep systems running and reduce downtime through lifecycle management.',
    iconWhite: CDN + '6951ba46e577713d253fe9c8_helmet-safety-solid-full-(1).svg',
    iconBlue:  CDN + '6951ba3f8bbb068588f478e3_helmet-safety-solid-full.svg',
  },
  {
    heading: 'Entertainment & Media',
    href: '/industries/it-services-for-media-industry-los-angeles',
    desc: 'High-speed networks for massive file transfers. Production schedules moving fast. We understand TPN standards and post-production workflows in Hollywood and Burbank studios.',
    iconWhite: CDN + '6951c58fc69bf3f95ad25c54_photo-film-solid-full-(1).svg',
    iconBlue:  CDN + '6951c5890a8bd2226cbdf6a2_photo-film-solid-full.svg',
  },
  {
    heading: 'Construction',
    href: '/industries/it-services-for-construction-los-angeles',
    desc: 'Technology functioning on tablets at job sites and in offices. High-performance systems for demanding CAD workloads across distributed teams.',
    iconWhite: CDN + '6951bac53c9d2dc640f26a2f_gears-solid-full-(1).svg',
    iconBlue:  CDN + '6951bab3cb53560bd3633d3c_gears-solid-full.svg',
  },
  {
    heading: 'Retail',
    href: '/industries/retail-it-services-los-angeles',
    desc: 'IT solutions optimizing inventory management, enhancing customer experience, securing transactions across digital and physical storefronts throughout Los Angeles.',
    iconWhite: CDN + '6951bae613cfc9cc8b9c9fbb_cart-shopping-solid-full-(1).svg',
    iconBlue:  CDN + '6951bae4a4ab46eba0fb3ca1_cart-shopping-solid-full.svg',
  },
  {
    heading: 'Nonprofit',
    href: '/industries/it-services-for-non-profit-los-angeles',
    desc: 'Mission-driven organizations maximizing every dollar toward impact. We help extract more value from technology and protect donor information.',
    iconWhite: CDN + '6951bb57148690529e641578_hand-holding-heart-solid-full-(1).svg',
    iconBlue:  CDN + '6951bb51d5c33e35918491bc_hand-holding-heart-solid-full.svg',
  },
  {
    heading: 'Hospitality',
    href: '/industries/hospitality-it-services-los-angeles',
    desc: 'Secure payment processing, reliable booking systems, point-of-sale uptime. Technology your customer satisfaction depends on daily.',
    iconWhite: CDN + '6951bb74a100350c6d299492_bed-solid-full-(1).svg',
    iconBlue:  CDN + '6951bb6e0a8bd2226cbd3ba3_bed-solid-full.svg',
  },
  {
    heading: 'Healthcare',
    href: '/industries/healthcare-it-services-los-angeles',
    desc: 'Business continuity and compliance both essential. IT and cybersecurity protecting patient data while maintaining care delivery. HIPAA expertise integrated. Multi factor authentication and access control built in.',
    iconWhite: CDN + '6951bbb056e0064e6a1d5a93_heart-pulse-solid-full-(1).svg',
    iconBlue:  CDN + '6951bbaa1601bbcde1f06664_heart-pulse-solid-full.svg',
  },
  {
    heading: 'Professional Services',
    href: '/industries/it-services-for-business-management-los-angeles',
    desc: 'Accounting firms, consultancies, financial advisors. Work depends on technology performing flawlessly. We ensure regulatory compliance and protect client assets through reliable managed services.',
    iconWhite: CDN + '6951bbcb05ec0fef33431858_clipboard-list-solid-full-(1).svg',
    iconBlue:  CDN + '6951bbc6fdb7821bd149e461_clipboard-list-solid-full.svg',
  },
];
