"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

export function FinalVSL({ title, subtitle, ctaLabel, onCTA }) {
  const [showCTA, setShowCTA] = useState(false);
  const playerRef = useRef(null);
  const pollRef = useRef(null);
  const endedHookedRef = useRef(false);

  // ⚙️ Config específica del FINAL VSL
  const CTA_SECONDS_BEFORE_END = 30;
  const PLAYER_ID = "68e226723ce46b2b32e4d18c";
  const STORAGE_KEY = `${PLAYER_ID}-resume`;
  const TOTAL_DURATION_SECONDS = 182; // fallback

  const resetSession = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setShowCTA(false);
  };

  // Encuentra el player correcto
  const pickActivePlayer = () => {
    const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
    const instances = sp?.instances ?? [];
    if (!instances.length) return null;

    // 1) Por id exacto y conectado al DOM
    const byId = instances.find(
      (p) =>
        p?.element?.id === `vid-${PLAYER_ID}` &&
        p?.element &&
        document.contains(p.element)
    );
    if (byId) return byId;

    // 2) Cualquiera conectado cuyo tag sea vturb-smartplayer
    const connected = instances.filter(
      (p) => p?.element && document.contains(p.element)
    );
    if (connected.length) {
      // Preferimos el MÁS RECIENTE (al final)
      return connected[connected.length - 1];
    }

    // 3) Último recurso: el último de la lista
    return instances[instances.length - 1] ?? null;
  };

  const readFromShadowVideo = () => {
    try {
      const host = document.getElementById(`vid-${PLAYER_ID}`);
      const video = host?.shadowRoot?.querySelector("video");
      if (!video) return null;

      // Una sola vez: si termina, mostramos CTA
      if (!endedHookedRef.current) {
        video.addEventListener("ended", () => setShowCTA(true), { once: true });
        endedHookedRef.current = true;
      }

      return {
        current: Number(video.currentTime || 0),
        duration: Number(video.duration || 0),
      };
    } catch {
      return null;
    }
  };

  const getTimes = (player) => {
    const current = Number(
      player?.video?.currentTime ??
        (typeof player?.getCurrentTime === "function"
          ? player.getCurrentTime()
          : 0) ??
        0
    );
    const duration = Number(
      player?.video?.duration ??
        player?.duration ??
        (typeof player?.getDuration === "function" ? player.getDuration() : 0) ??
        0
    );
    return { current, duration };
  };

  const startWatchdog = () => {
    if (pollRef.current) return;

    pollRef.current = window.setInterval(() => {
      // Asegura el player correcto
      const player = playerRef.current || pickActivePlayer();
      if (player && !playerRef.current) playerRef.current = player;

      let current = 0;
      let duration = 0;

      if (player) {
        const t = getTimes(player);
        current = t.current || 0;
        duration = t.duration || 0;
      }

      // Respaldo: shadow DOM
      if (!duration || !current) {
        const t2 = readFromShadowVideo();
        if (t2) {
          current = t2.current || current;
          duration = t2.duration || duration;
        }
      }

      // Fallback de duración
      if (!duration || !Number.isFinite(duration) || duration <= 0) {
        duration = TOTAL_DURATION_SECONDS;
      }

      const threshold = Math.max(0, duration - CTA_SECONDS_BEFORE_END);
      const progress = duration > 0 ? current / duration : 0;

      if (current >= threshold || progress >= 0.85) {
        setShowCTA(true);
        window.clearInterval(pollRef.current);
        pollRef.current = null;
      }
    }, 500);
  };

  useEffect(() => {
    resetSession();

    // Arranca en cuanto exista el SDK
    if (typeof window !== "undefined" && window.smartplayer?.instances) {
      startWatchdog();
    }

    return () => {
      if (pollRef.current) {
        window.clearInterval(pollRef.current);
        pollRef.current = null;
      }
      playerRef.current = null;
      endedHookedRef.current = false;
    };
  }, []);

  const handleScriptLoad = () => {
    // Script cargado → arrancamos watchdog
    startWatchdog();
  };

  return (
    <div className="text-center flex flex-col items-center justify-start min-h-screen p-4 text-gray-900">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      {subtitle && <p className="text-gray-600 mb-6">{subtitle}</p>}

      <Script
        src={`https://scripts.converteai.net/4119275a-6ad6-447a-8fd0-9a572ae17961/players/${PLAYER_ID}/v4/player.js`}
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />

      <div className="w-full max-w-md mb-6">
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

      {showCTA && ctaLabel && (
        <button
          onClick={() => onCTA?.()}
          className="w-full max-w-md bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-md hover:shadow-lg hover:bg-[color-mix(in_oklab,var(--color-primary),white_10%)] transition-all active:scale-[0.98] animate-pulse"
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
