import { QuestionButtons } from "./QuestionButtons"
import { QuestionImages } from "./QuestionImages"
import { QuestionSlider } from "./QuestionSlider"
import { QuestionInput } from "./QuestionInput"
import { QuestionIcons } from "./QuestionIcons"
import { QuestionCheckboxes } from "./QuestionCheckboxes"
import { QuestionInfo } from "./QuestionInfo"
import { QuestionWeight } from "./QuestionWeight"
import { QuestionIconsFlexible } from "./QuestionIconsFlexible"
import { QuestionInfoTestimonials } from "./QuestionInfoTestimonials"
import { QuestionHeight } from "./QuestionHeight"
import { QuestionLoading } from "./QuestionLoading"
import { QuestionIMC } from "./QuestionIMC"
import { ResultVSL } from "./ResultVSL"

export function renderQuestion(question, onSelect, answers) {
  // 👇 Si el campo `question` es función, ejecútala con `answers`
  const qText =
    typeof question.question === "function"
      ? question.question(answers)
      : question.question

  switch (question.type) {
    case "buttons":
      return <QuestionButtons {...question} question={qText} onSelect={onSelect} />
    case "images":
      return <QuestionImages {...question} question={qText} onSelect={onSelect} />
    case "slider":
      return <QuestionSlider {...question} question={qText} onSelect={onSelect} />
    case "input":
      return <QuestionInput {...question} question={qText} onSelect={onSelect} />
    case "icons":
      return <QuestionIcons {...question} question={qText} onSelect={onSelect} />
    case "checkboxes":
      return <QuestionCheckboxes {...question} question={qText} onSelect={onSelect} />
    case "info":
      return <QuestionInfo {...question} onSelect={onSelect} />
    case "weight":
      return <QuestionWeight {...question} question={qText} onSelect={onSelect} />
    case "icons-flexible":
      return <QuestionIconsFlexible {...question} question={qText} onSelect={onSelect} />
    case "info-testimonials":
      return <QuestionInfoTestimonials {...question} onSelect={onSelect} />
    case "height":
      return <QuestionHeight {...question} question={qText} onSelect={onSelect} />
    case "loading":
      return <QuestionLoading {...question} onFinish={onSelect} />
    case "imc":
      return <QuestionIMC {...question} answers={answers} onSelect={onSelect} />
    case "vsl":
      return <ResultVSL {...question} onCTA={onSelect} />
    default:
      return <p>Tipo de pregunta no soportado</p>
  }
}
