import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileActions from "@/components/MobileActions";
import { clinicInfo } from "@/data/clinic";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// ── Global SEO Metadata ───────────────────────────────────────────────────────
export const metadata: Metadata = {
  // Title template: leaf pages set their own title, fallback uses default
  title: {
    default: `${clinicInfo.name} | Best Healthcare Clinic in ${clinicInfo.city}`,
    template: `%s | ${clinicInfo.name}`,
  },
  description: `${clinicInfo.name} provides professional healthcare services including dental care, physiotherapy, dermatology, and general medicine in ${clinicInfo.city}. Affordable, trusted, and compassionate care for your family.`,
  keywords: clinicInfo.keywords,

  // Canonical base URL
  metadataBase: new URL(clinicInfo.siteUrl),
  alternates: {
    canonical: "/",
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph — controls how the link looks when shared on WhatsApp, Facebook, etc.
  openGraph: {
    title: `${clinicInfo.name} | Healthcare in ${clinicInfo.city}`,
    description: `Trusted, affordable healthcare services in ${clinicInfo.city}. Book your appointment today.`,
    url: clinicInfo.siteUrl,
    siteName: clinicInfo.name,
    images: [
      {
        url: "/images/clinic-preview.jpg",
        width: 1200,
        height: 630,
        alt: `${clinicInfo.name} — Healthcare Clinic in ${clinicInfo.city}`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  // Twitter / X Card
  twitter: {
    card: "summary_large_image",
    title: `${clinicInfo.name} | Healthcare in ${clinicInfo.city}`,
    description: `Trusted, affordable healthcare services in ${clinicInfo.city}.`,
    images: ["/images/clinic-preview.jpg"],
  },
};

// ── JSON-LD Structured Data (MedicalClinic schema) ────────────────────────────
function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinicInfo.name,
    description: `Professional healthcare clinic in ${clinicInfo.city}.`,
    url: clinicInfo.siteUrl,
    telephone: `+91${clinicInfo.phone}`,
    email: clinicInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinicInfo.address,
      addressLocality: clinicInfo.city,
      addressCountry: "IN",
    },
    medicalSpecialty: [
      "General Practice",
      "Dentistry",
      "Dermatology",
      "Physiotherapy",
      "Pediatrics",
    ],
    openingHours: "Mo-Sa 09:00-19:00",
    priceRange: "₹₹",
    sameAs: [
      `https://wa.me/${clinicInfo.whatsapp}`,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body className={`${inter.variable} font-sans flex flex-col min-h-screen bg-slate-50 text-slate-900 antialiased`}>
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileActions />
      </body>
    </html>
  );
}
