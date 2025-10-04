export function QuestionIcons({ question, subtitle, options, onSelect, selected }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">{question}</h2>
      {subtitle && <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>}

      <div className="flex flex-col gap-3">
        {options.map((opt) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`
                w-full flex items-center justify-between rounded-2xl px-4 py-4 text-left
                transition-all duration-200
                ${isSel
                  ? "bg-[var(--color-primary)] text-white border-transparent ring-2 ring-[var(--color-primary)]/40 shadow-lg hover:shadow-xl"
                  : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 hover:shadow-md"}
              `}
            >
              {/* Izquierda: icono/emoji o círculo degradé + label */}
              <span className="flex items-center gap-3">
                {opt.icon ? (
                  <span className="text-2xl leading-none">{opt.icon}</span>
                ) : (
                  <span
                    className="inline-block w-6 h-6 rounded-full"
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
                className={`shrink-0 w-7 h-7 grid place-items-center rounded-full
                  ${isSel ? "bg-white/15 text-white" : "bg-gray-100 text-gray-500"}`}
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
