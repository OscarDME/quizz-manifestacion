import { ProgressBar } from "./ProgressBar"

export function QuizLayout({ children, progress, logo }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <div className="w-full border-b bg-white">
        <div className="max-w-md mx-auto px-4 flex flex-col items-center py-4">
          {logo && <img src={logo} alt="Logo" className="h-10 mb-3" />}
          {progress !== undefined && <ProgressBar progress={progress} />}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white rounded-xl shadow-sm p-6">
          {children}
        </div>
      </div>
    </div>
  )
}
