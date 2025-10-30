// components/result/ResultBundleCTA.jsx
"use client";

import React from "react";
import { quizContent } from "@/data/quizContent";
import { motion } from "framer-motion";

function HotmartButton({ label }) {
  const handleClick = () => {
    const src =
      typeof window !== "undefined"
        ? localStorage.getItem("hotmart_src")
        : null;
    const baseUrl = "https://pay.hotmart.com/Q102558309K?checkoutMode=10";
    const finalUrl = src ? `${baseUrl}&src=${encodeURIComponent(src)}` : baseUrl;
    window.open(finalUrl, "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      className="w-full h-12 px-5 rounded-2xl font-semibold text-base
                 bg-[var(--color-primary)] text-white shadow-md
                 hover:bg-[var(--color-primary)]/90 transition-all"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 1.6, repeat: Infinity }}
    >
      {label}
    </motion.button>
  );
}

function CheckItem({ title, desc }) {
  return (
    <li className="flex items-start gap-2">
      <span className="mt-1 inline-flex w-5 h-5 rounded-full bg-[#15B668] text-white text-xs items-center justify-center">✓</span>
      <div className="text-[13px] leading-snug">
        <div className="font-semibold">{title}</div>
        <div className="text-gray-600">{desc}</div>
      </div>
    </li>
  );
}

export default function ResultBundleCTA() {
  const b = quizContent?.result?.bundleCTA || {};
  const price = b.priceUSD ? `$${b.priceUSD}` : "";
  const priceSuffix = b.priceSuffix ? ` ${b.priceSuffix}` : "";

  return (
    <section className="mx-auto max-w-md px-4 pt-4 pb-8">
      <div className="rounded-2xl border border-gray-200 shadow-sm p-4 bg-white">
        {/* Encabezado compacto */}
        <div className="flex items-center justify-between">
          <h3 className="text-[18px] font-extrabold text-gray-900">
            {b.title}
          </h3>
          <div className="ml-3 shrink-0">
            <div className="px-3 py-1 rounded-full bg-[#fff1b8] text-[#7a5a00] text-[12px] font-semibold border border-yellow-200">
              {price} {priceSuffix}
            </div>
          </div>
        </div>

        {/* Sub */}
        {b.sub && (
          <p className="mt-1 text-[13px] text-gray-700">{b.sub}</p>
        )}

        {/* Bullets */}
        <div className="mt-3">
          {b.bulletsTitle && (
            <div className="text-sm font-semibold text-gray-900 mb-2">
              {b.bulletsTitle}
            </div>
          )}
          <ul className="grid gap-2">
            {(b.bullets || []).map((it) => (
              <CheckItem key={it.id} title={it.title} desc={it.desc} />
            ))}
          </ul>
        </div>

        {/* Nota fina */}
        {b.fine && (
          <div className="mt-3 text-[12px] text-gray-500">{b.fine}</div>
        )}

        {/* CTA */}
        <div className="mt-4">
          <HotmartButton label={b.button || `${price} ${priceSuffix}`} />
        </div>
      </div>
    </section>
  );
}
