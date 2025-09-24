import { useState, useEffect } from "react";

export function QuestionWeight({
  question,
  subtitle,
  minKg = 40,
  maxKg = 150,
  stepKg = 1,
  defaultValueKg = 70,
  onSelect,
}) {
  const [unit, setUnit] = useState("kg");
  const [value, setValue] = useState(defaultValueKg);

  // Conversiones
  const kgToLb = (kg) => Math.round(kg * 2.20462);
  const lbToKg = (lb) => Math.round(lb / 2.20462);

  // Rango dinámico según unidad
  const min = unit === "kg" ? minKg : kgToLb(minKg);
  const max = unit === "kg" ? maxKg : kgToLb(maxKg);
  const step = unit === "kg" ? stepKg : 1;

  // Cambiar unidad (convierte el valor actual)
  const handleUnitChange = (newUnit) => {
    if (newUnit === unit) return;
    if (newUnit === "lb") {
      setValue(kgToLb(value));
    } else {
      setValue(lbToKg(value));
    }
    setUnit(newUnit);
  };

  const handleContinue = () => {
    // Devuelve siempre en kg + la unidad para mostrar
    const valueInKg = unit === "kg" ? value : lbToKg(value);
    onSelect({ value, unit, valueInKg });
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-3">{question}</h2>
      {subtitle && (
        <p className="text-gray-600 mb-6 max-w-md mx-auto">{subtitle}</p>
      )}

      {/* Selector de unidades */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => handleUnitChange("kg")}
          className={`px-6 py-2 rounded-full font-semibold border ${
            unit === "kg"
              ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
              : "bg-white text-gray-700 border-gray-300"
          }`}
        >
          kg
        </button>
        <button
          onClick={() => handleUnitChange("lb")}
          className={`px-6 py-2 rounded-full font-semibold border ${
            unit === "lb"
              ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
              : "bg-white text-gray-700 border-gray-300"
          }`}
        >
          lb
        </button>
      </div>

      {/* Valor actual */}
      <p className="text-4xl font-extrabold mb-6">
        {value}
        <span className="text-lg font-bold ml-1">{unit}</span>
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
        <span>{min}</span>
        <span>{Math.round((min + max) / 2)}</span>
        <span>{max}</span>
      </div>

      <button
        onClick={handleContinue}
        className="
          mt-8           w-full
 py-3 rounded-full font-semibold text-lg shadow-md
          bg-[var(--color-primary)] text-white
          hover:bg-[var(--color-primary-hover,#16a34a)]
          transition-all duration-200
        "
      >
        Continuar
      </button>
    </div>
  );
}
