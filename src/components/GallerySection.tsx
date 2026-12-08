"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  MapPin,
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
} from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/hospitalData";
import { ScrollReveal } from "./ScrollReveal";

export function GallerySection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((curr) =>
          curr === null ? null : (curr + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((curr) =>
          curr === null
            ? null
            : (curr - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIdx]);

  const activePhoto = activeIdx !== null ? GALLERY_PHOTOS[activeIdx] : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-20 bg-gradient-to-b from-white to-[#F5F7F4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 bg-[#EAF3EE] text-[#0D4A3A] text-xs font-medium px-3.5 py-1.5 rounded-full mb-3">
                <Camera className="w-3.5 h-3.5" />
                Hospital &amp; Campus Gallery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] leading-[1.1] text-[#111C18]">
                Inside{" "}
                <span className="italic text-[#126E55]">Singh Life Care</span>{" "}
                Campuses
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4F5D57] max-w-md">
              Real photographs from our Rajdepur Tiraha hospital, NH-97 Nursing
              &amp; Paramedical campus, OPD chambers, and clinical team.
            </p>
          </div>
        </ScrollReveal>

        {/* Clean Bento Grid for all 5 real photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Photo 1 - Large Featured Campus */}
          <div className="md:col-span-7">
            <ScrollReveal variant="up" delayMs={0}>
              <button
                type="button"
                onClick={() => setActiveIdx(0)}
                className="group relative w-full h-[320px] sm:h-[400px] rounded-[24px] overflow-hidden border border-[#E2EAE4] bg-[#EFF5F0] text-left shadow-[0_12px_34px_rgba(13,74,58,0.06)] focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]"
              >
                <Image
                  src={GALLERY_PHOTOS[0].src}
                  alt={GALLERY_PHOTOS[0].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2820]/80 via-[#0D2820]/15 to-transparent" />
                <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#0D4A3A] flex items-center justify-center shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full mb-2">
                    <MapPin className="w-3 h-3" />
                    {GALLERY_PHOTOS[0].location}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl leading-tight">
                    {GALLERY_PHOTOS[0].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 mt-1 line-clamp-2">
                    {GALLERY_PHOTOS[0].caption}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          </div>

          {/* Photo 2 - Nursing & Paramedical Campus */}
          <div className="md:col-span-5">
            <ScrollReveal variant="up" delayMs={80}>
              <button
                type="button"
                onClick={() => setActiveIdx(1)}
                className="group relative w-full h-[320px] sm:h-[400px] rounded-[24px] overflow-hidden border border-[#E2EAE4] bg-[#EFF5F0] text-left shadow-[0_12px_34px_rgba(13,74,58,0.06)] focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]"
              >
                <Image
                  src={GALLERY_PHOTOS[1].src}
                  alt={GALLERY_PHOTOS[1].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2820]/80 via-[#0D2820]/15 to-transparent" />
                <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#0D4A3A] flex items-center justify-center shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full mb-2">
                    <MapPin className="w-3 h-3" />
                    {GALLERY_PHOTOS[1].location}
                  </span>
                  <h3 className="font-serif text-2xl leading-tight">
                    {GALLERY_PHOTOS[1].title}
                  </h3>
                  <p className="text-xs text-white/85 mt-1 line-clamp-2">
                    {GALLERY_PHOTOS[1].caption}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          </div>

          {/* Bottom 3 Photos */}
          {GALLERY_PHOTOS.slice(2).map((photo, offsetIdx) => {
            const photoIndex = offsetIdx + 2;
            return (
              <div key={photo.id} className="md:col-span-4">
                <ScrollReveal variant="up" delayMs={offsetIdx * 80}>
                  <button
                    type="button"
                    onClick={() => setActiveIdx(photoIndex)}
                    className="group relative w-full h-[260px] sm:h-[290px] rounded-[24px] overflow-hidden border border-[#E2EAE4] bg-[#EFF5F0] text-left shadow-[0_10px_28px_rgba(13,74,58,0.05)] focus:outline-none focus:ring-2 focus:ring-[#0D4A3A]"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2820]/80 via-[#0D2820]/15 to-transparent" />
                    <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 text-[#0D4A3A] flex items-center justify-center shadow-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-white/15 backdrop-blur-sm px-2.5 py-0.5 rounded-full mb-1.5">
                        <MapPin className="w-3 h-3" />
                        {photo.location}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl leading-tight">
                        {photo.title}
                      </h3>
                    </div>
                  </button>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0A1F18]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
        >
          <div className="relative w-full max-w-4xl bg-white rounded-[26px] overflow-hidden shadow-2xl border border-[#DCE6DF]">
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-[#EAF3EE] text-[#0D4A3A] flex items-center justify-center shadow-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#111C18] aspect-[16/10] w-full flex items-center justify-center">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />

              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIdx(
                    (activeIdx - 1 + GALLERY_PHOTOS.length) %
                      GALLERY_PHOTOS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0D4A3A] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  setActiveIdx((activeIdx + 1) % GALLERY_PHOTOS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#0D4A3A] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div>
                <p className="text-xs font-medium text-[#126E55]">
                  {activePhoto.location}
                </p>
                <h3 className="font-serif text-2xl text-[#111C18]">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-[#4F5D57] mt-0.5">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs font-medium text-[#0D4A3A] bg-[#EAF3EE] px-3 py-1.5 rounded-full self-start sm:self-center shrink-0">
                {activeIdx + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
