import { testimonials } from "@/data/testimonials";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          className={`w-4 h-4 ${i < rating ? "text-amber-400" : "text-slate-300"}`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-600 rounded-full opacity-5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-cyan-500 rounded-full opacity-5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-blue-400 uppercase tracking-widest mb-3">
            Patient Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            What Our Patients Say
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Real stories from real patients. We are proud of every review.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="group flex flex-col gap-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="text-blue-400 text-5xl leading-none font-serif select-none">
                &ldquo;
              </div>

              {/* Review text */}
              <p className="text-slate-300 text-sm leading-relaxed flex-1 -mt-4">
                {t.review}
              </p>

              {/* Star rating */}
              <StarRating rating={t.rating} />

              {/* Divider */}
              <div className="border-t border-white/10" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary stat bar */}
        <div className="mt-16 grid grid-cols-3 gap-4 border border-white/10 rounded-2xl p-6 bg-white/5 backdrop-blur-sm">
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "500+", label: "Reviews Collected" },
            { value: "98%", label: "Patients Satisfied" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                {stat.value}
              </p>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
