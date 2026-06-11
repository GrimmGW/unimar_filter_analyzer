import { useRef, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import CameraModal from './CameraModal'
import {
  ALLOWED_EXTENSIONS,
  getAcceptAttribute,
  prepareImageFile,
} from '../utils/imageHelpers'

const FORMATS_LABEL = ALLOWED_EXTENSIONS.join(', ')

export default function PhotoUploader({ onPhotoReady }) {
  const isMobile = useIsMobile()
  const fileInputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showCamera, setShowCamera] = useState(false)

  const handleFile = async (file) => {
    if (!file) return

    setIsProcessing(true)
    setError('')

    try {
      const dataUrl = await prepareImageFile(file)
      onPhotoReady(dataUrl)
      setPreview(dataUrl)
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo cargar la imagen. Intenta con otro archivo.'
      setError(message)
      setPreview(null)
      onPhotoReady(null)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleInputChange = (event) => {
    const file = event.target.files?.[0]
    handleFile(file)
    event.target.value = ''
  }

  const openFilePicker = () => fileInputRef.current?.click()

  const handleChangePhoto = () => {
    setPreview(null)
    setError('')
    onPhotoReady(null)
    openFilePicker()
  }

  const handleCameraCapture = (file) => {
    handleFile(file)
  }

  const acceptValue = getAcceptAttribute()

  return (
    <div className="photo-uploader">
      <div
        className={`photo-uploader__zone ${preview ? 'photo-uploader__zone--has-preview' : ''} ${isProcessing ? 'photo-uploader__zone--processing' : ''}`}
      >
        {isProcessing ? (
          <div className="photo-uploader__processing">
            <div className="photo-uploader__spinner" aria-hidden="true" />
            <p className="photo-uploader__hint">Procesando imagen...</p>
          </div>
        ) : preview ? (
          <>
            <img
              src={preview}
              alt="Vista previa de tu foto"
              className="photo-uploader__preview"
            />
            <button
              type="button"
              className="button is-rounded btn-outline photo-uploader__change"
              onClick={handleChangePhoto}
            >
              Cambiar imagen
            </button>
          </>
        ) : (
          <>
            <div className="photo-uploader__icon" aria-hidden="true">
              📷
            </div>
            <p className="photo-uploader__hint">
              {isMobile
                ? 'Sube una foto o tómate una selfie para comenzar'
                : 'Sube una foto desde tus archivos para comenzar'}
            </p>
            <p className="photo-uploader__formats">
              Formatos permitidos: {FORMATS_LABEL} · Máximo 10 MB
            </p>
            <div className="photo-uploader__buttons">
              <button
                type="button"
                className="button is-rounded btn-outline"
                onClick={openFilePicker}
                disabled={isProcessing}
              >
                Subir imagen
              </button>
              {isMobile && (
                <button
                  type="button"
                  className="button is-rounded btn-primary"
                  onClick={() => setShowCamera(true)}
                  disabled={isProcessing}
                >
                  Tomar foto
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {error && (
        <p className="photo-uploader__error" role="alert">
          {error}
        </p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptValue}
        hidden
        onChange={handleInputChange}
      />

      {showCamera && (
        <CameraModal
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
        />
      )}
    </div>
  )
}
