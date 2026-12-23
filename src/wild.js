// Who calls in the basin, when, and from where. Nothing here is random at the
// moment you hear it: every call follows from the world's own clock, so friends
// in one room, and Homes beside them, hear the same wolf from the same ridge.
import { hash, height } from './land.js'
import { forest } from './forest.js'
import { worldTime } from './clock.js'
import { bearing, direction } from './senses.js'

const second = 1000
export const callers = {
  // Heard, and never near. If you climb to where one was, the ridge is quiet.
  wolf: { name: 'a wolf howling', slot: 480 * second, chance: 0.6, reach: 2400, shy: 260, long: 9, hours: [18.5, 6.75] },
  // Now and then the last answer is a whole pack at once.
  pack: { name: 'wolves howling together', reach: 2400, shy: 260, long: 28, hours: [18.5, 6.75] },
  owl: { name: 'an owl calling', slot: 80 * second, chance: 0.12, reach: 480, shy: 14, long: 4, hours: [19, 5.5], cell: 170, share: 0.75 },
  thrush: { name: 'a thrush singing', slot: 42 * second, chance: 0.55, reach: 170, shy: 8, long: 10, hours: [4.75, 8.5, 16.5, 19.25], cell: 110, share: 0.6 },
}
// High, far places all around the basin.
export const ridges = [
  [-620, -420],
  [620, -520],
  [520, 420],
  [-250, 700],
  [-900, -300],
]
const awake = (hours, hour) => {
  for (let i = 0; i < hours.length; i += 2) {
    const [a, b] = [hours[i], hours[i + 1]]
    if (a < b ? hour >= a && hour < b : hour >= a || hour < b) return true
  }
  return false
}
// Every kind keeps its place in this list, so the same world keeps its calls.
const order = ['wolf', 'owl', 'thrush']
const chance = (kind, slot, who, n) => hash(slot * 31 + n, order.indexOf(kind) * 7919 + who)

// One perch at most in each patch of woods, always the same one.
function perch(kind, i, j) {
  const { cell, share } = callers[kind],
    salt = order.indexOf(kind) * 101
  if (hash(i + salt, j - salt) > share) return null
  // Look in a few spots for a tree that suits, then keep to it.
  for (let k = 0; k < 6; k++) {
    const x = (i + 0.1 + 0.8 * hash(i * 13 + k, j + 57)) * cell,
      z = (j + 0.1 + 0.8 * hash(i + 91, j * 13 + k + salt)) * cell,
      h = height(x, z)
    if (h > 1.3 && h < 105 && forest(x, z) > 0.52) return { x, y: h + 7, z, who: ((i & 1023) << 10) | (j & 1023) }
  }
  return null
}
const perches = new Map()
function perchesNear(kind, x, z) {
  const { cell, reach } = callers[kind],
    found = []
  for (let i = Math.floor((x - reach) / cell); i <= Math.floor((x + reach) / cell); i++)
    for (let j = Math.floor((z - reach) / cell); j <= Math.floor((z + reach) / cell); j++) {
      const k = kind + i + ',' + j
      if (!perches.has(k)) {
        if (perches.size > 4000) perches.clear()
        perches.set(k, perch(kind, i, j))
      }
      if (perches.get(k)) found.push(perches.get(k))
    }
  return found
}
// Wolves take turns. One calls, and there is quiet before another answers from
// its own ridge, or doesn't.
function* howls(slot) {
  const { slot: every, chance: often } = callers.wolf
  if (chance('wolf', slot, 0, 0) > often) return
  let at = slot * every + chance('wolf', slot, 0, 1) * every * 0.75,
    ridge = Math.floor(chance('wolf', slot, 0, 2) * ridges.length)
  const count = 1 + Math.floor(chance('wolf', slot, 0, 3) * 3.4)
  for (let n = 0; n < count; n++) {
    const [x, z] = ridges[ridge],
      dx = (chance('wolf', slot, n, 4) - 0.5) * 90,
      dz = (chance('wolf', slot, n, 5) - 0.5) * 90
    yield { at, x: x + dx, y: height(x + dx, z + dz) + 1, z: z + dz, id: `wolf:${slot}:${n}` }
    at += (10 + 9 * chance('wolf', slot, n, 6)) * second
    if (chance('wolf', slot, n, 7) < 0.45) ridge = (ridge + 1 + Math.floor(chance('wolf', slot, n, 8) * (ridges.length - 1))) % ridges.length
  }
  if (chance('wolf', slot, 0, 10) < 0.3) {
    const [x, z] = ridges[ridge]
    yield { at: at + 4 * second, x, y: height(x, z) + 1, z, id: `wolf:${slot}:pack`, kind: 'pack' }
  }
}
// How strongly a call arrives, from 0 to 1.
export function carries(kind, d) {
  const { reach, shy } = callers[kind]
  return d >= reach || d < shy ? 0 : (1 - d / reach) ** 1.4
}
// Every call beginning after `from` and by `to` (milliseconds of world time)
// that someone standing at x, z could hear.
export function callsBetween(from, to, x, z) {
  const heard = []
  function offer(kind, call, seed) {
    if (call.at <= from || call.at > to || call.at < 0) return
    if (!awake(callers[kind].hours, worldTime(call.at).hour)) return
    const d = Math.hypot(call.x - x, call.z - z),
      loud = carries(kind, d)
    if (loud > 0.03) heard.push({ ...call, kind, d, loud, seed })
  }
  for (const kind of order) {
    const { slot: every, chance: often } = callers[kind]
    // A wolf's answer can fall just past the end of its own slot.
    for (let slot = Math.max(0, Math.floor(from / every) - 1); slot <= Math.floor(to / every); slot++) {
      if (kind === 'wolf') for (const c of howls(slot)) offer(c.kind || kind, c, chance('wolf', slot, 1, 9))
      else
        for (const p of perchesNear(kind, x, z)) {
          if (chance(kind, slot, p.who, 0) > often) continue
          offer(kind, { at: (slot + 0.85 * chance(kind, slot, p.who, 1)) * every, x: p.x, y: p.y, z: p.z, id: `${kind}:${slot}:${p.who}` }, chance(kind, slot, p.who, 2))
        }
    }
  }
  return heard.sort((a, b) => a.at - b.at)
}
// The same calls in words, for a visitor without speakers. A Home looks now
// and then, so it is told what it would have heard in the last minute and a half.
export function lately(now, x, z, back = 90 * second) {
  return callsBetween(now - back, now, x, z)
    .reverse()
    .map((c) => ({
      heard: callers[c.kind].name,
      toward: direction(bearing(c.x - x, c.z - z)),
      from: c.d < 40 ? 'close by' : c.d < 400 ? 'some way off' : 'far away',
      secondsAgo: Math.round((now - c.at) / second),
    }))
}
