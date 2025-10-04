"use client";

import CTAButton from "../common/CTAButton";

export default function ResultScreenHero({ hero }) {
  const {
    images = [],
    headline,
    badge,
    oldPriceUSD,
    newPriceUSD,
    productName,
    ctaLabel,
  } = hero || {};

  const image = images?.[0] || "/placeholder.webp";
  const priceOld = oldPriceUSD != null ? `$ ${oldPriceUSD.toFixed(2)}` : "—";
  const priceNow = newPriceUSD != null ? `$ ${newPriceUSD.toFixed(2)}` : "—";

  return (
    <section className="w-full max-w-3xl mx-auto text-center bg-white mb-8">
      {/* Imagen única */}
      <div className="relative rounded-2xl overflow-hidden shadow-md bg-white">
        <img src={image} alt="Resultado" className="w-full h-[420px] object-cover" />
      </div>

      {/* Headline */}
      <h1 className="text-2xl md:text-3xl font-extrabold leading-tight mt-6">
        {headline}
      </h1>

      {/* Tarjeta de precio */}
      <div className="mt-5 rounded-2xl overflow-hidden shadow-lg border border-violet-300 bg-white">
        {/* Barra superior morada */}
        <div className="bg-[var(--color-primary)] text-white text-[11px] md:text-sm font-bold py-2 tracking-wide">
          {badge}
        </div>

        {/* Cuerpo VERDE menta (como tu diseño) */}
        <div className="p-4 bg-[#EAFEF1]">
          <div className="flex items-center justify-between gap-3">
            {/* Nombre + precios */}
            <div className="text-left">
              <p className="text-[15px] font-semibold text-emerald-800">{productName}</p>
              <p className="text-[13px] line-through text-red-500/90 -mt-0.5">{priceOld}</p>
              <p className="text-2xl md:text-3xl font-extrabold text-emerald-700">{priceNow}</p>
            </div>

            {/* Pill informativo (sin “por día”) */}
            <div className="rounded-full border border-violet-300 bg-violet-50 text-violet-700 px-3 py-1 text-xs md:text-sm font-semibold">
              Pago único • Acceso de por vida
            </div>
          </div>

          {/* CTA */}
          <div className="mt-4">
            <CTAButton label={ctaLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
