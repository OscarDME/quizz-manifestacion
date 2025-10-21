"use client";

export default function WhyWorks({ text }) {
  if (!text) return null;
  return (
    <section className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 md:p-5 mb-8">
      <p className="text-gray-900">{text}</p>
    </section>
  );
}
