// components/quiz/questions/QuestionInfo.jsx
"use client";
import Image from "next/image";
import { CheckBadge } from "@/components/quiz/ui/CheckBadge";

export function QuestionInfo({
  imageSrc = "/intro/info-1.webp",
  imageAlt = "Tu Código de Manifestación",
  headline,          // HTML permitido (<strong> etc.)
  body,              // HTML permitido
  bullets = [],      // opcional
  onSelect,
  ctaLabel = "Continuar",
}) {
  return (
    <div className="w-full">
      {/* Imagen sin borde, solo esquinas redondeadas */}
      <div className="rounded-2xl overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={800}
          height={600}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* Título */}
      {headline && (
        <h2
          className="mt-4 text-[22px] md:text-2xl font-extrabold leading-snug"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {/* Cuerpo */}
      {body && (
        <div
          className="mt-2 text-sm md:text-[15px] text-gray-800 leading-relaxed space-y-3"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      )}

      {/* Bullets (opcional) */}
      {bullets?.length > 0 && (
        <ul className="mt-3 space-y-2">
          {bullets.map((t, i) => (
            <li key={i} className="flex items-start gap-3 text-[15px] text-gray-800">
              <CheckBadge size={22} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      )}

      {/* CTA */}
      <button
        onClick={onSelect}
        className="mt-5 w-full py-4 rounded-full font-semibold text-white
                   bg-[var(--color-primary)] hover:bg-[color:var(--color-primary)]/90
                   shadow-md hover:shadow-lg transition active:scale-[0.98]"
      >
        {ctaLabel}
      </button>
    </div>
  );
}
