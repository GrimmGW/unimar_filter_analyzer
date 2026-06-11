import { useRef, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile'
import { fileToDataUrl, validateImageFile } from '../utils/imageHelpers'

export default function PhotoUploader({ onPhotoReady }) {
  const isMobile = useIsMobile()
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')

  const handleFile = async (file) => {
    if (!file) return

    const validationError = validateImageFile(file)
    if (validationError) {
      setError(validationError)
      setPreview(null)
      onPhotoReady(null)
      return
    }

    try {
      const dataUrl = await fileToDataUrl(file)
      setPreview(dataUrl)
      setError('')
      onPhotoReady(dataUrl)
    } catch {
      setError('No se pudo cargar la imagen. Intenta de nuevo.')
      setPreview(null)
      onPhotoReady(null)
    }
  }

  const handleInputChange = (event) => {
    const file = event.target.files?.[0]
    handleFile(file)
    event.target.value = ''
  }

  const openFilePicker = () => fileInputRef.current?.click()
  const openCamera = () => cameraInputRef.current?.click()

  const handleChangePhoto = () => {
    setPreview(null)
    onPhotoReady(null)
    openFilePicker()
  }

  return (
    <div className="photo-uploader">
      <div
        className={`photo-uploader__zone ${preview ? 'photo-uploader__zone--has-preview' : ''}`}
      >
        {preview ? (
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
            <div className="photo-uploader__buttons">
              <button
                type="button"
                className="button is-rounded btn-outline"
                onClick={openFilePicker}
              >
                Subir imagen
              </button>
              {isMobile && (
                <button
                  type="button"
                  className="button is-rounded btn-primary"
                  onClick={openCamera}
                >
                  Tomar foto
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {error && <p className="photo-uploader__error">{error}</p>}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleInputChange}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="user"
        hidden
        onChange={handleInputChange}
      />
    </div>
  )
}
