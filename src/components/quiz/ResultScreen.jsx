// components/quiz/ResultWithFinalVSL.jsx (AHORA SIN VSL)
"use client";

import { useMemo } from "react"; // Quitamos useEffect, useRef, useState
// import Head from "next/head"; // Quitamos Head
// import Script from "next/script"; // Quitamos Script
import { quizContent } from "@/data/quizContent";

// Secciones necesarias
import HeaderScore from "@/components/result/HeaderScore";
import PostVSLSales from "@/components/result/PostVSLSales"; // 👈 Oferta

// ============================
// ⚙️ Config Eliminada (ya no hay VSL)
// ============================
// const PLAYER_ID = ...
// const ORG_ID = ...
// const CTA_SECONDS_BEFORE_END = ...
// const TOTAL_DURATION_SECONDS_FALLBACK = ...

// ============================
// 🧮 Tabla de score (se mantiene igual)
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
// 🚀 Componente principal (AHORA SIN VSL)
// ============================
export default function ResultScreen({
  answers = {},
  score, // opcional; si no viene calculamos
  name: nameProp, // opcional; si no viene lo sacamos de answers[18]
  hisSign: hisSignProp, // opcional; si no viene de answers[1]
  onCTA,
}) {
  // Nombre y signo (se mantiene igual)
  const rawName = (answers[18] || "").toString().trim();
  const computedName = rawName
    ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
    : "¡Listo!";
  const name = nameProp || computedName;

  const signId = answers?.[1];
  const computedSign = SIGN_MAP_ES[signId] || "su signo";
  const hisSign = hisSignProp || computedSign;

  // Score base y cálculo de display (se mantiene igual)
  const safeScore = useMemo(() => {
    if (typeof score === "number" && Number.isFinite(score)) return score;
    try {
      const ls = parseFloat(localStorage.getItem("quiz_love_score") || "NaN");
      if (Number.isFinite(ls)) return ls;
    } catch {}
    return computeLoveScore(answers);
  }, [score, answers]);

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

  // --- Lógica VSL eliminada ---
  // const [showOffer, setShowOffer] = useState(false);
  // const pollRef = useRef(null);
  // ... etc ...

  const handleCTA = () => {
    if (typeof onCTA === "function") onCTA();
  };

  // Data de venta (se mantiene, la usa PostVSLSales)
  // const salesData = quizContent?.result || {}; // Ya no se necesita aquí

  return (
    <div className="min-h-screen bg-white">
      {/* --- Preloads VSL eliminados --- */}
      {/* <Head> ... </Head> */}

      <div className="max-w-3xl mx-auto px-3 pt-0 pb-14">
        {/* 1) Encabezado con score */}
        <HeaderScore name={name} hisSign={hisSign} scoreStr={scoreStr} />

        {/* --- Player VSL eliminado --- */}
        {/* <div className="my-6"> ... </div> */}
        {/* <Script ... /> */}

        {/* 2) Oferta completa (AHORA SIEMPRE VISIBLE) */}
        {/* Ya no necesitamos `showOffer` ni `offerRef` */}
        <div className="mt-8"> {/* Ajusta margen si es necesario */}
          <PostVSLSales
            onCTA={handleCTA}
            priceUSD={9.9}
            regularUSD={47} // 👈 precio de antes
            productImageSrc="/product-mockup.png" // opcional
          />
        </div>

      </div>
    </div>
  );
}