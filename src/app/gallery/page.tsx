import type { Metadata } from "next";
import Link from "next/link";
import { clinicInfo } from "@/data/clinic";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Clinic Gallery",
  description: `Take a visual tour of ${clinicInfo.name} in ${clinicInfo.city}. See our modern facilities, treatment rooms, and welcoming environment.`,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `Clinic Gallery | ${clinicInfo.name}`,
    description: `Tour the facilities at ${clinicInfo.name} in ${clinicInfo.city}.`,
    url: `${clinicInfo.siteUrl}/gallery`,
    type: "website",
  },
};

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero Banner ── */}
      <section className="bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-sm text-blue-200 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">Gallery</span>
          </nav>

          <span className="inline-block text-sm font-semibold text-blue-200 uppercase tracking-widest mb-3">
            Photo Tour
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            Our Clinic Gallery
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            Get a glimpse of our modern, clean, and welcoming clinic. We
            believe a comfortable environment is the first step to great care.
          </p>
        </div>
      </section>

      {/* ── Gallery Component ── */}
      <Gallery />

      {/* ── CTA ── */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            Ready to Visit Us?
          </h2>
          <p className="text-slate-500 mb-8">
            Come experience the care for yourself. Book an appointment and visit{" "}
            {clinicInfo.name} today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${clinicInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200"
              aria-label="Book appointment via WhatsApp"
            >
              Book via WhatsApp →
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-slate-300 text-slate-700 font-bold hover:border-blue-400 hover:text-blue-600 active:scale-95 transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
