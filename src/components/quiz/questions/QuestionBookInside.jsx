"use client";
import React from "react";
import { CoverSVG } from "./QuestionCoverPersonalizer"; // opcional si quieres render dinámico

function StatCard({ value, title, subtitle }) {
  return (
    <div className="flex rounded-[14px] border border-gray-200 overflow-hidden shadow-sm">
      {/* badge numérico a la izquierda */}
      <div className="w-[92px] shrink-0 bg-[#6C2BD9] text-white flex items-center justify-center">
        <div className="text-[32px] leading-none font-extrabold">
          {value}
        </div>
      </div>
      {/* texto a la derecha */}
      <div className="flex-1 bg-white px-5 py-2">
        <div className="font-semibold text-[15px] md:text-[16px] text-gray-900">
          {title}
        </div>
        <div className="text-[13px] md:text-[14px] text-gray-600 mt-1">
          {subtitle}
        </div>
      </div>
    </div>
  );
}

function Check({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-5 h-5 shrink-0 ${className}`}
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" fill="none" stroke="#6C2BD9" strokeWidth="2" />
      <path d="M7.5 12.5l3 3 6-6" fill="none" stroke="#6C2BD9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuestionBookInside({
  onSelect,
  // si tienes respuestas previas:
  name = "Tú",
  paletteId = "baby",
  motifId = "butterfly",
  // si prefieres una imagen ya renderizada, pasa coverUrl y se usará en lugar del SVG
  coverUrl,
  // copy (puedes sobreescribir desde quizContent)
  h1 = "¿Qué incluye tu libro personalizado?",
  toc = [
    "Técnicas de Atracción del Amor",
    "Guía para tu Carrera",
    "Estrategias para Atraer Dinero",
    "Afirmaciones Personalizadas",
    "Técnicas de Visualización",
    "Prácticas de Journaling",
    "Meditaciones para Manifestar",
    "Cristales & Velas para Manifestación",
    "Secretos de Manifestación",
    "Guía para Encontrar tu Camino de Vida",
  ],
}) {
  return (
    <div className="max-w-3xl mx-auto px-4">
      <h2 className="text-[28px] md:text-[32px] leading-tight font-extrabold text-center">
        {h1}
      </h2>

      {/* portada */}
      <div className="mt-5 flex justify-center">
        <div className="w-full max-w-[520px] rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt="Vista previa de portada"
              className="w-full h-auto block"
            />
          ) : (
            <div className="p-4">
              <CoverSVG paletteId={paletteId} motif={motifId} name={name} />
            </div>
          )}
        </div>
      </div>

      {/* tarjetas estadísticas exactas */}
      <div className="mt-6 space-y-4">
        <StatCard
          value="276"
          title="Páginas personalizadas"
          subtitle="Con un plan paso a paso a tu medida para atraer tu vida soñada."
        />
        <StatCard
          value="67"
          title="Técnicas de manifestación"
          subtitle="Seleccionadas según tus metas y deseos específicos."
        />
        <StatCard
          value="72"
          title="Plantillas prácticas"
          subtitle="Para ser constante con tus prácticas e intenciones."
        />
        <StatCard
          value="100%"
          title="Contenido hecho para ti"
          subtitle="Basado en tus deseos, personalidad y estilo de vida."
        />
      </div>

      {/* tabla de contenidos */}
      <div className="mt-6">
        <p className="font-semibold text-gray-900 mb-3">Tabla de contenidos:</p>
        <ul className="space-y-3">
          {toc.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check />
              <span className="text-[15px] md:text-[16px] text-gray-900">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => onSelect?.()}
        className="mt-6 w-full py-3 rounded-full font-semibold text-lg text-white
                   bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95
                   ring-2 ring-[var(--color-primary)]/40 shadow-md hover:shadow-lg transition"
      >
        Continuar
      </button>
    </div>
  );
}
