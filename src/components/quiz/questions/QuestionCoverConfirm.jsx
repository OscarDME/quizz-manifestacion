// QuestionCoverConfirm.jsx
import { CoverSVG } from "./QuestionCoverPersonalizer"; // o desde donde exportes CoverSVG

export function QuestionCoverConfirm({
  question = "¿Te gusta esta portada?",
  subtitle = "Si quieres, aún puedes cambiar el color o la ilustración.",
  name = "Tú",
  paletteId = "baby",
  motifId = "butterfly",
  loveLabel = "¡Me encanta!",
  changeLabel = "Cambiarla",
  onSelect,
}) {
  const handleLove = () => onSelect?.({ confirm: true });      // continuar normal
  const handleChange = () => onSelect?.({ goto: 34 });          // ← saltar a la Q34

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">{question}</h2>
      {subtitle && <p className="text-gray-600 mb-4">{subtitle}</p>}

      <div className="w-full flex justify-center mb-6">
        <div className="max-w-md w-[min(92vw,460px)]">
          <CoverSVG paletteId={paletteId} name={name} motif={motifId} />
        </div>
      </div>

      <div className="max-w-md mx-auto grid gap-3">
        <button
          type="button"
          onClick={handleLove}
          className="w-full py-3 rounded-full font-semibold text-white
                     bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95
                     ring-2 ring-[var(--color-primary)]/40 shadow-md transition"
        >
          {loveLabel}
        </button>

        <button
          type="button"
          onClick={handleChange}
          className="w-full py-3 rounded-full font-semibold
                     border border-gray-300 bg-white hover:bg-gray-50
                     text-[var(--color-primary)]"
        >
          {changeLabel}
        </button>
      </div>
    </div>
  );
}
