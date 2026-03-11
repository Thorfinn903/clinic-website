"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { clinicInfo } from "@/data/clinic";

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

const initialForm: ContactFormData = { name: "", email: "", message: "" };

function ContactFormBlock() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      console.log("Contact form:", form);
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 800);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl">
          ✅
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">Message Sent!</h3>
        <p className="text-slate-500 max-w-xs text-sm">
          Thank you for reaching out. We will get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="ct-name" className="text-sm font-semibold text-slate-700">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="ct-name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          className="px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="ct-email" className="text-sm font-semibold text-slate-700">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="ct-email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="ct-message" className="text-sm font-semibold text-slate-700">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="ct-message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          className="px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="py-3.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 active:scale-95 disabled:opacity-60 transition-all duration-200 shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}

export default function ContactPageClient() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-blue-200 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Contact</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
            Contact Us
          </h1>
          <p className="text-blue-100 text-lg max-w-xl">
            We are here to help. Reach out via phone, email, or the form below
            and our team will respond promptly.
          </p>
        </div>
      </section>

      {/* ── Contact Info + Form ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* ── Left: Contact Info ── */}
            <div className="flex flex-col gap-8">
              <div>
                <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
                  Get In Touch
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
                  We&apos;d Love to Hear From You
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Whether you have a question about our services, need to book
                  an appointment, or just want to learn more — we are always
                  happy to help.
                </p>
              </div>

              {/* Info Cards */}
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: "📞",
                    title: "Phone",
                    value: clinicInfo.phone,
                    href: `tel:${clinicInfo.phone}`,
                    sub: "Mon–Sat, 9am – 7pm",
                  },
                  {
                    icon: "✉️",
                    title: "Email",
                    value: clinicInfo.email,
                    href: `mailto:${clinicInfo.email}`,
                    sub: "We reply within 24 hours",
                  },
                  {
                    icon: "📍",
                    title: "Address",
                    value: `${clinicInfo.address}, ${clinicInfo.city}`,
                    href: "#map",
                    sub: "See map below",
                  },
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium mb-0.5">
                        {item.title}
                      </p>
                      <p className="text-sm font-bold text-slate-800 break-all">
                        {item.value}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp shortcut */}
              <a
                href={`https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(
                  "Hi! I'd like to get in touch with the clinic."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-green-500 text-white font-bold hover:bg-green-600 active:scale-95 transition-all duration-200 shadow-lg shadow-green-200 w-fit"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Message Us on WhatsApp
              </a>
            </div>

            {/* ── Right: Contact Form ── */}
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-6">
                Send Us a Message
              </h2>
              <ContactFormBlock />
            </div>
          </div>
        </div>
      </section>

      {/* ── Google Map ── */}
      <section id="map" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
              Find Us Here
            </h2>
            <p className="text-slate-500">
              {clinicInfo.address}, {clinicInfo.city}
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100">
            <iframe
              title="Clinic Location"
              src="https://maps.google.com/maps?q=Udhana+Darwaja,+Surat,+Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-80 sm:h-96"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="text-center text-xs text-slate-400 mt-3">
            ⚠️ Replace the map embed URL with your clinic&apos;s exact Google Maps
            embed link for production.
          </p>
        </div>
      </section>
    </>
  );
}
