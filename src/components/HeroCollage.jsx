const cards = [
  {
    emoji: '🎨',
    label: 'Creativo',
    colorClass: 'yellow',
    position: 'top-left',
  },
  {
    emoji: '💡',
    label: 'Innovador',
    colorClass: 'green',
    position: 'top-right',
  },
  {
    emoji: '🚀',
    label: 'Visionario',
    colorClass: 'purple',
    position: 'bottom-left',
  },
  {
    emoji: '🔥',
    label: 'Apasionado',
    colorClass: 'red',
    position: 'bottom-right',
  },
  {
    emoji: '🌊',
    label: 'Tranquilo',
    colorClass: 'blue',
    position: 'mid-right',
  },
  {
    emoji: '⚡',
    label: 'Dinámico',
    colorClass: 'orange',
    position: 'mid-left',
  },
]

export default function HeroCollage() {
  return (
    <div className="hero-collage" aria-hidden="true">
      <span className="hero-collage__deco hero-collage__deco--star">✦</span>
      <span className="hero-collage__deco hero-collage__deco--squiggle">〜</span>
      <span className="hero-collage__deco hero-collage__deco--heart">♥</span>

      {cards.map((card) => (
        <div
          key={card.position}
          className={`hero-collage__card hero-collage__card--${card.colorClass} hero-collage__card--${card.position}`}
        >
          <div className="hero-collage__avatar">{card.emoji}</div>
          <span
            className={`hero-collage__tag hero-collage__tag--${card.colorClass}`}
          >
            {card.label}
          </span>
        </div>
      ))}
    </div>
  )
}
