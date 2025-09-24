export function QuestionInfoTestimonials({ headline, testimonials, onSelect, ctaLabel }) {
  return (
    <div className="text-center">
      {headline && (
        <h2 className="text-xl font-bold mb-0 text-red-500">{headline}</h2>
      )}

      <div className="flex flex-col gap-6 mb-6">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-2xl p-4 text-left"
          >
            {/* Imagen comparativa (antes/después) */}
            {t.image && (
              <img
                src={t.image}
                alt={`Testimonio de ${t.name}`}
                className="w-full rounded-xl mb-3"
              />
            )}

            {/* Nombre y ubicación */}
            <div className="flex items-center gap-3 mb-2">
              {t.avatar && (
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-gray-500">{t.location}</p>
              </div>
            </div>

            {/* Texto del testimonio */}
            <p className="text-gray-700 text-sm">{t.text}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onSelect}
        className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover,#16a34a)] text-white w-full py-3 rounded-full font-semibold text-lg shadow-md hover:shadow-lg transition-all"
      >
        {ctaLabel || "Continuar"}
      </button>
    </div>
  )
}
