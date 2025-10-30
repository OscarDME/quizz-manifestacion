// components/result/ResultInside.jsx
"use client";

import React from "react";
import { quizContent } from "@/data/quizContent";

function StatCard({ value, title, subtitle }) {
  return (
    <div className="flex rounded-[14px] border border-gray-200 overflow-hidden shadow-sm">
      {/* Badge numérico */}
      <div className="w-[92px] shrink-0 bg-[var(--color-primary)] text-white flex items-center justify-center">
        <div className="text-[32px] leading-none font-extrabold">{value}</div>
      </div>
      {/* Texto */}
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
    <svg viewBox="0 0 24 24" className={`w-5 h-5 shrink-0 ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--color-primary)]"/>
      <path d="M7.5 12.5l3 3 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-primary)]"/>
    </svg>
  );
}

export default function ResultInside() {
  const inside = quizContent?.result?.inside || {};
  const stats = Array.isArray(inside.stats) ? inside.stats : [];
  const toc = Array.isArray(inside.toc) ? inside.toc : [];

  return (
    <section className="mx-auto max-w-md px-4 pt-4 pb-2">
      {/* Título */}
      <h2 className="text-[22px] md:text-[24px] leading-tight font-extrabold text-center">
        {inside.title}
      </h2>

      {/* Tarjetas estadísticas */}
      <div className="mt-5 space-y-4">
        {stats.map((s, i) => (
          <StatCard key={i} value={s.value} title={s.title} subtitle={s.desc} />
        ))}
      </div>

      {/* Tabla de contenidos */}
      <div className="mt-6">
        {inside.tocTitle && (
          <p className="font-semibold text-gray-900 mb-3">{inside.tocTitle}</p>
        )}
        <ul className="space-y-3">
          {toc.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check />
              <span className="text-[15px] md:text-[16px] text-gray-900">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
