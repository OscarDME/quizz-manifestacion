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
import { QuestionIntroCarousel } from "./QuestionIntroCarousel";
import { QuestionInfoBullets } from "./QuestionInfoBullets";
import { QuestionGenerating } from "./QuestionGenerating";
import { QuestionInfoBenefits } from "./QuestionInfoBenefits";
import { QuestionCoverPersonalizer } from "./QuestionCoverPersonalizer";
import { QuestionCoverConfirm } from "./QuestionCoverConfirm";
import { QuestionCongrats } from "./QuestionCongrats";
import { QuestionSummary } from "./QuestionSummary";
import { QuestionAttractor } from "./QuestionAttractor";
import { QuestionBookInside } from "./QuestionBookInside";
import { CoverSVG } from "./QuestionCoverPersonalizer"; // ya estaba, se usa dentro del comp
import { ResultVSL } from "./ResultVSL";

export function renderQuestion(question, onSelect, answers) {
  // Helpers para evaluar campos que pueden ser función
  const evalMaybeFn = (val) =>
    typeof val === "function" ? val(answers || {}) : val;

  // Evalúa question/subtitle si son funciones
  const qText = evalMaybeFn(question.question);
  const sText = evalMaybeFn(question.subtitle);
  const optList = evalMaybeFn(question.options); // ← NUEVO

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
    case "intro-carousel":
      return (
        <QuestionIntroCarousel
          {...question}
          question={qText}
          subtitle={sText}
          images={question.images || []}
          onSelect={onSelect}
          selected={selected}
        />
      );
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

    case "info-bullets":
      return (
        <QuestionInfoBullets
          {...question}
          headline={qText}
          body={
            sText /* si prefieres usar subtitle como body, puedes pasar body: question.body */
          }
          onSelect={onSelect}
        />
      );

    case "cover": {
      const nameFromQ33 = (answers?.[33] || "Tu nombre").toString();
      return (
        <QuestionCoverPersonalizer
          question={qText}
          subtitle={sText}
          name={nameFromQ33}
          value={selected} // { paletteId, illustrationId } si ya eligió antes
          onSelect={onSelect}
        />
      );
    }

    case "info-benefits":
      return (
        <QuestionInfoBenefits
          {...question}
          headline={qText}
          bullets={question.bullets || []}
          onSelect={onSelect}
        />
      );

    case "congrats": {
      // agarramos el nombre de la respuesta 33 (pregunta del nombre)
      const userName = evalMaybeFn(question.name);

      return (
        <QuestionCongrats
          name={userName}
          headline={evalMaybeFn(question.headline)}
          ctaLabel={question.ctaLabel}
          onSelect={onSelect}
        />
      );
    }

    case "book-inside": {
      // usa respuestas para pintar la misma portada elegida
      const theName = (answers?.[33] || "Tú").toString();
      const paletteId = answers?.[34]?.paletteId || "baby";
      const motifId = answers?.[34]?.motifId || "butterfly";

      return (
        <QuestionBookInside
          {...question}
          headline={evalMaybeFn(question.question)}
          subtitle={evalMaybeFn(question.subtitle)}
          name={theName}
          paletteId={paletteId}
          motifId={motifId}
          onSelect={onSelect}
        />
      );
    }

    case "summary":
      return <QuestionSummary answers={answers} onSelect={onSelect} />;

    case "images":
      return (
        <QuestionImages
          key={`q-${question.id}`} // ⬅️ fuerza remount al volver
          {...question}
          question={qText}
          subtitle={sText}
          onSelect={onSelect}
          selected={selected} // ← asegúrate que sea un array para este tipo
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

    case "cover-confirm":
      return (
        <QuestionCoverConfirm
          {...question}
          question={qText}
          subtitle={sText}
          // si name/paletteId/motifId son funciones en el schema, ya vienen evaluadas
          name={evalMaybeFn(question.name)}
          paletteId={evalMaybeFn(question.paletteId)}
          motifId={evalMaybeFn(question.motifId)}
          loveLabel={question.loveLabel}
          changeLabel={question.changeLabel}
          onSelect={onSelect}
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

    case "attractor":
      return <QuestionAttractor {...question} onSelect={onSelect} />;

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

    case "generating":
      return (
        <QuestionGenerating
          {...question}
          onFinish={onSelect} // avanza cuando llegue a 100
        />
      );

    case "checkboxes":
      return (
        <QuestionCheckboxes
          {...question}
          question={qText}
          subtitle={sText}
          options={optList} // ← usa la lista ya evaluada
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
