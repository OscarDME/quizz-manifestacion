import { useEffect, useState } from "react";

export function QuestionInput({
  question,
  placeholder,
  helperText,
  onSelect,
  value: valueProp = "",
}) {
  const [value, setValue] = useState(valueProp);
  const [error, setError] = useState("");

  // ✅ sincroniza cuando cambie el valor guardado (al volver atrás)
  useEffect(() => {
    setValue(valueProp ?? "");
  }, [valueProp]);

  const handleContinue = () => {
    const v = (value ?? "").trim();
    if (!v) {
      setError("Por favor, rellena este campo.");
      return;
    }
    setError("");
    onSelect(v);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleContinue();
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-6">{question}</h2>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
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

      {helperText && <p className="text-sm text-gray-500 mb-4">{helperText}</p>}
      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <button
        onClick={handleContinue}
        className="
    w-full
    py-3
    rounded-full
    font-semibold
    text-lg
    text-white
    bg-[var(--color-primary)]
    hover:bg-[var(--color-primary)]/95
    ring-2 ring-[var(--color-primary)]/40
    shadow-md hover:shadow-lg
    active:scale-[0.98]
    transition-all duration-200
  "
      >
        Continuar
      </button>
    </div>
  );
}
