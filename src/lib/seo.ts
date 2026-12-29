import type { Metadata } from "next";
import { internationalMarkets } from "@/data/site";

const PRODUCTION_SITE_URL = "https://cenexa-digital-studio.vercel.app";

function resolveCanonicalSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured.startsWith("https://") && !configured.includes("localhost")) {
    return configured.replace(/\/+$/, "");
  }
  return PRODUCTION_SITE_URL;
}

export const SITE_URL = resolveCanonicalSiteUrl();
export const SITE_NAME = "Cenexa Systems";
export const SITE_ALTERNATE_NAME = "Cenexa Digital Studio";
export const DEFAULT_OG_IMAGE = "/images/cenexa-og.png";
export const IS_PREVIEW_DEPLOYMENT = process.env.VERCEL_ENV === "preview";

export const DEFAULT_ROBOTS: Metadata["robots"] = IS_PREVIEW_DEPLOYMENT
  ? { index: false, follow: false, nocache: true }
  : {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    };

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  noIndex?: boolean;
}): Metadata {
  const title = input.title;
  const ogTitle = input.ogTitle || title;
  const ogDescription = input.ogDescription || input.description;

  return {
    title,
    description: input.description,
    alternates: { canonical: input.path },
    ...(input.noIndex ? { robots: { index: false, follow: false, noarchive: true } } : {}),
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: input.path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${SITE_NAME} — Website Development, Software & AI Automation`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "Cenexa Systems Private Limited",
    alternateName: SITE_ALTERNATE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/cenexa-horizontal.png`,
    email: "contact@cenexasystems.com",
    telephone: "+91-99949-81576",
    foundingDate: "2019",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 24/25, Anna Street, Madhavaram",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600060",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.facebook.com/people/Cenexa-Systems/61592273705943/",
      "https://www.instagram.com/cenexasystems",
      "https://www.linkedin.com/in/cenexa-systems-b5153b3b9/",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    url: SITE_URL,
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    telephone: "+91-99949-81576",
    email: "contact@cenexasystems.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 24/25, Anna Street, Madhavaram",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600060",
      addressCountry: "IN",
    },
    areaServed: internationalMarkets.map((m) => ({
      "@type": "Country",
      name: m.name,
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: `${SITE_URL}${input.path}`,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
