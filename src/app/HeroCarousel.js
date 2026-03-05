"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const FALLBACK_SLIDES = ["/Cover.png"];

export default function HeroCarousel() {
  const [slides, setSlides] = useState(FALLBACK_SLIDES);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch("/api/carousel")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.slides) && data.slides.length > 0) {
          setSlides(data.slides);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl h-48 sm:h-56 md:h-72 shadow-lg transition-shadow duration-300 hover:shadow-xl" style={{ background: "color-mix(in srgb, var(--color-brand) 15%, #fff)" }}>
      {slides.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={src}
            alt="Cover"
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 80vw"
            priority={i === 0}
          />
        </div>
      ))}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
            className="absolute left-1 sm:left-2 top-1/2 z-20 -translate-y-1/2 rounded-full p-2.5 sm:p-2 shadow min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
            style={{ background: "rgba(255,255,255,0.95)" }}
            aria-label="Previous"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setCurrent((c) => (c + 1) % slides.length)}
            className="absolute right-1 sm:right-2 top-1/2 z-20 -translate-y-1/2 rounded-full p-2.5 sm:p-2 shadow min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
            style={{ background: "rgba(255,255,255,0.95)" }}
            aria-label="Next"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  i === current ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/80"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
