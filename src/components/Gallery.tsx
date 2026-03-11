"use client";

import { useState } from "react";
import { galleryImages } from "@/data/gallery";

/** Hide the <img> on load error so the gradient placeholder shows through */
function handleImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
            Tour Our Facility
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Our Clinic Gallery
          </h2>
          <p className="mt-4 text-slate-500 text-lg">
            Take a look inside our modern, clean, and welcoming clinic facility.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300"
              onClick={() => setActiveIndex(index)}
            >
              {/* Gradient placeholder — always visible, hidden by real img when loaded */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${image.placeholderColor} flex flex-col items-center justify-center gap-2`}
              >
                <span className="text-white/60 text-4xl">🏥</span>
                <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                  {image.label}
                </span>
              </div>

              {/* Real image — hides itself via onError when the file is missing */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                onError={handleImgError}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-end">
                <div className="w-full px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span className="text-white text-sm font-semibold drop-shadow">
                      {image.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Zoom icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/0 group-hover:bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-slate-700"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Info note */}
        <p className="text-center text-xs text-slate-400 mt-8">
          📸 Drop{" "}
          <code className="text-slate-500 bg-slate-100 px-1 py-0.5 rounded">
            clinic1.jpg – clinic6.jpg
          </code>{" "}
          into{" "}
          <code className="text-slate-500 bg-slate-100 px-1 py-0.5 rounded">
            public/images/
          </code>{" "}
          to replace the gradient placeholders.
        </p>
      </div>

      {/* ── Lightbox Modal ── */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gradient placeholder behind lightbox image */}
            <div
              className={`relative w-full aspect-[16/9] bg-gradient-to-br ${galleryImages[activeIndex].placeholderColor} flex items-center justify-center`}
            >
              <span className="text-white/40 text-6xl">🏥</span>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                onError={handleImgError}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Label bar */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-4 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white font-bold text-lg">
                  {galleryImages[activeIndex].label}
                </p>
                <p className="text-white/60 text-sm">
                  {activeIndex + 1} / {galleryImages.length}
                </p>
              </div>
            </div>

            {/* ← Prev */}
            <div className="absolute inset-y-0 left-0 flex items-center px-3">
              <button
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + galleryImages.length) % galleryImages.length
                  )
                }
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white text-xl transition"
                aria-label="Previous image"
              >
                ‹
              </button>
            </div>

            {/* → Next */}
            <div className="absolute inset-y-0 right-0 flex items-center px-3">
              <button
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % galleryImages.length)
                }
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white text-xl transition"
                aria-label="Next image"
              >
                ›
              </button>
            </div>

            {/* ✕ Close */}
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition"
              aria-label="Close gallery"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
