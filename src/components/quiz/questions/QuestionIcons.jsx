export function QuestionIcons({ question, subtitle, options, onSelect, selected }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-6">{question}</h2>
      {/* {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )} */}

      <div className="flex flex-col gap-3">
        {options.map((opt) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`
                w-full flex items-center justify-between rounded-2xl px-5 py-5 text-left
                transition-all duration-200 border
                ${isSel
                  ? "bg-[var(--color-primary)] text-white border-transparent ring-2 ring-[var(--color-primary)]/40 shadow-lg hover:shadow-xl"
                  : "bg-gray-100 text-gray-900 border-gray-200 hover:bg-gray-200 hover:shadow-md"}
              `}
            >
              {/* Izquierda: icono/emoji grande + label */}
              <span className="flex items-center gap-4">
                {opt.icon ? (
                  <span className="text-3xl md:text-4xl leading-none">{opt.icon}</span>
                ) : (
                  <span
                    className="inline-block w-8 h-8 md:w-10 md:h-10 rounded-full"
                    style={{
                      background: `radial-gradient(70% 70% at 30% 30%, ${
                        opt.colorTo || "#8b5cf6"
                      } 0%, ${opt.colorFrom || "#22c55e"} 100%)`,
                    }}
                  />
                )}
                <span className={`font-medium ${isSel ? "text-white" : "text-gray-800"}`}>
                  {opt.label}
                </span>
              </span>

              {/* Derecha: chevron en pill */}
              <span
                className={`shrink-0 w-8 h-8 grid place-items-center rounded-full
                  ${isSel ? "bg-white/15 text-white" : "bg-gray-200 text-gray-600"}`}
              >
                ▸
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
