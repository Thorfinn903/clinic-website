// SERVER COMPONENT — can export metadata
// All interactive UI lives in ContactPageClient (a client component)
import type { Metadata } from "next";
import { clinicInfo } from "@/data/clinic";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${clinicInfo.name} in ${clinicInfo.city}. Call, email or send us a message. We respond within 24 hours.`,
  keywords: ["contact clinic Surat", "book appointment Surat", "clinic phone number"],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | ${clinicInfo.name}`,
    description: `Reach ${clinicInfo.name} in ${clinicInfo.city} via phone, email or our contact form.`,
    url: `${clinicInfo.siteUrl}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
