import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { clinicInfo } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Our Medical Services",
  description: `Explore the full range of medical services at ${clinicInfo.name} in ${clinicInfo.city} — general checkup, dental, skin, physiotherapy, child healthcare & diagnostics.`,
  keywords: [
    "medical services Surat",
    "dental care Surat",
    "physiotherapy Surat",
    "skin treatment Surat",
    "child healthcare Surat",
    "diagnostics Surat",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Our Medical Services | ${clinicInfo.name}`,
    description: `Explore healthcare services at ${clinicInfo.name} in ${clinicInfo.city}.`,
    url: `${clinicInfo.siteUrl}/services`,
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Page Hero Banner ── */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-semibold text-blue-200 uppercase tracking-widest mb-3">
            What We Offer
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            Our Medical Services
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            At {clinicInfo.name}, we offer a comprehensive range of healthcare
            services delivered with compassion and clinical expertise.
          </p>

          {/* Breadcrumb */}
          <nav className="mt-6 flex items-center justify-center gap-2 text-sm text-blue-200">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Services</span>
          </nav>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="group relative flex flex-col bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-slate-800 mb-2">
                  {service.title}
                </h2>

                {/* Short Description */}
                <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-6">
                  {service.shortDescription}
                </p>

                {/* Treatment bullet preview — top 2 */}
                <ul className="flex flex-col gap-1.5 mb-6">
                  {service.treatments.slice(0, 2).map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 text-xs text-slate-500"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      {t}
                    </li>
                  ))}
                  {service.treatments.length > 2 && (
                    <li className="text-xs text-blue-500 font-medium ml-3.5">
                      +{service.treatments.length - 2} more
                    </li>
                  )}
                </ul>

                {/* Learn More Link */}
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  Learn More
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>

                {/* Hover bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            Not sure which service you need?
          </h2>
          <p className="text-slate-500 mb-8">
            Our team is happy to help you find the right care. Book a general
            consultation and we will guide you through.
          </p>
          <a
            href={`https://wa.me/${clinicInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200"
          >
            Book via WhatsApp →
          </a>
        </div>
      </section>
    </>
  );
}
