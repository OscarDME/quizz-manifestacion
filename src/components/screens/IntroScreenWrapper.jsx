import { IntroScreen } from "@/components/quiz/IntroScreen"
import { quizContent } from "@/data/quizContent"

export function IntroScreenWrapper({ onStart }) {
  return <IntroScreen {...quizContent.intro} onStart={onStart} />
}
