export const quizContent = {
  intro: {
    logo: "/logo.png",
    headline: "Elimine até 10kg de gordura em 30 dias",
    subheadline: "com essa nova receita",
    image: "/mounjaro.png",
    disclaimer: "Atenção: oferecemos apenas uma consulta por pessoa.",
    ctaLabel: "FAZER TESTE GRÁTIS",
  },
  questions: [
    {
      id: 1,
      type: "buttons",
      question: "Quantos quilos você deseja perder?",
      subtitle:
        "O protocolo Mounjaro de Pobre ajuda a eliminar gordura de forma acelerada.",
      options: [
        { id: "a", label: "Até 5kg" },
        { id: "b", label: "De 6 a 10 kg" },
        { id: "c", label: "De 11 a 15 kg" },
        { id: "d", label: "De 16 a 20 kg" },
        { id: "e", label: "Mais de 20 kg" },
      ],
    },
    {
      id: 2,
      type: "buttons",
      question: "Com que frequência você pratica exercícios?",
      options: [
        { id: "a", label: "Nunca" },
        { id: "b", label: "1-2 vezes por semana" },
        { id: "c", label: "3-5 vezes por semana" },
        { id: "d", label: "Todos os dias" },
      ],
    },
    {
      id: 3,
      type: "images",
      question: "Qual destes corpos se parece mais com o seu?",
      options: [
        { id: "a", label: "Magro", image: "/slim.png" },
        { id: "b", label: "Atlético", image: "/fit.png" },
        { id: "c", label: "Acima do peso", image: "/overweight.png" },
        { id: "d", label: "Obeso", image: "/obese.png" },
      ],
    },
    {
      id: 4,
      type: "slider",
      question: "Quantas horas você dorme por noite?",
      min: 4,
      max: 12,
      step: 1,
    },
    {
      id: 5,
      type: "input",
      question: "Qual seu nome?",
      placeholder: "Digite seu nome...",
      helperText:
        "Para montar seu plano personalizado, precisamos do seu nome. Fique tranquilo(a), seus dados estão protegidos 👍",
    },
    {
      id: 6,
      type: "icons",
      question: "Como o seu peso impacta sua vida?",
      options: [
        {
          id: "a",
          label: "Evito tirar fotos porque tenho vergonha",
          icon: "📷",
        },
        {
          id: "b",
          label: "Meu parceiro não me olha mais com desejo",
          icon: "💔",
        },
        { id: "c", label: "Evito encontros sociais", icon: "😞" },
        { id: "d", label: "Nenhuma das opções", icon: "👋" },
      ],
    },
    {
      id: 8,
      type: "checkboxes",
      question: "Quais desses benefícios você gostaria de ter?",
      subtitle:
        "Vamos personalizar a sua fórmula para maximizar os resultados.",
      options: [
        {
          id: "a",
          label: "Emagrecer sem esforço e sem efeito sanfona",
          icon: "➕",
        },
        { id: "b", label: "Sono mais profundo", icon: "🌙" },
        {
          id: "c",
          label: "Mais energia e disposição ao longo do dia",
          icon: "⚡",
        },
        { id: "d", label: "Aumento da autoestima e confiança", icon: "💪" },
        { id: "e", label: "Redução do estresse e ansiedade", icon: "🧘" },
      ],
    },
    {
      id: 9,
      type: "info",
      headline:
        "O Mounjaro de Pobre que tá fazendo milhares de mulheres secarem sem gastar fortuna!",
      subheadline: "Descubra o método caseiro, 100% seguro e natural.",
      image: "/como-funciona.png",
      body: "O Mounjaro de Pobre age enquanto você dorme, acelerando a queima de gordura através do estímulo natural do metabolismo e do equilíbrio hormonal noturno.",
      ctaLabel: "Continuar",
    },
    {
      id: 10,
      type: "weight",
      question: "Qual é o seu peso atual?",
      subtitle:
        "Estamos quase lá! Vamos ajustar seu plano de acordo com seu corpo.",
      min: 40,
      max: 150,
      step: 1,
      defaultValue: 70,
    },
  ],
  result: {
    title: "Seu resultado está pronto!",
    description:
      "Baseado nas suas respostas, criamos um plano personalizado só para você.",
    ctaLabel: "Continuar",
  },
};
