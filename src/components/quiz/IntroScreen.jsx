"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { quizContent } from "../../data/quizContent";

export function IntroScreen({ onStart }) {
  const { disclaimer, ctaLabel } = quizContent.intro;
  const [showCTA, setShowCTA] = useState(false);
  const pollRef = useRef(null);
  const attachedRef = useRef(false);

  // Duración fija del video (5min33s = 333s)
  const VIDEO_DURATION = 333;
  const CTA_SECONDS_BEFORE_END = 30; // mostrar CTA cuando falten 30s
  const CTA_APPEAR_TIME = VIDEO_DURATION - CTA_SECONDS_BEFORE_END; // 303s
  const POLL_MS = 500;

  const startAttach = () => {
    if (attachedRef.current) return;
    attachedRef.current = true;

    let attempts = 0;

    const waitForPlayer = () => {
      const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
      const player =
        sp && sp.instances && sp.instances.length ? sp.instances[0] : null;

      if (!player) {
        if (attempts++ < 40) {
          setTimeout(waitForPlayer, 500); // reintenta hasta ~20s
        } else {
          // si nunca inicializa, no bloqueamos el funnel
          setShowCTA(true);
        }
        return;
      }

      // Polling simple con tiempo fijo
      pollRef.current = setInterval(() => {
        try {
          const current = player.video?.currentTime ?? 0;
          const ended = player.video?.ended ?? false;

          if (!showCTA && current >= CTA_APPEAR_TIME) {
            setShowCTA(true);
          }

          if (!showCTA && ended) {
            setShowCTA(true);
          }

          if (showCTA) {
            clearInterval(pollRef.current);
          }
        } catch {
          // ignorar errores del player
        }
      }, POLL_MS);
    };

    waitForPlayer();
  };

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-start min-h-screen text-center px-6 bg-white">
      {/* Carga el script del player con Next.js (más estable) */}
      <Script
        src="https://scripts.converteai.net/4119275a-6ad6-447a-8fd0-9a572ae17961/players/68d20dd70bbc693b0cae01b0/v4/player.js"
        strategy="afterInteractive"
        onLoad={startAttach}
      />

      {/* VSL Smartplayer */}
      <div className="w-full max-w-2xl mb-6">
        <vturb-smartplayer
          id="vid-68d20dd70bbc693b0cae01b0"
          style={{ display: "block", margin: "0 auto", width: "100%", maxWidth: "600px" }}
        />
      </div>

      {/* Disclaimer */}
      {disclaimer && (
        <p className="text-sm text-red-500 italic mb-6 max-w-md">
          {disclaimer}
        </p>
      )}

      {/* CTA */}
      {showCTA && ctaLabel && (
        <button
          onClick={onStart}
          className="
            bg-[var(--color-primary)]
            hover:bg-[var(--color-primary-hover,#16a34a)]
            text-white
            px-8
            py-4
            rounded-full
            font-semibold
            text-lg
            shadow-md
            hover:shadow-lg
            transform
            hover:scale-[1.03]
            active:scale-[0.97]
            transition-all
            duration-200
          "
        >
          {ctaLabel}
        </button>
      )}

      {/* Debug opcional */}
      {/* {!showCTA && (
        <button
          onClick={() => setShowCTA(true)}
          className="mt-2 text-xs text-gray-400 underline"
          aria-label="forzar-cta"
        >
          mostrar CTA ahora (debug)
        </button>
        )} */}
    </div>
  );
}
