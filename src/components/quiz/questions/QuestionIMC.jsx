export function QuestionIMC({ headline, boxes, testimonials, ctaLabel, answers, onSelect }) {
  // Aseguramos que siempre use los kilos correctos
  const peso = answers?.[12]?.valueInKg ?? answers?.[12]?.value ?? 70
  const altura = answers?.[13]?.value ?? answers?.[13] ?? 170

  // Calcular IMC (si altura > 0)
  const imc =
    altura > 0
      ? (peso / Math.pow(altura / 100, 2)).toFixed(1)
      : null

  let categoria = ""
  if (!imc) {
    categoria = "Dato inválido"
  } else if (imc < 18.5) {
    categoria = "Bajo peso"
  } else if (imc < 25) {
    categoria = "Normal"
  } else if (imc < 30) {
    categoria = "Sobrepeso"
  } else {
    categoria = "Obesidad"
  }

  return (
    <div className="text-center">
      {/* Título */}
      {headline && (
        <h2
          className="text-xl font-bold mb-4 leading-snug"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
      )}

      {/* Resultado IMC */}
      {imc && (
        <div className="mb-6">
          <h3 className="font-bold text-lg">Índice de Masa Corporal (IMC)</h3>
          <p className="mt-2">
            Tu IMC es <span className="font-bold">{imc}</span> →{" "}
            <span className="text-[var(--color-primary)] font-semibold">
              {categoria}
            </span>
          </p>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
            <div
              className="h-3 rounded-full transition-all"
              style={{
                width: `${Math.min((imc / 40) * 100, 100)}%`,
                backgroundColor:
                  imc < 25 ? "green" : imc < 30 ? "orange" : "red",
              }}
            />
          </div>
        </div>
      )}

      {/* Bloques de info desde quizContent */}
      <div className="flex flex-col gap-4 mb-6">
        {boxes?.map((box, i) => (
          <div
            key={i}
            className={`p-4 text-left border-l-4 rounded ${
              box.type === "warning"
                ? "bg-yellow-50 border-yellow-400 text-yellow-800"
                : box.type === "danger"
                ? "bg-red-50 border-red-400 text-red-800"
                : "bg-blue-50 border-blue-400 text-blue-800"
            }`}
          >
            <p
              className="font-semibold"
              dangerouslySetInnerHTML={{ __html: box.title }}
            />
            <div
              className="text-sm mt-1"
              dangerouslySetInnerHTML={{ __html: box.text }}
            />
          </div>
        ))}
      </div>

      {/* Testimonio único */}
      {testimonials && (
        <div className="mb-6">
          <h3 className="font-semibold mb-3">{testimonials.headline}</h3>
          <img
            src={testimonials.image}
            alt="Transformación"
            className="rounded-lg shadow-md mx-auto w-100 object-cover"
          />
        </div>
      )}

      {/* CTA full width */}
      <button
        onClick={onSelect}
        className="
          w-full
          bg-[var(--color-primary)]
          hover:bg-[var(--color-primary-hover,#16a34a)]
          text-white
          px-8
          py-4
          rounded-full
          font-semibold
          text-lg
          shadow-md
          hover:shadow-lg
          transform
          hover:scale-[1.02]
          active:scale-[0.98]
          transition-all
          duration-200
        "
      >
        {ctaLabel || "Continuar"}
      </button>
    </div>
  )
}
