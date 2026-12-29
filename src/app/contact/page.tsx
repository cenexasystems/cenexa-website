import type { Metadata } from "next";
import { Mail, Phone, MessageSquare } from "lucide-react";
import { CorporatePage } from "@/components/corporate-page";
import { ConsultationForm } from "@/components/consultation-form";
import { getWebsitePublicSettings } from "@/lib/data/website-content";
import { buildWhatsAppUrl, CONSULTATION_WHATSAPP_MESSAGE, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { COMPANY_PUBLIC_EMAIL } from "@/lib/company-contact";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Free Consultation",
  description: "Request a free consultation with Cenexa Systems for website development, custom & billing software, AI automation, WhatsApp chatbots, or Meta advertising.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getWebsitePublicSettings();
  const companyEmail = settings.officialContactEmail || COMPANY_PUBLIC_EMAIL;
  const whatsappUrl = buildWhatsAppUrl(CONSULTATION_WHATSAPP_MESSAGE, DEFAULT_WHATSAPP_NUMBER);

  return (
    <CorporatePage>
      <div className="contact-page-wrapper">
        <div className="cx-container max-w-[1280px]">
          <div className="contact-layout-grid">
            {/* Left Column: Introduction & Contact Information (~40%) */}
            <div className="space-y-5">
              <div>
                <span className="cx-section-pill">LET&apos;S CONNECT</span>
                <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#0B1F40] tracking-tight leading-[1.12] mt-2.5">
                  Let&apos;s build something{" "}
                  <span className="text-[#124BFF]">great together.</span>
                </h1>
                <p className="cx-public-description mt-2.5 max-w-lg">
                  Tell us about your business and what you are looking to achieve.
                  We&apos;ll help you find the right technology and marketing solutions.
                </p>
              </div>

              {/* Get in touch section */}
              <div>
                <h2 className="text-sm sm:text-base font-bold text-[#0B1F40] mb-2.5">
                  Get in touch
                </h2>
                <div className="space-y-2.5">
                  {/* Email Card */}
                  <a
                    href={`mailto:${companyEmail}`}
                    className="contact-card-box group"
                    aria-label="Send email to Cenexa Systems"
                  >
                    <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100 group-hover:bg-purple-100 transition-colors">
                      <Mail size={16} />
                    </div>
                    <div>
                      <strong className="block text-xs font-bold text-[#0B1F40] group-hover:text-[#124BFF] transition-colors">
                        Email us
                      </strong>
                      <span className="text-xs text-slate-500">
                        {companyEmail}
                      </span>
                    </div>
                  </a>

                  {/* Phone Card */}
                  <a
                    href="tel:+919994981576"
                    className="contact-card-box group"
                    aria-label="Call Cenexa Systems"
                  >
                    <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 border border-rose-100 group-hover:bg-rose-100 transition-colors">
                      <Phone size={16} />
                    </div>
                    <div>
                      <strong className="block text-xs font-bold text-[#0B1F40] group-hover:text-[#124BFF] transition-colors">
                        Call us
                      </strong>
                      <span className="text-xs text-slate-500">
                        +91 99949 81576
                      </span>
                    </div>
                  </a>

                  {/* WhatsApp Card */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-box group"
                    aria-label="Chat with Cenexa Systems on WhatsApp"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                      <MessageSquare size={16} />
                    </div>
                    <div>
                      <strong className="block text-xs font-bold text-[#0B1F40] group-hover:text-emerald-600 transition-colors">
                        Chat on WhatsApp
                      </strong>
                      <span className="text-xs text-slate-500">
                        Discuss your requirements
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Consultation Form Card (~60%) */}
            <div>
              <ConsultationForm />
            </div>
          </div>
        </div>
      </div>
    </CorporatePage>
  );
}
