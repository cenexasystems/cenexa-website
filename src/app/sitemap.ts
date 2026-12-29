import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const SITEMAP_ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", lastModified: "2026-12-29", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/website-development", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/custom-billing-software", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/ai-automation-whatsapp-chatbots", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/digital-marketing", lastModified: "2026-12-29", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.8 },
  { path: "/process", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.7 },
  { path: "/global-presence", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.7 },
  { path: "/faq", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.7 },
  { path: "/careers", lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", lastModified: "2026-12-26", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", lastModified: "2026-12-26", changeFrequency: "yearly", priority: 0.4 },
  { path: "/cookies", lastModified: "2026-12-26", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ROUTES.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified: new Date(`${entry.lastModified}T00:00:00.000Z`),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
