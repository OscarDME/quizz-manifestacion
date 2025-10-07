"use client";

import CTAButton from "../common/CTAButton";

export default function ResultFinalOffer({ data }) {
  if (!data) return null;

  const {
    heading,
    card = {},
    bonuses = {},
    guarantee = {},
  } = data;

  const {
    badge,
    oldPriceUSD,
    newPriceUSD,
    productName,
    ctaLabel,
  } = card;

  const priceOld = oldPriceUSD != null ? `$ ${oldPriceUSD.toFixed(2)}` : "—";
  const priceNow = newPriceUSD != null ? `$ ${newPriceUSD.toFixed(2)}` : "—";

  return (
    <section className="w-full max-w-3xl mx-auto text-center">
      {/* Título de la sección */}
      {heading && (
        <h2 className="text-xl md:text-2xl font-extrabold tracking-tight mb-3">
          {heading}
        </h2>
      )}

      {/* 🔁 Tarjeta de precio: idéntica a la del Hero */}
      <div className="mt-2 rounded-2xl overflow-hidden shadow-lg border border-violet-300 bg-white">
        {/* Barra superior morada */}
        <div className="bg-[var(--color-primary)] text-white text-[11px] md:text-sm font-bold py-2 tracking-wide">
          {badge}
        </div>

        {/* Cuerpo VERDE menta */}
        <div className="p-4 bg-[#EAFEF1]">
          <div className="flex items-center justify-between gap-3">
            {/* Nombre + precios */}
            <div className="text-left">
              <p className="text-[15px] font-semibold text-emerald-800">
                {productName}
              </p>
              <p className="text-[13px] line-through text-red-500/90 -mt-0.5">
                {priceOld}
              </p>
              <p className="text-2xl md:text-3xl font-extrabold text-emerald-700">
                {priceNow}
              </p>
            </div>

            {/* Pill informativo */}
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

      {/* Bonos */}
      {(bonuses?.title || bonuses?.items?.length) && (
        <div className="mt-8">
          <h3 className="text-base md:text-lg font-extrabold text-emerald-600">
            {bonuses.title}
          </h3>
          <p className="text-[13px] md:text-sm text-gray-600 mt-2 max-w-2xl mx-auto">
            Además del plan personalizado, recibirás estos bonos para acelerar tu
            proceso de adelgazamiento:
          </p>

          <ul className="text-left mt-4 space-y-3">
            {(bonuses.items || []).map((txt, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-green-600">✅</span>
                <span className="text-sm md:text-[15px] text-gray-800">
                  {txt}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 🔁 Tarjeta de precio: idéntica a la del Hero */}
      <div className="mt-8 rounded-2xl overflow-hidden shadow-lg border border-violet-300 bg-white">
        {/* Barra superior morada */}
        <div className="bg-[var(--color-primary)] text-white text-[11px] md:text-sm font-bold py-2 tracking-wide">
          {badge}
        </div>

        {/* Cuerpo VERDE menta */}
        <div className="p-4 bg-[#EAFEF1]">
          <div className="flex items-center justify-between gap-3">
            {/* Nombre + precios */}
            <div className="text-left">
              <p className="text-[15px] font-semibold text-emerald-800">
                {productName}
              </p>
              <p className="text-[13px] line-through text-red-500/90 -mt-0.5">
                {priceOld}
              </p>
              <p className="text-2xl md:text-3xl font-extrabold text-emerald-700">
                {priceNow}
              </p>
            </div>

            {/* Pill informativo */}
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

      {/* Garantía */}
      {(guarantee?.title || guarantee?.text || guarantee?.image) && (
        <div className="mt-8">
          <h4 className="text-emerald-700 font-extrabold">
            {guarantee.title}
          </h4>

          {guarantee.text && (
            <p className="text-sm text-gray-700 mt-3 max-w-2xl mx-auto bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              {guarantee.text}
            </p>
          )}

          {guarantee.image && (
            <img
              src={guarantee.image}
              alt="Sello de garantía"
              className="mx-auto mt-6 h-36 md:h-40"
            />
          )}
        </div>
      )}
    </section>
  );
}
