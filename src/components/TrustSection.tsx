const trustItems = [
  {
    icon: "🏅",
    value: "15+",
    title: "Years Experience",
    description:
      "Over 15 years of trusted clinical care in our community.",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    border: "border-blue-200",
    valueColor: "text-blue-600",
  },
  {
    icon: "😊",
    value: "5,000+",
    title: "Happy Patients",
    description:
      "Thousands of patients treated with compassion and excellence.",
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    border: "border-green-200",
    valueColor: "text-green-600",
  },
  {
    icon: "🩺",
    value: "100%",
    title: "Certified Doctors",
    description:
      "All our physicians are fully licensed and continuously trained.",
    bg: "bg-purple-50",
    iconBg: "bg-purple-100",
    border: "border-purple-200",
    valueColor: "text-purple-600",
  },
  {
    icon: "🔬",
    value: "Latest",
    title: "Modern Equipment",
    description:
      "State-of-the-art medical technology for accurate diagnosis.",
    bg: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    border: "border-cyan-200",
    valueColor: "text-cyan-600",
  },
  {
    icon: "⏱️",
    value: "< 15 min",
    title: "Wait Time",
    description:
      "Efficient scheduling ensures minimal waiting for every patient.",
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    border: "border-amber-200",
    valueColor: "text-amber-600",
  },
  {
    icon: "🚑",
    value: "24/7",
    title: "Emergency Care",
    description:
      "Round-the-clock emergency helpline for urgent medical needs.",
    bg: "bg-red-50",
    iconBg: "bg-red-100",
    border: "border-red-200",
    valueColor: "text-red-600",
  },
  {
    icon: "💊",
    value: "30+",
    title: "Specialisations",
    description:
      "A broad range of specialist services all under one roof.",
    bg: "bg-pink-50",
    iconBg: "bg-pink-100",
    border: "border-pink-200",
    valueColor: "text-pink-600",
  },
  {
    icon: "💰",
    value: "Fair",
    title: "Affordable Pricing",
    description:
      "Transparent, competitive pricing with no hidden charges.",
    bg: "bg-teal-50",
    iconBg: "bg-teal-100",
    border: "border-teal-200",
    valueColor: "text-teal-600",
  },
];

export default function TrustSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Built on Trust
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Why Patients Trust Us
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            Numbers, credentials and commitments that speak for themselves.
          </p>
        </div>

        {/* Trust Items Grid — 4 columns on desktop */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className={`group flex flex-col gap-3 ${item.bg} border ${item.border} rounded-2xl p-5 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl ${item.iconBg} flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-200`}
              >
                {item.icon}
              </div>

              {/* Value + Title */}
              <div>
                <p className={`text-2xl font-extrabold ${item.valueColor} leading-tight`}>
                  {item.value}
                </p>
                <p className="text-sm font-bold text-slate-800 mt-0.5">
                  {item.title}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Accreditation bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 py-6 px-8 rounded-2xl border border-slate-100 bg-slate-50">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider shrink-0">
            Trusted & Recognised By
          </p>
          {[
            "🏛️ Indian Medical Association",
            "🩺 National Health Authority",
            "🏥 State Medical Council",
            "⭐ Google Verified Clinic",
          ].map((badge) => (
            <span
              key={badge}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-sm"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
