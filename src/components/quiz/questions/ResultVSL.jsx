"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

/**
 * Cambios clave del approach:
 * 1) Ignoramos cualquier estado previo guardado (localStorage) para NO mostrar la CTA al inicio.
 * 2) Cada vez que se monta el componente o se carga el script, re‑adjuntamos listeners y reseteamos la CTA.
 * 3) Calculamos duración real del video (si está disponible) y, si no, usamos tu fallback TOTAL_DURATION_SECONDS.
 * 4) Mostramos la CTA cuando currentTime >= duration - CTA_SECONDS_BEFORE_END y removemos el listener para evitar flicker.
 * 5) Limpieza completa de listeners al desmontar o re-montar.
 */
export function ResultVSL({ title, subtitle, ctaLabel, onCTA }) {
  const [showCTA, setShowCTA] = useState(false);
  const playerRef = useRef(null);
  const pollRef = useRef(null);

  // ⏱️ config
  const CTA_SECONDS_BEFORE_END = 30;
  const PLAYER_ID = "68e22612f0bf17a32636db4e";
  const STORAGE_KEY = `${PLAYER_ID}-resume`;
  const TOTAL_DURATION_SECONDS = 263; // fallback si el player no expone duration

  const resetSession = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setShowCTA(false);
  };

  // --- MÉTODO A PRUEBA DE BALAS: SOLO POLLING ---
  // Evita dependencia en eventos del SDK. Revisa cada 500ms el current/duration
  const startWatchdog = () => {
    if (pollRef.current) return;

    const pickPlayer = () => {
      const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
      const instances = sp?.instances ?? [];
      // Intenta por id específico y si no, toma el primero
      return (
        instances.find((p) => p?.element?.id === `vid-${PLAYER_ID}`) ||
        instances[0] ||
        null
      );
    };

    const readFromShadowVideo = () => {
      try {
        const host = document.getElementById(`vid-${PLAYER_ID}`);
        const video = host?.shadowRoot?.querySelector("video");
        if (!video) return null;
        return {
          current: Number(video.currentTime || 0),
          duration: Number(video.duration || 0),
        };
      } catch {
        return null;
      }
    };

    const getTimes = (player) => {
      // 1) API del SDK si existe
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
          (typeof player?.getDuration === "function"
            ? player.getDuration()
            : 0) ??
          0
      );
      return { current, duration };
    };

    pollRef.current = window.setInterval(() => {
      // Intenta obtener player del SDK
      const player = playerRef.current || pickPlayer();
      if (player && !playerRef.current) playerRef.current = player;

      let current = 0;
      let duration = 0;

      if (player) {
        const t = getTimes(player);
        current = t.current || 0;
        duration = t.duration || 0;
      }

      // Si el SDK no da datos aún, intentamos leer del <video> dentro del shadow DOM
      if (!duration || !current) {
        const t2 = readFromShadowVideo();
        if (t2) {
          current = t2.current || current;
          duration = t2.duration || duration;
        }
      }

      // Fallback a duración conocida si el SDK aún no la expone
      if (!duration || !Number.isFinite(duration) || duration <= 0) {
        duration = TOTAL_DURATION_SECONDS;
      }

      // Condición de CTA
      if (duration > 0 && current >= duration - CTA_SECONDS_BEFORE_END) {
        setShowCTA(true);
        window.clearInterval(pollRef.current);
        pollRef.current = null;
      }
    }, 500);
  };

  useEffect(() => {
    resetSession();
    // Iniciamos watchdog cuando el script esté disponible
    if (typeof window !== "undefined") {
      if (window.smartplayer && window.smartplayer.instances) {
        startWatchdog();
      }
    }

    return () => {
      if (pollRef.current) {
        window.clearInterval(pollRef.current);
        pollRef.current = null;
      }
      playerRef.current = null;
    };
  }, []);

  const handleScriptLoad = () => {
    // Cuando carga el SDK, arrancamos el watchdog sí o sí
    startWatchdog();
  };

  return (
    <div className="text-center flex flex-col items-center justify-start min-h-screen p-4 text-gray-900">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      {subtitle && <p className="text-gray-600 mb-6">{subtitle}</p>}

      {/* Script del player */}
      <Script
        src={`https://scripts.converteai.net/4119275a-6ad6-447a-8fd0-9a572ae17961/players/${PLAYER_ID}/v4/player.js`}
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
      />

      {/* Contenedor del smartplayer */}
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
