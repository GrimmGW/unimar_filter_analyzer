import resultsCatalog from './results.json'

const ABOUT_SLIDE_CONFIG = [
  {
    resultId: 'flutter-apps-moviles',
    imageUrl:
      'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Desarrollador trabajando en una aplicación móvil',
  },
  {
    resultId: 'maestro-lean-gastronomia',
    imageUrl:
      'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Procesos de manufactura y producción industrial',
  },
  {
    resultId: 'wifi-margarita',
    imageUrl:
      'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
    imageAlt: 'Ingeniero de sistemas trabajando con redes y software',
  },
]

function findResultById(id) {
  return resultsCatalog.results.find((entry) => entry.id === id)
}

export const aboutSlides = ABOUT_SLIDE_CONFIG.map((config) => {
  const result = findResultById(config.resultId)
  if (!result) {
    throw new Error(`About carousel: result "${config.resultId}" not found`)
  }

  return {
    ...result,
    imageUrl: config.imageUrl,
    imageAlt: config.imageAlt,
  }
})
