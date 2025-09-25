"use client"

import { useState, useEffect } from "react"
import { v4 as uuid } from "uuid"
import { QuizLayout } from "@/components/quiz/QuizLayout"
import { IntroScreenWrapper } from "@/components/screens/IntroScreenWrapper"
import { QuestionScreenWrapper } from "@/components/screens/QuestionScreenWrapper"
import { ResultScreenWrapper } from "@/components/screens/ResultScreenWrapper"
import { quizContent } from "@/data/quizContent"
import { supabase } from "@/lib/supabase"

export default function QuizPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const totalQuestions = quizContent.questions.length

  // progreso dinámico
  const progress =
    step === 0
      ? 0
      : step <= totalQuestions
      ? (step / totalQuestions) * 100
      : 100

  // Identificar usuario apenas entra al quiz
  useEffect(() => {
    const existingId = localStorage.getItem("quiz_user_id")
    const userId = existingId || uuid()
    if (!existingId) {
      localStorage.setItem("quiz_user_id", userId)
    }
  }, [])

  // Guardar evento en Supabase
  const trackStep = async (stepId, action) => {
    const quizId = quizContent.quizId || "default_quiz"
    const quizName = "mounjaro" // 👈 aquí el nombre fijo de este quiz
    const userId = localStorage.getItem("quiz_user_id")

    console.log("📤 Enviando evento:", {
      user_id: userId,
      quiz_id: quizId,
      quiz_name: quizName,
      step: stepId,
      action,
    })

    const { error } = await supabase.from("quiz_events").insert([
      {
        user_id: userId,
        quiz_id: quizId,
        quiz_name: quizName, // 👈 nuevo campo
        step: stepId,
        action,
      },
    ])

    if (error) {
      console.error("❌ Error guardando evento:", error.message)
    } else {
      console.log("✅ Evento guardado con éxito")
    }
  }

  // Handlers
  const handleStart = async () => {
    await trackStep(0, "quiz_started")
    setStep(1)
  }

  const handleAnswer = async (questionId, value) => {
    await trackStep(questionId, "question_answered")

    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }))

    setStep(step + 1)
  }

  const handleFinish = async () => {
    const lastQuestionId = quizContent.questions[totalQuestions - 1].id
    await trackStep(lastQuestionId, "quiz_completed")
    setStep(totalQuestions + 1)
  }

  const handleCTA = async () => {
    await trackStep("cta", "cta_clicked")
    console.log("Respuestas del usuario:", answers)
    alert("Redirecionar para oferta")
  }

  // Render
  return (
    <QuizLayout logo={quizContent.intro.logo} progress={progress}>
      {/* Intro */}
      {step === 0 && <IntroScreenWrapper onStart={handleStart} />}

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

      {/* Resultado final */}
      {step === totalQuestions + 1 && (
        <ResultScreenWrapper answers={answers} onCTA={handleCTA} />
      )}
    </QuizLayout>
  )
}
