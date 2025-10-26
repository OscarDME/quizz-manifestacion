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
      Esto es lo que te ahorras con <span className="font-extrabold">Face Yoga</span>
    </>
  ),
  // Valores más sobrios/realistas
  items = [
    { label: "Ejercicios faciales guiados (biblioteca completa)", price: 99 },
    { label: "Rutina personal de Face Yoga (plan 4 semanas)", price: 49 },
    { label: "Vídeos tutoriales paso a paso", price: 29 },
    { label: "Consejos dermatológicos para una piel radiante", price: 59 },
    { label: "Calculadora de ingesta de líquidos", price: 29 },
    { label: "Soporte por email 24/7", price: "inestimable" },
    { label: "Acceso al grupo privado de la comunidad", price: "inestimable" },
  ],
  todayUSD = 9.9, // pago único hoy
}) {
  const totalValue = useMemo(
    () => items.reduce((a, it) => (typeof it.price === "number" ? a + it.price : a), 0),
    [items]
  );
  const savings = Math.max(0, totalValue - todayUSD);

  return (
    <section className="max-w-[820px] mx-auto px-4 py-8">
      <h2 className="text-center text-2xl md:text-3xl font-bold leading-tight mb-5">{title}</h2>

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        {/* AHORROS (arriba) */}
        <div className="flex items-center justify-between px-4 py-4 bg-emerald-50">
          <div className="text-lg md:text-xl font-extrabold text-gray-900">Ahorras</div>
          <div className="text-lg md:text-xl font-extrabold text-emerald-600">
            {money(savings)}
          </div>
        </div>

        {/* Lista de items */}
        <ul className="divide-y divide-gray-100">
          {items.map((it, i) => (
            <li key={i} className="flex items-start gap-3 px-4 py-3">
              <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-rose-100 text-rose-600 text-xs font-bold">
                ✓
              </span>
              <div className="flex-1 pr-2 text-sm md:text-[15px] text-gray-800">{it.label}</div>
              <div className="flex-none text-right text-sm md:text-[15px] font-semibold">
                {typeof it.price === "number" ? (
                  <span className="text-rose-600">{money(it.price)}</span>
                ) : (
                  <span className="text-rose-600">¡inestimable!</span>
                )}
              </div>
            </li>
          ))}

          {/* Totales intermedios */}
          <li className="flex items-center px-4 py-3 bg-gray-50">
            <div className="flex-1 font-semibold text-gray-700">Valor total del paquete</div>
            <div className="font-bold text-rose-600">{money(totalValue)}</div>
          </li>

          {/* PRECIO HOY (abajo) */}
          <li className="flex items-center px-4 py-3">
            <div className="flex-1 font-semibold text-gray-700">Precio solo por hoy</div>
            <div className="font-bold text-emerald-600 text-2xl">{money(todayUSD)}</div>
          </li>
        </ul>
      </div>

      <p className="mt-3 text-center text-xs text-gray-500">
        Pago único · Acceso inmediato · Sin membresías.
      </p>
    </section>
  );
}
