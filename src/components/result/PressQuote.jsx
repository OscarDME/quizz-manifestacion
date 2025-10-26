"use client";

import React from "react";

export default function PressQuote({
  titlePrefix = "Face Yoga",
  titleSuffix = "en la prensa",
  quote = `“Como método gratuito, no invasivo y muy eficaz para tener un aspecto más joven y
  reafirmar la piel, Face Yoga ofrece los beneficios del bótox sin pagar tanto y lo que es
  más importante, sin el riesgo”.`,
  logoSrc = "/yahoo-news.png", // ← si no existe, usaré el fallback
  logoAlt = "Yahoo! News",
}) {
  return (
    <section className="max-w-[720px] mx-auto px-4 py-10 text-center">
      {/* Título */}
      <h2 className="text-2xl md:text-[26px] font-extrabold tracking-tight mb-5">
        <span className="text-gray-900">{titlePrefix}</span>{" "}
        <span className="font-extrabold text-gray-800">{titleSuffix}</span>
      </h2>

      {/* Cita */}
      <blockquote className="text-[17px] md:text-[18px] leading-7 md:leading-8 text-gray-800 italic mb-8">
        {quote}
      </blockquote>

      {/* Logo */}
      <div className="flex justify-center">
        {logoSrc ? (
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-7 md:h-8 w-auto opacity-80"
            loading="lazy"
          />
        ) : (
          <span className="font-black tracking-tight text-gray-800 opacity-80 select-none">
            yahoo<span className="align-top">!</span>{" "}
            <span className="font-semibold">news</span>
          </span>
        )}
      </div>
    </section>
  );
}
