import React, { useMemo } from "react";
import { Link, NavLink, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Box,
  Bot,
  BrainCircuit,
  ChevronRight,
  CircleHelp,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  MessageCircleMore,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X
} from "lucide-react";
import { buildWhatsAppLink, formatPrice, getPrimaryCtaLabel } from "../lib/whatsapp";

const sectionIcons = {
  Courses: GraduationCap,
  "Digital Products": Box,
  Software: Layers3,
  "AI Services": Bot
};

const formatNumber = (value) => {
  if (value === null || value === undefined || value === "") return "";
  return String(value);
};

const getPublishedItems = (siteContent) => [
  ...(siteContent.courses || []),
  ...(siteContent.digitalProducts || []),
  ...(siteContent.software || []),
  ...(siteContent.aiServices || []),
  ...(siteContent.bundles || [])
].filter((item) => item.status === "published");

function Logo({ siteContent }) {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">X</span>
      <span>
        <strong>{siteContent.branding.fullName}</strong>
        <small>{siteContent.branding.tagline}</small>
      </span>
    </Link>
  );
}

function TopStrip({ siteContent }) {
  return (
    <div className="top-strip">
      <div className="container top-strip-inner">
        <span>{siteContent.homepage.topStripMessage}</span>
        <a
          href={`https://wa.me/${siteContent.whatsappSettings.businessWhatsAppNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          Quick support
        </a>
      </div>
    </div>
  );
}

function Navbar({ siteContent }) {
  const [open, setOpen] = React.useState(false);

  const links = [
    { label: "Home", to: "/" },
    { label: "Categories", to: "/marketplace" },
    { label: "Courses", to: "/courses" },
    { label: "Digital Products", to: "/digital-products" },
    { label: "Software", to: "/software" },
    { label: "AI Services", to: "/ai-services" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" }
  ];

  return (
    <header className="navbar-shell">
      <div className="container navbar">
        <Logo siteContent={siteContent} />
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <Link to="/marketplace" className="icon-button" aria-label="Search marketplace">
            <Search size={16} />
          </Link>
          <a
            className="button button-primary nav-whatsapp"
            href={`https://wa.me/${siteContent.whatsappSettings.businessWhatsAppNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <button className="icon-button mobile-nav-toggle" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer({ siteContent }) {
  const footer = siteContent.footer;

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-card">
          <Logo siteContent={siteContent} />
          <p>{footer.footerDescription}</p>
          <div className="inline-pills">
            <span>{siteContent.branding.tagline}</span>
            <span>{siteContent.generalSettings.websiteStatus}</span>
          </div>
        </div>

        <div className="footer-card">
          <h4>Quick Links</h4>
          <div className="footer-links">
            {footer.quickLinks.map((link) => (
              <Link key={link.id} to={link.url}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-card">
          <h4>Categories</h4>
          <div className="footer-links">
            {footer.categoryLinks.map((link) => (
              <Link key={link.id} to={link.url}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-card">
          <h4>Contact</h4>
          <div className="footer-links">
            <a href={`mailto:${footer.supportEmail}`}>{footer.supportEmail}</a>
            <a
              href={`https://wa.me/${footer.whatsappContact}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            {footer.socialLinks.map((link) => (
              <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">{footer.copyright}</div>
    </footer>
  );
}

function WhatsAppFloat({ siteContent }) {
  return (
    <a
      href={`https://wa.me/${siteContent.whatsappSettings.businessWhatsAppNumber}`}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-float"
    >
      <MessageCircleMore size={18} />
      <span>{siteContent.whatsappSettings.floatingWhatsappText}</span>
    </a>
  );
}

function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <section className="page-header section">
      <div className="container">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        <p>{description}</p>
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
    </section>
  );
}

function FeatureList({ items }) {
  return (
    <div className="feature-list">
      {items.map((item) => (
        <div key={item} className="feature-item">
          <BadgeCheck size={16} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function ItemCard({ item, siteContent }) {
  const image = item.thumbnail || item.image || item.icon;
  const detailPath = `/item/${item.type}/${item.slug}`;

  return (
    <article className="item-card">
      {image ? (
        <div className="item-image" style={{ backgroundImage: `url(${image})` }} />
      ) : (
        <div className="item-image fallback">
          <Sparkles size={24} />
        </div>
      )}
      <div className="item-body">
        <div className="card-topline">
          <span>{item.category || item.type}</span>
          <span className="pill">{item.badge || item.promoLabel || item.pricingType || "Premium"}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.shortDescription || item.summary || item.overview || item.fullDescription}</p>
        <div className="meta-row">
          {item.level ? <span>{item.level}</span> : null}
          {item.duration ? <span>{item.duration}</span> : null}
          {item.modulesCount ? <span>{item.modulesCount} modules</span> : null}
        </div>
        <div className="card-footer">
          <div>
            <strong>{formatPrice(item)}</strong>
            {item.oldPrice ? <small>${item.oldPrice}</small> : null}
          </div>
          <div className="inline-actions">
            <Link className="button button-secondary" to={detailPath}>
              View
            </Link>
            <a
              className="button button-primary"
              href={buildWhatsAppLink({ item, siteContent })}
              target="_blank"
              rel="noreferrer"
            >
              {getPrimaryCtaLabel(item, siteContent)}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ category }) {
  const Icon = sectionIcons[category.title] || Sparkles;
  return (
    <Link to={`/${category.slug}`} className="category-card">
      <div className="category-icon">
        <Icon size={22} />
      </div>
      <h3>{category.title}</h3>
      <p>{category.description}</p>
      <span className="text-link">
        Explore <ChevronRight size={16} />
      </span>
    </Link>
  );
}

function HomeHero({ siteContent }) {
  const hero = siteContent.homepage;
  return (
    <section
      className="hero section"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(5,8,22,.3), rgba(5,8,22,1)), url(${hero.heroBackground})`
      }}
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-badge">{hero.heroBadgeText}</span>
          <h1>{hero.heroTitle}</h1>
          <p>{hero.heroSubtitle}</p>
          <div className="hero-actions">
            <Link to={hero.heroCta1Action} className="button button-primary">
              {hero.heroCta1Text}
            </Link>
            <Link to={hero.heroCta2Action} className="button button-secondary">
              {hero.heroCta2Text}
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>{siteContent.courses.length}+</strong>
              <span>Learning assets</span>
            </div>
            <div>
              <strong>{siteContent.digitalProducts.length + siteContent.software.length}+</strong>
              <span>Digital solutions</span>
            </div>
            <div>
              <strong>{siteContent.aiServices.length}+</strong>
              <span>AI service offers</span>
            </div>
          </div>
        </div>
        <div className="hero-panel">
          <div className="glass-card">
            <span className="eyebrow">{siteContent.homepage.announcementBadge}</span>
            <h3>{siteContent.branding.tagline}</h3>
            <p>{siteContent.branding.subtitle}</p>
            <FeatureList
              items={[
                "No public login required",
                "Direct WhatsApp ordering",
                "Premium dark UI marketplace",
                "Admin-managed sections and content"
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoSteps() {
  const steps = [
    "Browse the marketplace",
    "Select your course, product, software, or service",
    "Click the WhatsApp order or inquiry button",
    "Receive payment and delivery guidance directly"
  ];

  return (
    <div className="steps-grid">
      {steps.map((step, index) => (
        <div key={step} className="glass-card step-card">
          <span className="step-number">0{index + 1}</span>
          <h3>{step}</h3>
        </div>
      ))}
    </div>
  );
}

function WhyChoose() {
  const points = [
    "No login required",
    "Easy WhatsApp ordering",
    "Premium curated digital offerings",
    "Fast support",
    "Professional product structure",
    "Modern learning and business tools in one place"
  ];

  return <FeatureList items={points} />;
}

function Testimonials({ siteContent }) {
  const testimonials = (siteContent.testimonials || [])
    .filter((item) => item.status === "published")
    .sort((a, b) => a.order - b.order);

  return (
    <div className="testimonial-grid" id="testimonials">
      {testimonials.map((item) => (
        <div key={item.id} className="testimonial-card">
          <div className="rating-row">
            {Array.from({ length: item.rating || 5 }).map((_, idx) => (
              <Star key={idx} size={14} fill="currentColor" />
            ))}
          </div>
          <p>“{item.reviewText}”</p>
          <div className="testimonial-meta">
            <strong>{item.clientName}</strong>
            <span>{item.role}</span>
            <small>{item.linkedItemCategory}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

function FAQPreview({ siteContent, limit = 3 }) {
  const faqs = (siteContent.faqs || [])
    .filter((item) => item.active)
    .sort((a, b) => a.order - b.order)
    .slice(0, limit);

  return (
    <div className="faq-list">
      {faqs.map((item) => (
        <details key={item.id} className="faq-item">
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

function SectionShell({ section, children }) {
  return (
    <section
      className={`section ${section.backgroundVariant === "glow" ? "section-glow" : ""} ${
        section.backgroundVariant === "glass" ? "section-glass" : ""
      }`}
      id={section.id}
    >
      <div className="container">
        {section.type !== "hero" ? (
          <div className="section-heading">
            <div>
              <span className="eyebrow">{section.label}</span>
              <h2>{section.title}</h2>
              <p>{section.subtitle}</p>
            </div>
            {section.ctaLink ? (
              <Link to={section.ctaLink} className="text-link">
                {section.ctaText || "Explore"} <ArrowRight size={16} />
              </Link>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

function renderSection(section, siteContent) {
  if (!section.enabled) return null;

  switch (section.type) {
    case "hero":
      return <HomeHero siteContent={siteContent} />;
    case "category-grid":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="category-grid">
            {siteContent.categories
              .filter((category) => category.active)
              .sort((a, b) => a.order - b.order)
              .map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
          </div>
        </SectionShell>
      );
    case "featured-items":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="card-grid">
            {getPublishedItems(siteContent)
              .filter((item) => item.featured)
              .slice(0, 4)
              .map((item) => (
                <ItemCard key={item.id} item={item} siteContent={siteContent} />
              ))}
          </div>
        </SectionShell>
      );
    case "course-listing":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="card-grid">
            {siteContent.courses
              .filter((item) => item.status === "published")
              .slice(0, 3)
              .map((item) => (
                <ItemCard key={item.id} item={item} siteContent={siteContent} />
              ))}
          </div>
        </SectionShell>
      );
    case "product-listing":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="card-grid">
            {siteContent.digitalProducts
              .filter((item) => item.status === "published")
              .slice(0, 3)
              .map((item) => (
                <ItemCard key={item.id} item={item} siteContent={siteContent} />
              ))}
          </div>
        </SectionShell>
      );
    case "software-listing":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="card-grid">
            {siteContent.software
              .filter((item) => item.status === "published")
              .slice(0, 3)
              .map((item) => (
                <ItemCard key={item.id} item={item} siteContent={siteContent} />
              ))}
          </div>
        </SectionShell>
      );
    case "ai-services-listing":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="card-grid">
            {siteContent.aiServices
              .filter((item) => item.status === "published")
              .slice(0, 3)
              .map((item) => (
                <ItemCard key={item.id} item={item} siteContent={siteContent} />
              ))}
          </div>
        </SectionShell>
      );
    case "bundle-section":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="card-grid">
            {siteContent.bundles
              .filter((item) => item.status === "published")
              .slice(0, 3)
              .map((item) => (
                <ItemCard key={item.id} item={item} siteContent={siteContent} />
              ))}
          </div>
        </SectionShell>
      );
    case "trust-block":
      return (
        <SectionShell key={section.id} section={section}>
          <InfoSteps />
        </SectionShell>
      );
    case "about-preview":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="two-column">
            <div className="glass-card">
              <h3>{siteContent.aboutPage.aboutTitle}</h3>
              <p>{siteContent.aboutPage.aboutDescription}</p>
              <FeatureList items={siteContent.aboutPage.whyChooseUsPoints || []} />
            </div>
            <div className="glass-card">
              <h3>Why clients choose us</h3>
              <WhyChoose />
            </div>
          </div>
        </SectionShell>
      );
    case "testimonials":
      return (
        <SectionShell key={section.id} section={section}>
          <Testimonials siteContent={siteContent} />
        </SectionShell>
      );
    case "faqs":
      return (
        <SectionShell key={section.id} section={section}>
          <FAQPreview siteContent={siteContent} />
        </SectionShell>
      );
    case "cta-banner":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="cta-banner" id="whatsapp">
            <div>
              <h3>{siteContent.homepage.finalCtaTitle}</h3>
              <p>{siteContent.homepage.finalCtaText}</p>
            </div>
            <a
              className="button button-primary"
              href={`https://wa.me/${siteContent.whatsappSettings.businessWhatsAppNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </SectionShell>
      );
    case "custom-content-block":
      return (
        <SectionShell key={section.id} section={section}>
          <div className="glass-card">
            <p>{section.customContent || "Add custom content from the admin section manager."}</p>
          </div>
        </SectionShell>
      );
    default:
      return null;
  }
}

export function SiteShell({ siteContent, children }) {
  return (
    <>
      <TopStrip siteContent={siteContent} />
      <Navbar siteContent={siteContent} />
      <main>{children}</main>
      <Footer siteContent={siteContent} />
      <WhatsAppFloat siteContent={siteContent} />
    </>
  );
}

export function HomePage({ siteContent }) {
  const sections = [...(siteContent.homepage.sections || [])].sort((a, b) => a.order - b.order);
  return <>{sections.map((section) => <React.Fragment key={section.id}>{renderSection(section, siteContent)}</React.Fragment>)}</>;
}

function ListingPage({ siteContent, title, description, items, eyebrow }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <section className="section">
        <div className="container card-grid">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} siteContent={siteContent} />
          ))}
        </div>
      </section>
    </>
  );
}

export function MarketplacePage({ siteContent }) {
  const items = useMemo(() => getPublishedItems(siteContent), [siteContent]);

  return (
    <>
      <PageHeader
        eyebrow="Marketplace"
        title="Premium Digital Marketplace"
        description="Browse courses, digital products, software tools, AI services, and bundle offers."
        actions={
          <>
            <Link className="button button-primary" to="/courses">
              Explore Courses
            </Link>
            <Link className="button button-secondary" to="/ai-services">
              Explore AI Services
            </Link>
          </>
        }
      />
      <section className="section">
        <div className="container">
          <div className="category-grid compact">
            {siteContent.categories
              .filter((category) => category.active)
              .sort((a, b) => a.order - b.order)
              .map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
          </div>
        </div>
      </section>
      <section className="section section-glow">
        <div className="container card-grid">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} siteContent={siteContent} />
          ))}
        </div>
      </section>
    </>
  );
}

export function CoursesPage({ siteContent }) {
  return (
    <ListingPage
      siteContent={siteContent}
      eyebrow="Courses"
      title="Premium Courses"
      description="Learning-first programs built for creators, freelancers, and modern businesses."
      items={siteContent.courses.filter((item) => item.status === "published")}
    />
  );
}

export function ProductsPage({ siteContent }) {
  return (
    <ListingPage
      siteContent={siteContent}
      eyebrow="Digital Products"
      title="Digital Products"
      description="Templates, kits, guides, packs, and premium digital assets ready for action."
      items={siteContent.digitalProducts.filter((item) => item.status === "published")}
    />
  );
}

export function SoftwarePage({ siteContent }) {
  return (
    <ListingPage
      siteContent={siteContent}
      eyebrow="Software"
      title="Software Tools"
      description="Smart digital systems and mini tools built to improve workflow clarity and speed."
      items={siteContent.software.filter((item) => item.status === "published")}
    />
  );
}

export function AIServicesPage({ siteContent }) {
  return (
    <ListingPage
      siteContent={siteContent}
      eyebrow="AI Services"
      title="AI Services"
      description="AI-powered support, setup, guidance, and implementation help."
      items={siteContent.aiServices.filter((item) => item.status === "published")}
    />
  );
}

export function AboutPage({ siteContent }) {
  const about = siteContent.aboutPage;
  return (
    <>
      <PageHeader eyebrow="About" title={about.aboutTitle} description={about.aboutSubtitle} />
      <section className="section">
        <div className="container two-column">
          <div className="glass-card">
            <h3>Our story</h3>
            <p>{about.aboutDescription}</p>
            <p>{about.storyBlock}</p>
          </div>
          <div className="glass-card">
            <h3>Mission</h3>
            <p>{about.missionStatement}</p>
            <FeatureList items={about.whyChooseUsPoints || []} />
          </div>
        </div>
      </section>
    </>
  );
}

export function FAQPage({ siteContent }) {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Everything you need to know about ordering, delivery, support, and service inquiries."
      />
      <section className="section">
        <div className="container">
          <FAQPreview siteContent={siteContent} limit={siteContent.faqs.length} />
        </div>
      </section>
    </>
  );
}

export function ContactPage({ siteContent }) {
  const contact = siteContent.contactPage;
  return (
    <>
      <PageHeader eyebrow="Contact" title={contact.contactTitle} description={contact.contactDescription} />
      <section className="section">
        <div className="container two-column">
          <div className="glass-card">
            <h3>Support Channels</h3>
            <div className="contact-list">
              <a href={`mailto:${contact.supportEmail}`}>
                <Mail size={16} /> {contact.supportEmail}
              </a>
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircleMore size={16} /> WhatsApp Support
              </a>
            </div>
            <p>{contact.supportNote}</p>
          </div>
          <div className="glass-card">
            <h3>Social Links</h3>
            <div className="footer-links">
              {contact.socialLinks.map((link) => (
                <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function DetailGrid({ label, value }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  return (
    <div className="detail-meta-item">
      <small>{label}</small>
      <strong>{Array.isArray(value) ? value.join(", ") : value}</strong>
    </div>
  );
}

export function ItemDetailPage({ siteContent }) {
  const { type, slug } = useParams();

  const collectionMap = {
    course: siteContent.courses,
    "digital-product": siteContent.digitalProducts,
    software: siteContent.software,
    "ai-service": siteContent.aiServices,
    bundle: siteContent.bundles
  };

  const item = (collectionMap[type] || []).find((entry) => entry.slug === slug);

  if (!item) {
    return (
      <section className="section">
        <div className="container centered-message">
          <CircleHelp size={28} />
          <h2>Item not found</h2>
          <p>The selected item could not be found or may be hidden.</p>
          <Link className="button button-primary" to="/marketplace">
            Back to marketplace
          </Link>
        </div>
      </section>
    );
  }

  const image = item.thumbnail || item.image || item.icon;

  return (
    <>
      <PageHeader
        eyebrow={item.category || item.type}
        title={item.title}
        description={item.shortDescription || item.summary || item.overview}
        actions={
          <>
            <a
              className="button button-primary"
              href={buildWhatsAppLink({ item, siteContent })}
              target="_blank"
              rel="noreferrer"
            >
              {getPrimaryCtaLabel(item, siteContent)}
            </a>
            <Link className="button button-secondary" to="/marketplace">
              Continue Browsing
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="container detail-layout">
          <div className="detail-visual">
            {image ? (
              <div className="detail-image" style={{ backgroundImage: `url(${image})` }} />
            ) : (
              <div className="detail-image fallback">
                <Sparkles size={28} />
              </div>
            )}
          </div>

          <div className="detail-content">
            <div className="detail-price-row">
              <strong>{formatPrice(item)}</strong>
              {item.oldPrice ? <small>${item.oldPrice}</small> : null}
            </div>
            <p>{item.fullDescription || item.overview}</p>

            <div className="detail-meta-grid">
              <DetailGrid label="Level" value={item.level} />
              <DetailGrid label="Duration" value={item.duration} />
              <DetailGrid label="Modules" value={formatNumber(item.modulesCount)} />
              <DetailGrid label="File Format" value={item.fileFormat} />
              <DetailGrid label="Delivery" value={item.deliveryMethod || item.deliveryNote} />
              <DetailGrid label="Compatibility" value={item.compatibility} />
              <DetailGrid label="Version" value={item.versionNote} />
              <DetailGrid label="Pricing" value={item.pricingType} />
            </div>

            <div className="detail-block">
              <h3>Highlights</h3>
              <FeatureList
                items={
                  item.learningOutcomes ||
                  item.includedItems ||
                  item.featureHighlights ||
                  item.deliverables ||
                  []
                }
              />
            </div>

            {item.audience || item.targetAudience ? (
              <div className="detail-block">
                <h3>Who this is for</h3>
                <p>{item.audience || item.targetAudience}</p>
              </div>
            ) : null}

            {(item.editableNote || item.setupNote || item.supportNote || item.customQuoteNote) ? (
              <div className="detail-block">
                <h3>Additional notes</h3>
                <div className="feature-list">
                  {[item.editableNote, item.setupNote, item.supportNote, item.customQuoteNote]
                    .filter(Boolean)
                    .map((entry) => (
                      <div key={entry} className="feature-item">
                        <ShieldCheck size={16} />
                        <span>{entry}</span>
                      </div>
                    ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}

export function AdminLoginPage({ siteContent, onLoginClick, user, isAdmin }) {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user && isAdmin) {
      navigate("/admin");
    }
  }, [user, isAdmin, navigate]);

  return (
    <section className="section admin-login-page">
      <div className="container admin-login-shell">
        <div className="glass-card admin-login-card">
          <span className="eyebrow">Admin Access</span>
          <h1>{siteContent.branding.fullName} Control Center</h1>
          <p>
            This login is only for authorized Xenover Hub admins. Public visitors do not need an
            account to browse or order.
          </p>
          <div className="feature-list">
            <div className="feature-item">
              <BrainCircuit size={16} />
              <span>Protected with Netlify Identity</span>
            </div>
            <div className="feature-item">
              <ShieldCheck size={16} />
              <span>Role-based route protection for /admin</span>
            </div>
            <div className="feature-item">
              <Sparkles size={16} />
              <span>Manage branding, sections, products, and services</span>
            </div>
          </div>
          <button className="button button-primary wide" onClick={onLoginClick}>
            Open Admin Login
          </button>
          <Link className="button button-secondary wide" to="/">
            Back to website
          </Link>
        </div>
      </div>
    </section>
  );
}

export function MaintenancePage({ siteContent }) {
  return (
    <section className="section admin-login-page">
      <div className="container admin-login-shell">
        <div className="glass-card admin-login-card">
          <span className="eyebrow">Maintenance Mode</span>
          <h1>{siteContent.branding.fullName}</h1>
          <p>{siteContent.maintenanceMode.maintenanceText}</p>
          <div className="feature-item standalone">
            <MessageCircleMore size={16} />
            <span>{siteContent.maintenanceMode.temporarySupportNote}</span>
          </div>
          <a
            className="button button-primary wide"
            href={`https://wa.me/${siteContent.whatsappSettings.businessWhatsAppNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}