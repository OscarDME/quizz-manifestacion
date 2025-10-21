"use client";

export default function Testimonials({ items = [] }) {
  if (!items?.length) return null;
  return (
    <section className="mb-8">
      <h3 className="text-lg md:text-xl font-extrabold">Lo que dicen</h3>
      <div className="mt-3 space-y-2">
        {items.map((t, i) => (
          <p key={i} className="text-gray-800">{t}</p>
        ))}
      </div>
    </section>
  );
}
