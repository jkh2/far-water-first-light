import { height, creek, biome, onLoch } from './land.js'
import { forest } from './forest.js'

// What a visitor standing at (x, z) could notice without a screen: nearby
// water, whether it flows, and whether the sky is open overhead. Shared so the
// browser can use the same answers later, for sound or captions. Pure and
// deterministic: the same place always reports the same thing.

const compass = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest']

// Bearing in degrees from the visitor to (dx, dz): 0 is north (-Z), 90 is east (+X).
export function bearing(dx, dz) {
  return (Math.atan2(dx, -dz) * 180 / Math.PI + 360) % 360
}
export const direction = (deg) => compass[Math.round(deg / 45) % 8]

// The creek channel is carved where z is roughly -26 to 310 and within ~14 m of
// creek(z) (see height() in land.js). Elsewhere, standing water is the lake.
export function flowing(x, z) {
  return z > -26 && z < 310 && Math.abs(x - creek(z)) < 14
}

// Nearest water surface within `reach` metres, sampled on rings 2 m apart.
const named = (x, z) => (onLoch(x, z) ? { name: 'Loch Sentinel' } : {})
export function nearestWater(x, z, reach = 40) {
  if (height(x, z) < 0) return { distance: 0, bearing: null, toward: 'here', flowing: flowing(x, z), ...named(x, z) }
  for (let r = 2; r <= reach; r += 2) {
    const n = Math.max(16, Math.ceil(r * 1.6))
    let best = null
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2,
        dx = Math.sin(a) * r,
        dz = -Math.cos(a) * r
      if (height(x + dx, z + dz) < 0) {
        const b = bearing(dx, dz)
        if (!best) best = { distance: r, bearing: Math.round(b), toward: direction(b), flowing: flowing(x + dx, z + dz), ...named(x + dx, z + dz) }
      }
    }
    if (best) return best
  }
  return null
}

export function senses(x, z) {
  const water = nearestWater(x, z)
  const h = height(x, z)
  const sky = h >= 0 && forest(x, z) > 0.54 && biome(x, z) === 'Fir forest' ? 'under firs' : 'open sky'
  let hear = []
  if (water && water.flowing && water.distance <= 20) hear.push('running water ' + (water.distance ? 'to the ' + water.toward : 'around you'))
  else if (water && water.distance <= 6) hear.push('lapping water ' + (water.distance ? 'to the ' + water.toward : 'around you'))
  if (h > 82) hear.push('strong wind')
  else if (sky === 'under firs') hear.push('wind in the branches')
  else hear.push('a light breeze')
  return { water, sky, hear }
}
