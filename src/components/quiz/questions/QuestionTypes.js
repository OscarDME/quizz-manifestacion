import { QuestionButtons } from "./QuestionButtons"
import { QuestionImages } from "./QuestionImages"
import { QuestionSlider } from "./QuestionSlider"
import { QuestionInput } from "./QuestionInput"
import { QuestionIcons } from "./QuestionIcons"
import { QuestionCheckboxes } from "./QuestionCheckboxes"
import { QuestionInfo } from "./QuestionInfo"
import { QuestionWeight } from "./QuestionWeight"

export function renderQuestion(question, onSelect) {
  switch (question.type) {
    case "buttons":
      return <QuestionButtons {...question} onSelect={onSelect} />
    case "images":
      return <QuestionImages {...question} onSelect={onSelect} />
    case "slider":
      return <QuestionSlider {...question} onSelect={onSelect} />
    case "input":
      return <QuestionInput {...question} onSelect={onSelect} />
    case "icons":
      return <QuestionIcons {...question} onSelect={onSelect} />
    case "checkboxes":
      return <QuestionCheckboxes {...question} onSelect={onSelect} />
    case "info":
      return <QuestionInfo {...question} onSelect={onSelect} />
    case "weight":
      return <QuestionWeight {...question} onSelect={onSelect} />
    default:
      return <p>Tipo de questão não suportado</p>
  }
}
