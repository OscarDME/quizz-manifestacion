// components/result/ResultOfferCard.jsx
"use client";

import React from "react";
import { quizContent } from "@/data/quizContent";
import { CoverSVG } from "@/components/quiz/questions/QuestionCoverPersonalizer";
import { motion } from "framer-motion";

function HotmartButton({ label }) {
  const handleClick = () => {
    const src = typeof window !== "undefined" ? localStorage.getItem("hotmart_src") : null;
    const baseUrl = "https://pay.hotmart.com/Q102558309K?checkoutMode=10";
    const finalUrl = src ? `${baseUrl}&src=${encodeURIComponent(src)}` : baseUrl;
    window.open(finalUrl, "_blank");
  };
  return (
    <motion.button
      onClick={handleClick}
      className="w-full h-12 rounded-2xl font-semibold text-base
                 bg-[var(--color-primary)] text-white shadow-md
                 hover:bg-[var(--color-primary)]/90 transition-all"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 1.6, repeat: Infinity }}
    >
      {label}
    </motion.button>
  );
}

function Dot() {
  return <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-400 mr-2 mt-2" />;
}

export default function ResultOfferCard({ answers, id = "offer-cta" }) {
  const oc = quizContent?.result?.offerCard || {};
  const priceNow = oc.priceNowUSD ? `$${oc.priceNowUSD}` : "";
  const priceBefore = oc.priceBeforeUSD ? `$${oc.priceBeforeUSD}` : "";
  const priceSuffix = oc.priceSuffix ? ` ${oc.priceSuffix}` : "";
  const ctaLabel =
    oc.button ||
    quizContent?.result?.cta?.accessNow ||
    quizContent?.result?.cta?.yesAccess ||
    quizContent?.result?.cta?.addToCart ||
    "Ordenar ahora";

  // Mini portada
  const name = (answers?.[33] || "Tú").toString();
  const paletteId = answers?.[34]?.paletteId || "baby";
  const motifId = answers?.[34]?.motifId || "butterfly";

  return (
    <section id={id} className="mx-auto max-w-md px-4 pt-4 pb-10">
      <div className="rounded-3xl border border-gray-200 shadow-md overflow-hidden bg-white">
        {/* Banner superior */}
        <div className="bg-[var(--color-primary)] text-white text-center text-[12px] font-extrabold py-2">
          {oc.bannerLabel}
        </div>

        {/* Cuerpo */}
        <div className="p-4">
          <div className="flex items-start gap-3">
            {/* Thumb cover SVG pequeñito */}
           <div className="w-[72px] aspect-[3/4]">
            <CoverSVG paletteId={paletteId} motif={motifId} name={name} />
            </div>

            <div className="flex-1">
              <h3 className="text-[18px] font-extrabold text-gray-900">
                {oc.title}
              </h3>
              {/* Bullets compactos */}
              <ul className="mt-2 space-y-1">
                {(oc.bullets || []).map((b, i) => (
                  <li key={i} className="flex text-[13px] text-gray-800">
                    <Dot />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Separador suave */}
          <div className="mt-4 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

          {/* Precio: MUY grande, foco en el descuento */}
          <div className="mt-3 flex items-end justify-between">
            <div>
              <div className="leading-none text-[#14A44D] font-extrabold"
                   style={{ fontSize: "34px" }}>
                {priceNow}
                <span className="align-top text-[14px] ml-1">{priceSuffix}</span>
              </div>
              {priceBefore && (
                <div className="text-gray-400 line-through text-[14px] -mt-0.5">
                  {priceBefore}
                </div>
              )}
            </div>

            {/* Sello de ahorro visual (opcional, sin texto adicional) */}
            <div className="px-3 py-1 rounded-full bg-[#fff1b8] text-[#7a5a00] text-[12px] font-semibold border border-yellow-200">
              80% OFF
            </div>
          </div>

          {/* CTA */}
          <div className="mt-4">
            <HotmartButton label={ctaLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
