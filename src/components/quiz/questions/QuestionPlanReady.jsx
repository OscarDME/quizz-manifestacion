"use client";
import React from "react";

export function QuestionPlanReady({ name = "Tu", boxTitle, boxText, ctaLabel = "Continuar", onSelect }) {
  return (
    <div className="text-center">
      {/* Gráfica estática */}
      <div className="mx-auto max-w-2xl">
        <svg viewBox="0 0 700 360" className="w-full h-auto">
          {/* fondo */}
          <rect x="0" y="0" width="700" height="360" fill="transparent" />

          {/* grid */}
          <g stroke="#E5E7EB" strokeWidth="1">
            <line x1="70" y1="70" x2="640" y2="70" />
            <line x1="70" y1="140" x2="640" y2="140" />
            <line x1="70" y1="210" x2="640" y2="210" />
            <line x1="70" y1="280" x2="640" y2="280" />

            <line x1="260" y1="60" x2="260" y2="300" />
            <line x1="455" y1="60" x2="455" y2="300" />
          </g>

          {/* gradiente para el área (izq->der) */}
          <defs>
            <linearGradient id="goalGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            {/* Sombra suave del trazo */}
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* área triangular fija EXACTA (misma forma siempre) */}
          <polygon
            points="70,80 350,180 640,300 640,300 70,300"
            fill="url(#goalGrad)"
            opacity="0.45"
          />

          {/* línea principal */}
          <path
            d="M70,80 L350,180 L640,300"
            stroke="url(#goalGrad)"
            strokeWidth="6"
            fill="none"
            filter="url(#softShadow)"
          />

          {/* puntos */}
          <circle cx="70" cy="80" r="8" fill="#ef4444" />
          <circle cx="350" cy="180" r="9" fill="#A3A3A3" />
          <circle cx="640" cy="300" r="9" fill="#16a34a" />

          {/* etiquetas */}
          {/* PESO */}
          <g>
            <rect x="50" y="58" rx="6" ry="6" width="42" height="20" fill="#ef4444" />
            <text x="71" y="73" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">PESO</text>
          </g>

          {/* SEMANA 3 etiqueta verde en el punto final */}
          <g>
            <rect x="580" y="282" rx="6" ry="6" width="78" height="22" fill="#16a34a" />
            <text x="619" y="297" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">SEMANA 3</text>
          </g>

          {/* ejes/labels inferiores */}
          <text x="350" y="330" textAnchor="middle" fontSize="12" fill="#6B7280">SEMANA 2</text>
          <text x="640" y="330" textAnchor="end" fontSize="12" fill="#6B7280">SEMANA 3</text>
        </svg>
      </div>

      {/* Headline con nombre */}
      <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mt-6 mb-4">
        <span className="text-[var(--color-primary)]">{name}</span>{" "}
        tu plan de entrenamiento de Bariátrica Mental de 3 semanas está listo
        <span className="hidden md:inline">!</span>
      </h2>

      {/* Caja verde */}
      <div className="max-w-2xl mx-auto bg-green-100/70 rounded-2xl p-5 md:p-6 text-left shadow-sm">
        <p className="text-green-700 font-extrabold text-lg mb-1">{boxTitle || "Cambio para siempre"}</p>
        <p className="text-gray-700">
          {boxText ||
            "En cuanto alcances tu peso ideal, usaremos las últimas semanas del programa para ayudarte a crear hábitos saludables que te permitan mantener tu peso."}
        </p>
      </div>

      {/* CTA */}
      <button
        onClick={() => onSelect()}
        className="
          w-full max-w-2xl mx-auto mt-6
          py-3 rounded-full font-semibold text-lg text-white
          bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95
          ring-2 ring-[var(--color-primary)]/40
          shadow-lg hover:shadow-xl active:scale-[0.98]
          transition-all duration-200
        "
      >
        {ctaLabel}
      </button>
    </div>
  );
}
