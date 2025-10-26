export const quizContent = {
  questions: [
    // quizContent.js (fragmento)
    {
      id: 1,
      type: "images",
      question:
        "¿Te gustaría deshacerte de las arrugas, los párpados caídos, las arrugas del cuello y parecer 10 años más joven?",
      subtitle: "Selecciona tu género",
      options: [
        { id: "masculino", label: "Masculino", image: "/q1-masculino.webp" },
        { id: "femenino", label: "Femenino", image: "/q1-femenino1.webp" },
      ],
    },

    {
      id: 2,
      type: "icons",
      question: "¿Habías oído hablar de Yoga facial?",
      subtitle: "Selecciona una opción",
      options: [
        { id: "info_mucha", icon: "🧘‍♀️", label: "Sí, tengo mucha información" },
        { id: "info_algo", icon: "👊", label: "He oído algo" },
        { id: "info_no", icon: "🤔", label: "No" },
      ],
    },

    {
      id: 3,
      type: "info",
      headline: "¿Qué es el <strong>Yoga facial</strong>?",
      body: "El Yoga facial es una rutina de ejercicios faciales que está <strong>científicamente demostrada</strong> que <strong>rejuvenece</strong> la piel y <strong>revierte los efectos del envejecimiento</strong>. Con una rutina de Yoga facial estratégicamente diseñada, cualquier mujer puede fortalecer los músculos y así <strong>prevenir la flacidez del rostro</strong>. También mejora la hidratación de la piel y puede <strong>hacer que cualquier mujer parezca más atractiva</strong>.",
      bullets: [
        "Elimina la obstinada papada",
        "Reduce hasta el 97% de las arrugas",
        "Retira el cuello de pavo y las líneas visibles del cuello",
        "Levanta los párpados caídos",
        "Luce años más joven",
        "Mejora el sueño, el estado de ánimo y la energía",
      ],
      ctaLabel: "CONTINUAR",
    },

    {
      id: 4,
      type: "icons",
      question: "Escoge tu tipo de piel",
      subtitle: "Elige la opción que mejor te describa.",
      options: [
        { id: "piel_normal", icon: "🧘", label: "Normal" },
        { id: "piel_grasosa", icon: "🥑", label: "Grasosa" },
        { id: "piel_seca", icon: "🌵", label: "Seca" },
        { id: "piel_combinada", icon: "✊", label: "Combinada" },
        { id: "piel_sensible", icon: "⚡", label: "Sensible" },
        { id: "piel_no_lo_se", icon: "🤷", label: "No lo sé" },
      ],
    },

    {
      id: 5,
      type: "checkboxes",
      question: "¿Sufres alguno de estos problemas en la piel?",
      subtitle: "Selecciona todas las opciones que correspondan",
      options: [
        { id: "acne", icon: "😱", label: "Acné" },
        { id: "arrugas", icon: "🗿", label: "Arrugas" },
        { id: "sequedad", icon: "🌵", label: "Sequedad" },
        { id: "piel_grasa", icon: "🥑", label: "Piel grasa" },
        { id: "arrugas_cuello", icon: "🧍", label: "Arrugas en el cuello" },
        { id: "manchas", icon: "⚫", label: "Manchas" },
        { id: "parpados_caidos", icon: "🥺", label: "Párpados caídos" },
        { id: "ninguna", icon: "✅", label: "Ninguna de las anteriores" },
      ],
    },

    {
      id: 6,
      type: "icons",
      question: "¿Cómo describirías el nivel de sensibilidad de tu piel?",
      subtitle: "Elige la opción que más se acerque a tu experiencia.",
      options: [
        { id: "muy_sensible", icon: "⚡", label: "Muy sensible" },
        { id: "moderadamente", icon: "✊", label: "Moderadamente sensible" },
        { id: "nada_sensible", icon: "🌞", label: "Nada sensible" },
        { id: "no_lo_se_sensible", icon: "🤷", label: "No lo sé" },
      ],
    },

    {
      id: 7,
      type: "icons",
      question: "¿Has notado que tu piel ha perdido elasticidad o firmeza?",
      subtitle: "Elige la opción que mejor te describa.",
      options: [
        { id: "perdio_si", icon: "👍", label: "Sí" },
        { id: "perdio_no", icon: "👎", label: "No" },
        { id: "perdio_no_lo_se", icon: "🤷", label: "No lo sé" },
      ],
    },

    {
      id: 8,
      type: "info-testimonials",
      question: "¿Te preocupan los resultados?",
      subtitle:
        "Más de 45 721 personas han mejorado el estado de su piel gracias a el Yoga facial",
      testimonials: [
        {
          imageBefore: "/before-1.webp",
          imageAfter: "/after-1.webp",
          // opcionales:
          avatar: "/avatar-maria.webp",
          name: "María A.",
          location: "CDMX",
          text: "¡Comprueba cómo puede cambiar tu cara en tan solo unas semanas!",
        },
      ],
      ctaLabel: "CONTINUAR",
    },

    {
      id: 9,
      type: "icons",
      question: "¿Cuántas horas duermes de media por la noche?",
      subtitle: "Elige la opción que más te represente.",
      options: [
        { id: "menos_6h", icon: "😴", label: "Menos de 6 horas" },
        { id: "6_8h", icon: "💤", label: "6–8 horas" },
        { id: "mas_8h", icon: "🛏️", label: "Más de 8 horas" },
      ],
    },

    {
      id: 10,
      type: "icons",
      question: "¿Cómo calificarías tu nivel de estrés diario?",
      subtitle: "Elige la opción que mejor te describa.",
      options: [
        { id: "estres_bajo", icon: "🪫", label: "Bajo(a)" },
        { id: "estres_moderado", icon: "✊", label: "Moderado" },
        { id: "estres_alto", icon: "🔋", label: "Alto(a)" },
      ],
    },

    {
      id: 11,
      type: "icons",
      question: "¿Qué cantidad de agua bebes a diario?",
      subtitle: "Elige la opción que más se acerque a tu hábito.",
      options: [
        { id: "agua_1_2", icon: "💧", label: "1–2 vasos al día" },
        { id: "agua_2_6", icon: "🥤", label: "2–6 vasos al día" },
        { id: "agua_6_plus", icon: "🌊", label: "Más de 6 vasos" },
      ],
    },

    {
      id: 12,
      type: "icons",
      question: "¿Fumas?",
      subtitle: "Elige una opción",
      options: [
        { id: "fuma_si", icon: "🚬", label: "Sí" },
        { id: "fuma_no", icon: "🚭", label: "No" },
      ],
    },

    {
      id: 13,
      type: "icons",
      question: "¿Con qué frecuencia consumes alcohol?",
      subtitle: "Elige la opción que más te represente.",
      options: [
        { id: "alcohol_casi_diario", icon: "🍷", label: "Casi a diario" },
        {
          id: "alcohol_pocas_veces_semana",
          icon: "🍸",
          label: "Unas cuantas veces a la semana",
        },
        { id: "alcohol_varias_mes", icon: "🥂", label: "Varias veces al mes" },
        { id: "alcohol_casi_nunca", icon: "🙅‍♀️", label: "Casi nunca" },
      ],
    },

    {
      id: 14,
      type: "icons",
      question: "¿Con qué frecuencia haces ejercicio?",
      subtitle: "Elige la opción que más te represente.",
      options: [
        { id: "ejercicio_diario", icon: "🚴", label: "A diario" },
        {
          id: "ejercicio_semana",
          icon: "🤸",
          label: "Unas cuantas veces a la semana",
        },
        { id: "ejercicio_mes", icon: "🗓️", label: "Varias veces al mes" },
        { id: "ejercicio_casi_nunca", icon: "🙅‍♀️", label: "Casi nunca" },
      ],
    },
    {
      id: 15,
      type: "icons",
      question: "¿Usas protector solar de forma habitual?",
      subtitle:
        "Responde con sinceridad, nos ayuda a personalizar las recomendaciones.",
      options: [
        { id: "usa_bloqueador_si", icon: "👍", label: "Sí" },
        { id: "usa_bloqueador_no", icon: "👎", label: "No" },
      ],
    },

    {
      id: 16,
      type: "icons",
      question: "¿Con qué frecuencia te limpias e hidratas la cara?",
      subtitle: "Elige la opción que mejor te describa.",
      options: [
        {
          id: "cuidado_mas_de_una_vez_dia",
          icon: "👌",
          label: "Más de una vez al día",
        },
        { id: "cuidado_una_vez_dia", icon: "🤞", label: "Una vez al día" },
        {
          id: "cuidado_varias_semana",
          icon: "✌️",
          label: "Unas cuantas veces a la semana",
        },
        { id: "cuidado_nunca", icon: "🙅", label: "Nunca" },
      ],
    },

    {
      id: 17,
      type: "icons",
      question: "¿Con qué frecuencia acudes a un especialista en cosmética?",
      subtitle: "Elige la opción que más te represente.",
      options: [
        { id: "derma_mensual", icon: "👌", label: "Una vez al mes o más" },
        {
          id: "derma_varios_meses",
          icon: "✌️",
          label: "Una vez cada varios meses",
        },
        { id: "derma_anual", icon: "🤏", label: "Una vez al año" },
        { id: "derma_nunca", icon: "🙅", label: "Nunca" },
      ],
    },

    {
      id: 18,
      type: "icons",
      question: "¿Cómo describirías tu dieta?",
      subtitle: "Elige la opción que mejor te describa.",
      options: [
        { id: "dieta_equilibrada", icon: "⚖️", label: "Equilibrada" },
        {
          id: "dieta_procesados",
          icon: "🍔",
          label: "Alto contenido de alimentos procesados",
        },
        { id: "dieta_veg", icon: "🥦", label: "Vegetariana o vegana" },
        {
          id: "dieta_proteinas",
          icon: "🥩",
          label: "Alto contenido de proteínas",
        },
        { id: "dieta_inconsistente", icon: "🧪", label: "Inconsistente" },
        { id: "dieta_otro", icon: "🧋", label: "Otro(a)" },
      ],
    },

    {
      id: 19,
      type: "icons",
      question:
        "¿Hay alguna molestia facial que notes de forma recurrente, como apretar la mandíbula, rechinar los dientes o dolores de cabeza frecuentes?",
      subtitle: "Elige una opción",
      options: [
        { id: "molestia_si", icon: "👍", label: "Sí" },
        { id: "molestia_no", icon: "👎", label: "No" },
        { id: "molestia_no_lo_se", icon: "🤷", label: "No lo sé" },
      ],
    },

    {
      id: 20,
      type: "icons",
      question:
        "¿Cuántas horas al día pasas delante de una pantalla (ordenador, teléfono, tableta, etc.)?",
      subtitle: "Elige una opción",
      options: [
        { id: "pantalla_-2h", icon: "⏱️", label: "Menos de 2 horas" },
        { id: "pantalla_2_5h", icon: "🕑", label: "2–5 horas" },
        { id: "pantalla_5_8h", icon: "🕔", label: "5–8 horas" },
        { id: "pantalla_8plus", icon: "⌛", label: "Más de 8 horas" },
      ],
    },

    {
      id: 21,
      type: "icons",
      question: "¿Con qué frecuencia notas tensión o malestar facial?",
      subtitle: "Elige una opción",
      options: [
        { id: "tension_menudo", icon: "😫", label: "A menudo" },
        { id: "tension_a_veces", icon: "😬", label: "A veces" },
        { id: "tension_casi_nunca", icon: "😐", label: "Casi nunca" },
        { id: "tension_nunca", icon: "🙅", label: "Nunca" },
      ],
    },

    {
      id: 22,
      type: "input",
      question: "¿Cómo te llamas?",
      placeholder: "Nombre",
      // helperText: "Solo letras y espacios.",
      validation: { kind: "name", maxLen: 40 },
    },

    {
      id: 23,
      type: "input",
      question: "¿Cuál es tu edad?",
      placeholder: "-- años",
      helperText: "Introduce tu edad real en años.",
      validation: { kind: "number", min: 16, max: 99 },
    },

    {
      id: 24,
      type: "plan-ready",
      // puedes opcionalmente personalizar panel derecho desde aquí
      features: [
        { icon: "💧", title: "Hidratación facial", value: "Normal" },
        { icon: "👩‍⚕️", title: "Perfección del rostro", value: "Clara" },
        { icon: "🧬", title: "Elasticidad de la piel", value: "Reducida" },
        { icon: "⚡", title: "Tensión facial", value: "Alto(a)" },
        { icon: "✨", title: "Luminosidad de la piel", value: "Aburrida" },
        { icon: "💪", title: "Tono muscular de la cara", value: "Débil" },
      ],
      photo: "/after-1.webp",
      ctaLabel: "CONTINUAR",
    },

    {
      id: 25,
      type: "icons",
      question: "¿Cuánto tiempo pretendes dedicarle a Face Yoga cada día?",
      subtitle: "Elige una opción",
      options: [
        { id: "tiempo_-5", icon: "🤏", label: "Menos de 5 minutos" },
        { id: "tiempo_5_10", icon: "✌️", label: "5–10 minutos" },
        { id: "tiempo_10_plus", icon: "🙌", label: "Más de 10 minutos" },
      ],
    },

    {
      id: 26,
      type: "checkboxes",
      question:
        "¿Cuáles son los objetivos principales que persigues y por los que quieres practicar Face Yoga?",
      subtitle: "Selecciona todas las opciones que correspondan",
      options: [
        {
          id: "objetivo_apariencia",
          icon: "👑",
          label: "Mejorar la apariencia de la piel",
        },
        { id: "objetivo_arrugas", icon: "👱‍♀️", label: "Reducir las arrugas" },
        {
          id: "objetivo_parpados",
          icon: "💁‍♀️",
          label: "Decir adiós a los párpados caídos",
        },
        { id: "objetivo_papada", icon: "👵", label: "Eliminar la papada" },
        { id: "objetivo_joven", icon: "🧒", label: "Lucir más joven" },
        { id: "objetivo_todo", icon: "☝️", label: "Todo lo anterior" },
      ],
    },

    {
      id: 27,
      type: "icons",
      question:
        "Una vez que consigas tener la piel perfecta con Face Yoga, ¿cómo crees que te vas a ver?",
      subtitle: "Elige la opción que más te represente.",
      options: [
        { id: "orgulloso", icon: "👍", label: "Estar orgulloso de mí mismo" },
        { id: "sexy", icon: "🥰", label: "Sentirme más sexy" },
        { id: "seguro", icon: "👑", label: "Más seguro" },
        { id: "todo_anterior", icon: "☝️", label: "Todo lo anterior" },
      ],
    },

    {
      id: 28,
      type: "icons",
      question: "¿Cuál sería tu recompensa tras alcanzar el objetivo?",
      subtitle: "Elige la opción que más te motive.",
      options: [
        { id: "recompensa_ropa", icon: "👗", label: "Comprar ropa nueva" },
        { id: "recompensa_fotos", icon: "📷", label: "Tomar más fotos" },
        {
          id: "recompensa_viaje",
          icon: "✈️",
          label: "Viajar a un lugar nuevo",
        },
        {
          id: "recompensa_amigos",
          icon: "🥂",
          label: "Pasar un rato divertido con amigos",
        },
        {
          id: "recompensa_dia_personal",
          icon: "😎",
          label: "Tomarse un día personal",
        },
        { id: "recompensa_otro", icon: "🎁", label: "Otro(a)" },
      ],
    },
    {
      id: 29,
      type: "prediction-carousel",
      deadlineMonths: 1, // ← “antes del {fecha}” (hoy + 1 mes)
      images: {
        before: "/before-1.webp",
        after: "/after-1.webp",
        beforeLabel: "Ahora",
        afterLabel: "Tu meta",
      },
      badFeatures: [
        { icon: "💧", title: "Hidratación facial", value: "Deshidratada" },
        { icon: "👩‍⚕️", title: "Perfección del rostro", value: "Clara" },
        { icon: "🧬", title: "Elasticidad de la piel", value: "Reducida" },
        { icon: "⚡", title: "Tensión facial", value: "Alto(a)" },
        { icon: "💡", title: "Luminosidad de la piel", value: "Aburrida" },
        { icon: "💪", title: "Tono muscular de la cara", value: "Débil" },
      ],
      goodFeatures: [
        { icon: "💧", title: "Hidratación facial", value: "Bien hidratada" },
        { icon: "👩‍⚕️", title: "Perfección del rostro", value: "Clara" },
        { icon: "🧬", title: "Elasticidad de la piel", value: "Mejorada" },
        { icon: "⚡", title: "Tensión facial", value: "Relajada" },
        { icon: "💡", title: "Luminosidad de la piel", value: "Radiante" },
        { icon: "💪", title: "Tono muscular de la cara", value: "Aumentado" },
      ],
      ctaLabel: "CONTINUAR",
    },
    {
      id: 30,
      type: "analyzing",
      headline: "¡ESPERA! ¡Tu programa personal está en marcha!",
      // opcional: reemplaza los textos si quieres
      steps: [
        "Identificando hábitos de estilo de vida…",
        "Midiendo edad metabólica…",
        "Encontrando ejercicios adecuados…",
        "Investigando causas subyacentes…",
      ],
      durationMs: 8000, // (opcional) ajusta la velocidad
    },
  ],
  // data/quizContent.js (añade dentro de export const quizContent = {...})
  result: {
    priceUSD: 9.9,
    regularUSD: 29,
    productName: "Gemini Love Language — 100 Magic Phrases",
    paymentNote: "Pago seguro vía ClickBank · Acceso inmediato",
    topBar: {
      textLeft:
        "Oferta especial por tiempo limitado — acceso hoy por $9.90 USD · Garantía total 60 días · Cierra en:",
    },
    vslMinutes: "6–7",
    bulletsMicro: [
      "GÉMINIS puede verse caliente/frío… no es desinterés: es código.",
      "Si hablas su Love Language, su mente hace “click” y se activa contigo.",
      "Te doy 100 frases listas para usar (texto/voz) por $9.90.",
      "Aplicas HOY → ves señales (respuestas, iniciativas, plan) desde esta semana.",
    ],
    author: {
      line1:
        "De Anna Kovach, astróloga de relaciones (bestsellers + miles de clientas en todo el mundo).",
      line2:
        "Llevo casi dos décadas ayudando a mujeres a entender y conectar de verdad con su hombre GÉMINIS — sin juegos, con comunicación clara, directa y magnética.",
    },
    offer: {
      title: "Lo que te llevas por $9.90",
      items: [
        "100 frases exactas para cada situación: cuando se aleja, cuando está ocupado, cuando quieres que abra su corazón, cuando buscas compromiso.",
        "Cuándo usarlas y por qué funcionan (guía rápida para no equivocarte).",
        "Ejemplos de texto listos para WhatsApp/DM (copiar/pegar).",
        "Mapa de “hot buttons” de Géminis: lo que AMA / lo que ENFRÍA.",
        "Checklist 3-Pasos para convertir cualquier charla en conexión real.",
      ],
      bonusesTitle: "Bonos hoy incluidos (solo en esta página):",
      bonuses: [
        "“30 Hot Love Secrets — Géminis”: hábitos sencillos para que te vea única.",
        "Answer Key del Quiz: explico las preguntas y cómo subir tu score.",
        "Mini-Guía Mercury & Venus: su forma de pensar y amar (en fácil).",
      ],
    },
    whyWorks:
      "GÉMINIS reacciona a palabras y estímulos mentales. Cuando usas las frases correctas, él te percibe interesante, cómplice, segura. No es magia rara: es astrología aplicada a la comunicación. Tú cambias “qué” y “cómo” dices… él cambia qué siente y cómo responde.",
    beforeAfter: [
      "Antes: te deja en “visto” / Después: propone plan el fin de semana.",
      "Antes: charla tibia / Después: coqueteo + señal de interés.",
      "Antes: evita hablar de futuro / Después: abre sobre lo que quiere contigo.",
    ],
    testimonials: [
      "“En 2 semanas cambió el tono: ahora él inicia las conversaciones.” — D.",
      "“Aprendí cuándo darle aire y cuándo ir profundo. Cero dramas.” — L.",
      "“Copié 2 textos y a los 10 minutos estaba haciendo planes.” — A.",
    ],
    guarantee:
      "Pruébalo 60 días, sin riesgo. If no sientes mejora en conexión/comunicación con tu Géminis, pides reembolso y listo. Tu compra está protegida.",
    valueStack: {
      lines: [
        "📘 100 Magic Phrases (PDF + ejemplos para texto/voz) — $19 valor",
        "🔑 Answer Key del Quiz (aprende y corrige hoy) — $9 valor",
        "💎 30 Hot Love Secrets — Géminis — $9 valor",
        "🧭 Mini-Guía Mercury & Venus — $7 valor",
      ],
      total: "Valor total: $44 → Hoy: $9.90 (solo aquí)",
    },
    faq: [
      [
        "¿Funciona si él está distante?",
        "Sí. Hay frases puente para reabrir conversación sin presión.",
      ],
      [
        "¿Y si no cree en astrología?",
        "No importa: son mensajes prácticos que mejoran la comunicación.",
      ],
      [
        "¿Cuándo veo cambios?",
        "Muchas ven señales en días; otras en 1–2 semanas.",
      ],
      ["¿Qué recibo exactamente?", "Acceso digital inmediato (PDF/guías)."],
      ["¿Y si no me sirve?", "Reembolso 60 días. Sin preguntas."],
    ],
    trust: {
      line1:
        "Pago seguro vía ClickBank · Acceso inmediato · Soporte al cliente",
      policies: ["Reembolso 60 días", "Privacidad", "Términos"],
    },
    // Texto de CTA
    cta: {
      addToCart: "Añadir al carrito — $9.90",
      yesAccess: "Sí, quiero acceso ahora — $9.90",
      wantChanges: "Quiero esos cambios — $9.90",
      accessNow: "Acceso inmediato — $9.90",
      addCart: "Agregar al carrito — $9.90",
      startToday: "Sí, quiero empezar hoy — $9.90",
    },
  },
};
