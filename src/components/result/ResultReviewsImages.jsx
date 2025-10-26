// components/result/ResultReviewsImages.jsx
"use client";

import React from "react";
import CTAButton from "@/components/common/CTAButton";

export default function ResultReviewsImages({
  title = "A los usuarios les encanta Face Yoga",
  images = [
    "/reviews-1.webp",
    "/reviews-2.webp",
    "/reviews-3.webp",
  ],
  ctaLabel = "OBTENER MI PLAN 👉",
  showCTA = true,
  onCTA,
}) {
  const handleCTA = () => {
    if (typeof onCTA === "function") onCTA();
  };

  return (
    <section className="max-w-[820px] mx-auto px-4 py-8">
      <h2 className="text-center text-2xl md:text-3xl font-extrabold leading-tight">
        {title.split("Face Yoga")[0]}
        <span className="text-gray-900">Face <span className="font-extrabold">Yoga</span></span>
        {title.split("Face Yoga")[1] || ""}
      </h2>

      <div className="mt-6 space-y-6">
        {images.map((src, i) => (
          <figure
            key={i}
            className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm"
          >
            <img
              src={src}
              alt={`Opinión ${i + 1}`}
              loading="lazy"
              className="w-full h-auto block"
            />
          </figure>
        ))}
      </div>

      {showCTA && (
        <div className="mt-6">
          <CTAButton label={ctaLabel} onClick={handleCTA} />
        </div>
      )}
    </section>
  );
}
