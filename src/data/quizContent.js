export const quizContent = {
  intro: {
    logo: "/logo.webp",
    question: "¿Cuál es tu tipo de cuerpo hoy?",
    subtitle: "Elige tu rango de edad para personalizar el plan:",
    disclaimer:
      "Atención: ofrecemos solo una consulta por persona. Si sales, perderás tu turno. ¡Aprovecha esta oportunidad exclusiva!",
    options: [
      { id: "18-29", label: "18 - 29 años", image: "/age-18-29.webp" },
      { id: "30-39", label: "30 - 39 años", image: "/age-30-39.webp" },
      { id: "40-49", label: "40 - 49 años", image: "/age-40-49.webp" },
      { id: "50+", label: "+ 50 años", image: "/age-50-plus.webp" },
    ],
  },
  questions: [
    {
      id: 1,
      type: "info",
      // usa spans morados subrayados como en el diseño
      headline:
        "Haz esta <span class='text-[var(--color-primary)] underline'>bariátrica mental</span> y desactiva los <span class='text-[var(--color-primary)] underline'>Disparadores Emocionales</span> que te hacen comer por impulso",
      subheadline:
        "<span class='font-bold text-gray-800'>Baja hasta 12&nbsp;kg</span> en las próximas 3 semanas 👇",
      image: "/intro-cuerpo.webp", // pon aquí tu imagen (la de la captura)
      body: "<strong>Atención:</strong> Esta consulta es única y, si cierras la página, la oportunidad se perderá.",
      ctaLabel: "Continuar",
    },

    {
      id: 2,
      type: "images",
      question: "¿Cuál es tu tipo de cuerpo hoy?",
      options: [
        {
          id: "a",
          label: "Con mucho sobrepeso",
          image: "/body-muy-sobrepeso.webp",
        },
        { id: "b", label: "Con sobrepeso", image: "/body-sobrepeso.webp" },
        { id: "c", label: "Normal", image: "/body-normal.webp" },
        { id: "d", label: "Delgada", image: "/body-delgada.webp" },
      ],
    },

    {
      id: 3,
      type: "images",
      question: "¿Cuál es el cuerpo de tus sueños?",
      subtitle: "Elige la opción que más se acerque a tu objetivo:",
      options: [
        { id: "a", label: "Delgada", image: "/objetivo-delgada.webp" },
        { id: "b", label: "Con curvas", image: "/objetivo-curvas.webp" },
        { id: "c", label: "Natural", image: "/objetivo-natural.webp" },
        { id: "d", label: "Definida", image: "/objetivo-definida.webp" },
      ],
    },

    {
      id: 4,
      type: "icons",
      question: "¿Cuántos kilos deseas perder?",
      subtitle:
        "El Desafío Bariátrica Mental te ayuda a perder hasta 20 kg de forma 100% natural y sin salir de casa.",
      options: [
        { id: "a", icon: "🟢", label: "Hasta 5 kg" },
        { id: "b", icon: "🟡", label: "Entre 6 kg y 10 kg" },
        { id: "c", icon: "🟠", label: "Entre 11 kg y 15 kg" },
        { id: "d", icon: "🔴", label: "Más de 15 kg" },
      ],
    },

    {
      id: 5,
      type: "images",
      question: "¿Cuáles son tus regiones de foco para perder peso y definir?",
      subtitle: "Elige una opción para avanzar",
      options: [
        {
          id: "abdomen",
          label: "Barriga/abdomen",
          image: "/foco-abdomen.webp",
        },
        { id: "gluteos", label: "Glúteos", image: "/foco-gluteos.webp" },
        { id: "piernas", label: "Piernas/muslos", image: "/foco-piernas.webp" },
        { id: "brazos", label: "Brazos/pecho", image: "/foco-brazos.webp" },
      ],
    },

    {
      id: 6,
      type: "icons",
      question: "¿Cómo es tu relación con el aumento de peso?",
      subtitle: "Elige la opción que más te describa:",
      options: [
        { id: "a", icon: "😳", label: "Me cuesta ganar peso o músculo" },
        { id: "b", icon: "😳", label: "Gano y pierdo peso con facilidad" },
        {
          id: "c",
          icon: "😳",
          label: "Gano peso fácilmente pero me cuesta perderlo",
        },
      ],
    },

    {
      id: 7,
      type: "buttons",
      question: "¿Cuál de estas frases te representa más?",
      subtitle: "Elige una opción para continuar:",
      options: [
        { id: "a", label: "Como por impulso" },
        { id: "b", label: "Siento hambre todo el tiempo" },
        { id: "c", label: "Odio seguir dietas" },
        { id: "d", label: "Mi mayor problema es la ansiedad y la compulsión" },
      ],
    },

    {
      id: 8,
      type: "icons",
      question: "¿Cómo te sientes respecto a tu cuerpo?",
      subtitle: "Elige la opción que más te represente:",
      options: [
        {
          id: "a",
          icon: "😳",
          label: "Me siento mal y quiero mejorar para agradar a mi pareja",
        },
        {
          id: "b",
          icon: "😳",
          label:
            "Me siento mal y quiero mejorar para reconocerme de nuevo en el espejo",
        },
        {
          id: "c",
          icon: "😳",
          label:
            "Nunca he estado en la forma que deseo y quiero saber cómo se siente vivir así",
        },
        {
          id: "d",
          icon: "😁",
          label: "Me siento bien y puedo mejorar aún más",
        },
      ],
    },

    {
      id: 9,
      type: "vsl",
      title:
        'Mira el video a continuación y entiende cómo hacer tu "bariátrica mental" en los próximos 21 días',
      subtitle: "Transformando tu cuerpo actual en el cuerpo de tus sueños",
      ctaLabel: "Continuar",
    },
    {
      id: 10,
      type: "icons",
      question: "¿Cómo sería tu vida ideal si alcanzaras tu peso deseado?",
      subtitle:
        "Visualizar esa nueva versión de ti es el primer paso para hacer realidad esta transformación.",
      options: [
        { id: "a", icon: "💃", label: "Me sentiría más bonita y confiada" },
        { id: "b", icon: "🤩", label: "Sería una mujer más ligera y feliz" },
        {
          id: "c",
          icon: "👗",
          label: "Usaría la ropa que me gusta y que hoy no me queda",
        },
        { id: "d", icon: "💖", label: "Me sentiría más deseada y valorada" },
      ],
    },

    {
      id: 11,
      type: "checkboxes",
      question: "¿Qué beneficios te gustaría conseguir primero?",
      subtitle: "Puedes elegir una o varias opciones antes de continuar:",
      options: [
        {
          id: "a",
          icon: "⚡",
          label: "Más energía y disposición durante el día",
        },
        { id: "b", icon: "😌", label: "Menos ansiedad y compulsión por comer" },
        { id: "c", icon: "🛌", label: "Dormir mejor y despertar renovada" },
        { id: "d", icon: "📉", label: "Perder medidas en abdomen y cintura" },
        { id: "e", icon: "💧", label: "Desinflamar y sentirme más ligera" },
        { id: "f", icon: "💪", label: "Ganar autoestima y confianza" },
      ],
    },

    {
      id: 12,
      type: "weight",
      question: "¿Cuál es tu peso actual?",
      min: 40,
      max: 150,
      step: 1,
      defaultValue: 70,
    },
    {
      id: 13,
      type: "height",
      question: "¿Cuál es tu altura?",
      min: 140,
      max: 210,
      step: 1,
      defaultValue: 170,
    },
    {
      id: 14,
      type: "weight",
      question: "¿Cuál es tu peso objetivo (deseado)?",
      subtitle:
        "Esto nos ayudará a personalizar un plan específicamente para ti.",
      min: 35, // 👈 puedes ajustar según tu rango
      max: 120, // 👈 máximo objetivo razonable
      step: 1,
      defaultValue: 60, // 👈 valor inicial
    },
    {
      id: 15,
      type: "icons",
      question: "¿Cómo es tu rutina diaria?",
      subtitle: "", // opcional
      options: [
        { id: "a", label: "Agitada porque trabajo fuera", icon: "🏃‍♀️" },
        { id: "b", label: "Flexible porque trabajo en casa", icon: "💻" },
        { id: "c", label: "Cuido de la casa y la familia", icon: "🏡" },
        { id: "d", label: "Otro", icon: "❓" },
      ],
    },

    {
      id: 16,
      type: "analyzing",
      // headline con el “14+ kg” en verde como en el diseño
      headline:
        "En total, durante los últimos 3 meses, nuestras usuarias perdieron en promedio <span class='text-green-600 font-extrabold'>14+ kg</span> 🥳",
      subheadline:
        "Estamos preparando tu protocolo personalizado según tus respuestas.",
      durationMs: 4800, // ~5s
      testimonials: [
        {
          avatar: "/testi-camila.webp",
          name: "Sofía Jiménez",
          handle: "@sofijimenez",
          rating: 5,
          text: "Me cambió la relación con la comida. Bajé medidas sin sufrimiento ni efecto rebote.",
        },
        {
          avatar: "/testi-rafa.webp",
          name: "Alejandra Ruiz",
          handle: "@aleruiz.mx",
          rating: 5,
          text: "Fue la mejor decisión. Recuperé mi autoestima y hoy me siento increíble.",
        },
        {
          avatar: "/testi-ana.webp",
          name: "Fernanda López",
          handle: "@ferlopez",
          rating: 5,
          text: "Bajé 10 kg en pocas semanas y sigo firme. El plan es muy fácil de seguir.",
        },
      ],
    },

    {
      id: 17,
      type: "goal-graph",
      headline:
        "El último plan que vas a necesitar para <span class='text-[var(--color-primary)] underline'>ponerte en forma</span>",
      note: "*Basado en datos de usuarias que registran su progreso. Consulta primero a tu médico. El gráfico es ilustrativo y los resultados pueden variar.",
      ctaTitle: "¡Tu Protocolo de 21 días está casi listo!",
      ctaSubtitle:
        "De acuerdo con tus respuestas, estás lista para ver resultados en 21 días con nuestro método.",
      buttonLabel: "Continuar",
      // fallback por si no existe aún la 14 (no debería pasar, pero por seguridad)
      fallbackKg: 70,
    },

    {
      id: 18,
      type: "buttons",
      question: "¿Cuánto tiempo deseas dedicar a tu cuerpo al día?",
      // subtitle: "Elige una opción para continuar", // opcional
      options: [
        { id: "5", label: "5 minutos" },
        { id: "10", label: "10 minutos" },
        { id: "15", label: "15 minutos" },
        { id: "30", label: "30 minutos" },
      ],
    },

    {
      id: 19,
      type: "icons",
      question: "¿Cuántos días por semana puedes entrenar?",
      options: [
        { id: "12", icon: "🗓️", label: "1 a 2 días." },
        { id: "35", icon: "🗓️", label: "3 a 5 días." },
        { id: "7", icon: "🗓️", label: "Todos los días." },
      ],
    },

    {
      id: 20,
      type: "analyzing-alt",
      headline:
        "8 millones de personas <br/> <span class='font-black'>eligieron el Plan de Bariátrica Mental</span>",
      subheadline: "Creando tu plan de entrenamiento personalizado…",
      durationMs: 4200, // carga rápida
      testimonials: [
        {
          avatar: "/testi-camila1.webp",
          name: "Daniela Robles",
          handle: "@danyrobles",
          rating: 5,
          text: "Lejos, la mejor elección que hice en mi vida. ¡Por fin alcancé el cuerpo con el que siempre soñé! 🙏",
        },
        {
          avatar: "/testi-ana1.webp",
          name: "Renata Gómez",
          handle: "@ren_gomez",
          rating: 5,
          text: "El plan es simple y funciona. Noté resultados en pocos días sin sufrir ni efecto rebote.",
        },
        {
          avatar: "/testi-rafa1.webp",
          name: "Isabela Martínez",
          handle: "@isabelamtz",
          rating: 5,
          text: "Recuperé mi confianza y mi energía. Me siento increíblemente mejor conmigo misma.",
        },
      ],
    },

    {
      id: 21,
      type: "input",
      question: "¿Cuál es tu nombre?",
      placeholder: "Escribe tu nombre...",
      // helperText:
      //   "Solo lo usaremos para personalizar tu plan. Tus datos están protegidos 🔒",
    },

    {
      id: 22,
      type: "plan-ready",
      // Puedes ajustar estos textos a gusto:
      boxTitle: "Cambio para siempre",
      boxText:
        "En cuanto alcances tu peso ideal, usaremos las últimas semanas de tu programa para ayudarte a crear hábitos saludables que te permitan mantener tu peso.",
      ctaLabel: "Continuar",
    },

    // ⬇️ ponla al final (o donde quieras continuar el flujo)
    {
      id: 23,
      type: "finalVSL",
      title:
        "Tu Plan Personalizado del Reto 21 Días para Eliminar el Hambre Mental se está Generando…",
      subtitle: "Mira el video para activarlo",
      ctaLabel: "Continuar",
    },
  ],
  result: {
    hero: {
      images: ["/intro-cuerpo.webp"], // puedes poner varias imágenes si quieres
      headline: "¡Tu plan personalizado de 21 días Bariátrica Mental está listo!",
      badge: "¡Este descuento termina hoy!",
      oldPriceUSD: 47.9, // precio tachado (USD aproximado)
      newPriceUSD: 9.9, // 💥 precio final (USD)
      perDayUSD: 0.33, // “por día” (aprox 9.90/30)
      productName: "Plan de 21 días de Bariátrica Mental",
      ctaLabel: "OBTENER MI PLAN PERSONALIZADO AHORA",
    },
    whatYouGet: {
      title: "Lo que incluye tu plan de 21 días",
      bullets: [
        "Receta personalizada del Ozempic Natural",
        "Cómo apagar los disparadores emocionales y dejar de comer por impulso",
        "Guía de recetas naturales que quitan el hambre en el desayuno",
        "Mejora de la presión arterial y salud de las articulaciones",
        "Cuerpo fuerte, tonificado y definido",
        "Recetas personalizadas para acelerar tu adelgazamiento",
      ],
      image: "/result-whatyouget.gif", // pon aquí tu GIF/imagen
    },

    benefits: {
      title: "Descubre los beneficios de la Bariátrica Mental",
      items: [
        {
          title: "Pérdida de peso",
          image: "/beneficios/antes-despues-abdomen.webp",
          text: "El exceso de peso afecta tu autoestima y salud. Con el Protocolo de Bariátrica Mental puedes reducir grasa de forma rápida y efectiva, especialmente en abdomen y cintura, siguiendo un plan claro y sostenible.",
        },
        {
          title: "Fuerza y definición",
          image: "/beneficios/antes-despues-definicion.webp",
          text: "¿Te sientes sin energía? Este plan te ayuda a recuperar vitalidad y a tonificar tu cuerpo. En pocos días notarás más fuerza y mejor postura, con rutinas simples de 10 minutos.",
        },
        {
          title: "Glúteos y piernas firmes",
          image: "/beneficios/antes-despues-gluteos.webp",
          text: "Fortalece glúteos y piernas mientras mejoras la apariencia de la piel. Las técnicas activan la musculatura y favorecen la producción natural de colágeno.",
        },
        {
          title: "Menos estrés y ansiedad",
          image: "/beneficios/menos-ansiedad.webp",
          text: "La ansiedad y el estrés elevan el hambre emocional. Con técnicas mentales + hábitos sencillos, reduces la compulsión y recuperas el control de tu alimentación.",
        },
      ],
    },
    successStories: {
      title: "Mira los resultados de algunas de nuestras alumnas",
      subtitle:
        "Todas aplicaron el método de Bariátrica Mental y compartieron su transformación.",
      items: [
        {
          name: "Ximena | -40 kg",
          highlightKg: 8,
          period: "17 días",
          image: "/stories/graciela-antes-despues.webp",
        },
        {
          name: "Adriana | -9 kg",
          highlightKg: 9,
          period: "38 días",
          image: "/stories/adriana-antes-despues.webp",
        },
        {
          name: "Lupita | -6 kg",
          highlightKg: 6,
          period: "14 días",
          image: "/stories/juliana-antes-despues.webp",
        },
      ],
    },
    finalSection: {
      heading: "Adquiere ahora tu plan",
      card: {
        badge: "¡Este descuento termina hoy!",
        oldPriceUSD: 47.9,
        newPriceUSD: 9.9,
        productName: "Plan de 21 días de Bariátrica Mental",
        ctaLabel: "OBTENER MI PLAN PERSONALIZADO AHORA",
      },
        bonuses: {
    title: "+Bonos exclusivos incluidos GRATIS",
    items: [
      "🌿 Té Asiático Anticelulitis – receta simple que ayuda a desinflamar y suavizar la piel naturalmente.",
      "🥗 Dieta 100% Personalizada – acceso a recetas fáciles que aceleran la pérdida de grasa sin pasar hambre.",
      "📅 Cronograma de Reeducación Alimentaria – guía práctica para mantener una alimentación saludable y sostenible.",
      "💬 Soporte 24/7 – responde tus dudas en cualquier momento, sin importar el horario.",
      "🎥 Masterclass en Video: Apaga el Hambre Mental – descubre cómo desactivar los gatillos emocionales que te hacen comer por impulso.",
      "🍽️ Video Recetas Antiansiedad – preparaciones rápidas que calman los antojos y mantienen tu progreso.",
      "💪 Guía de Motivación en Video – estrategias prácticas para mantenerte firme durante el reto.",
      "✨ Clase Avanzada en Video: Mantén tu Nuevo Cuerpo – secretos para seguir bajando de peso y evitar el rebote después de los 21 días.",
      "🚫 Cero Antojos – mini guía para eliminar los antojos y controlar la ansiedad desde la raíz.",
      "🔄 Evitar Efecto Rebote – aprende a mantener tu nuevo peso sin volver atrás, con estrategias de estabilización.",
      "⚖️ Reguladores Hormonales para Bajar de Peso – descubre cómo equilibrar naturalmente tus hormonas para acelerar el metabolismo.",
      "🧘‍♀️ Rejuvenecer Cuerpo y Mente – guía para revitalizar tu energía, mejorar tu descanso y sentirte más joven cada día.",
      "🌙 Tés Nocturnos Relajantes – recetas de infusiones naturales para dormir mejor, desinflamar y despertar ligera."
    ],
  },

      guarantee: {
        title: "Garantía de 7 días",
        text: "Si en 7 días no estás completamente satisfecha con los resultados, escríbenos y te devolvemos el 100% de tu dinero, sin preguntas. Tu inversión está 100% protegida.",
        image: "/garantia-7dias.webp",
      },
    },
  },
};
