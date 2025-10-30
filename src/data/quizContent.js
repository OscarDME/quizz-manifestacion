export const quizContent = {
  questions: [
    // quizContent.js (fragmento)
    {
      id: 1,
      type: "intro-carousel",
      question: "Una forma revolucionaria de manifestar tu vida soñada",
      subtitle:
        "Transforma tu vida con el primer libro de manifestación 100% personalizado. Atrae amor, éxito y abundancia con facilidad.",
      images: [
        "/intro/1.webp",
        "/intro/2.webp",
        "/intro/3.webp",
        "/intro/4.webp",
        "/intro/5.webp",
        "/intro/6.webp",
        "/intro/7.webp",
        "/intro/8.webp",
        "/intro/9.webp",
        "/intro/10.webp",
        "/intro/11.webp",
        "/intro/12.webp",
        "/intro/13.webp",
        "/intro/14.webp",
        "/intro/15.webp",
        "/intro/16.webp",
        "/intro/17.webp",
        "/intro/18.webp",
        "/intro/19.webp",
        "/intro/20.webp",
      ],
    },

    {
      id: 2,
      type: "info",
      imageSrc: "/intro/info-1.webp", // cámbiala si usas otra
      imageAlt: "Libro personalizado de manifestación",
      headline: "¡Mereces todo lo que deseas! ✨🙌",
      body: `
        <p>Desde hace más de 5 años, hemos perfeccionado el quiz ideal para ayudarte a descubrir tus <strong>verdaderos deseos</strong> y tus <strong>fortalezas ocultas</strong>.</p>
        <p>Este quiz nos da lo necesario para crear tu <strong>libro de manifestación personalizado</strong>, adaptado a tu <strong>personalidad</strong>, <strong>estilo de vida</strong> y <strong>metas</strong>.</p>
        <p><strong>Tus respuestas determinarán el resultado de este libro</strong>, así que tómate tu tiempo, lee con atención y responde con sinceridad.</p>
      `,
      ctaLabel: "Continuar",
    },

    {
      id: 3,
      type: "icons",
      question: "¿Qué tan familiar eres con la manifestación?",
      subtitle: "Elige una opción",
      options: [
        { id: "nuevo", icon: "🤷", label: "Soy nuevo/a en esto" },
        {
          id: "algunas_tecnicas",
          icon: "🤌",
          label: "He probado un par de técnicas",
        },
        {
          id: "familiar",
          icon: "👌",
          label: "Estoy familiarizado/a con la manifestación",
        },
      ],
    },

    {
      id: 4,
      type: "info-bullets",
      imageSrc: "/intro/info-2.webp", // cambia por la que tengas
      imageAlt: "Libro de manifestación personalizado",
      question: "¿Cómo funciona la manifestación?",
      subtitle: `
    La manifestación alinea tu energía con tus deseos y convierte la intención en realidad.
    Tu libro personalizado te ayudará a atraer <strong>amor, abundancia y confianza</strong> más rápido que nunca, y a crear la vida que siempre has querido.
  `,
      bullets: [
        "Rompe la duda y libera creencias limitantes",
        "Alinea tu energía: magnética, segura e imparable",
        "Recibe lo que de verdad deseas — amor, alegría, abundancia",
        "Vive la vida con la que siempre has soñado",
      ],
      ctaLabel: "Continuar",
    },

    {
      id: 5,
      type: "buttons",
      question: "¿Cuál es tu rango de edad?",
      subtitle: "", // opcional
      options: [
        { id: "18_24", label: "18–24" },
        { id: "25_34", label: "25–34" },
        { id: "35_44", label: "35–44" },
        { id: "45_54", label: "45–54" },
        { id: "55_plus", label: "55+" },
      ],
    },

    {
      id: 6,
      type: "icons",
      question: "¿Sientes que mereces más en esta vida?",
      subtitle: "Elige una opción",
      options: [
        { id: "merece_si", icon: "⭐", label: "Sí, sé que merezco más" },
        { id: "merece_aveces", icon: "🤔", label: "A veces me siento así" },
        { id: "merece_no_pensado", icon: "🤷‍♀️", label: "No lo he pensado" },
      ],
    },

    {
      id: 7,
      type: "checkboxes",
      question: "¿Qué significa el éxito para ti?",
      subtitle: "Selecciona todas las que apliquen:",
      options: [
        { id: "exito_amor", icon: "❤️", label: "Una vida amorosa increíble" },
        { id: "exito_abundancia", icon: "💸", label: "Abundancia" },
        { id: "exito_carrera", icon: "💼", label: "Una carrera plena" },
        { id: "exito_fama", icon: "🌟", label: "Fama" },
        {
          id: "exito_confianza",
          icon: "💪",
          label: "Sentirme segura/o y con confianza",
        },
        { id: "exito_sin_estres", icon: "🌴", label: "Una vida sin estrés" },
        { id: "exito_todo", icon: "✨", label: "Todo lo anterior" },
      ],
    },

    {
      id: 8,
      type: "icons",
      question: "¿Qué te está frenando para vivir tu vida soñada?",
      subtitle: "Elige la opción que más te describa.",
      options: [
        { id: "limiting_beliefs", icon: "💭", label: "Creencias limitantes" },
        {
          id: "no_time_energy",
          icon: "⏳",
          label: "No tengo suficiente tiempo o energía",
        },
        { id: "lack_confidence", icon: "😔", label: "Falta de confianza" },
        {
          id: "confusion_start",
          icon: "🤔",
          label: "Confusión sobre por dónde empezar",
        },
        {
          id: "fear_failure_success",
          icon: "😨",
          label: "Miedo al fracaso o al éxito",
        },
        {
          id: "outside_control",
          icon: "🌪️",
          label: "Circunstancias fuera de mi control",
        },
        { id: "other", icon: "❓", label: "Otro" },
      ],
    },

    {
      id: 9,
      type: "generating",
      headline: "Estamos generando la primera parte de tu libro…",
      durationMs: 6500, // ajusta si lo quieres más rápido/lento
    },

    {
      id: 10,
      type: "info-benefits",
      imageSrc: "/intro/info-3.webp",
      imageAlt: "Beneficios del libro personalizado",
      question: `Beneficios de tu <strong class="text-[var(--color-primary)]">libro de manifestación personalizado</strong>`,
      bullets: [
        `<strong>Rituales diarios a tu medida</strong> para atraer amor, dinero, éxito, abundancia y claridad.`,
        `<strong>Afirmaciones poderosas</strong> para subir confianza, fortalecer tu conexión espiritual y elevar tu energía.`,
        `<strong>Acompañamiento experto</strong> para detectar bloqueos ocultos y desbloquear tu máximo potencial.`,
        `<strong>Técnicas comprobadas</strong> para convertir tus sueños y deseos más profundos en realidad.`,
        `<strong>Tips y herramientas</strong> para liberarte por fin del miedo, la duda y la auto-sabotaje.`,
      ],
      ctaLabel: "Continuar",
    },

    {
      id: 11,
      type: "checkboxes",
      question: "¿Qué quieres atraer a tu vida?",
      subtitle: "Selecciona al menos una opción.",
      options: [
        { id: "wealth", icon: "💰", label: "Riqueza" },
        { id: "love", icon: "❤️", label: "Amor" },
        { id: "growth", icon: "✨", label: "Crecimiento personal" },
        { id: "career", icon: "💼", label: "Éxito profesional" },
        { id: "health", icon: "🧘", label: "Salud y bienestar" },
        { id: "peace", icon: "😊", label: "Paz interior y felicidad" },
      ],
    },

    {
      id: 12,
      type: "icons",
      question:
        "¿Cuándo fue la última vez que te sentiste realmente feliz y con confianza en ti?",
      subtitle: "Elige una opción",
      options: [
        { id: "hace_mucho", icon: "😢", label: "Hace mucho tiempo" },
        { id: "hace_poco", icon: "🤷‍♀️", label: "Hace poco" },
        { id: "lo_siento_ahora", icon: "🤩", label: "Lo siento ahora" },
      ],
    },

    {
      id: 13,
      type: "icons",
      question: "¿Te sientes alineado con tu verdadero propósito de vida?",
      subtitle: "Elige una opción",
      options: [
        {
          id: "atrapado_perdido",
          icon: "☹️",
          label: "Me siento estancado y perdido",
        },
        {
          id: "aun_descifrando",
          icon: "🤷‍♀️",
          label: "Aún lo estoy descifrando",
        },
        { id: "si_alineado", icon: "🤩", label: "Sí, estoy alineado" },
      ],
    },

    {
      id: 14,
      type: "checkboxes",
      question: "¿Qué te gustaría mejorar en tu vida personal?",
      subtitle: "Selecciona todas las que apliquen.",
      options: [
        { id: "confianza", icon: "💪", label: "Ganar más confianza" },
        { id: "crecimiento_esp", icon: "🧘‍♀️", label: "Crecer espiritualmente" },
        {
          id: "superar_creencias",
          icon: "🧠",
          label: "Superar creencias y miedos limitantes",
        },
        {
          id: "atraer_personas",
          icon: "💞",
          label: "Atraer a las personas que deseo",
        },
        {
          id: "poder_interior",
          icon: "✨",
          label: "Desbloquear mi poder interior",
        },
        { id: "autocuidado", icon: "🫶", label: "Priorizar el autocuidado" },
        { id: "dejar_rumia", icon: "🌀", label: "Dejar de sobrepensar" },
        { id: "poner_limites", icon: "🚧", label: "Poner límites sanos" },
      ],
    },
    {
      id: 15,
      type: "icons",
      question: "¿Cuál es tu situación sentimental?",
      subtitle: "Elige la opción que mejor te describa.",
      options: [
        { id: "soltera", icon: "💔", label: "Soltera/o" },
        {
          id: "soltera_crush",
          icon: "💘",
          label: "Soltera/o, pero me gusta alguien",
        },
        { id: "en_relacion", icon: "💖", label: "En una relación" },
        { id: "casada", icon: "💍", label: "Casada/o" },
        { id: "complicado", icon: "❤️‍🩹", label: "Es complicado" },
      ],
    },

    {
      id: 16,
      type: "checkboxes",
      question: (ans) => {
        const s = ans?.[15];
        if (s === "soltera" || s === "soltera_crush")
          return "¿Cuáles son tus metas principales en el amor?";
        if (s === "en_relacion")
          return "¿Cuáles son tus metas principales en tu relación?";
        if (s === "casada")
          return "¿Cuáles son tus metas principales en tu matrimonio?";
        if (s === "complicado")
          return "¿Qué te gustaría lograr ahora en tu vida amorosa?";
        return "¿Cuáles son tus metas principales en el amor?";
      },
      subtitle: "Selecciona todas las que apliquen.",
      options: (ans) => {
        const s = ans?.[15];

        if (s === "soltera" || s === "soltera_crush") {
          return [
            {
              id: "encontrar_pareja",
              icon: "👩‍❤️‍👨",
              label: "Encontrar a la pareja ideal",
            },
            {
              id: "crush_enamore",
              icon: "💘",
              label: "Que mi crush se enamore de mí",
            },
            {
              id: "mejorar_vida_sexual",
              icon: "🔥",
              label: "Mejorar mi vida sexual",
            },
            { id: "casarme", icon: "💍", label: "Casarme" },
            { id: "formar_familia", icon: "🏡", label: "Formar una familia" },
            { id: "otro", icon: "🤔", label: "Otro" },
          ];
        }

        if (s === "en_relacion") {
          return [
            {
              id: "mas_feliz_relacion",
              icon: "🥰",
              label: "Ser más feliz en mi relación",
            },
            {
              id: "mejorar_vida_sexual",
              icon: "🔥",
              label: "Mejorar mi vida sexual",
            },
            {
              id: "mejorar_como_pareja",
              icon: "🤝",
              label: "Ser una mejor pareja",
            },
            {
              id: "arreglar_problemas",
              icon: "❤️‍🩹",
              label: "Arreglar problemas de la relación",
            },
            { id: "casarme", icon: "💍", label: "Casarme" },
            { id: "formar_familia", icon: "🏡", label: "Formar una familia" },
            { id: "otro", icon: "🤔", label: "Otro" },
          ];
        }

        if (s === "casada") {
          return [
            {
              id: "mas_feliz_matrimonio",
              icon: "🥰",
              label: "Ser más feliz en mi matrimonio",
            },
            {
              id: "mejorar_vida_sexual",
              icon: "🔥",
              label: "Mejorar mi vida sexual",
            },
            {
              id: "mejorar_como_pareja",
              icon: "🤝",
              label: "Ser una mejor pareja",
            },
            {
              id: "arreglar_problemas",
              icon: "❤️‍🩹",
              label: "Arreglar problemas de la relación",
            },
            {
              id: "formar_familia",
              icon: "🏡",
              label: "Construir/expandir la familia",
            },
            { id: "otro", icon: "🤔", label: "Otro" },
          ];
        }

        if (s === "complicado") {
          return [
            {
              id: "claridad_relacion",
              icon: "🧭",
              label: "Obtener claridad sobre la relación",
            },
            {
              id: "sanar_corazon",
              icon: "💗",
              label: "Sanar y fortalecer mi autoestima",
            },
            {
              id: "arreglar_problemas",
              icon: "❤️‍🩹",
              label: "Resolver problemas de la relación",
            },
            {
              id: "nueva_oportunidad",
              icon: "✨",
              label: "Abrirme a una nueva oportunidad",
            },
            { id: "limites_sanos", icon: "🛡️", label: "Poner límites sanos" },
            { id: "otro", icon: "🤔", label: "Otro" },
          ];
        }

        // Fallback
        return [
          {
            id: "encontrar_pareja",
            icon: "👩‍❤️‍👨",
            label: "Encontrar a la pareja ideal",
          },
          {
            id: "mejorar_vida_sexual",
            icon: "🔥",
            label: "Mejorar mi vida sexual",
          },
          {
            id: "arreglar_problemas",
            icon: "❤️‍🩹",
            label: "Arreglar problemas de la relación",
          },
          { id: "formar_familia", icon: "🏡", label: "Formar una familia" },
          { id: "otro", icon: "🤔", label: "Otro" },
        ];
      },
    },

    {
      id: 17,
      type: "checkboxes",
      question: "¿Qué es lo más importante para ti en una relación?",
      subtitle: "Selecciona todas las que apliquen.",
      options: [
        { id: "conexion_fisica", icon: "💋", label: "Conexión física" },
        { id: "conexion_emocional", icon: "💞", label: "Conexión emocional" },
        {
          id: "intereses_comp",
          icon: "🎨",
          label: "Intereses y pasatiempos compartidos",
        },
        {
          id: "seguridad_financiera",
          icon: "💰",
          label: "Seguridad financiera",
        },
        { id: "respeto_apoyo", icon: "🤝", label: "Respeto y apoyo mutuo" },
      ],
    },

    {
      id: 18,
      type: "icons",
      question: "¿Cómo es tu relación con el dinero?",
      subtitle: "Elige una opción",
      options: [
        {
          id: "preocupacion_constante",
          icon: "😟",
          label: "Siempre me preocupa el dinero",
        },
        {
          id: "quiero_mas_libertad",
          icon: "💵",
          label: "Quisiera más libertad financiera",
        },
        {
          id: "comodo_con_metas",
          icon: "😌",
          label: "Estoy cómoda/o, pero tengo metas más grandes",
        },
      ],
    },

    {
      id: 19,
      type: "checkboxes",
      question: "¿Cuáles son tus metas financieras?",
      subtitle: "Selecciona todas las que apliquen.",
      options: [
        {
          id: "ser_millonaria",
          icon: "💰",
          label: "Convertirme en millonaria/o",
        },
        {
          id: "estilo_de_vida_lujoso",
          icon: "💎",
          label: "Costear un estilo de vida lujoso",
        },
        {
          id: "viajar_sin_revisar",
          icon: "✈️",
          label: "Viajar sin revisar mi cuenta bancaria",
        },
        {
          id: "sin_estres_financiero",
          icon: "😌",
          label: "Vivir sin estrés financiero",
        },
        {
          id: "ingreso_pasivo_solido",
          icon: "💵",
          label: "Hacer un ingreso pasivo sólido",
        },
        { id: "retiro_temprano", icon: "🏖️", label: "Retirarme temprano" },
      ],
    },

    {
      id: 20,
      type: "images",
      question: "¿Qué hay en tu lista de deseos de lujo?",
      subtitle: "Selecciona la que más te represente.",
      min: 1,
      options: [
        { id: "auto_lujo", image: "/luxury/car.webp", label: "Auto de lujo" },
        {
          id: "ropa_disenador",
          image: "/luxury/designer.webp",
          label: "Piezas de diseñador",
        },
        {
          id: "joyeria_cara",
          image: "/luxury/jewels.webp",
          label: "Joyería costosa",
        },
        {
          id: "casa_suenos",
          image: "/luxury/house.webp",
          label: "Casa de ensueño",
        },
      ],
      noneOption: { id: "ninguna", label: "Ninguna de las anteriores" },
    },

    {
      id: 21,
      type: "checkboxes",
      question: "Cuando haga mi primer $1,000,000, voy a…",
      subtitle: "Selecciona todas las que apliquen.",
      options: [
        { id: "lujo", icon: "💎", label: "Darme gustos con artículos de lujo" },
        { id: "viajar", icon: "✈️", label: "Viajar por el mundo" },
        { id: "casa_suenos", icon: "🏠", label: "Comprar mi casa soñada" },
        { id: "invertir", icon: "💰", label: "Invertirlo y verlo crecer" },
        {
          id: "renunciar",
          icon: "🏖️",
          label: "Dejar mi trabajo y no volver a trabajar",
        },
        { id: "negocio", icon: "🚀", label: "Empezar mi propio negocio" },
        { id: "donar", icon: "🙌", label: "Donarlo a la caridad" },
      ],
    },

    {
      id: 22,
      type: "images",
      question: "¿Dónde te gustaría pasar tus próximas vacaciones?",
      subtitle: "Selecciona todas las que apliquen.",
      min: 1,
      options: [
        { id: "paris", label: "París", image: "/images/places/paris.jpg" },
        { id: "tokyo", label: "Tokio", image: "/images/places/tokyo.jpg" },
        {
          id: "maldives",
          label: "Maldivas",
          image: "/images/places/maldives.jpg",
        },
        { id: "dubai", label: "Dubái", image: "/images/places/dubai.jpg" },
        { id: "hawaii", label: "Hawái", image: "/images/places/hawaii.jpg" },
        { id: "bali", label: "Bali", image: "/images/places/bali.jpg" },
      ],
      noneOption: { id: "ninguna", label: "Ninguna de las anteriores" },
    },

    {
      id: 23,
      type: "images",
      question: "¿En qué tipo de casa te gustaría vivir?",
      subtitle: "Selecciona todas las que apliquen.",
      min: 1,
      noneLabel: "Ninguna de las anteriores",
      options: [
        {
          id: "coastal_modern",
          label: "Moderna costera",
          image: "/images/houses/coastal-modern.jpg",
        },
        {
          id: "luxury_cabin",
          label: "Cabaña de lujo",
          image: "/images/houses/luxury-cabin.jpg",
        },
        {
          id: "country_cottage",
          label: "Casa de campo",
          image: "/images/houses/country-cottage.jpg",
        },
        {
          id: "skyline_penthouse",
          label: "Ático con skyline",
          image: "/images/houses/skyline-penthouse.jpg",
        },
      ],
      noneOption: { id: "ninguna", label: "Ninguna de las anteriores" },
    },

    {
      id: 24,
      type: "buttons",
      question:
        "¿Qué nivel de compromiso tienes para crear la vida que quieres ahora mismo?",
      subtitle: "Elige una opción",
      options: [
        { id: "commit_full", label: "Quiero comprometerme al 100%" },
        {
          id: "motivated_need_direction",
          label: "Tengo motivación, pero necesito dirección",
        },
        {
          id: "want_change_feel_stuck",
          label: "Quiero cambiar, pero siento estancamiento",
        },
        { id: "just_thinking", label: "Solo lo estoy considerando" },
      ],
    },

    {
      id: 25,
      type: "generating",
      headline: "Estamos preparando la segunda parte de tu libro…",
      durationMs: 6500, // ajusta si quieres más rápido/lento
    },

    {
      id: 26,
      type: "icons",
      question: "¿Confías en tu intuición?",
      subtitle: "Elige una opción",
      options: [
        { id: "intuicion_si", icon: "❤️", label: "Sí, me guía en la vida" },
        { id: "intuicion_a_veces", icon: "🤔", label: "A veces, no siempre" },
        {
          id: "intuicion_no",
          icon: "🧠",
          label: "No, suelo sobrepensar y dudar",
        },
      ],
    },

    {
      id: 27,
      type: "icons",
      question: "¿Sientes a veces que el universo te envía un mensaje?",
      subtitle: "Elige una opción",
      options: [
        { id: "mensaje_a_menudo", icon: "✨", label: "Sí, a menudo" },
        { id: "mensaje_a_veces", icon: "🤔", label: "A veces" },
        { id: "mensaje_aun_no", icon: "⛔️", label: "Aún no" },
      ],
    },

    {
      id: 28,
      type: "icons",
      question: "¿Te consideras pesimista, optimista o realista?",
      subtitle: "Elige una opción",
      options: [
        { id: "optimista", icon: "🤩", label: "Optimista" },
        { id: "pesimista", icon: "☹️", label: "Pesimista" },
        { id: "realista", icon: "🙂", label: "Realista" },
      ],
    },
    {
      id: 29,
      type: "icons",
      question: "¿Con qué frecuencia sientes gratitud?",
      subtitle: "Elige una opción",
      options: [
        { id: "gratitud_diaria", icon: "🤩", label: "Todos los días" },
        { id: "gratitud_semana", icon: "🤔", label: "Varias veces por semana" },
        {
          id: "gratitud_eventos",
          icon: "🙂",
          label: "Solo cuando pasa algo grande",
        },
        {
          id: "gratitud_poco",
          icon: "😢",
          label: "No tan seguido como me gustaría",
        },
      ],
    },
    {
      id: 30,
      type: "icons",
      question:
        "¿Te animas a soltar lo que te frena para vivir la vida que quieres?",
      subtitle: "Elige una opción",
      options: [
        { id: "ready_yes", icon: "🤩", label: "Sí, doy el paso ahora" },
        { id: "ready_open", icon: "🤗", label: "Quiero intentarlo" },
        { id: "ready_not_sure", icon: "🤔", label: "Aún no lo tengo claro" },
      ],
    },
    {
      id: 31,
      type: "buttons",
      question:
        "¿Cuánto tiempo te gustaría dedicar a crear la vida de tus sueños?",
      subtitle: "", // opcional
      options: [
        { id: "t_5", label: "5 min/día" },
        { id: "t_10", label: "10 min/día" },
        { id: "t_15", label: "15 min/día" },
        { id: "t_20", label: "20+ min/día" },
      ],
    },
    {
      id: 32,
      type: "generating",
      headline: "Estamos generando la última parte de tu libro…",
      durationMs: 6500, // ajusta la velocidad si quieres
    },
    {
      id: 33,
      type: "input",
      question: "Escribe tu nombre o apodo",
      subtitle: "Se imprimirá en la portada de tu libro.",
      placeholder: "Tu nombre",
      helperText: "Máximo 30 caracteres.",
      validation: { kind: "name", maxLen: 30 },
    },
    {
      id: 34,
      type: "cover", // nuevo tipo
      question: "Personaliza la portada de tu libro:",
      subtitle: "Podrás cambiarlo más adelante si quieres.",
    },
    {
      id: 35,
      type: "cover-confirm",
      question: "¿Te gusta esta portada?",
      subtitle: "Si quieres, aún puedes cambiar el color o la ilustración.",
      // toma valores desde respuestas previas
      name: (ans) => ans?.[33] || "Tú",
      paletteId: (ans) => ans?.[34]?.paletteId || "baby",
      motifId: (ans) => ans?.[34]?.motifId || "butterfly",
      // copy de botones
      loveLabel: "¡Me encanta!",
      changeLabel: "Cambiarla",
    },
    {
      id: 36,
      type: "analyzing", // seguimos usando el mismo tipo
      // opcional: puedes pasar un título o stepsProp si quieres custom
      title: "Finalizando tu libro…",
      durationMs: 16000,
    },
    {
      id: 37,
      type: "congrats",
      // headline la traemos con el nombre y el emoji 🎉
      headline: (ans) => {
        const raw = ans?.[33] || "Tú";
        const nice =
          typeof raw === "string" && raw.trim()
            ? raw.trim().charAt(0).toUpperCase() + raw.trim().slice(1)
            : "Tú";
        return `¡Felicidades, ${nice}! Tu libro personalizado de manifestación está listo 🎉`;
      },
      // también guardamos el nombre por separado por si el componente lo quiere directo
      name: (ans) => ans?.[33] || "Tú",
      ctaLabel: "Ver mis resultados",
    },
    {
      id: 38,
      type: "summary",
    },
    {
      id: 39,
      type: "attractor",
    },
    {
      id: 40,
      type: "book-inside",
      question: "¿Qué hay dentro de tu libro personalizado?",
      subtitle: "",
      // Puedes sobreescribir textos si quieres; si no, se usan los defaults del componente:
      stats: [
        {
          value: "276",
          title: "Páginas personalizadas",
          desc: "Con un plan paso a paso para atraer tu vida soñada.",
        },
        {
          value: "67",
          title: "Técnicas de manifestación",
          desc: "Seleccionadas según tus metas y deseos.",
        },
        {
          value: "72",
          title: "Plantillas prácticas",
          desc: "Para mantener consistencia en tus prácticas e intenciones.",
        },
        {
          value: "100%",
          title: "Contenido adaptado a ti",
          desc: "Basado en tus deseos, personalidad y estilo de vida.",
        },
      ],
      tocTitle: "Contenido del libro:",
      toc: [
        "Técnicas para atraer el amor",
        "Guía para tu carrera",
        "Estrategias para atraer dinero",
        "Afirmaciones personalizadas",
        "Técnicas de visualización",
        "Prácticas de journaling",
        "Meditaciones de manifestación",
        "Cristales y velas para manifestar",
        "Secretos de manifestación",
        "Guía para encontrar tu camino de vida",
      ],
    },
  ],
  // data/quizContent.js (añade dentro de export const quizContent = {...})
 
  result: {
    topBar: {
      textLeft: "Descuento del 80% reservado por:",
      minutes: 15,
    },
    cta: {
      accessNow: "ORDENAR AHORA",
      yesAccess: "ORDENAR AHORA",
      addToCart: "ORDENAR AHORA",
    },
    paymentNote: "Pago seguro • Acceso inmediato",
    heroTitle: "Obtén tu libro de manifestación 100% personalizado",
     hero: {
      // título con parte resaltada (se resalta con el color primario)
      titleBefore: "Consigue el ",
      titleHighlight: "libro de manifestación #1 personalizado",
      titleAfter: " y crea la vida de tus sueños",

      // línea de social proof
      ordersPrefix: "¡Más de",
      ordersNumber: "1,705,370",
      ordersSuffix: "libros ya pedidos!",

      // rating
      ratingValue: "4.8",
      ratingMax: "5",
      ratingSuffix: "/5",
      // cantidad de estrellitas verdes a mostrar (no texto)
      stars: 5,
    },
     inside: {
      title: "¿Qué incluye tu libro personalizado?",
      stats: [
        {
          value: "276",
          title: "Páginas personalizadas",
          desc: "Con un plan paso a paso para atraer tu vida soñada.",
        },
        {
          value: "67",
          title: "Técnicas de manifestación",
          desc: "Seleccionadas según tus metas y deseos.",
        },
        {
          value: "72",
          title: "Plantillas prácticas",
          desc: "Para mantener consistencia en tus prácticas e intenciones.",
        },
        {
          value: "100%",
          title: "Contenido adaptado a ti",
          desc: "Basado en tus deseos, personalidad y estilo de vida.",
        },
      ],
      tocTitle: "Tabla de contenidos:",
      toc: [
        "Técnicas para atraer el amor",
        "Guía para tu carrera",
        "Estrategias para atraer dinero",
        "Afirmaciones personalizadas",
        "Técnicas de visualización",
        "Prácticas de journaling",
        "Meditaciones de manifestación",
        "Cristales y velas para manifestar",
        "Secretos de manifestación",
        "Guía para encontrar tu camino de vida",
      ],
    },
    appPromo: {
      title: "La app de manifestación más popular junto con tu libro",
      subtitle:
        "Haz tu manifestación aún más poderosa con herramientas prácticas que simplifican y enriquecen tus rituales.",
      bullets: [
        {
          id: "affirm",
          icon: "✨",
          title: "Afirmaciones para atraer tus sueños",
          desc: "Activa una mentalidad positiva y de éxito con afirmaciones diarias.",
        },
        {
          id: "journal",
          icon: "📝",
          title: "Journaling para descubrir tus verdaderos deseos",
          desc: "Obtén claridad de tu vida soñada con prompts guiados.",
        },
        {
          id: "meditate",
          icon: "🧘",
          title: "Meditaciones guiadas por expertos",
          desc: "Libera bloqueos y atrae abundancia con audio-guías.",
        },
      ],
      button: "Ordenar ahora",
    },
    offerCard: {
      bannerLabel: "DESCUENTO 80% OFF",
      title: "Tu ebook personalizado + acceso a la app",
      bullets: [
        "Ebook 100% personalizado entregado a tu correo",
        "Afirmaciones diarias, journaling y meditaciones guiadas en la app",
        "Plan paso a paso para atraer amor, éxito y abundancia",
      ],
      // precios
      priceNowUSD: "6.99",
      priceBeforeUSD: "34.95",
      priceSuffix: "USD",
      // CTA
      button: "Obtener todo por $6.99",
    },
    faq: {
      title: "¿Tienes preguntas?",
      items: [
        {
          q: "¿Cómo se personaliza Tu Código de Manifestación?",
          a: [
            "Creamos tu libro entendiendo tus deseos, metas y personalidad a partir de tus respuestas del quiz.",
            "Con esa información, diseñamos una guía de manifestación hecha para ti: técnicas, afirmaciones, visualizaciones y meditaciones que mejor resuenan con tu perfil.",
            "Además, podrás elegir color e ilustración de la portada con tu nombre para que sea único.",
          ],
        },
        {
          q: "¿Es para mí?",
          a: [
            "Sí. Está pensado tanto para principiantes como para personas con experiencia.",
            "Si te sientes estancada/o o con un fuerte deseo de lograr más, este libro te acompaña paso a paso para atraer positividad, claridad y oportunidades.",
          ],
        },
        {
          q: "¿Qué encontraré dentro del libro?",
          a: [
            "Técnicas para atraer el amor y mejorar tu vida romántica.",
            "Estrategias para atraer dinero y abundancia.",
            "Guía de carrera y éxito para impulsar tu camino profesional.",
            "Prácticas para elevar tu felicidad y plenitud.",
            "Rituales y prácticas de manifestación personalizadas para equilibrar tu energía y superar desafíos.",
            "Guía de cristales para mejorar tu día a día.",
            "Capítulos extra: técnicas de manifestación, visualización, afirmaciones, tips de journaling y más.",
          ],
        },
        {
          q: "¿Cuánto tarda en llegar?",
          a: [
            "Tu compra se procesa al instante.",
            "Recibirás tu eBook y los accesos por correo unos minutos después de la compra.",
          ],
        },
        {
          q: "¿Me ayudará con mis metas y situaciones específicas?",
          a: [
            "Esa es la idea. El contenido se adapta a tus deseos, metas, estilo de vida y personalidad.",
            "Con tus respuestas del quiz, transformamos la confusión en una guía clara para atraer oportunidades y vivir tu vida soñada.",
          ],
        },
        {
          q: "Soy nueva/o en la manifestación. ¿Este libro es para mí?",
          a: [
            "¡Sí! Si eliges “Soy nuevo/a” en el inicio, el contenido se ajusta para ser amigable y paso a paso.",
            "Descubrirás cómo atraer tus verdaderos deseos mientras fortaleces tu autoconocimiento. Es divertido, claro y muy práctico.",
          ],
        },
      ],
    },
    cta: {
      accessNow: "ORDENAR AHORA",
      yesAccess: "ORDENAR AHORA",
      addToCart: "ORDENAR AHORA",
    },
  },
};
