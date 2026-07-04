/**
 * AllSafe IT schema manifest — extracted verbatim from
 * https://www.allsafeit.com/ live production HTML.
 *
 * SITEWIDE schemas are emitted on every page.
 * PER_URL schemas are looked up by pathname and appended after SITEWIDE.
 *
 * Do NOT hand-edit — regenerate via scripts/fetch_live_schemas.py
 * followed by scripts/generate-webflow-schemas.mjs.
 */

export type JsonLd = Record<string, unknown>;

/** Organization graph node — identical across every live page. */
export const ORG_SCHEMA: JsonLd = {
  "@type": "Organization",
  "@id": "https://www.allsafeit.com#organization",
  "name": "AllSafe IT",
  "legalName": "AllSafe IT",
  "url": "https://www.allsafeit.com/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.allsafeit.com/images/webflow-migrated/6920aa58e79bb244f5b4fd8c_logo.avif"
  },
  "description": "AllSafe IT is a premier Managed Service Provider (MSP) delivering enterprise-level Managed IT Services, Cybersecurity, AI Automation, Cloud Migration, and 24/7 IT Support to businesses across California.",
  "slogan": "Technology that supports you, not the other way around.",
  "foundingDate": "2005-01-01",
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "value": 100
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
    "https://x.com/allsafeit",
    "https://www.linkedin.com/company/allsafe-it/",
    "https://www.youtube.com/@AllSafeIT",
    "https://clutch.co/profile/allsafe-it",
    "https://www.google.com/maps?cid=799320151804313567",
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
      "description": "Learn more about AllSafe IT, our team, and our approach to managed IT services and cybersecurity.",
      "mainEntity": {
        "@type": "Organization",
        "@id": "https://www.allsafeit.com#organization"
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
        "streetAddress": "1800 N Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-888-400-2748",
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
            "text": "Managed IT services in Los Angeles typically use flat-rate monthly pricing based on user count and service level required. You get a full expert team for less than hiring one internal IT manager. Predictable costs simplify budgeting and help reduce costs while maintaining quality. Pricing depends on company size, complexity of IT systems, and specific managed services needed.",
            "@type": "Answer"
          }
        },
        {
          "name": "What are the benefits of managed IT services for small business owners in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Small business managed IT services provide continuous monitoring, proactive maintenance, rapid helpdesk response, enterprise-grade security, and strategic planning without hiring full-time staff. Your team gets specialized expertise the moment they need it with predictable monthly costs. Benefits include improved uptime, disaster recovery protection, and zero downtime objectives that keep operations running smoothly.",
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
          "name": "Do you understand the compliance needs of Los Angeles businesses?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. We're SOC 2 Type II certified, demonstrating we understand rigorous compliance frameworks through independent audits. We work with HIPAA for healthcare, CCPA for California organizations, PCI DSS for retail, and industry-specific mandates. Our security practices undergo independent verification annually to ensure compliance support meets current standards.",
            "@type": "Answer"
          }
        },
        {
          "name": "How quickly can managed IT services near me in Los Angeles respond?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "We're headquartered in Hollywood. Onsite response to greater los angeles locations is measured in minutes, not hours. For remote support, we respond immediately day or night. Our local presence helps prevent downtime and minimize downtime before it impacts business operations or affects operational efficiency.",
            "@type": "Answer"
          }
        },
        {
          "name": "Can you work with our existing internal IT team?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Absolutely. Co-managed IT models let your internal team retain control over strategy and decision-making while we provide 24/7 monitoring, specialized security expertise, and support for specific tasks. This partnership approach gives your team the resources they need without replacing the institutional knowledge they've built.",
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
        "streetAddress": "1800 N Vine St",
        "addressCountry": "US",
        "addressLocality": "Los Angeles"
      },
      "telephone": "+1-888-400-2748",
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
            "text": "Managed IT services in Los Angeles typically use flat-rate monthly pricing based on user count and service level required. You get a full expert team for less than hiring one internal IT manager. Predictable costs simplify budgeting and help reduce costs while maintaining quality. Pricing depends on company size, complexity of IT systems, and specific managed services needed.",
            "@type": "Answer"
          }
        },
        {
          "name": "What are the benefits of managed IT services for small business owners in Los Angeles?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Small business managed IT services provide continuous monitoring, proactive maintenance, rapid helpdesk response, enterprise-grade security, and strategic planning without hiring full-time staff. Your team gets specialized expertise the moment they need it with predictable monthly costs. Benefits include improved uptime, disaster recovery protection, and zero downtime objectives that keep operations running smoothly.",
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
          "name": "Do you understand the compliance needs of Los Angeles businesses?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Yes. We're SOC 2 Type II certified, demonstrating we understand rigorous compliance frameworks through independent audits. We work with HIPAA for healthcare, CCPA for California organizations, PCI DSS for retail, and industry-specific mandates. Our security practices undergo independent verification annually to ensure compliance support meets current standards.",
            "@type": "Answer"
          }
        },
        {
          "name": "How quickly can managed IT services near me in Los Angeles respond?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "We're headquartered in Hollywood. Onsite response to greater los angeles locations is measured in minutes, not hours. For remote support, we respond immediately day or night. Our local presence helps prevent downtime and minimize downtime before it impacts business operations or affects operational efficiency.",
            "@type": "Answer"
          }
        },
        {
          "name": "Can you work with our existing internal IT team?",
          "@type": "Question",
          "acceptedAnswer": {
            "text": "Absolutely. Co-managed IT models let your internal team retain control over strategy and decision-making while we provide 24/7 monitoring, specialized security expertise, and support for specific tasks. This partnership approach gives your team the resources they need without replacing the institutional knowledge they've built.",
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
} as const;

/** Normalise a request pathname to a PER_URL_SCHEMAS lookup key. */
export function normalisePath(pathname: string): string {
  if (!pathname) return "/";
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}
