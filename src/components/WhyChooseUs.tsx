import { clinicInfo } from "@/data/clinic";

const features = [
  {
    icon: "👨‍⚕️",
    title: "Experienced Doctors",
    description:
      "Our team of highly qualified physicians bring years of specialised expertise to every consultation.",
    accent: "border-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    icon: "🔧",
    title: "Modern Equipment",
    description:
      "We invest in the latest medical technology to ensure accurate diagnosis and effective treatment.",
    accent: "border-cyan-500",
    iconBg: "bg-cyan-50",
  },
  {
    icon: "💰",
    title: "Affordable Treatments",
    description:
      "Quality healthcare should be accessible. We offer transparent, competitive pricing for all services.",
    accent: "border-green-500",
    iconBg: "bg-green-50",
  },
  {
    icon: "😊",
    title: "Friendly Staff",
    description:
      "Our caring team ensures every visit is comfortable, respectful, and stress-free for you and your family.",
    accent: "border-yellow-500",
    iconBg: "bg-yellow-50",
  },
  {
    icon: "🧹",
    title: "Clean Environment",
    description:
      "We maintain the highest standards of hygiene and cleanliness throughout our entire facility.",
    accent: "border-pink-500",
    iconBg: "bg-pink-50",
  },
  {
    icon: "🚑",
    title: "Emergency Care",
    description:
      "Our rapid-response emergency services are available to handle urgent medical situations promptly.",
    accent: "border-red-500",
    iconBg: "bg-red-50",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Our Strengths
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Why Choose Our Clinic
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            {clinicInfo.name} is built on trust, expertise, and a genuine
            commitment to your wellbeing.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`group flex flex-col gap-4 bg-white border border-slate-100 border-l-4 ${feature.accent} rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${feature.iconBg} shrink-0`}
              >
                {feature.icon}
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 p-10 text-center text-white shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
            Ready to experience the difference?
          </h3>
          <p className="text-blue-100 mb-6 text-base">
            Book your appointment today and take the first step towards better
            health.
          </p>
          <a
            href={`https://wa.me/${clinicInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white text-blue-600 font-bold text-base hover:bg-blue-50 active:scale-95 transition-all duration-200 shadow"
          >
            Book an Appointment →
          </a>
        </div>

      </div>
    </section>
  );
}
