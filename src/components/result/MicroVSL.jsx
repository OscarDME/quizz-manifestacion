"use client";

import CTAButton from "../common/CTAButton";

export default function MicroVSL({
  bullets = [],
  ctaLabel,
  onCTA,
  imageSrc = "/love-language-cover.png", // cámbialo por tu asset
  imageAlt = "Guía de Frases y Love Language",
  title = "Lo esencial que te llevas hoy",
}) {
  return (
    <section className="relative rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-indigo-50 p-0 mb-8 overflow-hidden shadow-sm">
      {/* Deco glow */}
      <div className="pointer-events-none absolute -top-24 -right-28 h-64 w-64 rounded-full bg-fuchsia-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-28 h-64 w-64 rounded-full bg-indigo-300/30 blur-3xl" />

      {/* Imagen superior */}
      <div className="relative">
        <div className="aspect-[16/7] w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Heading sobre la imagen (opcional) */}
        {title && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-1.5 text-white text-sm sm:text-base font-semibold backdrop-blur-sm shadow-md">
              <span className="text-lg">✨</span>
              {title}
            </span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="px-4 sm:px-6 md:px-7 py-5">
        {/* Bullets bonitos */}
        <ul className="space-y-3">
          {bullets.map((b, i) => (
            <li key={i} className="group">
              <div className="flex items-start gap-3 rounded-2xl bg-white/80 backdrop-blur ring-1 ring-violet-100 px-3.5 py-3 transition-all duration-200 hover:shadow-md hover:bg-white">
                {/* Icono/medalla */}
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-white text-sm font-extrabold shadow-md group-hover:scale-[1.03] transition">
                  {i + 1}
                </span>

                {/* Texto */}
                <p className="text-[15px] leading-relaxed text-gray-900">
                  {b}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-6 text-center">
          <CTAButton label={ctaLabel || "Añadir al carrito — $9.90"} onClick={onCTA} />
        </div>

        {/* Notita sutil */}
        <p className="mt-3 text-center text-xs text-gray-500">
          Acceso digital inmediato · Garantía 60 días
        </p>
      </div>
    </section>
  );
}
