import { useEffect, useState } from "react";

export function QuestionCheckboxes({
  question,
  subtitle,
  options,
  onSelect,
  selected: selectedProp = [],
}) {
  const [selected, setSelected] = useState(Array.isArray(selectedProp) ? selectedProp : []);

  // Mantén sincronizado el valor controlado desde arriba
  useEffect(() => {
    setSelected(Array.isArray(selectedProp) ? selectedProp : []);
  }, [selectedProp]);

  const toggleOption = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const handleContinue = () => {
    if (selected.length === 0) return;
    onSelect(selected);
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      <div className="flex flex-col gap-4">
        {options.map((opt) => {
          const isSelected = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggleOption(opt.id)}
              className={`
                flex justify-between  items-center w-full text-left
                px-5 py-4 rounded-2xl border transition-all duration-200
                ${isSelected
                  ? "bg-[var(--color-primary)] text-white border-transparent ring-2 ring-[var(--color-primary)]/40 shadow-lg hover:shadow-xl"
                  :        "bg-gray-50 text-gray-900 border-gray-200 hover:bg-gray-100 hover:shadow-md"}
              `}
            >
              <span className="flex items-center gap-2">
                {opt.icon && <span className="text-xl">{opt.icon}</span>}
                {opt.label}
              </span>

              <span
                className={`
                  h-5 w-5 rounded-md border flex items-center justify-center
                  ${isSelected
                    ? "bg-white/20 border-white/50 text-white"
                    : "border-gray-300 text-transparent"}
                `}
              >
                {isSelected ? "✓" : "✓"}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleContinue}
        disabled={selected.length === 0}
        className={`
          w-full mt-6 py-3 rounded-full font-semibold text-lg shadow-md
          transition-all duration-200
          ${selected.length === 0
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white"}
        `}
      >
        Continuar
      </button>
    </div>
  );
}
