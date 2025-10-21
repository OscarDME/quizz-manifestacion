// components/result/HeaderScore.jsx
"use client";

export default function HeaderScore({ name, hisSign, scoreStr }) {
  // 1) % numérico desde "42.22%" → 42.22
  const percent = (() => {
    const n = Number(
      String(scoreStr || "")
        .replace("%", "")
        .trim()
    );
    return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0;
  })();

  // 2) Estado visual según % (opcional)
  const mood =
    percent >= 80
      ? { text: "Encendido", emoji: "🔥" }
      : percent >= 50
      ? { text: "Va y viene", emoji: "✨" }
      : { text: "Frío", emoji: "🧊" };

  // 3) Adjetivos en función del % para el copy
  const feeling =
    percent >= 80
      ? "conectado y cercano"
      : percent >= 50
      ? "a ratos cercano y a ratos distante"
      : "más frío y lejano de lo que quisieras";

  return (
    <section className="relative mb-10">
      {/* Card principal */}
      <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 shadow-xl">
        {/* Glow/gradiente de fondo */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-fuchsia-100 via-violet-100 to-indigo-100 opacity-70" />

        {/* Contenido */}
        <div className="relative p-6 sm:p-8">
          {/* Badges superiores */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 backdrop-blur">
              <span className="text-lg">✨</span> Resultado personalizado
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 backdrop-blur">
              <span className="text-lg">♑︎</span> Hombre {hisSign}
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
          <div className="mt-5">
            <div
              className="relative h-8 w-full rounded-2xl bg-gray-200/70 ring-1 ring-gray-300 overflow-hidden"
              aria-label="Nivel de Amor"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
            >
              {/* Track glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
              {/* Fill */}
              <div
                className="h-full rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 shadow-[0_0_35px_rgba(139,92,246,0.55)] transition-[width] duration-700 ease-out"
                style={{ width: `${percent}%` }}
              />
              {/* Label centrado */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1 text-white text-sm font-semibold backdrop-blur-sm">
                  <span className="hidden sm:inline">Nivel de Amor:</span>
                  <span className="tabular-nums">{scoreStr}</span>
                </div>
              </div>
            </div>

            {/* Etiquetas debajo */}
            <div className="mt-2 flex justify-between text-[11px] sm:text-xs text-gray-500 px-1">
              <span>Frío</span>
              <span>Va y viene</span>
              <span>Encendido</span>
            </div>
          </div>

          {/* Copy persuasivo (antes del video) */}
          <div className="mt-6 text-[15px] leading-relaxed text-gray-800 space-y-3">
            <p className="font-semibold">
              💞 Resultado de tu Quiz del Hombre {hisSign}:
            </p>
            <p>
              Según tus respuestas, tu hombre {hisSign.toLowerCase()} te ama un{" "}
              <strong>{scoreStr}</strong> actualmente. Hoy se siente {feeling}.
            </p>

            <p className="text-gray-700">
              Pero tranquila… no es tu culpa. Nadie te enseñó cómo entender de
              verdad a un hombre {hisSign.toLowerCase()}. A veces parece
              enamorado un día… y distante al siguiente.
            </p>

            <p className="text-gray-700">
              La mayoría se rinde sin saber que hay un{" "}
              <strong>patrón oculto</strong> detrás de su forma de amar. Si lo
              descifras, su deseo puede volverse tan intenso que se{" "}
              <strong>obsesione contigo</strong> hasta amarte al 100%.
            </p>

            <p className="font-semibold text-gray-900">
              👉 Mira el video completo ahora y descubre lo que muy pocas
              mujeres saben… cómo transformar tu relación activando el{" "}
              <em>código</em> de su signo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
