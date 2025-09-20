import { useState, useEffect } from "react"

export function QuestionLoading({ headline, images = [], onFinish }) {
  const [progress, setProgress] = useState(0)
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    // Simular carga
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          if (onFinish) onFinish()
          return 100
        }
        return prev + 2
      })
    }, 200)

    // Cambiar testimonios cada 2 segundos
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 2000)

    return () => {
      clearInterval(interval)
      clearInterval(imageInterval)
    }
  }, [images.length, onFinish])

  return (
    <div className="text-center">
      {/* Título */}
      <h2
        className="text-xl font-bold mb-4"
        dangerouslySetInnerHTML={{ __html: headline }}
      />

      {/* Barra de progreso */}
      <div className="w-full bg-gray-200 h-3 rounded-full mb-4">
        <div
          className="bg-[var(--color-primary)] h-3 rounded-full transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-gray-500 mb-4">{progress}%</p>

      {/* Imagen actual */}
      {images.length > 0 && (
        <div className="max-w-xs mx-auto bg-gray-100 rounded-xl shadow-md p-2">
          <img
            src={images[currentImage]}
            alt={`Testimonio ${currentImage + 1}`}
            className="rounded-lg object-cover w-full h-64"
          />
          {/* <p className="text-sm text-gray-600 mt-2">
            Transformación {currentImage + 1}
          </p> */}
        </div>
      )}
    </div>
  )
}
