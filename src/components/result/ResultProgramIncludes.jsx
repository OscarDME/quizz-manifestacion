"use client";

import React, { useMemo } from "react";

export default function ResultProgramIncludes({
  title = "Tu Plan Personalizado del Reto FaceYoga de 28 dias incluye:",
  bullets = [
    "App exclusiva con acceso inmediato por correo",
    "Clases guiadas en video HD con demostraciones claras y ritmo natural",
    "Calendario interactivo de 28 días con rutinas en orden progresivo",
    "Plan facial personalizado (levantar párpados, reducir grasa facial, reafirmar la piel)",
    "Guías digitales complementarias con recordatorios y consejos prácticos",
    "Seguimiento visual para comparar tu progreso semana a semana",
    "Soporte 24/7 dentro de la plataforma",
    "Calculadora de ingesta de líquidos",
    "Consejos dietéticos para una piel más sana",
    "Tips secretos dermatológicos para una piel radiante",
    "BONO: Rutina Antiinflamatoria y Drenaje Facial (en video)",
    "BONO: Rutina Nocturna Reafirmante (en video)",
  ],
  phoneImage = "/phone-app.webp",
  alt = "App de Face Yoga",
}) {
  // separar ítems normales y bonos
  const { core, bonuses } = useMemo(() => {
    const coreItems = [];
    const bonusItems = [];
    bullets.forEach((b) => {
      (b?.trim()?.toUpperCase()?.startsWith("BONO:") ? bonusItems : coreItems).push(b);
    });
    return { core: coreItems, bonuses: bonusItems };
  }, [bullets]);

  const CheckIcon = () => (
    <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </span>
  );

  const GiftIcon = () => (
    <span className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-700 ring-1 ring-fuchsia-200">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7c-1.7 0-3-1.2-3-2.7S11 2 12 4c1-2 3-0.7 3 .3S13.7 7 12 7z" />
      </svg>
    </span>
  );

  return (
    <section className="max-w-[860px] mx-auto px-4 py-8">
      {/* título */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6">
        Tu <span className="text-gray-900">Plan Personalizado del Reto Face Yoga de 28 dias </span>incluye:
      </h2>

      {/* tarjeta principal */}
      <div className="rounded-2xl border border-gray-200 shadow-sm bg-white overflow-hidden">
        {/* franja superior sutil */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-fuchsia-400 to-rose-400" aria-hidden />

        {/* lista (SIEMPRE UNA COLUMNA) */}
        <ul className="divide-y divide-gray-100">
          {core.map((b, i) => (
            <li key={i} className="flex items-start gap-3 px-4 py-3">
              <CheckIcon />
              <span className="text-[15px] md:text-[15px] text-gray-800 leading-6">{b}</span>
            </li>
          ))}
        </ul>

        {/* BONOS DESTACADOS */}
        {bonuses.length > 0 && (
          <div className="px-4 py-5 bg-gradient-to-b from-fuchsia-50 to-rose-50 border-t border-rose-100">
            <div className="flex items-center gap-2 mb-3">
              <GiftIcon />
              <p className="text-sm md:text-base font-extrabold text-fuchsia-700 tracking-tight">
                Además, <span className="underline">recibes GRATIS</span>:
              </p>
            </div>

            <ul className="space-y-3">
              {bonuses.map((b, i) => (
                <li key={i} className="flex items-start gap-3 rounded-xl border border-fuchsia-200/60 bg-white px-3 py-2 shadow-sm">
                  <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-fuchsia-100 text-fuchsia-700 ring-1 ring-fuchsia-200">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="text-[15px] text-gray-800 leading-6">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* imagen del teléfono */}
      <div className="flex justify-center mt-8">
        <img
          src={phoneImage}
          alt={alt}
          className="w-[300px] md:w-[340px] h-auto drop-shadow-xl select-none"
          draggable={false}
        />
      </div>
    </section>
  );
}
