"use client"

import { useState, useEffect } from "react"
import { v4 as uuid } from "uuid" // 👈 para generar ID único
import { QuizLayout } from "@/components/quiz/QuizLayout"
import { IntroScreenWrapper } from "@/components/screens/IntroScreenWrapper"
import { QuestionScreenWrapper } from "@/components/screens/QuestionScreenWrapper"
import { ResultScreenWrapper } from "@/components/screens/ResultScreenWrapper"
import { quizContent } from "@/data/quizContent"
import posthog from "@/lib/posthog"

export default function QuizPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({}) // 👈 guardar todas las respuestas

  const totalQuestions = quizContent.questions.length

  // 👇 progreso dinámico
  const progress =
    step === 0
      ? 0
      : step <= totalQuestions
      ? (step / totalQuestions) * 100
      : 100

  // 👇 Identificar usuario apenas entra al quiz
  useEffect(() => {
    const existingId = localStorage.getItem("quiz_user_id")
    const userId = existingId || uuid()
    if (!existingId) {
      localStorage.setItem("quiz_user_id", userId)
    }

    posthog.identify(userId, {
      quizId: quizContent.quizId || "default_quiz", // 👈 cada quiz con su id
    })
  }, [])

  // 👇 Evento genérico dinámico
  const trackStep = (currentStep, extraProps = {}) => {
    posthog.capture("step_reached", {
      quizId: quizContent.quizId || "default_quiz",
      step: currentStep,
      totalSteps: totalQuestions,
      ...extraProps,
    })
  }

  const handleStart = () => {
    trackStep(0, { action: "quiz_started" })
    setStep(1)
  }

  const handleAnswer = (questionId, value) => {
    trackStep(step, {
      action: "question_answered",
      questionId,
      optionId: value,
    })

    // 👇 Guardar todas las respuestas en memoria
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }))

    setStep(step + 1)
  }

  const handleFinish = () => {
    trackStep(totalQuestions, { action: "quiz_completed" })
    setStep(totalQuestions + 1)
  }

  const handleCTA = () => {
    trackStep(totalQuestions + 1, {
      action: "cta_clicked",
      cta: "checkout",
    })

    // Aquí puedes usar las respuestas finales
    console.log("Respuestas del usuario:", answers)

    alert("Redirecionar para oferta")
  }

  return (
    <QuizLayout logo={quizContent.intro.logo} progress={progress}>
      {/* Intro */}
      {step === 0 && <IntroScreenWrapper onStart={handleStart} />}

      {/* Preguntas dinámicas */}
      {step > 0 && step <= totalQuestions && (
        <QuestionScreenWrapper
          step={step - 1}
          answers={answers} // 👈 pasamos respuestas acumuladas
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
