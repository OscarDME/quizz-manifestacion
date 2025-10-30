// app/(tu-ruta)/ResultPage.jsx
"use client";

import React from "react";
import { quizContent } from "@/data/quizContent";
import ResultTopBarSticky from "@/components/result/ResultTopBarSticky";
import ResultHero from "@/components/result/ResultHero";
import ResultInside from "@/components/result/ResultInside";
import ResultAppPromo from "@/components/result/ResultAppPromo";
import ResultOfferCard from "@/components/result/ResultOfferCard";
import ResultFAQ from "@/components/result/ResultFAQ";

export default function ResultPage({ answers }) {
  const r = quizContent?.result || {};
  const textLeft = r?.topBar?.textLeft ?? "Oferta especial — reservado por:";
  const minutes  = r?.topBar?.minutes ?? 15;
  const ctaLabel =
    r?.cta?.accessNow || r?.cta?.yesAccess || r?.cta?.addToCart || "ORDENAR AHORA";

   const scrollToOffer = (fallbackOpenHotmart) => {
    const el = document.getElementById("offer-cta");
    if (!el) return fallbackOpenHotmart?.();

    const rect = el.getBoundingClientRect();
    const pageY = window.scrollY || window.pageYOffset;
    const viewportH = window.innerHeight || document.documentElement.clientHeight;

    // centro del elemento en coordenadas de documento
    const elementCenterY = rect.top + pageY + rect.height / 2;
    // posición de scroll para que ese centro quede al centro del viewport
    let targetY = elementCenterY - viewportH / 2;

    // límites (evita pasar del documento)
    const maxY = Math.max(0, document.documentElement.scrollHeight - viewportH);
    targetY = Math.max(0, Math.min(targetY, maxY));

    // scroll suave (respeta prefers-reduced-motion)
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    window.scrollTo({ top: targetY, behavior: prefersReduced ? "auto" : "smooth" });

    // resaltar brevemente
    el.classList.add("ring-2","ring-[var(--color-primary)]/50");
    setTimeout(() => el.classList.remove("ring-2","ring-[var(--color-primary)]/50"), 1200);
  };
  return (
    <main className="min-h-screen bg-white">
      <ResultTopBarSticky
        textLeft={textLeft}
        minutes={minutes}
        ctaLabel={ctaLabel}
        onCtaClick={scrollToOffer} // ← aquí conectamos el scroll
      />

      <ResultHero answers={answers} />
      <ResultInside />
      <ResultAppPromo />
      <ResultOfferCard answers={answers} id="offer-cta" />
      <ResultFAQ />
    </main>
  );
}
