import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import PhotoUploader from '../components/PhotoUploader'
import HeroCollage from '../components/HeroCollage'
import TitleCarousel from '../components/TitleCarousel'
import AboutSection from '../components/AboutSection'
import SiteFooter from '../components/SiteFooter'
import LoadingOverlay from '../components/LoadingOverlay'
import CircleWipe from '../components/CircleWipe'
import resultsCatalog from '../data/results.json'
import { aboutSlides } from '../data/aboutCarousel.js'
import { pickRandomResult } from '../utils/pickRandomResult'
import { saveAnalysisSession } from '../utils/sessionStorage'
import '../styles/home.css'

export default function HomePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [photoDataUrl, setPhotoDataUrl] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showCloseWipe, setShowCloseWipe] = useState(false)

  useEffect(() => {
    if (location.state?.scrollToTop) {
      const timer = window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 50)
      return () => window.clearTimeout(timer)
    }

    if (!location.hash) return undefined

    const timer = window.setTimeout(() => {
      document.querySelector(location.hash)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 100)

    return () => window.clearTimeout(timer)
  }, [location.hash, location.state?.scrollToTop])

  const navigateToResults = useCallback(() => {
    const result = pickRandomResult(resultsCatalog)
    const session = {
      photoDataUrl,
      result,
      wipeTransition: true,
    }

    saveAnalysisSession(session)
    navigate('/resultados', { state: session })
    setIsAnalyzing(false)
    setShowCloseWipe(false)
  }, [navigate, photoDataUrl])

  const handleLoadingFinished = useCallback(() => {
    setShowCloseWipe(true)
  }, [])

  const handleStartAnalysis = () => {
    if (!photoDataUrl) return
    setIsAnalyzing(true)
  }

  return (
    <Layout>
      <div className="home-page">
        <div className="home-centered">
          <div className="home-centered__content">
            <h1 className="home-hero__title">
              <span className="home-hero__title-accent">¿Quién </span>
              seré yo?
            </h1>
            <p className="home-hero__subtitle">
              Tómate una foto y descubre un resultado aleatorio sobre tu futuro
              profesional. Rápido, divertido y con estilo.
            </p>

            <div className="home-stage">
              <HeroCollage />
              <div className="home-stage__core">
                <PhotoUploader onPhotoReady={setPhotoDataUrl} />
              </div>
            </div>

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
        </div>

        <TitleCarousel results={resultsCatalog.results} />
        <AboutSection slides={aboutSlides} />
        <SiteFooter />
      </div>

      {isAnalyzing && (
        <LoadingOverlay onLoadingFinished={handleLoadingFinished} />
      )}

      {showCloseWipe && (
        <CircleWipe phase="closing" onComplete={navigateToResults} />
      )}
    </Layout>
  )
}
