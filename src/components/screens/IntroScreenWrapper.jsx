import { IntroScreen } from "@/components/quiz/IntroScreen";
import { quizContent } from "@/data/quizContent";

export function IntroScreenWrapper({ onStart, selected }) {
  return <IntroScreen {...quizContent.intro} onStart={onStart} selected={selected} />;
}
