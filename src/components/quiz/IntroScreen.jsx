import Image from "next/image";

/** Resalta palabras y frases clave con el color primario */
function highlight(text) {
  if (!text) return "";
  const terms = [
    "Dile lo correcto",
    "Atracción Cósmica",
    "3 minutos",
    "puntaje",
    "Guía de Respuestas",
    "frases exactas",
    "signo",
    "GRATIS",
    "hoy",
  ];
  let html = text;
  terms.forEach((t) => {
    const re = new RegExp(
      `(${t.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")})`,
      "gi"
    );
    html = html.replace(
      re,
      `<span class="text-[var(--color-primary)] underline underline-offset-4 decoration-[var(--color-primary)]/60">$1</span>`
    );
  });
  return html;
}

export default function IntroScreen({
  question,
  subtitle,
  lead,
  pains = [],
  pitch,
  promise,
  quickWin,
  author,
  legal,
  disclaimer,
  logo,
  cta, // 👈 React node (lo inyecta el wrapper cliente)
}) {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center">
      {/* Hero */}
      <section className="w-full max-w-4xl px-6 pt-4 text-center">
        <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight animate-fadeIn">
          <span className="bg-gradient-to-b from-[var(--color-primary)]/90 to-[var(--color-primary)]/60 bg-clip-text text-transparent">
            {question}
          </span>
        </h1>
         {/* Imagen debajo del título */}

        {subtitle ? (
          <p className="mt-3 text-base md:text-lg text-gray-700">{subtitle}</p>
        ) : null}

        {lead ? (
          <p
            className="mt-4 text-lg md:text-xl font-semibold"
            dangerouslySetInnerHTML={{ __html: highlight(lead) }}
          />
        ) : null}

        <div className="mt-6 flex justify-center">
          <Image
            src="/hero.png"        // ubicado en /public/logo.png
            alt="Ilustración romántica"
            width={360}
            height={360}
            className="rounded-2xl shadow-sm"
            priority
          />
        </div>
      </section>

      {/* Body: UNA SOLA COLUMNA EN TODAS LAS RESOLUCIONES */}
      <section className="w-full max-w-2xl px-6 mt-6 flex flex-col gap-6">
        {/* Bloque de copy */}
        <div className="rounded-3xl border border-violet-200 p-5 md:p-6 shadow-sm bg-white/80 backdrop-blur">
          {/* Bullets de dolor/preguntas */}
          {pains.length ? (
            <ul className="space-y-2 text-gray-800">
              {pains.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[var(--color-primary)] text-xs">
                    ?
                  </span>
                  <span dangerouslySetInnerHTML={{ __html: highlight(item) }} />
                </li>
              ))}
            </ul>
          ) : null}

          {/* Pitch / Promise / QuickWin */}
          {pitch ? (
            <p
              className="mt-4 text-base md:text-[17px]"
              dangerouslySetInnerHTML={{ __html: highlight(pitch) }}
            />
          ) : null}
          {promise ? (
            <p
              className="mt-2 text-base md:text-[17px]"
              dangerouslySetInnerHTML={{ __html: highlight(promise) }}
            />
          ) : null}
          {quickWin ? (
            <p
              className="mt-2 text-base md:text-[17px] font-semibold"
              dangerouslySetInnerHTML={{ __html: highlight(quickWin) }}
            />
          ) : null}

          {/* Autor + Legal */}
          {author || legal ? (
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-primary)]/5 p-4">
              {author ? (
                <p className="text-sm md:text-[15px]">
                  <span className="font-semibold">{author.split(":")[0]}:</span>{" "}
                  {author.split(":").slice(1).join(":").trim()}
                </p>
              ) : null}
              {legal ? (
                <p className="text-xs md:text-[13px] text-gray-600 mt-1">
                  {legal}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* ¿Cómo funciona? */}
        <div className="rounded-3xl border border-violet-200 p-5 md:p-6 bg-white shadow-sm">
          <h3 className="text-lg font-extrabold">
            <span className="text-[var(--color-primary)]">¿Cómo</span> funciona?
          </h3>
          <ol className="mt-3 space-y-2 text-sm md:text-[15px] text-gray-800">
            <li>
              <strong>1)</strong> Haz clic en <em>Comenzar</em>.
            </li>
            <li>
              <strong>2)</strong> Responde 20 preguntas (≈{" "}
              <span className="text-[var(--color-primary)] font-semibold">
                3 minutos
              </span>
              ).
            </li>
            <li>
              <strong>3)</strong> Recibe tu{" "}
              <span className="text-[var(--color-primary)] font-semibold">
                puntaje
              </span>{" "}
              +{" "}
              <span className="text-[var(--color-primary)] font-semibold">
                Guía de Respuestas
              </span>{" "}
              con frases exactas para usar hoy.
            </li>
          </ol>
        </div>

        {disclaimer ? (
          <p className="text-xs text-gray-500 italic">{disclaimer}</p>
        ) : null}

        {/* CTA (inyectado por el wrapper cliente) */}
        <div className="flex items-center justify-center">
          {cta ? (
            cta
          ) : (
            <div className="text-sm text-gray-500">
              {/* fallback sin interactividad */}
              (Agrega el botón de inicio desde el wrapper)
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
