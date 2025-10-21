"use client";

import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { QuizLayout } from "@/components/quiz/QuizLayout";
import { IntroScreenWrapper } from "@/components/screens/IntroScreenWrapper";
import { QuestionScreenWrapper } from "@/components/screens/QuestionScreenWrapper";
import { ResultScreenWrapper } from "@/components/screens/ResultScreenWrapper";
import { quizContent } from "@/data/quizContent";
import { supabase } from "@/lib/supabase";

/* ===========================
   🧮 LÓGICA DE PUNTAJE (0/50/100) 
   Preguntas consideradas: 3..17
   =========================== */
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

function computeLoveScore(answers) {
  let total = 0;
  let count = 0;

  for (const qidStr of Object.keys(SCORE_TABLE)) {
    const qid = Number(qidStr);
    const val = answers?.[qid];
    if (!val) continue; // si no contestó esa, no cuenta ni penaliza
    const score = SCORE_TABLE[qid][val];
    if (typeof score === "number") {
      total += score;
      count += 1;
    }
  }
  if (count === 0) return 0;
  return Number((total / count).toFixed(2));
}

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finalScore, setFinalScore] = useState(null); // 👈 guardamos el %
  const totalQuestions = quizContent.questions.length;

  // progreso (no contamos la intro)
  const progress =
    step === 0
      ? 0
      : step <= totalQuestions
      ? (step / totalQuestions) * 100
      : 100;

  // Identificar usuario
  useEffect(() => {
    const existingId = localStorage.getItem("quiz_user_id");
    const userId = existingId || uuid();
    if (!existingId) localStorage.setItem("quiz_user_id", userId);

    // Restaurar respuestas si quieres
    try {
      const stored = localStorage.getItem("quiz_answers");
      if (stored) setAnswers(JSON.parse(stored));
    } catch {}
  }, []);

  // Persistir respuestas
  useEffect(() => {
    try {
      localStorage.setItem("quiz_answers", JSON.stringify(answers));
    } catch {}
  }, [answers]);

  const toInt = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : null; // usa null si no es número
  };

  const trackStep = async (stepId, action) => {
    try {
      const quizId = quizContent.quizId || "default_quiz";
      const quizName = "signos";
      const userId = localStorage.getItem("quiz_user_id") || null;

      const row = {
        user_id: userId,
        quiz_id: quizId,
        quiz_name: quizName,
        step: toInt(stepId),
        action: String(action ?? ""),
      };

      const { error } = await supabase.from("quiz_events").insert([row]);
      if (error) console.error("Supabase insert error:", error);
    } catch (e) {
      console.error("track error (throw):", e);
    }
  };

  // Avanzar guardando respuesta
  const handleAnswer = async (questionId, value) => {
    await trackStep(questionId, "question_answered", { value });
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setStep((s) => s + 1);
  };

  // Retroceder (no tocamos answers)
  const handleBack = () => {
    setStep((s) => Math.max(0, s - 1));
  };

  // Terminar → calculamos score y pasamos a Result
  const handleFinish = async () => {
    const lastQuestionId = quizContent.questions[totalQuestions - 1].id;
    await trackStep(lastQuestionId, "quiz_completed");

    const score = computeLoveScore(answers);
    setFinalScore(score);
    try {
      localStorage.setItem("quiz_love_score", String(score));
    } catch {}

    setStep(totalQuestions + 1);
  };

  const handleCTA = async () => {
    await trackStep("cta", "cta_clicked");
    console.log("Respuestas del usuario:", answers);
  };

  // Se puede volver atrás en cualquier paso > 0
  const canBack = step > 0;

  return (
    <QuizLayout progress={progress} onBack={handleBack} canBack={canBack}>
      {/* Intro (no guarda nada) */}
      {step === 0 && (
        <IntroScreenWrapper
          onStart={async () => {
            try {
              await trackStep(0, "quiz_started"); // 👈 registra inicio en Supabase
            } catch (e) {
              console.error("trackStep quiz_started failed", e);
            }
            // Si quieres guardar un timestamp opcional:
            setAnswers((prev) => ({ ...prev, intro_started_at: Date.now() }));
            setStep(1); // avanza al primer reactivo
          }}
        />
      )}

      {/* Preguntas dinámicas */}
      {step > 0 && step <= totalQuestions && (
        <QuestionScreenWrapper
          step={step - 1}
          answers={answers}
          onSelect={(optionId) =>
            handleAnswer(quizContent.questions[step - 1].id, optionId)
          }
          // Si tu flujo necesita "terminar" en alguna pregunta tipo loading/analyzing:
          onFinish={handleFinish}
        />
      )}

      {/* Resultado */}
      {step === totalQuestions + 1 && (
        <ResultScreenWrapper
          answers={answers}
          score={finalScore} // 👈 pasamos el % al result
          onCTA={handleCTA}
        />
      )}
    </QuizLayout>
  );
}
