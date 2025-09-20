export function QuestionInfo({
  headline,
  subheadline,
  image,
  body,
  onSelect,
  ctaLabel,
}) {
  return (
    <div className="text-center max-w-2xl mx-auto px-4">
      {/* Headline con colores personalizados */}
      {headline && (
        <h2
          className="text-2xl font-extrabold mb-4 leading-snug"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {subheadline && (
        <p
          className="text-lg text-gray-700 mb-6"
          dangerouslySetInnerHTML={{ __html: subheadline }}
        />
      )}

      {image && (
        <img
          src={image}
          alt="Info"
          className="w-full max-w-md mx-auto mb-6 rounded-lg shadow-md"
        />
      )}

      {body && (
        <p
          className="text-gray-600 mb-6 max-w-xl mx-auto"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      )}

      <button
        onClick={onSelect}
        className="
          bg-[var(--color-primary)]
          hover:bg-[var(--color-primary-hover,#16a34a)]
          text-white
          px-10
          py-4
          rounded-full
          font-semibold
          text-lg
          shadow-md
          hover:shadow-lg
          transition-all
        "
      >
        {ctaLabel || "Continuar"}
      </button>
    </div>
  )
}
