"use client";

import CTAButton from "../common/CTAButton";

export default function PostVSLSales({
  productImageSrc = "/product-mockup.webp", // opcional
  onCTA,
  priceUSD = 9.9,
  regularUSD = 47, // 👈 ESTE es el precio regular TOTAL que mencionas en el VSL
}) {
  // --- Quitamos el cálculo de valor total individual ---
  // const valorPrograma = 47;
  // const valorBono1 = 27;
  // ... etc ...
  // const valorTotal = ...; 

  return (
    <section className="mt-10 space-y-8">
      {/* HEADLINE + SUBCOPY */}
      {/* ... (código sin cambios) ... */}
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
            ¡Listo, amiga!{" "}
            <span className="text-fuchsia-700">Esta es tu única oportunidad.</span>
          </h2>

          <p className="mt-3 text-center text-gray-800 max-w-2xl mx-auto">
            Como viste en el video, tu puntaje bajo es un foco rojo. Pero{" "}
            <b>NO es tu culpa</b>. Es hora de dejar de adivinar y usar las{" "}
            <b>“frases mágicas”</b> que <b>SÍ</b> funcionan.
          </p>

          <p className="mt-2 text-center text-gray-800">
            <b>Obtén Acceso Inmediato</b> al <b>Video-Programa COMPLETO</b>{" "}
            (personalizado para su signo) + <b>4 Bonos Exclusivos</b>
          </p>
        </div>
      </div>
      {/* --- INICIO SECCIÓN "LO QUE RECIBES" CORREGIDA --- */}
      <div className="rounded-3xl border border-gray-200 bg-gradient-to-b from-white to-fuchsia-50/60 p-6 md:p-8 shadow-sm">
        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center">
          <span className="bg-gradient-to-r from-fuchsia-700 to-pink-700 bg-clip-text text-transparent">
            Esto es TODO lo que recibes hoy:
          </span>
        </h3>

        {/* --- CAMBIO: Lista SIN valores individuales --- */}
        <ul className="mt-5 space-y-0 divide-y divide-fuchsia-100">

          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">✓</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>EL VIDEO-PROGRAMA:</b> “El Código de Atracción: 100 Frases Mágicas”
              {/* QUITADO EL VALOR INDIVIDUAL */}
              <br />
              Acceso inmediato al programa privado donde yo, <b>Anna Herrera</b>,
              te guío en video. Te explico las 100 frases exactas (<i>cómo</i>,{" "}
              <i>cuándo</i> y <i>por qué</i> usarlas) para enamorarlo.
            </p>
          </li>

          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">✓</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 1 (GRATIS HOY):</b> Las 3 Video-Clases “Atracción Magnética”
              {/* QUITADO EL VALOR INDIVIDUAL */}
              <br />
              Aprende a proyectar visualmente esa confianza y ese vibe que lo
              obsesiona.
            </p>
          </li>

          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">✓</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 2 (GRATIS HOY):</b> El Video-Entrenamiento “30 Secretos de Amor”
               {/* QUITADO EL VALOR INDIVIDUAL */}
              <br />
              Te revelo en cámara 30 hábitos súper simples para que te vea como
              única e irremplazable.
            </p>
          </li>

          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">✓</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 3 (GRATIS HOY):</b> La Masterclass “Mercurio y Venus”
               {/* QUITADO EL VALOR INDIVIDUAL */}
              <br />
              Tu atajo en video para entender <i>cómo piensa él</i> (Mercurio) y{" "}
              <i>qué necesita de verdad para amar</i> (Venus).
            </p>
          </li>

          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">✓</span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 4 (GRATIS HOY):</b> El Video-Guía “Descifrando sus Señales”
               {/* QUITADO EL VALOR INDIVIDUAL */}
              <br />
              ¡La clave del quiz! Te explico en cámara el significado oculto
              detrás de sus acciones (como cuando tarda en contestar) para que
              dejes de adivinar y sepas <b>qué hacer</b>.
            </p>
          </li>
        </ul>

        {/* --- INICIO NUEVA SECCIÓN SOPORTE WHATSAPP --- */}
        <div className="mt-6 border-t border-fuchsia-100 pt-0 text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.03-3.59A7.001 7.001 0 011 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" /></svg> {/* Icono de Chat */}
              ¡ADEMÁS! Recibes Soporte VIP 24/7 por WhatsApp
            </p>
        </div>
        {/* --- FIN NUEVA SECCIÓN SOPORTE WHATSAPP --- */}
        {/* --- FIN CORRECCIÓN LISTA --- */}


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

        {/* --- INICIO SECCIÓN PRECIO CORREGIDA --- */}
        <div className="mt-8 flex flex-col items-center">
          <div className="rounded-2xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-5 w-full md:w-auto text-center shadow-lg">

            {/* --- CAMBIO: Mostrando el anclaje de $47 --- */}
            <div className="text-sm text-gray-500">Precio Regular (Programa + Bonos):</div>
            <div className="text-lg line-through font-semibold text-gray-400">
              ${Number(regularUSD).toFixed(2)} USD {/* Usa la prop regularUSD */}
            </div>

            <div className="text-base font-bold text-fuchsia-700 mt-3">Tu Precio Súper Especial HOY:</div>

            <div className="mt-1 text-5xl md:text-6xl font-black tracking-tight text-gray-900">
              ${Number(priceUSD).toFixed(2)}{" "}
              <span className="text-lg font-semibold text-gray-500 align-baseline">USD</span>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
              🔒 Pago único · Acceso inmediato de por vida
            </div>
          </div>

          <div className="mt-5 w-full md:w-auto">
            <CTAButton
              label={`SÍ, ¡QUIERO ACCESO INMEDIATO POR SOLO $${Number(priceUSD).toFixed(2)}!`}
              onClick={onCTA}
            />
          </div>

          <p className="mt-2 text-[12px] text-gray-500">
            Acceso inmediato al Video-Programa + 4 Bonos de Regalo
          </p>
        </div>
         {/* --- FIN SECCIÓN PRECIO CORREGIDA --- */}
      </div>

      {/* GARANTÍA */}
      {/* ... (código sin cambios) ... */}
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-5 md:p-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
          <div className="flex-shrink-0">
            <img
              src="/garantia-30d.webp"
              alt="Garantía de 30 días"
              className="w-20 h-20 md:w-24 md:h-24 object-contain"
            />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-lg md:text-xl font-extrabold text-emerald-800">
              Tu Garantía “Cero Riesgo” de 30 Días
            </h4>
            <p className="mt-1 text-gray-800 text-[15px] leading-relaxed">
              Amiga, es súper simple: tienes 30 días enteritos para probar todo.
              Si no sientes que él empieza a buscarte más, si no sientes la
              conexión más profunda, o si simplemente no te encanta, me mandas un
              email y te devuelvo tus <b>$9.90</b>.{" "}
              <b>Sin preguntas, sin letras chiquitas.</b> El riesgo es CERO.
            </p>
          </div>
        </div>
      </div>

      {/* FORK (OPCIÓN 1 / OPCIÓN 2) */}
      {/* ... (código sin cambios) ... */}
        <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
        <h4 className="text-3xl font-extrabold text-center text-gray-900">
          Ya viste tu puntaje. Ahora tienes dos caminos:
        </h4>

        <div className="mt-6 grid grid-cols-1 gap-6">

          {/* Opción 1 - Con imagen de sufrimiento */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5 md:p-6 flex flex-col items-center text-center">
            <div className="w-full max-w-sm">
              <img
                src="/sufrimiento.webp"
                alt="Mujer triste o estresada"
                className="w-full h-48 object-cover rounded-xl shadow-md ring-1 ring-gray-100"
              />
            </div>
            <div className="mt-4">
              <div className="text-[13px] font-bold text-gray-700 uppercase tracking-wide">
                Opción 1: El Sufrimiento
              </div>
              <ul className="mt-2 space-y-1 text-gray-800 text-[15px] list-disc list-inside">
                <li>Cierras esta página y te quedas atorada con la frustración de ese puntaje bajo.</li>
                <li>Sigues cometiendo los mismos errores, pasando noches de ansiedad.</li>
                <li>Sientes cómo él se vuelve más distante… hasta que un día, se va.</li>
              </ul>
            </div>
          </div>

          {/* Opción 2 - Con imagen de relación de ensueño */}
          <div className="rounded-2xl border-2 border-fuchsia-300 bg-fuchsia-50 p-5 md:p-6 shadow-md flex flex-col items-center text-center">
            <div className="w-full max-w-sm">
              <img
                src="/relacion-suenos.webp"
                alt="Pareja feliz y enamorada"
                className="w-full h-48 object-cover rounded-xl shadow-md ring-1 ring-fuchsia-200"
              />
            </div>
            <div className="mt-4">
              <div className="text-[13px] font-bold text-fuchsia-700 uppercase tracking-wide">
                Opción 2: La Relación de tus Sueños
              </div>
              <ul className="mt-2 space-y-1 text-gray-900 text-[15px] list-disc list-inside">
                <li>Decides tomar el control HOY.</li>
                <li>Inviertes menos de 10 dólares (sin riesgo) y obtienes el mapa exacto para arreglarlo.</li>
                <li>Empiezas a construir la conexión que sabes que mereces con el hombre de tus sueños.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <CTAButton
            label={`¡SÍ, QUIERO ARREGLAR MI PUNTAJE AHORA! — $${Number(priceUSD).toFixed(2)}`}
            onClick={onCTA}
          />
          <p className="mt-2 text-[12px] text-gray-500">
            Esta oferta de $9.90 no está en ningún otro lado y desaparece si
            cierras esta página.
          </p>
        </div>
      </div>

      {/* TRUST LINE */}
      {/* ... (código sin cambios) ... */}
       <div className="text-center text-[12px] md:text-sm text-gray-600">
        Pago seguro · Privacidad · Soporte al cliente
      </div>
    </section>
  );
}