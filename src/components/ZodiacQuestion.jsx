// --- COMPONENTE DE PREGUNTA LLAMATIVA (ZODIAC) ---
export default function ZodiacQuestion({ title = "Elige su signo para empezar:", options = [], selected, onSelect }) {
  return (
    <div className="rounded-3xl border border-violet-200 p-5 md:p-6 bg-white shadow-sm">
      <h3 className="text-xl md:text-2xl font-extrabold text-center mb-4">
        <span className="bg-gradient-to-b from-[var(--color-primary)]/90 to-[var(--color-primary)]/60 bg-clip-text text-transparent">
          {title}
        </span>
      </h3>

      <div className="flex flex-col gap-3">
        {options.map((opt) => {
          const isSel = selected === opt.id;
          const hasIcon = Boolean(opt.icon || opt.emoji);
          const icon = opt.icon || opt.emoji;

          return (
            <button
              key={opt.id}
              onClick={() => onSelect && onSelect(opt.id)}
              aria-pressed={isSel}
              className={`
                group relative overflow-hidden w-full
                rounded-3xl border-2 px-5 py-5 text-left
                transition-all duration-300 ease-out
                will-change-transform
                ${isSel
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-xl ring-2 ring-[var(--color-primary)]/40"
                  : "bg-white text-gray-900 border-violet-200"}
                hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)]
                hover:shadow-[0_20px_60px_-15px_rgba(124,58,237,0.55)]
                hover:-translate-y-0.5
                focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-primary)]/35
              `}
            >
              {/* Glow sutil en hover */}
              <span
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(120% 120% at 0% 0%, rgba(124,58,237,0.18) 0%, rgba(124,58,237,0.10) 35%, rgba(124,58,237,0.0) 70%)",
                }}
              />

              {/* Contenido */}
              <span className="relative z-10 flex items-center justify-between gap-3">
                {/* Izquierda: icono/emoji o círculo degradé + textos */}
                <span className="flex items-center gap-4">
                  {hasIcon ? (
                    <span className="text-3xl leading-none">{icon}</span>
                  ) : (
                    <span
                      className="inline-block w-8 h-8 rounded-full"
                      style={{
                        background: `radial-gradient(70% 70% at 30% 30%, ${
                          opt.colorTo || "#8b5cf6"
                        } 0%, ${opt.colorFrom || "#22c55e"} 100%)`,
                      }}
                    />
                  )}

                  <span className="flex flex-col">
                    <span className={`text-lg md:text-xl font-bold leading-snug ${isSel ? "text-white" : "text-gray-900"}`}>
                      {opt.label}
                    </span>
                    {opt.dates ? (
                      <span className={`text-xs md:text-sm ${isSel ? "text-white/90" : "text-gray-500"}`}>
                        {opt.dates}
                      </span>
                    ) : null}
                  </span>
                </span>

                {/* Derecha: chevron animado */}
                <span
                  className={`
                    shrink-0 w-9 h-9 grid place-items-center rounded-full
                    transition-all duration-300
                    ${isSel ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"}
                    group-hover:translate-x-1
                  `}
                >
                  ▸
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-[11px] text-gray-500 text-center">
        *Puedes cambiar de signo después si te equivocas.
      </div>
    </div>
  );
}
