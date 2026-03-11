"use client";

import { useState, FormEvent } from "react";
import { services } from "@/data/services";
import { clinicInfo } from "@/data/clinic";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

type FormState = {
  name: string;
  phone: string;
  service: string;
  date: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  phone: "",
  service: "",
  date: "",
  message: "",
};

export default function Appointment() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const whatsappBaseUrl = `https://wa.me/${clinicInfo.whatsapp}`;

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    // Simulate async submission (replace with real API call later)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 800);
  }

  // Build a pre-filled WhatsApp message from form data
  const whatsappMessage = encodeURIComponent(
    `Hi ${clinicInfo.name}! I'd like to book an appointment.\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nPreferred Date: ${form.date}\nMessage: ${form.message}`
  );

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Info Panel ── */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
                Easy Online Booking
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Book an Appointment
              </h2>
              <p className="mt-4 text-slate-600 text-lg leading-relaxed">
                Fill in the form and we will get back to you within a few hours.
                Or reach us instantly on WhatsApp.
              </p>
            </div>

            {/* Contact quick-links */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: "📞",
                  label: "Call Us",
                  value: clinicInfo.phone,
                  href: `tel:${clinicInfo.phone}`,
                },
                {
                  icon: "📧",
                  label: "Email Us",
                  value: clinicInfo.email,
                  href: `mailto:${clinicInfo.email}`,
                },
                {
                  icon: "📍",
                  label: "Visit Us",
                  value: `${clinicInfo.address}, ${clinicInfo.city}`,
                  href: `https://maps.google.com/?q=${encodeURIComponent(
            `${clinicInfo.address}, ${clinicInfo.city}`
          )}`,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform duration-200">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-700 break-all">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp direct CTA */}
            <a
              href={`${whatsappBaseUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-green-500 text-white font-bold hover:bg-green-600 active:scale-95 transition-all duration-200 shadow-lg shadow-green-200 w-fit"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Book Instantly via WhatsApp
            </a>
          </div>

          {/* ── Right: Form ── */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
            {submitted ? (
              /* Success State */
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl">
                  ✅
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Appointment Requested!
                </h3>
                <p className="text-slate-500 max-w-xs">
                  Thank you! Our clinic will contact you soon to confirm your
                  appointment.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-sm font-semibold text-blue-600 hover:underline"
                >
                  Book another appointment
                </button>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                  Request an Appointment
                </h3>

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="apt-name"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="apt-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className="px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="apt-phone"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="apt-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    className="px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                {/* Service Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="apt-service"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Select Service <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="apt-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none cursor-pointer"
                  >
                    <option value="">— Choose a service —</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.icon} {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="apt-date"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="apt-date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition cursor-pointer"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="apt-message"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Message / Symptoms
                  </label>
                  <textarea
                    id="apt-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your concern..."
                    className="px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-white"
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
                      Submitting...
                    </>
                  ) : (
                    "Request Appointment"
                  )}
                </button>

                <p className="text-xs text-center text-slate-400">
                  We respect your privacy. Your details are never shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
