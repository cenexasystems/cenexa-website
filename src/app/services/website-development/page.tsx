import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { buildPageMetadata } from "@/lib/seo";
export const metadata: Metadata = buildPageMetadata({
  title: "Website Development",
  description: "Fast, responsive corporate websites, e-commerce storefronts, catalogues, booking websites, and multilingual sites built for conversion.",
  path: "/services/website-development",
});
export default function Page() { return <ServicePage slug="website-development" />; }
