import type { Metadata, Viewport } from "next";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_ROBOTS,
  SITE_NAME,
  SITE_URL,
  localBusinessJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import "./globals.css";
import "./corporate.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cenexa Systems | Website Development, Software & AI Automation",
    template: "%s | Cenexa Systems",
  },
  description:
    "Website development, custom & billing software, AI automation, WhatsApp chatbots and Meta digital marketing for growing businesses worldwide.",
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  robots: DEFAULT_ROBOTS,
  openGraph: {
    title: "Cenexa Systems | Website Development, Software & AI Automation",
    description:
      "Website development, custom & billing software, AI automation, WhatsApp chatbots and Meta digital marketing under one roof.",
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Cenexa Systems — Website Development, Software & AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cenexa Systems | Website Development, Software & AI Automation",
    description:
      "Website development, custom & billing software, AI automation, WhatsApp chatbots and Meta digital marketing under one roof.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schemas = [organizationJsonLd(), websiteJsonLd(), localBusinessJsonLd()];

  return (
    <html lang="en">
      <body>
        {schemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {children}
      </body>
    </html>
  );
}
