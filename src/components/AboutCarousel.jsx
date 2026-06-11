import { useEffect, useState } from 'react'

const SLIDE_INTERVAL_MS = 4500

function AboutMiniCard({ slide }) {
  const style = {
    '--result-primary': slide.colors.primary,
    '--result-secondary': slide.colors.secondary,
    '--result-accent': slide.colors.accent,
    '--result-bg': slide.colors.background,
  }

  return (
    <article className="about-carousel__card" style={style}>
      <div className="about-carousel__card-image-wrap">
        <img
          src={slide.imageUrl}
          alt={slide.imageAlt}
          className="about-carousel__card-image"
          loading="lazy"
        />
      </div>
      <div className="about-carousel__card-body">
        <div className="about-carousel__card-header">
          <div className="about-carousel__card-text">
            <span className="about-carousel__card-badge">{slide.subtitle}</span>
            <h3 className="about-carousel__card-title">{slide.title}</h3>
          </div>
          <span className="about-carousel__card-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>
    </article>
  )
}

export default function AboutCarousel({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reduceMotion || slides.length <= 1) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [reduceMotion, slides.length])

  return (
    <div className="about-carousel" aria-label="Ejemplos de resultados posibles">
      <div className="about-carousel__indicator" aria-hidden="true">
        {slides.map((slide, index) => (
          <span
            key={slide.id}
            className={`about-carousel__indicator-bar${
              index === activeIndex ? ' about-carousel__indicator-bar--active' : ''
            }`}
          />
        ))}
      </div>

      <div className="about-carousel__viewport">
        <div
          className="about-carousel__track"
          style={{
            '--slide-index': activeIndex,
            transition: reduceMotion ? 'none' : undefined,
          }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="about-carousel__slide">
              <AboutMiniCard slide={slide} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
