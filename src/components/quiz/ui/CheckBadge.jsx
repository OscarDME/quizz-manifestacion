// components/quiz/ui/CheckBadge.jsx
"use client";

export function CheckBadge({ size = 22 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] shadow-sm flex-shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 20 20"
        width={Math.round(size * 0.55)}
        height={Math.round(size * 0.55)}
        fill="none"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="4.5 10.5 8.5 14 15.5 6" />
      </svg>
    </span>
  );
}
