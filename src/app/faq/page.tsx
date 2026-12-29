import type { Metadata } from "next";
import { faqItems } from "@/data/website-content";
import { CorporatePage } from "@/components/corporate-page";
import { FaqAccordion } from "@/components/interactive-site";
import { ConsultationCta, PageHero } from "@/components/site-primitives";
import { buildPageMetadata } from "@/lib/seo";
export const metadata: Metadata = buildPageMetadata({
  title: "FAQ",
  description: "Answers to common questions about Cenexa Systems services, timelines, global markets, enquiries, and software integrations.",
  path: "/faq",
});
export default function FaqPage() { return <CorporatePage><PageHero eyebrow="FAQ" title="Good questions make better projects." description="A concise starting point for understanding how Cenexa works and what still needs confirmation."></PageHero><section className="cx-content-section cx-container cx-narrow"><FaqAccordion items={[...faqItems]} /></section><div className="cx-container"><ConsultationCta title="Have a question that is not here?" /></div></CorporatePage>; }
