// components/quiz/questions/QuestionButtons.jsx
export function QuestionButtons({ question, subtitle, options, onSelect, selected }) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      <div className="flex flex-col gap-4">
        {options.map((opt) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`relative flex items-center justify-between w-full px-6 py-4 rounded-2xl text-left
                transition-all duration-200 shadow-sm active:scale-[0.98]
                ${
                  isSel
                    ? // ▶️ seleccionado: sólido, texto blanco, glow morado
                      "text-white border-transparent shadow-lg hover:shadow-xl " +
                      "bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95 " +
                      "ring-2 ring-[var(--color-primary)]/40"
                    : // ▶️ normal
                      "bg-gray-100 text-gray-900 hover:bg-[var(--color-secondary)]/30 hover:text-gray-900 " +
                      "border border-transparent hover:shadow-md"
                }`}
            >
              <span className="font-medium">{opt.label}</span>

              {/* chevron en pill */}
              <span
                className={`grid place-items-center w-8 h-8 rounded-full transition-colors duration-200
                  ${
                    isSel
                      ? "bg-white/15 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
              >
                ›
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
