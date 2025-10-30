// components/result/ResultTopBarSticky.jsx
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// CTA interno
function TopBarCTA({ label, onClick, openHotmart }) {
  const handleClick = () => {
    if (typeof onClick === "function") {
      onClick(openHotmart); // le pasamos el fallback por si lo quiere usar
    } else {
      openHotmart();
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      className="w-full h-14 px-4 rounded-2xl font-semibold text-[13px] md:text-sm
                 bg-[var(--color-primary)] text-white shadow-md
                 hover:bg-[var(--color-primary)]/90 transition-all"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 1.6, repeat: Infinity }}
    >
      {label}
    </motion.button>
  );
}

export default function ResultTopBarSticky({
  textLeft,
  minutes = 15,
  ctaLabel,
  onCtaClick, // ← NUEVO
}) {
  const KEY = "result_countdown_end";
  const [t, setT] = useState(0);

  useEffect(() => {
    let end = Number(sessionStorage.getItem(KEY) || 0);
    const now = Date.now();
    if (!end || end <= now) {
      end = now + minutes * 60_000;
      try { sessionStorage.setItem(KEY, String(end)); } catch {}
    }
    const tick = () => setT(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [minutes]);

  const mm = String(Math.floor(t / 1000 / 60)).padStart(2, "0");
  const ss = String(Math.floor((t / 1000) % 60)).padStart(2, "0");

  const openHotmart = () => {
    const src =
      typeof window !== "undefined" ? localStorage.getItem("hotmart_src") : null;
    const baseUrl = "https://pay.hotmart.com/Q102558309K?checkoutMode=10";
    const finalUrl = src ? `${baseUrl}&src=${encodeURIComponent(src)}` : baseUrl;
    window.open(finalUrl, "_blank");
  };

  return (
    <div className="sticky top-0 z-50 w-full bg-[#F7F5FF] border-b border-purple-100/70">
      <div className="mx-auto max-w-md px-4 py-3 flex items-center justify-between gap-3">
        <div className="text-[13px] leading-tight text-gray-900">
          <div className="opacity-80">{textLeft}</div>
          <div className="text-[22px] font-extrabold tabular-nums mt-1">
            {mm}:{ss}
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-[var(--color-primary)]/18 blur-[6px]" />
            <div className="relative w-[136px]">
              <TopBarCTA label={ctaLabel} onClick={onCtaClick} openHotmart={openHotmart} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
