import { useState } from "react"

export function QuestionCheckboxes({ question, subtitle, options, onSelect }) {
  const [selected, setSelected] = useState([])

  const toggleOption = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((opt) => opt !== id))
    } else {
      setSelected([...selected, id])
    }
  }

  const handleContinue = () => {
    if (selected.length === 0) return
    onSelect(selected)
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      <div className="flex flex-col gap-4">
        {options.map((opt) => {
          const isSelected = selected.includes(opt.id)
          return (
            <button
              key={opt.id}
              onClick={() => toggleOption(opt.id)}
              className={`
                flex justify-between items-center w-full
                px-5 py-4 rounded-2xl border shadow-sm text-left
                transition-all duration-200
                ${
                  isSelected
                    ? "bg-green-50 border-green-500 text-green-700"
                    : "bg-white border-gray-200 hover:bg-gray-50"
                }
              `}
            >
              <span className="flex items-center gap-2">
                {opt.icon && <span className="text-xl">{opt.icon}</span>}
                {opt.label}
              </span>
              <span
                className={`
                  h-5 w-5 rounded-md border flex items-center justify-center
                  ${
                    isSelected
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-gray-300"
                  }
                `}
              >
                {isSelected && "✓"}
              </span>
            </button>
          )
        })}
      </div>

      <button
        onClick={handleContinue}
        disabled={selected.length === 0}
        className={`
          w-full mt-6 py-3 rounded-full font-semibold text-lg shadow-md
          transition-all duration-200
          ${
            selected.length === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover,#16a34a)] text-white"
          }
        `}
      >
        Continuar
      </button>
    </div>
  )
}
