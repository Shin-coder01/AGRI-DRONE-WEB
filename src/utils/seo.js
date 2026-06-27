import { parsePriceRange } from "./price";

export const SITE_NAME = "AgriDroneWorld";
export const DEFAULT_SITE_URL = "https://agridroneworld.com";
export const LAST_UPDATED = "2026-05-23";
export const LAST_UPDATED_LABEL = "May 23, 2026";

const DEFAULT_OG_IMAGE = "/assets/drones/dji-agras-t50.jpg";

function getConfiguredSiteUrl() {
  return (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return new URL(path, `${getConfiguredSiteUrl()}/`).toString();
}

function setMeta(attribute, key, content) {
  if (!content) return;

  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

function setJsonLd(items) {
  document.head.querySelectorAll("script[data-seo-jsonld='true']").forEach((element) => element.remove());

  items.filter(Boolean).forEach((item, index) => {
    const element = document.createElement("script");
    element.type = "application/ld+json";
    element.dataset.seoJsonld = "true";
    element.id = `seo-jsonld-${index}`;
    element.textContent = JSON.stringify(item);
    document.head.appendChild(element);
  });
}

export function setSeo({ title, description, path, image = DEFAULT_OG_IMAGE, type = "website", robots = "index,follow", jsonLd = [] }) {
  const url = absoluteUrl(path || window.location.pathname);
  const imageUrl = image ? absoluteUrl(image) : "";

  document.title = title;
  setMeta("name", "description", description);
  setMeta("name", "robots", robots);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:type", type);
  setMeta("property", "og:url", url);
  setMeta("property", "og:site_name", SITE_NAME);
  setMeta("property", "og:image", imageUrl);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", imageUrl);
  setLink("canonical", url);
  setJsonLd(jsonLd);
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl(DEFAULT_OG_IMAGE),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    potentialAction: {
      "@type": "SearchAction",
      target: absoluteUrl("/search?q={search_term_string}"),
      "query-input": "required name=search_term_string",
    },
  };
}

export function getWebPageSchema({ title, description, path, type = "WebPage" }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: absoluteUrl(path),
    dateModified: LAST_UPDATED,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
  };
}

function makeOffer(drone, path) {
  const price = parsePriceRange(drone.price);
  if (!price?.currency || !price.min) return null;

  if (price.min !== price.max) {
    return {
      "@type": "AggregateOffer",
      url: absoluteUrl(path),
      priceCurrency: price.currency,
      lowPrice: price.min,
      highPrice: price.max,
      offerCount: 1,
    };
  }

  return {
    "@type": "Offer",
    url: absoluteUrl(path),
    priceCurrency: price.currency,
    price: price.min,
  };
}

export function getDroneProductSchema(drone) {
  const path = `/review/${drone.id}`;
  const offer = makeOffer(drone, path);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${drone.brand} ${drone.name}`,
    brand: {
      "@type": "Brand",
      name: drone.brand,
    },
    category: "Agriculture spraying drone",
    image: absoluteUrl(drone.image),
    description: drone.review,
    url: absoluteUrl(path),
    ...(offer ? { offers: offer } : {}),
  };
}

export function getDroneReviewSchema(drone) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    headline: `${drone.brand} ${drone.name} review`,
    reviewBody: drone.review,
    datePublished: LAST_UPDATED,
    dateModified: LAST_UPDATED,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    itemReviewed: getDroneProductSchema(drone),
  };
}
