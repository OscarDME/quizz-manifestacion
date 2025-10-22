import { ProgressBar } from "./ProgressBar";

export function QuizLayout({ children, progress, onBack, canBack }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="w-full border-b border-transparent bg-[var(--color-primary)] text-white">
        <div className="max-w-md mx-auto px-4 py-2 md:py-2">
          {/* Logo centrado */}
          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center">
            <div />
            <div className="flex justify-center items-center">
              <img
                src="/logo-yoga-facial.webp"
                alt="Yoga facial"
                className="h-10 md:h-9 w-auto"  /* antes h-16 */
              />
            </div>
            <div />
          </div>

          {/* Botón atrás + progreso */}
          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center mt-1"> {/* antes mt-2 */}
            {canBack ? (
              <button
                onClick={onBack}
                aria-label="Volver"
                className="h-8 w-8 md:h-10 md:w-10 rounded-full transition hover:bg-white/10
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60
                           flex items-center justify-center"
              >
                <span className="text-xl md:text-2xl leading-none text-white">←</span>
              </button>
            ) : (
              <div className="h-8 w-8 md:h-10 md:w-10" />
            )}

            <div className="flex items-center">
              {progress !== undefined && (
                <div className="w-full m-0">  {/* sin margen extra */}
                  <ProgressBar progress={progress} />
                </div>
              )}
            </div>

            <div className="h-8 w-8 md:h-10 md:w-10" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex justify-center px-4 py-6 md:py-8"> {/* menos padding vertical */}
        <div className="w-full max-w-md bg-white rounded-xl shadow-sm px-6 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}
