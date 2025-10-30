"use client";
import { useEffect, useRef, useState } from "react";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export function QuestionGenerating({
  headline = "Estamos generando la primera parte de tu libro…",
  durationMs = 6500,
  onFinish,
}) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(0);
  const doneRef = useRef(false); // evita múltiples onFinish

  useEffect(() => {
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      if (elapsed >= durationMs) {
        // 1) fija en 100% y detén animación
        setProgress(100);
        cancelAnimationFrame(rafRef.current);

        // 2) espera a que el 100% se pinte (uno o dos frames) y luego avanza
        if (!doneRef.current) {
          doneRef.current = true;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              onFinish?.(); // ← pasa a la id 10 sólo después de ver 100%
            });
          });
        }
        return;
      }

      const pct = (elapsed / durationMs) * 100;
      setProgress(pct);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [durationMs, onFinish]);

  return (
    <div className="w-full max-w-md mx-auto text-center px-6 py-8">
      <h2 className="text-2xl font-extrabold leading-snug">{headline}</h2>

      <div className="mt-6 mx-auto" style={{ width: 180 }}>
        <CircularProgressbarWithChildren
          value={progress}
          strokeWidth={10}
          styles={buildStyles({
            pathColor: "var(--color-primary)",
            trailColor: "rgba(87,46,229,0.08)",
            textColor: "var(--color-primary)",
            pathTransition: "none", // usamos RAF, no CSS transitions
          })}
        >
          <div
            className="text-2xl font-extrabold"
            style={{ color: "var(--color-primary)" }}
          >
            {Math.round(progress)}%
          </div>
        </CircularProgressbarWithChildren>
      </div>
    </div>
  );
}
