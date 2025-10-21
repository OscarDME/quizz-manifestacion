"use client";

export default function AuthorIntro({
  line1,
  line2,
  imageSrc = "/anna-kovach.png", // Pon tu ruta real (ej. /public/anna-kovach.jpg)
  name = "Anna Kovach",
  role = "Astróloga de relaciones",
  handle = "@annakovach",
}) {
  if (!line1 && !line2) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center gap-4">
        {/* Avatar circular */}
        <div className="relative">
          <img
            src={imageSrc}
            alt={`Foto de ${name}`}
            className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover ring-2 ring-violet-200 shadow-sm"
          />
          {/* Aro sutil decorativo */}
          <span className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-tr from-fuchsia-300/20 to-indigo-300/20 blur-md -z-10" />
        </div>

        {/* Nombre y rol */}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg md:text-xl font-extrabold text-gray-900">{name}</h3>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
              verificada
            </span>
          </div>
        </div>
      </div>

      {/* Texto de la autora */}
      <div className="mt-3 space-y-2">
        {line1 && <p className="text-gray-800 leading-relaxed">{line1}</p>}
        {line2 && <p className="text-gray-800 leading-relaxed">{line2}</p>}
      </div>
    </section>
  );
}
