// QuestionInput.jsx
import { useEffect, useState } from "react";

export function QuestionInput({
  question,
  subtitle,
  placeholder,
  helperText,
  onSelect,
  value: valueProp = "",
  // 👇 nueva API de validación
  validation = { kind: "none" }, // "number" | "name" | "regex" | "custom" | "none"
}) {
  const [value, setValue] = useState(valueProp);
  const [error, setError] = useState("");

  useEffect(() => setValue(valueProp ?? ""), [valueProp]);

  // normalizaciones ligeras por tipo (en onChange)
  const sanitizeOnChange = (raw) => {
    if (validation.kind === "number") {
      // solo dígitos
      return raw.replace(/\D+/g, "");
    }
    if (validation.kind === "name") {
      // letras (incluye acentos), espacios y ' -
      return raw.replace(/[^ \p{L}'-]+/gu, "");
    }
    return raw;
  };

  const runValidation = (v) => {
    if (!v || !v.trim()) return ["Por favor, rellena este campo.", false];

    switch (validation.kind) {
      case "number": {
        if (!/^\d+$/.test(v)) return ["Solo números.", false];
        const n = Number(v);
        if (validation.min != null && n < validation.min)
          return [`Debe ser ≥ ${validation.min}.`, false];
        if (validation.max != null && n > validation.max)
          return [`Debe ser ≤ ${validation.max}.`, false];
        return ["", true];
      }

      case "name": {
        if (!/^[ \p{L}'-]+$/u.test(v)) return ["Solo letras y espacios.", false];
        const maxLen = validation.maxLen ?? 40;
        if (v.length > maxLen) return [`Máximo ${maxLen} caracteres.`, false];
        return ["", true];
      }

      case "regex": {
        const re = validation.regex instanceof RegExp
          ? validation.regex
          : new RegExp(validation.regex || ".*");
        const ok = re.test(v);
        return [ok ? "" : validation.message || "Formato inválido.", ok];
      }

      case "custom": {
        // fn debe devolver { ok:boolean, message?:string, value?:any }
        const res = validation.fn?.(v) ?? { ok: true };
        if (!res.ok) return [res.message || "Valor inválido.", false];
        // permite devolver un valor transformado (p.ej. capitalizar nombre)
        if (res.value != null) return ["", true, res.value];
        return ["", true];
      }

      default:
        return ["", true];
    }
  };

  const handleContinue = () => {
    const v = (value ?? "").trim();
    const [msg, ok, transformed] = runValidation(v);
    if (!ok) {
      setError(msg);
      return;
    }
    setError("");
    onSelect(transformed ?? v);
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
      {subtitle && (                                  
        <p className="text-gray-600 mb-5 max-w-md mx-auto">{subtitle}</p>
      )}

      <input
        type={validation.kind === "number" ? "tel" : "text"}
        inputMode={validation.kind === "number" ? "numeric" : "text"}
        pattern={validation.kind === "number" ? "\\d*" : undefined}
        value={value}
        onChange={(e) => setValue(sanitizeOnChange(e.target.value))}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || "Escribe aquí..."}
        className="
          w-full px-4 py-3 border rounded-full
          focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]
          mb-3
        "
      />

      {helperText && <p className="text-sm text-gray-500 mb-4">{helperText}</p>}
      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <button
        onClick={handleContinue}
        className="
          w-full py-3 rounded-full font-semibold text-lg text-white
          bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95
          ring-2 ring-[var(--color-primary)]/40 shadow-md hover:shadow-lg
          active:scale-[0.98] transition-all duration-200
        "
      >
        Continuar
      </button>
    </div>
  );
}
