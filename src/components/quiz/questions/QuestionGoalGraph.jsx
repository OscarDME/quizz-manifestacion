"use client";

export function QuestionGoalGraph({
  headline,
  note,
  ctaTitle = "¡Tu Protocolo de 21 días está casi listo!",
  ctaSubtitle = "Según tus respuestas, estás lista para ver resultados en 21 días con nuestro método.",
  buttonLabel = "Continuar",
  targetKg = 70, // <- lo recibimos calculado desde renderQuestion
  onSelect,
}) {
  const rounded = Math.round(targetKg);

  return (
    <div className="max-w-2xl mx-auto text-center px-4">
      {/* Headline */}
      {headline && (
        <h2
          className="text-2xl md:text-3xl font-extrabold leading-tight mb-4"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {/* Subheadline dinámica */}
      <p className="text-sm md:text-base text-gray-600 mb-2">
        Predecimos que estarás con
      </p>
      <p className="text-2xl md:text-3xl font-extrabold mb-4">
        <span className="text-[var(--color-primary)]">{rounded}kg</span>{" "}
        en hasta <span className="font-extrabold">21 días</span>
      </p>

      {/* Gráfica fija (SVG) */}
      <div className="w-full mx-auto mb-3">
        <div className="mx-auto max-w-[520px]">
          <svg
            viewBox="0 0 520 240"
            className="w-full h-auto"
            role="img"
            aria-label="Gráfico ilustrativo de descenso en 21 días"
          >
            {/* Fondo con cuadrícula dashed */}
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>

            {/* Background path below the diagonal */}
            {/* The diagonal goes from (36, 16) to (484, 196) */}
            {/* The bounding box for the graph is from x=36 to x=484, and y=16 to y=196 */}
            <path
                d="M 36 196 L 36 16 L 484 196 L 36 196 Z"
                fill="url(#grad)"
                opacity="0.25"
                clipPath="url(#rounded-corners)" // Apply rounded corners to the filled path
            />
            {/* Define clip-path for rounded corners */}
            <clipPath id="rounded-corners">
                <rect x="36" y="16" width="448" height="180" rx="6" ry="6" />
            </clipPath>


            {/* Marco */}
            <rect x="36" y="16" width="448" height="180" rx="6" ry="6" fill="none" stroke="#e5e7eb" strokeWidth="2" />

            {/* Líneas horizontales */}
            {[1,2,3,4].map((r) => (
              <line
                key={r}
                x1="36"
                x2="484"
                y1={16 + (180/4)*r}
                y2={16 + (180/4)*r}
                stroke="#e5e7eb"
                strokeDasharray="4 6"
              />
            ))}

            {/* Línea diagonal (descenso) */}
            <line x1="36" y1="16" x2="484" y2="196" stroke="url(#grad)" strokeWidth="4" />

            {/* Puntos extremos */}
            <circle cx="36" cy="16" r="8" fill="#8b5cf6" stroke="#d1d5db" strokeWidth="4" />
            <circle cx="484" cy="196" r="8" fill="#22c55e" stroke="#d1d5db" strokeWidth="4" />

            {/* Etiqueta del eje X (14 días) */}
            <text x="484" y="214" textAnchor="end" fontSize="10" fill="#6b7280">
              21 días
            </text>
          </svg>
        </div>
      </div>

      {/* Nota pequeña */}
      {note && (
        <p className="text-[11px] text-gray-500 max-w-xl mx-auto mb-5" dangerouslySetInnerHTML={{ __html: note }} />
      )}

      {/* Bloque verde de confirmación */}
      <div className="rounded-2xl p-4 md:p-5 bg-green-100 text-green-900 mb-5 max-w-[520px] mx-auto">
        <p className="font-extrabold text-lg md:text-xl">{ctaTitle}</p>
        <p className="text-sm md:text-base mt-1">{ctaSubtitle}</p>
      </div>

      {/* CTA */}
      <button
        onClick={() => onSelect && onSelect()}
        className="w-full max-w-[520px] py-3 rounded-full font-semibold text-lg shadow-md
                   bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90
                   transition-all"
      >
        {buttonLabel}
      </button>
    </div>
  );
}
