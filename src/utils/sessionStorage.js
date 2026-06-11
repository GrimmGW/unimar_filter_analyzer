const STORAGE_KEY = 'unimar-analyzer-session'

export function saveAnalysisSession({ photoDataUrl, result }) {
  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ photoDataUrl, result }),
  )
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
