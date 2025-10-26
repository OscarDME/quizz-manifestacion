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

      {/* ===== Tarjeta de Garantía 30 días (debajo del pricing) ===== */}
      <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 shadow-sm p-4 mb-6">
        <div className="flex items-start gap-3">
          <img
            src="/garantia-30d.webp"
            alt="Sello de garantía de 30 días"
            className="h-12 w-12 object-contain select-none"
            draggable={false}
            loading="lazy"
          />
          <div className="flex-1">
            <h4 className="font-extrabold text-emerald-800 text-base">
              Garantía incondicional de 30 días
            </h4>
            <p className="text-[14px] leading-6 text-emerald-900/90">
              Pruébalo sin riesgo. Si en los primeros 30 días no ves el valor o simplemente no es para ti, te devolvemos el 100% de tu inversión —{" "}
              <span className="font-semibold">sin preguntas</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
