// components/result/ResultSocialProofImages.jsx
"use client";

import React from "react";
import CTAButton from "@/components/common/CTAButton";

export default function ResultSocialProofImages({
  title = (
    <>
      <span className="font-extrabold">Comentarios</span> en las redes{" "}
      <span className="font-extrabold">sociales</span>
    </>
  ),
  images = [
    { src: "/social/fb-1.webp", alt: "Comentario 1" },
    { src: "/social/fb-2.webp", alt: "Comentario 2" },
    { src: "/social/fb-3.webp", alt: "Comentario 3" },
  ],
  ctaLabel = "OBTENER MI PLAN",
  trustImageSrc = "/trustpilot-5stars.webp",
}) {
  return (
    <section className="max-w-[820px] mx-auto px-4 py-8">
      <h2 className="text-center text-2xl md:text-3xl font-bold leading-tight mb-6">
        {title}
      </h2>

      {/* Siempre columna (mobile-first también en desktop) */}
      <div className="flex flex-col gap-6">
        {images.slice(0, 3).map((img, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow-md ring-1 ring-gray-200 bg-white"
          >
            <img
              src={img.src}
              alt={img.alt || `Comentario ${i + 1}`}
              className="w-full h-auto block"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {/* CTA + Trustpilot */}
        <div className="pt-2">
          <CTAButton label={ctaLabel} />
          <img
            src={trustImageSrc}
            alt="Calificación 5 estrellas — Trustpilot"
            className="mx-auto mt-3 h-8 w-auto"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
