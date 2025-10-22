"use client";

import CTAButton from "../common/CTAButton";
import Image from "next/image"; // Necesario para las imágenes del fork

export default function PostVSLSales({
  productImageSrc = "/product-mockup1.webp", // opcional
  onCTA,
  priceUSD = 9.9,
  regularUSD = 47, // 👈 Precio regular TOTAL
}) {
  // --- VALORES INDIVIDUALES (PARA MOSTRAR TACHADOS SI LOS QUISIERAS, PERO AHORA OCULTOS) ---
  // const valorPrograma = 25;
  // const valorBono1 = 7;
  // const valorBono2 = 5;
  // const valorBono3 = 7;
  // const valorBono4 = 3;
  // const valorTotal = valorPrograma + valorBono1 + valorBono2 + valorBono3 + valorBono4; // Suma 47

  return (
    // Quitamos el margen superior grande, ya que ahora sigue directo al HeaderScore
    <section className="space-y-8">
      {/* --- INICIO HEADLINE TSL --- */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-50 via-fuchsia-50 to-violet-50 p-6 md:p-8 text-center ring-1 ring-black/5 shadow-xl">
        <h2 className="text-2xl md:text-3xl font-extrabold leading-tight text-gray-900">
          Ok, amiga... Viste tu puntaje. ¿Y ahora? 😳
        </h2>
        <p className="mt-3 text-lg text-gray-800 max-w-xl mx-auto">
          Si no es el 100% que soñabas, ¡TRANQUILA! Ese número bajo es un{" "}
          <span className="font-bold text-red-600">foco rojo</span> 🚨...
        </p>
        <p className="mt-2 text-gray-700 max-w-xl mx-auto">
          Significa que, sin querer, estás cometiendo <strong>errores</strong>{" "}
          que lo alejan y matan la conexión.
        </p>
        <p className="mt-2 text-xl font-bold text-fuchsia-700">
          Pero tiene arreglo... ¡Y RÁPIDO! ✨
        </p>
      </div>
      {/* --- FIN HEADLINE TSL --- */}

      {/* --- INICIO PROMESA FUERTE TSL --- */}
      <div className="text-center px-4">
        <p className="text-lg text-gray-800 max-w-2xl mx-auto">
          Es hora de <strong>DEJAR de sufrir</strong> y{" "}
          <strong>TOMAR el control</strong>. 💪
        </p>
        <p className="mt-3 text-xl md:text-2xl font-semibold text-gray-900 max-w-2xl mx-auto">
          Te voy a revelar cómo hablar su{" "}
          <span className="text-fuchsia-700">"Lenguaje Secreto del Amor"</span>{" "}
          (¡sí, el de su signo!) para que te{" "}
          <strong>persiga, te ame y se obsesione contigo</strong>... casi de la
          noche a la mañana. 😉
        </p>
        <p className="mt-4 text-gray-700 max-w-xl mx-auto">
          Imagina tener como... <strong>"hechizos de amor"</strong> ✨ que lo
          enganchan... que lo tienen *tan* enamorado, que movería cielo y tierra
          por ti.
        </p>
        <p className="mt-2 text-xl font-bold text-pink-600">
          ¡Estas 100 Frases Secretas lo vuelven LOCO por ti! 🔥
        </p>
        <p className="text-sm text-gray-600">(Incluso si ahora te ignora)</p>
        {/* Punchline en español, tono girlie */}
<p className="mt-5 text-[17px] md:text-lg leading-relaxed text-gray-900 font-semibold">
  Úsalas <span className="underline decoration-pink-300">HOY</span> y tu relación no volverá a ser la misma…{" "}
  <span className="bg-gradient-to-r from-fuchsia-700 to-pink-700 bg-clip-text text-transparent">
    aprende a hablar el Love Language especial de tu hombre Géminis
  </span>{" "}
  y vas a notar cómo se vuelve más cariñoso, atento y romántico de lo que imaginabas…
  <em className="not-italic font-bold text-fuchsia-700"> ¡casi de la noche a la mañana!</em>
</p>
<p className="mt-1 text-[13px] md:text-sm text-gray-600 italic">
  (Sí: más mensajitos, más iniciativa, más planes… y ese brillo en sus ojos otra vez ✨)
</p>

      </div>
      {/* --- FIN PROMESA FUERTE TSL --- */}

      {/* --- IMAGEN ASPIRACIONAL (VISUALIZACIÓN) --- */}
      <div className="mt-6 max-w-md mx-auto">
        <Image
          src="/woman-visualizing-love.webp"
          alt="Mujer visualizando su nueva historia de amor"
          width={600}
          height={400}
          className="rounded-2xl shadow-md ring-1 ring-pink-100 object-cover w-full h-auto"
        />
        <p className="mt-2 text-sm text-gray-500 italic text-center">
          Imagina ser tú... cuando él no puede dejar de pensar en ti. 💞
        </p>
      </div>
      {/* --- FIN IMAGEN ASPIRACIONAL --- */}

      {/* --- INICIO AUTORIDAD + AGITACIÓN TSL --- */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-4 max-w-xl mx-auto">
          <Image
            src="/ana-herrera.webp" // Asegúrate que la ruta sea correcta
            alt="Anna Herrera"
            width={64} // w-16
            height={64} // h-16
            className="rounded-full object-cover flex-shrink-0 ring-2 ring-fuchsia-200 shadow-md"
          />
          <div>
            <p className="font-semibold text-gray-900">
              Mi nombre es Ana Herrera, astróloga de relaciones.
            </p>
            <p className="text-sm text-gray-700 mt-1">
              En casi 20 años, he ayudado a miles de mujeres como tú a conectar
              DE VERDAD con el hombre de sus sueños usando el poder de los
              signos.
            </p>
          </div>
        </div>

        <hr className="my-6 border-fuchsia-100" />

        <h3 className="text-center font-bold text-lg text-gray-900">
          A ver, dime si esto te suena:
        </h3>
        <ul className="mt-4 space-y-3 max-w-lg mx-auto text-gray-800">
          <li className="flex items-start gap-2">
            <span className="mt-1">🥶</span>
            <span>
              ¿Sientes esa <strong>ansiedad horrible</strong> cuando te ignora
              los mensajes... o te contesta súper frío?
            </span>
          </li>

          <li className="flex items-start gap-2">
            <span className="mt-1">❓</span>
            <span>
              ¿Te confunde? Un día es un amor... y al siguiente,{" "}
              <strong>distante</strong>, como si nada.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">🏃‍♂️</span>
            <span>
              ¿Te esfuerzas por conectar... pero él <strong>se aleja</strong>{" "}
              justo cuando pensabas que todo iba bien?
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1">💔</span>
            <span>
              ¿Sientes que tú das mil... y <strong>no recibes lo mismo</strong>?
              ¿Que <strong>evita hablar de "algo serio"</strong>?
            </span>
          </li>
        </ul>
        <p className="mt-4 text-center font-semibold text-fuchsia-700 text-lg">
          Si dijiste "sí"... ¡ENTONCES ESTO ES PARA TI! 👇
        </p>
      </div>
      {/* --- FIN AUTORIDAD + AGITACIÓN TSL --- */}

      {/* --- INICIO MECANISMO TSL --- */}
      <div className="text-center px-4">
        <p className="text-lg text-gray-800 max-w-2xl mx-auto">
          Amiga, <strong>NO es tu culpa</strong>. Es como jugar un juego sin
          saber las reglas. ¡Su signo *es* el manual! 📖
        </p>
        <p className="mt-3 text-xl font-semibold text-gray-900 max-w-2xl mx-auto">
          Estas frases funcionan como <strong>magia</strong> ✨ porque van
          *directo* a su corazón, a lo que él necesita oír según su signo.
        </p>
        <p className="mt-2 text-lg text-gray-700 max-w-xl mx-auto">
          Son la <strong>"llave maestra" 🔑</strong> que abre sus emociones y
          derrite su resistencia. ¡Por eso no puede ignorarte!
        </p>
        <p className="mt-3 text-sm text-red-600 font-semibold">
          *(¡Ojo! No las uses en hombres casados, porfa 🙏)*
        </p>
      </div>
      {/* --- FIN MECANISMO TSL --- */}

      {/* --- INICIO POR QUÉ FUNCIONA TSL --- */}
      <div className="rounded-3xl border border-fuchsia-100 bg-gradient-to-br from-white to-fuchsia-50/60 p-6 md:p-8 shadow-sm text-center">
        <h3 className="text-2xl md:text-3xl font-extrabold text-fuchsia-700 mb-3">
          ¿Por qué estas frases funcionan TAN rápido?
        </h3>

        <p className="text-lg text-gray-800 max-w-2xl mx-auto">
          No son frases al azar. Están basadas en{" "}
          <strong>cómo ama cada signo</strong>— en este caso,{" "}
          <strong>Escorpio</strong>: intenso, emocional, profundo y muy
          instintivo. ♏️
        </p>

        <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
          Cada palabra, cada expresión y cada pausa está diseñada para
          <strong> activar sus “botones emocionales”</strong> internos. Esos que
          despiertan su deseo natural de proteger, conectar y entregarse.
        </p>

        <p className="mt-3 text-lg font-semibold text-gray-900 max-w-2xl mx-auto">
          Escorpio reacciona con el alma, no con la lógica. Por eso, cuando usas
          las palabras correctas, <strong>no puede resistirse</strong>. Su mente
          y su corazón se alinean y siente que <em>eres “la indicada”</em>.
        </p>

        {/* Imagen aspiracional */}
        <div className="mt-6 max-w-md mx-auto">
          <Image
            src="/love-language-cover.webp" // 👈 cambia el nombre si tu imagen tiene otro
            alt="Pareja besándose al atardecer"
            width={600}
            height={400}
            className="rounded-2xl shadow-md ring-1 ring-fuchsia-100 object-cover w-full h-auto"
          />
          <p className="mt-2 text-sm text-gray-500 italic">
            Imagina esta conexión... pero real, profunda y hecha a tu medida. 💞
          </p>
        </div>

        <p className="mt-6 text-gray-700 max-w-2xl mx-auto">
          Estas frases funcionan porque{" "}
          <strong>hablan su idioma energético</strong>. Son como un código
          emocional secreto que lo hace verte diferente a todas las demás. Así,
          sin darte cuenta,{" "}
          <strong>comienza a buscarte, escribirte y pensar en ti</strong>—
          incluso cuando prometió no hacerlo.
        </p>

        <p className="mt-4 text-fuchsia-700 font-semibold text-lg">
          Es su naturaleza responder así. No es manipulación... es{" "}
          <strong>entender cómo funciona su signo</strong> y usarlo a tu favor.
        </p>

        <p className="mt-3 text-sm text-gray-600 italic">
          *(Por eso verás resultados tan rápidos — a veces en cuestión de días o
          incluso horas).* ✨
        </p>
      </div>
      {/* --- FIN POR QUÉ FUNCIONA TSL --- */}

      {/* --- INICIO PRUEBA SOCIAL TSL --- */}
      <div className="space-y-6 px-2">
        <h4 className="text-center font-bold text-lg text-gray-900">
          Miles de mujeres ya lo comprobaron:
        </h4>

        {/* Testimonio 2 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm max-w-md mx-auto">
          <div className="aspect-video rounded-xl overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/2GWv-CEphy4?rel=0&modestbranding=1&controls=1&showinfo=0"
              title="Testimonio María Gómez"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-3 text-center">
            <p className="font-semibold text-gray-900">María Gómez</p>
            <p className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</p>
          </div>
        </div>

        {/* Testimonio 1 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm max-w-md mx-auto">
          <div className="aspect-video rounded-xl overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/o8RvTs-Us9U?rel=0&modestbranding=1&controls=1&showinfo=0"
              title="Testimonio Laura Mendoza"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-3 text-center">
            <p className="font-semibold text-gray-900">Laura Mendoza</p>
            <p className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</p>
          </div>
        </div>

        {/* Testimonio 3 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm max-w-md mx-auto">
          <div className="aspect-video rounded-xl overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/tTWQn2sna40?rel=0&modestbranding=1&controls=1&showinfo=0"
              title="Testimonio Carolina Soto"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="mt-3 text-center">
            <p className="font-semibold text-gray-900">Carolina Soto</p>
            <p className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</p>
          </div>
        </div>
      </div>
      {/* --- FIN PRUEBA SOCIAL TSL --- */}

      {/* --- INICIO PRESENTACIÓN SOLUCIÓN TSL --- */}
      <div className="text-center px-4 pt-4">
        <p className="text-lg text-gray-800">
          El puntaje fue el diagnóstico... <strong>¡Esta es la CURA!</strong> 💊
        </p>
        <h3 className="mt-2 text-2xl md:text-3xl font-extrabold text-fuchsia-700">
          Te presento: "El Código de Atracción: 100 Frases Mágicas"
        </h3>
        <p className="mt-3 text-lg text-gray-700 max-w-xl mx-auto">
          OJO: ¡No es un PDF aburrido! Es mi{" "}
          <strong>VIDEO-PROGRAMA PRIVADO</strong>, 100% personalizado para SU
          signo.
        </p>
        <p className="mt-2 text-gray-800 font-semibold max-w-xl mx-auto">
          Yo misma, Ana Herrera, te llevo de la mano en video explicándote CÓMO,
          CUÁNDO y POR QUÉ usar cada frase para enamorarlo. 😍
        </p>
      </div>
      {/* --- FIN PRESENTACIÓN SOLUCIÓN TSL --- */}

      {/* --- INICIO BENEFICIOS EMOCIONALES --- */}
      <div className="text-center px-4">
        <p className="mt-4 text-lg text-gray-800 max-w-xl mx-auto">
          Estas frases son como <strong>atajos emocionales</strong>: hacen que
          él te busque, te piense y te vea como la{" "}
          <strong>única mujer capaz de entenderlo</strong>. 💞
        </p>
        <p className="mt-3 text-lg font-semibold text-fuchsia-700 max-w-xl mx-auto">
          Solo necesitas unos minutos al día, y en menos de una semana notarás
          que algo cambia en su actitud: te escribe más, se muestra más
          cariñoso... y vuelve a mirarte con ese brillo en los ojos. ✨
        </p>
      </div>
      {/* --- FIN BENEFICIOS EMOCIONALES --- */}

      {/* --- INICIO SECCIÓN OFERTA (VALOR PERCEBIDO + DESCUENTO) --- */}
      <div className="rounded-3xl border border-gray-200 bg-gradient-to-b from-white to-fuchsia-50/60 p-6 md:p-8 shadow-sm">
        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center">
          <span className="bg-gradient-to-r from-fuchsia-700 to-pink-700 bg-clip-text text-transparent">
            Esto es TODO lo que recibes hoy:
          </span>
        </h3>

        <ul className="mt-5 space-y-0 divide-y divide-fuchsia-100">
          {/* Programa principal */}
          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">
              ✓
            </span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>EL VIDEO-PROGRAMA:</b> “El Código de Atracción: 100 Frases
              Mágicas”
              <br />
              Acceso inmediato al programa privado donde yo, <b>Ana Herrera</b>,
              te enseño las 100 frases exactas (<i>cómo</i>, <i>cuándo</i> y{" "}
              <i>por qué</i> usarlas) para enamorarlo.
              <br />
              <span className="text-red-500 line-through decoration-4 font-semibold">
                $27 USD
              </span>
            </p>
          </li>

          {/* Bono 1 */}
          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">
              ✓
            </span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 1:</b> Las 3 Video-Clases “Atracción Magnética”
              <br />
              Aprende a proyectar esa energía irresistible que despierta su
              deseo y atención.
              <br />
              <span className="text-red-500 line-through decoration-4 font-semibold">
                $27 USD
              </span>
            </p>
          </li>

          {/* Bono 2 */}
          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">
              ✓
            </span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 2:</b> El Video-Entrenamiento “30 Secretos de Amor”
              <br />
              Descubre los 30 microgestos y hábitos que lo hacen verte como
              única e irremplazable.
              <br />
              <span className="text-red-500 line-through decoration-4 font-semibold">
                $27 USD
              </span>
            </p>
          </li>

          {/* Bono 3 */}
          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">
              ✓
            </span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 3:</b> Masterclass “Mercurio y Venus” 💫
              <br />
              Aprende cómo piensa (Mercurio) y qué necesita de verdad para amar
              (Venus).
              <br />
              <span className="text-red-500 line-through decoration-4 font-semibold">
                $27 USD
              </span>
            </p>
          </li>

          {/* Bono 4 */}
          <li className="flex items-start gap-4 p-4">
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fuchsia-100 ring-1 ring-fuchsia-200 text-fuchsia-700 font-bold">
              ✓
            </span>
            <p className="text-gray-900 text-[15px] leading-relaxed">
              <b>BONO 4:</b> Video-Guía “Descifrando sus Señales”
              <br />
              Interpreta sus silencios, sus mensajes y sus cambios de humor — y
              sabrás exactamente cómo actuar.
              <br />
              <span className="text-red-500 line-through decoration-4 font-semibold">
                $27 USD
              </span>
            </p>
          </li>
        </ul>

        {/* TOTAL VALUE */}
        <div className="mt-6 border-t border-fuchsia-100 pt-5 text-center">
          <p className="text-lg font-bold text-gray-800">
            Valor total del paquete completo:{" "}
            <span className="text-red-500 line-through decoration-4">$135 USD</span>
          </p>

          <p className="mt-2 text-gray-700 max-w-xl mx-auto text-[15px]">
            El precio normal de este programa (con todos los bonos) es de{" "}
            <b className="text-red-500 line-through decoration-4">$135 USD</b>. Pero hoy,{" "}
            <span className="text-fuchsia-700 font-semibold">
              como tomaste el test
            </span>
            , puedes conseguirlo por solo:
          </p>
        </div>

        {/* IMAGEN PRODUCTO */}
        {productImageSrc && (
          <div className="mt-6 max-w-md mx-auto">
            <Image
              src="/product-mockup1.webp"
              alt="Mockup del programa"
              width={500}
              height={500}
              className="w-full rounded-2xl object-cover shadow-md ring-1 ring-gray-200"
            />
          </div>
        )}

        {/* 🚨 BANNER DE URGENCIA AGREGADO AQUÍ */}
        <div className="mb-4 mt-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-[12px] font-semibold text-red-600 ring-1 ring-red-200 animate-pulse justify-center w-full">
          ⚠️ Solo por hoy — Precio especial de lanzamiento
        </div>

        {/* PRECIO FINAL Y CTA */}
        <div className="mt-0 flex flex-col items-center">
          <div className="rounded-2xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-5 w-full md:w-auto text-center shadow-lg">
            <div className="text-base font-bold text-fuchsia-700">
              Tu Precio Súper Especial HOY:
            </div>
            <div className="mt-1 text-5xl md:text-6xl font-black tracking-tight text-gray-900">
              ${Number(priceUSD).toFixed(2)}{" "}
              <span className="text-lg font-semibold text-gray-500 align-baseline">
                USD
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-600 italic">
              Menos de lo que cuesta un café diario ☕... pero puede cambiar por
              completo tu historia de amor. 💘
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
              🔒 Pago único · Acceso inmediato de por vida
            </div>
          </div>

          <div className="mt-5 w-full md:w-auto">
            <CTAButton
              label={`SÍ, ¡QUIERO ACCESO INMEDIATO POR SOLO $${Number(
                priceUSD
              ).toFixed(2)}!`}
              onClick={onCTA}
            />
          </div>

          <p className="mt-2 text-[12px] text-gray-500">
            Acceso inmediato al Video-Programa + 4 Bonos + Soporte WhatsApp
          </p>
        </div>
      </div>
      {/* --- FIN SECCIÓN OFERTA (VALOR PERCEBIDO + DESCUENTO) --- */}

      {/* GARANTÍA */}
      {/* (Código sin cambios) */}
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-5 md:p-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
          <div className="flex-shrink-0">
            <Image
              src="/garantia-30d.webp" // Asegúrate que la extensión sea correcta
              alt="Garantía de 30 días"
              width={96} // w-24
              height={96} // h-24
              className="object-contain"
            />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-lg md:text-xl font-extrabold text-emerald-800">
              Tu Garantía “Cero Riesgo” de 30 Días
            </h4>
            <p className="mt-1 text-gray-800 text-[15px] leading-relaxed">
              Amiga, es súper simple: tienes 30 días enteritos para probar todo.
              Si no sientes que él empieza a buscarte más, si no sientes la
              conexión más profunda, o si simplemente no te encanta, me mandas
              un email y te devuelvo tus <b>$9.90</b>.{" "}
              <b>Sin preguntas, sin letras chiquitas.</b> El riesgo es CERO.
            </p>
          </div>
        </div>
      </div>

      {/* FORK (OPCIÓN 1 / OPCIÓN 2) */}
      {/* (Código sin cambios) */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
        <h4 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900">
          {" "}
          {/* Tamaño ajustado */}
          Ya viste tu puntaje. Ahora tienes dos caminos:
        </h4>

        <div className="mt-6 grid grid-cols-1 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-5 md:p-6 flex flex-col items-center text-center">
            <div className="w-full max-w-xs">
              {" "}
              {/* Ajustado max-w */}
              <Image
                src="/sufrimiento.webp" // Asegúrate que la extensión sea correcta
                alt="Mujer triste o estresada"
                width={320} // Ajusta
                height={192} // Ajusta (ratio ~16:9 o similar)
                className="w-full h-auto object-cover rounded-xl shadow-md ring-1 ring-gray-100" // h-auto para mantener ratio
              />
            </div>
            <div className="mt-4">
              <div className="text-[13px] font-bold text-gray-700 uppercase tracking-wide">
                Opción 1: El Sufrimiento 😥
              </div>
              <ul className="mt-2 space-y-1 text-gray-800 text-[15px] list-disc list-inside text-left px-4">
                {" "}
                {/* Alineado izquierda */}
                <li>
                  Cierras esta página y te quedas atorada con la frustración.
                </li>
                <li>
                  Sigues cometiendo los mismos errores, pasando noches de
                  ansiedad.
                </li>
                <li>
                  Sientes cómo él se vuelve más distante… hasta que se va.
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-fuchsia-300 bg-fuchsia-50 p-5 md:p-6 shadow-md flex flex-col items-center text-center">
            <div className="w-full max-w-xs">
              {" "}
              {/* Ajustado max-w */}
              <Image
                src="/relacion-suenos.webp" // Asegúrate que la extensión sea correcta
                alt="Pareja feliz y enamorada"
                width={320}
                height={192}
                className="w-full h-auto object-cover rounded-xl shadow-md ring-1 ring-fuchsia-200"
              />
            </div>
            <div className="mt-4">
              <div className="text-[13px] font-bold text-fuchsia-700 uppercase tracking-wide">
                Opción 2: La Relación de tus Sueños 🥰
              </div>
              <ul className="mt-2 space-y-1 text-gray-900 text-[15px] list-disc list-inside text-left px-4">
                {" "}
                {/* Alineado izquierda */}
                <li>Decides tomar el control HOY.</li>
                <li>
                  Inviertes menos de $10 (sin riesgo) y obtienes el mapa exacto.
                </li>
                <li>Empiezas a construir la conexión que MERECES.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <CTAButton
            label={`¡SÍ, QUIERO ARREGLAR MI PUNTAJE AHORA! — $${Number(
              priceUSD
            ).toFixed(2)}`}
            onClick={onCTA}
          />
          <p className="mt-2 text-[12px] text-gray-500 max-w-md mx-auto">
            {" "}
            {/* Centrado y max-width */}
            Esta oferta de $9.90 no está en ningún otro lado y desaparece si
            cierras esta página. ⏳
          </p>
        </div>
      </div>

      {/* TRUST LINE */}
      {/* (Código sin cambios) */}
      <div className="text-center text-[12px] md:text-sm text-gray-600">
        Pago seguro · Privacidad · Soporte al cliente
      </div>
    </section>
  );
}
