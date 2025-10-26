"use client";

import React from "react";

export default function ResultProgramIncludes({
  title = "Tu programa personal incluye:",
  bullets = [
    "Calculadora de ingesta de líquidos",
    "Programa de ejercicios faciales personalizado",
    "La más amplia gama de ejercicios de Face Yoga con respaldo dermatológico",
    "Consejos dietéticos para una piel más sana",
    "Tips secretos dermatológicos para una piel radiante",
    "Nuevas rutinas diarias para iniciar tu progreso",
    "Soporte 24/7",
    "¡Acceso a un exclusivo Grupo VIP de Facebook para más consejos secretos!",
  ],
  phoneImage = "/phone-app.webp",
  alt = "App de Face Yoga",
}) {
  return (
    <section className="max-w-[820px] mx-auto px-4 py-8">
      {/* título */}
      <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6">
        Tu <span className="text-gray-900">programa personal</span><br />incluye:
      </h2>

      {/* lista */}
      <ul className="space-y-4 mb-8">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-[2px] inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-[var(--color-primary)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            </span>
            <span className="text-[15px] md:text-base text-gray-800 leading-6">{b}</span>
          </li>
        ))}
      </ul>

      {/* imagen del teléfono */}
      <div className="flex justify-center">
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
