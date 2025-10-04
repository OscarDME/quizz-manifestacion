"use client";

export default function ResultBenefitsSection({ title, items = [] }) {
  return (
    <section className="w-full max-w-3xl mx-auto text-center py-8">
      <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mb-6">
        {title}
      </h2>

      <div className="space-y-10">
        {items.map((b, i) => (
          <article
            key={i}
            className="bg-white/70 rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6"
          >
            {b.image && (
              <img
                src={b.image}
                alt={b.title}
                className="w-full rounded-xl object-cover max-h-[420px] mx-auto"
              />
            )}
            <h3 className="mt-5 text-lg md:text-xl font-extrabold text-gray-900">
              {b.title}
            </h3>
            <p className="mt-2 text-gray-700 leading-relaxed max-w-2xl mx-auto">
              {b.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
