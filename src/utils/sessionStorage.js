const STORAGE_KEY = 'unimar-analyzer-session'

export function saveAnalysisSession({ photoDataUrl, result }) {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ photoDataUrl, result }),
    )
  } catch {
    // sessionStorage puede fallar con imágenes muy grandes; el state de navegación sigue funcionando
  }
}

export function loadAnalysisSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function clearAnalysisSession() {
  sessionStorage.removeItem(STORAGE_KEY)
}
