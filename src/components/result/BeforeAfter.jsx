"use client";

import CTAButton from "../common/CTAButton";

const DEFAULT_CASE_IMAGES = [
  { src: "/cases/case1.jpg", alt: "Antes/Después — Caso 1" },
  { src: "/cases/case2.jpg", alt: "Antes/Después — Caso 2" },
  { src: "/cases/case3.jpg", alt: "Antes/Después — Caso 3" },
];

// Convierte "Antes: X / Después: Y" → { before: X, after: Y }
function parseLine(line = "") {
  const parts = line.split("/ Después:");
  const before = parts[0]?.replace(/^Antes:\s*/i, "").trim();
  const after = parts[1]?.trim();
  return { before, after };
}

function deriveCasesFromLines(lines = []) {
  const top3 = lines.slice(0, 3);
  return top3.map((line, i) => {
    const { before, after } = parseLine(line);
    const img = DEFAULT_CASE_IMAGES[i] || DEFAULT_CASE_IMAGES[0];
    return {
      imageSrc: img.src,
      imageAlt: img.alt,
      title: ["Chats", "Citas", "Compromiso"][i] || `Caso ${i + 1}`,
      before,
      after,
    };
  });
}

export default function BeforeAfter({
  cases = [],          // [{ imageSrc, imageAlt, title, before, after }]
  lines = [],          // fallback: ["Antes: ... / Después: ...", ...]
  ctaLabel,
  onCTA,
}) {
  const data = cases?.length ? cases.slice(0, 3) : deriveCasesFromLines(lines);
  if (!data.length) return null;

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">
          Antes / Después
        </h3>
      </div>

      {/* Siempre apilado (1 columna) */}
      <div className="grid grid-cols-1 gap-5">
        {data.map((item, i) => (
          <article
            key={i}
            className="group relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Imagen */}
            <figure className="relative">
              <img
                src={item.imageSrc}
                alt={item.imageAlt || item.title || "Caso"}
                className="h-56 w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/0 via-black/0 to-white/30" />
              <figcaption className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-gray-800 ring-1 ring-white/70 backdrop-blur">
                <span className="inline-block h-2 w-2 rounded-full bg-violet-600" />
                {item.title || `Caso ${i + 1}`}
              </figcaption>
            </figure>

            {/* Contenido */}
            <div className="p-4 md:p-5">
              {/* Chips */}
              <div className="flex items-center gap-2 mb-3">
                <span className="rounded-full bg-rose-50 text-rose-700 ring-1 ring-rose-200 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide">
                  Antes
                </span>
                <span className="rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide">
                  Después
                </span>
              </div>

              {/* Texto Antes / Después */}
              <div className="space-y-3">
                <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-3">
                  <p className="text-[13px] leading-relaxed text-rose-900">
                    {item.before || "—"}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3">
                  <p className="text-[13px] leading-relaxed text-emerald-900 font-semibold">
                    {item.after || "—"}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-6 text-center">
        <CTAButton
          label={ctaLabel || "Quiero esos cambios — $9.90"}
          onClick={onCTA}
        />
        <p className="mt-2 text-[11px] text-gray-500">
          Acceso inmediato · Garantía 60 días
        </p>
      </div>
    </section>
  );
}
