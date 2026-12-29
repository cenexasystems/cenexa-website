import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { buildPageMetadata } from "@/lib/seo";
export const metadata: Metadata = buildPageMetadata({
  title: "AI Automation & WhatsApp Chatbots",
  description: "Business process automation, AI voice receptionists, WhatsApp chatbots, automated customer support, lead qualification, and follow-ups.",
  path: "/services/ai-automation-whatsapp-chatbots",
});
export default function Page() {
  return <ServicePage slug="ai-automation-whatsapp-chatbots" />;
}
