"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, name }) {
  const safeImages =
    Array.isArray(images) && images.length > 0 ? images : [];
  const [activeIndex, setActiveIndex] = useState(0);

  const mainImage = safeImages[activeIndex] || "/Logo.jpg";

  return (
    <div className="space-y-5">
      <div
        className="relative w-full min-h-[220px] sm:min-h-[300px] md:min-h-[380px] overflow-hidden rounded-xl sm:rounded-2xl shadow-lg"
        style={{
          background: "color-mix(in srgb, var(--color-brand) 8%, #fff)",
          border: "1px solid var(--color-border)",
        }}
      >
        <Image
          src={mainImage}
          alt={name}
          fill
          className="object-contain p-2 transition-opacity duration-300"
          sizes="(max-width: 768px) 100vw, 60vw"
          priority
        />
      </div>
      {safeImages.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {safeImages.map((url, index) => (
            <button
              key={`${url}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="relative h-16 w-20 overflow-hidden rounded-lg border-2 transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
              style={{
                borderColor:
                  index === activeIndex
                    ? "var(--color-brand)"
                    : "var(--color-border)",
                boxShadow: index === activeIndex ? "0 0 0 2px var(--color-brand)" : "none",
              }}
            >
              <Image
                src={url}
                alt=""
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

