/**
 * AllSafe IT schema manifest — extracted verbatim from
 * https://www.allsafeit.com/ live production HTML.
 *
 * SITEWIDE schemas are emitted on every page.
 * PER_URL schemas are looked up by pathname and appended after SITEWIDE.
 *
 * Prefer regenerating page-level schemas via scripts/fetch_live_schemas.py
 * + scripts/generate-webflow-schemas.mjs. ORG_SCHEMA is the entity source of
 * truth (fact sheet 2026-07-11) — protect founder / sameAs / headcount / HQ CID
 * when regenerating.
 */

export type JsonLd = Record<string, unknown>;

/** Organization graph node — identical across every live page. */
export const ORG_SCHEMA: JsonLd = {
  "@type": "Organization",
  "@id": "https://www.allsafeit.com#organization",
  "name": "AllSafe IT",
  "legalName": "AllSafe IT, LLC",
  "alternateName": ["AllSafeIT", "AllSafe IT LLC"],
  "url": "https://www.allsafeit.com/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.allsafeit.com/images/webflow-migrated/6920aa58e79bb244f5b4fd8c_logo.avif"
  },
  "description": "AllSafe IT is a Pasadena-headquartered managed IT and cybersecurity provider serving businesses across Los Angeles, Pasadena, and Orange County. Founded in 2005 by CEO Bones Ijeoma, AllSafe IT delivers 24/7 help desk, managed IT services, cloud/Microsoft 365 support, and compliance-focused security for SMBs and mid-market firms.",
  "slogan": "Technology that supports you, not the other way around.",
  "foundingDate": "2005-01-01",
  // Core staff ~14 (CW roster 2026-06) + contractors; aligns with Clutch 10–49 band. Not 100.
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "minValue": 10,
    "maxValue": 25
  },
  "founder": {
    "@type": "Person",
    "@id": "https://www.allsafeit.com#bones-ijeoma",
    "name": "Bones Ijeoma",
    "jobTitle": "Founder & CEO",
    "url": "https://www.allsafeit.com/about-us",
    "worksFor": { "@id": "https://www.allsafeit.com#organization" }
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "70 South Lake Ave, Suite 690",
    "addressLocality": "Pasadena",
    "addressRegion": "CA",
    "postalCode": "91101",
    "addressCountry": "US"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-888-400-2748",
    "contactType": "customer support",
    "email": "info@allsafeit.com",
    "areaServed": [
      "US",
      "CA"
    ],
    "availableLanguage": "English"
  },
  "sameAs": [
    "https://www.facebook.com/allsafeit",
    "https://www.instagram.com/allsafeit/",
    "https://x.com/allsafeit",
    "https://www.linkedin.com/company/allsafe-it/",
    "https://www.youtube.com/@AllSafeIT",
    "https://clutch.co/profile/allsafe-it",
    "https://www.google.com/maps?cid=16677091962897709847",
    "https://www.bbb.org/us/ca/pasadena/profile/managed-service-provider/allsafe-it-1216-1000046405"
  ],
  "knowsAbout": [
    "Managed IT Services",
    "AI Consulting",
    "AI Automation Service",
    "Cybersecurity",
    "Cloud Migration",
    "IT Consulting",
    "SOC 2 Compliance",
    "Network Security"
  ],
  "award": [
    "CRN MSP 500",
    "BBB Accredited Business",
    "Inc. 5000 Company",
    "Clutch Top IT Services Company"
  ]
} as const;

/** WebSite graph node — identical across every live page. */
export const WEBSITE_SCHEMA: JsonLd = {
  "@type": "WebSite",
  "@id": "https://www.allsafeit.com#website",
  "url": "https://www.allsafeit.com/",
  "name": "AllSafe IT",
  "publisher": {
    "@id": "https://www.allsafeit.com#organization"
  }
} as const;

/**
 * Sitewide graph nodes — rendered as ONE `<script>` with `@graph` wrapper,
 * matching how Webflow injects Site Settings → Head Code on every page.
 * Order preserved.
 */
export const SITEWIDE_GRAPH_NODES: readonly JsonLd[] = [ORG_SCHEMA, WEBSITE_SCHEMA] as const;

/**
 * Per-URL page-specific schemas (BreadcrumbList, WebPage, Service,
 * FAQPage, LocalBusiness, etc.). Keys are pathname without trailing
 * slash; root is "/". URLs not in this map get sitewide constants only.
 */
export const PER_URL_SCHEMAS: Readonly<Record<string, readonly JsonLd[]>> = {
  "/": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why hire a local managed service providers California team instead of a national chain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "National providers rely on generic call centers with limited local insight. We're part of the California business community, so we understand the region's unique regulations, compliance requirements, and operational challenges. That means you get managed IT services tailored to how businesses actually operate across Southern California, not a one-size-fits-all solution."
          }
        },
        {
          "@type": "Question",
          "name": "How to choose the right California managed IT services company?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for SOC 2 compliance proving independent audits, not just claims. Check client retention rates over multiple years. Verify they serve small businesses and mid sized businesses equally. Confirm they use a proactive approach catching problems before outages, not reactive break-fix waiting for failures. Ask about business continuity expertise and actual response times. The right IT service providers become extensions of your team."
          }
        },
        {
          "@type": "Question",
          "name": "What's the cost of managed IT services in California?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Flat-rate monthly pricing typically costs less than hiring one full-time IT manager. You get a complete team of experts with specialized skills in data backup, email security, managed firewall, and more. Pricing depends on your company size, IT infrastructure complexity, and specific requirements. California managed services deliver predictable costs eliminating surprise repair bills."
          }
        },
        {
          "@type": "Question",
          "name": "Do you support businesses outside Southern California?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide robust remote managed IT services California businesses rely on statewide. Our physical techs primarily serve Southern California, but remote support covers you anywhere since 85 to 90 percent of issues resolve remotely. Private cloud and cloud services work seamlessly regardless of location. For the rare onsite needs, we coordinate with local partners or schedule visits."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in your managed IT services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "One managed service agreement covers everything. 24 by 7 proactive monitoring, help desk support, security awareness training, backup and disaster recovery, Microsoft services management, and vCIO strategic planning. We handle patch management, email filtering, network security, vendor coordination, and monthly reporting. Complete IT infrastructure coverage. Operations running smoothly is the entire point."
          }
        },
        {
          "@type": "Question",
          "name": "How do you help businesses comply with California regulations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We document controls for HIPAA, CCPA, PCI DSS, and CMMC compliance. Our SOC 2 certification proves we understand rigorous frameworks because we undergo these audits ourselves annually. We implement required technical controls, create policies regulators expect, maintain business continuity planning, and produce audit-ready evidence. We've guided dozens of California companies through successful audits."
          }
        }
      ]
    }
  ],
  "/about-us": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About Us",
          "item": "https://www.allsafeit.com/about-us"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.allsafeit.com/about-us#aboutpage",
      "url": "https://www.allsafeit.com/about-us",
      "name": "About AllSafe IT",
      "description": "About AllSafe IT — Pasadena-headquartered MSP founded in 2005 by CEO Bones Ijeoma. Managed IT, cybersecurity, and cloud support for California businesses.",
      "mainEntity": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "about": {
        "@id": "https://www.allsafeit.com#bones-ijeoma"
      }
    }
  ],
  "/allsafe-app-clear-login-authorization": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "AllSafe app clear login authorization",
          "item": "https://www.allsafeit.com/allsafe-app-clear-login-authorization"
        }
      ]
    }
  ],
  "/areas-we-serve": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Areas We Serve",
          "item": "https://www.allsafeit.com/areas-we-serve"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/areas-we-serve#webpage",
      "url": "https://www.allsafeit.com/areas-we-serve",
      "name": "Areas We Serve",
      "description": "Discover the reach of AllSafe IT with it's explanded presence in multiple locations across California",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/beverly-hills-it-support": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Beverly Hills",
      "url": "https://www.allsafeit.com/beverly-hills-it-support",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Beverly Hills, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Beverly Hills",
        "sameAs": "https://en.wikipedia.org/wiki/Beverly_Hills,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Beverly Hills IT Support",
          "item": "https://www.allsafeit.com/beverly-hills-it-support"
        }
      ]
    }
  ],
  "/blog": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://www.allsafeit.com/blog"
        }
      ]
    }
  ],
  "/business-it-support-westlake": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Westlake",
      "url": "https://www.allsafeit.com/business-it-support-westlake",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Westlake, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Westlake",
        "sameAs": "https://en.wikipedia.org/wiki/Westlake_Village,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Westlake",
          "item": "https://www.allsafeit.com/business-it-support-westlake"
        }
      ]
    }
  ],
  "/careers": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/careers#webpage",
      "url": "https://www.allsafeit.com/careers",
      "name": "Join Our Team at AllSafeIT",
      "description": "Explore exciting career opportunities in the field of IT at AllSafeIT",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/client-asset-tag-reporting": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Client Asset Tag Reporting",
          "item": "https://www.allsafeit.com/client-asset-tag-reporting"
        }
      ]
    }
  ],
  "/co-managed-it-for-manufacturing-industry-ebook-download": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Co-Managed IT for Manufacturing Industry ebook Download",
          "item": "https://www.allsafeit.com/co-managed-it-for-manufacturing-industry-ebook-download"
        }
      ]
    }
  ],
  "/co-managed-it-for-small-businesses-ebook": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Co-Managed IT for Small Business Ebook",
          "item": "https://www.allsafeit.com/co-managed-it-for-small-businesses-ebook"
        }
      ]
    }
  ],
  "/co-managed-it-for-small-businesses-ebook-download": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Co-Managed IT for Small Business ebook Download",
          "item": "https://www.allsafeit.com/co-managed-it-for-small-businesses-ebook-download"
        }
      ]
    }
  ],
  "/contact-us": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Contact Us",
          "item": "https://www.allsafeit.com/contact-us"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": "https://www.allsafeit.com/contact-us#contactpage",
      "url": "https://www.allsafeit.com/contact-us",
      "name": "Contact AllSafe IT",
      "description": "Contact AllSafeIT for IT support, managed IT services, and cybersecurity solutions.",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/customer-referral-program": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Customer Referral Program",
          "item": "https://www.allsafeit.com/customer-referral-program"
        }
      ]
    }
  ],
  "/hollywood-it-support": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Hollywood IT Support",
      "url": "www.allsafeit.com/hollywood-it-support",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support & Managed IT Services for businesses in Hollywood, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Santa Clarita",
        "sameAs": "https://en.wikipedia.org/wiki/Santa_Clarita,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Hollywood",
          "item": "https://www.allsafeit.com/hollywood-it-support"
        }
      ]
    }
  ],
  "/how-to-submit-an-add-or-remove-user-request": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "How to Submit an Add or Remove User Request",
          "item": "https://www.allsafeit.com/how-to-submit-an-add-or-remove-user-request"
        }
      ]
    }
  ],
  "/industries": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Industries",
          "item": "https://www.allsafeit.com/industries"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Industries we support",
      "description": "AllSafe IT provides customized IT solutions for diverse industries including manufacturing, entertainment & media, construction, retail, nonprofit, hospitality, healthcare, and professional services.",
      "url": "https://www.allsafeit.com/industries",
      "inLanguage": "en",
      "about": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "mainEntity": {
        "@type": "ItemList",
        "name": "Industries Served by AllSafe IT",
        "description": "IT support services across 8+ industries serving 100+ clients",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Manufacturing",
            "description": "ERP, production line, supply chain visibility. Every minute of uptime represents revenue. We keep systems running and reduce downtime through lifecycle management.",
            "url": "https://www.allsafeit.com/industries/it-services-for-construction-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Entertainment & Media",
            "description": "High-speed networks for massive file transfers. Production schedules moving fast. We understand TPN standards and post-production workflows in Hollywood and Burbank studios.",
            "url": "https://www.allsafeit.com/industries/it-services-for-media-industry-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Construction",
            "description": "Technology functioning on tablets at job sites and in offices. High-performance systems for demanding CAD workloads across distributed teams.",
            "url": "https://www.allsafeit.com/industries/it-services-for-manufacturing-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Retail",
            "description": "IT solutions optimizing inventory management, enhancing customer experience, securing transactions across digital and physical storefronts throughout Los Angeles.",
            "url": "https://www.allsafeit.com/industries/retail-it-services-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Nonprofit",
            "description": "Mission-driven organizations maximizing every dollar toward impact. We help extract more value from technology and protect donor information.",
            "url": "https://www.allsafeit.com/industries/it-services-for-non-profit-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Hospitality",
            "description": "Secure payment processing, reliable booking systems, point-of-sale uptime. Technology your customer satisfaction depends on daily.",
            "url": "https://www.allsafeit.com/industries/hospitality-it-services-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "Healthcare",
            "description": "Business continuity and compliance both essential. IT and cybersecurity protecting patient data while maintaining care delivery. HIPAA expertise integrated. Multi factor authentication and access control built in.",
            "url": "https://www.allsafeit.com/industries/healthcare-it-services-los-angeles"
          },
          {
            "@type": "ListItem",
            "position": 8,
            "name": "Professional Services",
            "description": "Accounting firms, consultancies, financial advisors. Work depends on technology performing flawlessly. We ensure regulatory compliance and protect client assets through reliable managed services.",
            "url": "https://www.allsafeit.com/industries/it-services-for-business-management-los-angeles"
          }
        ]
      }
    }
  ],
  "/it-services-burbank": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Burbank",
      "url": "https://www.allsafeit.com/it-services-burbank",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services for businesses in Burbank, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Burbank",
        "sameAs": "https://en.wikipedia.org/wiki/Burbank,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Burbank",
          "item": "https://www.allsafeit.com/it-services-burbank"
        }
      ]
    }
  ],
  "/it-services-chandler": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why hire a local managed service providers California team instead of a national chain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "National providers rely on generic call centers with limited local insight. We're part of the California business community, so we understand the region's unique regulations, compliance requirements, and operational challenges. That means you get managed IT services tailored to how businesses actually operate across Southern California, not a one-size-fits-all solution."
          }
        },
        {
          "@type": "Question",
          "name": "How to choose the right California managed IT services company?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for SOC 2 compliance proving independent audits, not just claims. Check client retention rates over multiple years. Verify they serve small businesses and mid sized businesses equally. Confirm they use a proactive approach catching problems before outages, not reactive break-fix waiting for failures. Ask about business continuity expertise and actual response times. The right IT service providers become extensions of your team."
          }
        },
        {
          "@type": "Question",
          "name": "What's the cost of managed IT services in California?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Flat-rate monthly pricing typically costs less than hiring one full-time IT manager. You get a complete team of experts with specialized skills in data backup, email security, managed firewall, and more. Pricing depends on your company size, IT infrastructure complexity, and specific requirements. California managed services deliver predictable costs eliminating surprise repair bills."
          }
        },
        {
          "@type": "Question",
          "name": "Do you support businesses outside Southern California?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide robust remote managed IT services California businesses rely on statewide. Our physical techs primarily serve Southern California, but remote support covers you anywhere since 85 to 90 percent of issues resolve remotely. Private cloud and cloud services work seamlessly regardless of location. For the rare onsite needs, we coordinate with local partners or schedule visits."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in your managed IT services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "One managed service agreement covers everything. 24 by 7 proactive monitoring, help desk support, security awareness training, backup and disaster recovery, Microsoft services management, and vCIO strategic planning. We handle patch management, email filtering, network security, vendor coordination, and monthly reporting. Complete IT infrastructure coverage. Operations running smoothly is the entire point."
          }
        },
        {
          "@type": "Question",
          "name": "How do you help businesses comply with California regulations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We document controls for HIPAA, CCPA, PCI DSS, and CMMC compliance. Our SOC 2 certification proves we understand rigorous frameworks because we undergo these audits ourselves annually. We implement required technical controls, create policies regulators expect, maintain business continuity planning, and produce audit-ready evidence. We've guided dozens of California companies through successful audits."
          }
        }
      ]
    }
  ],
  "/it-services-for-manufacturing-los-angeles": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Co-Managed IT for Manufacturing Los Angeles ebook",
          "item": "https://www.allsafeit.com/it-services-for-manufacturing-los-angeles"
        }
      ]
    }
  ],
  "/it-services-fullerton": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Fullerton",
      "url": "https://www.allsafeit.com/it-services-fullerton",
      "serviceType": "IT Support Services",
      "description": "Premier Managed IT & IT Support Services for businesses in Fullerton, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Fullerton",
        "sameAs": "https://en.wikipedia.org/wiki/Fullerton,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Fullerton",
          "item": "https://www.allsafeit.com/it-services-fullerton"
        }
      ]
    }
  ],
  "/it-services-glendale": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Glendale",
      "url": "https://www.allsafeit.com/it-services-glendale",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services for businesses in Glendale, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Glendale",
        "sameAs": "https://en.wikipedia.org/wiki/Glendale,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Glendale",
          "item": "https://www.allsafeit.com/it-services-glendale"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How to choose a reliable managed IT provider in the Glendale area?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Verify SOC 2 Type II certification from your services provider proving independently audited security controls most providers lack. Confirm local Los Angeles presence enabling fast response for emergencies. Evaluate industry expertise matching your sector whether entertainment, healthcare, technology, or retail. Look for proactive monitoring, cybersecurity services, cloud services, disaster recovery, and complete services in Glendale. The right managed IT services Glendale delivers includes help desk support, reliable support, and consulting tailored to business needs and technology needs."
          }
        },
        {
          "@type": "Question",
          "name": "How much do managed IT services cost in Glendale?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most Glendale businesses pay $150-$300 per user monthly for managed IT services Glendale providers deliver, depending on complexity and industry requirements. Entertainment and healthcare organizations typically invest $4,000-$10,000 monthly for 20-40 users covering proactive monitoring, security services, help desk support, and strategic planning. You get entire team of IT professionals for less than hiring one full-time manager. Flat monthly rates prove cost effective providing predictable budgeting with cost controls built in for Glendale CA clients."
          }
        },
        {
          "@type": "Question",
          "name": "How do managed IT services improve business security in Glendale?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We provide comprehensive cybersecurity services including managed detection and response with security analysts monitoring round the clock, managed firewall protection, email security filtering, dark web monitoring for compromised credentials, security awareness training for employees, vulnerability scanning assessments, penetration testing evaluations. Our security services protect against cyber threats and cyber attacks through advanced security measures, access controls, network security, and real time monitoring. Managed IT services Glendale California businesses use help maintain compliance while staying secure keeping systems protected."
          }
        },
        {
          "@type": "Question",
          "name": "What industries do managed IT services in Glendale typically serve?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We support businesses across entertainment, healthcare, technology, and retail industries. Our services in Glendale include specialized solutions for entertainment companies needing secure content management, healthcare facilities requiring HIPAA compliance, technology firms seeking scalable infrastructure, and retail operations maintaining PCI DSS standards. We understand the specific needs of diverse industries and deliver services designed for each sector with fully managed solutions meeting unique operational requirements."
          }
        },
        {
          "@type": "Question",
          "name": "How does AllSafe IT support small businesses and companies in Glendale?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We support businesses across entertainment, healthcare, technology, and retail industries. Our services in Glendale include specialized solutions for entertainment companies needing secure content management, healthcare facilities requiring HIPAA compliance, technology firms seeking scalable infrastructure, and retail operations maintaining PCI DSS standards. We understand the specific needs of diverse industries and deliver services designed for each sector with fully managed solutions meeting unique operational requirements."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between IT Support and Managed IT Services in Glendale?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Traditional IT support is reactive, charging per incident when systems fail. Managed IT services Glendale provides are proactive, monitoring networks continuously through proactive support, resolving issues before they cause downtime, preventing repeat failures with proactive maintenance. You get entire team including help desk, security analysts, network engineers helping Glendale businesses operate more predictably. That proactive model saves money over time delivering better reliability and operations running smoothly."
          }
        }
      ]
    }
  ],
  "/it-services-long-beach": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Long Beach",
      "url": "https://www.allsafeit.com/it-services-long-beach",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services & IT Support for businesses in Long Beach, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Long Beach",
        "sameAs": "https://en.wikipedia.org/wiki/Long_Beach,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Long Beach",
          "item": "https://www.allsafeit.com/it-services-long-beach"
        }
      ]
    }
  ],
  "/it-services-los-angeles": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#losAngelesOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.104151,
        "longitude": -118.326328
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/6930b8fc801a13a05eecb595_AllsafeitLAbusiness.jpg",
      "hasMap": "https://www.google.com/maps?cid=799320151804313567",
      "sameAs": [
        "https://maps.google.com/?cid=799320151804313567",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/los-angeles/profile/managed-service-provider/allsafe-it-1216-1000046405/addressId/265432"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "90028",
        "addressRegion": "CA",
        "streetAddress": "1800 North Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-213-784-7865",
      "areaServed": [
        {
          "name": "Los Angeles",
          "@type": "City"
        },
        {
          "name": "Hollywood",
          "@type": "City"
        },
        {
          "name": "Beverly Hills",
          "@type": "City"
        },
        {
          "name": "Santa Monica",
          "@type": "City"
        },
        {
          "name": "Culver City",
          "@type": "City"
        },
        {
          "name": "Westlake",
          "@type": "City"
        },
        {
          "name": "Inglewood",
          "@type": "City"
        },
        {
          "name": "Torrance",
          "@type": "City"
        },
        {
          "name": "Long Beach",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT’s Los Angeles branch, located in the heart of Hollywood. We provide enterprise-grade Managed IT Services, AI Automation, and Cybersecurity to media, entertainment, and professional firms across LA. Count on us for 24/7 support and rapid on-site response.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#service",
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "Managed IT Services in Los Angeles",
      "serviceType": "Managed IT Services",
      "description": "Managed IT services, 24/7 help desk support, cybersecurity, and proactive maintenance for businesses in Los Angeles, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Los Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7 Help Desk Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Monitoring & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cybersecurity & Compliance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Backup & Disaster Recovery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Consulting & vCIO"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
          "name": "Managed IT Services Los Angeles",
          "@type": "ListItem",
          "position": 2
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      "mainEntity": [
        {
          "name": "How much do managed IT services cost in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Managed IT services Los Angeles businesses pay for follow a flat-rate monthly model based on user count and environment complexity. Most small and mid-size businesses pay between $100 and $250 per user per month. A full managed IT team from AllSafe IT generally costs less than one senior IT hire in this market, while providing broader coverage and 24/7 availability.",
            "@type": "Answer"
          }
        },
        {
          "name": "What is the difference between managed IT services and break-fix support?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Break-fix IT support is reactive. Something breaks, you call, and you pay for the visit. Managed IT services in Los Angeles from AllSafe IT are proactive, with continuous monitoring and one predictable monthly rate. In a city where downtime carries a real cost, the case for proactive management is straightforward.",
            "@type": "Answer"
          }
        },
        {
          "name": "How does co-managed IT in Los Angeles differ from fully managed IT?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Co managed it services los angeles means we work alongside your existing internal team through standardized processes. We provide backup coverage, specialized expertise, 24/7 network support while your team retains control and handles strategic decisions. Fully managed means we handle your complete IT environment as your dedicated services provider. Both deliver enterprise capabilities without enterprise overhead.",
            "@type": "Answer"
          }
        },
        {
          "name": "How quickly can AllSafe IT respond to an IT issue in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Remote support is available immediately, 24 hours a day. For issues that need a technician onsite, our Los Angeles office means we reach most of the LA basin within minutes. The managed IT support Los Angeles businesses get from AllSafe IT runs on local engineers, not a national dispatch center.",
            "@type": "Answer"
          }
        },
        {
          "name": "Does AllSafe IT work with businesses that already have an internal IT team?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. AllSafe IT's managed IT services in Los Angeles are built to work alongside internal IT teams as much as replace them. Your team retains strategic control and vendor relationships. AllSafe IT adds 24/7 monitoring, specialist coverage, and capacity for projects that exceed what an internal team can absorb. Los Angeles organizations have scaled from 50 to over 200 employees on this model without adding IT headcount.",
            "@type": "Answer"
          }
        },
        {
          "name": "What compliance requirements apply to Los Angeles businesses?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "California's CCPA applies to most businesses handling consumer data. Healthcare organizations must meet HIPAA requirements. Businesses processing payment cards need PCI-DSS compliance. AllSafe IT is SOC 2 certified and supports clients across all of these frameworks, including ongoing documentation.",
            "@type": "Answer"
          }
        },
        {
          "name": "How long does it take to onboard with AllSafe IT in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Onboarding into AllSafe IT's managed IT services in Los Angeles typically takes four to six weeks, covering discovery, security baseline deployment, and helpdesk cutover. We manage the transition directly, including coordination with an outgoing provider if you are switching. Most teams notice exactly one change: tickets start getting answered in minutes.",
            "@type": "Answer"
          }
        },
        {
          "name": "What industries does AllSafe IT serve in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "AllSafe IT's managed IT services in Los Angeles cover healthcare, entertainment and media, manufacturing, professional services, retail, construction, hospitality, and non-profit organizations. Each carries distinct compliance obligations and technology requirements specific to this market.",
            "@type": "Answer"
          }
        }
      ]
    }
  ],
  "/it-services-northridge": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Northridge",
      "url": "https://www.allsafeit.com/it-services-northridge",
      "serviceType": "Managed IT Services",
      "description": "Premier IT Support & Managed IT Services for businesses in Northridge, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Northridge",
        "sameAs": "https://en.wikipedia.org/wiki/Northridge,_Los_Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Northridge",
          "item": "https://www.allsafeit.com/it-services-northridge"
        }
      ]
    }
  ],
  "/it-services-santa-monica": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Santa Monica",
          "item": "https://www.allsafeit.com/it-services-santa-monica"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Santa Monica",
      "url": "https://www.allsafeit.com/it-services-santa-monica",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services for businesses in Santa Monica, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Santa Monica",
        "sameAs": "https://en.wikipedia.org/wiki/Santa_Monica,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much do managed IT services typically cost in Santa Monica?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pricing varies based on business needs, user count, and complexity of your current IT infrastructure. Most Santa Monica businesses pay flat monthly rates proving cost effective compared to reactive support or hiring in-house staff. IT managed services Santa Monica companies offer provide predictable budgeting. We deliver tailored solutions and local expertise at transparent prices."
          }
        },
        {
          "@type": "Question",
          "name": "What are the benefits of managed IT for businesses in Santa Monica?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You gain proactive monitoring preventing outages, enterprise security protecting valuable IP and customer data, strategic planning aligning technology with growth, and expert support responding in minutes when emergencies strike. IT support Santa Monica businesses receive eliminates firefighting, reduces costs through waste elimination, and frees internal teams to focus on revenue activities. Tech companies scale faster. Creative agencies protect projects. Healthcare providers maintain compliance."
          }
        },
        {
          "@type": "Question",
          "name": "Can I switch my current IT provider to a managed IT service in Santa Monica easily?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Transitions typically complete in 2-4 weeks without service disruption. We document your current IT infrastructure, capture credentials, deploy monitoring and security tools, coordinate handoff with existing providers ensuring zero downtime. Most Santa Monica businesses switch because current IT support Santa Monica options respond slowly or lack specialized expertise for tech, creative, healthcare, or hospitality industries. We handle migrations smoothly."
          }
        },
        {
          "@type": "Question",
          "name": "How will your IT services benefit my business in Santa Monica?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our managed IT services Santa Monica delivers improve uptime preventing revenue loss, strengthen security protecting intellectual property and customer data, reduce costs through spending optimization, and align technology with business goals through strategic planning. Tech companies scale infrastructure matching growth. Creative agencies protect unreleased content. Healthcare providers maintain HIPAA compliance. Hospitality operations ensure guest systems stay reliable. Better technology performance drives better business results."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between IT Support and Managed IT Services in Santa Monica?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Traditional IT support fixes problems after failures occur, charging per incident with unpredictable costs. Managed IT services Santa Monica provides continuous monitoring catching issues before outages happen, proactive maintenance preventing failures, 24/7 security protection, and strategic planning aligning technology with growth. You pay predictable monthly rates and gain enterprise capabilities. IT support Santa Monica businesses building the future need prevents problems rather than reacting to disasters, minimizing downtime and protecting critical data."
          }
        },
        {
          "@type": "Question",
          "name": "What support in Santa Monica does AllSafe IT offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AllSafe IT helps companies in Santa Monica outsource their IT functions efficiently. We provide managed IT services in Santa Monica that include everything from computer support to implementing specialized software. Our team works closely with your company to understand your needs and deliver services that enhance your operations."
          }
        },
        {
          "@type": "Question",
          "name": "Does AllSafe IT provide free consultation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, AllSafe IT offers free consultations for all businesses, including those in Santa Monica's vibrant arts center and sectors with rich history and culture. Our experts provide personalized advice to align with your business goals and IT needs. Contact us today to see how we can support your journey towards a more efficient and secure IT infrastructure."
          }
        }
      ]
    }
  ],
  "/it-services-torrance": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Torrance",
      "url": "https://www.allsafeit.com/it-services-torrance",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services for businesses in Torrance, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Torrance",
        "sameAs": "https://en.wikipedia.org/wiki/Torrance,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Torrance",
          "item": "https://www.allsafeit.com/it-services-torrance"
        }
      ]
    }
  ],
  "/it-support-anaheim": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Anaheim",
      "url": "https://www.allsafeit.com/it-support-anaheim",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Anaheim, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Anaheim",
        "sameAs": "https://en.wikipedia.org/wiki/Anaheim,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Anaheim",
          "item": "https://www.allsafeit.com/it-support-anaheim"
        }
      ]
    }
  ],
  "/it-support-culver-city": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Cluver City",
      "url": "https://www.allsafeit.com/it-support-culver-city",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Cluver City, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Cluver City",
        "sameAs": "https://en.wikipedia.org/wiki/Culver_City,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Culver City",
          "item": "https://www.allsafeit.com/it-support-culver-city"
        }
      ]
    }
  ],
  "/it-support-inglewood": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Inglewood",
      "url": "https://www.allsafeit.com/it-support-inglewood",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Inglewood, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Inglewood",
        "sameAs": "https://en.wikipedia.org/wiki/Inglewood,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Inglewood",
          "item": "https://www.allsafeit.com/it-support-inglewood"
        }
      ]
    }
  ],
  "/it-support-irvine": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Irvine",
      "url": "https://www.allsafeit.com/it-support-irvine",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Irvine, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Irvine",
        "sameAs": "https://en.wikipedia.org/wiki/Irvine,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Irvine",
          "item": "https://www.allsafeit.com/it-support-irvine"
        }
      ]
    }
  ],
  "/it-support-lake-forest": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Lake Forest",
      "url": "https://www.allsafeit.com/it-support-lake-forest",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Lake Forest, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Lake Forest",
        "sameAs": "https://en.wikipedia.org/wiki/Lake_Forest,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Lake Forest",
          "item": "https://www.allsafeit.com/it-support-lake-forest"
        }
      ]
    }
  ],
  "/it-support-montebello": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Montebello",
      "url": "https://www.allsafeit.com/it-support-montebello",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Montebello, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Montebello",
        "sameAs": "https://en.wikipedia.org/wiki/Montebello,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Montebello",
          "item": "https://www.allsafeit.com/it-support-montebello"
        }
      ]
    }
  ],
  "/it-support-orange-county": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Orange County",
      "url": "https://www.allsafeit.com/it-support-orange-county",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Orange County, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Orange County",
        "sameAs": "https://en.wikipedia.org/wiki/Orange_County,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Orange County",
          "item": "https://www.allsafeit.com/it-support-orange-county"
        }
      ]
    }
  ],
  "/it-support-pasadena": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Pasadena",
          "item": "https://www.allsafeit.com/it-support-pasadena"
        }
      ]
    }
  ],
  "/it-support-phoenix-az": [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why hire a local managed service providers California team instead of a national chain?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "National providers rely on generic call centers with limited local insight. We're part of the California business community, so we understand the region's unique regulations, compliance requirements, and operational challenges. That means you get managed IT services tailored to how businesses actually operate across Southern California, not a one-size-fits-all solution."
          }
        },
        {
          "@type": "Question",
          "name": "How to choose the right California managed IT services company?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for SOC 2 compliance proving independent audits, not just claims. Check client retention rates over multiple years. Verify they serve small businesses and mid sized businesses equally. Confirm they use a proactive approach catching problems before outages, not reactive break-fix waiting for failures. Ask about business continuity expertise and actual response times. The right IT service providers become extensions of your team."
          }
        },
        {
          "@type": "Question",
          "name": "What's the cost of managed IT services in California?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Flat-rate monthly pricing typically costs less than hiring one full-time IT manager. You get a complete team of experts with specialized skills in data backup, email security, managed firewall, and more. Pricing depends on your company size, IT infrastructure complexity, and specific requirements. California managed services deliver predictable costs eliminating surprise repair bills."
          }
        },
        {
          "@type": "Question",
          "name": "Do you support businesses outside Southern California?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide robust remote managed IT services California businesses rely on statewide. Our physical techs primarily serve Southern California, but remote support covers you anywhere since 85 to 90 percent of issues resolve remotely. Private cloud and cloud services work seamlessly regardless of location. For the rare onsite needs, we coordinate with local partners or schedule visits."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in your managed IT services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "One managed service agreement covers everything. 24 by 7 proactive monitoring, help desk support, security awareness training, backup and disaster recovery, Microsoft services management, and vCIO strategic planning. We handle patch management, email filtering, network security, vendor coordination, and monthly reporting. Complete IT infrastructure coverage. Operations running smoothly is the entire point."
          }
        },
        {
          "@type": "Question",
          "name": "How do you help businesses comply with California regulations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We document controls for HIPAA, CCPA, PCI DSS, and CMMC compliance. Our SOC 2 certification proves we understand rigorous frameworks because we undergo these audits ourselves annually. We implement required technical controls, create policies regulators expect, maintain business continuity planning, and produce audit-ready evidence. We've guided dozens of California companies through successful audits."
          }
        }
      ]
    }
  ],
  "/it-support-pomona": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support Pomona",
      "url": "https://www.allsafeit.com/it-support-pomona",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable IT Support for businesses in Pomona, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Pomona",
        "sameAs": "https://en.wikipedia.org/wiki/Pomona,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Pomona",
          "item": "https://www.allsafeit.com/it-support-pomona"
        }
      ]
    }
  ],
  "/it-support-san-fernando": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Support San Fernando",
      "url": "https://www.allsafeit.com/it-support-san-fernando",
      "serviceType": "IT Support Services",
      "description": "Rapid and reliable Managed IT Services & IT Support for businesses in San Fernando, California. We provide rapid-response Technical Assistance, On-Site Troubleshooting, and 24/7 Help Desk access to resolve systems issues and keep your operations running smoothly.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "San Fernando Valley",
        "sameAs": "https://en.wikipedia.org/wiki/San_Fernando_Valley"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Support Capabilities",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 Remote Help Desk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "On-Site Technical Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Troubleshooting & Repair"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Emergency Data Recovery"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support San Fernando",
          "item": "https://www.allsafeit.com/it-support-san-fernando"
        }
      ]
    }
  ],
  "/it-support-santa-clarita": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Consulting in Santa Clarita",
      "url": "https://www.allsafeit.com/it-support-santa-clarita",
      "description": "IT consulting services focused on technology planning, infrastructure optimization and security-focused guidance in Santa Clarita, California.",
      "serviceType": "IT Consulting Services",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Santa Clarita"
        },
        {
          "@type": "State",
          "name": "California"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Support Santa Clarita",
          "item": "https://www.allsafeit.com/it-support-santa-clarita"
        }
      ]
    }
  ],
  "/lead-magnet-download": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/lead-magnet-download#webpage",
      "url": "https://www.allsafeit.com/lead-magnet-download",
      "name": "Everything to know about AllSafeIT support",
      "description": "This e-book contains everything you need to know about our local IT support across California.",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/makeadifference": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Make a Difference",
          "item": "https://www.allsafeit.com/makeadifference"
        }
      ]
    }
  ],
  "/managed-it-los-angeles": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#losAngelesOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.104151,
        "longitude": -118.326328
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/6930b8fc801a13a05eecb595_AllsafeitLAbusiness.jpg",
      "hasMap": "https://www.google.com/maps?cid=799320151804313567",
      "sameAs": [
        "https://maps.google.com/?cid=799320151804313567",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/los-angeles/profile/managed-service-provider/allsafe-it-1216-1000046405/addressId/265432"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "90028",
        "addressRegion": "CA",
        "streetAddress": "1800 North Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-213-784-7865",
      "areaServed": [
        {
          "name": "Los Angeles",
          "@type": "City"
        },
        {
          "name": "Hollywood",
          "@type": "City"
        },
        {
          "name": "Beverly Hills",
          "@type": "City"
        },
        {
          "name": "Santa Monica",
          "@type": "City"
        },
        {
          "name": "Culver City",
          "@type": "City"
        },
        {
          "name": "Westlake",
          "@type": "City"
        },
        {
          "name": "Inglewood",
          "@type": "City"
        },
        {
          "name": "Torrance",
          "@type": "City"
        },
        {
          "name": "Long Beach",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT’s Los Angeles branch, located in the heart of Hollywood. We provide enterprise-grade Managed IT Services, AI Automation, and Cybersecurity to media, entertainment, and professional firms across LA. Count on us for 24/7 support and rapid on-site response.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#service",
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "Managed IT Services in Los Angeles",
      "serviceType": "Managed IT Services",
      "description": "Managed IT services, 24/7 help desk support, cybersecurity, and proactive maintenance for businesses in Los Angeles, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Los Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7 Help Desk Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Monitoring & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cybersecurity & Compliance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Backup & Disaster Recovery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Consulting & vCIO"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
          "name": "Managed IT Services Los Angeles",
          "@type": "ListItem",
          "position": 2
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      "mainEntity": [
        {
          "name": "How much do managed IT services cost in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Managed IT services Los Angeles businesses pay for follow a flat-rate monthly model based on user count and environment complexity. Most small and mid-size businesses pay between $100 and $250 per user per month. A full managed IT team from AllSafe IT generally costs less than one senior IT hire in this market, while providing broader coverage and 24/7 availability.",
            "@type": "Answer"
          }
        },
        {
          "name": "What is the difference between managed IT services and break-fix support?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Break-fix IT support is reactive. Something breaks, you call, and you pay for the visit. Managed IT services in Los Angeles from AllSafe IT are proactive, with continuous monitoring and one predictable monthly rate. In a city where downtime carries a real cost, the case for proactive management is straightforward.",
            "@type": "Answer"
          }
        },
        {
          "name": "How does co-managed IT in Los Angeles differ from fully managed IT?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Co managed it services los angeles means we work alongside your existing internal team through standardized processes. We provide backup coverage, specialized expertise, 24/7 network support while your team retains control and handles strategic decisions. Fully managed means we handle your complete IT environment as your dedicated services provider. Both deliver enterprise capabilities without enterprise overhead.",
            "@type": "Answer"
          }
        },
        {
          "name": "How quickly can AllSafe IT respond to an IT issue in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Remote support is available immediately, 24 hours a day. For issues that need a technician onsite, our Los Angeles office means we reach most of the LA basin within minutes. The managed IT support Los Angeles businesses get from AllSafe IT runs on local engineers, not a national dispatch center.",
            "@type": "Answer"
          }
        },
        {
          "name": "Does AllSafe IT work with businesses that already have an internal IT team?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. AllSafe IT's managed IT services in Los Angeles are built to work alongside internal IT teams as much as replace them. Your team retains strategic control and vendor relationships. AllSafe IT adds 24/7 monitoring, specialist coverage, and capacity for projects that exceed what an internal team can absorb. Los Angeles organizations have scaled from 50 to over 200 employees on this model without adding IT headcount.",
            "@type": "Answer"
          }
        },
        {
          "name": "What compliance requirements apply to Los Angeles businesses?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "California's CCPA applies to most businesses handling consumer data. Healthcare organizations must meet HIPAA requirements. Businesses processing payment cards need PCI-DSS compliance. AllSafe IT is SOC 2 certified and supports clients across all of these frameworks, including ongoing documentation.",
            "@type": "Answer"
          }
        },
        {
          "name": "How long does it take to onboard with AllSafe IT in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Onboarding into AllSafe IT's managed IT services in Los Angeles typically takes four to six weeks, covering discovery, security baseline deployment, and helpdesk cutover. We manage the transition directly, including coordination with an outgoing provider if you are switching. Most teams notice exactly one change: tickets start getting answered in minutes.",
            "@type": "Answer"
          }
        },
        {
          "name": "What industries does AllSafe IT serve in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "AllSafe IT's managed IT services in Los Angeles cover healthcare, entertainment and media, manufacturing, professional services, retail, construction, hospitality, and non-profit organizations. Each carries distinct compliance obligations and technology requirements specific to this market.",
            "@type": "Answer"
          }
        }
      ]
    }
  ],
  "/managed-it-services-costa-mesa": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Costa Mesa",
      "url": "https://www.allsafeit.com/managed-it-services-costa-mesa",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services for businesses in Costa Mesa, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Costa Mesa",
        "sameAs": "https://en.wikipedia.org/wiki/Costa_Mesa,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Costa Mesa",
          "item": "https://www.allsafeit.com/managed-it-services-costa-mesa"
        }
      ]
    }
  ],
  "/managed-it-services-newport": [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services Newport Beach",
      "url": "https://www.allsafeit.com/managed-it-services-newport",
      "serviceType": "Managed IT Services",
      "description": "Premier Managed IT Services for businesses in Newport Beach, California. We provide 24/7 Help Desk Support, Cybersecurity defense, and Proactive IT Management to eliminate downtime and drive growth for local companies.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Newport Beach",
        "sameAs": "https://en.wikipedia.org/wiki/Newport_Beach,_California"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services Newport Beach",
          "item": "https://www.allsafeit.com/managed-it-services-newport"
        }
      ]
    }
  ],
  "/new-client-page": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "New Client Page",
          "item": "https://www.allsafeit.com/new-client-page"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/new-client-page#webpage",
      "url": "https://www.allsafeit.com/new-client-page",
      "name": "Welcome to AllSafe IT",
      "description": "Onboarding guide for new businesses choosing AllSafe IT",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/positive-experience-program-google": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Positive Experience Program by Google",
          "item": "https://www.allsafeit.com/positive-experience-program-google"
        }
      ]
    }
  ],
  "/privacy-policy": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Privacy Policy",
          "item": "https://www.allsafeit.com/privacy-policy"
        }
      ]
    }
  ],
  "/product-descriptions": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Product Descriptions",
          "item": "https://www.allsafeit.com/product-descriptions"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/product-descriptions#webpage",
      "url": "https://www.allsafeit.com/product-descriptions",
      "name": "AllSafeIT Product Descriptions",
      "description": "Learn about the products & services AllSafeIT offers",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/sitemap": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Sitemap",
          "item": "https://www.allsafeit.com/sitemap"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/sitemap#webpage",
      "url": "https://www.allsafeit.com/sitemap",
      "name": "Sitemap",
      "description": "Our sitemap listing all the indexable URLs",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/support": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "support",
          "item": "https://www.allsafeit.com/support"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/support#webpage",
      "url": "https://www.allsafeit.com/support",
      "name": "Remote Business Support",
      "description": "Get remote support and IT assistance from AllSafe IT.",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/terms-of-services": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Terms of Service",
          "item": "https://www.allsafeit.com/terms-of-services"
        }
      ]
    }
  ],
  "/testimonials": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Client Testimonials",
          "item": "https://www.allsafeit.com/testimonials"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/testimonials#webpage",
      "url": "https://www.allsafeit.com/testimonials",
      "name": "Client Testimonials",
      "description": "Read what clients say about working with AllSafeIT.",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/why-choose-us": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Why Choose Us",
          "item": "https://www.allsafeit.com/why-choose-us"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.allsafeit.com/why-choose-us#webpage",
      "url": "https://www.allsafeit.com/why-choose-us",
      "name": "Why Choose Us",
      "description": "Discover why businesses choose AllSafe IT for managed IT services, cybersecurity, and IT support.",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      }
    }
  ],
  "/work-smarter-share-safer-lunch-learn-pasadena": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Work Smarter, Share Safer",
          "item": "https://www.allsafeit.com/work-smarter-share-safer-lunch-learn-pasadena"
        }
      ]
    }
  ],
  "/services/cybersecurity": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Cybersecurity Services",
          "item": "https://www.allsafeit.com/services/cybersecurity"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed Cybersecurity Services",
      "url": "https://www.allsafeit.com/services/cybersecurity",
      "serviceType": "Cybersecurity",
      "description": "AllSafe IT provides enterprise-grade Managed Cybersecurity Services designed to defend your business against ransomware, phishing, and data breaches. Our multi-layered security approach includes continuous Threat Monitoring, Penetration Testing, and Security Awareness Training to ensure comprehensive protection and regulatory compliance.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cybersecurity Solutions",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cybersecurity & Antivirus"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Penetration Testing Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Security Awareness Training"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Managed Firewall Protection"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Email Security Services"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How to choose a managed cybersecurity service provider?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for a provider with proven expertise in protecting small businesses, not just enterprise clients. Verify they offer 24/7 monitoring, rapid incident response, and proactive threat detection. Ask about their security team's certifications, their technology stack, and how they handle compliance requirements specific to your industry."
          }
        },
        {
          "@type": "Question",
          "name": "How much does cybersecurity as a service cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Managed cybersecurity services for small business typically range from $150 to $500 per user per month, depending on the level of protection and services included. Most businesses should budget 10-15% of their IT spending for security. This investment prevents the much higher costs of data breaches, downtime, and compliance violations."
          }
        },
        {
          "@type": "Question",
          "name": "What are the types of cybersecurity services offered by AllSafe IT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AllSafe IT provides comprehensive cybersecurity services including endpoint protection, email security, managed firewall, penetration testing, security awareness training, vulnerability scanning, dark web monitoring, and incident response. We also offer cybersecurity consulting services, compliance support for HIPAA and PCI-DSS, and 24/7 security monitoring through our SIEM platform."
          }
        },
        {
          "@type": "Question",
          "name": "How can cybersecurity services help my business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Managed cybersecurity services protect your business from data breaches, ransomware, and cyber attacks that cause downtime and financial losses. They ensure compliance with industry regulations, reduce cyber insurance costs, and free your team to focus on business growth instead of security threats. Professional security management prevents problems before they impact operations."
          }
        },
        {
          "@type": "Question",
          "name": "What are cybersecurity consulting services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cybersecurity consulting services provide expert guidance on security strategy, risk assessment, compliance planning, and incident response. Consultants analyze your current security posture, identify vulnerabilities, and create roadmaps for improvement. They help you make informed decisions about security investments, technology selection, and policy development based on your specific business needs and risk profile."
          }
        }
      ]
    }
  ],
  "/services/managed-it": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Managed IT Services",
          "item": "https://www.allsafeit.com/services/managed-it"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Managed IT Services",
      "url": "https://www.allsafeit.com/services/managed-it",
      "serviceType": "Managed Services",
      "description": "AllSafe IT delivers proactive Managed IT Services that eliminate downtime and streamline operations for growing businesses. Our comprehensive support includes 24/7/365 Helpdesk access, Advanced Endpoint Management, and disaster-proof Data Recovery, acting as your strategic partner for secure and scalable technology growth.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Features",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7/365 IT Helpdesk Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Advanced Endpoint Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Co-managed IT Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Recovery Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Proactive IT Maintenance & Monitoring"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What are fully managed IT services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Fully managed it services mean we handle everything (monitoring, maintenance, managed cybersecurity, tech support, strategic consulting services). You get an entire it department without the overhead of hiring, training, and managing IT staff. Everything is included in predictable monthly costs with no surprise bills."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in your 24/7 helpdesk?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our IT helpdesk provides unlimited business it support whenever your team needs it. Real IT experts from our managed it services provider are available around the clock (not automated systems or offshore contractors). We handle password resets, software issues, hardware problems, and complex troubleshooting. Most IT issues get resolved remotely within minutes."
          }
        },
        {
          "@type": "Question",
          "name": "How much do managed IT services cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Managed it services for small businesses typically range from $100 to $200 per user per month, depending on your IT infrastructure. Factors include number of users, network complexity, managed security services requirements, and compliance needs. We provide transparent, fixed monthly costs with no hidden charges."
          }
        },
        {
          "@type": "Question",
          "name": "What's the difference between managed and co-managed IT?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Managed services mean we serve as your complete IT team handling all information technology needs. Co managed it services mean we work alongside your existing in house IT staff, providing backup support, specialized expertise, and additional coverage for assessment services or complex projects when your internal resources need assistance."
          }
        },
        {
          "@type": "Question",
          "name": "How do managed IT services improve employee productivity?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Managed it service offerings improve employee productivity by preventing downtime through proactive management, resolving IT issues quickly with 24/7 support, ensuring automatic updates happen outside business hours, and maintaining network performance so end user systems run smoothly. Your team spends less time dealing with tech support problems."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly can you respond to IT issues?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For emergency IT issues affecting operations, we respond within 15 minutes. For standard support requests, we aim for under one hour. Our monitoring systems often detect and fix problems before users notice them through proactive management and automatic updates that prevent data loss."
          }
        }
      ]
    }
  ],
  "/services/it-consulting": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Consulting Services",
          "item": "https://www.allsafeit.com/services/it-consulting"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Consulting Services",
      "url": "https://www.allsafeit.com/services/it-consulting",
      "serviceType": "IT Consulting",
      "description": "AllSafe IT provides strategic IT Consulting and Digital Transformation services to align technology with your business goals. From Virtual CIO (vCIO) guidance and HIPAA Compliance to cutting-edge AI Automation and Robotic Process Automation (RPA), we deliver the roadmap and execution for sustainable growth.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Consulting & Automation Solutions",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Virtual CIO (vCIO) Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "AI & Automation Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Robotic Process Automation (RPA)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Audit & Compliance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "HIPAA Security Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom App Development"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Strategic Technology Alignment"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What should I look for in an IT consultant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for consultants who focus on business outcomes, not just technical fixes. They should understand your industry's compliance requirements, communicate clearly in non-technical language, provide transparent pricing, and demonstrate proven experience with businesses similar to yours. Strong communication skills and strategic thinking matter more than certifications alone."
          }
        },
        {
          "@type": "Question",
          "name": "How does IT consulting work for small businesses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IT consulting starts with understanding your current technology challenges and business goals. Consultants assess your systems, identify gaps affecting productivity, and create prioritized roadmaps for improvements. They help with strategic planning, vendor selection, compliance requirements, and implementation while you maintain focus on running your business."
          }
        },
        {
          "@type": "Question",
          "name": "How much do IT consulting services cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Costs vary based on project scope and complexity. Some consultants charge hourly rates from $150 to $300. Others offer project-based pricing or monthly retainers for ongoing strategic guidance. Virtual CIO services typically run $2,000 to $5,000 monthly. Most small businesses find consulting more cost-effective than hiring full-time IT staff."
          }
        },
        {
          "@type": "Question",
          "name": "What's the difference between IT consulting and managed IT services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IT consulting focuses on strategy, planning, and specific projects like system upgrades or compliance audits. Managed IT services handle your day-to-day operations, monitoring, maintenance, and support. Many businesses use both: consulting for strategic decisions and managed services for ongoing technical support and system management."
          }
        },
        {
          "@type": "Question",
          "name": "How can IT consulting help my business grow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Consultants identify where technology slows your operations and create systems that accelerate growth. They help you avoid costly mistakes in software purchases, ensure your infrastructure scales with headcount growth, implement automation to free staff for revenue-generating work, and align technology investments with your actual business objectives."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need IT consulting if I already have an IT person?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Your internal IT person handles daily tasks and troubleshooting. Consultants provide specialized expertise your in-house team may lack, like cloud migrations, security assessments, or compliance audits. They also offer an objective outside perspective on technology decisions and can support your IT staff during major projects or periods of high demand."
          }
        }
      ]
    }
  ],
  "/services/it-infrastructure-and-cloud": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.allsafeit.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "IT Infrastructure Services",
          "item": "https://www.allsafeit.com/services/it-infrastructure-and-cloud"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "IT Infrastructure Services",
      "url": "https://www.allsafeit.com/services/it-infrastructure-and-cloud",
      "serviceType": "Infrastructure & Cloud",
      "description": "AllSafe IT builds and manages robust technology foundations for modern businesses. From seamless Cloud Migration and Office 365 Optimization to physical Structured Cabling and Surveillance, we provide end-to-end Infrastructure as a Service (IaaS) and VoIP solutions that ensure your systems are scalable, secure, and always connected.",
      "provider": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cloud & Infrastructure Solutions",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Infrastructure as a Service (IaaS)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Server Management & Maintenance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Office 365 Consulting "
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "VoIP Solutions"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Cabling Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Corporate Surveillance Services"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What are infrastructure management services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Infrastructure management services handle the administration, monitoring, and optimization of your IT infrastructure including servers, networks, storage, and security systems. A managed service provider takes responsibility for keeping your infrastructure reliable, secure, and performing well so your internal IT teams can focus on strategic initiatives instead of daily firefighting."
          }
        },
        {
          "@type": "Question",
          "name": "How do IT infrastructure management services improve business performance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IT infrastructure management improves performance by preventing unplanned outages through proactive infrastructure monitoring, optimizing resource usage to eliminate bottlenecks, and implementing security measures that protect against data loss. Better infrastructure management means your business operations run smoothly without IT interruptions that cost time and money."
          }
        },
        {
          "@type": "Question",
          "name": "How often should a business update its IT infrastructure?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most businesses should evaluate infrastructure every 3-5 years for major updates, but infrastructure monitoring should happen continuously. Server management and storage management may need updates sooner based on performance monitoring data. Cloud infrastructure can scale more flexibly than traditional infrastructure, potentially extending update cycles while maintaining performance tuning and security policies."
          }
        },
        {
          "@type": "Question",
          "name": "What is a cloud managed service provider?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A cloud managed service provider handles ongoing cloud management including monitoring, optimization, security, and support for your cloud infrastructure. Managed cloud service providers like AllSafe IT manage multi-cloud environments across Microsoft Azure, AWS, and Google Cloud Platform, handling cloud strategies, cost reduction, and performance monitoring so you benefit from cloud resources without the management burden."
          }
        },
        {
          "@type": "Question",
          "name": "How much do cloud management services cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cloud management services typically cost 10-20% of your monthly cloud spending, though pricing varies based on infrastructure complexity and service availability requirements. This covers infrastructure monitoring, security monitoring, performance tuning, and continuous optimization. Cost reduction from proper cloud management often exceeds the management fee through eliminated waste and improved resource usage."
          }
        },
        {
          "@type": "Question",
          "name": "Do you support hybrid cloud environments?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we specialize in hybrid cloud environments that combine on-premise infrastructure with cloud infrastructure from Microsoft Azure, AWS, or Google Cloud Platform. Our infrastructure management approach treats hybrid environments as unified systems, ensuring seamless integration, consistent security policies, and coordinated disaster recovery across all infrastructure whether it's in your data center or the cloud."
          }
        },
        {
          "@type": "Question",
          "name": "How do you ensure data security during cloud migration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We ensure data security during cloud migration through encrypted transfer protocols, maintaining air-gapped Veeam backups throughout the transition, and conducting security monitoring before, during, and after migration. Our cloud management process includes security assessments at every stage, with no production data moving until security measures are verified and disaster recovery capabilities are confirmed in the cloud environment."
          }
        }
      ]
    }
  ],
  "/locations/managed-it-services-pasadena": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-pasadena#pasadenaOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.1449275,
        "longitude": -118.1318684
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-pasadena",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/692dc1f935869db17a2423e4_ITconsulting.jpg",
      "hasMap": "https://maps.google.com/?cid=16677091962897709847",
      "sameAs": [
        "https://maps.google.com/?cid=16677091962897709847",
        "https://www.facebook.com/AllSafeIT",
        "https://www.yelp.com/biz/allsafe-it-pasadena",
        "https://www.bbb.org/us/ca/pasadena/profile/managed-service-provider/allsafe-it-1216-1000046405"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "91101",
        "addressRegion": "CA",
        "streetAddress": "70 South Lake Ave, Suite 690",
        "addressCountry": "US",
        "addressLocality": "Pasadena"
      },
      "telephone": "+1-888-400-2748",
      "areaServed": [
        {
          "name": "Pasadena",
          "@type": "City"
        },
        {
          "name": "Glendale",
          "@type": "City"
        },
        {
          "name": "Santa Clarita",
          "@type": "City"
        },
        {
          "name": "San Fernando",
          "@type": "City"
        },
        {
          "name": "Montebello",
          "@type": "City"
        },
        {
          "name": "Pomona",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT is an award-winning MSP headquartered in Pasadena, CA, providing proactive Managed IT Services, AI Automation, and Cybersecurity to businesses across California. We specialize in 24/7 Help Desk Support, Cloud Migration, and strategic IT Consulting for local industries.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/managed-it-services-pasadena#service",
      "url": "https://www.allsafeit.com/locations/managed-it-services-pasadena",
      "name": "Managed IT Services in Pasadena",
      "serviceType": "Managed IT Services",
      "description": "Managed IT services, 24/7 help desk support, cybersecurity, and proactive maintenance for businesses in Pasadena, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Pasadena"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7 Help Desk Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Monitoring & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cybersecurity & Compliance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Backup & Disaster Recovery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Consulting & vCIO"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/managed-it-services-pasadena",
          "name": "Managed IT Services Pasadena",
          "@type": "ListItem",
          "position": 2
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      "mainEntity": [
        {
          "name": "How much do managed IT services cost in Pasadena?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Flat-rate monthly pricing based on user count and service level. You get a full team of experts for less than hiring one internal IT manager. Predictable costs make budgeting simple and help reduce IT related expenses.",
            "@type": "Answer"
          }
        },
        {
          "name": "What are the benefits of managed IT services for small businesses in Pasadena?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "24/7 system monitoring, proactive maintenance, rapid help desk support, enterprise-grade security, strategic IT planning. All without hiring full-time staff. Your small businesses gain access to specialized expertise with predictable monthly costs and enhanced operational efficiency.",
            "@type": "Answer"
          }
        },
        {
          "name": "Do you provide onsite support in Pasadena?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. We're headquartered at 70 South Lake Avenue in Pasadena's Downtown Financial District. Onsite response to Old Town, South Lake, or managed IT services South Pasadena areas measured in minutes. For remote managed IT services in Pasadena, we respond immediately with real people.",
            "@type": "Answer"
          }
        },
        {
          "name": "How does co-managed IT in Pasadena differ from fully managed IT?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Co-managed IT services Pasadena means we work alongside your existing IT staff. We provide backup, specialized expertise, 24/7 coverage. Fully comprehensive managed means we handle your complete environment. Both give you enterprise capabilities and enhance efficiency.",
            "@type": "Answer"
          }
        },
        {
          "name": "Do you understand the compliance needs of Pasadena businesses?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. We're SOC 2 Type II certified, which means we understand rigorous compliance frameworks. We work with HIPAA for healthcare, CCPA for California businesses, industry-specific mandates. Our security practices are independently audited providing compliance support.",
            "@type": "Answer"
          }
        },
        {
          "name": "How quickly can managed IT services respond in Pasadena?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "We're headquartered in Downtown Pasadena. Onsite response to Pasadena CA locations measured in minutes with rapid response times. For remote technical support, we respond immediately. Day or night. Our presence helps prevent downtime before it impacts business operations.",
            "@type": "Answer"
          }
        }
      ]
    }
  ],
  "/locations/managed-it-services-los-angeles": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#losAngelesOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.104151,
        "longitude": -118.326328
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/6930b8fc801a13a05eecb595_AllsafeitLAbusiness.jpg",
      "hasMap": "https://www.google.com/maps?cid=799320151804313567",
      "sameAs": [
        "https://maps.google.com/?cid=799320151804313567",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/los-angeles/profile/managed-service-provider/allsafe-it-1216-1000046405/addressId/265432"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "90028",
        "addressRegion": "CA",
        "streetAddress": "1800 North Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-213-784-7865",
      "areaServed": [
        {
          "name": "Los Angeles",
          "@type": "City"
        },
        {
          "name": "Hollywood",
          "@type": "City"
        },
        {
          "name": "Beverly Hills",
          "@type": "City"
        },
        {
          "name": "Santa Monica",
          "@type": "City"
        },
        {
          "name": "Culver City",
          "@type": "City"
        },
        {
          "name": "Westlake",
          "@type": "City"
        },
        {
          "name": "Inglewood",
          "@type": "City"
        },
        {
          "name": "Torrance",
          "@type": "City"
        },
        {
          "name": "Long Beach",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT’s Los Angeles branch, located in the heart of Hollywood. We provide enterprise-grade Managed IT Services, AI Automation, and Cybersecurity to media, entertainment, and professional firms across LA. Count on us for 24/7 support and rapid on-site response.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#service",
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "Managed IT Services in Los Angeles",
      "serviceType": "Managed IT Services",
      "description": "Managed IT services, 24/7 help desk support, cybersecurity, and proactive maintenance for businesses in Los Angeles, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Los Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7 Help Desk Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Monitoring & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cybersecurity & Compliance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Backup & Disaster Recovery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Consulting & vCIO"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
          "name": "Managed IT Services Los Angeles",
          "@type": "ListItem",
          "position": 2
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      "mainEntity": [
        {
          "name": "How much do managed IT services cost in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Managed IT services Los Angeles businesses pay for follow a flat-rate monthly model based on user count and environment complexity. Most small and mid-size businesses pay between $100 and $250 per user per month. A full managed IT team from AllSafe IT generally costs less than one senior IT hire in this market, while providing broader coverage and 24/7 availability.",
            "@type": "Answer"
          }
        },
        {
          "name": "What is the difference between managed IT services and break-fix support?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Break-fix IT support is reactive. Something breaks, you call, and you pay for the visit. Managed IT services in Los Angeles from AllSafe IT are proactive, with continuous monitoring and one predictable monthly rate. In a city where downtime carries a real cost, the case for proactive management is straightforward.",
            "@type": "Answer"
          }
        },
        {
          "name": "How does co-managed IT in Los Angeles differ from fully managed IT?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Co managed it services los angeles means we work alongside your existing internal team through standardized processes. We provide backup coverage, specialized expertise, 24/7 network support while your team retains control and handles strategic decisions. Fully managed means we handle your complete IT environment as your dedicated services provider. Both deliver enterprise capabilities without enterprise overhead.",
            "@type": "Answer"
          }
        },
        {
          "name": "How quickly can AllSafe IT respond to an IT issue in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Remote support is available immediately, 24 hours a day. For issues that need a technician onsite, our Los Angeles office means we reach most of the LA basin within minutes. The managed IT support Los Angeles businesses get from AllSafe IT runs on local engineers, not a national dispatch center.",
            "@type": "Answer"
          }
        },
        {
          "name": "Does AllSafe IT work with businesses that already have an internal IT team?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. AllSafe IT's managed IT services in Los Angeles are built to work alongside internal IT teams as much as replace them. Your team retains strategic control and vendor relationships. AllSafe IT adds 24/7 monitoring, specialist coverage, and capacity for projects that exceed what an internal team can absorb. Los Angeles organizations have scaled from 50 to over 200 employees on this model without adding IT headcount.",
            "@type": "Answer"
          }
        },
        {
          "name": "What compliance requirements apply to Los Angeles businesses?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "California's CCPA applies to most businesses handling consumer data. Healthcare organizations must meet HIPAA requirements. Businesses processing payment cards need PCI-DSS compliance. AllSafe IT is SOC 2 certified and supports clients across all of these frameworks, including ongoing documentation.",
            "@type": "Answer"
          }
        },
        {
          "name": "How long does it take to onboard with AllSafe IT in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Onboarding into AllSafe IT's managed IT services in Los Angeles typically takes four to six weeks, covering discovery, security baseline deployment, and helpdesk cutover. We manage the transition directly, including coordination with an outgoing provider if you are switching. Most teams notice exactly one change: tickets start getting answered in minutes.",
            "@type": "Answer"
          }
        },
        {
          "name": "What industries does AllSafe IT serve in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "AllSafe IT's managed IT services in Los Angeles cover healthcare, entertainment and media, manufacturing, professional services, retail, construction, hospitality, and non-profit organizations. Each carries distinct compliance obligations and technology requirements specific to this market.",
            "@type": "Answer"
          }
        }
      ]
    }
  ],
  "/locations/managed-it-services-orange-county": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-orange-county#orangeCountyOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 33.6704415,
        "longitude": -117.8623243
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-orange-county",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/69307d132917d9f2f193db31_managedITservicesimg.webp",
      "hasMap": "https://www.google.com/maps?cid=359422836789346827",
      "sameAs": [
        "https://maps.google.com/?cid=359422836789346827",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/newport-beach/profile/managed-service-provider/allsafe-it-1126-1000159898/addressId/784211"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "92660",
        "addressRegion": "CA",
        "streetAddress": "4695 MacArthur Court, 11th Floor",
        "addressCountry": "US",
        "addressLocality": "Newport Beach"
      },
      "telephone": "+1-949-304-2477",
      "areaServed": [
        {
          "name": "Irvine",
          "@type": "City"
        },
        {
          "name": "Anaheim",
          "@type": "City"
        },
        {
          "name": "Fullerton",
          "@type": "City"
        },
        {
          "name": "Newport Beach",
          "@type": "City"
        },
        {
          "name": "Costa Mesa",
          "@type": "City"
        },
        {
          "name": "Lake Forest",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT's Orange County office in Newport Beach serves businesses across Irvine, Costa Mesa, and Santa Ana. We specialize in proactive Managed IT Services, AI-driven process automation, compliance-focused Cybersecurity and helpdesk support for growing companies.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/managed-it-services-orange-county#service",
      "url": "https://www.allsafeit.com/locations/managed-it-services-orange-county",
      "name": "Managed IT Services in Orange County",
      "serviceType": "Managed IT Services",
      "description": "Managed IT services, 24/7 help desk support, cybersecurity, and proactive maintenance for businesses in Orange County, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Orange County"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Managed IT Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "24/7 Help Desk Support"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Network Monitoring & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cybersecurity & Compliance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration & Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Data Backup & Disaster Recovery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Consulting & vCIO"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/managed-it-services-orange-county",
          "name": "Managed IT Services Orange County",
          "@type": "ListItem",
          "position": 2
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@context": "https://schema.org",
      "mainEntity": [
        {
          "name": "What does a managed service provider do?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "A services provider handles your complete IT environment. Monitoring, help desk, cybersecurity, cloud solutions, strategic planning. We manage technology so you focus on business growth and serving clients.",
            "@type": "Answer"
          }
        },
        {
          "name": "How much do managed IT services cost in Orange County?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Flat monthly rates give you predictable budget planning. Full team of IT experts costs less than hiring one internal IT manager. Pricing depends on company size, systems complexity, specific services required.",
            "@type": "Answer"
          }
        },
        {
          "name": "What are the benefits of managed IT services for small businesses in Orange County?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Enterprise technology and security without enterprise budgets. Access to specialized expertise across Microsoft Services, cloud services, network infrastructure. Proactive approach means fewer disruptions and downtime. Predictable costs replace surprise repair bills.",
            "@type": "Answer"
          }
        },
        {
          "name": "What's the difference between an MSP and break-fix IT support?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Break-fix means paying per incident after failure. Orange County managed IT services means continuous monitoring, catching problems early, preventing disruptions before they impact business operations. You get proactive support and budget predictability.",
            "@type": "Answer"
          }
        },
        {
          "name": "How do co-managed IT services work?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Your in-house IT team keeps control and decision-making authority. We add 24/7 coverage, specialized security expertise, enterprise-grade tools. This partnership model provides support your team needs without replacing institutional knowledge they've built.",
            "@type": "Answer"
          }
        }
      ]
    }
  ],
  "/locations/cybersecurity-services-los-angeles": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#losAngelesOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.104151,
        "longitude": -118.326328
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/6930b8fc801a13a05eecb595_AllsafeitLAbusiness.jpg",
      "hasMap": "https://www.google.com/maps?cid=799320151804313567",
      "sameAs": [
        "https://maps.google.com/?cid=799320151804313567",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/los-angeles/profile/managed-service-provider/allsafe-it-1216-1000046405/addressId/265432"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "90028",
        "addressRegion": "CA",
        "streetAddress": "1800 North Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-213-784-7865",
      "areaServed": [
        {
          "name": "Los Angeles",
          "@type": "City"
        },
        {
          "name": "Hollywood",
          "@type": "City"
        },
        {
          "name": "Beverly Hills",
          "@type": "City"
        },
        {
          "name": "Santa Monica",
          "@type": "City"
        },
        {
          "name": "Culver City",
          "@type": "City"
        },
        {
          "name": "Westlake",
          "@type": "City"
        },
        {
          "name": "Inglewood",
          "@type": "City"
        },
        {
          "name": "Torrance",
          "@type": "City"
        },
        {
          "name": "Long Beach",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT’s Los Angeles branch, located in the heart of Hollywood. We provide enterprise-grade Managed IT Services, AI Automation, and Cybersecurity to media, entertainment, and professional firms across LA. Count on us for 24/7 support and rapid on-site response.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/cybersecurity-services-los-angeles",
      "url": "https://www.allsafeit.com/locations/cybersecurity-services-los-angeles",
      "name": "Cybersecurity Services in Los Angeles",
      "serviceType": "Cybersecurity Services",
      "description": "Cybersecurity services, endpoint protection, threat detection and response, compliance support, email security, and proactive security monitoring for businesses in Los Angeles, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Los Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cybersecurity Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Managed Detection & Response (MDR)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Endpoint Detection & Response (EDR)"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Email Security"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Firewall Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Security Monitoring"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Compliance Services"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/cybersecurity-services-los-angeles",
          "name": "Cybersecurity Services Los Angeles",
          "@type": "ListItem",
          "position": 2
        }
      ]
    }
  ],
  "/locations/it-consulting-los-angeles": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#losAngelesOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.104151,
        "longitude": -118.326328
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/6930b8fc801a13a05eecb595_AllsafeitLAbusiness.jpg",
      "hasMap": "https://www.google.com/maps?cid=799320151804313567",
      "sameAs": [
        "https://maps.google.com/?cid=799320151804313567",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/los-angeles/profile/managed-service-provider/allsafe-it-1216-1000046405/addressId/265432"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "90028",
        "addressRegion": "CA",
        "streetAddress": "1800 North Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-213-784-7865",
      "areaServed": [
        {
          "name": "Los Angeles",
          "@type": "City"
        },
        {
          "name": "Hollywood",
          "@type": "City"
        },
        {
          "name": "Beverly Hills",
          "@type": "City"
        },
        {
          "name": "Santa Monica",
          "@type": "City"
        },
        {
          "name": "Culver City",
          "@type": "City"
        },
        {
          "name": "Westlake",
          "@type": "City"
        },
        {
          "name": "Inglewood",
          "@type": "City"
        },
        {
          "name": "Torrance",
          "@type": "City"
        },
        {
          "name": "Long Beach",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT’s Los Angeles branch, located in the heart of Hollywood. We provide enterprise-grade Managed IT Services, AI Automation, and Cybersecurity to media, entertainment, and professional firms across LA. Count on us for 24/7 support and rapid on-site response.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/it-consulting-los-angeles#service",
      "url": "https://www.allsafeit.com/locations/it-consulting-los-angeles",
      "name": "IT Consulting Services in Los Angeles",
      "serviceType": "IT Consulting",
      "description": "Strategic IT consulting, technology planning, virtual CIO services, infrastructure assessments, and digital transformation solutions for businesses in Los Angeles, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Los Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "IT Consulting Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Strategy & Planning"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Virtual CIO (vCIO) Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Technology Assessments"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Infrastructure Consulting"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Digital Transformation Consulting"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "IT Project Management"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/it-consulting-los-angeles",
          "name": "IT Consulting Los Angeles",
          "@type": "ListItem",
          "position": 2
        }
      ]
    }
  ],
  "/locations/cloud-services-los-angeles": [
    {
      "@id": "https://www.allsafeit.com/locations/managed-it-services-los-angeles#losAngelesOffice",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 34.104151,
        "longitude": -118.326328
      },
      "url": "https://www.allsafeit.com/locations/managed-it-services-los-angeles",
      "name": "AllSafe IT",
      "@type": "LocalBusiness",
      "image": "https://www.allsafeit.com/images/webflow-migrated/6930b8fc801a13a05eecb595_AllsafeitLAbusiness.jpg",
      "hasMap": "https://www.google.com/maps?cid=799320151804313567",
      "sameAs": [
        "https://maps.google.com/?cid=799320151804313567",
        "https://www.facebook.com/AllSafeIT",
        "https://www.linkedin.com/company/allsafe-it",
        "https://www.bbb.org/us/ca/los-angeles/profile/managed-service-provider/allsafe-it-1216-1000046405/addressId/265432"
      ],
      "address": {
        "@type": "PostalAddress",
        "postalCode": "90028",
        "addressRegion": "CA",
        "streetAddress": "1800 North Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-213-784-7865",
      "areaServed": [
        {
          "name": "Los Angeles",
          "@type": "City"
        },
        {
          "name": "Hollywood",
          "@type": "City"
        },
        {
          "name": "Beverly Hills",
          "@type": "City"
        },
        {
          "name": "Santa Monica",
          "@type": "City"
        },
        {
          "name": "Culver City",
          "@type": "City"
        },
        {
          "name": "Westlake",
          "@type": "City"
        },
        {
          "name": "Inglewood",
          "@type": "City"
        },
        {
          "name": "Torrance",
          "@type": "City"
        },
        {
          "name": "Long Beach",
          "@type": "City"
        }
      ],
      "priceRange": "$$$",
      "description": "AllSafe IT’s Los Angeles branch, located in the heart of Hollywood. We provide enterprise-grade Managed IT Services, AI Automation, and Cybersecurity to media, entertainment, and professional firms across LA. Count on us for 24/7 support and rapid on-site response.",
      "parentOrganization": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "opens": "00:00",
        "closes": "23:59",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.allsafeit.com/locations/cloud-services-los-angeles#service",
      "url": "https://www.allsafeit.com/locations/cloud-services-los-angeles",
      "name": "Cloud Services in Los Angeles",
      "serviceType": "Cloud Services",
      "description": "Cloud services, cloud migration, Microsoft 365 management, Azure solutions, cloud infrastructure, backup, and disaster recovery for businesses in Los Angeles, California.",
      "provider": {
        "@id": "https://www.allsafeit.com#organization"
      },
      "areaServed": {
        "@type": "City",
        "name": "Los Angeles"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Cloud Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Migration Services"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Infrastructure Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Microsoft 365 Management"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Microsoft Azure Solutions"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Cloud Backup & Disaster Recovery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hybrid Cloud Solutions"
            }
          }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "item": "https://www.allsafeit.com",
          "name": "Home",
          "@type": "ListItem",
          "position": 1
        },
        {
          "item": "https://www.allsafeit.com/locations/cloud-services-los-angeles",
          "name": "Cloud Services Los Angeles",
          "@type": "ListItem",
          "position": 2
        }
      ]
    }
  ],
} as const;

/** Normalise a request pathname to a PER_URL_SCHEMAS lookup key. */
export function normalisePath(pathname: string): string {
  if (!pathname) return "/";
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}
