import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { buildPageMetadata } from "@/lib/seo";
export const metadata: Metadata = buildPageMetadata({
  title: "Custom & Billing Software",
  description: "Purpose-built industry software, GST billing, invoicing, inventory control, multi-branch operations, and business reporting.",
  path: "/services/custom-billing-software",
});
export default function Page() {
  return <ServicePage slug="custom-billing-software" />;
}
