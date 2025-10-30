"use client";
import { useEffect, useRef, useState } from "react";

/** Barra de progreso simple con porcentaje a la derecha */
function LineBar({ label, value }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm sm:text-base text-gray-700 font-medium">
          {label}
        </span>
        <span className="text-sm text-gray-500">{Math.round(value)}%</span>
      </div>
      <div className="h-3 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-150 ease-out"
          style={{
            width: `${Math.max(0, Math.min(100, value))}%`,
            background: "var(--color-primary)",
          }}
        />
      </div>
    </div>
  );
}

/** Modal sí/no */
function YesNoModal({ open, question, onClose, onYes, onNo }) {
  if (!open) return null;
  return (
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* card */}
      <div className="relative bg-white rounded-2xl w-full max-w-md shadow-xl p-6 sm:p-7 z-10">
        {/* close */}
        <button
          aria-label="Cerrar"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600"
        >
          ×
        </button>

        <div className="flex flex-col items-center text-center gap-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-4xl"
            style={{ color: "var(--color-primary)" }}
          >
            ?
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">
            {question}
          </h3>

          <div className="mt-2 grid grid-cols-2 gap-3 w-full">
            <button
              onClick={onNo}
              className="h-11 rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold"
            >
              No
            </button>
            <button
              onClick={onYes}
              className="h-11 rounded-full bg-[var(--color-primary)] text-white font-semibold"
            >
              Sí
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuestionAnalyzing({
  onSelect,
  onFinish,
  durationMs = 8000, // total 0→100 (8s por defecto). 1% cada durationMs/100 ms
}) {
  const [progress, setProgress] = useState(0); // 0..100
  const [paused, setPaused] = useState(false);

  // modals
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const asked1 = useRef(false);
  const asked2 = useRef(false);

  // incremento 1% por tick
  useEffect(() => {
    if (paused) return;
    if (progress >= 100) return;

    const stepMs = durationMs / 100; // tiempo por 1%
    const id = setInterval(() => {
      setProgress((p) => Math.min(100, p + 1));
    }, stepMs);

    return () => clearInterval(id);
  }, [paused, progress, durationMs]);

  // disparo de modals en 50% y 75%
  useEffect(() => {
    if (progress >= 50 && !asked1.current) {
      asked1.current = true;
      setPaused(true);
      setModal1(true);
    } else if (progress >= 75 && !asked2.current) {
      asked2.current = true;
      setPaused(true);
      setModal2(true);
    } else if (progress >= 100) {
      const done = () => (onFinish ? onFinish() : onSelect?.());
      const t = setTimeout(done, 400);
      return () => clearTimeout(t);
    }
  }, [progress, onFinish, onSelect]);

  // barras por fase (4 tareas, 25% cada una)
  const phase = Math.floor(progress / 25); // 0..4
  const inside = (progress % 25) / 25 * 100;

  const barValues = [
    phase > 0 ? 100 : inside,                 // 0–25
    phase > 1 ? 100 : phase === 1 ? inside : 0, // 25–50
    phase > 2 ? 100 : phase === 2 ? inside : 0, // 50–75
    phase > 3 ? 100 : phase === 3 ? inside : 0, // 75–100
  ];

  const tasks = [
    "Revisando tus respuestas",
    "Evaluando tus rasgos de personalidad",
    "Analizando tus sueños y deseos",
    "Ajustando las técnicas de manifestación para ti",
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-6">
        Finalizando tu libro…
      </h2>

      <div className="space-y-6">
        {tasks.map((label, i) => (
          <LineBar key={i} label={label} value={barValues[i]} />
        ))}
      </div>

      <p className="mt-6 text-center text-xs sm:text-sm text-gray-500">
        Cada libro es 100% único, hecho a tu medida según tus sueños, metas y personalidad.
      </p>

      {/* Modal 1 */}
      <YesNoModal
        open={modal1}
        question="¿Cargas estrés o emociones del pasado?"
        onClose={() => {
          setModal1(false);
          setPaused(false);
        }}
        onYes={() => {
          // opcional: guardar algo…
          setModal1(false);
          setPaused(false);
        }}
        onNo={() => {
          setModal1(false);
          setPaused(false);
        }}
      />

      {/* Modal 2 */}
      <YesNoModal
        open={modal2}
        question="¿Sientes que has dejado pasar oportunidades?"
        onClose={() => {
          setModal2(false);
          setPaused(false);
        }}
        onYes={() => {
          setModal2(false);
          setPaused(false);
        }}
        onNo={() => {
          setModal2(false);
          setPaused(false);
        }}
      />
    </div>
  );
}
