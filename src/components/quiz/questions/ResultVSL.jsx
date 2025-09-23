"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

export function ResultVSL({ title, subtitle, ctaLabel, onCTA }) {
  const [showCTA, setShowCTA] = useState(false);
  const attachedRef = useRef(false);
  const pollRef = useRef(null);

  // Ajusta duración real si quieres calcular con segundos
  const CTA_SECONDS_BEFORE_END = 30;

  const startAttach = () => {
    if (attachedRef.current) return;
    attachedRef.current = true;

    let attempts = 0;

    const waitForPlayer = () => {
      const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
      const instances = sp?.instances ?? [];

      // 👇 buscamos el instance cuyo id coincide con el smartplayer de Result
      const player = instances.find(
        (p) => p?.element?.id === "vid-68d21096cce61cb01ad2554e"
      );

      if (!player) {
        if (attempts++ < 40) {
          setTimeout(waitForPlayer, 500);
        } else {
          // último recurso
          setShowCTA(true);
        }
        return;
      }

      // ✅ Enganchamos eventos reales de VTurb
      player.on("timeupdate", () => {
        try {
          const current = player.video?.currentTime ?? 0;
          const duration = player.video?.duration ?? 0;

          if (
            duration > 0 &&
            !showCTA &&
            duration - current <= CTA_SECONDS_BEFORE_END
          ) {
            setShowCTA(true);
          }
        } catch (e) {
          console.warn("timeupdate error", e);
        }
      });

      player.on("ended", () => {
        setShowCTA(true);
      });
    };

    waitForPlayer();
  };

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">{subtitle}</p>

      {/* Script del player */}
      <Script
        src="https://scripts.converteai.net/4119275a-6ad6-447a-8fd0-9a572ae17961/players/68d21096cce61cb01ad2554e/v4/player.js"
        strategy="afterInteractive"
        onLoad={startAttach}
      />

      {/* Smartplayer con id fijo */}
      <div className="w-full max-w-2xl mb-6">
        <vturb-smartplayer
          id="vid-68d21096cce61cb01ad2554e"
          style={{
            display: "block",
            margin: "0 auto",
            width: "100%",
            maxWidth: "400px",
          }}
        />
      </div>

      {/* CTA */}
      {showCTA && ctaLabel && (
        <button
          onClick={onCTA}
          className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-full font-semibold text-lg shadow-md hover:bg-[var(--color-primary-hover,#16a34a)] transition-all"
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
