"use client";
import React from "react";

export function QuestionPlanReady({
  name = "Tú",
  age, // ← la edad real (id 23) llega por props
  features = [], // ← lista de métricas del panel derecho
  photo, // ← imagen del rostro
  ctaLabel = "CONTINUAR",
  onSelect,
}) {
  // Calcula “edad de la piel”: edad real + 8
  const nAge = Number.parseInt(age, 10);
  const skinAge = Number.isFinite(nAge) ? nAge + 8 : null;

  return (
    <div className="flex flex-col gap-6">
      {/* Columna izquierda: perfil/edad de la piel */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        {/* Nombre en rojo */}
        <h3 className="text-[22px] font-extrabold text-[var(--color-primary)] mb-2 text-center">
          {name}
        </h3>

        <p className="text-sm text-gray-700 mb-3 text-center">
          ¡Tienes un gran potencial para aplastar tus objetivos!
        </p>

        <p className="text-[12px] text-gray-600 leading-snug mb-4 text-center">
          Según la información de Face Yoga, las/los hombres de unos 40 años
          pueden mejorar de forma perceptible la elasticidad de la piel y lograr
          que su rostro tenga menos imperfecciones.
        </p>

        <p className="text-[13px] font-bold text-[var(--color-primary)] mb-3 text-center">
          Este es tu perfil de salud cutánea actual:
        </p>

        {/* Edad de la piel */}
        <p className="text-[13px] text-[var(--color-primary)] text-center">
          <span className="text-gray-700">Edad de la piel (edad): </span>
          <span className="font-extrabold">
            {skinAge !== null ? `+${skinAge - nAge} años` : "--"}
          </span>
        </p>

        {/* Barra “Young – Normal – Old” */}
        <div className="mt-3">
          <div className="h-2 w-full rounded-full bg-gray-200 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-yellow-400 to-rose-400" />
            {/* marcador (aprox. hacia “Old” como el mock) */}
            <div
              className="absolute -top-1 h-4 w-[2px] bg-black rounded"
              style={{ left: "70%" }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-gray-500 mt-1">
            <span>Young</span>
            <span>Normal</span>
            <span className="text-gray-600">Old</span>
          </div>
        </div>

        {/* Caja de alerta roja */}
        <div className="mt-4 border rounded-2xl p-3 bg-rose-50 border-rose-200">
          <div className="flex items-start gap-2">
            <span className="text-[var(--color-primary)]">❗</span>
            <div>
              <p className="text-[13px] font-extrabold text-rose-700">
                La edad de tu piel es mayor de lo esperado{" "}
                {skinAge !== null && `(${skinAge})`}
              </p>
              <p className="text-[12px] text-gray-700 mt-1 leading-snug">
                La edad de tu piel es mayor que tu edad real. El hecho de que tu
                piel tenga una edad avanzada puede aumentar el riesgo de que
                aparezcan signos prematuros de envejecimiento, como arrugas y
                pérdida de elasticidad, lo que repercute en la salud general de
                la piel.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Columna derecha: métricas + foto + CTA */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        {/* 🔹 SIEMPRE dos columnas (móvil y desktop) */}
        <div className="grid grid-cols-2 gap-4 items-start">
          {/* Lista de “features” (izquierda) */}
          <div className="space-y-3">
            {(features?.length
              ? features
              : [
                  { icon: "💧", title: "Hidratación facial", value: "Normal" },
                  {
                    icon: "👩‍⚕️",
                    title: "Perfección del rostro",
                    value: "Clara",
                  },
                  {
                    icon: "🧬",
                    title: "Elasticidad de la piel",
                    value: "Reducida",
                  },
                  { icon: "⚡", title: "Tensión facial", value: "Alto(a)" },
                  {
                    icon: "✨",
                    title: "Luminosidad de la piel",
                    value: "Aburrida",
                  },
                  {
                    icon: "💪",
                    title: "Tono muscular de la cara",
                    value: "Débil",
                  },
                ]
            ).map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-lg">
                  {f.icon}
                </div>
                <div>
                  <p className="text-[13px] font-bold text-gray-800">
                    {f.title}
                  </p>
                  <p className="text-[12px] text-gray-600">{f.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Foto (derecha) */}
          <div className="w-full">
            {photo && (
              <img
                src={photo}
                alt="rostro"
                className="w-full h-full object-cover rounded-lg"
              />
            )}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => onSelect()}
          className="mt-4 w-full py-3 rounded-full font-semibold text-white
               bg-[var(--color-primary)] hover:opacity-95 active:scale-[0.98]
               transition-all"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
