import { ProgressBar } from "./ProgressBar";

export function QuizLayout({ children, progress, onBack, canBack }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="w-full bg-white text-gray-900 border-b border-gray-100">
        <div className="max-w-md mx-auto px-4 py-4 md:pt-4">
          {/* Logo centrado */}
          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center">
            <div />
            <div className="flex justify-center items-center">
              <img
                src="/logo.webp"
                alt="Tu Código de Manifestación"
                className="h-10 md:h-9 w-auto"
              />
            </div>
            <div />
          </div>

          {/* Botón atrás + progreso */}
          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center mt-0">
            {canBack ? (
              <button
                onClick={onBack}
                aria-label="Volver"
                className="h-8 w-8 md:h-10 md:w-10 rounded-full transition hover:bg-black/5
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20
                           flex items-center justify-center"
              >
                <span className="text-xl md:text-2xl leading-none">←</span>
              </button>
            ) : (
              <div className="h-8 w-8 md:h-10 md:w-10" />
            )}

            <div className="flex items-center">
              {progress !== undefined && (
                // Forzamos color primario para la barra
                <div className="w-full m-0 [--bar-color:var(--color-primary)]">
                  <ProgressBar progress={progress} />
                </div>
              )}
            </div>

            <div className="h-8 w-8 md:h-10 md:w-10" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex justify-center px-4 py-4 md:py-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-sm px-6 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}
