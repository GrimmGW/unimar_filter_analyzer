export default function ResultDisplay({ photoDataUrl, result, onNewAnalysis, onShare }) {
  const style = {
    '--result-primary': result.colors.primary,
    '--result-secondary': result.colors.secondary,
    '--result-accent': result.colors.accent,
    '--result-bg': result.colors.background,
  }

  return (
    <div className="results-page__panel" style={style}>
      <div className="columns is-vcentered is-multiline results-columns">
        <div className="column is-12-tablet is-5-desktop results-photo-column">
          <div className="results-photo-frame">
            <img
              src={photoDataUrl}
              alt="Tu foto analizada"
              className="results-photo-frame__image"
            />
          </div>
        </div>

        <div className="column is-12-tablet is-7-desktop results-content">
          <span className="results-content__badge">Tu resultado</span>
          <h1 className="results-content__title">{result.title}</h1>
          {result.subtitle && (
            <p className="results-content__subtitle">{result.subtitle}</p>
          )}
          <p className="results-content__description">{result.description}</p>

          <div className="results-content__swatches" aria-hidden="true">
            <span
              className="results-content__swatch"
              style={{ background: result.colors.primary }}
              title="Color primario"
            />
            <span
              className="results-content__swatch"
              style={{ background: result.colors.secondary }}
              title="Color secundario"
            />
            <span
              className="results-content__swatch"
              style={{ background: result.colors.accent }}
              title="Color de acento"
            />
          </div>

          <div className="results-content__actions">
            <button
              type="button"
              className="button is-rounded btn-primary"
              onClick={onNewAnalysis}
            >
              Hacer otro análisis
            </button>
            <button
              type="button"
              className="button is-rounded btn-outline"
              onClick={onShare}
            >
              Compartir
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
