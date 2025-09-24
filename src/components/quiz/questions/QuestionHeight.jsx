import { useState } from "react"

export function QuestionHeight({
  question,
  subtitle,
  min = 140,
  max = 210,
  step = 1,
  defaultValue = 170,
  onSelect,
}) {
  const [value, setValue] = useState(defaultValue)

  const handleContinue = () => {
    onSelect({ value, unit: "cm" }) // siempre en cm
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      {/* Valor actual */}
      <p className="text-4xl font-extrabold mb-6">
        {value}
        <span className="text-lg font-bold ml-1">cm</span>
      </p>

      {/* Slider */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-[var(--color-primary)]"
      />

      {/* Labels */}
      <div className="flex justify-between text-sm text-gray-500 mt-2">
        <span>{min} cm</span>
        <span>{Math.round((min + max) / 2)} cm</span>
        <span>{max} cm</span>
      </div>

      <button
        onClick={handleContinue}
        className="
          mt-8 w-full py-3 rounded-full font-semibold text-lg shadow-md
          bg-[var(--color-primary)] text-white
          hover:bg-[var(--color-primary-hover,#16a34a)]
          transition-all duration-200
        "
      >
        Continuar
      </button>
    </div>
  )
}
