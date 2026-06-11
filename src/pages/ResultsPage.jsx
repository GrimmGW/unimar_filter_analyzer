import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import ResultDisplay from '../components/ResultDisplay'
import CircleWipe from '../components/CircleWipe'
import { clearAnalysisSession, loadAnalysisSession } from '../utils/sessionStorage'
import '../styles/results.css'

function resolveSession(locationState) {
  if (locationState?.photoDataUrl && locationState?.result) {
    return locationState
  }
  return loadAnalysisSession()
}

export default function ResultsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const session = useMemo(
    () => resolveSession(location.state),
    [location.state],
  )

  const [showOpenWipe, setShowOpenWipe] = useState(
    () => location.state?.wipeTransition === true,
  )

  useEffect(() => {
    if (!session) {
      navigate('/', { replace: true })
    }
  }, [session, navigate])

  const handleNewAnalysis = () => {
    clearAnalysisSession()
    navigate('/')
  }

  const handleShare = async () => {
    const shareData = {
      title: '¿Quién seré yo? — UNIMAR',
      text: session?.result?.title ?? 'Descubre tu futuro profesional',
      url: window.location.href,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        /* user cancelled */
      }
      return
    }

    try {
      await navigator.clipboard.writeText(window.location.href)
      alert('Enlace copiado al portapapeles')
    } catch {
      alert('No se pudo compartir. Copia la URL manualmente.')
    }
  }

  if (!session) return null

  return (
    <>
      <Layout>
        <div className="page-container results-page">
          <ResultDisplay
            photoDataUrl={session.photoDataUrl}
            result={session.result}
            onNewAnalysis={handleNewAnalysis}
            onShare={handleShare}
          />
        </div>
      </Layout>

      {showOpenWipe && (
        <CircleWipe
          phase="opening"
          onComplete={() => setShowOpenWipe(false)}
        />
      )}
    </>
  )
}
