"use client";

import CTAButton from "../common/CTAButton";

export default function FAQ({ items = [], ctaLabel, onCTA }) {
  if (!items?.length) return null;
  return (
    <section className="mb-8">
      <h3 className="text-lg md:text-xl font-extrabold">FAQ</h3>
      <div className="mt-3 space-y-3">
        {items.map(([q, a], i) => (
          <details key={i} className="rounded-xl border border-gray-200 p-3">
            <summary className="font-semibold cursor-pointer">{q}</summary>
            <p className="text-gray-700 mt-2">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-4 text-center">
        <CTAButton label={ctaLabel || "Agregar al carrito — $9.90"} onClick={onCTA} />
      </div>
    </section>
  );
}
