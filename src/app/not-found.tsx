import Link from "next/link";
import type { Metadata } from "next";
import { clinicInfo } from "@/data/clinic";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-24 text-center">
      {/* Large 404 */}
      <div className="relative mb-8 select-none">
        <span className="text-[9rem] sm:text-[12rem] font-extrabold text-slate-100 leading-none pointer-events-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center shadow-2xl shadow-blue-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 text-white"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
        Page Not Found
      </h1>

      {/* Description */}
      <p className="text-slate-500 text-lg max-w-md mb-10 leading-relaxed">
        The page you are looking for doesn&apos;t exist or has been moved.
        Let us help you find what you need.
      </p>

      {/* Quick links */}
      <div className="flex flex-col sm:flex-row gap-3 mb-12">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          Go to Homepage
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-slate-200 text-slate-700 font-bold hover:border-blue-400 hover:text-blue-600 active:scale-95 transition-all duration-200"
        >
          Browse Services
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-slate-200 text-slate-700 font-bold hover:border-blue-400 hover:text-blue-600 active:scale-95 transition-all duration-200"
        >
          Contact Us
        </Link>
      </div>

      {/* Clinic name reminder */}
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
          <span className="text-white font-extrabold text-xs">
            {clinicInfo.name.charAt(0)}
          </span>
        </div>
        <span>{clinicInfo.name} — {clinicInfo.city}</span>
      </div>
    </main>
  );
}
