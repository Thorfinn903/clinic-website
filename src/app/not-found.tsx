import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4">
      <div className="max-w-md w-full text-center">

        {/* Animated 404 */}
        <div className="relative mb-8">
          <div className="text-[8rem] sm:text-[10rem] font-extrabold text-blue-100 leading-none select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-blue-600/10 flex items-center justify-center">
              <span className="text-5xl" aria-hidden="true">🏥</span>
            </div>
          </div>
        </div>

        {/* Message */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-slate-500 text-base leading-relaxed mb-8">
          Sorry, we couldn&apos;t find the page you were looking for. It may
          have been moved or no longer exists.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200"
          >
            ← Go to Homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-slate-300 text-slate-700 font-bold hover:border-blue-400 hover:text-blue-600 active:scale-95 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-400 mb-4 font-medium">
            You might be looking for:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: "Services", href: "/services" },
              { label: "About", href: "/about" },
              { label: "Gallery", href: "/gallery" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
