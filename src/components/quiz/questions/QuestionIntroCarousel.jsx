"use client";
import Image from "next/image";

export function QuestionIntroCarousel({
  question,
  subtitle,
  images = [],
  onSelect,
  selected,
}) {
  const handle = (id) => onSelect && onSelect(id);

  return (
    <div className="text-center">
      {/* Carrusel infinito */}
      <div className="overflow-hidden">
        <div className="marquee-row mt-1">
          <div className="marquee-track">
            {images.concat(images).map((src, i) => (
              <div
                key={`m-${i}-${src}`}
                className="shrink-0 rounded-2xl overflow-hidden border border-gray-100 bg-white shadow-sm"
                style={{
                  width: i % 5 === 0 ? 84 : i % 5 === 1 ? 72 : i % 5 === 2 ? 64 : i % 5 === 3 ? 92 : 76,
                  height: i % 5 === 0 ? 84 : i % 5 === 1 ? 72 : i % 5 === 2 ? 64 : i % 5 === 3 ? 92 : 76,
                }}
              >
                <Image
                  src={src}
                  alt="preview"
                  width={200}
                  height={200}
                  className="h-full w-full object-cover"
                  priority={i < 10}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Titulares */}
      <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mt-5">
        {question}
      </h2>
      {subtitle ? (
        <p className="text-gray-700 mt-2 md:text-lg">{subtitle}</p>
      ) : null}

      {/* Botones de género */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          onClick={() => handle("masculino")}
          className={`px-6 py-3 rounded-full text-white font-semibold shadow-sm active:scale-[0.98] transition
            bg-[var(--color-primary)] hover:bg-[color:var(--color-primary)]/90`}
          aria-pressed={selected === "masculino"}
        >
          Masculino
        </button>

        <button
          onClick={() => handle("femenino")}
          className={`px-6 py-3 rounded-full text-white font-semibold shadow-sm active:scale-[0.98] transition
            bg-[var(--color-secondary)] hover:bg-[color:var(--color-secondary)]/90`}
          aria-pressed={selected === "femenino"}
        >
          Femenino
        </button>
      </div>

      <div className="mt-3">
        <button
          onClick={() => handle("otro")}
          className={`px-6 py-3 rounded-full font-semibold active:scale-[0.98] transition
            border-2 text-[var(--color-primary)] border-[var(--color-primary)]
            hover:bg-[var(--color-primary)]/5`}
          aria-pressed={selected === "otro"}
        >
          Otro
        </button>
      </div>

      {/* Estilos del carrusel */}
      <style jsx global>{`
        .marquee-row {
          mask-image: linear-gradient(
            to right,
            transparent,
            black 6%,
            black 94%,
            transparent
          );
        }
        .marquee-track {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 6px 8px;
          animation: marquee-slide 28s linear infinite;
          will-change: transform;
        }
        @keyframes marquee-slide {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (min-width: 768px) {
          .marquee-track { animation-duration: 32s; gap: 12px; }
        }
      `}</style>
    </div>
  );
}
