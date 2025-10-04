export function QuestionImages({ question, subtitle, options, onSelect, selected }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      {/* 2x2, estilo card grande */}
      <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
        {options.map((opt) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`
                group relative overflow-hidden rounded-2xl
                bg-white border transition-all duration-200
                text-left focus:outline-none
                hover:shadow-md hover:scale-[1.02]
                ${isSel ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]" : "border-gray-200"}
              `}
            >
              {/* Imagen alta */}
              <img
                src={opt.image}
                alt={opt.label}
                className="w-full aspect-[3/4] object-cover"
              />

              {/* Footer con etiqueta + radio */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50">
                <span
                  className={`
                    inline-flex items-center justify-center
                    w-5 h-5 rounded-full border
                    ${isSel ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-gray-400 bg-white"}
                  `}
                >
                  {isSel ? "●" : ""}
                </span>
                <span className="text-sm font-medium text-gray-800">
                  {opt.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
