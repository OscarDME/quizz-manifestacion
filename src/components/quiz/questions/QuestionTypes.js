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
import { QuestionPredictionCarousel } from "./QuestionPredictionCarousel";
import { ResultVSL } from "./ResultVSL";

export function renderQuestion(question, onSelect, answers) {
  // Helpers para evaluar campos que pueden ser función
  const evalMaybeFn = (val) =>
    typeof val === "function" ? val(answers || {}) : val;

  // Evalúa question/subtitle si son funciones
  const qText = evalMaybeFn(question.question);
  const sText = evalMaybeFn(question.subtitle);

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
    // AHORA toma el nombre de la Q22
    const n = answers?.[22];
    if (!n || typeof n !== "string") return "Tú";
    return n.charAt(0).toUpperCase() + n.slice(1);
  };

  switch (question.type) {
    case "buttons":
      return (
        <QuestionButtons
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "images":
      return (
        <QuestionImages
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "slider":
      return (
        <QuestionSlider
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          value={selected ?? question.defaultValue}
        />
      );

    case "input":
      return (
        <QuestionInput
          key={`q-${question.id}`} // ← fuerza un remount al cambiar de pregunta
          {...question}
          question={qText}
          placeholder={question.placeholder}
          helperText={question.helperText}
          onSelect={onSelect}
          value={selected ?? ""} // seguirá vacío si no hay respuesta guardada
        />
      );

    case "icons":
      return (
        <QuestionIcons
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "checkboxes":
      return (
        <QuestionCheckboxes
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          selected={Array.isArray(selected) ? selected : []}
        />
      );

    case "info":
      // Este tipo no necesita value; solo avanza
      return <QuestionInfo {...question} onSelect={() => onSelect()} />;

    case "weight":
      return (
        <QuestionWeight
          {...question}
          question={qText}
          subtitle={sText}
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
          subtitle={sText}
          onSelect={onSelect}
          selected={selected}
        />
      );

    case "info-testimonials":
      return (
        <QuestionInfoTestimonials
          {...question}
          // si tu componente usa question/subtitle, también los recibe evaluados
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
        />
      );

    case "height":
      return (
        <QuestionHeight
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          value={selected ?? question.defaultValue}
        />
      );

    case "loading":
      return <QuestionLoading {...question} onFinish={onSelect} />;

    case "imc":
      return (
        <QuestionIMC
          {...question}
          question={qText}
          subtitle={sText}
          answers={answers}
          onSelect={onSelect}
        />
      );

    case "analyzing": {
      const computedHeadline =
        typeof question.headline === "function"
          ? question.headline(answers || {})
          : question.headline;

      const computedSubheadline =
        typeof question.subheadline === "function"
          ? question.subheadline(answers || {})
          : question.subheadline;

      return (
        <QuestionAnalyzing
          {...question}
          headline={computedHeadline}
          subheadline={computedSubheadline}
          testimonials={question.testimonials}
          durationMs={question.durationMs}
          onFinish={onSelect}
        />
      );
    }

    case "goal-graph":
      return (
        <QuestionGoalGraph
          {...question}
          question={qText}
          subtitle={sText}
          targetKg={getTargetKg()}
          onSelect={onSelect}
        />
      );

    case "plan-ready":
      return (
        <QuestionPlanReady
          {...question}
          name={getName()}
          age={answers?.[23]} // ← pasamos la edad
          onSelect={onSelect}
        />
      );

    case "prediction-carousel":
      return (
        <QuestionPredictionCarousel
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
        />
      );

    case "analyzing-alt":
      // Si en el futuro usas headline/subheadline como funciones aquí, ya sabes:
      // const headline = evalMaybeFn(question.headline)
      // const subheadline = evalMaybeFn(question.subheadline)
      return <QuestionAnalyzingAlt {...question} onSelect={onSelect} />;

    case "vsl":
      return <ResultVSL {...question} onCTA={onSelect} />;

    default:
      return <p>Tipo de pregunta no soportado</p>;
  }
}
