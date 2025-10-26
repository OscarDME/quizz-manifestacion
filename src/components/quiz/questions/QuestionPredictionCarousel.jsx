"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";

export function QuestionPredictionCarousel({
  // Muestra: “... antes del {fecha}”
  deadlineMonths = 1,       // ← meses desde hoy para la fecha objetivo
  locale = "es-ES",
  autoIntervalMs = 2000,    // auto-cambio de slide
  question,                 // si lo pasas, se usa tal cual (sin construir)
  images = { before: "", after: "", beforeLabel: "Ahora", afterLabel: "Tu meta" },
  badFeatures = [],
  goodFeatures = [],
  ctaLabel = "CONTINUAR",
  onSelect,
}) {
  const [slide, setSlide] = useState(0); // 0 = malo/rojo, 1 = bueno/verde
  const isBad = slide === 0;
  const list = isBad ? badFeatures : goodFeatures;

  // ---- Titular “antes del {fecha}” (hoy + deadlineMonths) ----
  const headline = useMemo(() => {
    if (question) return question;
    const end = new Date();
    end.setMonth(end.getMonth() + (Number.isFinite(deadlineMonths) ? deadlineMonths : 1));
    const fmt = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" });
    return (
      <>
        Según nuestras predicciones, disfrutarás de una piel con un aspecto más joven y menos
        grasa facial <strong>antes del {fmt.format(end)}</strong>.
      </>
    );
  }, [question, deadlineMonths, locale]);

  // ---- Auto scroll (rojo ⇄ verde) ----
  const pausedRef = useRef(false);
  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) setSlide((s) => (s + 1) % 2);
    }, autoIntervalMs);
    return () => clearInterval(id);
  }, [autoIntervalMs]);

  return (
    <div className="text-center" onMouseEnter={() => (pausedRef.current = true)} onMouseLeave={() => (pausedRef.current = false)}>
      <h2 className="text-xl font-bold leading-tight mb-4 max-w-[28rem] mx-auto">{headline}</h2>

      {/* Imágenes */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className={`text-sm font-semibold mb-1 ${isBad ? "text-rose-600" : "text-gray-600"}`}>{images.beforeLabel || "Ahora"}</p>
          <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100">
            {images.before && <img src={images.before} alt="Antes" className="w-full h-full object-cover" />}
          </div>
        </div>
        <div>
          <p className={`text-sm font-semibold mb-1 ${!isBad ? "text-green-600" : "text-gray-600"}`}>{images.afterLabel || "Tu meta"}</p>
          <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100">
            {images.after && <img src={images.after} alt="Después" className="w-full h-full object-cover" />}
          </div>
        </div>
      </div>

      {/* Carrusel de métricas */}
      <div className="rounded-2xl p-3 text-left bg-white shadow-sm">
        <div className="space-y-3">
          {list.map((f, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xl shrink-0 ${isBad ? "bg-rose-100 text-rose-600" : "bg-green-100 text-green-600"}`}>{f.icon}</div>
              <div>
                <p className="text-sm font-bold text-gray-900">{f.title}</p>
                <p className="text-[13px] text-gray-600">{f.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Indicadores */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button onClick={() => setSlide(0)} className={`h-2 w-12 rounded-full transition ${isBad ? "bg-rose-500" : "bg-gray-300 hover:bg-gray-400"}`} aria-label="Ver estado actual" />
          <button onClick={() => setSlide(1)} className={`h-2 w-12 rounded-full transition ${!isBad ? "bg-green-500" : "bg-gray-300 hover:bg-gray-400"}`} aria-label="Ver tu meta" />
        </div>
      </div>

      <button
        onClick={() => onSelect?.(isBad ? "bad" : "good")}
        className="mt-6 w-full py-3 rounded-full font-semibold text-white bg-[var(--color-primary)]
                   hover:bg-[var(--color-primary)]/95 shadow-md hover:shadow-lg active:scale-[0.98] transition"
      >
        {ctaLabel}
      </button>
    </div>
  );
}
