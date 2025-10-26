// app/(tu-ruta)/ResultPage.jsx  (o donde lo estés usando)
"use client";

import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import Script from "next/script";

// === Tus secciones (exactamente las que ya tienes) ===
import ResultScreenFaceYoga from "@/components/result/ResultScreenFaceYoga";
import PricingSingleCard from "@/components/result/PricingSingleCard";
import ResultInfoBlock from "@/components/result/ResultInfoBlock";
import ResultProgramIncludes from "@/components/result/ResultProgramIncludes";
import PressQuote from "@/components/result/PressQuote";
import ResultReviewsImages from "@/components/result/ResultReviewsImages";
import ResultVideoTestimonial from "@/components/result/ResultVideoTestimonial";
import ResultSavingsBreakdown from "@/components/result/ResultSavingsBreakdown";
import ResultSocialProofImages from "@/components/result/ResultSocialProofImages";
import ResultFAQ from "@/components/result/ResultFAQ";
import ResultFinalHero from "@/components/result/ResultFinalHero";

// ============================
// ⚙️ Config del player FINAL
// ============================
const CTA_SECONDS_BEFORE_END = 495; // 👈 MOSTRAR 30s antes del final
const PLAYER_ID = "68fad246bdf9abb2347cc420";
const ORG_ID = "4119275a-6ad6-447a-8fd0-9a572ae17961";
const STORAGE_KEY = `${PLAYER_ID}-resume`;
const TOTAL_DURATION_SECONDS_FALLBACK = 500; // fallback razonable si el player no da duración

export default function ResultPage({ answers, onCTA }) {
  const [showOffer, setShowOffer] = useState(false);
  const pollRef = useRef(null);
  const playerRef = useRef(null);
  const endedHookedRef = useRef(false);
  const offerRef = useRef(null);

  // ————— helpers (idénticos al método que ya usas) —————
  const pickActivePlayer = () => {
    const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
    const instances = sp?.instances ?? [];
    if (!instances.length) return null;

    // Por id exacto y conectado al DOM
    const byId = instances.find(
      (p) =>
        p?.element?.id === `vid-${PLAYER_ID}` &&
        p?.element &&
        document.contains(p.element)
    );
    if (byId) return byId;

    // Cualquiera conectado (preferimos el más reciente)
    const connected = instances.filter(
      (p) => p?.element && document.contains(p.element)
    );
    if (connected.length) return connected[connected.length - 1];

    return instances[instances.length - 1] ?? null;
  };

  const readFromShadowVideo = () => {
    try {
      const host = document.getElementById(`vid-${PLAYER_ID}`);
      const video = host?.shadowRoot?.querySelector("video");
      if (!video) return null;

      // hook al ended una sola vez
      if (!endedHookedRef.current) {
        video.addEventListener("ended", () => revealOffer(), { once: true });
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
        (typeof player?.getDuration === "function"
          ? player.getDuration()
          : 0) ??
        0
    );
    return { current, duration };
  };

  const revealOffer = () => {
    setShowOffer(true);
    setTimeout(() => {
      offerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const startWatchdog = () => {
    if (pollRef.current) return;

    pollRef.current = window.setInterval(() => {
      const player = playerRef.current || pickActivePlayer();
      if (player && !playerRef.current) playerRef.current = player;

      let current = 0,
        duration = 0;

      if (player) {
        const t = getTimes(player);
        current = t.current || 0;
        duration = t.duration || 0;
      }

      if (!duration || !current) {
        const t2 = readFromShadowVideo();
        if (t2) {
          current = t2.current || current;
          duration = t2.duration || duration;
        }
      }

      if (!duration || !Number.isFinite(duration) || duration <= 0) {
        duration = TOTAL_DURATION_SECONDS_FALLBACK;
      }

      const threshold = Math.max(0, duration - CTA_SECONDS_BEFORE_END);
      const progress = duration > 0 ? current / duration : 0;

      if (current >= threshold || progress >= 0.85) {
        window.clearInterval(pollRef.current);
        pollRef.current = null;
        revealOffer();
      }
    }, 500);
  };

  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setShowOffer(false);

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

  const handleScriptLoad = () => startWatchdog();

  return (
    <div className="bg-white">
      {/* === Preloads oficiales del player que pasaste === */}
      <Head>
        <link
          rel="preload"
          href={`https://scripts.converteai.net/${ORG_ID}/players/${PLAYER_ID}/v4/player.js`}
          as="script"
        />
        <link
          rel="preload"
          href="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/smartplayer.js"
          as="script"
        />
        <link
          rel="dns-prefetch"
          href="https://cdn.converteai.net"
        />
        <link
          rel="dns-prefetch"
          href="https://scripts.converteai.net"
        />
        <link
          rel="dns-prefetch"
          href="https://images.converteai.net"
        />
        <link
          rel="dns-prefetch"
          href="https://api.vturb.com.br"
        />
      </Head>
        {/* === COPY arriba del VSL (lo que pediste) === */}
      <div className="px-4 pt-0 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-extrabold leading-tight">
          ¡Casi llegamos! Mira este video:
        </h1>
        <p className="text-gray-700 mt-2 md:text-lg">
          <strong>Mira el video para liberar tu plan personalizado.</strong>
        </p>
      </div>

      {/* === Player VSL === */}
      <div className="text-center flex flex-col items-center justify-start px-2 pt-6">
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

        <Script
          src={`https://scripts.converteai.net/${ORG_ID}/players/${PLAYER_ID}/v4/player.js`}
          strategy="afterInteractive"
          onLoad={handleScriptLoad}
        />
      </div>

      {/* === Contenido de Result: se muestra 30s antes de acabar === */}
      {showOffer && (
        <div ref={offerRef}>
          <ResultScreenFaceYoga
            answers={answers}
            heroImageSrc="/result-hero-faceyoga.webp"
          />

          <PricingSingleCard onCTA={onCTA} />

          <ResultInfoBlock onCTA={onCTA} />

          <ResultProgramIncludes />

          <PressQuote />

          <ResultReviewsImages
            images={[
              "/reviews-1.webp",
              "/reviews-2.webp",
              "/reviews-3.webp",
              "/reviews-4.webp",
            ]}
          />

          <ResultVideoTestimonial
            videoSrc="/videos/testimonial-ana.mp4"
            poster="/thumbs/testimonial-ana.webp"
            starsSrc="/trustpilot-5stars.webp"
            ctaLabel="OBTENER MI PLAN 👉"
          />

          <ResultSavingsBreakdown todayUSD={9.9} />

          <ResultSocialProofImages
            images={[
              { src: "/images/social/fb-1.webp", alt: "Post de Facebook 1" },
              { src: "/images/social/fb-2.webp", alt: "Post de Facebook 2" },
              { src: "/images/social/fb-3.webp", alt: "Post de Facebook 3" },
            ]}
          />

          <ResultFAQ />

          <ResultFinalHero />
        </div>
      )}
    </div>
  );
}
