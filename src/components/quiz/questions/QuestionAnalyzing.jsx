"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export function QuestionAnalyzing({
  headline,
  subheadline,
  testimonials = [],
  onSelect, // para mantener la firma común (avanzar)
  onFinish, // opcional
  durationMs = 4500,
}) {
  const [progress, setProgress] = useState(0);
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);
  const slideRef = useRef(null);

  // aseguramos siempre 3 slides (si faltan, se repiten)
  const slides = useMemo(() => {
    if (!Array.isArray(testimonials) || testimonials.length === 0) return [];
    if (testimonials.length >= 3) return testimonials.slice(0, 3);
    const out = [];
    while (out.length < 3) {
      out.push(testimonials[out.length % testimonials.length]);
    }
    return out;
  }, [testimonials]);

  // Progreso suave 0→100
  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);

      // Avance del carrusel en 3 pasos
      const step = Math.floor((pct / 100) * slides.length);
      // clamp 0..slides.length-1
      setIndex(Math.min(slides.length - 1, Math.max(0, step)));

      if (pct >= 100) {
        clearInterval(intervalRef.current);
        // pequeña pausa y avanzamos
        setTimeout(() => {
          if (typeof onFinish === "function") onFinish();
          else if (typeof onSelect === "function") onSelect(); // mantener convención
        }, 400);
      }
    };

    intervalRef.current = setInterval(tick, 30);
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationMs, slides.length]);

  // translateX del carrusel
  const translate = `translateX(-${index * 100}%)`;

  return (
    <div className="w-full mx-auto max-w-2xl text-center px-4">
      {/* Barra + porcentajes */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
          <span>Analizando tu perfil…</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-[var(--color-primary)] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mt-3">aguarda un momento…</p>
      </div>

      {/* Headline grande */}
      {headline && (
        <h2
          className="text-2xl md:text-3xl font-extrabold leading-tight mb-3"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {subheadline && (
        <p
          className="text-gray-600 mb-6"
          dangerouslySetInnerHTML={{ __html: subheadline }}
        />
      )}

      {/* Carrusel responsive (siempre dentro del contenedor) */}
      {slides.length > 0 && (
        <div className="relative mt-4">
          <div className="overflow-hidden rounded-2xl">
            <div
              ref={slideRef}
              className="flex w-full transition-transform duration-500 ease-out"
              style={{ transform: translate }}
            >
              {slides.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-1">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 text-left p-4 md:p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-10 h-10 rounded-full object-cover border border-gray-200"
                      />
                      <div>
                        <div className="font-semibold leading-tight">
                          {t.name}
                        </div>
                        {t.handle && (
                          <div className="text-xs text-gray-500">
                            {t.handle}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Estrellitas */}
                    {!!t.rating && (
                      <div
                        className="text-amber-400 text-sm mb-2"
                        aria-label={`${t.rating} estrellas`}
                      >
                        {"★".repeat(Math.max(0, Math.min(5, t.rating)))}
                        <span className="text-gray-300">
                          {"★".repeat(Math.max(0, 5 - t.rating))}
                        </span>
                      </div>
                    )}

                    <p className="text-gray-800 text-[15px] leading-relaxed">
                      {t.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {slides.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full transition-all ${
                  i === index ? "bg-[var(--color-primary)] w-6" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
