"use client";

export function QuestionCongrats({
  name = "Tú",
  headline,
  ctaLabel = "Ver mis resultados",
  onSelect,
}) {
  // Asegurar que el nombre venga capitalizado bonito
  const safeName =
    typeof name === "string" && name.trim()
      ? name.trim().charAt(0).toUpperCase() + name.trim().slice(1)
      : "Tú";

  // Headline final: si nos mandan uno ya armado lo usamos;
  // si no, armamos el copy por defecto con el nombre.
  const finalHeadline =
    headline ||
    `¡Felicidades, ${safeName}! Tu libro personalizado de manifestación está listo 🎉`;

  return (
    <div className="max-w-md mx-auto text-center px-4 py-8">
      {/* Headline */}
      <h2 className="text-2xl font-extrabold text-gray-900 leading-snug mb-4">
        {finalHeadline}
      </h2>

      {/* Subheadline */}
      <p className="text-base text-gray-700 leading-relaxed mb-8">
        Estás a un paso de ver exactamente cómo este libro puede ayudarte a
        atraer amor, abundancia, confianza y oportunidades únicas — creado solo
        para ti.
      </p>

      {/* CTA */}
      <button
        type="button"
        onClick={() => onSelect?.("continue")}
        className="
          w-full rounded-full text-white font-semibold text-base px-6 py-4
          bg-[var(--color-primary)]
          hover:bg-[var(--color-primary)]/90
          shadow-[0_8px_24px_rgba(0,0,0,0.18)]
          active:scale-[0.99]
          transition
        "
      >
        {ctaLabel}
      </button>
    </div>
  );
}
