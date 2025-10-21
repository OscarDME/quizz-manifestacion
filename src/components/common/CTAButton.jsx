// components/common/CTAButton.jsx
"use client";
import { motion } from "framer-motion";

export default function CTAButton({ label }) {
  const handleClick = () => {
    const src = typeof window !== "undefined" ? localStorage.getItem("hotmart_src") : null;
    const baseUrl = "https://pay.hotmart.com/J102524692O?checkoutMode=10";
    const finalUrl = src ? `${baseUrl}&src=${encodeURIComponent(src)}` : baseUrl;
    window.open(finalUrl, "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      className="w-full bg-[var(--color-primary)] text-white px-6 py-3 rounded-xl font-semibold text-base md:text-lg shadow-md
                 hover:bg-[var(--color-primary)]/90 transition-all"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 1.6, repeat: Infinity }}
    >
      {label}
    </motion.button>
  );
}
