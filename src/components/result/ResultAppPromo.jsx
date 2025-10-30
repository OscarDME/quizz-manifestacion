// components/result/ResultAppPromo.jsx
"use client";

import React from "react";
import { quizContent } from "@/data/quizContent";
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
      className="w-full h-12 px-5 rounded-full font-semibold text-base
                 bg-[var(--color-primary)] text-white shadow-md
                 hover:bg-[var(--color-primary)]/90 transition-all"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 1.6, repeat: Infinity }}
    >
      {label}
    </motion.button>
  );
}

function Bullet({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="shrink-0 grid place-items-center w-8 h-8 rounded-xl bg-[var(--color-primary)]/10">
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-[13px] leading-snug">
        <div className="font-semibold text-gray-900">{title}</div>
        <div className="text-gray-600">{desc}</div>
      </div>
    </div>
  );
}

export default function ResultAppPromo() {
  const ap = quizContent?.result?.appPromo || {};
  const ctaLabel =
    quizContent?.result?.cta?.accessNow ||
    quizContent?.result?.cta?.yesAccess ||
    quizContent?.result?.cta?.addToCart ||
    ap.button ||
    "Ordenar ahora";

  return (
    <section className="mx-auto max-w-md px-4 pt-6 pb-8">
      {/* Título + subtítulo */}
      <h2 className="text-center text-[22px] md:text-2xl font-extrabold">
        {ap.title}
      </h2>
      {ap.subtitle && (
        <p className="mt-2 text-center text-[13px] md:text-[14px] text-gray-700">
          {ap.subtitle}
          {/* puedes enfatizar algunas palabras con <strong> en el copy si lo deseas */}
        </p>
      )}

      {/* Imagen de la app */}
      <div className="mt-4 flex justify-center">
        <img
          src="/app.webp"
          alt="Vista previa de la app de manifestación"
          className="w-[220px] h-auto drop-shadow-md"
        />
      </div>

      {/* Bullets */}
      <div className="mt-4 grid gap-3">
        {(ap.bullets || []).map((b) => (
          <Bullet key={b.id} icon={b.icon} title={b.title} desc={b.desc} />
        ))}
      </div>

      {/* CTA */}
      <div className="mt-5">
        <HotmartButton label={ap.button || ctaLabel} />
      </div>
    </section>
  );
}
