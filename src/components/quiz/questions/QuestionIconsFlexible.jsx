export function QuestionIconsFlexible({ question, subtitle, options, onSelect }) {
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
            {/* Ícono o emoji con tamaño dinámico */}
            {opt.icon && (
              <span
                className={`flex-shrink-0 ${
                  opt.size === "lg"
                    ? "text-4xl"
                    : opt.size === "sm"
                    ? "text-xl"
                    : "text-2xl"
                }`}
              >
                {opt.icon}
              </span>
            )}

            {/* Imagen con tamaño dinámico */}
            {opt.image && (
              <img
                src={opt.image}
                alt={opt.label}
                className={`
                  object-cover flex-shrink-0 rounded-md
                  ${opt.size === "lg" ? "h-12 w-12" : "h-8 w-8"}
                `}
              />
            )}

            {/* Texto principal + subtítulo */}
            <div className="flex flex-col">
              <span>{opt.label}</span>
              {opt.subtitle && (
                <span className="text-sm text-gray-500">{opt.subtitle}</span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
