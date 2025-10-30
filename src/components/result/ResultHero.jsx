// components/result/ResultHero.jsx
"use client";

import React from "react";
import { quizContent } from "@/data/quizContent";
import { CoverSVG } from "@/components/quiz/questions/QuestionCoverPersonalizer";

function StarBadgeRow({ count = 5 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="inline-flex items-center justify-center w-6 h-6 rounded-[4px] bg-[#15B668]"
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 20 20" fill="white">
            <path d="M10 1.8l2.5 5.1 5.6.8-4.1 4 1 5.6L10 14.9 4.9 17.3l1-5.6-4.1-4 5.6-.8L10 1.8z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function ResultHero({ answers }) {
  const r = quizContent?.result?.hero || {};

  // datos de portada desde respuestas
  const userName = (answers?.[33] || "Tú").toString();
  const paletteId = answers?.[34]?.paletteId || "baby";
  const motifId = answers?.[34]?.motifId || "butterfly";

  return (
    <section className="mx-auto max-w-md px-4 pt-6 pb-2">
      {/* Título con highlight morado */}
      <h1 className="text-center text-[22px] leading-snug md:text-2xl font-extrabold">
        <span>{r.titleBefore}</span>
        <span className="text-[var(--color-primary)]">
          {r.titleHighlight}
        </span>
        <span>{r.titleAfter}</span>
      </h1>

      {/* Social proof + rating */}
      <div className="mt-3 text-center">
        <div className="text-[13px] text-gray-700">
          {r.ordersPrefix} <span className="font-semibold">{r.ordersNumber}</span> {r.ordersSuffix}
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          <StarBadgeRow count={Number(r.stars) || 5} />
          <div className="text-sm text-gray-800">
            <span className="font-semibold">{r.ratingValue}</span>
            {r.ratingSuffix || `/${r.ratingMax || "5"}`}
          </div>
        </div>
      </div>

      {/* Portada del libro (CoverSVG) */}
      <div className="mt-4 w-full flex justify-center">
        <div className="max-w-md w-[min(92vw,360px)]">
          <CoverSVG paletteId={paletteId} name={userName} motif={motifId} />
        </div>
      </div>
    </section>
  );
}
