export function pickRandomResult(catalog) {
  const list = catalog.results
  return list[Math.floor(Math.random() * list.length)]
}
