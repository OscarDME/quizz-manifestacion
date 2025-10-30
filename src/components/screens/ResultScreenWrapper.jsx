"use client";

import ResultScreen from "@/components/quiz/ResultScreen";
import { quizContent } from "@/data/quizContent";

export function ResultScreenWrapper({ onCTA, score, answers }) {
  // deja score undefined si no es numérico
  const cleanScore =
    typeof score === "number" && Number.isFinite(score) ? score : undefined;

  return (
    <ResultScreen
      {...quizContent.result}
      onCTA={onCTA}
      score={cleanScore}
      answers={answers}
    />
  );
}

export default ResultScreenWrapper;
