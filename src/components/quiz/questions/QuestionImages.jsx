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
              aria-pressed={isSel}
              className={`
                group relative overflow-hidden rounded-2xl
                bg-white border transition-all duration-200 text-left focus:outline-none
                hover:shadow-md hover:scale-[1.02]
                ${isSel
                  ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]"
                  : "border-gray-200"}
              `}
            >
              {/* Imagen alta (si trae PNG con transparencia, fondo suave) */}
              <div className="w-full aspect-[3/4] bg-slate-100">
                <img
                  src={opt.image}
                  alt={opt.label}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Footer rosa con etiqueta + “radio” */}
              <div
                className={`
                  flex items-center gap-2 px-4 py-3
                  bg-[var(--color-primary)] text-white
                `}
              >
                <span
                  className={`
                    inline-flex items-center justify-center
                    w-5 h-5 rounded-full border
                    ${isSel
                      ? "border-white bg-white text-[var(--color-primary)]"
                      : "border-white/80 bg-transparent"}
                  `}
                >
                  {/* punto solo si está seleccionado */}
                  <span className={`${isSel ? "block" : "hidden"} leading-none text-[12px]`}>●</span>
                </span>

                <span className="text-sm font-semibold">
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
