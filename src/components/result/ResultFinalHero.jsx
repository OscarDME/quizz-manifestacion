// components/result/ResultFinalHero.jsx
"use client";

import CTAButton from "@/components/common/CTAButton";

export default function ResultFinalHero() {
  return (
    <section className="max-w-[860px] mx-auto px-4 py-8">
      {/* Imagen principal */}
      <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
        <img
          src="/result-hero-faceyoga.webp"
          alt="Resultados Face Yoga"
          className="w-full h-auto block"
          loading="lazy"
        />
      </div>

      {/* CTA */}
      <div className="mt-5">
        <CTAButton label="OBTENER MI PLAN 👉" />
      </div>

      {/* Trustpilot */}
      <div className="mt-3 flex justify-center">
        <img
          src="/trustpilot-5stars.webp"
          alt="Valoración 5 estrellas"
          className="h-8 w-auto"
          loading="lazy"
        />
      </div>
    </section>
  );
}
