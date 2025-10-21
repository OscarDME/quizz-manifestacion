"use client";

import ResultScreen from "@/components/quiz/ResultScreen";
import { quizContent } from "@/data/quizContent";

function getSignEs(id) {
  const map = {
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
    // ids en inglés por compatibilidad
    taurus: "Tauro",
    gemini: "Géminis",
    scorpio: "Escorpio",
    sagittarius: "Sagitario",
    capricorn: "Capricornio",
    aquarius: "Acuario",
    pisces: "Piscis",
  };
  return map[id] || "su signo";
}

function getName(answers) {
  const raw = (answers?.[18] || "").toString().trim();
  if (!raw) return "Tú";
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export function ResultScreenWrapper({ onCTA, score, answers }) {
  const hisSign = getSignEs(answers?.[1]);
  const name = getName(answers);

  // 👇 NO fuerces 0; si no hay número, pásalo como undefined
  const cleanScore =
    typeof score === "number" && Number.isFinite(score) ? score : undefined;

  return (
    <ResultScreen
      {...quizContent.result}
      onCTA={onCTA}
      score={cleanScore}
      answers={answers}
      name={name}
      hisSign={hisSign}
    />
  );
}

export default ResultScreenWrapper;
