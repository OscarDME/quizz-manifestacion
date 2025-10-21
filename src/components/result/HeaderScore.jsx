// components/result/HeaderScore.jsx
"use client";

export default function HeaderScore({ name, hisSign, scoreStr }) {
  // 1) % numérico
  const percent = (() => {
    const n = Number(
      String(scoreStr || "")
        .replace("%", "")
        .trim()
    );
    // Aseguramos que el porcentaje esté entre 0 y 100 para el cálculo de mood
    const clamped = Math.min(100, Math.max(0, n));
    return Number.isFinite(clamped) ? clamped : 0;
  })();

  // 2) Estado visual
  const mood =
    percent >= 80
      ? { text: "Encendido", emoji: "🔥" }
      : percent >= 50
      ? { text: "Va y viene", emoji: "✨" }
      : { text: "Frío", emoji: "🧊" };

  // 3) Adjetivos ya no son necesarios aquí

  return (
    // Reducimos margen inferior para acercarlo a la TSL
    <section className="relative mb-6"> 
      {/* Card principal */}
      <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 shadow-xl">
        {/* Glow/gradiente */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-fuchsia-100 via-violet-100 to-indigo-100 opacity-70" />

        {/* Contenido */}
        <div className="relative p-6 sm:p-8">
          {/* Badges */}
          {/* ... (código sin cambios) ... */}
           <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 backdrop-blur">
              <span className="text-lg">✨</span> Resultado personalizado
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 backdrop-blur">
              {/* Icono de signo aquí si lo tienes */}
               Hombre {hisSign}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 backdrop-blur">
              <span className="text-lg">{mood.emoji}</span> {mood.text}
            </span>
          </div>


          {/* Título */}
          <h1 className="text-center text-2xl sm:text-3xl font-extrabold leading-tight text-gray-900">
            Ok, {name}, ¡aquí lo tienes! El Nivel de Amor{" "}
            <span className="text-fuchsia-700">ACTUAL</span> de tu {hisSign}
          </h1>

          {/* Barra de progreso */}
          {/* ... (código sin cambios) ... */}
           <div className="mt-5">
            <div
              className="relative h-8 w-full rounded-2xl bg-gray-200/70 ring-1 ring-gray-300 overflow-hidden"
              aria-label="Nivel de Amor"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              // Usamos el 'percent' real (0-100) para la barra, no el displayScore
              aria-valuenow={percent} 
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
              <div
                className="h-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 shadow-[0_0_35px_rgba(139,92,246,0.55)] transition-[width] duration-700 ease-out"
                // La barra SÍ usa el 'percent' real (0-100)
                style={{ width: `${percent}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-white text-sm font-semibold backdrop-blur-sm">
                  <span className="hidden sm:inline">Nivel de Amor:</span>
                  {/* Mostramos el scoreStr (el mapeado 32-42%) */}
                  <span className="tabular-nums">{scoreStr}</span> 
                </div>
              </div>
            </div>
            <div className="mt-2 flex justify-between text-[11px] sm:text-xs text-gray-500 px-1">
              <span>Frío</span>
              <span>Va y viene</span>
              <span>Encendido</span>
            </div>
          </div>


          {/* --- COPY PERSUASIVO ELIMINADO --- */}
          {/* <div className="mt-6 text-[15px] ..."> ... </div> */}

        </div>
      </div>
    </section>
  );
}