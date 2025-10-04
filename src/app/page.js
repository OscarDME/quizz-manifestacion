"use client";

import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { QuizLayout } from "@/components/quiz/QuizLayout";
import { IntroScreenWrapper } from "@/components/screens/IntroScreenWrapper";
import { QuestionScreenWrapper } from "@/components/screens/QuestionScreenWrapper";
import { ResultScreenWrapper } from "@/components/screens/ResultScreenWrapper";
import { quizContent } from "@/data/quizContent";
import { supabase } from "@/lib/supabase";

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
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

  // --- Tracking simple (opcional)
  const trackStep = async (stepId, action, payload) => {
    try {
      const quizId = quizContent.quizId || "default_quiz";
      const quizName = "bariatrica";
      const userId = localStorage.getItem("quiz_user_id");
      await supabase.from("quiz_events").insert([
        {
          user_id: userId,
          quiz_id: quizId,
          quiz_name: quizName,
          step: String(stepId),
          action,
          payload,
          ts: new Date().toISOString(),
        },
      ]);
    } catch (e) {
      console.error("track error:", e);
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

  const handleFinish = async () => {
    const lastQuestionId = quizContent.questions[totalQuestions - 1].id;
    await trackStep(lastQuestionId, "quiz_completed");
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
          selected={answers["intro_age"]} // <- muestra palomita si existe
          onStart={(optionId) => {
            // guarda y avanza (si no quieres guardar, omite esta línea)
            setAnswers((prev) => ({ ...prev, intro_age: optionId }));
            setStep(1);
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
        />
      )}

      {/* Resultado */}
      {step === totalQuestions + 1 && <ResultScreenWrapper onCTA={handleCTA} />}
    </QuizLayout>
  );
}
