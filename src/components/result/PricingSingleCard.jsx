// components/quiz/PricingSingleCard.jsx
"use client";

import React from "react";
import CTAButton from "@/components/common/CTAButton";

export default function PricingSingleCard({
  title = "Acceso completo a Tu Plan Personalizado del Reto Face Yoga de 28 dias",
  priceUSD = 9.9,
  regularUSD = 49.99, // pon null para ocultarlo
  ctaText,
  onCTA,
}) {
  const price = priceUSD.toFixed(2);
  const regular =
    typeof regularUSD === "number" ? `$${regularUSD.toFixed(2)}` : null;

  const label = ctaText || `OBTENER MI PLAN — $${price}`;

  return (
    <section className="max-w-[880px] mx-auto px-4 mt-6">
      <div className="rounded-2xl border-2 border-fuchsia-300 bg-white shadow-sm">
        {/* CONTENEDOR SIEMPRE EN COLUMNA (SIN md:*) */}
        <div className="p-5 flex flex-col gap-4">
          {/* Título + precio */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                Pago único
              </span>
              {regular && (
                <span className="text-sm text-gray-400 line-through">
                  {regular}
                </span>
              )}
            </div>

            <h3 className="text-xl font-extrabold leading-tight">
              {title}
            </h3>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-[var(--color-primary)]">
                ${price}
              </span>
              <span className="text-xs font-semibold text-gray-500">USD</span>
            </div>
          </div>

          {/* CTA SIEMPRE A LO ANCHO */}
          <div onClick={() => onCTA?.()}>
            <CTAButton label={label} />
          </div>

          {/* Nota de confianza */}
          <p className="text-xs text-gray-500 text-center">
            Pago seguro · Acceso inmediato · Soporte al cliente
          </p>
        </div>
      </div>
    </section>
  );
}
