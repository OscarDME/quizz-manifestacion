"use client";

import CTAButton from "../common/CTAButton";

export default function Closing({ priceUSD = 9.9, ctaLabel, onCTA }) {
  return (
    <section className="text-center mb-8">
      <p className="text-gray-900">
        Deja de adivinar. Di lo correcto. Haz que él sienta que contigo encaja.
        Entra hoy por ${priceUSD.toFixed(2)} y prueba hoy mismo tus 3 primeras frases.
      </p>
      <div className="mt-4">
        <CTAButton label={ctaLabel || "Sí, quiero empezar hoy — $9.90"} onClick={onCTA} />
      </div>
    </section>
  );
}
