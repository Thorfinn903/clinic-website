const services = [
  {
    icon: "🩺",
    title: "General Checkup",
    description:
      "Comprehensive health evaluations for adults and children to keep you in peak condition.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: "🦷",
    title: "Dental Care",
    description:
      "Expert dental treatments from routine cleaning to advanced restorative procedures.",
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    icon: "✨",
    title: "Skin Treatment",
    description:
      "Dermatological consultations and therapies for healthy, glowing skin.",
    color: "bg-pink-50 text-pink-600",
  },
  {
    icon: "🏃",
    title: "Physiotherapy",
    description:
      "Specialised rehabilitation programmes to restore mobility and relieve pain.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: "👶",
    title: "Child Healthcare",
    description:
      "Compassionate paediatric care with routine vaccinations and growth monitoring.",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: "🔬",
    title: "Diagnostics",
    description:
      "State-of-the-art lab tests and imaging for accurate, fast diagnoses.",
    color: "bg-purple-50 text-purple-600",
  },
];

export default function Services() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Our Medical Services
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            We offer a wide range of healthcare services, all delivered with
            kindness and clinical excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="relative group flex flex-col gap-4 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${service.color}`}
              >
                {service.icon}
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-1.5">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Subtle bottom accent on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
