"use client";

import CTAButton from "../common/CTAButton";

export default function Guarantee({ text, ctaLabel, onCTA }) {
  if (!text) return null;
  return (
    <section className="mb-8">
      <h3 className="text-lg md:text-xl font-extrabold">Garantía 60 días</h3>
      <p className="text-gray-800 mt-2">{text}</p>
      <div className="mt-4 text-center">
        <CTAButton label={ctaLabel || "Acceso inmediato — $9.90"} onClick={onCTA} />
      </div>
    </section>
  );
}
