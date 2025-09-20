import { useState } from "react"

export function QuestionSlider({ question, min, max, step, onSelect }) {
  const [value, setValue] = useState(min)

  return (
    <div className="text-center max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-8">{question}</h2>

      <div className="flex flex-col items-center gap-4">
        {/* Slider */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="
            w-full h-2
            bg-gray-200
            rounded-lg
            appearance-none
            cursor-pointer
            accent-[var(--color-primary)]
          "
        />

        {/* Valor dinámico */}
        <p className="text-xl font-semibold text-gray-800">
          {value} horas
        </p>

        {/* Botón */}
        <button
          onClick={() => onSelect(value)}
          className="
            mt-4
            bg-[var(--color-primary)]
            hover:bg-[var(--color-primary-hover,#16a34a)]
            text-white
            px-8
            py-4
            rounded-full
            font-semibold
            text-lg
            shadow-md
            hover:shadow-lg
            transform
            hover:scale-[1.03]
            active:scale-[0.97]
            transition-all
            duration-200
          "
        >
          Confirmar
        </button>
      </div>
    </div>
  )
}
