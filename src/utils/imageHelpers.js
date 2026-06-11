const MAX_FILE_SIZE = 10 * 1024 * 1024

export function validateImageFile(file) {
  if (!file.type.startsWith('image/')) {
    return 'Solo se permiten archivos de imagen.'
  }
  if (file.size > MAX_FILE_SIZE) {
    return 'La imagen no puede superar 10 MB.'
  }
  return null
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'))
    reader.readAsDataURL(file)
  })
}
