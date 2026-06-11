import AboutCarousel from './AboutCarousel'
import '../styles/about-section.css'

export default function AboutSection({ slides }) {
  return (
    <section
      id="sobre-la-pagina"
      className="about-section"
      aria-labelledby="about-section-title"
    >
      <div className="about-section__inner">
        <div className="columns is-vcentered is-multiline is-variable is-8-widescreen">
          <div className="column is-12-tablet is-5-desktop is-5-widescreen about-section__content-col">
            <span className="about-section__pill">Sobre la página</span>
            <h2 id="about-section-title" className="about-section__title">
              ¿Aún no sabes{' '}
              <span className="about-section__title-accent">
                qué tipo de ingeniero ser
              </span>
              ?{' '}
              <span className="about-section__title">
                Aquí tendrás la respuesta.
              </span>
            </h2>
            <p className="about-section__description">
              Sube tu foto, deja que el análisis haga su magia y descubre uno de
              más de sesenta perfiles posibles entre Ingeniería de Sistemas e
              Industrial. Cada resultado trae su propio estilo, colores y un toque
              de humor isleño — como si Margarita misma te contara tu futuro
              profesional.
            </p>
          </div>

          <div className="column is-12-tablet is-7-desktop is-7-widescreen about-section__carousel-col">
            <AboutCarousel slides={slides} />
          </div>
        </div>
      </div>
    </section>
  )
}
