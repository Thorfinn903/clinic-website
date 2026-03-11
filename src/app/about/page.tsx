import type { Metadata } from "next";
import Link from "next/link";
import { clinicInfo } from "@/data/clinic";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${clinicInfo.name} in ${clinicInfo.city} — our story, our doctor, our mission, and our commitment to affordable, compassionate healthcare.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${clinicInfo.name}`,
    description: `Learn about our mission and the team behind ${clinicInfo.name} in ${clinicInfo.city}.`,
    url: `${clinicInfo.siteUrl}/about`,
    type: "website",
  },
};

const milestones = [
  { year: "2010", label: "Clinic Founded", desc: "Opened our doors in Surat with a vision to make quality healthcare accessible to all." },
  { year: "2014", label: "Expanded Services", desc: "Added dental, physiotherapy, and dermatology departments." },
  { year: "2018", label: "5,000 Patients", desc: "Reached a milestone of 5,000+ successfully treated patients." },
  { year: "2022", label: "Modern Equipment", desc: "Upgraded to state-of-the-art diagnostic and treatment technology." },
  { year: "2025", label: "Digital Booking", desc: "Launched online appointment booking and WhatsApp consultation." },
];

const values = [
  { icon: "❤️", title: "Compassionate Care", desc: "Every patient is treated with empathy, respect, and genuine concern for their well-being." },
  { icon: "🎯", title: "Patient First", desc: "All our decisions are guided by what is best for the patient — not convenience or cost." },
  { icon: "🔬", title: "Evidence-Based Medicine", desc: "We follow the latest clinical guidelines and research to deliver effective, proven treatments." },
  { icon: "💰", title: "Affordability", desc: "We believe quality healthcare should be accessible to everyone, with transparent and fair pricing." },
  { icon: "🤝", title: "Trust & Transparency", desc: "We communicate openly with patients about their condition, options, and expected outcomes." },
  { icon: "🌱", title: "Continuous Growth", desc: "Our team regularly updates their knowledge through training, conferences, and certifications." },
];

// ── Team data — REPLACE with your clinic's real doctor details ──────────────
// Each entry: name (string), role, quals, exp, icon (emoji)
const team = [
  {
    name: clinicInfo.doctor,
    role: "Founder & Chief Physician",
    quals: "MBBS, MD — General Medicine",
    exp: "15+ Years Experience",
    icon: "👨‍⚕️",
  },
  {
    // TODO: replace with your dental surgeon's details
    name: "Your Dental Surgeon",
    role: "Dental Surgeon",
    quals: "BDS, MDS — Dentistry",
    exp: "— Years Experience",
    icon: "🦷",
  },
  {
    // TODO: replace with your dermatologist's details
    name: "Your Dermatologist",
    role: "Dermatologist",
    quals: "MBBS, MD — Dermatology",
    exp: "— Years Experience",
    icon: "✨",
  },
  {
    // TODO: replace with your physiotherapist's details
    name: "Your Physiotherapist",
    role: "Physiotherapist",
    quals: "BPT, MPT — Physiotherapy",
    exp: "— Years Experience",
    icon: "🏃",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-indigo-700 via-blue-700 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center gap-2 text-sm text-blue-200 mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">About</span>
          </nav>
          <span className="inline-block text-sm font-semibold text-blue-200 uppercase tracking-widest mb-3">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            About {clinicInfo.name}
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl">
            Trusted healthcare in {clinicInfo.city} since 2010. We are committed to
            providing compassionate, expert medical care to every patient who walks
            through our doors.
          </p>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                Healthcare Built on Trust, Expertise & Compassion
              </h2>
              <div className="flex flex-col gap-4 text-slate-600 leading-relaxed">
                <p>
                  {clinicInfo.name} was founded in {clinicInfo.city} with a simple
                  but powerful belief: every person deserves access to quality
                  healthcare, delivered with dignity and care.
                </p>
                <p>
                  Over the years, we have grown from a single-doctor practice into
                  a multi-speciality clinic serving thousands of families across the
                  region. Our team of experienced physicians, surgeons, and
                  support staff work together to provide holistic, patient-centred
                  care.
                </p>
                <p>
                  Whether you come to us for a routine checkup, a dental
                  procedure, or a complex condition, you can trust that you are in
                  the hands of qualified, caring professionals.
                </p>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: "15+", label: "Years of Service" },
                  { value: "5,000+", label: "Patients Treated" },
                  { value: "6+", label: "Specialisations" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-4 bg-blue-50 rounded-2xl">
                    <p className="text-2xl font-extrabold text-blue-600">{s.value}</p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual: value cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-2xl" aria-hidden="true">{v.icon}</span>
                  <h3 className="text-sm font-bold text-slate-800 mt-2 mb-1">{v.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Milestones Over the Years
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-0.5" aria-hidden="true" />

            <div className="flex flex-col gap-10">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Year badge — centred on the line */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-extrabold shadow-lg shadow-blue-200 z-10 shrink-0">
                    {m.year}
                  </div>

                  {/* Content card */}
                  <div
                    className={`ml-16 sm:ml-0 sm:w-[45%] bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 ${
                      i % 2 === 0 ? "sm:mr-auto sm:pr-8" : "sm:ml-auto sm:pl-8"
                    }`}
                  >
                    <h3 className="font-bold text-slate-900 text-base mb-1">{m.label}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
              Our Specialists
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Meet Our Medical Team
            </h2>
            <p className="mt-4 text-slate-500 text-lg max-w-2xl mx-auto">
              Experienced, certified, and dedicated to your health.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="group flex flex-col items-center text-center p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-4xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {member.icon}
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">{member.name}</h3>
                <p className="text-blue-600 text-xs font-semibold mt-0.5 mb-3">{member.role}</p>
                <div className="border-t border-slate-200 w-full pt-3 flex flex-col gap-1">
                  <p className="text-xs text-slate-500">{member.quals}</p>
                  <p className="text-xs font-semibold text-slate-700">{member.exp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location ── */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
                Find Us
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6">
                Visit Our Clinic
              </h2>
              <ul className="flex flex-col gap-4">
                {[
                  { icon: "📍", label: "Address", value: `${clinicInfo.address}, ${clinicInfo.city}` },
                  { icon: "📞", label: "Phone", value: clinicInfo.phone, href: `tel:${clinicInfo.phone}` },
                  { icon: "✉️", label: "Email", value: clinicInfo.email, href: `mailto:${clinicInfo.email}` },
                  { icon: "🕐", label: "Hours", value: "Monday – Saturday: 9:00 AM – 7:00 PM" },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-lg shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-slate-800">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a
                  href={`https://wa.me/${clinicInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200"
                >
                  Book Appointment →
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-slate-300 text-slate-700 font-bold hover:border-blue-400 hover:text-blue-600 transition-all duration-200"
                >
                  Contact Page
                </Link>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100">
              <iframe
                title={`${clinicInfo.name} Location Map`}
                src="https://maps.google.com/maps?q=Udhana+Darwaja,+Surat,+Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-80 sm:h-96"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
