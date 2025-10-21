"use client";

import IntroScreen from "@/components/quiz/IntroScreen";
import { quizContent } from "@/data/quizContent";

export function IntroScreenWrapper({ onStart }) {
  const cta = (
    <div className="w-full">
      <button
        type="button"
        onClick={() => onStart && onStart()}
        className={`
          w-full mt-2
          inline-flex items-center justify-center text-center select-none
          px-8 py-5 rounded-[1.75rem]
          font-semibold text-xl md:text-2xl tracking-tight
          text-white
          bg-[var(--color-primary)]               /* ← color sólido */
          border border-transparent
          shadow-[0_10px_30px_rgba(124,58,237,0.35)]
          ring-1 ring-[var(--color-primary)]/25
          transition-all duration-300
          hover:bg-[var(--color-primary)]         /* ← sin gradiente en hover */
          hover:shadow-[0_16px_42px_rgba(124,58,237,0.50)]
          hover:scale-[1.03]
          active:scale-[0.99]
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]/60
        `}
      >
        ✨ Comenzar Quiz (3 min)
      </button>
    </div>
  );

  return <IntroScreen {...quizContent.intro} cta={cta} />;
}
