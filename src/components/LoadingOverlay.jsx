import { useEffect, useState } from 'react'
import '../styles/loading.css'

function getRandomDuration() {
  return 5000 + Math.random() * 5000
}

export default function LoadingOverlay({ onLoadingFinished }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = getRandomDuration()
    const startTime = Date.now()
    let frameId

    const tick = () => {
      const elapsed = Date.now() - startTime
      const nextProgress = Math.min(100, (elapsed / duration) * 100)
      setProgress(nextProgress)

      if (elapsed >= duration) {
        onLoadingFinished()
        return
      }

      frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [onLoadingFinished])

  return (
    <div
      className="loading-overlay"
      role="alert"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="loading-overlay__gradient" />
      <div className="loading-overlay__content">
        <h2 className="loading-overlay__title">Analizando tu perfil...</h2>
        <p className="loading-overlay__subtitle">
          Estamos descubriendo tu futuro profesional
        </p>
        <div className="loading-overlay__progress-track">
          <div
            className="loading-overlay__progress-bar"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="loading-overlay__percent">{Math.round(progress)}%</p>
      </div>
    </div>
  )
}
