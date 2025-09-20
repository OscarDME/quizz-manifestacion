import { quizContent } from "@/data/quizContent"
import { renderQuestion } from "@/components/quiz/questions/QuestionTypes"

export function QuestionScreenWrapper({ step, onSelect }) {
  const question = quizContent.questions[step]
  return renderQuestion(question, onSelect)
}
