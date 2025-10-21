export const quizContent = {
  intro: {
    question: "Dile lo correcto… y haz que te busque",
    subtitle:
      "En 3 minutos, descubre lo que su signo necesita oír para quedarse clavado contigo (y lo que lo enfría al instante).",
    lead: "¿Batallas para <strong>“leerlo”</strong>? ¿Sientes que un día está encima y al otro se aleja? ¿Quieres <strong>atraerlo, engancharlo</strong> y que <strong>él dé el siguiente paso</strong>?",
    pains: [
      "¿Te manda señales mixtas y no sabes qué decir?",
      "¿Temes espantarlo por decir lo equivocado?",
      "¿Quieres que la conexión fluya sin perseguirlo?",
    ],
    pitch:
      "Toma el Quiz <strong>“Atracción Cósmica”</strong> (<strong>GRATIS</strong>). Te revela <strong>lo que vuelve a su signo obsesionado</strong>… y te da <strong>frases exactas</strong> para usar <strong>hoy</strong>.",
    promise:
      "Contesta <strong>20 preguntas</strong> (≈ <strong>3 minutos</strong>). Obtén tu <strong>puntaje</strong> + <strong>Guía de Respuestas</strong> con lo que su signo ama y odia en el amor.",
    quickWin:
      "Aplica <strong>3 frases</strong> hoy mismo y nota cómo se acerca (sí, rápido).",
    author:
      "Autora: Anna Kovach, astróloga de relaciones (bestsellers + miles de clientas).",
    legal: "Gratis: quiz y reporte. Después podrás ver recursos opcionales.",
    disclaimer:
      "Tip: Si no sabes su hora exacta, elige el signo solar que conozcas. Podrás ajustar más adelante.",
    options: [
      { id: "aries", label: "Aries", dates: "21 Mar–19 Abr", emoji: "♈️" },
      { id: "tauro", label: "Tauro", dates: "20 Abr–20 May", emoji: "♉️" },
      { id: "geminis", label: "Géminis", dates: "21 May–20 Jun", emoji: "♊️" },
      { id: "cancer", label: "Cáncer", dates: "21 Jun–22 Jul", emoji: "♋️" },
      { id: "leo", label: "Leo", dates: "23 Jul–22 Ago", emoji: "♌️" },
      { id: "virgo", label: "Virgo", dates: "23 Ago–22 Sep", emoji: "♍️" },
      { id: "libra", label: "Libra", dates: "23 Sep–22 Oct", emoji: "♎️" },
      {
        id: "escorpio",
        label: "Escorpio",
        dates: "23 Oct–21 Nov",
        emoji: "♏️",
      },
      {
        id: "sagitario",
        label: "Sagitario",
        dates: "22 Nov–21 Dic",
        emoji: "♐️",
      },
      {
        id: "capricornio",
        label: "Capricornio",
        dates: "22 Dic–19 Ene",
        emoji: "♑️",
      },
      { id: "acuario", label: "Acuario", dates: "20 Ene–18 Feb", emoji: "♒️" },
      { id: "piscis", label: "Piscis", dates: "19 Feb–20 Mar", emoji: "♓️" },
    ],
  },
  questions: [
    // quizContent.js (fragmento)
    {
      id: 1,
      type: "buttons",
      question: "¿Cuál es su signo zodiacal?",
      subtitle: "Elige el signo del hombre que te gusta",
      options: [
        { id: "aries", label: "♈ Aries · 21 Mar–19 Abr", nameEs: "Aries" },
        { id: "tauro", label: "♉ Tauro · 20 Abr–20 May", nameEs: "Tauro" },
        {
          id: "geminis",
          label: "♊ Géminis · 21 May–20 Jun",
          nameEs: "Géminis",
        },
        { id: "cancer", label: "♋ Cáncer · 21 Jun–22 Jul", nameEs: "Cáncer" },
        { id: "leo", label: "♌ Leo · 23 Jul–22 Ago", nameEs: "Leo" },
        { id: "virgo", label: "♍ Virgo · 23 Ago–22 Sep", nameEs: "Virgo" },
        { id: "libra", label: "♎ Libra · 23 Sep–22 Oct", nameEs: "Libra" },
        {
          id: "escorpio",
          label: "♏ Escorpio · 23 Oct–21 Nov",
          nameEs: "Escorpio",
        },
        {
          id: "sagitario",
          label: "♐ Sagitario · 22 Nov–21 Dic",
          nameEs: "Sagitario",
        },
        {
          id: "capricornio",
          label: "♑ Capricornio · 22 Dic–19 Ene",
          nameEs: "Capricornio",
        },
        {
          id: "acuario",
          label: "♒ Acuario · 20 Ene–18 Feb",
          nameEs: "Acuario",
        },
        { id: "piscis", label: "♓ Piscis · 19 Feb–20 Mar", nameEs: "Piscis" },
      ],
    },

    {
      id: 2,
      type: "icons",
      question: "Ahora, selecciona tu signo:",
      subtitle: "Así ajustamos las frases a la química entre ambos.",
      options: [
        { id: "yo_aries", icon: "♈️", label: "Soy Aries" },
        { id: "yo_tauro", icon: "♉️", label: "Soy Tauro" },
        { id: "yo_geminis", icon: "♊️", label: "Soy Géminis" },
        { id: "yo_cancer", icon: "♋️", label: "Soy Cáncer" },
        { id: "yo_leo", icon: "♌️", label: "Soy Leo" },
        { id: "yo_virgo", icon: "♍️", label: "Soy Virgo" },
        { id: "yo_libra", icon: "♎️", label: "Soy Libra" },
        { id: "yo_escorpio", icon: "♏️", label: "Soy Escorpio" },
        { id: "yo_sagitario", icon: "♐️", label: "Soy Sagitario" },
        { id: "yo_capricornio", icon: "♑️", label: "Soy Capricornio" },
        { id: "yo_acuario", icon: "♒️", label: "Soy Acuario" },
        { id: "yo_piscis", icon: "♓️", label: "Soy Piscis" },
      ],
    },

    {
      id: 3,
      type: "icons",
      // Dinámico: usa el signo elegido en la pregunta 1
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Cuando tu hombre ${signo} te habla, normalmente…`;
      },
      subtitle: "Elige la opción que mejor describe cómo se comunica contigo.",
      options: [
        {
          id: "ligero",
          icon: "💬",
          label: "Platica aquí y allá, pero no muy en profundo",
        },
        {
          id: "largo",
          icon: "🗣️",
          label:
            "Cuenta historias, hace chistes y quiere conversaciones largas",
        },
        {
          id: "corto",
          icon: "🙈",
          label: "Es breve, se distrae o evita hablar",
        },
      ],
    },

    {
      id: 4,
      type: "icons",
      question: "Cuando le escribes, él…",
      subtitle: "Elige la opción que mejor lo describe.",
      options: [
        {
          id: "ignora",
          icon: "🙄",
          label: "Ignora tus mensajes o responde con monosílabos",
        },
        {
          id: "tarde",
          icon: "⌛",
          label: "Responde al rato, pero no siempre con constancia",
        },
        {
          id: "rapido",
          icon: "⚡",
          label: "Responde rápido y suele iniciar conversaciones juguetonas",
        },
      ],
    },

    {
      id: 5,
      type: "icons",
      question: (answers = {}) => {
        const id = answers[1];
        const mapEs = {
          // ids en español
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
          // ids en inglés (por si tu Q1 usó estos)
          taurus: "Tauro",
          gemini: "Géminis",
          scorpio: "Escorpio",
          sagittarius: "Sagitario",
          capricorn: "Capricornio",
          aquarius: "Acuario",
          pisces: "Piscis",
        };
        const signo = mapEs[id] || "su signo";
        return `Contigo, tu hombre ${signo} suele…`;
      },
      subtitle: "Elige la opción que mejor lo describe.",
      options: [
        {
          id: "curioso",
          icon: "🧠",
          label: "Actuar curioso, preguntarte qué piensas y debatir ideas",
        },
        {
          id: "escucha",
          icon: "👂",
          label: "Escuchar, pero sin mostrarse muy involucrado",
        },
        {
          id: "aburrido",
          icon: "😐",
          label: "Parecer aburrido o desinteresado en lo que dices",
        },
      ],
    },

    {
      id: 6,
      type: "icons",
      question: (answers = {}) => {
        const id = answers[1];
        const mapEs = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
          // por si en la id:1 usaste ids en inglés:
          taurus: "Tauro",
          gemini: "Géminis",
          scorpio: "Escorpio",
          sagittarius: "Sagitario",
          capricorn: "Capricornio",
          aquarius: "Acuario",
          pisces: "Piscis",
        };
        const signo = mapEs[id] || "su signo";
        return `Cuando estás molesta, tu hombre ${signo}…`;
      },
      subtitle: "Elige la opción que mejor lo describe.",
      options: [
        {
          id: "evita",
          icon: "🫥",
          label: "Evita el tema o cambia de conversación",
        },
        {
          id: "logico",
          icon: "🧠",
          label: "Reconoce tus emociones pero se mantiene lógico",
        },
        {
          id: "aligera",
          icon: "😂",
          label: "Lo habla contigo e intenta hacerte reír o aligerar las cosas",
        },
      ],
    },

    {
      id: 7,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Con sus amigos, tu hombre ${signo}…`;
      },
      subtitle:
        "Elige lo que más se parece a su comportamiento cuando están con su grupo.",
      options: [
        {
          id: "lleva_pero_poco",
          icon: "👥",
          label: "Te lleva, pero casi no interactúa contigo ahí",
        },
        {
          id: "presenta_orgullo",
          icon: "🎉",
          label: "Te presenta con orgullo y te incluye en las conversaciones",
        },
        {
          id: "distante_coquetea",
          icon: "😏",
          label: "Se muestra distante o coquetea con otras personas",
        },
      ],
    },

    {
      id: 8,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Al hacer planes, tu hombre ${signo}…`;
      },
      subtitle:
        "Elige lo que mejor describe cómo se comporta al planear con contigo.",
      options: [
        {
          id: "entusiasta_propone",
          icon: "🎉",
          label: "Sugiere con entusiasmo cosas divertidas para hacer juntos",
        },
        {
          id: "cancela_evita",
          icon: "❌",
          label: "A menudo cancela o evita planear",
        },
        {
          id: "acepta_no_inicia",
          icon: "🤝",
          label: "Acepta lo que propones pero casi nunca inicia",
        },
      ],
    },

    {
      id: 9,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Cuando están separados, tu hombre ${signo}…`;
      },
      subtitle:
        "Elige lo que más se parece a su forma de mantenerse en contacto.",
      options: [
        {
          id: "casi_no_contacta",
          icon: "🕳️",
          label: "Casi nunca se comunica",
        },
        {
          id: "memes_actualiza",
          icon: "😂",
          label: "Te envía memes, actualizaciones o pensamientos random",
        },
        {
          id: "a_veces_inconsistente",
          icon: "📱",
          label: "A veces escribe, pero de forma inconsistente",
        },
      ],
    },

    {
      id: 10,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `En momentos románticos, tu hombre ${signo}…`;
      },
      subtitle:
        "Elige lo que más describe su actitud cuando están en plan romántico.",
      options: [
        {
          id: "inquieto_distante",
          icon: "😶‍🌫️",
          label: "Se muestra inquieto o algo distante",
        },
        {
          id: "dulce_coqueto",
          icon: "💞",
          label: "Habla dulce, susurra cumplidos y coquetea sin parar",
        },
        {
          id: "carinoso_poco_verbal",
          icon: "🤍",
          label: "Demuestra cariño, pero con menos juego verbal",
        },
      ],
    },

    {
      id: 11,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Cuando compartes tus sueños, tu hombre ${signo}…`;
      },
      subtitle:
        "Elige la opción que mejor describe cómo reacciona a tus metas e ideas.",
      options: [
        {
          id: "curioso_entusiasmado",
          icon: "✨",
          label: "Se muestra curioso y entusiasmado con tus ideas",
        },
        {
          id: "escucha_poco_aporta",
          icon: "👂",
          label: "Escucha pero aporta poco",
        },
        {
          id: "desestima_distracto",
          icon: "🙄",
          label: "Actúa despectivo o distraído",
        },
      ],
    },
    {
      id: 12,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Si otro hombre coquetea contigo, tu hombre ${signo}…`;
      },
      subtitle: "Elige lo que más se parece a su reacción.",
      options: [
        {
          id: "ignora",
          icon: "😐",
          label: "No le importa o lo ignora",
        },
        {
          id: "bromea_sin_reaccion",
          icon: "😅",
          label: "Lo toma a broma pero no reacciona fuerte",
        },
        {
          id: "jugueton_compite",
          icon: "🔥",
          label: "Se pone juguetón y compite por tu atención",
        },
      ],
    },
    {
      id: 13,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Cuando tu hombre ${signo} demuestra amor, normalmente lo hace…`;
      },
      subtitle: "Elige lo que mejor describe cómo expresa su cariño.",
      options: [
        {
          id: "charla_mente_activa",
          icon: "🧠",
          label: "Hablando sin parar contigo y manteniendo tu mente estimulada",
        },
        {
          id: "pequenos_favores",
          icon: "🎁",
          label: "Haciendo pequeños favores aquí y allá",
        },
        {
          id: "evita_intimidad_profunda",
          icon: "🧊",
          label: "Evitando la intimidad más profunda",
        },
      ],
    },
    {
      id: 14,
      type: "icons",
      question: "En las citas, él…",
      subtitle: "Elige lo que más se parece a su comportamiento cuando salen.",
      options: [
        {
          id: "distraido_aburrido",
          icon: "😐",
          label: "Parece distraído o aburrido",
        },
        {
          id: "disfruta_no_atento",
          icon: "🙂",
          label: "La pasa bien, pero no es muy atento",
        },
        {
          id: "te_divierte_compromete",
          icon: "😂",
          label: "Se asegura de que te diviertas, te rías y estés involucrada",
        },
      ],
    },
    {
      id: 15,
      type: "icons",
      question: (answers) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
        };
        const signo = map[answers?.[1]] || "de su signo";
        return `Cuando tienes un logro, tu hombre ${signo}…`;
      },
      subtitle: "Elige cómo reacciona ante tus éxitos.",
      options: [
        {
          id: "presume_celebra",
          icon: "🏆",
          label: "Presume de ti y celebra tus victorias",
        },
        {
          id: "felicita_cambia_tema",
          icon: "👏",
          label: "Dice “felicidades”, pero enseguida cambia de tema",
        },
        {
          id: "casi_no_reacciona",
          icon: "😶",
          label: "Casi no reacciona",
        },
      ],
    },

    {
      id: 16,
      type: "icons",
      question: "Cuando él dice “te amo”, es…",
      subtitle: "Elige la opción que mejor encaja con su estilo.",
      options: [
        { id: "raro_o_nunca", icon: "🫥", label: "Raro o casi nunca lo dice" },
        {
          id: "a_veces_inconstante",
          icon: "⏳",
          label: "A veces lo dice, pero no es consistente",
        },
        {
          id: "jugueton_y_frecuente",
          icon: "💘",
          label:
            "Juguetón, lo repite seguido y lo respalda con una conexión viva",
        },
      ],
    },

    {
      id: 17,
      type: "icons",
      question: "En general, su energía hacia ti se siente…",
      subtitle: "Elige lo que mejor describe su vibra contigo.",
      options: [
        {
          id: "calida_inconsistente",
          icon: "🌦️",
          label: "Cálida pero inconsistente",
        },
        {
          id: "distante_desinteres",
          icon: "🪹",
          label: "Distante o desinteresado",
        },
        {
          id: "emocionado_curioso",
          icon: "⚡",
          label: "Emocionado, curioso y mentalmente involucrado",
        },
      ],
    },
    {
      id: 18,
      type: "input",
      question: "¿Cómo te llamas?",
      placeholder: "Escribe tu nombre...",
      helperText: "Lo usaremos para personalizar tu guía y tus frases exactas.",
    },
    {
      id: 19,
      type: "analyzing",
      headline: (answers = {}) => {
        const raw = (answers[18] || "").toString().trim();
        const name = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "Tú";
        return `${name}, estamos calculando su <span class='text-[var(--color-primary)] underline'>Nivel de Amor por ti</span>…`;
      },
      subheadline: (answers = {}) => {
        const map = {
          aries: "Aries",
          tauro: "Tauro",
          geminis: "Géminis",
          cancer: "Cáncer",
          leo: "Leo",
          virgo: "Virgo",
          libra: "Libra",
          escorpio: "Escorpio",
          sagitario: "Sagitario",
          capricornio: "Capricornio",
          acuario: "Acuario",
          piscis: "Piscis",
          taurus: "Tauro",
          gemini: "Géminis",
          scorpio: "Escorpio",
          sagittarius: "Sagitario",
          capricorn: "Capricornio",
          aquarius: "Acuario",
          pisces: "Piscis",
        };
        const hisSign = map[answers?.[1]] || "su signo";
        const raw = (answers[18] || "").toString().trim();
        const name = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "ti";
        return `Estimando <strong>cuánto te ama</strong> tu hombre ${hisSign}: señales de chat, iniciativa, conexión mental y estilo romántico. Ajustando <strong>el plan personalizado</strong> para elevar su amor por ti hoy.`;
      },
      durationMs: 5200,
      testimonials: [
        {
          avatar: "/testi-paola.jpg",
          name: "Paola Rivera",
          handle: "@pao.rivera",
          rating: 5,
          text: "soy libra y él aries. probé 3 frases del reporte y... literal me escribió en la noche para vernos. cero dramas, pura chispa 🔥",
        },
        {
          avatar: "/testi-daniela.jpg",
          name: "Daniela Gómez",
          handle: "@danygomez",
          rating: 5,
          text: "con un géminis era puro “sí/no”. usé las frases tal cual y empezó a mandarme memes y a proponer planes. no sé cómo, pero funcionó jajaja",
        },
        {
          avatar: "/testi-alejandra.jpg",
          name: "Alejandra Torres",
          handle: "@ale.torres",
          rating: 5,
          text: "él es escorpio. apliqué las de “enganche mental” y al día siguiente me habló (tempranísimo). el finde me presentó con sus amigos 😳",
        },
      ],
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
