export const quizContent = {
  intro: {
    logo: "/logo.webp",
    // headline: "Elimine até 10kg de gordura em 30 dias",
    // subheadline: "com essa nova receita",
    image: "/mounjaro.webp",
    disclaimer:
      "Atención: ofrecemos solo una consulta por persona. Si sales, perderás tu turno. ¡Aprovecha esta oportunidad exclusiva!",
    ctaLabel: "REALIZAR TEST GRATIS",
  },
  questions: [
    {
      id: 1,
      type: "buttons",
      question: "¿Cuántos kilos deseas perder?",
      subtitle:
        "El protocolo Mounjaro de Pobre ayuda a eliminar grasa de forma acelerada.",
      options: [
        { id: "a", label: "Hasta 5 kg" },
        { id: "b", label: "De 6 a 10 kg" },
        { id: "c", label: "De 11 a 15 kg" },
        { id: "d", label: "De 16 a 20 kg" },
        { id: "e", label: "Más de 20 kg" },
      ],
    },
    {
      id: 2,
      type: "icons",
      question: "¿Cómo calificarías tu cuerpo hoy?",
      options: [
        { id: "a", label: "Regular", image: "/regular.webp" },
        { id: "b", label: "Flaco", image: "/flacido.webp" },
        { id: "c", label: "Sobrepeso", image: "/sobrepeso.webp" },
      ],
    },
    {
      id: 3,
      type: "buttons",
      question: "¿En qué área de tu cuerpo te gustaría reducir más grasa?",
      options: [
        { id: "a", label: "Cadera / llantitas" },
        { id: "b", label: "Muslos" },
        { id: "c", label: "Abdomen (barriga)" },
        { id: "d", label: "Glúteos" },
        { id: "e", label: "Brazos" },
      ],
    },
    {
      id: 4,
      type: "input",
      question: "¿Cuál es tu nombre?",
      placeholder: "Escribe tu nombre...",
      helperText:
        "Para armar tu plan personalizado, necesitamos tu nombre. Tranquilo(a), tus datos están protegidos 🔒",
    },
    {
      id: 6,
      type: "icons",
      question: (answers = {}) =>
        `${answers?.[4] || "Amigo"}, dime cómo tu peso impacta tu vida`,
      options: [
        { id: "a", label: "Evito tomar fotos porque me da pena", icon: "📷" },
        { id: "b", label: "Mi pareja ya no me mira con deseo", icon: "💔" },
        { id: "c", label: "Evito reuniones sociales", icon: "😞" },
        { id: "d", label: "Ninguna de las anteriores", icon: "👋" },
      ],
    },
    {
      id: 7,
      type: "icons",
      question: "¿Estás realmente feliz con tu apariencia?",
      options: [
        {
          id: "a",
          label: "No, porque me siento con sobrepeso",
          icon: "😔",
        },
        {
          id: "b",
          label: "Sí, pero sé que puedo mejorar mi salud",
          icon: "💔",
        },
        {
          id: "c",
          label: "No, me gustaría bajar de peso para sentirme mejor",
          icon: "😞",
        },
      ],
    },

    {
      id: 8,
      type: "icons-flexible",
      question: "¿Qué es lo que más te impide bajar de peso?",
      options: [
        {
          id: "a",
          label: "Falta de tiempo",
          subtitle: "Rutina muy agitada.",
          icon: "⏰",
          size: "lg",
        },
        {
          id: "b",
          label: "Autocontrol",
          subtitle: "Dificultad para resistir tentaciones alimenticias.",
          icon: "😅",
          size: "lg",
        },
        {
          id: "c",
          label: "Factores económicos",
          subtitle:
            "Las opciones saludables suelen ser más caras que los alimentos procesados.",
          icon: "💰",
          size: "lg",
        },
      ],
    },
    {
      id: 9,
      type: "checkboxes",
      question: "¿Cuáles de estos beneficios te gustaría tener?",
      subtitle:
        "👉 Vamos a personalizar tu fórmula para maximizar los resultados.",
      options: [
        {
          id: "a",
          label: "Bajar de peso sin esfuerzo y sin efecto rebote",
          icon: "➕",
        },
        {
          id: "b",
          label: "Dormir más profundamente",
          icon: "🌙",
        },
        {
          id: "c",
          label: "Más energía y disposición durante el día",
          icon: "⚡",
        },
        {
          id: "d",
          label: "Mayor autoestima y confianza",
          icon: "💪",
        },
        {
          id: "e",
          label: "Reducción del estrés y la ansiedad",
          icon: "🧘",
        },
      ],
    },
    {
      id: 10,
      type: "info",
      headline:
        "El <span class='text-green-600'>Mounjaro de Pobre</span> que está haciendo que miles de mujeres <span class='text-green-600'>bajen de peso</span> sin <span class='text-green-600'>gastar una fortuna</span> en farmacia",
      subheadline:
        "Descubre el método casero, 100% seguro y natural, que imita los efectos del Mounjaro: controla tu hambre, acelera tu metabolismo y te ayuda a perder peso de forma rápida y definitiva.",
      image: "/como-funciona.webp",
      body: "El Mounjaro de Pobre actúa mientras duermes, acelerando la quema de grasa gracias al estímulo natural del metabolismo y al equilibrio hormonal nocturno.",
      ctaLabel: "Continuar",
    },
    {
      id: 11,
      type: "info-testimonials",
      headline: "🔥 Historias Reales de Transformación",
      testimonials: [
        {
          image: "/antes-despues1.webp",
          avatar: "/avatar1.webp",
          name: "Fernanda Oliveira",
          location: "Belo Alegre - RS",
          text: "Había intentado de todo para bajar de peso, pero nada funcionaba. Después de incluir el Mounjaro de Pobre en mi rutina, bajé 11kg sin cambiar mi alimentación. ¡Hoy me siento más segura y con más energía!",
        },
        {
          image: "/antes-despues2.webp",
          avatar: "/avatar2.webp",
          name: "Karoline Santos",
          location: "São Paulo - SP",
          text: "Nunca podía dejar el azúcar. Probé de todo y nada daba resultado. Siguiendo este protocolo bajé 8kg en solo 30 días. ¡Funciona de verdad!",
        },
      ],
      ctaLabel: "Continuar",
    },
    {
      id: 12,
      type: "weight",
      question: "¿Cuál es tu peso actual?",
      subtitle:
        "¡Ya casi terminamos! Ajustaremos tu plan de acuerdo con tu cuerpo.",
      min: 40,
      max: 150,
      step: 1,
      defaultValue: 70,
    },
    {
      id: 13,
      type: "height",
      question: "¿Cuál es tu altura?",
      subtitle:
        "Esto nos ayudará a calcular la cantidad exacta de Mounjaro de Pobre para tu cuerpo.",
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
      question: "¿Cómo es tu día a día?",
      subtitle: "Tu rutina diaria también hace la diferencia.",
      options: [
        {
          id: "a",
          label: "Trabajo fuera y tengo una rutina agitada",
          icon: "😵",
        },
        {
          id: "b",
          label: "Trabajo en casa y tengo una rutina flexible",
          icon: "🤓",
        },
        {
          id: "c",
          label: "Me quedo en casa cuidando a mi familia",
          icon: "👩‍👧‍👦",
        },
        {
          id: "d",
          label: "Otro",
          icon: "😐",
        },
      ],
    },
    {
      id: 16,
      type: "icons",
      question: "¿Cuántas horas de sueño tienes por noche?",
      subtitle:
        "La calidad de tu sueño impacta directamente en tu pérdida de peso.",
      options: [
        {
          id: "a",
          label: "Menos de 5 horas",
          icon: "😵",
        },
        {
          id: "b",
          label: "Entre 5 y 7 horas",
          icon: "😴",
        },
        {
          id: "c",
          label: "Entre 7 y 9 horas",
          icon: "🥰",
        },
        {
          id: "d",
          label: "Más de 9 horas",
          icon: "😐",
        },
      ],
    },
    {
      id: 17,
      type: "icons",
      question: "¿Cuántos vasos de agua bebes al día?",
      subtitle:
        "Tu nivel de hidratación también influye en tu pérdida de peso.",
      options: [
        { id: "a", label: "Solo tomo café o té", icon: "☕" },
        { id: "b", label: "1-2 vasos por día", icon: "💧" },
        { id: "c", label: "2-6 vasos por día", icon: "💦" },
        { id: "d", label: "Más de 6 vasos", icon: "🌊" },
      ],
    },
    {
      id: 18,
      type: "loading",
      headline:
        "⏳ <span class='text-green-600'>Espera un momento</span> mientras preparamos tu plan Mounjaro de Pobre...",
      images: ["/testimonio1.webp", "/testimonio2.webp", "/testimonio3.webp"],
    },
    {
      id: 19,
      type: "imc",
      headline:
        "Mira cómo el <span class='text-green-600'>Mounjaro de Pobre</span> está transformando vidas y descubre tus resultados:",
      boxes: [
        {
          type: "warning",
          title: "⚠️ Tu metabolismo puede estar saboteándote sin que lo notes",
          text: "Incluso con un peso normal, tu metabolismo puede estar funcionando lento, reteniendo toxinas y dificultando la quema de grasa.",
        },
        {
          type: "danger",
          title: "🔴 Señales de alerta:",
          text: "<ul class='list-disc ml-5'><li>Metabolismo lento o dificultad para bajar de peso.</li><li>Cansancio constante y sensación de hinchazón.</li><li>Acumulación de grasa en áreas específicas, principalmente abdomen.</li></ul>",
        },
        {
          type: "info",
          title:
            "💡 Con Mounjaro de Pobre, tu cuerpo acelera la quema de grasa naturalmente",
          text: "La combinación ideal de ingredientes puede ayudar a tu metabolismo a trabajar más rápido, reducir la ansiedad y aumentar tu energía.",
        },
      ],
      testimonials: {
        headline: "Mira la transformación de Silvia 👇",
        image: "/silvia-transformacion.webp",
      },
      ctaLabel: "Próxima Etapa",
    },
    {
      id: 20,
      type: "images",
      question: "¿Cuál es tu cuerpo soñado?",
      subtitle: "Elige la opción que más se acerque a tu objetivo:",
      options: [
        {
          id: "a",
          label: "En forma",
          image: "/cuerpo-en-forma.webp",
        },
        {
          id: "b",
          label: "Natural",
          image: "/cuerpo-natural.webp",
        },
      ],
    },
    {
      id: 21,
      type: "vsl",
      title: "🎉 ¡Tu protocolo fue generado con éxito!",
      subtitle: "Mira este video para descubrir tu plan personalizado 👇",
      videoUrl: "https://player.vturb.com/embed/TU-ID-DE-VSL", // 👈 aquí irá tu enlace real
      ctaLabel: "QUIERO MI RECETA",
    },
  ],
  result: {
    title: "🎉 ¡Tu protocolo fue generado con éxito!",
    description:
      "Basado en tus respuestas, hemos creado un plan 100% personalizado para ti.",
    comparison: {
      left: {
        title: "SIN el Mounjaro de Pobre",
        image: "/sin-mounjaro.webp",
        text: "Metabolismo lento<br/>Hormonas desreguladas • Sin energía",
      },
      right: {
        title: "CON el Mounjaro de Pobre",
        image: "/con-mounjaro.webp",
        text: "Metabolismo acelerado<br/>Hormonas activas 24h • Mucha energía",
      },
    },
    analysis: {
      title: "🔎 Análisis de tu Metabolismo",
      items: [
        {
          label: "Metabolismo Actual (SIN Mounjaro de Pobre)",
          percent: 19,
          color: "red",
          text: "Tu metabolismo está trabajando apenas al 19% de su capacidad, haciendo que te sientas cansada y sin energía.",
        },
        {
          label: "Metabolismo CON Mounjaro de Pobre",
          percent: 100,
          color: "green",
          text: "Con el Mounjaro de Pobre, tus hormonas quemagrasa trabajan 24h eliminando grasa automáticamente.",
        },
      ],
    },
    plan: {
      title: "📋 Tu Plan Personalizado Mounjaro de Pobre",
      intro:
        "El plan contiene las medidas exactas de los ingredientes para que actúen de la mejor forma posible en tu cuerpo, respetando tu rutina y lo que te gusta comer.",
      highlight: "👉 Esto es lo que recibirás hoy:",
      items: [
        {
          icon: "✅",
          title: "Protocolo Mounjaro de Pobre Completo",
          text: "Basado en investigaciones de Harvard: la forma más eficaz y segura de activar tus hormonas quemagrasa sin perder músculo ni sentir hambre.",
        },
        {
          icon: "✅",
          title: "Técnica de la 'Renovación Hormonal'",
          text: "Usa los 7 principales reguladores hormonales para quemar grasa en abdomen, caderas, brazos y cintura en pocas semanas.",
        },
        {
          icon: "✅",
          title: "Método 'Exterminador de Antojos'",
          text: "Activa el centro cerebral que elimina los deseos incontrolables de dulces y comida chatarra.",
        },
        {
          icon: "✅",
          title: "Método 'Cohete Metabólico'",
          text: "Usado por atletas de élite para aumentar energía y disposición hasta un 500% y acelerar el metabolismo al máximo.",
        },
        {
          icon: "✅",
          title: "Planilla de Acompañamiento",
          text: "Lleva un registro exacto de tu progreso día tras día.",
        },
      ],
    },
    bonus: {
      title:
        "🎁 Garantizando hoy, recibirás además varios bonos exclusivos de regalo:",
      value: "Valor total de los bonos: 65 USD",
      extras: [
        "⭐ Técnica de Renovación Hormonal – los 7 reguladores hormonales para acelerar la pérdida de peso.",
        "⭐ Truco de 5 minutos que evita el efecto rebote para siempre.",
        "⭐ Método para comer 3x menos y eliminar 650 calorías extra por día.",
        "⭐ Secretos de tribus para controlar glucosa, presión y colesterol.",
        "⭐ Método 'Exterminador de Antojos' – elimina los deseos por comida chatarra.",
        "⭐ Los 5 Tés Nocturnos para combatir ansiedad y depresión.",
        "⭐ Método 'Cohete Metabólico' – aumenta la energía hasta un 500%.",
        "⭐ Técnica del 'Reloj Invertido' para parecer 10 años más joven.",
        "⭐ Los '12 Alimentos del Amor' que potencian tu libido.",
        "✨ Y mucho más…",
      ],
    },
    finalOffer: {
      logo: "/mounjaro.webp",
      title: "✨ Todo lo que recibirás hoy:",
      items: [
        " Mounjaro de Pobre Completo – paso a paso de cómo usarlo.",
        " Detox Exclusivo de 7 Días.",
        " Soporte Exclusivo durante todo tu proceso.",
        " Pago Único – sin mensualidades.",
      ],
      highlight: "🎁 Recibirás además TODOS los 4 bonos hoy mismo.",
      oldPrice: "197 USD",
      newPrice: "6,99 USD",
      note: "El secreto para desinflamar, perder medidas y sentirte más segura en pocos días.",
      ctaLabel: "¡QUIERO MI RECETA AHORA!",
    },
    costComparison: {
      title: "📖 Compara los Costos para Bajar de Peso:",
      items: [
        { label: "Ozempic (1 mes)", price: "600 USD" },
        { label: "Nutricionista particular", price: "100 USD / consulta" },
        { label: "Gimnasio + entrenador personal", price: "120 USD / mes" },
        { label: "Cirugía bariátrica", price: "4,000 – 10,000 USD" },
        { label: "Mounjaro de Pobre (COMPLETO)", price: "6,99 USD" },
      ],
    },
    testimonialsImages: [
      "/antes-despues11.webp",
      "/antes-despues22.webp",
      "/antes-despues33.webp",
    ],
    specialOffer: {
      badge: "🔥 OFERTA ESPECIAL - SOLO POR HOY!",
      product: "Mounjaro de Pobre",
      subtitle: "Protocolo Completo + 4 Bonos",
      discount: "92% OFF",
      oldPrice: "65 USD",
      newPrice: "6,99 USD",
      note: "⚠️ Nuestra contadora está INSISTIENDO en que volvamos al precio normal. ¡Aprovecha AHORA!",
      ctaLabel: "¡QUIERO ASEGURAR MI LUGAR POR 6,99 USD!",
    },
    guarantee: {
      badge: "🛡️ Garantía Total de 30 Días",
      image: "/garantia-30dias.webp", // 👈 tu sello
      text: [
        "Si no bajas al menos 5 kg en 30 días...",
        "¡Te devolveremos cada centavo que pagaste, sin hacer preguntas!",
        "✅ Es 100% sin riesgo para ti 💯",
      ],
    },
    reviews: {
      title: "⭐ Lo que dicen nuestras clientas",
      items: [
        {
          name: "Mariana López",
          text: "¡Está increíble! Me bajó muchísimo el apetito y ya llevo 5 kilos menos en solo 11 días. La verdad no pensé que fuera tan rápido. 👏",
        },
        {
          name: "Daniela Rodríguez",
          text: "Lo súper recomiendo. Llevo 2 semanas usándolo y ya no me da tanta ansiedad de estar picando. Bajé de peso y me desinflamé bastante. ¡Mi esposo ya me dijo que me ve diferente! 👍",
        },
        {
          name: "Carolina Méndez",
          text: "Hola, lo compré porque una amiga me lo recomendó… y estoy impactada con los resultados que ella tuvo. ¡Ya quiero empezar a ver los míos! 💞",
        },
        {
          name: "Paola Martínez",
          text: "De verdad funciona y no es caro. Ya se lo recomendé a varias amigas. ¡Es la mejor inversión que he hecho! 💕",
        },
      ],
    },
    journey: {
      title: "Tu Jornada de Transformación",
      steps: [
        {
          day: "7 DÍAS",
          title: "Primera Semana",
          text: "Te despiertas y notas que tus jeans ya comienzan a quedarte sueltos en la cintura. ¡Tu apetito ya ha disminuido significativamente!",
        },
        {
          day: "14 DÍAS",
          title: "Segunda Semana",
          text: "Tu pareja te abraza por detrás y te susurra: 'Wow, te ves diferente… ¿qué has hecho?'",
        },
        {
          day: "21 DÍAS",
          title: "Tercera Semana",
          text: "Tus amigas se sorprenden al verte y dicen: '¡Pareces haber hecho una lipo! ¡Estás irreconocible!'",
        },
        {
          day: "30 DÍAS",
          title: "Cuarta Semana",
          text: "Publicas esa foto en bikini que nunca te habías atrevido a subir y recibes una lluvia de likes ❤️",
        },
      ],
    },
    ctaLabel: "QUIERO MI RECETA",
  },
};
