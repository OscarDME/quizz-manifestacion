"use client";

import CTAButton from "../common/CTAButton";

export default function OfferSection({
  productName,
  items = [],
  bonusesTitle,
  bonuses = [],
  priceUSD = 9.9,
  regularUSD = 29,
  ctaLabel,
  onCTA,
  productImageSrc = "/product-mockup.png", // 👉 pon tu imagen aquí (en /public)
  productImageAlt = "Mockup del producto",
  guaranteeText = "Garantía total 60 días · Reembolso sin preguntas",
  tagline = "Acceso digital inmediato",
}) {
  return (
    <section className="mb-10">
      <div className="relative overflow-hidden rounded-3xl border border-gray-200 shadow-sm">
        {/* Header con gradiente */}
        <div className="p-5 md:p-6 bg-gradient-to-tr from-violet-50 via-fuchsia-50 to-indigo-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
              {productName}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs md:text-sm font-semibold text-violet-700 ring-1 ring-violet-200">
              ⚡ {tagline}
            </span>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-5 md:p-6">
          {/* Items principales */}
          {items?.length > 0 && (
            <ul className="grid grid-cols-1 gap-3">
              {items.map((txt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-1 ring-emerald-200 bg-emerald-50">
                    <span className="text-[13px]">✅</span>
                  </span>
                  <p className="text-gray-900 text-sm leading-relaxed">{txt}</p>
                </li>
              ))}
            </ul>
          )}

          {/* Bonos */}
          {bonuses?.length > 0 && (
            <div className="mt-6">
              {bonusesTitle && (
                <h3 className="text-emerald-700 font-extrabold mb-2">
                  {bonusesTitle}
                </h3>
              )}
              <ul className="grid grid-cols-1 gap-3">
                {bonuses.map((txt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-3"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-1 ring-emerald-200 bg-white">
                      <span className="text-[13px]">🎁</span>
                    </span>
                    <p className="text-gray-900 text-sm leading-relaxed">{txt}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 📸 Imagen del producto (encima del CTA) */}
          <div className="mt-6 w-full md:w-3/4 mx-auto">
            <div className="relative">
              <img
                src={productImageSrc}
                alt={productImageAlt}
                className="w-full rounded-2xl object-cover shadow-md ring-1 ring-gray-200"
              />
              {/* brillo sutil */}
              <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-white/0 via-white/0 to-white/30" />
            </div>
          </div>

          {/* Bloque de precio */}
          <div className="mt-6 flex flex-col items-center">
            <div className="rounded-2xl border border-gray-100 bg-white p-4 w-full md:w-auto text-center">
              <div className="text-xs text-gray-500">Precio regular</div>
              <div className="text-sm line-through font-semibold text-gray-400">
                ${Number(regularUSD).toFixed(0)} USD
              </div>

              <div className="mt-1 text-3xl md:text-4xl font-black tracking-tight">
                ${Number(priceUSD).toFixed(2)}{" "}
                <span className="text-sm font-semibold text-gray-500">USD</span>
              </div>

              <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                🔒 Pago seguro · Acceso inmediato
              </div>
            </div>

            {/* CTA */}
            <div className="mt-5 w-full md:w-auto">
              <CTAButton
                label={ctaLabel || "Sí, quiero acceso ahora — $9.90"}
                onClick={onCTA}
              />
            </div>

            {/* Garantía */}
            <p className="mt-3 text-xs text-gray-500">{guaranteeText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
