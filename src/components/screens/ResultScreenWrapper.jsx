import { ResultScreen } from "@/components/quiz/ResultScreen"
import { quizContent } from "@/data/quizContent"

export function ResultScreenWrapper({ onCTA }) {
  return <ResultScreen {...quizContent.result} onCTA={onCTA} />
}
