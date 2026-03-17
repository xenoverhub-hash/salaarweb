const currency = (value) => {
  if (value === null || value === undefined || value === "") return "Contact for price";
  const numeric = Number(value);
  if (Number.isNaN(numeric)) return value;
  return `$${numeric}`;
};

const replaceTokens = (template, values) =>
  Object.entries(values).reduce((message, [key, value]) => {
    const safeValue =
      Array.isArray(value) ? value.join(", ") : value === undefined || value === null ? "" : String(value);
    return message.replaceAll(`[${key}]`, safeValue);
  }, template);

export function buildWhatsAppLink({ item, siteContent }) {
  const number = siteContent?.whatsappSettings?.businessWhatsAppNumber || "";
  const settings = siteContent?.whatsappSettings || {};
  const values = {
    title: item.title,
    price: currency(
      item.price ??
        item.currentPrice ??
        item.startingPrice ??
        item.pricingType ??
        "Contact for price"
    ),
    duration: item.duration || "Custom",
    shortDescription: item.shortDescription || item.summary || item.overview || "",
    includedItems: item.includedItems || item.deliverables || []
  };

  let template = settings.defaultInquiryMessage;

  switch (item.type) {
    case "course":
      template = item.customWhatsappMessage || settings.courseMessageTemplate;
      break;
    case "digital-product":
      template = item.customWhatsappMessage || settings.productMessageTemplate;
      break;
    case "software":
      template = item.customWhatsappMessage || settings.softwareMessageTemplate;
      break;
    case "ai-service":
      template = item.customWhatsappInquiryMessage || settings.aiServiceInquiryTemplate;
      break;
    case "bundle":
      template = item.customMessage || settings.bundleMessageTemplate;
      break;
    default:
      template = settings.defaultPurchaseMessage || settings.defaultInquiryMessage;
  }

  const message = replaceTokens(template, values);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getPrimaryCtaLabel(item, siteContent) {
  const defaultLabels = siteContent?.generalSettings?.defaultButtonLabels || {};
  switch (item.type) {
    case "course":
      return item.whatsappLabel || defaultLabels.enroll || "Enroll via WhatsApp";
    case "digital-product":
      return item.whatsappLabel || defaultLabels.buy || "Buy on WhatsApp";
    case "software":
      return item.customWhatsappLabel || defaultLabels.buy || "Buy on WhatsApp";
    case "ai-service":
      return item.ctaLabel || defaultLabels.inquire || "Inquire on WhatsApp";
    case "bundle":
      return item.whatsappCta || defaultLabels.buy || "Buy on WhatsApp";
    default:
      return "Contact on WhatsApp";
  }
}

export function formatPrice(item) {
  if (item.type === "ai-service") {
    if (item.pricingType === "Custom quote") return "Custom quote";
    return `${item.pricingType || "Starting from"} ${currency(item.startingPrice)}`;
  }

  return currency(item.price ?? item.currentPrice);
}