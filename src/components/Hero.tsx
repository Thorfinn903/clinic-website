import { clinicInfo } from "@/data/clinic";

export default function Hero() {
  const whatsappUrl = `https://wa.me/${clinicInfo.whatsapp}`;

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-100 rounded-full opacity-40 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* ── Left: Text Content ── */}
          <div className="flex flex-col gap-6 order-2 md:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Trusted Healthcare in {clinicInfo.city}
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Quality Healthcare{" "}
              <span className="text-blue-600">for Your Family</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              At {clinicInfo.name}, we provide compassionate, expert medical
              care for patients of all ages. From routine check-ups to
              specialised treatments — your health is our priority.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold text-base shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book Appointment
              </a>

              <a
                href={`tel:${clinicInfo.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-300 text-slate-700 font-semibold text-base hover:border-blue-500 hover:text-blue-600 active:scale-95 transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call Us Now
              </a>
            </div>

            {/* Trust Stats */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-200">
              {[
                { value: "5000+", label: "Patients Treated" },
                { value: "10+", label: "Years Experience" },
                { value: "15+", label: "Specialisations" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl font-extrabold text-blue-600">{stat.value}</span>
                  <span className="text-sm text-slate-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Doctor Image ── */}
          <div className="flex items-center justify-center order-1 md:order-2">
            <div className="relative w-full max-w-sm">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-400 to-cyan-400 opacity-20 blur-xl scale-105" />
              {/* Image card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 shadow-2xl aspect-[4/5] flex items-end justify-center">
                {/* Placeholder illustration when no image is available */}
                <div className="w-full h-full flex flex-col items-center justify-end pb-0">
                  {/* Body silhouette */}
                  <svg
                    viewBox="0 0 200 280"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3/4 drop-shadow-lg"
                  >
                    {/* Head */}
                    <ellipse cx="100" cy="52" rx="36" ry="38" fill="#CBD5E1" />
                    {/* Neck */}
                    <rect x="88" y="84" width="24" height="18" rx="4" fill="#CBD5E1" />
                    {/* Lab coat body */}
                    <path d="M40 105 Q60 96 100 98 Q140 96 160 105 L168 240 H32 Z" fill="white" />
                    {/* Coat lapels */}
                    <path d="M100 98 L80 140 L60 105" fill="#E2E8F0" />
                    <path d="M100 98 L120 140 L140 105" fill="#E2E8F0" />
                    {/* Stethoscope */}
                    <path
                      d="M90 130 Q85 155 95 165 Q105 175 115 165 Q125 155 120 130"
                      stroke="#3B82F6"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="102" cy="168" r="6" fill="#3B82F6" />
                    {/* Arms */}
                    <path d="M40 110 Q20 145 30 175 L48 170 Q42 148 58 120 Z" fill="white" />
                    <path d="M160 110 Q180 145 170 175 L152 170 Q158 148 142 120 Z" fill="white" />
                  </svg>
                </div>

                {/* Doctor name tag overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm px-5 py-3">
                  <p className="font-bold text-slate-800 text-base">{clinicInfo.doctor}</p>
                  <p className="text-xs text-blue-600 font-medium">{clinicInfo.name}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
