"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Props esperadas:
 * - headline (HTML permitido)
 * - subheadline (string)
 * - durationMs (number) -> duración total de la “carga”
 * - testimonials: [{avatar, name, handle, rating, text}]
 * - onSelect: callback cuando termina (avanza de pregunta)
 */
export function QuestionAnalyzingAlt({
  headline,
  subheadline,
  durationMs = 4500,
  testimonials = [],
  onSelect,
}) {
  const [progress, setProgress] = useState(0);
  const [idx, setIdx] = useState(0);

  // Evita divisiones por cero
  const safeDuration = Math.max(1200, Number(durationMs) || 4500);
  const tickMs = 30; // actualización muy fluida
  const steps = Math.ceil(safeDuration / tickMs);
  const perStep = 100 / steps;

  // Cada testimonio dura lo mismo que un “tercio” del total
  const slideEveryMs = Math.floor(safeDuration / Math.max(1, testimonials.length || 3));

  useEffect(() => {
    let t = 0;
    const int = setInterval(() => {
      t += 1;
      setProgress((p) => Math.min(100, p + perStep));
    }, tickMs);

    // Cambio de slide
    const rot = setInterval(() => {
      setIdx((i) => {
        const n = testimonials.length;
        return n ? (i + 1) % n : 0;
      });
    }, slideEveryMs);

    const timeout = setTimeout(() => {
      clearInterval(int);
      clearInterval(rot);
      setProgress(100);
      // avanza automáticamente
      if (typeof onSelect === "function") onSelect();
    }, safeDuration + 80);

    return () => {
      clearInterval(int);
      clearInterval(rot);
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeDuration, slideEveryMs, testimonials.length]);

  const current = useMemo(
    () => (testimonials.length ? testimonials[idx] : null),
    [idx, testimonials]
  );

  return (
    <div className="max-w-3xl mx-auto text-center px-4">
      {/* Barra superior delgada */}
      <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
        <span>Creando tu plan personalizado…</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden mb-6">
        <div
          className="h-full rounded-full transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%`, background: "var(--color-primary)" }}
        />
      </div>

      {/* Headline morada con peso fuerte */}
      {headline && (
        <h2
          className="text-3xl md:text-4xl font-extrabold mb-2 leading-tight text-[var(--color-primary)]"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {subheadline && (
        <p className="text-sm md:text-base text-[var(--color-primary)]/80 mb-6 font-medium">
          {subheadline}
        </p>
      )}

      {/* Tarjeta del testimonio (carousel automático) */}
      {current && (
        <div className="mx-auto max-w-2xl">
          <div className="relative rounded-2xl bg-white border border-[var(--color-primary)]/20 shadow-sm p-4 md:p-5 text-left transition-all">
            <div className="flex items-center gap-3 mb-2">
              <img
                src={current.avatar}
                alt={current.name}
                className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover"
              />
              <div>
                <div className="font-semibold text-gray-900">{current.name}</div>
                {current.handle && (
                  <div className="text-xs text-gray-500">{current.handle}</div>
                )}
                {/* estrellitas */}
                <div className="text-amber-400 text-sm leading-none mt-1">
                  {"★".repeat(current.rating || 5)}
                </div>
              </div>
            </div>
            <p className="text-gray-700 md:text-base text-sm">{current.text}</p>

            {/* indicadores */}
            {testimonials.length > 1 && (
              <div className="flex justify-center gap-1 mt-4">
                {testimonials.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx ? "w-6 bg-[var(--color-primary)]" : "w-3 bg-violet-200"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
