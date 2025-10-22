export function QuestionInfo({
  headline,
  // subheadline ya no se muestra en esta variante
  body,           // párrafo principal con <strong> donde quieras
  bullets = [],   // ← nuevo: lista de beneficios
  onSelect,
  ctaLabel,
}) {
  return (
    <div className="max-w-md mx-auto px-4 text-left">
      {/* Título centrado */}
      {headline && (
        <h2
          className="text-[22px] md:text-2xl font-extrabold mb-3 text-center leading-snug"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {/* Párrafo descriptivo (con <strong>) */}
      {body && (
        <p
          className="text-sm md:text-[15px] text-gray-800 leading-relaxed mb-5 text-center"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      )}

      {/* Bullets con check rosa */}
      {bullets?.length > 0 && (
        <ul className="space-y-3 mb-6">
          {bullets.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="mt-1 inline-flex w-4 h-4 rounded-full bg-[var(--color-primary)] text-white text-[11px] items-center justify-center">
                ✓
              </span>
              <span className="text-[15px] text-gray-800">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Botón */}
      <button
        onClick={onSelect}
        className="w-full py-4 rounded-2xl font-semibold tracking-wide text-white
                   bg-[var(--color-primary)] shadow-lg hover:shadow-xl
                   transition-all active:scale-[0.98]"
      >
        {ctaLabel || "CONTINUAR"}
      </button>
    </div>
  );
}
