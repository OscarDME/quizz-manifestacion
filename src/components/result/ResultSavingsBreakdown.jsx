// components/result/ResultSavingsBreakdown.jsx
"use client";

import React, { useMemo } from "react";

const money = (n) =>
  `$${Number(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USD`;

export default function ResultSavingsBreakdown({
  title = (
    <>
      Valor estimado de todo lo que recibes con{" "}
      <span className="font-extrabold">Tu Plan Personalizado del Reto Face Yoga de 28 dias</span>
    </>
  ),
  // Valores sobrios; soporte queda como "inestimable"
  items = [
    { label: "Acceso a la app y plataforma", price: 19 },
    { label: "Clases guiadas en video HD (técnica clara y ritmo natural)", price: 39 },
    { label: "Calendario interactivo de 28 días (rutinas progresivas)", price: 15 },
    { label: "Plan facial personalizado (párpados, grasa facial, firmeza)", price: 29 },
    { label: "Guías digitales con recordatorios y consejos prácticos", price: 12 },
    { label: "Seguimiento visual semanal (compara tu progreso)", price: 12 },
    { label: "Calculadora de ingesta de líquidos", price: 7 },
    { label: "Consejos dietéticos para una piel más sana", price: 15 },
    { label: "Tips secretos dermatológicos para una piel radiante", price: 17 },
    { label: "BONO: Rutina Antiinflamatoria y Drenaje Facial (en video)", price: 12 },
    { label: "BONO: Rutina Nocturna Reafirmante (en video)", price: 12 },

    // 👇 Se mantiene como "valor inestimable"
    { label: "Soporte 24/7 dentro de la plataforma", price: "inestimable" },
  ],
  todayUSD = 9.99,
}) {
  const totalValue = useMemo(
    () =>
      items.reduce(
        (a, it) => (typeof it.price === "number" ? a + it.price : a),
        0
      ),
    [items]
  );

  const savings = Math.max(0, totalValue - todayUSD);

  return (
    <section className="max-w-[820px] mx-auto px-4 py-8">
      <h2 className="text-center text-2xl md:text-3xl font-bold leading-tight mb-5">
        {title}
      </h2>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* Header ahorro */}
        <div className="flex items-center justify-between px-4 py-4 bg-emerald-50">
          <div className="text-lg md:text-xl font-extrabold text-gray-900">Ahorro estimado</div>
          <div className="text-lg md:text-xl font-extrabold text-emerald-600">
            {money(savings)}
          </div>
        </div>

        {/* Lista de items */}
        <ul className="divide-y divide-gray-100">
          {items.map((it, i) => (
            <li key={i} className="flex items-start gap-3 px-4 py-3">
              <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                ✓
              </span>

              <div className="flex-1 pr-2 text-sm md:text-[15px] text-gray-800">
                {it.label}
              </div>

              <div className="flex-none text-right text-sm md:text-[15px] font-semibold">
                {typeof it.price === "number" ? (
                  // 🔴 Precios en rojo, con tachado y línea gruesa
                  <span className="text-rose-600 line-through decoration-rose-400 decoration-4">
                    {money(it.price)}
                  </span>
                ) : (
                  // 🔒 "Valor inestimable" para el soporte (y cualquier no-numérico)
                  <span className="text-rose-600">Valor inestimable</span>
                )}
              </div>
            </li>
          ))}

          {/* Totales */}
          <li className="flex items-center px-4 py-3 bg-gray-50">
            <div className="flex-1 font-semibold text-gray-700">
              Valor estimado del paquete
            </div>
            <div className="font-bold text-rose-600">{money(totalValue)}</div>
          </li>

          <li className="flex items-center px-4 py-3">
            <div className="flex-1 font-semibold text-gray-700">
              Tu inversión hoy
            </div>
            <div className="font-bold text-emerald-600 text-2xl">
              {money(todayUSD)}
            </div>
          </li>
        </ul>
      </div>

      <p className="mt-3 text-center text-xs text-gray-500 leading-relaxed">
        *Valores de referencia del mercado para contenidos y utilidades similares.
        No inflamos el cálculo con extras intangibles. El soporte 24/7 es de
        valor inestimable. Pago único · Acceso inmediato · Sin membresías.
      </p>
    </section>
  );
}
