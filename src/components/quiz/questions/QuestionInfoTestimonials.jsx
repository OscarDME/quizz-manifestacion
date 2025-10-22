import React from "react";

export function QuestionInfoTestimonials({
  question,        // título principal
  subtitle,        // línea pequeña arriba
  testimonials = [], // [{ imageBefore, imageAfter, avatar, name, location, text }]
  onSelect,
  ctaLabel,
}) {
  const t = testimonials?.[0] || {};

  return (
    <div className="text-center max-w-md mx-auto px-4">
      {/* Headline */}
      {question && (
        <h2 className="text-[22px] md:text-2xl font-extrabold mb-1 leading-snug">
          {question}
        </h2>
      )}

      {/* Subheadline (conteo de personas) */}
      {subtitle && (
        <p className="text-[13px] md:text-sm text-gray-600 mb-4">
          {subtitle}
        </p>
      )}

      {/* Before / After */}
      <div className="flex items-center justify-center gap-4 mb-4">
        {t.imageBefore && (
          <img
            src={t.imageBefore}
            alt="Antes"
            className="w-40 h-40 rounded-xl object-cover"
          />
        )}

        {/* Flechas */}
        <div className="text-3xl md:text-4xl text-[var(--color-primary)]">
          ➤➤
        </div>

        {t.imageAfter && (
          <img
            src={t.imageAfter}
            alt="Después"
            className="w-40 h-40 rounded-xl object-cover"
          />
        )}
      </div>

      {/* Texto del testimonio/copy grande */}
      {t.text && (
        <p className="text-gray-800 text-sm md:text-base mb-5">
          {t.text}
        </p>
      )}

      <button
        onClick={onSelect}
        className="w-full py-4 rounded-full font-semibold text-white
                   bg-[var(--color-primary)] hover:opacity-95 active:scale-[0.98]
                   transition-all"
      >
        {ctaLabel || "CONTINUAR"}
      </button>
    </div>
  );
}
