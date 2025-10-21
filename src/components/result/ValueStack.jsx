"use client";

export default function ValueStack({ lines = [], total }) {
  if (!lines?.length) return null;
  return (
    <section className="mb-8">
      <h3 className="text-lg md:text-xl font-extrabold">Lo que obtienes hoy</h3>
      <ul className="mt-3 space-y-2">
        {lines.map((l, i) => (
          <li key={i} className="flex gap-2">
            <span>✔️</span>
            <span className="text-gray-900">{l}</span>
          </li>
        ))}
      </ul>
      {total && <p className="mt-3 font-extrabold text-emerald-700">{total}</p>}
    </section>
  );
}
