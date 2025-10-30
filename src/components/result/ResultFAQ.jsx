// components/result/ResultFAQ.jsx
"use client";

import React, { useState } from "react";
import { quizContent } from "@/data/quizContent";

function Chevron({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-5 h-5 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function QAItem({ q, a, open, onToggle }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between text-left"
      >
        <span className="font-semibold text-[15px] text-gray-900">{q}</span>
        <span className="text-gray-500">
          <Chevron open={open} />
        </span>
      </button>

      {open && (
        <div className="px-4 pb-4">
          {Array.isArray(a) ? (
            <ul className="list-disc pl-5 space-y-1 text-[14px] text-gray-700">
              {a.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-gray-700">{a}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function ResultFAQ() {
  const faq = quizContent?.result?.faq || {};
  const items = Array.isArray(faq.items) ? faq.items : [];
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="mx-auto max-w-md px-4 pt-6 pb-10">
      <h2 className="text-center text-[22px] md:text-2xl font-extrabold">
        {faq.title || "Preguntas frecuentes"}
      </h2>

      <div className="mt-4 grid gap-3">
        {items.map((it, idx) => (
          <QAItem
            key={idx}
            q={it.q}
            a={it.a}
            open={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
          />
        ))}
      </div>
    </section>
  );
}
