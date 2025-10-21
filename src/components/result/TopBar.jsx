"use client";

import useCountdownToMidnight from "./hooks/useCountdownToMidnight";

export default function TopBar({ text }) {
  const remaining = useCountdownToMidnight();
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black text-white">
      <div className="max-w-3xl mx-auto px-3 py-2 text-[12px] md:text-sm flex items-center justify-between gap-3">
        <span className="font-semibold">
          {text ||
            "Oferta especial por tiempo limitado — acceso hoy por $9.90 USD · Garantía total 60 días · Cierra en:"}
        </span>
        <span className="font-extrabold tracking-widest">⏳ {remaining}</span>
      </div>
    </div>
  );
}
