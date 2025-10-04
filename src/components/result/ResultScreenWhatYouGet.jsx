"use client";

export default function ResultScreenWhatYouGet({ data }) {
  const {
    title = "Lo que recibirás",
    bullets = [],
    image,
  } = data || {};

  return (
    <section className="w-full max-w-3xl mx-auto text-center bg-white">
      {/* Título */}
      <h2 className="text-2xl md:text-3xl font-extrabold mb-5">
        {title}
      </h2>

      {/* Lista con checkmarks */}
      <ul className="text-left space-y-3 mb-6">
        {bullets.map((line, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="text-green-600 text-xl leading-none">✅</span>
            <span className="text-gray-900 font-medium">{line}</span>
          </li>
        ))}
      </ul>

      {/* Imagen inferior */}
      {image && (
        <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
          <img
            src={image}
            alt="Lo que recibirás"
            className="w-full h-auto object-cover"
          />
        </div>
      )}
    </section>
  );
}
