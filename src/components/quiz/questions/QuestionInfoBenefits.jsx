"use client";
import Image from "next/image";
import { CheckBadge } from "@/components/quiz/ui/CheckBadge";

export function QuestionInfoBenefits({
  imageSrc = "/intro/info-3.webp",
  imageAlt = "Beneficios de tu libro",
  headline,          // HTML permitido (usa <strong> para resaltar)
  bullets = [],      // array de strings o HTML
  ctaLabel = "Continuar",
  onSelect,
}) {
  return (
    <div className="px-4">
      {/* Usa el card principal del layout (sin doble contorno) */}
      <div className="max-w-md mx-auto">
        {/* Imagen */}
        <div className="rounded-2xl overflow-hidden border border-gray-200">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={800}
            height={600}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* Título con parte en color primario (via HTML) */}
        {headline && (
          <h2
            className="mt-4 text-[22px] md:text-2xl font-extrabold leading-snug"
            dangerouslySetInnerHTML={{ __html: headline }}
          />
        )}

        {/* Bullets */}
        {bullets?.length > 0 && (
          <ul className="mt-3 space-y-3">
            {bullets.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-[15px] text-gray-800">
                <CheckBadge size={22} />
                <span dangerouslySetInnerHTML={{ __html: t }} />
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        <button
          onClick={onSelect}
          className="mt-5 w-full py-4 rounded-full font-semibold text-white
                     bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90
                     shadow-md hover:shadow-lg transition active:scale-[0.98]"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
