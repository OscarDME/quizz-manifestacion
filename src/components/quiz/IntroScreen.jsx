import Image from "next/image";

// =======================================================
//  ASEGÚRATE QUE ESTA FUNCIÓN ESTÉ AQUÍ, AFUERA Y ANTES
// =======================================================
/** Resalta palabras y frases clave con el color primario */
function highlight(text) {
  if (!text) return "";
  const terms = [
    // Palabras clave actualizadas para la nueva promesa
    "Atracción Cósmica",
    "3 minutos",
    "puntaje",
    "video-análisis GRATIS",
    "GRATIS",
    "Nivel de Amor",
    "errores",
  ];
  let html = text;
  terms.forEach((t) => {
    // Escapa caracteres especiales de regex en el término de búsqueda
    const escapedTerm = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Crea la RegExp (case-insensitive, global)
    const re = new RegExp(`(${escapedTerm})`, "gi");
    // Reemplaza en el HTML
    html = html.replace(
      re,
      `<span class="text-[var(--color-primary)] underline underline-offset-4 decoration-[var(--color-primary)]/60">$1</span>`
    );
  });
  return html;
}
// =======================================================

export default function IntroScreen({
  question,
  subtitle,
  lead,
  pains = [],
  pitch,
  promise,
  author,
  legal,
  disclaimer,
  cta,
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

        {subtitle ? (
          <p className="mt-3 text-base md:text-lg text-gray-700">{subtitle}</p>
        ) : null}

        {/* --- AQUÍ SE LLAMA highlight --- */}
        {lead ? (
          <p
            className="mt-4 text-lg md:text-xl font-semibold"
            dangerouslySetInnerHTML={{ __html: highlight(lead) }}
          />
        ) : null}

        <div className="mt-6 flex justify-center">
          <Image
            src="/hero.webp"
            alt="Ilustración romántica"
            width={360}
            height={360}
            className="rounded-2xl shadow-sm"
            priority
          />
        </div>
      </section>

      {/* Body */}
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
                  {/* --- AQUÍ SE LLAMA highlight --- */}
                  <span dangerouslySetInnerHTML={{ __html: highlight(item) }} />
                </li>
              ))}
            </ul>
          ) : null}

          {/* Pitch / Promise */}
           {pitch ? (
            // {/* --- AQUÍ SE LLAMA highlight --- */}
            <p
              className="mt-4 text-base md:text-[17px]"
              dangerouslySetInnerHTML={{ __html: highlight(pitch) }}
            />
          ) : null}
          {promise ? (
             // {/* --- AQUÍ SE LLAMA highlight --- */}
            <p
              className="mt-2 text-base md:text-[17px]"
              dangerouslySetInnerHTML={{ __html: highlight(promise) }}
            />
          ) : null}


          {/* Autor + Legal con Foto */}
          {author || legal ? (
            <div className="mt-5 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-primary)]/5 p-4">
              {author ? (
                <div className="flex items-center gap-3">
                  <Image
                    src="/ana-herrera.webp" // CAMBIA ESTO si tu imagen se llama diferente
                    alt="Anna Herrera"
                    width={40}
                    height={40}
                    className="rounded-full object-cover flex-shrink-0 ring-1 ring-[var(--color-primary)]/20"
                  />
                  <p className="text-sm md:text-[15px] flex-grow">
                    <span className="font-semibold">{author.split(":")[0]}:</span>{" "}
                    {author.split(":").slice(1).join(":").trim()}
                  </p>
                </div>
              ) : null}
              {legal ? (
                <p className={`text-xs md:text-[13px] text-gray-600 ${author ? 'mt-2 pt-2 border-t border-[var(--color-primary)]/10' : ''}`}>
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
              {/* --- AQUÍ SE LLAMA highlight --- */}
              <span dangerouslySetInnerHTML={{ __html: highlight("3 minutos") }}/>
              ).
            </li>
            <li>
              <strong>3)</strong> Recibe tu{" "}
               {/* --- AQUÍ SE LLAMA highlight --- */}
              <span dangerouslySetInnerHTML={{ __html: highlight("puntaje") }}/>
              {" "}+ tu{" "}
               {/* --- AQUÍ SE LLAMA highlight --- */}
              <span dangerouslySetInnerHTML={{ __html: highlight("video-análisis GRATIS") }}/>
              {" "}para saber qué hacer ahora.
            </li>
          </ol>
        </div>

        {/* Disclaimer y CTA */}
         {disclaimer ? (
          <p className="text-xs text-gray-500 italic">{disclaimer}</p>
        ) : null}
        <div className="flex items-center justify-center pb-8"> {/* Añadido padding bottom */}
          {cta ? (
            cta
          ) : (
            <div className="text-sm text-gray-500">
              (Agrega el botón de inicio desde el wrapper)
            </div>
          )}
        </div>
      </section>
    </div>
  );
}