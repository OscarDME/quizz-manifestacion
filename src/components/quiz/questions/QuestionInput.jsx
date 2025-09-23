import { useState } from "react"

export function QuestionInput({ question, placeholder, helperText, onSelect }) {
  const [value, setValue] = useState("")
  const [error, setError] = useState("")

  const handleContinue = () => {
    if (!value.trim()) {
      setError("Por favor, rellena este campo.")
      return
    }
    setError("")
    onSelect(value)
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-6">{question}</h2>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder || "Digite aqui..."}
        className="
          w-full
          px-4
          py-3
          border
          rounded-full
          focus:outline-none
          focus:ring-2
          focus:ring-[var(--color-primary)]
          mb-3
        "
      />

      {helperText && (
        <p className="text-sm text-gray-500 mb-4">{helperText}</p>
      )}

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <button
        onClick={handleContinue}
        className="
          w-full
          bg-[var(--color-primary)]
          hover:bg-[var(--color-primary-hover,#16a34a)]
          text-white
          py-3
          rounded-full
          font-semibold
          shadow-md
          hover:shadow-lg
          transition-all
        "
      >
        Continuar
      </button>
    </div>
  )
}
