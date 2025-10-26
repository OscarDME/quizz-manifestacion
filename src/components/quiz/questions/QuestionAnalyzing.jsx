"use client";
import { useEffect, useRef, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export function QuestionAnalyzing({
  onSelect,
  onFinish,
  durationMs = 5000, // ~5s
}) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);

  // Avance suave 0 → 100
  useEffect(() => {
    const start = performance.now();
    const tick = (t) => {
      const pct = Math.min(100, Math.round(((t - start) / durationMs) * 100));
      setProgress(pct);
      if (pct < 100) rafRef.current = requestAnimationFrame(tick);
      else setTimeout(() => (onFinish ? onFinish() : onSelect?.()), 450);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [durationMs, onFinish, onSelect]);

  // Tareas que se “palomean” en 20/40/60/80
  const tasks = [
    { label: "Identificando hábitos de estilo de vida…", threshold: 20 },
    { label: "Midiendo edad metabólica…", threshold: 40 },
    { label: "Encontrando ejercicios adecuados…", threshold: 60 },
    { label: "Investigando causas subyacentes…", threshold: 80 },
  ];

  return (
    <div className="max-w-3xl mx-auto text-center px-4 py-4">
      <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
        ¡ESPERA! ¡Tu{" "}
        <span className="text-[var(--color-primary)]">programa personal</span>{" "}
        está en marcha!
      </h2>

      {/* Medidor semicircular */}
      <div className="mt-4 mx-auto relative w-full flex justify-center">
        {/* ancho = min(85vw, 340px); mantiene relación 2:1 para semicírculo */}
        <div className="relative" style={{ width: "min(85vw, 340px)" }}>
          <div className="aspect-[2/1]">
            <CircularProgressbar
              value={progress}
              maxValue={100}
              text={""}
              circleRatio={0.5}
              strokeWidth={12}
              styles={buildStyles({
                rotation: 0.75, // inicia a la izquierda, avanza a la derecha
                strokeLinecap: "round",
                pathColor: "var(--color-primary)",
                trailColor: "rgba(239,72,128,0.18)",
                pathTransitionDuration: 0.25,
              })}
            />
          </div>

          {/* % centrado dentro del arco (sin salirse en móviles muy estrechos) */}
          <div
            className="absolute inset-x-0 flex items-center justify-center pointer-events-none"
            style={{
              top: "55%", // coloca el texto dentro del hueco
              transform: "translateY(-50%)", // centra vertical
            }}
          >
            <span
              className="font-extrabold text-[var(--color-primary)] leading-none"
              style={{ fontSize: "clamp(48px, 9vw, 56px)" }} // escala con el viewport
            >
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Lista de pasos con check bonito */}
      <div className="-mt-12 max-w-xl mx-auto text-left space-y-4">
        {tasks.map((t, i) => {
          const done = progress >= t.threshold;
          return (
            <div key={i} className="flex items-center gap-3">
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full border-2
                  ${
                    done
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                      : "border-gray-300 text-gray-300"
                  }`}
              >
                {done ? "✓" : "○"}
              </span>
              <span
                className={`text-lg ${
                  done ? "text-gray-800" : "text-gray-400"
                }`}
              >
                {t.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
