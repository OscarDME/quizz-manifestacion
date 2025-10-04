"use client";

export default function ResultSuccessStories({ stories }) {
  if (!stories) return null;
  const { title, subtitle, items = [] } = stories;

  return (
    <section className="w-full max-w-3xl mx-auto text-center">
      <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[13px] md:text-sm text-gray-600 mt-1">{subtitle}</p>
      )}

      <div className="mt-5 space-y-6">
        {items.slice(0, 3).map((it, i) => {
          // ✅ una sola imagen (si no viene, hacemos fallback por si aún tuvieras before/after)
          const imgSrc = it.image || it.combined || it.before || it.after;

          return (
            <article
              key={i}
              className="rounded-2xl border border-gray-200 shadow-sm bg-white p-2"
            >
              {/* Pill morada con el nombre */}
              <div className="inline-block bg-[var(--color-primary)] text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                {it.name}
              </div>

              {/* Imagen única antes/después */}
              <div className="rounded-xl overflow-hidden">
                <img
                  src={imgSrc}
                  alt={it.name}
                  className="w-full h-[260px] md:h-[320px] object-cover"
                />
              </div>

              {/* Línea “Perdió X kg…” */}
              <p className="mt-2 text-sm md:text-[15px]">
                Perdió{" "}
                <span className="font-extrabold text-[var(--color-primary)]">
                  {it.highlightKg}kg
                </span>{" "}
                en apenas {it.period}.
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
