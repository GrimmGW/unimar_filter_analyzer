const COLOR_CLASSES = ['yellow', 'green', 'purple', 'orange']

export default function TitleCarousel({ results }) {
  const items = [...results, ...results]

  return (
    <div className="title-carousel" aria-hidden="true">
      <p className="title-carousel__label">Posibles resultados</p>
      <div className="title-carousel__viewport">
        <div className="title-carousel__track">
          {items.map((result, index) => (
            <span
              key={`${result.id}-${index}`}
              className={`title-carousel__pill title-carousel__pill--${COLOR_CLASSES[index % COLOR_CLASSES.length]}`}
            >
              <span className="title-carousel__pill-title">{result.title}</span>
              {result.subtitle && (
                <span className="title-carousel__pill-subtitle">{result.subtitle}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
