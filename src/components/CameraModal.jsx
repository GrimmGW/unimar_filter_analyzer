import { useEffect, useRef, useState } from 'react'
import '../styles/camera-modal.css'

export default function CameraModal({ onCapture, onClose }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError('Tu navegador no permite usar la cámara aquí.')
        return
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        })

        if (!active) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }

        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch {
        setError('No se pudo acceder a la cámara. Revisa los permisos.')
      }
    }

    startCamera()

    return () => {
      active = false
      streamRef.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  const handleCapture = () => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return

    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const context = canvas.getContext('2d')
    if (!context) return

    context.drawImage(video, 0, 0)
    canvas.toBlob(
      (blob) => {
        if (blob) {
          const file = new File([blob], 'selfie.jpg', { type: 'image/jpeg' })
          onCapture(file)
        }
        onClose()
      },
      'image/jpeg',
      0.92,
    )
  }

  return (
    <div className="camera-modal" role="dialog" aria-modal="true" aria-label="Tomar foto">
      <div className="camera-modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="camera-modal__panel">
        {error ? (
          <p className="camera-modal__error">{error}</p>
        ) : (
          <video
            ref={videoRef}
            className="camera-modal__video"
            autoPlay
            playsInline
            muted
          />
        )}
        <div className="camera-modal__actions">
          <button
            type="button"
            className="button is-rounded btn-outline"
            onClick={onClose}
          >
            Cancelar
          </button>
          {!error && (
            <button
              type="button"
              className="button is-rounded btn-primary"
              onClick={handleCapture}
            >
              Capturar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
