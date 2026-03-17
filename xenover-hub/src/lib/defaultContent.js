const now = new Date().toISOString();

const heroBackground =
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80";

export const createId = (prefix = "item") =>
  `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

const makeMeta = (roles = []) => ({
  authorization: { roles }
});

export const defaultContent = {
  branding: {
    fullName: "Xenover Hub",
    shortName: "XH",
    browserTitle: "Xenover Hub",
    tagline: "Your modern hub for digital growth",
    subtitle:
      "Premium courses, digital products, software tools, and AI services built for creators, freelancers, and modern teams.",
    logoText: "Xenover Hub",
    logoUrl: "",
    faviconUrl: "",
    primaryAccent: "#00d9ff",
    secondaryAccent: "#8a5cff",
    buttonColor: "#00d9ff",
    headingFont: "Outfit",
    bodyFont: "Inter"
  },
  homepage: {
    topStripMessage:
      "New bundles are live — message Xenover Hub on WhatsApp for fast ordering and support.",
    announcementBadge: "PREMIUM DIGITAL MARKETPLACE",
    heroBadgeText: "Future-ready digital solutions",
    heroTitle:
      "PREMIUM COURSES, DIGITAL PRODUCTS, SOFTWARE TOOLS & AI SERVICES",
    heroSubtitle:
      "Discover curated digital assets, smart systems, and AI-powered services designed to help creators and businesses move faster.",
    heroCta1Text: "Browse Marketplace",
    heroCta1Action: "/marketplace",
    heroCta2Text: "Explore AI Services",
    heroCta2Action: "/ai-services",
    heroBackground,
    finalCtaTitle: "Ready to order or need help choosing?",
    finalCtaText:
      "Explore the marketplace and connect instantly on WhatsApp for payment and delivery guidance.",
    sectionTitles: {
      featuredCategories: "Featured Categories",
      featuredItems: "Featured Picks",
      bestSellingCourses: "Best Selling Courses",
      popularProducts: "Popular Digital Products",
      softwareTools: "Software Tools",
      aiServices: "AI Services",
      bundles: "Bundle Offers",
      howItWorks: "How It Works",
      whyChooseUs: "Why Choose Xenover Hub",
      testimonials: "What Clients Say",
      faqPreview: "Frequently Asked Questions"
    },
    sections: [
      {
        id: "hero",
        type: "hero",
        label: "Hero",
        title: "Hero Section",
        subtitle: "Cinematic premium opening block",
        enabled: true,
        showInNavbar: false,
        order: 1,
        ctaText: "Browse Marketplace",
        ctaLink: "/marketplace",
        backgroundVariant: "glow"
      },
      {
        id: "featured-categories",
        type: "category-grid",
        label: "Featured Categories",
        title: "Featured Categories",
        subtitle: "Explore premium learning, assets, tools, and AI support.",
        enabled: true,
        showInNavbar: true,
        order: 2,
        ctaText: "View All Categories",
        ctaLink: "/marketplace",
        backgroundVariant: "glass"
      },
      {
        id: "featured-items",
        type: "featured-items",
        label: "Featured Items",
        title: "Featured Items",
        subtitle: "Handpicked offers across the marketplace.",
        enabled: true,
        showInNavbar: false,
        order: 3,
        ctaText: "Shop Featured",
        ctaLink: "/marketplace",
        backgroundVariant: "default"
      },
      {
        id: "courses",
        type: "course-listing",
        label: "Best Selling Courses",
        title: "Best Selling Courses",
        subtitle: "Structured premium learning tracks.",
        enabled: true,
        showInNavbar: true,
        order: 4,
        ctaText: "View Courses",
        ctaLink: "/courses",
        backgroundVariant: "default"
      },
      {
        id: "products",
        type: "product-listing",
        label: "Popular Digital Products",
        title: "Popular Digital Products",
        subtitle: "Templates, guides, systems, and creator packs.",
        enabled: true,
        showInNavbar: true,
        order: 5,
        ctaText: "View Products",
        ctaLink: "/digital-products",
        backgroundVariant: "default"
      },
      {
        id: "software",
        type: "software-listing",
        label: "Software Tools",
        title: "Software Tools",
        subtitle: "Practical digital systems for modern work.",
        enabled: true,
        showInNavbar: true,
        order: 6,
        ctaText: "View Software",
        ctaLink: "/software",
        backgroundVariant: "default"
      },
      {
        id: "services",
        type: "ai-services-listing",
        label: "AI Services",
        title: "AI Services",
        subtitle: "Done-for-you and strategic AI support.",
        enabled: true,
        showInNavbar: true,
        order: 7,
        ctaText: "Explore Services",
        ctaLink: "/ai-services",
        backgroundVariant: "glow"
      },
      {
        id: "bundles",
        type: "bundle-section",
        label: "Bundle Offers",
        title: "Bundle Offers",
        subtitle: "Save more with curated digital stacks.",
        enabled: true,
        showInNavbar: false,
        order: 8,
        ctaText: "View Bundles",
        ctaLink: "/marketplace",
        backgroundVariant: "glass"
      },
      {
        id: "how-it-works",
        type: "trust-block",
        label: "How It Works",
        title: "How It Works",
        subtitle: "Fast ordering in 4 simple steps.",
        enabled: true,
        showInNavbar: false,
        order: 9,
        ctaText: "Contact on WhatsApp",
        ctaLink: "#contact",
        backgroundVariant: "default",
        customContent:
          "Browse, select, message us on WhatsApp, then receive payment and delivery guidance."
      },
      {
        id: "about-preview",
        type: "about-preview",
        label: "Why Choose Us",
        title: "Why Choose Xenover Hub",
        subtitle: "Premium digital infrastructure with direct support.",
        enabled: true,
        showInNavbar: false,
        order: 10,
        ctaText: "About Xenover Hub",
        ctaLink: "/about",
        backgroundVariant: "default"
      },
      {
        id: "testimonials",
        type: "testimonials",
        label: "Testimonials",
        title: "What Clients Say",
        subtitle: "Trusted by creators, freelancers, and small teams.",
        enabled: true,
        showInNavbar: false,
        order: 11,
        ctaText: "See Reviews",
        ctaLink: "/#testimonials",
        backgroundVariant: "default"
      },
      {
        id: "faqs",
        type: "faqs",
        label: "FAQ Preview",
        title: "Frequently Asked Questions",
        subtitle: "Ordering, delivery, support, and access details.",
        enabled: true,
        showInNavbar: true,
        order: 12,
        ctaText: "View Full FAQ",
        ctaLink: "/faq",
        backgroundVariant: "default"
      },
      {
        id: "final-cta",
        type: "cta-banner",
        label: "Final CTA",
        title: "Ready to order or need help choosing?",
        subtitle:
          "Message Xenover Hub directly on WhatsApp and get guided support.",
        enabled: true,
        showInNavbar: false,
        order: 13,
        ctaText: "Chat on WhatsApp",
        ctaLink: "#whatsapp",
        backgroundVariant: "glow"
      }
    ]
  },
  categories: [
    {
      id: "cat_courses",
      title: "Courses",
      slug: "courses",
      description: "Premium upskilling paths for creators and businesses.",
      icon: "🎓",
      image: "",
      active: true,
      order: 1
    },
    {
      id: "cat_products",
      title: "Digital Products",
      slug: "digital-products",
      description: "Templates, packs, kits, guides, and ready-to-use assets.",
      icon: "📦",
      image: "",
      active: true,
      order: 2
    },
    {
      id: "cat_software",
      title: "Software",
      slug: "software",
      description: "Smart mini tools and systems for modern workflows.",
      icon: "💻",
      image: "",
      active: true,
      order: 3
    },
    {
      id: "cat_services",
      title: "AI Services",
      slug: "ai-services",
      description: "AI strategy, setup, support, and execution services.",
      icon: "🤖",
      image: "",
      active: true,
      order: 4
    }
  ],
  courses: [
    {
      id: createId("course"),
      type: "course",
      title: "AI Content Mastery Bootcamp",
      slug: "ai-content-mastery-bootcamp",
      thumbnail:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      shortDescription:
        "Learn prompt systems, content frameworks, and AI-assisted publishing workflows.",
      fullDescription:
        "A structured course for freelancers, agencies, and business owners who want to create faster with AI while keeping premium quality standards.",
      level: "Intermediate",
      duration: "6 Weeks",
      modulesCount: 12,
      includedItems: ["Templates", "Prompt packs", "Worksheets"],
      learningOutcomes: [
        "Build repeatable content systems",
        "Create premium prompts",
        "Plan AI-assisted workflows"
      ],
      audience: "Creators, marketers, freelancers, and small business teams.",
      deliveryMethod: "Private link access + support notes",
      price: 149,
      oldPrice: 199,
      badge: "Best Seller",
      labels: ["Best Seller", "Featured"],
      featured: true,
      bestseller: true,
      isNew: false,
      status: "published",
      category: "Courses",
      whatsappLabel: "Enroll via WhatsApp",
      customWhatsappMessage: "",
      seoTitle: "AI Content Mastery Bootcamp",
      seoDescription: "Premium AI content course by Xenover Hub.",
      createdAt: now,
      updatedAt: now
    },
    {
      id: createId("course"),
      type: "course",
      title: "Freelancer Systems Launch Course",
      slug: "freelancer-systems-launch-course",
      thumbnail:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
      shortDescription:
        "Set up client workflows, delivery systems, and offer positioning.",
      fullDescription:
        "A launch-focused program that helps freelancers organize their offers, delivery flow, and client communication using practical systems.",
      level: "Beginner",
      duration: "4 Weeks",
      modulesCount: 9,
      includedItems: ["Checklist", "Client scripts", "Templates"],
      learningOutcomes: [
        "Package services clearly",
        "Improve onboarding",
        "Create repeatable delivery"
      ],
      audience: "New freelancers and solo founders.",
      deliveryMethod: "Private dashboard access",
      price: 99,
      oldPrice: 129,
      badge: "New",
      labels: ["New"],
      featured: true,
      bestseller: false,
      isNew: true,
      status: "published",
      category: "Courses",
      whatsappLabel: "Enroll via WhatsApp",
      customWhatsappMessage: "",
      seoTitle: "Freelancer Systems Launch Course",
      seoDescription: "Launch and structure your freelance business.",
      createdAt: now,
      updatedAt: now
    }
  ],
  digitalProducts: [
    {
      id: createId("product"),
      type: "digital-product",
      title: "Creator Prompt Vault",
      slug: "creator-prompt-vault",
      thumbnail:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
      shortDescription:
        "A premium prompt pack for content, offers, research, and social media.",
      fullDescription:
        "An editable vault of high-quality AI prompts grouped by business use case, content task, and creator workflow.",
      includedFiles: ["PDF Guide", "Notion Template", "TXT Prompt Files"],
      fileFormat: "PDF, TXT, Notion",
      editableNote: "Editable",
      deliveryNote: "Delivered digitally after payment confirmation.",
      price: 39,
      oldPrice: 59,
      badge: "Featured",
      labels: ["Featured", "Recommended"],
      featured: true,
      recommended: true,
      bestseller: true,
      status: "published",
      category: "Digital Products",
      whatsappLabel: "Buy on WhatsApp",
      customWhatsappMessage: "",
      seoTitle: "Creator Prompt Vault",
      seoDescription: "Premium AI prompt pack for modern creators.",
      createdAt: now,
      updatedAt: now
    },
    {
      id: createId("product"),
      type: "digital-product",
      title: "Freelancer Proposal Kit",
      slug: "freelancer-proposal-kit",
      thumbnail:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80",
      shortDescription:
        "Proposal, pricing, onboarding, and follow-up templates for freelancers.",
      fullDescription:
        "A polished digital toolkit with proposal layouts, pricing sheets, and client-ready docs to improve conversions.",
      includedFiles: ["Canva Files", "PDF", "DOCX"],
      fileFormat: "Canva, PDF, DOCX",
      editableNote: "Editable",
      deliveryNote: "Instant digital delivery.",
      price: 29,
      oldPrice: 45,
      badge: "Popular",
      labels: ["Popular"],
      featured: true,
      recommended: false,
      bestseller: true,
      status: "published",
      category: "Digital Products",
      whatsappLabel: "Buy on WhatsApp",
      customWhatsappMessage: "",
      seoTitle: "Freelancer Proposal Kit",
      seoDescription: "Proposal and pricing kit for freelancers.",
      createdAt: now,
      updatedAt: now
    }
  ],
  software: [
    {
      id: createId("software"),
      type: "software",
      title: "Client Ops Tracker",
      slug: "client-ops-tracker",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      summary:
        "A clean business tracker for clients, payments, projects, and follow-ups.",
      shortDescription:
        "Manage your client operations with a lightweight digital system.",
      fullDescription:
        "A premium business operations system for freelancers and agencies to track leads, onboarding, payments, tasks, and delivery milestones.",
      compatibility: "Browser based / Notion compatible",
      versionNote: "Version 1.2",
      featureHighlights: [
        "Lead pipeline",
        "Project tracker",
        "Payment overview",
        "Delivery dashboard"
      ],
      setupNote: "Guided setup note included.",
      supportNote: "Support available for basic setup questions.",
      deliveryNote: "Delivered after order confirmation.",
      price: 59,
      oldPrice: 79,
      badge: "Featured",
      labels: ["Featured"],
      featured: true,
      status: "published",
      category: "Software",
      customWhatsappLabel: "Buy on WhatsApp",
      customWhatsappMessage: "",
      seoTitle: "Client Ops Tracker",
      seoDescription: "Premium client operations software for freelancers.",
      createdAt: now,
      updatedAt: now
    },
    {
      id: createId("software"),
      type: "software",
      title: "Invoice Flow Mini Tool",
      slug: "invoice-flow-mini-tool",
      thumbnail:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
      summary: "A lightweight invoice and payment follow-up workflow system.",
      shortDescription:
        "Streamline invoices, reminders, and payment records.",
      fullDescription:
        "A compact invoicing workflow assistant that helps small teams keep track of invoices, due dates, and payment updates.",
      compatibility: "Excel / Google Sheets compatible",
      versionNote: "Version 1.0",
      featureHighlights: [
        "Invoice log",
        "Due date reminders",
        "Payment status overview"
      ],
      setupNote: "Simple 10-minute setup.",
      supportNote: "Delivery includes usage notes.",
      deliveryNote: "Digital delivery after payment guidance.",
      price: 25,
      oldPrice: 35,
      badge: "New",
      labels: ["New"],
      featured: false,
      status: "published",
      category: "Software",
      customWhatsappLabel: "Buy on WhatsApp",
      customWhatsappMessage: "",
      seoTitle: "Invoice Flow Mini Tool",
      seoDescription: "Invoice workflow mini tool by Xenover Hub.",
      createdAt: now,
      updatedAt: now
    }
  ],
  aiServices: [
    {
      id: createId("service"),
      type: "ai-service",
      title: "AI Workflow Setup",
      slug: "ai-workflow-setup",
      icon:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
      shortDescription:
        "Custom AI workflow planning and implementation support.",
      fullDescription:
        "We help you map repetitive tasks, choose the right AI tools, and create a practical workflow that improves speed and output quality.",
      overview:
        "A strategy + execution service for businesses and freelancers who want smarter operations with AI.",
      targetAudience: "Freelancers, agencies, service businesses, content teams.",
      deliverables: [
        "Workflow audit",
        "Suggested AI stack",
        "Implementation notes",
        "Follow-up support"
      ],
      pricingType: "Starting from",
      startingPrice: 149,
      customQuoteNote: "Final scope depends on workflow complexity.",
      ctaLabel: "Inquire on WhatsApp",
      customWhatsappInquiryMessage: "",
      featured: true,
      popular: true,
      order: 1,
      status: "published",
      category: "AI Services",
      seoTitle: "AI Workflow Setup",
      seoDescription: "AI workflow setup service by Xenover Hub.",
      createdAt: now,
      updatedAt: now
    },
    {
      id: createId("service"),
      type: "ai-service",
      title: "AI Marketing Assistance",
      slug: "ai-marketing-assistance",
      icon:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      shortDescription:
        "Content, research, and campaign assistance with an AI-first process.",
      fullDescription:
        "A managed service to help modern brands accelerate ideation, briefs, content outlines, and promotional workflows using AI support.",
      overview:
        "Done-with-you marketing support that blends research, prompting, planning, and execution guidance.",
      targetAudience: "Small businesses, creators, and digital service brands.",
      deliverables: ["Prompt systems", "Campaign support", "Content outlines"],
      pricingType: "Custom quote",
      startingPrice: 0,
      customQuoteNote: "Pricing depends on project scope and monthly volume.",
      ctaLabel: "Inquire on WhatsApp",
      customWhatsappInquiryMessage: "",
      featured: true,
      popular: false,
      order: 2,
      status: "published",
      category: "AI Services",
      seoTitle: "AI Marketing Assistance",
      seoDescription: "AI-assisted marketing service by Xenover Hub.",
      createdAt: now,
      updatedAt: now
    }
  ],
  bundles: [
    {
      id: createId("bundle"),
      type: "bundle",
      title: "Freelancer Starter Bundle",
      slug: "freelancer-starter-bundle",
      thumbnail:
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
      includedItems: [
        "Freelancer Systems Launch Course",
        "Freelancer Proposal Kit",
        "Client Ops Tracker"
      ],
      shortDescription:
        "A premium launch stack for freelancers building serious systems.",
      fullDescription:
        "Get a structured learning path, proposal toolkit, and operations tracker in one bundle.",
      currentPrice: 149,
      oldPrice: 203,
      promoLabel: "Save 27%",
      featured: true,
      status: "published",
      whatsappCta: "Buy Bundle on WhatsApp",
      customMessage: "",
      createdAt: now,
      updatedAt: now
    },
    {
      id: createId("bundle"),
      type: "bundle",
      title: "AI Productivity Bundle",
      slug: "ai-productivity-bundle",
      thumbnail:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
      includedItems: ["AI Content Mastery Bootcamp", "Creator Prompt Vault"],
      shortDescription:
        "Learn, plan, and produce faster with a curated AI toolkit.",
      fullDescription:
        "Built for creators and operators who want a stronger AI workflow and better output quality.",
      currentPrice: 159,
      oldPrice: 208,
      promoLabel: "Hot Offer",
      featured: true,
      status: "published",
      whatsappCta: "Buy Bundle on WhatsApp",
      customMessage: "",
      createdAt: now,
      updatedAt: now
    }
  ],
  testimonials: [
    {
      id: createId("testimonial"),
      clientName: "Areeb Khan",
      role: "Freelancer",
      reviewText:
        "The systems and templates felt premium. Ordering on WhatsApp was simple and support was fast.",
      rating: 5,
      linkedItemCategory: "Digital Products",
      avatar: "",
      featured: true,
      order: 1,
      status: "published"
    },
    {
      id: createId("testimonial"),
      clientName: "Maham Studio",
      role: "Creative Agency",
      reviewText:
        "We used Xenover Hub for AI workflow planning and it gave us clear structure immediately.",
      rating: 5,
      linkedItemCategory: "AI Services",
      avatar: "",
      featured: true,
      order: 2,
      status: "published"
    }
  ],
  faqs: [
    {
      id: createId("faq"),
      question: "How do I place an order?",
      answer:
        "Browse the marketplace, open the relevant item, and click the WhatsApp button. Xenover Hub will guide you with payment and delivery details.",
      category: "Orders",
      order: 1,
      active: true
    },
    {
      id: createId("faq"),
      question: "How are digital products delivered?",
      answer:
        "Digital products are shared after payment confirmation using the delivery method mentioned on the product page.",
      category: "Delivery",
      order: 2,
      active: true
    },
    {
      id: createId("faq"),
      question: "How do AI service inquiries work?",
      answer:
        "Use the service inquiry button on WhatsApp and share your requirement. You will receive guidance on scope, pricing, and next steps.",
      category: "AI Services",
      order: 3,
      active: true
    }
  ],
  mediaLibrary: [
    {
      id: createId("media"),
      title: "Hero Background",
      url: heroBackground,
      alt: "Premium marketplace hero background",
      group: "hero background"
    }
  ],
  whatsappSettings: {
    businessWhatsAppNumber: "923001234567",
    defaultCountryCode: "+92",
    defaultPurchaseMessage:
      "Hello Xenover Hub, I would like to place an order. Please guide me further.",
    defaultInquiryMessage:
      "Hello Xenover Hub, I would like more information. Please guide me further.",
    courseMessageTemplate:
      "Hello Xenover Hub,\nI want to enroll in this course.\n\nCourse Name: [title]\nCategory: Course\nPrice: [price]\nDuration: [duration]\n\nPlease share payment and access details.",
    productMessageTemplate:
      "Hello Xenover Hub,\nI want to buy this product.\n\nProduct Name: [title]\nCategory: Digital Product\nPrice: [price]\nDetails: [shortDescription]\n\nPlease share payment and delivery details.",
    softwareMessageTemplate:
      "Hello Xenover Hub,\nI want to purchase this software.\n\nSoftware Name: [title]\nCategory: Software\nPrice: [price]\n\nPlease share purchase procedure and delivery details.",
    aiServiceInquiryTemplate:
      "Hello Xenover Hub,\nI want to inquire about this AI service.\n\nService Name: [title]\nCategory: AI Service\n\nPlease guide me further.",
    bundleMessageTemplate:
      "Hello Xenover Hub,\nI want to order this bundle.\n\nBundle Name: [title]\nPrice: [price]\nIncluded Items: [includedItems]\n\nPlease share payment and delivery details.",
    floatingWhatsappText: "Need help choosing? Chat on WhatsApp",
    quickSupportCta: "Quick Support"
  },
  aboutPage: {
    aboutTitle: "About Xenover Hub",
    aboutSubtitle: "Premium digital assets, smart systems, and practical AI support.",
    aboutDescription:
      "Xenover Hub is built for modern creators, freelancers, and digital-first businesses that want premium digital tools without unnecessary friction.",
    missionStatement:
      "To make premium digital growth tools simple, direct, and accessible through a clean modern marketplace.",
    whyChooseUsPoints: [
      "No login required for customers",
      "Easy WhatsApp ordering",
      "Curated premium offers",
      "Fast support and guidance"
    ],
    storyBlock:
      "Xenover Hub was designed as a focused digital marketplace where value, clarity, and speed matter more than bloated checkout flows.",
    ctaText: "Explore the marketplace"
  },
  contactPage: {
    contactTitle: "Contact Xenover Hub",
    contactDescription:
      "Need help choosing a course, digital product, software tool, or AI service? Reach out directly.",
    supportEmail: "support@xenoverhub.com",
    businessEmail: "hello@xenoverhub.com",
    whatsappNumber: "923001234567",
    socialLinks: [
      { id: createId("social"), label: "Instagram", url: "https://instagram.com" },
      { id: createId("social"), label: "Facebook", url: "https://facebook.com" }
    ],
    supportNote: "Support is available for ordering, delivery, and service inquiries."
  },
  footer: {
    footerLogo: "",
    footerDescription:
      "A premium digital marketplace for courses, digital products, software systems, and AI services.",
    quickLinks: [
      { id: createId("link"), label: "Home", url: "/" },
      { id: createId("link"), label: "Marketplace", url: "/marketplace" },
      { id: createId("link"), label: "About", url: "/about" },
      { id: createId("link"), label: "Contact", url: "/contact" }
    ],
    categoryLinks: [
      { id: createId("link"), label: "Courses", url: "/courses" },
      { id: createId("link"), label: "Digital Products", url: "/digital-products" },
      { id: createId("link"), label: "Software", url: "/software" },
      { id: createId("link"), label: "AI Services", url: "/ai-services" }
    ],
    supportEmail: "support@xenoverhub.com",
    whatsappContact: "923001234567",
    copyright: `© ${new Date().getFullYear()} Xenover Hub. All rights reserved.`,
    socialLinks: [
      { id: createId("link"), label: "Instagram", url: "https://instagram.com" },
      { id: createId("link"), label: "Facebook", url: "https://facebook.com" }
    ]
  },
  seoSettings: {
    homepageMetaTitle: "Xenover Hub | Premium Digital Marketplace",
    homepageMetaDescription:
      "Premium courses, digital products, software tools, and AI services for creators and businesses.",
    defaultSiteTitle: "Xenover Hub",
    socialShareText:
      "Explore premium courses, digital products, software tools, and AI services."
  },
  generalSettings: {
    siteName: "Xenover Hub",
    adminEmail: "admin@xenoverhub.com",
    supportEmail: "support@xenoverhub.com",
    currencyLabel: "USD",
    defaultButtonLabels: {
      buy: "Buy on WhatsApp",
      enroll: "Enroll via WhatsApp",
      inquire: "Inquire on WhatsApp"
    },
    contactLabels: {
      whatsapp: "WhatsApp Support",
      email: "Email Support"
    },
    websiteStatus: "live"
  },
  maintenanceMode: {
    enabled: false,
    maintenanceText: "We are upgrading Xenover Hub. Please check back soon.",
    temporarySupportNote: "For urgent help, contact us on WhatsApp."
  },
  adminProfile: {
    adminName: "Xenover Hub Admin",
    email: "admin@xenoverhub.com",
    profileImage: ""
  },
  activity: [
    {
      id: createId("activity"),
      message: "Initial marketplace structure created.",
      timestamp: now,
      actor: "System"
    }
  ]
};

export const cloneDefaultContent = () =>
  JSON.parse(JSON.stringify(defaultContent));

export const withTimestamps = (item) => ({
  ...item,
  createdAt: item.createdAt || now,
  updatedAt: new Date().toISOString()
});

export const defaultIdentityMetadata = {
  app_metadata: makeMeta(["admin"])
};