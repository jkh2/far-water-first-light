// Every boulder and loose stone, from the same draws that have always placed them,
// so a stone you pick up is one you were already looking at.
import { height } from './land.js'
import { rand, stand, tileSize } from './forest.js'
export const taken = new Set()
const spot = (x, z) => Math.round(x * 100) + ',' + Math.round(z * 100)
export function boulders(i, j, r, count = 140) {
  const list = [],
    x0 = i * tileSize,
    z0 = j * tileSize
  for (let k = 0; k < count; k++) {
    const x = x0 + r() * 96,
      z = z0 + r() * 96,
      w = 0.1 + Math.pow(r(), 5) * 1.7,
      h = height(x, z)
    if (h < -1 || Math.hypot(x, z) < 4 || (h > 2 && h < 58 && k % 3)) continue
    const stone = { id: spot(x, z), x, y: h - 0.1 * w, z, w, tall: w * (0.45 + r() * 0.59), deep: w * (0.52 + r() * 0.5), turn: r() * 6 }
    // Leave the ground around the welcome fire open, so it can be seen on the
    // way in and there is room for everyone to sit.
    if (w < 0.3 || Math.hypot(x + 3, z + 8) > 5) list.push(stone)
  }
  return list
}
// Small enough to lift. The rest are part of the mountain.
export const loose = (s) => s.w <= 0.42
const cache = new Map()
let shown = 140
export const showing = (n) => {
  shown = n
  cache.clear()
}
function tile(i, j) {
  const key = i + ',' + j
  let list = cache.get(key)
  if (!list) {
    const r = rand(i + 658, j)
    stand(i, j, r)
    list = boulders(i, j, r, shown).filter(loose)
    if (cache.size >= 16) cache.delete(cache.keys().next().value)
    cache.set(key, list)
  }
  return list
}
export function stonesNear(x, z, reach) {
  const near = []
  for (let i = Math.floor((x - reach) / tileSize); i <= Math.floor((x + reach) / tileSize); i++)
    for (let j = Math.floor((z - reach) / tileSize); j <= Math.floor((z + reach) / tileSize); j++)
      for (const s of tile(i, j)) {
        const d = Math.hypot(s.x - x, s.z - z)
        if (d <= reach && !taken.has(s.id) && s.y > -0.3) near.push({ ...s, d, yields: s.w < 0.16 ? 1 : s.w < 0.28 ? 2 : 3 })
      }
  return near.sort((a, b) => a.d - b.d)
}
