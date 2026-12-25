// Wild food, grown from the same seed as the land, so a patch is always where
// you left it. Berries keep to the bends of the creek and the edges of the
// trees, mushrooms to deep shade, roots to damp ground. One settlement of
// plants is shared by everyone in a room: what you pick is gone until it grows.
import { height, hash, creek, points, food } from './land.js'
import { forest } from './forest.js'
import { trunkBeside } from './contact.js'

export const kinds = {
  berries: { feeds: 9, name: 'huckleberries' },
  mushroom: { feeds: 8, name: 'golden mushroom' },
  root: { feeds: 12, name: 'biscuitroot' },
}
export const regrowMs = 40 * 60 * 1000
export const reach = 1.9
const cell = 56

// Where the creek turns. Someone can remember "the second bend" and be right.
export const bends = (() => {
  const list = []
  for (let z = -20; z < 300; z++) {
    const a = creek(z) - creek(z - 1),
      b = creek(z + 1) - creek(z)
    // The inside of a bend is the side the creek curves around.
    if (a * b < 0) list.push({ z, side: a > 0 ? -1 : 1 })
  }
  return list
})()

const open = (x, z) => {
  const h = height(x, z)
  return (
    h > 0.75 &&
    h < 80 &&
    !trunkBeside(x, z, 0.55, true) &&
    points.every((p) => Math.hypot(p[1] - x, p[2] - z) > 4) &&
    food(x, z).every((f) => Math.hypot(f.x - x, f.z - z) > 2.5)
  )
}
function scatter(id, kind, x, z, count, spread) {
  const plants = []
  for (let k = 0; plants.length < count && k < count * 5; k++) {
    const a = hash(id * 31 + k, 71) * Math.PI * 2,
      r = Math.sqrt(hash(id * 17 + k, 137)) * spread
    const px = x + Math.sin(a) * r,
      pz = z + Math.cos(a) * r
    if (!open(px, pz) || plants.some((p) => Math.hypot(p.x - px, p.z - pz) < 0.9)) continue
    plants.push({ id: `${kind}:${id}:${k}`, kind, x: px, z: pz, y: height(px, pz), turn: a, size: 0.8 + 0.45 * hash(k, id) })
  }
  return plants
}
const along = bends.map(({ z, side }, n) => {
  // Step back from the water to the first good ground inside the bend.
  let x = creek(z)
  while (Math.abs(x - creek(z)) < 40 && height(x, z) < 1.3) x += side * 0.5
  return scatter(900000 + n, 'berries', x + side * 2.5, z, 9, 4.5)
})
const cache = new Map()
function patch(i, j) {
  const key = i + ',' + j
  if (cache.has(key)) return cache.get(key)
  const id = ((i & 1023) << 10) | (j & 1023),
    x = (i + 0.2 + 0.6 * hash(i, j + 4001)) * cell,
    z = (j + 0.2 + 0.6 * hash(i + 4001, j)) * cell,
    luck = hash(i + 77, j + 991),
    f = forest(x, z),
    h = height(x, z)
  let plants = []
  if (h > 0.75 && h < 80) {
    if (f > 0.62 && luck < 0.62) plants = scatter(id, 'mushroom', x, z, 6, 3.4)
    else if (h < 7 && luck < 0.6) plants = scatter(id, 'root', x, z, 5, 5)
    else if (f > 0.42 && f <= 0.62 && luck < 0.5) plants = scatter(id, 'berries', x, z, 7, 4)
    else if (f <= 0.42 && luck < 0.3) plants = scatter(id, luck < 0.15 ? 'root' : 'berries', x, z, 5, 4.5)
  }
  if (cache.size > 400) cache.delete(cache.keys().next().value)
  cache.set(key, plants)
  return plants
}

// Everything growing within `far` metres, nearest first.
export function growing(x, z, far) {
  const list = []
  const add = (plants) => {
    for (const p of plants) {
      const d = Math.hypot(p.x - x, p.z - z)
      if (d <= far) list.push({ ...p, d })
    }
  }
  for (const plants of along) add(plants)
  for (let i = Math.floor((x - far - 6) / cell); i <= Math.floor((x + far + 6) / cell); i++)
    for (let j = Math.floor((z - far - 6) / cell); j <= Math.floor((z + far + 6) / cell); j++) add(patch(i, j))
  return list.sort((a, b) => a.d - b.d)
}

// What has been picked, and when. Grown back plants are forgotten.
export function resting(picked, now) {
  for (const [id, at] of picked) if (now - at >= regrowMs) picked.delete(id)
  return picked
}
export const ripeNear = (picked, x, z, far, now) => {
  resting(picked, now)
  return growing(x, z, far).filter((p) => !picked.has(p.id))
}
// Pick one plant in arm's reach. Returns it, or null if there is nothing ripe.
export function pick(picked, x, z, now, id) {
  const p = ripeNear(picked, x, z, reach, now).find((q) => !id || q.id === id)
  if (!p) return null
  picked.set(p.id, now)
  return p
}
