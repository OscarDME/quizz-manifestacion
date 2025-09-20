import { quizContent } from "../../data/quizContent";

export function IntroScreen({ onStart }) {
  const { disclaimer, ctaLabel } = quizContent.intro;

  return (
    <div className="flex flex-col items-center justify-start min-h-screen text-center px-6 bg-white">
      {/* VSL embebido */}
      <div className="w-full max-w-2xl aspect-video mb-6">
        <iframe
          src="https://player.vturb.com/embed/TU-ID-DE-VSL" // 👈 reemplaza con tu ID real
          title="Video de Presentación"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
          className="w-full h-full rounded-xl shadow-lg"
        />
      </div>

      {/* Disclaimer */}
      {disclaimer && (
        <p className="text-sm text-red-500 italic mb-6 max-w-md">
          {disclaimer}
        </p>
      )}

      {/* CTA */}
      {ctaLabel && (
        <button
          onClick={onStart}
          className="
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
            hover:scale-[1.03]
            active:scale-[0.97]
            transition-all
            duration-200
          "
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
