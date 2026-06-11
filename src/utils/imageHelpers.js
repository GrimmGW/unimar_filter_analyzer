const MAX_FILE_SIZE = 10 * 1024 * 1024
const COMPRESS_THRESHOLD = 1.5 * 1024 * 1024
const MAX_DIMENSION = 1920

export const ALLOWED_EXTENSIONS = ['.webp', '.png', '.jpeg', '.jpg']

export const ALLOWED_MIME_TYPES = [
  'image/webp',
  'image/png',
  'image/jpeg',
]

function getFileExtension(fileName) {
  const match = fileName.toLowerCase().match(/\.[^.]+$/)
  return match?.[0] ?? ''
}

function isAllowedFormat(file) {
  const extension = getFileExtension(file.name)
  const mime = file.type.toLowerCase()

  if (ALLOWED_MIME_TYPES.includes(mime)) {
    return true
  }

  if (!mime && ALLOWED_EXTENSIONS.includes(extension)) {
    return true
  }

  return false
}

export function validateImageFile(file) {
  if (!isAllowedFormat(file)) {
    return 'El formato de imagen no es compatible. Solo se permiten archivos .webp, .png, .jpeg y .jpg.'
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
    reader.onerror = () => reject(new Error('No se pudo cargar la imagen.'))
    reader.readAsDataURL(file)
  })
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const image = new Image()

    image.onload = () => {
      URL.revokeObjectURL(objectUrl)
      resolve(image)
    }

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('No se pudo cargar la imagen.'))
    }

    image.src = objectUrl
  })
}

function canvasToDataUrl(canvas, mimeType, quality) {
  if (mimeType === 'image/png') {
    return canvas.toDataURL('image/png')
  }

  return canvas.toDataURL('image/jpeg', quality)
}

async function compressImageFile(file) {
  const extension = getFileExtension(file.name)
  const outputMime =
    file.type === 'image/png' || extension === '.png'
      ? 'image/png'
      : 'image/jpeg'

  const image = await loadImageFromFile(file)
  const scale = Math.min(1, MAX_DIMENSION / Math.max(image.width, image.height))
  const width = Math.round(image.width * scale)
  const height = Math.round(image.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('No se pudo procesar la imagen.')
  }

  context.drawImage(image, 0, 0, width, height)
  return canvasToDataUrl(canvas, outputMime, 0.85)
}

export async function prepareImageFile(file) {
  const validationError = validateImageFile(file)
  if (validationError) {
    throw new Error(validationError)
  }

  try {
    if (file.size > COMPRESS_THRESHOLD) {
      return await compressImageFile(file)
    }

    return await fileToDataUrl(file)
  } catch (error) {
    if (error instanceof Error && error.message) {
      throw error
    }

    throw new Error('No se pudo cargar la imagen. Intenta con otro archivo.', {
      cause: error,
    })
  }
}

export function getAcceptAttribute() {
  return ALLOWED_EXTENSIONS.join(',') + ',' + ALLOWED_MIME_TYPES.join(',')
}
