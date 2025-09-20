export function QuestionInfo({ headline, subheadline, image, body, onSelect, ctaLabel }) {
  return (
    <div className="text-center">
      {headline && (
        <h2 className="text-2xl font-bold mb-4 leading-snug">{headline}</h2>
      )}

      {subheadline && (
        <p className="text-lg text-gray-700 mb-4">{subheadline}</p>
      )}

      {image && (
        <img
          src={image}
          alt="Info"
          className="max-w-sm mx-auto mb-6 rounded-lg shadow"
        />
      )}

      {body && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{body}</p>
      )}

      <button
        onClick={onSelect}
        className="
          bg-[var(--color-primary)]
          hover:bg-[var(--color-primary-hover,#16a34a)]
          text-white
          px-8
          py-3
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
