import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import PhotoUploader from '../components/PhotoUploader'
import HeroCollage from '../components/HeroCollage'
import LoadingOverlay from '../components/LoadingOverlay'
import resultsCatalog from '../data/results.json'
import { pickRandomResult } from '../utils/pickRandomResult'
import { saveAnalysisSession } from '../utils/sessionStorage'
import '../styles/home.css'

export default function HomePage() {
  const navigate = useNavigate()
  const [photoDataUrl, setPhotoDataUrl] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalysisComplete = useCallback(() => {
    const result = pickRandomResult(resultsCatalog)
    const session = { photoDataUrl, result }

    saveAnalysisSession(session)
    navigate('/resultados', { state: session })
  }, [navigate, photoDataUrl])

  const handleStartAnalysis = () => {
    if (!photoDataUrl) return
    setIsAnalyzing(true)
  }

  return (
    <Layout>
      <div className="page-container home-hero">
        <div className="columns is-vcentered is-multiline home-columns">
          <div className="column is-12-mobile is-7-tablet is-6-desktop">
            <span className="home-hero__tag">Análisis de perfil UNIMAR</span>
            <h1 className="home-hero__title">
              <span className="home-hero__title-accent">¿Quién </span>
              seré yo?
            </h1>
            <p className="home-hero__subtitle">
              Sube tu foto y descubre un resultado aleatorio sobre tu futuro
              profesional. Rápido, divertido y con estilo.
            </p>

            <PhotoUploader onPhotoReady={setPhotoDataUrl} />

            <div className="home-hero__actions">
              <button
                type="button"
                className="button is-rounded is-medium btn-primary"
                disabled={!photoDataUrl || isAnalyzing}
                onClick={handleStartAnalysis}
              >
                Empezar análisis
              </button>
            </div>
          </div>

          <div className="column is-12-mobile is-5-tablet is-6-desktop">
            <HeroCollage />
          </div>
        </div>
      </div>

      {isAnalyzing && <LoadingOverlay onComplete={handleAnalysisComplete} />}
    </Layout>
  )
}
