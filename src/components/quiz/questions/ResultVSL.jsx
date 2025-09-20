export function ResultVSL({ title, subtitle, videoUrl, ctaLabel, onCTA }) {
  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">{subtitle}</p>

      {/* VSL embebido */}
      <div className="w-full max-w-2xl aspect-video mb-6">
        <iframe
          src={videoUrl}
          className="w-full h-full rounded-lg shadow-md"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>

      {/* Botón visible siempre */}
      <button
        onClick={onCTA}
        className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-full font-semibold text-lg shadow-md hover:bg-[var(--color-primary-hover,#16a34a)] transition-all"
      >
        {ctaLabel}
      </button>
    </div>
  )
}
