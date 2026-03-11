import { clinicInfo } from "@/data/clinic";

const credentials = [
  { icon: "🎓", text: "MBBS, MD — General Medicine" },
  { icon: "🏥", text: "10+ Years Clinical Experience" },
  { icon: "🌟", text: "5000+ Patients Successfully Treated" },
  { icon: "📋", text: "Member — Indian Medical Association" },
];

export default function Doctor() {
  const whatsappUrl = `https://wa.me/${clinicInfo.whatsapp}`;

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* ── Left: Doctor Image ── */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-xs">
              {/* Decorative card accent */}
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-blue-200 opacity-30" />

              {/* Image area */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100 shadow-xl aspect-[3/4] flex items-end justify-center">
                {/* SVG placeholder illustration */}
                <svg
                  viewBox="0 0 200 280"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-3/4 drop-shadow-md"
                >
                  <ellipse cx="100" cy="52" rx="36" ry="38" fill="#94A3B8" />
                  <rect x="88" y="84" width="24" height="18" rx="4" fill="#94A3B8" />
                  <path d="M40 105 Q60 96 100 98 Q140 96 160 105 L168 240 H32 Z" fill="white" />
                  <path d="M100 98 L80 140 L60 105" fill="#E2E8F0" />
                  <path d="M100 98 L120 140 L140 105" fill="#E2E8F0" />
                  <path
                    d="M90 130 Q85 155 95 165 Q105 175 115 165 Q125 155 120 130"
                    stroke="#3B82F6"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle cx="102" cy="168" r="6" fill="#3B82F6" />
                  <path d="M40 110 Q20 145 30 175 L48 170 Q42 148 58 120 Z" fill="white" />
                  <path d="M160 110 Q180 145 170 175 L152 170 Q158 148 142 120 Z" fill="white" />
                </svg>

                {/* Badge on image */}
                <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  Chief Doctor
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Doctor Introduction ── */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
                Meet Your Doctor
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                {clinicInfo.doctor}
              </h2>
              <p className="text-blue-600 font-medium mt-1">
                Senior Physician & Founder, {clinicInfo.name}
              </p>
            </div>

            <p className="text-slate-600 leading-relaxed text-base">
              With over a decade of clinical experience, {clinicInfo.doctor} is
              dedicated to delivering the highest standard of patient-centred
              care. Combining evidence-based medicine with a compassionate
              approach, every patient receives personalised attention and a
              tailored treatment plan.
            </p>

            {/* Credentials */}
            <ul className="flex flex-col gap-3">
              {credentials.map((cred) => (
                <li key={cred.text} className="flex items-center gap-3">
                  <span className="text-xl shrink-0">{cred.icon}</span>
                  <span className="text-sm text-slate-700 font-medium">{cred.text}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book a Consultation
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
