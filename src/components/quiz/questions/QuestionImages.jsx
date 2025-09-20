export function QuestionImages({ question, subtitle, options, onSelect }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onSelect(opt.id)}
            className="
              flex flex-col items-center justify-center
              bg-white
              rounded-2xl
              shadow-md
              p-4
              hover:shadow-xl
              transform
              hover:scale-[1.03]
              active:scale-[0.97]
              transition-all
              duration-200
              border border-gray-200
            "
          >
            <img
              src={opt.image}
              alt={opt.label}
              className="
                h-28 w-28 object-cover
                rounded-xl
                mb-3
                shadow-sm
                transition-transform
                duration-200
              "
            />
            <span className="text-gray-800 font-medium">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
