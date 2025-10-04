export function QuestionInfo({
  headline,
  subheadline,
  image,
  body,       // lo usaremos como “aviso” en la caja verde
  onSelect,
  ctaLabel,
}) {
  return (
    <div className="text-center max-w-md mx-auto px-4">
      {/* Headline */}
      {headline && (
        <h2
          className="text-[22px] md:text-2xl font-extrabold mb-2 leading-snug"
          // permite spans con color/underline desde el copy
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {/* Subheadline pequeña y semibold */}
      {subheadline && (
        <p
          className="text-sm md:text-base text-gray-700 font-semibold mb-4"
          dangerouslySetInnerHTML={{ __html: subheadline }}
        />
      )}

      {/* Imagen grande redondeada */}
      {image && (
        <img
          src={image}
          alt="intro"
          className="w-full aspect-square object-cover rounded-3xl mx-auto mb-4"
        />
      )}

      {/* Caja verde clara de aviso */}
      {body && (
        <div className="bg-[var(--color-secondary)]/40 border border-[var(--color-secondary)] text-gray-800 rounded-2xl px-4 py-3 mb-5 text-left">
          <p
            className="text-sm"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </div>
      )}

      {/* Botón morado full width */}
      <button
        onClick={onSelect}
        className="w-full py-4 rounded-full font-semibold text-white
                   bg-[var(--color-primary)] hover:opacity-95 active:scale-[0.98]
                   transition-all"
      >
        {ctaLabel || "Continuar"}
      </button>
    </div>
  );
}
