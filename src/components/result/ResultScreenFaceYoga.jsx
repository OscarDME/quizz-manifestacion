"use client";

import React, { useMemo } from "react";

// ⛳️ Util: mes abreviado + año 2 dígitos
function buildPromoCode(nameFromAnswers) {
  const raw = (nameFromAnswers || "").toString().trim();
  const nice =
    raw.length > 0
      ? raw
          .split(/\s+/)
          .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : ""))
          .join("_")
      : "Tu_Codigo";

  const monthMap = [
    "ene",
    "feb",
    "mar",
    "abr",
    "may",
    "jun",
    "jul",
    "ago",
    "sep",
    "oct",
    "nov",
    "dic",
  ];
  const now = new Date();
  const mon = monthMap[now.getMonth()];
  const yy = String(now.getFullYear()).slice(-2);

  return `${nice}_${mon}${yy}`;
}

/** ⭐️ Componente de estrellas (4.5 por defecto) */
function Stars({ value = 4.5, size = 14 }) {
  // Dibuja 5 estrellas; llena completas, media o vacías según 'value'
  const stars = [1, 2, 3, 4, 5].map((i) => {
    const diff = value - i + 1;
    const state = diff >= 1 ? "full" : diff >= 0.5 ? "half" : "empty";
    const id = `half-${i}`;
    return (
      <svg
        key={i}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className="inline-block"
        aria-hidden
      >
        {state === "half" && (
          <defs>
            <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
        )}
        <path
          d="M12 2l2.9 5.88 6.5.95-4.7 4.58 1.11 6.49L12 17.77 6.19 19.9 7.3 13.4 2.6 8.83l6.5-.95L12 2z"
          fill={
            state === "full"
              ? "currentColor"
              : state === "half"
              ? `url(#${id})`
              : "none"
          }
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  });

  return (
    <span className="inline-flex items-center text-emerald-700">{stars}</span>
  );
}

/**
 * Primera sección del Result Screen (hero + copy + código aplicado)
 *
 * Props:
 * - answers: objeto con todas las respuestas (el nombre viene de la Q22)
 * - heroImageSrc: ruta a la IMAGEN ÚNICA (before+after juntas)
 */
export default function ResultScreenFaceYoga({
  answers = {},
  heroImageSrc = "/result-before-after.webp",
}) {
  // Nombre desde la Q22 (según tu flujo actual)
  const rawName = (answers?.[22] || "").toString().trim();
  const name = rawName
    ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
    : "Tu";

  const promo = useMemo(() => buildPromoCode(rawName), [rawName]);

  return (
    <section className="max-w-[860px] mx-auto px-4 py-6">
      {/* 🔴 Urgency Banner */}
      <div
        className="
          relative mb-4 rounded-2xl border border-red-300 
          bg-gradient-to-r from-red-800 via-red-700 to-red-600 
          text-white shadow-lg
        "
        role="status"
        aria-live="polite"
      >
        <div className="px-4 py-3 md:px-5 md:py-3.5 flex items-center justify-center gap-2">
          <span
            className="
              inline-flex h-6 w-6 items-center justify-center rounded-full 
              bg-white/20 font-bold text-sm animate-pulse
            "
            aria-hidden
          >
            !
          </span>
          <p className="text-sm md:text-base font-extrabold tracking-tight text-center">
            ¡Apúrate!{" "}
            <span className="underline decoration-white/60">
              Solo quedan 3 lugares disponibles
            </span>
          </p>
        </div>
      </div>

      {/* Imagen única (before+after en la misma) */}
      <div className="w-full overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
        <img
          src={heroImageSrc}
          alt="Antes y después — Face Yoga"
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </div>

      {/* Badges de rating con 4.5 estrellas */}
      <div className="mt-3 flex items-center gap-2 text-[13px]">
        <span className="inline-flex items-center gap-2 px-2 py-[2px] rounded-md bg-emerald-100 text-emerald-700 font-semibold">
          <Stars value={4.5} size={14} />
        </span>
        <span className="text-gray-700">
          Puntuado con <strong>4,8/5</strong> por <strong>1000&apos;s</strong> de
          clientes <strong>verificados</strong>
        </span>
      </div>

      {/* Título principal */}
      <h1 className="mt-3 text-center text-3xl md:text-4xl font-extrabold tracking-tight">
        Tu plan personalizado de <span className="text-emerald-700">Face Yoga</span>{" "}
        está listo
      </h1>

      {/* Copy corto */}
      <div className="mt-3 text-center text-gray-800">
        <p className="leading-relaxed">
          ¡{name}, aprende el <strong>secreto que usan los famosos</strong>!
          Nuestras técnicas de Face Yoga eliminan las{" "}
          <strong>arrugas</strong>, la <strong>papada</strong> y te ayudan a{" "}
          <strong>parecer más joven</strong> en solo <strong>28 días</strong>.
        </p>
      </div>

      {/* Código aplicado */}
      <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <div className="flex items-start gap-3">
          <div className="shrink-0 mt-0.5 h-6 w-6 grid place-items-center rounded-full bg-emerald-600 text-white text-sm">
            ✓
          </div>
          <div className="flex-1">
            <p className="font-semibold text-emerald-700">
              ¡Se ha aplicado tu código de promoción!
            </p>

            {/* “Caja” con el código */}
            <div className="mt-3">
              <div className="w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-center font-mono text-[15px] tracking-wide">
                {promo}
              </div>
              {/* <p className="mt-2 text-xs text-gray-500">Expira en: 07:09</p> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
