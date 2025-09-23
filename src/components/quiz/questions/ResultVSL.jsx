"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

export function ResultVSL({ title, subtitle, ctaLabel, onCTA }) {
  const [showCTA, setShowCTA] = useState(false);
  const attachedRef = useRef(false);

  const CTA_SECONDS_BEFORE_END = 30;
  const PLAYER_ID = "68d21096cce61cb01ad2554e"; // 👈 ID real de este VSL
  const STORAGE_KEY = `${PLAYER_ID}-resume`;

  // 👇 Revisa localStorage al montar
  useEffect(() => {
    try {
      const resume = parseFloat(localStorage.getItem(STORAGE_KEY) || "0");
      const duration = 328; // duración real de tu video (5:28 = 328s)
      if (resume >= duration - CTA_SECONDS_BEFORE_END) {
        setShowCTA(true);
      }
    } catch {
      // ignorar si falla
    }
  }, []);

  const startAttach = () => {
    if (attachedRef.current) return;
    attachedRef.current = true;

    let attempts = 0;

    const waitForPlayer = () => {
      const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
      const instances = sp?.instances ?? [];

      const player = instances.find(
        (p) => p?.element?.id === `vid-${PLAYER_ID}`
      );

      if (!player) {
        if (attempts++ < 40) {
          setTimeout(waitForPlayer, 500);
        } else {
          setShowCTA(true); // fallback
        }
        return;
      }

      // ✅ Eventos VTurb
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
        } catch {}
      });

      player.on("ended", () => {
        setShowCTA(true);
      });
    };

    waitForPlayer();
  };

  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">{subtitle}</p>

      {/* Script del player */}
      <Script
        src={`https://scripts.converteai.net/4119275a-6ad6-447a-8fd0-9a572ae17961/players/${PLAYER_ID}/v4/player.js`}
        strategy="afterInteractive"
        onLoad={startAttach}
      />

      {/* Smartplayer */}
      <div className="w-full max-w-2xl mb-6">
        <vturb-smartplayer
          id={`vid-${PLAYER_ID}`}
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
          className="w-full max-w-md bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-md hover:bg-[var(--color-primary-hover,#16a34a)] hover:shadow-lg transform hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
