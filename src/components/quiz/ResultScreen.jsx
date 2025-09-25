import { quizContent } from "../../data/quizContent";
import { motion } from "framer-motion";

function CTAButton({ label }) {
  const handleClick = () => {
    const src = localStorage.getItem("hotmart_src")
    const baseUrl = "https://pay.hotmart.com/Y102065471O?checkoutMode=10"
    const finalUrl = src ? `${baseUrl}&src=${encodeURIComponent(src)}` : baseUrl
    window.open(finalUrl, "_blank") // 👈 abre en nueva pestaña
  }

  return (
    <motion.button
      onClick={handleClick}
      className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-md hover:bg-[var(--color-primary-hover,#16a34a)] transition-all"
      animate={{ scale: [1, 1.05, 1] }} // 👈 efecto más sutil
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      {label}
    </motion.button>
  )
}

export function ResultScreen({ onCTA }) {
  const {
    title,
    description,
    comparison,
    analysis,
    plan,
    bonus,
    finalOffer,
    costComparison,
    ctaLabel,
    testimonialsImages,
  } = quizContent.result;

  return (
    <div className="text-center flex flex-col items-center justify-center min-h-screen p-2 max-w-3xl mx-auto">
      {/* Título */}
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      {/* Descripción */}
      <p className="text-gray-600 mb-6">{description}</p>

      {/* Comparación */}
      {comparison && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 w-full">
          {[comparison.left, comparison.right].map((side, idx) => (
            <div
              key={idx}
              className={`border rounded-lg p-4 shadow ${
                idx === 0 ? "bg-red-50" : "bg-green-50"
              }`}
            >
              <h3
                className={`font-bold mb-2 ${
                  idx === 0 ? "text-red-600" : "text-green-600"
                }`}
                dangerouslySetInnerHTML={{ __html: side.title }}
              />
              <img
                src={side.image}
                alt={side.title}
                className="mx-auto mb-3 rounded-lg"
              />
              <p
                className="text-sm text-gray-700"
                dangerouslySetInnerHTML={{ __html: side.text }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Análisis del metabolismo */}
      {analysis && (
        <div className="w-full bg-white shadow rounded-lg p-6 mb-8">
          <h3 className="font-bold text-lg mb-4">{analysis.title}</h3>
          <div className="space-y-6">
            {analysis.items.map((item, idx) => (
              <div key={idx}>
                <p
                  className={`font-semibold mb-1 ${
                    item.color === "red" ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {item.label} ({item.percent}%)
                </p>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className={`h-3 rounded-full ${
                      item.color === "red" ? "bg-red-500" : "bg-green-500"
                    }`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <p className="text-sm text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Plan personalizado */}
      {plan && (
        <div className="bg-white shadow rounded-lg p-6 mb-8 w-full text-left">
          <h3 className="text-xl font-bold text-green-600 mb-3">
            {plan.title}
          </h3>
          <p className="text-gray-700 mb-4">{plan.intro}</p>

          <p className="font-semibold text-green-700 mb-4">{plan.highlight}</p>

          <ul className="space-y-3">
            {plan.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-green-600">{item.icon}</span>
                <div>
                  <p className="font-semibold text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Bonos */}
      {/* Bonos */}
      {bonus && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8 w-full text-left">
          <h4 className="font-bold text-orange-700 mb-3">{bonus.title}</h4>
          <ul className="space-y-2 mb-4">
            {bonus.extras.map((extra, idx) => (
              <li key={idx} className="text-sm text-gray-700">
                {extra}
              </li>
            ))}
          </ul>
          <p className="text-sm font-semibold text-red-500 line-through">
            {bonus.value}
          </p>
        </div>
      )}

      {/* Oferta final */}
      {finalOffer && (
        <div className="bg-white border border-green-300 rounded-2xl shadow-lg p-6 w-full mb-6">
          {/* Logo */}
          <img
            src={finalOffer.logo}
            alt="Mounjaro de Pobre"
            className="h-14 mx-auto mb-4"
          />

          {/* Título */}
          <h3 className="text-xl font-bold text-green-700 mb-4">
            {finalOffer.title}
          </h3>

          {/* Lista de beneficios */}
          <ul className="space-y-3 text-left mb-6">
            {finalOffer.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span>✅</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Destacado */}
          <p className="text-green-600 font-semibold mb-4">
            {finalOffer.highlight}
          </p>

          {/* Precio */}
          <div className="mb-6">
            <p className="text-red-500 font-bold line-through">
              Valor Total: {finalOffer.oldPrice}
            </p>
            <p className="text-xl font-bold">👉 Por solo:</p>
            <p className="text-6xl font-extrabold text-green-600">
              {finalOffer.newPrice}
            </p>
          </div>

          {/* Nota */}
          <p className="text-gray-600 italic mb-6">{finalOffer.note}</p>

          {/* CTA */}
          <CTAButton label={finalOffer.ctaLabel} />
        </div>
      )}

      {/* Comparación de costos */}
      {costComparison && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 shadow-md w-full mb-6">
          <h3 className="text-lg font-bold mb-4 text-red-700">
            {costComparison.title}
          </h3>

          <table className="w-full text-left border-collapse">
            <tbody>
              {costComparison.items.map((item, idx) => (
                <tr key={idx} className="border-b last:border-0">
                  {/* Nombre */}
                  <td className="py-2 text-gray-800">• {item.label}</td>

                  {/* Precio */}
                  <td
                    className={`py-2 text-right font-semibold ${
                      item.label.includes("Mounjaro")
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {testimonialsImages && testimonialsImages.length > 0 && (
        <div className="mt-8 w-full mb-6">
          <h3 className="text-lg font-semibold mb-6 text-center">
            Resultados Reales de Personas Como Tú:
          </h3>
          <div className="flex flex-col gap-6">
            {testimonialsImages.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`Testimonio ${idx + 1}`}
                className="rounded-lg shadow-md w-full max-h-[600px] object-cover"
              />
            ))}
          </div>
        </div>
      )}

      {/* Oferta especial */}
      {quizContent.result.specialOffer && (
        <div className="bg-white border border-green-400 rounded-2xl shadow-lg p-6 w-full mb-8">
          {/* Badge */}
          <div className="bg-green-600 text-white font-bold py-2 px-4 rounded-t-xl">
            {quizContent.result.specialOffer.badge}
          </div>

          {/* Contenido */}
          <div className="p-4 text-center">
            <h3 className="text-xl font-bold mb-2">
              {quizContent.result.specialOffer.product}
            </h3>
            <p className="text-gray-600 mb-4">
              {quizContent.result.specialOffer.subtitle}
            </p>

            <p className="text-gray-400 line-through">
              {quizContent.result.specialOffer.oldPrice}
            </p>
            <p className="text-4xl font-extrabold text-red-600 mb-4">
              {quizContent.result.specialOffer.newPrice}
            </p>

            <p className="text-sm text-red-500 font-semibold mb-6">
              {quizContent.result.specialOffer.note}
            </p>

            {/* CTA */}
            <CTAButton label={quizContent.result.specialOffer.ctaLabel} />

          </div>
        </div>
      )}

      {/* Garantía */}
      {quizContent.result.guarantee && (
        <div className="bg-white border border-green-200 rounded-xl shadow-md p-6 w-full mb-8 text-center">
          {/* Badge */}
          <h3 className="text-xl font-bold text-green-700 mb-4">
            {quizContent.result.guarantee.badge}
          </h3>

          {/* Imagen */}
          <img
            src={quizContent.result.guarantee.image}
            alt="Sello de Garantía"
            className="mx-auto h-28 mb-4"
          />

          {/* Texto */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            {quizContent.result.guarantee.text.map((line, idx) => (
              <p
                key={idx}
                className={`mb-2 ${
                  idx === 0
                    ? "font-semibold text-gray-800"
                    : idx === 1
                    ? "text-gray-700"
                    : "text-green-700 font-bold"
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Reseñas de clientas */}
      {quizContent.result.reviews && (
        <div className="bg-white rounded-xl shadow-md p-6 w-full mb-8">
          <h3 className="text-lg font-bold text-yellow-600 mb-6">
            {quizContent.result.reviews.title}
          </h3>
          <div className="space-y-6">
            {quizContent.result.reviews.items.map((review, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg p-4 shadow-sm"
              >
                {/* Estrellas */}
                <div className="flex mb-2">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <span key={starIdx} className="text-yellow-500 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                {/* Nombre */}
                <p className="font-semibold text-gray-800">{review.name}</p>
                {/* Texto */}
                <p className="text-sm text-gray-700 italic">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Jornada de Transformación */}
      {quizContent.result.journey && (
        <div className="bg-white rounded-xl shadow-md p-6 w-full mb-8 text-left">
          <h3 className="text-xl font-bold text-center mb-6 text-gray-800">
            {quizContent.result.journey.title}
          </h3>
          <div className="space-y-6">
            {quizContent.result.journey.steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-4">
                {/* Badge de días */}
                <span className="bg-green-600 text-white font-bold text-xs px-3 py-1 rounded-full min-w-[70px] text-center">
                  {step.day}
                </span>
                <div>
                  <p className="text-green-700 font-semibold">{step.title}</p>
                  <p className="text-gray-700 text-sm">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <CTAButton label={ctaLabel} />
    </div>
  );
}
