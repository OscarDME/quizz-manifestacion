// components/quiz/questions/QuestionImages.jsx
"use client";
import { useEffect, useState } from "react";

export function QuestionImages({
  question,
  subtitle,
  options,
  onSelect,
  selected: selectedProp = [],
  noneOption,                 // { id, label } opcional
  max = 4,
  allowEmptyContinue = true,  // permite continuar sin elegir nada
}) {
  const controlled = Array.isArray(selectedProp)
    ? selectedProp
    : (selectedProp ? [selectedProp] : []);

  const [selected, setSelected] = useState(controlled);

  useEffect(() => {
    setSelected(controlled);
  }, [selectedProp]);

  const isSelected = (id) => selected.includes(id);
  const noneId = noneOption?.id;

  const toggleImage = (id) => {
    // “Ninguna de las anteriores” → SIEMPRE avanza al instante (aunque ya estuviera marcada antes)
    if (noneId && id === noneId) {
      onSelect([id]); // el padre navega a la siguiente
      return;
    }

    // si estaba seleccionada “Ninguna…”, la quitamos al elegir algo normal
    const base = noneId ? selected.filter((x) => x !== noneId) : selected;

    // toggle normal con límite
    if (base.includes(id)) {
      setSelected(base.filter((x) => x !== id));
    } else {
      if (base.length >= max) return;
      setSelected([...base, id]);
    }
  };

  const handleContinue = () => {
    // si permites continuar vacío, manda []; si no, exige al menos una
    if (!allowEmptyContinue && selected.length === 0) return;
    onSelect(selected);
  };

  const canContinue = allowEmptyContinue || selected.length > 0;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>}

      <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
        {options.map((opt) => {
          const isSel = isSelected(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggleImage(opt.id)}
              aria-pressed={isSel}
              className={`
                group relative overflow-hidden rounded-2xl
                bg-white border transition-all duration-200 text-left focus:outline-none
                hover:shadow-md hover:scale-[1.02]
                ${isSel ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]" : "border-gray-200"}
              `}
            >
              <div className="w-full aspect-[3/4] bg-slate-100">
                <img src={opt.image} alt={opt.label} className="w-full h-full object-cover" />
              </div>

              <div className="flex items-center gap-2 px-4 py-3 bg-[var(--color-primary)] text-white">
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full border
                    ${isSel ? "border-white bg-white text-[var(--color-primary)]" : "border-white/80 bg-transparent"}
                  `}
                >
                  <span className={`${isSel ? "block" : "hidden"} leading-none text-[12px]`}>●</span>
                </span>
                <span className="text-sm font-semibold">{opt.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {noneOption && (
        <button
          type="button"
          onClick={() => toggleImage(noneId)}
          className="mt-4 text-sm font-medium underline underline-offset-2 text-gray-700 hover:text-gray-900"
        >
          {noneOption.label}
        </button>
      )}

      <button
        type="button"
        onClick={handleContinue}
        disabled={!canContinue}
        className={`
          w-full mt-6 py-3 rounded-full font-semibold text-lg shadow-md transition-all duration-200
          ${!canContinue
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white"}
        `}
      >
        Continuar
      </button>
    </div>
  );
}
