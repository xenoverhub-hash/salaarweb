import React, { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Bot,
  Box,
  FileQuestion,
  FolderKanban,
  Globe,
  GraduationCap,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Layers3,
  LogOut,
  Mail,
  MessageCircleMore,
  PackageOpen,
  Palette,
  Plus,
  Save,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Trash2,
  UserCircle2,
  Copy,
  Eye
} from "lucide-react";
import { cloneDefaultContent, createId } from "../lib/defaultContent";

const moduleIcons = {
  dashboard: LayoutDashboard,
  branding: Palette,
  homepage: Home,
  sections: Layers3,
  categories: FolderKanban,
  courses: GraduationCap,
  digitalProducts: PackageOpen,
  software: Box,
  aiServices: Bot,
  bundles: Sparkles,
  mediaLibrary: ImageIcon,
  whatsappSettings: MessageCircleMore,
  testimonials: Star,
  faqs: FileQuestion,
  aboutPage: Globe,
  contactPage: Mail,
  footer: Layers3,
  seoSettings: BarChart3,
  generalSettings: Settings,
  maintenanceMode: Shield,
  adminProfile: UserCircle2,
  logout: LogOut
};

const modules = [
  { key: "dashboard", label: "Dashboard" },
  { key: "branding", label: "Branding" },
  { key: "homepage", label: "Homepage" },
  { key: "sections", label: "Section Manager" },
  { key: "categories", label: "Categories" },
  { key: "courses", label: "Courses" },
  { key: "digitalProducts", label: "Digital Products" },
  { key: "software", label: "Software" },
  { key: "aiServices", label: "AI Services" },
  { key: "bundles", label: "Bundles & Offers" },
  { key: "mediaLibrary", label: "Media Library" },
  { key: "whatsappSettings", label: "WhatsApp Settings" },
  { key: "testimonials", label: "Testimonials" },
  { key: "faqs", label: "FAQs" },
  { key: "aboutPage", label: "About Page" },
  { key: "contactPage", label: "Contact Page" },
  { key: "footer", label: "Footer" },
  { key: "seoSettings", label: "SEO Settings" },
  { key: "generalSettings", label: "General Settings" },
  { key: "maintenanceMode", label: "Maintenance Mode" },
  { key: "adminProfile", label: "Admin Profile" },
  { key: "logout", label: "Logout" }
];

const sectionTypes = [
  "hero",
  "category-grid",
  "featured-items",
  "course-listing",
  "product-listing",
  "software-listing",
  "ai-services-listing",
  "testimonials",
  "faqs",
  "cta-banner",
  "trust-block",
  "about-preview",
  "bundle-section",
  "custom-content-block"
];

const statusOptions = ["draft", "published", "hidden"];

const fieldGroups = {
  categories: {
    label: "Categories",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "icon", label: "Icon / Emoji", type: "text" },
      { key: "image", label: "Image URL", type: "image" },
      { key: "active", label: "Active", type: "toggle" },
      { key: "order", label: "Order", type: "number" }
    ],
    create() {
      return {
        id: createId("category"),
        title: "New Category",
        slug: "new-category",
        description: "",
        icon: "✨",
        image: "",
        active: true,
        order: 99
      };
    }
  },
  courses: {
    label: "Courses",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "thumbnail", label: "Thumbnail", type: "image" },
      { key: "shortDescription", label: "Short Description", type: "textarea" },
      { key: "fullDescription", label: "Full Description", type: "textarea" },
      { key: "level", label: "Level", type: "text" },
      { key: "duration", label: "Duration", type: "text" },
      { key: "modulesCount", label: "Modules Count", type: "number" },
      { key: "includedItems", label: "Included Items", type: "tags" },
      { key: "learningOutcomes", label: "Learning Outcomes", type: "tags" },
      { key: "audience", label: "Who This Course Is For", type: "textarea" },
      { key: "deliveryMethod", label: "Delivery Method", type: "text" },
      { key: "price", label: "Price", type: "number" },
      { key: "oldPrice", label: "Old Price", type: "number" },
      { key: "badge", label: "Badge", type: "text" },
      { key: "featured", label: "Featured", type: "toggle" },
      { key: "bestseller", label: "Best Seller", type: "toggle" },
      { key: "isNew", label: "New", type: "toggle" },
      { key: "status", label: "Status", type: "select", options: statusOptions },
      { key: "whatsappLabel", label: "WhatsApp Label", type: "text" },
      { key: "customWhatsappMessage", label: "Custom WhatsApp Message", type: "textarea" },
      { key: "seoTitle", label: "SEO Title", type: "text" },
      { key: "seoDescription", label: "SEO Description", type: "textarea" }
    ],
    create() {
      const now = new Date().toISOString();
      return {
        id: createId("course"),
        type: "course",
        category: "Courses",
        title: "New Course",
        slug: "new-course",
        thumbnail: "",
        shortDescription: "",
        fullDescription: "",
        level: "Beginner",
        duration: "4 Weeks",
        modulesCount: 6,
        includedItems: [],
        learningOutcomes: [],
        audience: "",
        deliveryMethod: "",
        price: 0,
        oldPrice: 0,
        badge: "",
        labels: [],
        featured: false,
        bestseller: false,
        isNew: true,
        status: "draft",
        whatsappLabel: "Enroll via WhatsApp",
        customWhatsappMessage: "",
        seoTitle: "",
        seoDescription: "",
        createdAt: now,
        updatedAt: now
      };
    }
  },
  digitalProducts: {
    label: "Digital Products",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "thumbnail", label: "Thumbnail", type: "image" },
      { key: "shortDescription", label: "Short Description", type: "textarea" },
      { key: "fullDescription", label: "Full Description", type: "textarea" },
      { key: "includedFiles", label: "Included Files", type: "tags" },
      { key: "fileFormat", label: "File Format", type: "text" },
      { key: "editableNote", label: "Editable Note", type: "text" },
      { key: "deliveryNote", label: "Delivery Note", type: "text" },
      { key: "price", label: "Price", type: "number" },
      { key: "oldPrice", label: "Old Price", type: "number" },
      { key: "badge", label: "Badge", type: "text" },
      { key: "featured", label: "Featured", type: "toggle" },
      { key: "recommended", label: "Recommended", type: "toggle" },
      { key: "bestseller", label: "Best Seller", type: "toggle" },
      { key: "status", label: "Status", type: "select", options: statusOptions },
      { key: "whatsappLabel", label: "WhatsApp Label", type: "text" },
      { key: "customWhatsappMessage", label: "Custom WhatsApp Message", type: "textarea" },
      { key: "seoTitle", label: "SEO Title", type: "text" },
      { key: "seoDescription", label: "SEO Description", type: "textarea" }
    ],
    create() {
      const now = new Date().toISOString();
      return {
        id: createId("product"),
        type: "digital-product",
        category: "Digital Products",
        title: "New Digital Product",
        slug: "new-digital-product",
        thumbnail: "",
        shortDescription: "",
        fullDescription: "",
        includedFiles: [],
        fileFormat: "",
        editableNote: "",
        deliveryNote: "",
        price: 0,
        oldPrice: 0,
        badge: "",
        labels: [],
        featured: false,
        recommended: false,
        bestseller: false,
        status: "draft",
        whatsappLabel: "Buy on WhatsApp",
        customWhatsappMessage: "",
        seoTitle: "",
        seoDescription: "",
        createdAt: now,
        updatedAt: now
      };
    }
  },
  software: {
    label: "Software",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "thumbnail", label: "Thumbnail", type: "image" },
      { key: "summary", label: "Summary", type: "textarea" },
      { key: "shortDescription", label: "Short Purpose", type: "textarea" },
      { key: "fullDescription", label: "Detailed Description", type: "textarea" },
      { key: "compatibility", label: "Compatibility", type: "text" },
      { key: "versionNote", label: "Version Note", type: "text" },
      { key: "featureHighlights", label: "Feature Highlights", type: "tags" },
      { key: "setupNote", label: "Setup Note", type: "text" },
      { key: "supportNote", label: "Support Note", type: "text" },
      { key: "deliveryNote", label: "Delivery Note", type: "text" },
      { key: "price", label: "Price", type: "number" },
      { key: "oldPrice", label: "Old Price", type: "number" },
      { key: "badge", label: "Badge", type: "text" },
      { key: "featured", label: "Featured", type: "toggle" },
      { key: "status", label: "Status", type: "select", options: statusOptions },
      { key: "customWhatsappLabel", label: "WhatsApp Label", type: "text" },
      { key: "customWhatsappMessage", label: "Custom WhatsApp Message", type: "textarea" },
      { key: "seoTitle", label: "SEO Title", type: "text" },
      { key: "seoDescription", label: "SEO Description", type: "textarea" }
    ],
    create() {
      const now = new Date().toISOString();
      return {
        id: createId("software"),
        type: "software",
        category: "Software",
        title: "New Software Tool",
        slug: "new-software-tool",
        thumbnail: "",
        summary: "",
        shortDescription: "",
        fullDescription: "",
        compatibility: "",
        versionNote: "",
        featureHighlights: [],
        setupNote: "",
        supportNote: "",
        deliveryNote: "",
        price: 0,
        oldPrice: 0,
        badge: "",
        labels: [],
        featured: false,
        status: "draft",
        customWhatsappLabel: "Buy on WhatsApp",
        customWhatsappMessage: "",
        seoTitle: "",
        seoDescription: "",
        createdAt: now,
        updatedAt: now
      };
    }
  },
  aiServices: {
    label: "AI Services",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "image", label: "Icon / Image", type: "image" },
      { key: "shortDescription", label: "Short Description", type: "textarea" },
      { key: "overview", label: "Overview", type: "textarea" },
      { key: "fullDescription", label: "Full Description", type: "textarea" },
      { key: "targetAudience", label: "Target Audience", type: "textarea" },
      { key: "deliverables", label: "Deliverables", type: "tags" },
      { key: "pricingType", label: "Pricing Type", type: "text" },
      { key: "startingPrice", label: "Starting Price", type: "number" },
      { key: "customQuoteNote", label: "Custom Quote Note", type: "text" },
      { key: "ctaLabel", label: "CTA Label", type: "text" },
      { key: "customWhatsappInquiryMessage", label: "Custom WhatsApp Inquiry Message", type: "textarea" },
      { key: "featured", label: "Featured", type: "toggle" },
      { key: "popular", label: "Popular", type: "toggle" },
      { key: "order", label: "Order", type: "number" },
      { key: "status", label: "Status", type: "select", options: statusOptions },
      { key: "seoTitle", label: "SEO Title", type: "text" },
      { key: "seoDescription", label: "SEO Description", type: "textarea" }
    ],
    create() {
      const now = new Date().toISOString();
      return {
        id: createId("service"),
        type: "ai-service",
        category: "AI Services",
        title: "New AI Service",
        slug: "new-ai-service",
        icon: "",
        image: "",
        shortDescription: "",
        overview: "",
        fullDescription: "",
        targetAudience: "",
        deliverables: [],
        pricingType: "Starting from",
        startingPrice: 0,
        customQuoteNote: "",
        ctaLabel: "Inquire on WhatsApp",
        customWhatsappInquiryMessage: "",
        featured: false,
        popular: false,
        order: 99,
        status: "draft",
        seoTitle: "",
        seoDescription: "",
        createdAt: now,
        updatedAt: now
      };
    }
  },
  bundles: {
    label: "Bundles & Offers",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "slug", label: "Slug", type: "text" },
      { key: "thumbnail", label: "Thumbnail", type: "image" },
      { key: "includedItems", label: "Included Items", type: "tags" },
      { key: "shortDescription", label: "Short Description", type: "textarea" },
      { key: "fullDescription", label: "Full Description", type: "textarea" },
      { key: "currentPrice", label: "Current Price", type: "number" },
      { key: "oldPrice", label: "Old Price", type: "number" },
      { key: "promoLabel", label: "Promo Label", type: "text" },
      { key: "featured", label: "Featured", type: "toggle" },
      { key: "status", label: "Status", type: "select", options: statusOptions },
      { key: "whatsappCta", label: "WhatsApp CTA", type: "text" },
      { key: "customMessage", label: "Custom Message", type: "textarea" }
    ],
    create() {
      const now = new Date().toISOString();
      return {
        id: createId("bundle"),
        type: "bundle",
        title: "New Bundle",
        slug: "new-bundle",
        thumbnail: "",
        includedItems: [],
        shortDescription: "",
        fullDescription: "",
        currentPrice: 0,
        oldPrice: 0,
        promoLabel: "",
        featured: false,
        status: "draft",
        whatsappCta: "Buy Bundle on WhatsApp",
        customMessage: "",
        createdAt: now,
        updatedAt: now
      };
    }
  },
  mediaLibrary: {
    label: "Media Library",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "url", label: "Asset URL", type: "image" },
      { key: "alt", label: "Alt Text", type: "text" },
      { key: "group", label: "Usage Group", type: "text" }
    ],
    create() {
      return {
        id: createId("media"),
        title: "New Media Asset",
        url: "",
        alt: "",
        group: "general"
      };
    }
  },
  testimonials: {
    label: "Testimonials",
    fields: [
      { key: "clientName", label: "Client Name", type: "text" },
      { key: "role", label: "Role", type: "text" },
      { key: "reviewText", label: "Review", type: "textarea" },
      { key: "rating", label: "Rating", type: "number" },
      { key: "linkedItemCategory", label: "Linked Item / Category", type: "text" },
      { key: "avatar", label: "Avatar", type: "image" },
      { key: "featured", label: "Featured", type: "toggle" },
      { key: "order", label: "Order", type: "number" },
      { key: "status", label: "Status", type: "select", options: statusOptions }
    ],
    create() {
      return {
        id: createId("testimonial"),
        clientName: "New Client",
        role: "",
        reviewText: "",
        rating: 5,
        linkedItemCategory: "",
        avatar: "",
        featured: false,
        order: 99,
        status: "draft"
      };
    }
  },
  faqs: {
    label: "FAQs",
    fields: [
      { key: "question", label: "Question", type: "text" },
      { key: "answer", label: "Answer", type: "textarea" },
      {
        key: "category",
        label: "Category",
        type: "select",
        options: ["Orders", "Delivery", "Courses", "Software", "AI Services", "Payments", "Support"]
      },
      { key: "order", label: "Order", type: "number" },
      { key: "active", label: "Active", type: "toggle" }
    ],
    create() {
      return {
        id: createId("faq"),
        question: "New FAQ question",
        answer: "",
        category: "Orders",
        order: 99,
        active: true
      };
    }
  }
};

const objectFieldConfigs = {
  branding: [
    { key: "fullName", label: "Website Full Name", type: "text" },
    { key: "shortName", label: "Short Name", type: "text" },
    { key: "browserTitle", label: "Browser Title", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "subtitle", label: "Subtitle", type: "textarea" },
    { key: "logoText", label: "Logo Text", type: "text" },
    { key: "logoUrl", label: "Logo URL", type: "image" },
    { key: "faviconUrl", label: "Favicon URL", type: "image" },
    { key: "primaryAccent", label: "Primary Accent", type: "color" },
    { key: "secondaryAccent", label: "Secondary Accent", type: "color" },
    { key: "buttonColor", label: "Button Color", type: "color" },
    { key: "headingFont", label: "Heading Font", type: "text" },
    { key: "bodyFont", label: "Body Font", type: "text" }
  ],
  homepage: [
    { key: "topStripMessage", label: "Top Strip Message", type: "text" },
    { key: "announcementBadge", label: "Announcement Badge", type: "text" },
    { key: "heroBadgeText", label: "Hero Badge Text", type: "text" },
    { key: "heroTitle", label: "Hero Main Title", type: "textarea" },
    { key: "heroSubtitle", label: "Hero Subtitle", type: "textarea" },
    { key: "heroCta1Text", label: "Hero CTA 1 Text", type: "text" },
    { key: "heroCta1Action", label: "Hero CTA 1 Action", type: "text" },
    { key: "heroCta2Text", label: "Hero CTA 2 Text", type: "text" },
    { key: "heroCta2Action", label: "Hero CTA 2 Action", type: "text" },
    { key: "heroBackground", label: "Hero Background", type: "image" },
    { key: "finalCtaTitle", label: "Final CTA Title", type: "text" },
    { key: "finalCtaText", label: "Final CTA Text", type: "textarea" },
    { key: "sectionTitles", label: "Section Titles JSON", type: "json" }
  ],
  whatsappSettings: [
    { key: "businessWhatsAppNumber", label: "Business WhatsApp Number", type: "text" },
    { key: "defaultCountryCode", label: "Default Country Code", type: "text" },
    { key: "defaultPurchaseMessage", label: "Default Purchase Message", type: "textarea" },
    { key: "defaultInquiryMessage", label: "Default Inquiry Message", type: "textarea" },
    { key: "courseMessageTemplate", label: "Course Template", type: "textarea" },
    { key: "productMessageTemplate", label: "Product Template", type: "textarea" },
    { key: "softwareMessageTemplate", label: "Software Template", type: "textarea" },
    { key: "aiServiceInquiryTemplate", label: "AI Service Template", type: "textarea" },
    { key: "bundleMessageTemplate", label: "Bundle Template", type: "textarea" },
    { key: "floatingWhatsappText", label: "Floating WhatsApp Text", type: "text" },
    { key: "quickSupportCta", label: "Quick Support CTA", type: "text" }
  ],
  aboutPage: [
    { key: "aboutTitle", label: "About Title", type: "text" },
    { key: "aboutSubtitle", label: "About Subtitle", type: "text" },
    { key: "aboutDescription", label: "About Description", type: "textarea" },
    { key: "missionStatement", label: "Mission Statement", type: "textarea" },
    { key: "whyChooseUsPoints", label: "Why Choose Us Points", type: "tags" },
    { key: "storyBlock", label: "Story Block", type: "textarea" },
    { key: "ctaText", label: "CTA Text", type: "text" }
  ],
  contactPage: [
    { key: "contactTitle", label: "Contact Title", type: "text" },
    { key: "contactDescription", label: "Contact Description", type: "textarea" },
    { key: "supportEmail", label: "Support Email", type: "text" },
    { key: "businessEmail", label: "Business Email", type: "text" },
    { key: "whatsappNumber", label: "WhatsApp Number", type: "text" },
    { key: "socialLinks", label: "Social Links JSON", type: "json" },
    { key: "supportNote", label: "Support Note", type: "textarea" }
  ],
  footer: [
    { key: "footerLogo", label: "Footer Logo", type: "image" },
    { key: "footerDescription", label: "Footer Description", type: "textarea" },
    { key: "quickLinks", label: "Quick Links JSON", type: "json" },
    { key: "categoryLinks", label: "Category Links JSON", type: "json" },
    { key: "supportEmail", label: "Support Email", type: "text" },
    { key: "whatsappContact", label: "WhatsApp Contact", type: "text" },
    { key: "copyright", label: "Copyright", type: "text" },
    { key: "socialLinks", label: "Social Links JSON", type: "json" }
  ],
  seoSettings: [
    { key: "homepageMetaTitle", label: "Homepage Meta Title", type: "text" },
    { key: "homepageMetaDescription", label: "Homepage Meta Description", type: "textarea" },
    { key: "defaultSiteTitle", label: "Default Site Title", type: "text" },
    { key: "socialShareText", label: "Social Share Text", type: "textarea" }
  ],
  generalSettings: [
    { key: "siteName", label: "Site Name", type: "text" },
    { key: "adminEmail", label: "Admin Email", type: "text" },
    { key: "supportEmail", label: "Support Email", type: "text" },
    { key: "currencyLabel", label: "Currency Label", type: "text" },
    { key: "defaultButtonLabels", label: "Default Button Labels JSON", type: "json" },
    { key: "contactLabels", label: "Contact Labels JSON", type: "json" },
    { key: "websiteStatus", label: "Website Status", type: "text" }
  ],
  maintenanceMode: [
    { key: "enabled", label: "Enable Maintenance Mode", type: "toggle" },
    { key: "maintenanceText", label: "Maintenance Text", type: "textarea" },
    { key: "temporarySupportNote", label: "Temporary Support Note", type: "text" }
  ],
  adminProfile: [
    { key: "adminName", label: "Admin Name", type: "text" },
    { key: "email", label: "Email", type: "text" },
    { key: "profileImage", label: "Profile Image", type: "image" }
  ]
};

const parseTagString = (value) =>
  value
    .split("\n")
    .join(",")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

const stringifyValue = (value) => {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "object" && value !== null) return JSON.stringify(value, null, 2);
  if (value === undefined || value === null) return "";
  return String(value);
};

const setNestedValue = (object, path, value) => {
  const segments = path.split(".");
  const next = typeof structuredClone === "function" ? structuredClone(object) : JSON.parse(JSON.stringify(object));
  let current = next;
  segments.forEach((segment, index) => {
    if (index === segments.length - 1) {
      current[segment] = value;
    } else {
      current[segment] = current[segment] ?? {};
      current = current[segment];
    }
  });
  return next;
};

const getNestedValue = (object, path) => {
  return path.split(".").reduce((acc, key) => acc?.[key], object);
};

function toCloned(value) {
  return typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
}

function StatusToast({ status }) {
  if (!status) return null;
  return <div className={`admin-toast ${status.type}`}>{status.message}</div>;
}

function AdminHeader({ title, description, onSave, saving, onPreview }) {
  return (
    <div className="admin-header">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="inline-actions">
        {onPreview ? (
          <button className="button button-secondary" onClick={onPreview}>
            <Eye size={16} />
            Preview Site
          </button>
        ) : null}
        <button className="button button-primary" onClick={onSave} disabled={saving}>
          <Save size={16} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

function Sidebar({ activeModule, setActiveModule, siteContent }) {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-top">
        <div className="brand admin-brand">
          <span className="brand-mark">X</span>
          <span>
            <strong>{siteContent.branding.fullName}</strong>
            <small>Control Center</small>
          </span>
        </div>
      </div>
      <div className="admin-nav">
        {modules.map((module) => {
          const Icon = moduleIcons[module.key] || LayoutDashboard;
          return (
            <button
              key={module.key}
              className={`admin-nav-item ${activeModule === module.key ? "active" : ""}`}
              onClick={() => setActiveModule(module.key)}
            >
              <Icon size={16} />
              <span>{module.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

function StatCard({ label, value, helper }) {
  return (
    <div className="admin-stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{helper}</small>
    </div>
  );
}

function Dashboard({ data }) {
  const recentItems = [
    ...data.courses,
    ...data.digitalProducts,
    ...data.software,
    ...data.aiServices,
    ...data.bundles
  ]
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 5);

  return (
    <div className="admin-stack">
      <div className="admin-stats-grid">
        <StatCard label="Courses" value={data.courses.length} helper="Total managed courses" />
        <StatCard label="Digital Products" value={data.digitalProducts.length} helper="Products in catalog" />
        <StatCard label="Software" value={data.software.length} helper="Software tools listed" />
        <StatCard label="AI Services" value={data.aiServices.length} helper="Service offers available" />
        <StatCard label="Categories" value={data.categories.length} helper="Marketplace categories" />
        <StatCard label="FAQs" value={data.faqs.length} helper="Customer support entries" />
        <StatCard label="Testimonials" value={data.testimonials.length} helper="Proof and social trust" />
        <StatCard label="Bundles" value={data.bundles.length} helper="Offer bundles" />
      </div>

      <div className="admin-two-column">
        <div className="admin-panel-card">
          <h3>Recent Content Changes</h3>
          <div className="timeline-list">
            {(data.activity || []).slice(0, 8).map((item) => (
              <div key={item.id} className="timeline-item">
                <strong>{item.message}</strong>
                <span>{new Date(item.timestamp).toLocaleString()}</span>
                <small>{item.actor}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-panel-card">
          <h3>Recently Updated Items</h3>
          <div className="timeline-list">
            {recentItems.map((item) => (
              <div key={item.id} className="timeline-item">
                <strong>{item.title}</strong>
                <span>{item.category || item.type}</span>
                <small>{item.status}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-panel-card">
        <h3>Homepage Status Summary</h3>
        <div className="chips-wrap">
          {data.homepage.sections.map((section) => (
            <span key={section.id} className={`status-chip ${section.enabled ? "published" : "hidden"}`}>
              {section.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ field, value, onChange }) {
  const inputId = `field-${field.key}`;

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };

  let control = null;

  switch (field.type) {
    case "textarea":
      control = (
        <textarea id={inputId} value={value || ""} onChange={(e) => onChange(e.target.value)} rows={5} />
      );
      break;
    case "number":
      control = (
        <input
          id={inputId}
          type="number"
          value={value ?? 0}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      );
      break;
    case "select":
      control = (
        <select id={inputId} value={value || field.options?.[0]} onChange={(e) => onChange(e.target.value)}>
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
      break;
    case "toggle":
      control = (
        <label className="toggle">
          <input
            id={inputId}
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => onChange(e.target.checked)}
          />
          <span>{value ? "Enabled" : "Disabled"}</span>
        </label>
      );
      break;
    case "tags":
      control = (
        <textarea
          id={inputId}
          rows={4}
          value={Array.isArray(value) ? value.join(", ") : ""}
          onChange={(e) => onChange(parseTagString(e.target.value))}
          placeholder="Separate values with commas"
        />
      );
      break;
    case "json":
      control = (
        <textarea
          id={inputId}
          rows={6}
          value={typeof value === "string" ? value : JSON.stringify(value ?? {}, null, 2)}
          onChange={(e) => {
            try {
              onChange(JSON.parse(e.target.value));
            } catch {
              onChange(e.target.value);
            }
          }}
        />
      );
      break;
    case "image":
      control = (
        <div className="image-field">
          <input id={inputId} type="text" value={value || ""} onChange={(e) => onChange(e.target.value)} />
          <input type="file" accept="image/*" onChange={handleFile} />
          {value ? <img src={value} alt={field.label} className="field-image-preview" /> : null}
        </div>
      );
      break;
    case "color":
      control = (
        <div className="color-field">
          <input id={inputId} type="color" value={value || "#00d9ff"} onChange={(e) => onChange(e.target.value)} />
          <input type="text" value={value || ""} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
      break;
    default:
      control = <input id={inputId} type="text" value={value || ""} onChange={(e) => onChange(e.target.value)} />;
  }

  return (
    <label className="admin-field" htmlFor={inputId}>
      <span>{field.label}</span>
      {control}
    </label>
  );
}

function ObjectEditor({ title, description, fields, value, onChange, onSave, saving, onPreview }) {
  return (
    <div className="admin-stack">
      <AdminHeader title={title} description={description} onSave={onSave} saving={saving} onPreview={onPreview} />
      <div className="admin-panel-card form-grid">
        {fields.map((field) => (
          <Field
            key={field.key}
            field={field}
            value={getNestedValue(value, field.key)}
            onChange={(nextValue) => onChange(setNestedValue(value, field.key, nextValue))}
          />
        ))}
      </div>
    </div>
  );
}

function CollectionManager({
  moduleKey,
  data,
  updateData,
  onSave,
  saving,
  onPreview
}) {
  const config = fieldGroups[moduleKey];
  const items = data[moduleKey] || [];
  const [selectedId, setSelectedId] = useState(items[0]?.id || null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = stringifyValue(item.title || item.clientName || item.question || item.group)
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" ||
        item.status === statusFilter ||
        (statusFilter === "published" && item.active === true);
      return matchesSearch && matchesStatus;
    });
  }, [items, searchTerm, statusFilter]);

  const selectedItem =
    items.find((item) => item.id === selectedId) || items[0] || null;

  const setCollection = (nextItems) => updateData({ ...data, [moduleKey]: nextItems });

  const updateSelectedItem = (nextItem) => {
    const nextItems = items.map((item) =>
      item.id === nextItem.id ? { ...nextItem, updatedAt: new Date().toISOString() } : item
    );
    setCollection(nextItems);
  };

  const addItem = () => {
    const nextItem = config.create();
    const nextItems = [nextItem, ...items];
    setCollection(nextItems);
    setSelectedId(nextItem.id);
  };

  const duplicateItem = (item) => {
    const nextItem = {
      ...toCloned(item),
      id: createId("copy"),
      slug: item.slug ? `${item.slug}-copy` : undefined,
      title: item.title ? `${item.title} Copy` : undefined,
      clientName: item.clientName ? `${item.clientName} Copy` : undefined,
      question: item.question ? `${item.question} Copy` : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setCollection([nextItem, ...items]);
    setSelectedId(nextItem.id);
  };

  const deleteItem = (id) => {
    const target = items.find((item) => item.id === id);
    if (!target) return;
    if (!window.confirm(`Delete "${target.title || target.clientName || target.question}"?`)) return;
    const nextItems = items.filter((item) => item.id !== id);
    setCollection(nextItems);
    setSelectedId(nextItems[0]?.id || null);
  };

  const moveItem = (id, direction) => {
    const index = items.findIndex((item) => item.id === id);
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || targetIndex < 0 || targetIndex >= items.length) return;
    const nextItems = [...items];
    [nextItems[index], nextItems[targetIndex]] = [nextItems[targetIndex], nextItems[index]];
    setCollection(nextItems);
  };

  return (
    <div className="admin-stack">
      <AdminHeader
        title={config.label}
        description={`Manage ${config.label.toLowerCase()} with add, edit, duplicate, hide, and publish controls.`}
        onSave={onSave}
        saving={saving}
        onPreview={onPreview}
      />

      <div className="admin-workspace">
        <div className="admin-panel-card list-panel">
          <div className="list-toolbar">
            <div className="search-shell">
              <Search size={14} />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${config.label.toLowerCase()}`}
              />
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All status</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="hidden">Hidden / Inactive</option>
            </select>
          </div>

          <button className="button button-primary wide" onClick={addItem}>
            <Plus size={16} />
            Add New
          </button>

          <div className="collection-list">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                className={`collection-item ${selectedItem?.id === item.id ? "active" : ""}`}
                onClick={() => setSelectedId(item.id)}
              >
                <div>
                  <strong>{item.title || item.clientName || item.question || item.group}</strong>
                  <small>{item.status || (item.active ? "published" : "hidden")}</small>
                </div>
                <div className="inline-icon-actions">
                  <span className="icon-action" onClick={(e) => { e.stopPropagation(); moveItem(item.id, "up"); }}>
                    <ArrowUp size={14} />
                  </span>
                  <span className="icon-action" onClick={(e) => { e.stopPropagation(); moveItem(item.id, "down"); }}>
                    <ArrowDown size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="admin-panel-card editor-panel">
          {selectedItem ? (
            <>
              <div className="editor-header-row">
                <div>
                  <h3>{selectedItem.title || selectedItem.clientName || selectedItem.question || "Editor"}</h3>
                  <small>ID: {selectedItem.id}</small>
                </div>
                <div className="inline-actions">
                  <button className="button button-secondary" onClick={() => duplicateItem(selectedItem)}>
                    <Copy size={16} />
                    Duplicate
                  </button>
                  <button className="button button-secondary danger" onClick={() => deleteItem(selectedItem.id)}>
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>

              <div className="form-grid">
                {config.fields.map((field) => (
                  <Field
                    key={field.key}
                    field={field}
                    value={selectedItem[field.key]}
                    onChange={(nextValue) => updateSelectedItem({ ...selectedItem, [field.key]: nextValue })}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <Sparkles size={20} />
              <h3>No items yet</h3>
              <p>Add your first record to start managing this module.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionManager({ data, updateData, onSave, saving, onPreview }) {
  const sections = data.homepage.sections || [];
  const [selectedId, setSelectedId] = useState(sections[0]?.id || null);
  const selectedSection = sections.find((section) => section.id === selectedId) || sections[0] || null;

  const setSections = (nextSections) =>
    updateData({
      ...data,
      homepage: {
        ...data.homepage,
        sections: nextSections.map((section, index) => ({ ...section, order: index + 1 }))
      }
    });

  const updateSection = (nextSection) => {
    const nextSections = sections.map((section) => (section.id === nextSection.id ? nextSection : section));
    setSections(nextSections);
  };

  const addSection = () => {
    const next = {
      id: createId("section"),
      type: "custom-content-block",
      label: "Custom Section",
      title: "Custom Section",
      subtitle: "Custom content block",
      enabled: true,
      showInNavbar: false,
      order: sections.length + 1,
      ctaText: "Learn More",
      ctaLink: "/",
      backgroundVariant: "default",
      customContent: "Add your custom content here."
    };
    setSections([...sections, next]);
    setSelectedId(next.id);
  };

  const duplicateSection = (section) => {
    const next = {
      ...toCloned(section),
      id: createId("section"),
      label: `${section.label} Copy`,
      order: sections.length + 1
    };
    setSections([...sections, next]);
    setSelectedId(next.id);
  };

  const deleteSection = (id) => {
    if (!window.confirm("Delete this section?")) return;
    const nextSections = sections.filter((section) => section.id !== id);
    setSections(nextSections);
    setSelectedId(nextSections[0]?.id || null);
  };

  const moveSection = (id, direction) => {
    const index = sections.findIndex((section) => section.id === id);
    const nextIndex = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || nextIndex < 0 || nextIndex >= sections.length) return;
    const nextSections = [...sections];
    [nextSections[index], nextSections[nextIndex]] = [nextSections[nextIndex], nextSections[index]];
    setSections(nextSections);
  };

  return (
    <div className="admin-stack">
      <AdminHeader
        title="Section Manager"
        description="Add, duplicate, hide, reorder, and customize homepage sections without editing code."
        onSave={onSave}
        saving={saving}
        onPreview={onPreview}
      />

      <div className="admin-workspace">
        <div className="admin-panel-card list-panel">
          <button className="button button-primary wide" onClick={addSection}>
            <Plus size={16} />
            Add Section
          </button>

          <div className="collection-list">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`collection-item ${selectedSection?.id === section.id ? "active" : ""}`}
                onClick={() => setSelectedId(section.id)}
              >
                <div>
                  <strong>{section.label}</strong>
                  <small>{section.type}</small>
                </div>
                <div className="inline-icon-actions">
                  <span className="icon-action" onClick={(e) => { e.stopPropagation(); moveSection(section.id, "up"); }}>
                    <ArrowUp size={14} />
                  </span>
                  <span className="icon-action" onClick={(e) => { e.stopPropagation(); moveSection(section.id, "down"); }}>
                    <ArrowDown size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="admin-panel-card editor-panel">
          {selectedSection ? (
            <>
              <div className="editor-header-row">
                <div>
                  <h3>{selectedSection.label}</h3>
                  <small>{selectedSection.type}</small>
                </div>
                <div className="inline-actions">
                  <button className="button button-secondary" onClick={() => duplicateSection(selectedSection)}>
                    <Copy size={16} />
                    Duplicate
                  </button>
                  <button className="button button-secondary danger" onClick={() => deleteSection(selectedSection.id)}>
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>

              <div className="form-grid">
                <Field
                  field={{ key: "label", label: "Section Label", type: "text" }}
                  value={selectedSection.label}
                  onChange={(value) => updateSection({ ...selectedSection, label: value })}
                />
                <Field
                  field={{ key: "type", label: "Section Type", type: "select", options: sectionTypes }}
                  value={selectedSection.type}
                  onChange={(value) => updateSection({ ...selectedSection, type: value })}
                />
                <Field
                  field={{ key: "title", label: "Title", type: "text" }}
                  value={selectedSection.title}
                  onChange={(value) => updateSection({ ...selectedSection, title: value })}
                />
                <Field
                  field={{ key: "subtitle", label: "Subtitle", type: "textarea" }}
                  value={selectedSection.subtitle}
                  onChange={(value) => updateSection({ ...selectedSection, subtitle: value })}
                />
                <Field
                  field={{ key: "ctaText", label: "CTA Text", type: "text" }}
                  value={selectedSection.ctaText}
                  onChange={(value) => updateSection({ ...selectedSection, ctaText: value })}
                />
                <Field
                  field={{ key: "ctaLink", label: "CTA Link", type: "text" }}
                  value={selectedSection.ctaLink}
                  onChange={(value) => updateSection({ ...selectedSection, ctaLink: value })}
                />
                <Field
                  field={{ key: "backgroundVariant", label: "Background Variant", type: "select", options: ["default", "glow", "glass"] }}
                  value={selectedSection.backgroundVariant}
                  onChange={(value) => updateSection({ ...selectedSection, backgroundVariant: value })}
                />
                <Field
                  field={{ key: "enabled", label: "Visible on Homepage", type: "toggle" }}
                  value={selectedSection.enabled}
                  onChange={(value) => updateSection({ ...selectedSection, enabled: value })}
                />
                <Field
                  field={{ key: "showInNavbar", label: "Show In Navbar", type: "toggle" }}
                  value={selectedSection.showInNavbar}
                  onChange={(value) => updateSection({ ...selectedSection, showInNavbar: value })}
                />
                <Field
                  field={{ key: "customContent", label: "Custom Content", type: "textarea" }}
                  value={selectedSection.customContent}
                  onChange={(value) => updateSection({ ...selectedSection, customContent: value })}
                />
              </div>
            </>
          ) : (
            <div className="empty-state">
              <Sparkles size={20} />
              <h3>No sections yet</h3>
              <p>Add a section to begin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel({
  siteContent,
  setSiteContent,
  onSave,
  saving,
  saveStatus,
  user,
  onLogout
}) {
  const [activeModule, setActiveModule] = useState("dashboard");
  const data = siteContent || cloneDefaultContent();

  const updateData = (nextData) => setSiteContent(nextData);

  const previewSite = () => window.open("/", "_blank");

  const saveWithLog = async () => {
    const actor = user?.email || user?.user_metadata?.full_name || "Admin";
    const loggedData = {
      ...data,
      activity: [
        {
          id: createId("activity"),
          message: `Updated ${modules.find((item) => item.key === activeModule)?.label || "content"}`,
          timestamp: new Date().toISOString(),
          actor
        },
        ...(data.activity || [])
      ].slice(0, 20)
    };
    updateData(loggedData);
    try {
      await onSave(loggedData);
    } catch (error) {
      console.error(error);
    }
  };

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard data={data} />;
      case "sections":
        return (
          <SectionManager
            data={data}
            updateData={updateData}
            onSave={saveWithLog}
            saving={saving}
            onPreview={previewSite}
          />
        );
      case "logout":
        return (
          <div className="admin-stack">
            <AdminHeader
              title="Logout"
              description="End the current admin session."
              onSave={onLogout}
              saving={false}
              onPreview={previewSite}
            />
            <div className="admin-panel-card">
              <button className="button button-secondary danger" onClick={onLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        );
      default:
        if (fieldGroups[activeModule]) {
          return (
            <CollectionManager
              moduleKey={activeModule}
              data={data}
              updateData={updateData}
              onSave={saveWithLog}
              saving={saving}
              onPreview={previewSite}
            />
          );
        }

        if (objectFieldConfigs[activeModule]) {
          return (
            <ObjectEditor
              title={modules.find((item) => item.key === activeModule)?.label || activeModule}
              description="Edit this module and save when ready."
              fields={objectFieldConfigs[activeModule]}
              value={data[activeModule]}
              onChange={(nextObject) => updateData({ ...data, [activeModule]: nextObject })}
              onSave={saveWithLog}
              saving={saving}
              onPreview={previewSite}
            />
          );
        }

        return null;
    }
  };

  return (
    <div className="admin-shell">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} siteContent={data} />
      <div className="admin-main">
        <div className="admin-topbar">
          <div>
            <strong>{user?.email || "Admin"}</strong>
            <small>Authorized administrator</small>
          </div>
          <StatusToast status={saveStatus} />
        </div>
        <div className="admin-content">{renderModule()}</div>
      </div>
    </div>
  );
}