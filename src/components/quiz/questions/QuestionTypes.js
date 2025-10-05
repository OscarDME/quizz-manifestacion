import { QuestionButtons } from "./QuestionButtons";
import { QuestionImages } from "./QuestionImages";
import { QuestionSlider } from "./QuestionSlider";
import { QuestionInput } from "./QuestionInput";
import { QuestionIcons } from "./QuestionIcons";
import { QuestionCheckboxes } from "./QuestionCheckboxes";
import { QuestionInfo } from "./QuestionInfo";
import { QuestionWeight } from "./QuestionWeight";
import { QuestionIconsFlexible } from "./QuestionIconsFlexible";
import { QuestionInfoTestimonials } from "./QuestionInfoTestimonials";
import { QuestionHeight } from "./QuestionHeight";
import { QuestionLoading } from "./QuestionLoading";
import { QuestionIMC } from "./QuestionIMC";
import { QuestionAnalyzing } from "./QuestionAnalyzing";
import { QuestionGoalGraph } from "./QuestionGoalGraph";
import { QuestionAnalyzingAlt } from "./QuestionAnalyzingAlt";
import { QuestionPlanReady } from "./QuestionPlanReady";
import { ResultVSL } from "./ResultVSL";
import { FinalVSL } from "./FinalVSL";

export function renderQuestion(question, onSelect, answers) {
  // Si "question" es función, evalúala con answers
  const qText =
    typeof question.question === "function"
      ? question.question(answers || {})
      : question.question;

  // Valor previamente respondido para esta pregunta
  const selected = answers ? answers[question.id] : undefined;

  const getTargetKg = () => {
    const a14 = answers?.[14];
    if (!a14) return question.fallbackKg || 70;
    if (typeof a14 === "number") return a14;
    if (typeof a14 === "object") {
      // nuestra weight guarda { value, unit, valueInKg }
      return (a14.valueInKg ?? a14.value ?? question.fallbackKg) || 70;
    }
    return question.fallbackKg || 70;
  };

  const getName = () => {
    const n = answers?.[21];
    if (!n || typeof n !== "string") return "Tu";
    // capitaliza 1ª letra
    return n.charAt(0).toUpperCase() + n.slice(1);
  };

  switch (question.type) {
    case "buttons":
      return (
        <QuestionButtons
          {...question}
          question={qText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "images":
      return (
        <QuestionImages
          {...question}
          question={qText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "slider":
      return (
        <QuestionSlider
          {...question}
          question={qText}
          onSelect={onSelect}
          value={selected ?? question.defaultValue}
        />
      );

    case "input":
      return (
        <QuestionInput
          {...question}
          question={qText}
          onSelect={onSelect}
          value={selected ?? ""}
        />
      );

    case "icons":
      return (
        <QuestionIcons
          {...question}
          question={qText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "checkboxes":
      return (
        <QuestionCheckboxes
          {...question}
          question={qText}
          onSelect={onSelect}
          selected={Array.isArray(selected) ? selected : []}
        />
      );

    case "info":
      return <QuestionInfo {...question} onSelect={() => onSelect()} />;
    case "weight":
      return (
        <QuestionWeight
          {...question}
          question={qText}
          // mapeo -> nombres que espera el componente
          minKg={question.min}
          maxKg={question.max}
          stepKg={question.step}
          defaultValueKg={question.defaultValue}
          // 👉 valor previamente guardado (objeto o número)
          value={selected}
          onSelect={onSelect}
        />
      );

    case "icons-flexible":
      return (
        <QuestionIconsFlexible
          {...question}
          question={qText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "info-testimonials":
      return <QuestionInfoTestimonials {...question} onSelect={onSelect} />;

    case "height":
      return (
        <QuestionHeight
          {...question}
          question={qText}
          onSelect={onSelect}
          value={selected ?? question.defaultValue}
        />
      );

    case "loading":
      return <QuestionLoading {...question} onFinish={onSelect} />;

    case "imc":
      return (
        <QuestionIMC {...question} answers={answers} onSelect={onSelect} />
      );
    case "analyzing":
      return (
        <QuestionAnalyzing
          {...question}
          headline={question.headline}
          subheadline={question.subheadline}
          testimonials={question.testimonials}
          durationMs={question.durationMs}
          onFinish={onSelect} // avanza automáticamente al terminar
        />
      );

    case "goal-graph":
      return (
        <QuestionGoalGraph
          {...question}
          targetKg={getTargetKg()}
          onSelect={onSelect}
        />
      );

    case "plan-ready":
      return (
        <QuestionPlanReady {...question} name={getName()} onSelect={onSelect} />
      );

    case "analyzing-alt":
      return <QuestionAnalyzingAlt {...question} onSelect={onSelect} />;

    case "vsl":
      return <ResultVSL {...question} onCTA={onSelect} />;
    case "finalVSL":
      return <FinalVSL {...question} onCTA={onSelect} />;

    default:
      return <p>Tipo de pregunta no soportado</p>;
  }
}
