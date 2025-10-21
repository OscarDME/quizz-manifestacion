import { ProgressBar } from "./ProgressBar";

export function QuizLayout({ children, progress, onBack, canBack }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="w-full border-b bg-white">
        <div className="max-w-md mx-auto px-4 py-3">
          
          {/* Logo arriba */}
          <div className="flex justify-center items-center">
            <img
              src="/logo1.webp"
              alt="Ana Herrera"
              className="h-20 w-auto"
            />
          </div>

          {/* Fila: botón atrás + progreso */}
          <div className="flex items-center gap-3">
            {/* Botón atrás (oculto si no se puede) */}
            {canBack ? (
              <button
                onClick={onBack}
                aria-label="Volver"
                className="shrink-0 p-2 -ml-2 rounded-full hover:bg-gray-100 transition"
              >
                <span className="text-2xl leading-none">←</span>
              </button>
            ) : (
              <div className="w-9" /> /* placeholder para alinear el progreso */
            )}

            {/* Progreso ocupa el resto */}
            <div className="flex-1">
              {progress !== undefined && <ProgressBar progress={progress} />}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white rounded-xl shadow-sm px-4 py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
