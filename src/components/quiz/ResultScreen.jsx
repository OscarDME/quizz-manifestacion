export function ResultScreen({ title, description, ctaLabel, onCTA }) {
  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <p className="text-gray-600 mb-6">{description}</p>
      <button
        onClick={onCTA}
        className="bg-primary text-white px-6 py-3 rounded-full font-bold"
      >
        {ctaLabel}
      </button>
    </div>
  )
}
