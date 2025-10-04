"use client";

import Image from "next/image";

export function IntroScreen({
  onStart,          // ahora recibe optionId
  question,
  subtitle,
  options,
  disclaimer,
  selected,         // <- id previamente elegido (p.ej. "intro_age")
}) {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen text-center px-6 bg-white py-8">
      <h1 className="text-2xl md:text-3xl font-extrabold mb-2">{question}</h1>
      {subtitle && <p className="text-gray-600 mb-6">{subtitle}</p>}

      {/* 2x2 incluso en móvil */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {options.map((opt) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onStart && onStart(opt.id)}  // <- enviamos el id
              className={`
                group relative overflow-hidden rounded-2xl
                text-left focus:outline-none
                transform transition-transform duration-200 ease-out
                hover:scale-110 hover:z-10 will-change-transform
                border ${isSel ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]" : "border-violet-200"}
              `}
            >
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src={opt.image}
                  alt={opt.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 300px"
                />
              </div>

              <div className={`flex items-center justify-between px-3 py-2 text-white
                               ${isSel ? "bg-[var(--color-primary)]" : "bg-[var(--color-primary)]"}`}>
                <span className="text-sm font-semibold">{opt.label}</span>

                {/* Palomita cuando está seleccionado */}
                <span className={`w-5 h-5 rounded-full border-2 border-white/80 flex items-center justify-center`}>
                  {isSel ? "✓" : ""}
                </span>
              </div>
            </button>
          );
        })}
      </div>
{/* 
      {disclaimer && (
        <p className="text-sm text-red-500 italic mt-6 max-w-md">{disclaimer}</p>
      )} */}
    </div>
  );
}
