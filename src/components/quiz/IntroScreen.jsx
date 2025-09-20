// components/quiz/IntroScreen.jsx
export function IntroScreen({ headline, subheadline, image, disclaimer, ctaLabel, onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6 py-12 bg-white">
      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug mb-4 max-w-2xl">
        {headline}
      </h1>

      {subheadline && (
        <p className="text-lg text-gray-600 mb-6 max-w-xl">{subheadline}</p>
      )}

      {image && (
        <img
          src={image}
          alt="Intro"
          className="max-w-sm mx-auto mb-8 rounded-2xl shadow-md"
        />
      )}

      {disclaimer && (
        <p className="text-sm text-red-500 italic mb-6 max-w-md">{disclaimer}</p>
      )}

      {ctaLabel && (
        <button
          onClick={onStart}
          className="
            bg-[var(--color-primary)]
            hover:bg-[var(--color-primary-hover,#16a34a)]
            text-white
            px-8
            py-4
            rounded-full
            font-semibold
            text-lg
            shadow-md
            hover:shadow-lg
            transform
            hover:scale-[1.03]
            active:scale-[0.97]
            transition-all
            duration-200
          "
        >
          {ctaLabel}
        </button>
      )}
    </div>
  )
}
