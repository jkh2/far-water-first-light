import { height, clamp } from './land.js'
import { trunkBeside } from './contact.js'
// The way animals go from one place to another: the easy way, round water and
// steep ground, and the same way each time. Used often enough, it shows.
const cell = 5
export const dry = (x, z) => {
  const h = height(x, z)
  return h > 0.7 && h < 82
}
export function route(a, b) {
  const at = (p) => [Math.round(p.x / cell), Math.round(p.z / cell)],
    [ai, aj] = at(a),
    [bi, bj] = at(b),
    pad = 14,
    lowI = Math.min(ai, bi) - pad,
    highI = Math.max(ai, bi) + pad,
    lowJ = Math.min(aj, bj) - pad,
    highJ = Math.max(aj, bj) + pad,
    key = (i, j) => i + ',' + j,
    cost = new Map([[key(ai, aj), 0]]),
    from = new Map(),
    open = [[0, ai, aj]],
    done = new Set()
  while (open.length) {
    let k = 0
    for (let n = 1; n < open.length; n++) if (open[n][0] < open[k][0]) k = n
    const [, i, j] = open.splice(k, 1)[0],
      here = key(i, j)
    if (done.has(here)) continue
    done.add(here)
    if (i === bi && j === bj) break
    for (let di = -1; di <= 1; di++)
      for (let dj = -1; dj <= 1; dj++) {
        const u = i + di,
          v = j + dj,
          next = key(u, v)
        if ((!di && !dj) || u < lowI || u > highI || v < lowJ || v > highJ || done.has(next)) continue
        if (!dry(u * cell, v * cell)) continue
        const far = Math.hypot(di, dj) * cell,
          climb = Math.abs(height(u * cell, v * cell) - height(i * cell, j * cell)) / far,
          c = cost.get(here) + far * (1 + 9 * climb * climb)
        if (c < (cost.get(next) ?? Infinity)) {
          cost.set(next, c)
          from.set(next, [i, j])
          open.push([c + Math.hypot(u - bi, v - bj) * cell, u, v])
        }
      }
  }
  // No dry way round? Then simply head there, and let each step find its feet.
  const way = [{ x: b.x, z: b.z }]
  for (let p = from.get(key(bi, bj)); p; p = from.get(key(...p))) way.unshift({ x: p[0] * cell, z: p[1] * cell })
  way[0] = way.length > 1 ? { x: a.x, z: a.z } : way[0]
  return ease(way)
}
// Nothing alive walks in straight lines and corners, or straight at a trunk.
function ease(way) {
  for (let pass = 0; pass < 3; pass++)
    way = way.map((p, i) => (i && i < way.length - 1 ? { x: (way[i - 1].x + 2 * p.x + way[i + 1].x) / 4, z: (way[i - 1].z + 2 * p.z + way[i + 1].z) / 4 } : p))
  return way.map((p, i) => {
    const t = i && i < way.length - 1 && trunkBeside(p.x, p.z, 0.8, true)
    if (!t) return p
    const d = Math.hypot(p.x - t.x, p.z - t.z) || 1,
      r = t.radius + 1
    return { x: t.x + ((p.x - t.x) / d) * r, z: t.z + ((p.z - t.z) / d) * r }
  })
}
// How far off a path someone stands, and the way it runs there.
export function besidePath(way, x, z) {
  let best = { d: Infinity }
  for (let i = 1; i < way.length; i++) {
    const a = way[i - 1],
      b = way[i],
      dx = b.x - a.x,
      dz = b.z - a.z,
      f = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)),
      d = Math.hypot(x - a.x - f * dx, z - a.z - f * dz)
    if (d < best.d) best = { d, dx, dz }
  }
  return best
}
