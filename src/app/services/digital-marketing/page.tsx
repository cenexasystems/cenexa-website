import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CorporatePage } from "@/components/corporate-page";
import { ConsultationCta, PageHero, SectionHeading } from "@/components/site-primitives";
import { MarketingTabs } from "@/components/marketing-tabs";
import { InstagramReelsSection } from "@/components/landing/instagram-reels";
import { serviceHeroVisuals } from "@/data/visual-assets";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_NUMBER, SERVICE_WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { buildPageMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { MessageCircle } from "lucide-react";
export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing",
  description: "Video shooting, editing, scripting, Meta page management, and performance-focused Meta ad campaigns for measurable business growth.",
  path: "/services/digital-marketing",
});
export default async function Page() {
  const whatsappUrl = buildWhatsAppUrl(SERVICE_WHATSAPP_MESSAGES["digital-marketing"], DEFAULT_WHATSAPP_NUMBER);
  const serviceSchema = serviceJsonLd({
    name: "Digital Marketing",
    description: "Shoot, edit, script, manage Meta pages and run Meta ads with a clear content system.",
    path: "/services/digital-marketing",
    serviceType: "Digital Marketing & Meta Advertising",
  });
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Digital Marketing", href: "/services/digital-marketing" },
  ]);
  return <CorporatePage>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <PageHero eyebrow="Service / 04" title="Content and campaigns built for attention and action." description="A practical content and growth offering across shooting, editing, scripting, Meta page handling and Meta ads." descriptionClassName="cx-public-description" visual={serviceHeroVisuals["digital-marketing"]}><Link href="/contact" className="cx-button cx-button--light">Plan your next campaign <ArrowRight size={15} /></Link><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="cx-button cx-button--outline"><MessageCircle size={15} />Ask on WhatsApp</a></PageHero><section className="cx-content-section cx-container"><SectionHeading eyebrow="Five ways to move the work forward" title="From a raw idea to a useful campaign system."/><MarketingTabs /></section><InstagramReelsSection placement="DIGITAL_MARKETING" /><section className="cx-content-section cx-content-section--soft"><div className="cx-container"><div className="cx-story-grid"><div><p className="cx-eyebrow">No invented results</p><h2 className="cx-display-title">Good marketing deserves honest proof.</h2></div><p className="cx-body-large cx-public-description">We describe the service clearly and add verified campaign examples when they are ready to share.</p></div></div></section><div className="cx-container"><ConsultationCta title="Make your content easier to plan and publish." /></div></CorporatePage>;
}
