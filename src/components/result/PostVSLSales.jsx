"use client";

import CTAButton from "../common/CTAButton";

export default function PostVSLSales({
  productImageSrc = "/product-mockup.png", // opcional
  onCTA,
  priceUSD = 9.9,
  regularUSD = 47, // 👈 precio “de antes” que pediste
}) {
  return (
    <section className="mt-10 space-y-8">
      {/* HEADLINE + SUBCOPY */}
      <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 shadow-xl">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-pink-50 via-fuchsia-50 to-violet-50 opacity-80" />
        <div className="relative p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-pink-700 ring-1 ring-pink-200">
              🔥 Oferta única (post-VSL)
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold text-fuchsia-700 ring-1 ring-fuchsia-200">
              ⏳ Cierra al salir de esta página
            </span>
          </div>

          <h2 className="text-center text-2xl md:text-3xl font-extrabold leading-tight text-gray-900">
            ¡Listo, amiga! <span className="text-fuchsia-700">Esta es tu única oportunidad.</span>
          </h2>

          <p className="mt-3 text-center text-gray-800 max-w-2xl mx-auto">
            Como viste en el video, tu puntaje bajo es un foco rojo. Pero <b>NO es tu culpa</b>.
            Es hora de dejar de adivinar y usar las <b>“frases mágicas”</b> que <b>SÍ</b> funcionan.
          </p>

          <p className="mt-2 text-center text-gray-800">
            <b>Obtén Acceso Inmediato</b> al <b>Video-Programa COMPLETO</b> (personalizado para su signo) + <b>4 Bonos Exclusivos</b>
          </p>
        </div>
      </div>

      {/* LO QUE RECIBES HOY */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center">
          Esto es <span className="text-fuchsia-700">TODO</span> lo que recibes hoy:
        </h3>

        <ul className="mt-5 space-y-3">
          <li className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">✔️</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>EL VIDEO-PROGRAMA:</b> “El Código de Atracción: 100 Frases Mágicas”
              <span className="text-gray-500"> (Valor $47 USD)</span><br />
              Acceso inmediato al programa privado donde yo, <b>Anna Herrera</b>, te guío en video. Te explico las
              100 frases exactas (<i>cómo</i>, <i>cuándo</i> y <i>por qué</i> usarlas) para enamorarlo.
            </p>
          </li>

          <li className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">✔️</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 1:</b> Las 3 Video-Clases “Atracción Magnética”
              <span className="text-gray-500"> (Valor $27 USD)</span><br />
              Aprende a proyectar visualmente esa confianza y ese vibe que lo obsesiona.
            </p>
          </li>

          <li className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">✔️</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 2:</b> El Video-Entrenamiento “30 Secretos de Amor”
              <span className="text-gray-500"> (Valor $17 USD)</span><br />
              Te revelo en cámara 30 hábitos súper simples para que te vea como única e irremplazable.
            </p>
          </li>

          <li className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">✔️</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 3:</b> La Masterclass “Mercurio y Venus”
              <span className="text-gray-500"> (Valor $27 USD)</span><br />
              Tu atajo en video para entender <i>cómo piensa él</i> (Mercurio) y <i>qué necesita de verdad para amar</i> (Venus).
            </p>
          </li>

          <li className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-3">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-200">✔️</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 4:</b> El Video-Guía “Descifrando sus Señales”
              <span className="text-gray-500"> (Valor $17 USD)</span><br />
              ¡La clave del quiz! Te explico en cámara el significado oculto detrás de sus acciones
              (como cuando tarda en contestar) para que dejes de adivinar y sepas <b>qué hacer</b>.
            </p>
          </li>
        </ul>

        {/* Imagen del producto opcional */}
        {productImageSrc && (
          <div className="mt-6 max-w-md mx-auto">
            <img
              src={productImageSrc}
              alt="Mockup del programa"
              className="w-full rounded-2xl object-cover shadow-md ring-1 ring-gray-200"
            />
          </div>
        )}

        {/* PRECIO + CTA */}
        <div className="mt-6 flex flex-col items-center">
          <div className="rounded-2xl border border-gray-100 bg-white p-4 w-full md:w-auto text-center">
            <div className="text-xs text-gray-500">Precio regular</div>
            <div className="text-sm line-through font-semibold text-gray-400">
              ${Number(regularUSD).toFixed(0)} USD
            </div>

            <div className="mt-1 text-3xl md:text-4xl font-black tracking-tight">
              ${Number(priceUSD).toFixed(2)} <span className="text-sm font-semibold text-gray-500">USD</span>
            </div>

            <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
              🔒 Pago único · Acceso inmediato de por vida
            </div>
          </div>

          <div className="mt-5 w-full md:w-auto">
            <CTAButton
              label="SÍ, ¡QUIERO EL CÓDIGO AHORA POR SOLO $9.90!"
              onClick={onCTA}
            />
          </div>

          <p className="mt-2 text-[12px] text-gray-500">
            (Acceso inmediato al Video-Programa + 4 Bonos)
          </p>
        </div>
      </div>

      {/* GARANTÍA */}
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-5 md:p-6">
        <div className="flex items-start gap-3">
          <div className="mt-1 text-2xl">🛡️</div>
          <div>
            <h4 className="text-lg md:text-xl font-extrabold text-emerald-800">
              Tu Garantía “Cero Riesgo” de 30 Días
            </h4>
            <p className="mt-1 text-gray-800">
              Amiga, es súper simple: tienes 30 días enteritos para probar todo. Si no sientes que él
              empieza a buscarte más, si no sientes la conexión más profunda, o si simplemente no te encanta,
              me mandas un email y te devuelvo tus <b>$9.90</b>. <b>Sin preguntas, sin letras chiquitas.</b> El riesgo es CERO.
            </p>
          </div>
        </div>
      </div>

      {/* FORK (OPCIÓN 1 / OPCIÓN 2) */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
        <h4 className="text-xl font-extrabold text-center text-gray-900">
          Ya viste tu puntaje. Ahora tienes dos caminos:
        </h4>

        <div className="mt-6 grid grid-cols-1 gap-4">
          {/* Opción 1 */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
            <div className="text-[12px] font-bold text-gray-600 uppercase tracking-wide">Opción 1: El Sufrimiento</div>
            <ul className="mt-2 space-y-1 text-gray-800 text-[15px]">
              <li>• Cierras esta página y te quedas atorada con la frustración de ese puntaje bajo.</li>
              <li>• Sigues cometiendo los mismos errores, pasando noches de ansiedad.</li>
              <li>• Sientes cómo él se vuelve más distante… hasta que un día, se va.</li>
            </ul>
          </div>

          {/* Opción 2 */}
          <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50 p-4">
            <div className="text-[12px] font-bold text-fuchsia-700 uppercase tracking-wide">Opción 2: La Relación de tus Sueños</div>
            <ul className="mt-2 space-y-1 text-gray-900 text-[15px]">
              <li>• Decides tomar el control.</li>
              <li>• Inviertes menos de 10 dólares (sin riesgo) y obtienes el mapa exacto para arreglarlo.</li>
              <li>• Empiezas a construir la conexión que sabes que mereces con el hombre de tus sueños.</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 text-center">
          <CTAButton
            label="¡SÍ, QUIERO ARREGLAR MI PUNTAJE AHORA! — $9.90"
            onClick={onCTA}
          />
          <p className="mt-2 text-[12px] text-gray-500">
            Esta oferta de $9.90 no está en ningún otro lado y desaparece si cierras esta página.
          </p>
        </div>
      </div>

      {/* TRUST LINE */}
      <div className="text-center text-[12px] md:text-sm text-gray-600">
        Pago seguro · Privacidad · Soporte al cliente
      </div>
    </section>
  );
}
