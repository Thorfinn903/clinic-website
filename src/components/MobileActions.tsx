import { clinicInfo } from "@/data/clinic";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

/**
 * MobileActions — fixed bottom action bar, visible only on mobile (md:hidden).
 * Shows quick Call and WhatsApp buttons for immediate patient contact.
 *
 * Add `pb-16 md:pb-0` to <main> in layout.tsx so page content is not hidden
 * behind this bar on mobile.
 */
export default function MobileActions() {
  const whatsappUrl = `https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(
    `Hi ${clinicInfo.name}! I'd like to book an appointment.`
  )}`;

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex items-stretch border-t border-slate-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      role="navigation"
      aria-label="Quick contact actions"
    >
      {/* ── Call Button ── */}
      <a
        href={`tel:${clinicInfo.phone}`}
        className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors duration-200 border-r border-slate-200"
        aria-label={`Call ${clinicInfo.name} at ${clinicInfo.phone}`}
      >
        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-blue-600"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
        </div>
        <span className="text-xs font-bold text-slate-700">Call Now</span>
      </a>

      {/* ── WhatsApp Button ── */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center gap-1 py-3 bg-green-500 hover:bg-green-600 active:bg-green-700 transition-colors duration-200"
        aria-label={`Book appointment via WhatsApp with ${clinicInfo.name}`}
      >
        <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center">
          <WhatsAppIcon className="w-4 h-4 text-white" />
        </div>
        <span className="text-xs font-bold text-white">Book Appointment</span>
      </a>

      {/* ── Directions Button ── */}
      <a
        href={`https://maps.google.com/?q=${encodeURIComponent(
          `${clinicInfo.address}, ${clinicInfo.city}`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors duration-200 border-l border-slate-200"
        aria-label={`Get directions to ${clinicInfo.name}`}
      >
        <div className="w-9 h-9 rounded-full bg-cyan-100 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-cyan-600"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <span className="text-xs font-bold text-slate-700">Directions</span>
      </a>
    </div>
  );
}
