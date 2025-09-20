export function QuestionIcons({ question, subtitle, options, onSelect }) {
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
              flex items-center gap-3
              w-full
              bg-gray-50
              hover:bg-[var(--color-primary)]
              hover:text-white
              text-gray-900
              font-medium
              rounded-2xl
              px-5
              py-4
              shadow-sm
              hover:shadow-md
              transition-all
              duration-200
              text-left
            "
          >
            {/* Ícono o emoji */}
            {opt.icon && (
              <span className="text-2xl flex-shrink-0">{opt.icon}</span>
            )}
            {opt.image && (
              <img
                src={opt.image}
                alt={opt.label}
                className="h-8 w-8 rounded-md object-cover flex-shrink-0"
              />
            )}
            {/* Texto */}
            <span>{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
