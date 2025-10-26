"use client";

import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { QuizLayout } from "@/components/quiz/QuizLayout";
import { QuestionScreenWrapper } from "@/components/screens/QuestionScreenWrapper";
import { ResultScreenWrapper } from "@/components/screens/ResultScreenWrapper";
import { quizContent } from "@/data/quizContent";
import { supabase } from "@/lib/supabase";

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [startedTracked, setStartedTracked] = useState(false);

  const totalQuestions = quizContent.questions.length;
  const quizId = quizContent.quizId || "default_quiz";
  const quizName = "yoga_facial";
  const START_KEY = `quiz_started_fired:${quizId}`; // 👈 clave POR QUIZ

  const progress =
    step < totalQuestions && totalQuestions > 0
      ? ((step + 1) / totalQuestions) * 100
      : 100;

  useEffect(() => {
    const existingId = localStorage.getItem("quiz_user_id");
    const userId = existingId || uuid();
    if (!existingId) localStorage.setItem("quiz_user_id", userId);

    try {
      const stored = localStorage.getItem("quiz_answers");
      if (stored) setAnswers(JSON.parse(stored));
    } catch {}

    // lee el flag SOLO de este quiz
    try {
      const fired = localStorage.getItem(START_KEY) === "1";
      setStartedTracked(fired);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("quiz_answers", JSON.stringify(answers));
    } catch {}
  }, [answers]);

  const toInt = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };

  const trackStep = async (stepId, action) => {
    try {
      const userId = localStorage.getItem("quiz_user_id") || null;
      const row = {
        user_id: userId,
        quiz_id: quizId,
        quiz_name: quizName,
        step: toInt(stepId),
        action: String(action ?? ""),
      };
      const { error } = await supabase.from("quiz_events").insert(row);
      if (error) console.error("Supabase insert error:", error);
    } catch (e) {
      console.error("track error (throw):", e);
    }
  };

  // Guardar respuesta y avanzar
  const handleAnswer = async (questionId, value) => {
    // QUIZ STARTED una sola vez, ANTES de registrar la 1ª respuesta
    if (!startedTracked) {
      await trackStep(0, "quiz_started");               // 👈 step 0 garantizado
      localStorage.setItem(START_KEY, "1");             // 👈 flag scoped
      setStartedTracked(true);
    }

    await trackStep(questionId, "question_answered");   // luego la respuesta
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  const handleFinish = async () => {
    const last = quizContent.questions[totalQuestions - 1];
    if (last?.id != null) await trackStep(last.id, "quiz_completed");
    setStep(totalQuestions);
  };

  const handleCTA = async () => {
    await trackStep(-1, "cta_clicked");
    console.log("Respuestas del usuario:", answers);
  };

  const canBack = step > 0 && step < totalQuestions;

  return (
    <QuizLayout progress={progress} onBack={handleBack} canBack={canBack}>
      {step < totalQuestions && (
        <QuestionScreenWrapper
          step={step}
          answers={answers}
          onSelect={(optionId) =>
            handleAnswer(quizContent.questions[step].id, optionId)
          }
          onFinish={handleFinish}
        />
      )}
      {step >= totalQuestions && (
        <ResultScreenWrapper answers={answers} score={0} onCTA={handleCTA} />
      )}
    </QuizLayout>
  );
}
