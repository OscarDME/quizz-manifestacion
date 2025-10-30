"use client";

import React, { useMemo } from "react";

const SCORE = 26.5; // fijo

const LEVEL_BY_Q3 = {
  nuevo: { label: "Bajo", icon: "🧲" },
  algunas_tecnicas: { label: "Intermedio", icon: "🔭" },
  familiar: { label: "Alto", icon: "✨" },
};

// español natural para bloqueos
const BLOCKER_BY_Q8 = {
  limiting_beliefs: { label: "Creencias que te limitan", icon: "💭" },
  no_time_energy: { label: "Poco tiempo o energía", icon: "⏳" },
  lack_confidence: { label: "Falta de confianza en ti", icon: "😔" },
  confusion_start: { label: "No sabes por dónde empezar", icon: "🤔" },
  fear_failure_success: { label: "Miedo al fracaso o al éxito", icon: "😨" },
  outside_control: { label: "Factores fuera de tu control", icon: "🌪️" },
  other: { label: "Otro", icon: "❓" },
};

const GOALS_BY_Q11 = {
  wealth: { label: "Riqueza", icon: "💰" },
  love: { label: "Amor", icon: "❤️" },
  growth: { label: "Crecimiento personal", icon: "✨" },
  career: { label: "Éxito profesional", icon: "💼" },
  health: { label: "Salud y bienestar", icon: "🧘" },
  peace: { label: "Paz interior y felicidad", icon: "😊" },
};

// intenta detectar género desde respuestas
function inferGender(answers) {
  const raw =
    answers?.gender ?? answers?.genero ?? answers?.sexo ?? answers?.[2]; // ajusta si tu Q1 guarda el género aquí
  const s = (raw || "").toString().toLowerCase();
  if (/hombre|male|mascul/i.test(s)) return "male";
  if (/mujer|female|femen/i.test(s)) return "female";
  return "female";
}

export function QuestionSummary({
  answers,
  onSelect,
  imageMale = "/male.webp",
  imageFemale = "/female.webp",
}) {
  const level = useMemo(() => {
    const a = answers?.[3];
    return LEVEL_BY_Q3[a] || { label: "Intermedio", icon: "🔭" };
  }, [answers]);

  const blocker = useMemo(() => {
    const a = answers?.[8];
    return BLOCKER_BY_Q8[a] || BLOCKER_BY_Q8.confusion_start;
  }, [answers]);

  const goals = useMemo(() => {
    const arr = Array.isArray(answers?.[11]) ? answers[11] : [];
    const mapped = arr.map((id) => GOALS_BY_Q11[id]).filter(Boolean);
    return mapped.length
      ? mapped
      : [{ label: "Claridad y equilibrio", icon: "✨" }];
  }, [answers]);

  const gender = inferGender(answers);
  const heroImg = gender === "male" ? imageMale : imageFemale;
  const markerLeft = `${SCORE}%`;

  return (
    <div className="max-w-3xl mx-auto px-4">
      <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-5">
        Tu resumen personal
      </h2>

      {/* Barra de satisfacción (compacta como el mock) */}
      <div className="bg-white rounded-xl border shadow-sm p-4 mb-4">
        <p className="font-semibold text-[15px] mb-2">
          Nivel de satisfacción con tu vida
        </p>

        {/* usamos padding-top para dejar aire a la burbuja */}
        <div
          className="relative pt-7"
          style={{ ["--marker-left"]: `${SCORE}%` }}
        >
          {/* Burbuja + triangulito, alineada al marcador */}
          <div
            className="absolute left-[var(--marker-left)] -translate-x-1/2 top-0 z-10 flex flex-col items-center"
            aria-hidden
          >
            <div className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-orange-500 text-white shadow">
              Tú — {SCORE}
            </div>
            <div
              className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent"
              style={{ borderTopColor: "#f97316" /* naranja-500 */ }}
            />
          </div>

          {/* Track */}
          <div className="relative h-2.5 rounded-full bg-gradient-to-r from-red-400 via-yellow-300 to-green-500" />

          {/* Thumb */}
          <div
            className="absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-white shadow ring-2 ring-black/10 bg-[var(--color-primary)]"
            style={{ left: "calc(var(--marker-left) - 8px)" }}
          />
        </div>

        <div className="flex justify-between text-xs text-gray-700 mt-1.5">
          <span>Bajo</span>
          <span>Promedio</span>
          <span>Alto</span>
        </div>
      </div>

      {/* Aviso rojo */}
      <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 mb-5">
        <p className="font-semibold">
          Tu nivel de satisfacción con la vida es:{" "}
          <span className="italic">por debajo del promedio</span>
        </p>
        <p className="text-sm mt-1">
          Te estás perdiendo la vida que mereces. Tu libro personalizado te
          ayudará a manifestar la vida de tus sueños.
        </p>
      </div>

      {/* Tarjeta: layout como el mock (texto izq, imagen der en sub-card) */}
      <div className="bg-white rounded-xl border shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Columna izquierda */}
          <div className="space-y-4">
            <div>
              <p className="text-[12px] text-gray-500">
                Nivel de manifestación
              </p>
              <p className="mt-1 text-[18px] font-bold flex items-center gap-2">
                <span>{level.icon}</span> {level.label}
              </p>
            </div>

            <div>
              <p className="text-[12px] text-gray-500">Bloqueo principal</p>
              <p className="mt-1 text-[18px] font-bold flex items-center gap-2">
                <span>{blocker.icon}</span> {blocker.label}
              </p>
            </div>

            <div>
              <p className="text-[12px] text-gray-500">Meta(s)</p>
              <ul className="mt-1 space-y-1">
                {goals.map((g, i) => (
                  <li
                    key={i}
                    className="text-[16px] font-semibold flex items-center gap-2"
                  >
                    <span>{g.icon}</span> {g.label}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[12px] text-gray-500">Potencial</p>
              <p className="mt-1 text-[18px] font-bold flex items-center gap-2">
                <span>🌟</span> Alto
              </p>
            </div>
          </div>

          {/* Columna derecha: sub-tarjeta para la imagen */}
          <div className="rounded-xl bg-white overflow-hidden h-56 md:h-[280px] flex items-center justify-center">
            <img
              src={heroImg}
              alt={
                gender === "male"
                  ? "Imagen representativa (hombre)"
                  : "Imagen representativa (mujer)"
              }
              className="w-full h-full object-contain"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <button
        onClick={() => onSelect?.()}
        className="mt-6 w-full py-3 rounded-full font-semibold text-lg text-white
                   bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/95
                   ring-2 ring-[var(--color-primary)]/40 shadow-md hover:shadow-lg transition"
      >
        Continuar
      </button>
    </div>
  );
}
