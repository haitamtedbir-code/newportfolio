// Point aléatoire (toujours sur terre) dans le Grand Casablanca :
// on tire un point le long de la côte Mohammedia → Dar Bouazza, puis on le décale vers l'intérieur.
const A = [33.70, -7.37]   // Mohammedia
const B = [33.53, -7.83]   // Dar Bouazza
const IN = [-0.93, 0.36]   // direction « vers l'intérieur des terres »

export function randomCasablancaPoint() {
  const t = Math.random()
  const d = 0.02 + Math.random() * 0.1
  const lat = A[0] + (B[0] - A[0]) * t + IN[0] * d * 0.5
  const lng = A[1] + (B[1] - A[1]) * t + IN[1] * d * 0.5
  return { lat, lng }
}

export function formatPoint({ lat, lng }) {
  return `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'E' : 'W'}`
}
