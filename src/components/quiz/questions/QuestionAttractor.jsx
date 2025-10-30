"use client";
import React from "react";

export function QuestionAttractor({ onSelect }) {
  // aguja decorativa fija
  const needleRotateDeg = -25;

  return (
    <div className="max-w-3xl mx-auto px-0">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center">
        Deja de perseguir y empieza a atraer
      </h2>
      <p className="text-center text-gray-600 mt-2 mb-6 max-w-2xl mx-auto">
        Este libro te ayudará a descubrir tus verdaderos deseos, desbloquear tus
        fortalezas, alinear tu energía y convertirte en la persona que sabes que
        puedes ser.
      </p>

      {/* Tarjeta principal */}
      <div className="bg-white rounded-2xl border shadow-sm p-4 md:p-6">
        <div className="grid grid-cols-2 text-center text-[12px] sm:text-sm md:text-base font-semibold mb-2">
          <div className="text-rose-600">Tú estás aquí</div>
          <div className="text-emerald-600">Con Tu Libro Personalizado</div>
        </div>

        {/* Semicírculo con aguja */}
        <div className="relative w-full max-w-md mx-auto my-3">
          <svg viewBox="0 0 200 110" className="w-full h-auto">
            <path d="M10 100 A90 90 0 0 1 100 10" fill="none" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
            <path d="M100 10 A90 90 0 0 1 190 100" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" />
          </svg>
          <div
            className="absolute left-1/2 top-[54%] origin-bottom"
            style={{ transform: `translateX(-50%) rotate(${needleRotateDeg}deg)` }}
            aria-hidden
          >
            <div className="w-[6px] h-[56px] bg-black rounded-full" />
            <div className="w-4 h-4 bg-black rounded-full mx-auto -mt-2" />
          </div>
        </div>

        {/* Fondo PARTIDO sin cajas internas: rojo/verde de lado a lado */}
        <div
          className="rounded-xl p-3 sm:p-4 md:p-5"
          style={{
            background:
              "linear-gradient(90deg, rgba(254,226,226,0.7) 0 50%, rgba(209,250,229,0.7) 50% 100%)",
          }}
        >
          <div className="grid grid-cols-2 gap-6 sm:gap-8">
            {/* Columna izquierda (texto directo, sin caja) */}
            <div>
              <p className="text-rose-600 font-bold mb-3 text-sm sm:text-base">
                Zona de estancamiento
              </p>
              <ul className="space-y-2 sm:space-y-3 text-[13px] sm:text-[15px] leading-relaxed">
                <li>Soledad</li>
                <li>Estrés por el dinero</li>
                <li>Estancamiento en tu carrera</li>
                <li>Baja confianza en ti</li>
                <li>Problemas de sueño y fatiga</li>
                <li>Ansiedad constante</li>
                <li>Sentirte perdida/o</li>
              </ul>
            </div>

            {/* Columna derecha (texto directo, sin caja) */}
            <div>
              <p className="text-emerald-600 font-bold mb-3 text-sm sm:text-base">
                Zona de vida soñada
              </p>
              <ul className="space-y-2 sm:space-y-3 text-[13px] sm:text-[15px] leading-relaxed">
                <li>Amor y relaciones</li>
                <li>Abundancia financiera</li>
                <li>Crecimiento profesional</li>
                <li>Alta confianza en ti</li>
                <li>Más energía y enfoque</li>
                <li>Felicidad y calma</li>
                <li>Claridad y propósito</li>
              </ul>
            </div>
          </div>
        </div>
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
