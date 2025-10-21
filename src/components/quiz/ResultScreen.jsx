// components/quiz/ResultWithFinalVSL.jsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Script from "next/script";
import { quizContent } from "@/data/quizContent";

// Secciones ya existentes
import HeaderScore from "@/components/result/HeaderScore";
import MicroVSL from "@/components/result/MicroVSL";
import AuthorIntro from "@/components/result/AuthorIntro";
import OfferSection from "@/components/result/OfferSection";
import WhyWorks from "@/components/result/WhyWorks";
import BeforeAfter from "@/components/result/BeforeAfter";
import Testimonials from "@/components/result/Testimonials";
import Guarantee from "@/components/result/Guarantee";
import ValueStack from "@/components/result/ValueStack";
import FAQ from "@/components/result/FAQ";
import Closing from "@/components/result/Closing";
import FooterTrust from "@/components/result/FooterTrust";
import PostVSLSales from "@/components/result/PostVSLSales"; // 👈 nuevo

// ============================
// ⚙️ Config del FINAL VSL
// ============================
const PLAYER_ID = "68f6bc3140178215d9489352"; // 👈 tu player final
const ORG_ID = "4119275a-6ad6-447a-8fd0-9a572ae17961"; // de tus URLs
const CTA_SECONDS_BEFORE_END = 493; // 👈 cuando falten 30s
const TOTAL_DURATION_SECONDS_FALLBACK = 495; // fallback si no reporta duración

// ============================
// 🧮 Tabla de score (misma que page)
// ============================
const SCORE_TABLE = {
  3: { ligero: 50, largo: 100, corto: 0 },
  4: { ignora: 0, tarde: 50, rapido: 100 },
  5: { curioso: 100, escucha: 50, aburrido: 0 },
  6: { evita: 0, logico: 50, aligera: 100 },
  7: { lleva_pero_poco: 50, presenta_orgullo: 100, distante_coquetea: 0 },
  8: { entusiasta_propone: 100, cancela_evita: 0, acepta_no_inicia: 50 },
  9: { casi_no_contacta: 0, memes_actualiza: 100, a_veces_inconsistente: 50 },
  10: { inquieto_distante: 0, dulce_coqueto: 100, carinoso_poco_verbal: 50 },
  11: {
    curioso_entusiasmado: 100,
    escucha_poco_aporta: 50,
    desestima_distracto: 0,
  },
  12: { ignora: 0, bromea_sin_reaccion: 50, jugueton_compite: 100 },
  13: {
    charla_mente_activa: 100,
    pequenos_favores: 50,
    evita_intimidad_profunda: 0,
  },
  14: {
    distraido_aburrido: 0,
    disfruta_no_atento: 50,
    te_divierte_compromete: 100,
  },
  15: { presume_celebra: 100, felicita_cambia_tema: 50, casi_no_reacciona: 0 },
  16: { raro_o_nunca: 0, a_veces_inconstante: 50, jugueton_y_frecuente: 100 },
  17: {
    calida_inconsistente: 50,
    distante_desinteres: 0,
    emocionado_curioso: 100,
  },
};

function computeLoveScore(answers = {}) {
  let total = 0;
  let count = 0;
  for (const qidStr of Object.keys(SCORE_TABLE)) {
    const qid = Number(qidStr);
    const val = answers?.[qid];
    if (!val) continue;
    const s = SCORE_TABLE[qid][val];
    if (typeof s === "number") {
      total += s;
      count += 1;
    }
  }
  if (count === 0) return 0;
  return Number((total / count).toFixed(2));
}

const SIGN_MAP_ES = {
  aries: "Aries",
  tauro: "Tauro",
  geminis: "Géminis",
  cancer: "Cáncer",
  leo: "Leo",
  virgo: "Virgo",
  libra: "Libra",
  escorpio: "Escorpio",
  sagitario: "Sagitario",
  capricornio: "Capricornio",
  acuario: "Acuario",
  piscis: "Piscis",
  taurus: "Tauro",
  gemini: "Géminis",
  scorpio: "Escorpio",
  sagittarius: "Sagitario",
  capricorn: "Capricornio",
  aquarius: "Acuario",
  pisces: "Piscis",
};

// ============================
// 🚀 Componente principal
// ============================
export default function ResultScreen({
  answers = {},
  score, // opcional; si no viene calculamos
  name: nameProp, // opcional; si no viene lo sacamos de answers[18]
  hisSign: hisSignProp, // opcional; si no viene de answers[1]
  onCTA,
}) {
  const data = quizContent?.result || {};

  // Nombre y signo
  const rawName = (answers[18] || "").toString().trim();
  const computedName = rawName
    ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
    : "¡Listo!";
  const name = nameProp || computedName;

  const signId = answers?.[1];
  const computedSign = SIGN_MAP_ES[signId] || "su signo";
  const hisSign = hisSignProp || computedSign;

  // Score base: prop → LS → cálculo local → 0
  const safeScore = useMemo(() => {
    if (typeof score === "number" && Number.isFinite(score)) return score;
    try {
      const ls = parseFloat(localStorage.getItem("quiz_love_score") || "NaN");
      if (Number.isFinite(ls)) return ls;
    } catch {}
    return computeLoveScore(answers);
  }, [score, answers]);

  // 🎯 Normalización de presentación: SIEMPRE entre 32% y 42%
  // 0% → 32%, 100% → 42%, lineal en medio
  const DISPLAY_MIN = 32;
  const DISPLAY_MAX = 42;
  const displayScore = useMemo(() => {
    const base = Number.isFinite(safeScore)
      ? Math.min(100, Math.max(0, safeScore))
      : 0;
    const mapped = DISPLAY_MIN + (base / 100) * (DISPLAY_MAX - DISPLAY_MIN);
    return Number(mapped.toFixed(2));
  }, [safeScore]);

  const scoreStr = useMemo(() => `${displayScore.toFixed(2)}%`, [displayScore]);

  // Control VSL → mostrar oferta cuando falten 30s
  const [showOffer, setShowOffer] = useState(false);
  const pollRef = useRef(null);
  const endedHookedRef = useRef(false);
  const offerRef = useRef(null);
  const playerRef = useRef(null);

  const revealOffer = () => {
    if (showOffer) return;
    setShowOffer(true);
    setTimeout(() => {
      offerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  // Intenta leer currentTime/duration del <video> inyectado
  const readFromShadowVideo = () => {
    try {
      const host = document.getElementById(`vid_${PLAYER_ID}`);
      const shadowVideo =
        host?.shadowRoot?.querySelector("video") ||
        host?.querySelector?.("video") ||
        document.querySelector(`#vid_${PLAYER_ID} video`);
      if (!shadowVideo) return null;

      if (!endedHookedRef.current) {
        shadowVideo.addEventListener("ended", () => revealOffer(), {
          once: true,
        });
        endedHookedRef.current = true;
      }

      return {
        current: Number(shadowVideo.currentTime || 0),
        duration: Number(shadowVideo.duration || 0),
      };
    } catch {
      return null;
    }
  };

  // fallback: API global smartplayer
  const getFromSmartplayer = () => {
    const sp = typeof window !== "undefined" ? window.smartplayer : undefined;
    const instances = sp?.instances ?? [];
    if (!instances.length) return null;

    const byId = instances.find(
      (p) =>
        p?.element?.id === `vid_${PLAYER_ID}` &&
        p?.element &&
        document.contains(p.element)
    );
    const player =
      byId ||
      instances.find((p) => p?.element && document.contains(p.element)) ||
      instances[0];
    playerRef.current = player || playerRef.current;

    const current =
      Number(
        player?.video?.currentTime ??
          (typeof player?.getCurrentTime === "function"
            ? player.getCurrentTime()
            : 0)
      ) || 0;

    const duration =
      Number(
        player?.video?.duration ??
          player?.duration ??
          (typeof player?.getDuration === "function" ? player.getDuration() : 0)
      ) || 0;

    return { current, duration };
  };

  const startWatchdog = () => {
    if (pollRef.current) return;
    pollRef.current = window.setInterval(() => {
      let t = getFromSmartplayer();
      if (!t || !t.duration) {
        const t2 = readFromShadowVideo();
        if (t2) t = t2;
      }
      let current = t?.current || 0;
      let duration = t?.duration || 0;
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
    if (typeof window !== "undefined") {
      if (window.smartplayer?.instances?.length) startWatchdog();
    }
    return () => {
      if (pollRef.current) {
        window.clearInterval(pollRef.current);
        pollRef.current = null;
      }
      endedHookedRef.current = false;
      playerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScriptLoad = () => startWatchdog();

  const handleCTA = () => {
    if (typeof onCTA === "function") onCTA();
  };

  // Data de venta
  const salesData = quizContent?.result || {};

  return (
    <div className="min-h-screen bg-white">
      {/* Preloads recomendados por ConverteAI */}
      <Head>
        <link
          rel="preload"
          href={`https://scripts.converteai.net/${ORG_ID}/players/${PLAYER_ID}/player.js`}
          as="script"
        />
        <link
          rel="preload"
          href="https://scripts.converteai.net/lib/js/smartplayer/v1/smartplayer.min.js"
          as="script"
        />
        <link
          rel="preload"
          href={`https://images.converteai.net/${ORG_ID}/players/${PLAYER_ID}/thumbnail.jpg`}
          as="image"
        />
        <link rel="dns-prefetch" href="https://cdn.converteai.net" />
        <link rel="dns-prefetch" href="https://scripts.converteai.net" />
        <link rel="dns-prefetch" href="https://images.converteai.net" />
        <link rel="dns-prefetch" href="https://api.vturb.com.br" />
      </Head>

      <div className="max-w-3xl mx-auto px-3 pt-6 pb-14">
        {/* 1) Encabezado con score (arriba del VSL) */}
        <HeaderScore name={name} hisSign={hisSign} scoreStr={scoreStr} />

        {/* 2) Player VSL (embed EXACTO) */}
        <div className="my-6">
          <div
            id={`vid_${PLAYER_ID}`}
            style={{
              position: "relative",
              width: "100%",
              padding: "177.77777777777777% 0 0",
            }}
          >
            <img
              id={`thumb_${PLAYER_ID}`}
              src={`https://images.converteai.net/${ORG_ID}/players/${PLAYER_ID}/thumbnail.jpg`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              alt="thumbnail"
            />
            <div
              id={`backdrop_${PLAYER_ID}`}
              style={{
                WebkitBackdropFilter: "blur(5px)",
                backdropFilter: "blur(5px)",
                position: "absolute",
                top: 0,
                height: "100%",
                width: "100%",
              }}
            />
          </div>

          <Script
            id={`scr_${PLAYER_ID}`}
            type="text/javascript"
            src={`https://scripts.converteai.net/${ORG_ID}/players/${PLAYER_ID}/player.js`}
            async
            onLoad={handleScriptLoad}
          />
        </div>

        {/* 3) Oferta completa — se revela cuando falten 30s */}
        {showOffer && (
          <div ref={offerRef} className="mt-8">
            {/* Reemplaza el bloque anterior por el nuevo post-VSL */}
            <PostVSLSales
              onCTA={handleCTA}
              priceUSD={9.9}
              regularUSD={47} // 👈 precio de antes
              productImageSrc="/product-mockup.png" // opcional
            />
          </div>
        )}
      </div>
    </div>
  );
}
