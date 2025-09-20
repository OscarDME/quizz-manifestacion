export function QuestionButtons({ question, subtitle, options, onSelect }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      <div className="flex flex-col gap-4">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className="
              bg-gray-100
              hover:bg-[var(--color-primary)]
              text-gray-900
              font-medium
              rounded-2xl
              px-6
              py-4
              text-left
              flex
              justify-between
              items-center
              shadow-sm
              hover:shadow-md
              transform
              hover:scale-[1.02]
              active:scale-[0.98]
              transition-all
              duration-200
            "
          >
            {opt.label}
            <span className="text-gray-500 font-bold">›</span>
          </button>
        ))}
      </div>
    </div>
  )
}
