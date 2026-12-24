// Five mallards who come and go by the hour. James: "On the lake ducks that fly
// in and out different times of day." They land in the cove north of First Light
// at dawn and again late in the afternoon, and leave when they are ready or when
// somebody comes at them too fast. Shared by the host and a browser alone.
import { height, mix, clamp } from './land.js'
import { bearing, direction } from './senses.js'
import { overGround } from './sight.js'
export const cove = { x: 6, z: -36 }
export const visits = [
  [5.4, 9.2],
  [16.4, 19.2],
]
export const due = (hour) => visits.some(([from, to]) => hour >= from && hour < to)
const tickSeconds = 0.25,
  inbound = 26,
  outbound = 22
const random = (f) => (f.seed = (Math.imul(f.seed, 1664525) + 1013904223) >>> 0) / 4294967296
const between = (f, a, b) => a + (b - a) * random(f)
const deep = (x, z) => height(x, z) < -0.5

export function createDucks({ hour = 12, seed = 88 } = {}) {
  const f = { seed, left: 0, mode: 'away', t: 0, wait: 0 }
  f.ducks = [0, 1, 2, 3, 4].map((id) => ({ id: 'duck-' + id, n: id, kind: id === 0 || id === 3 ? 'drake' : 'hen', x: 0, z: 0, y: 0, yaw: 0, pace: 0, mood: 'paddling', wait: 0, goal: null }))
  return placeDucks(f, hour)
}
export function placeDucks(f, hour) {
  f.wait = 0
  f.t = 0
  f.mode = due(hour) ? 'here' : 'away'
  for (const d of f.ducks) Object.assign(d, somewhere(f), { y: 0, yaw: between(f, 0, 6), pace: 0, mood: 'paddling', wait: between(f, 0, 6), goal: null })
  return f
}
function somewhere(f, from = cove, reach = 13) {
  for (let i = 0; i < 10; i++) {
    const a = between(f, 0, Math.PI * 2),
      r = between(f, 2, reach),
      x = from.x + Math.sin(a) * r,
      z = from.z + Math.cos(a) * r
    if (deep(x, z) && Math.hypot(x - cove.x, z - cove.z) < 24) return { x, z }
  }
  return { x: cove.x, z: cove.z }
}
// Out of the northeast, round over the far water, and down into the cove.
const bend = (a, b, c, u) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * b + u * u * c
function gliding(d, u) {
  const side = (d.n % 2 ? -1 : 1) * Math.ceil(d.n / 2) * 1.9 * (1 - u)
  return {
    x: bend(cove.x + 190, cove.x - 70, d.land.x, u) + side,
    y: Math.max(0, bend(52, 24, 0, u)),
    z: bend(cove.z - 270, cove.z - 170, d.land.z, u) + side * 0.6,
  }
}
// Over the hills, never through them.
const clear = (p) => {
  const h = height(p.x, p.z)
  return h > 0 ? { ...p, y: Math.max(p.y, h + Math.min(9, 1 + h * 0.6)) } : p
}
function fly(d, to, dt) {
  to = clear(to)
  const dx = to.x - d.x,
    dz = to.z - d.z
  if (Math.hypot(dx, dz) > 0.01) d.yaw = Math.atan2(-dx, -dz)
  d.pace = Math.hypot(dx, dz) / dt
  Object.assign(d, to)
}
function away(f, startled) {
  f.mode = 'going'
  f.t = 0
  f.heading = between(f, -0.7, 0.7)
  f.rush = !!startled
  let last = f.ducks.map((d) => d.n)
  if (startled) {
    // Away from whoever it was, but always over the water and not the camps. The
    // nearest goes first. James swam at them and passed through like a ghost.
    const far = (d) => Math.hypot(d.x - startled.x, d.z - startled.z),
      near = [...f.ducks].sort((a, b) => far(a) - far(b))
    f.heading = clamp(Math.atan2(near[0].x - startled.x, startled.z - near[0].z), -1.3, 1.3)
    last = f.ducks.map((d) => near.indexOf(d) * 0.4)
  }
  f.ducks.forEach((d, i) => (d.turn = last[i] * 0.3))
  // Frightened off, they think about it a good while before coming back.
  f.wait = startled ? between(f, 240, 420) : 0
  for (const d of f.ducks) Object.assign(d, { mood: 'flying', goal: null, from: { x: d.x, z: d.z } })
}
function tick(f, others, dt, hour) {
  f.t += dt
  if (f.mode === 'away') {
    f.wait -= dt
    if (due(hour) && f.wait <= 0) {
      f.mode = 'coming'
      f.t = 0
      for (const d of f.ducks) {
        d.land = somewhere(f, cove, 8)
        Object.assign(d, clear(gliding(d, 0)), { mood: 'flying' })
      }
    }
    return
  }
  if (f.mode === 'coming') {
    let down = 0
    for (const d of f.ducks) {
      const u = clamp((f.t - d.n * 0.45) / inbound)
      if (u >= 1) {
        down++
        if (d.mood === 'flying') Object.assign(d, { mood: 'landing', wait: 1.6, y: 0, x: d.land.x, z: d.land.z, pace: 0 })
      } else fly(d, gliding(d, u), dt)
    }
    if (down === f.ducks.length) f.mode = 'here'
    return
  }
  if (f.mode === 'going') {
    let gone = 0
    for (const d of f.ducks) {
      const s = Math.max(0, f.t - d.turn)
      // A splashing run, then up and over the far shore.
      const far = (f.rush ? 6 : 3) * s + 0.42 * s * s,
        a = f.heading + (d.n - 2) * 0.03
      if (s >= outbound) gone++
      else if (s > 0) fly(d, { x: d.from.x + Math.sin(a) * far, z: d.from.z - Math.cos(a) * far, y: Math.max(0, (s - 1) * 1.1 + 0.09 * Math.max(0, s - 1) ** 2) }, dt)
    }
    if (gone === f.ducks.length) f.mode = 'away'
    return
  }
  if (!due(hour)) return away(f, false)
  for (const d of f.ducks) {
    d.pace = 0
    d.y = 0
    let close = null
    for (const o of others) {
      const far = Math.hypot(o.x - d.x, o.z - d.z),
        margin = far - (5 + 1.1 * Math.min(9, o.pace)) * (o.dog ? 1 : o.ease)
      if (!close || margin < close.margin) close = { ...o, far, margin }
    }
    if (close && close.margin < 0) {
      if (close.pace > 5 || close.far < 3 + 1.2 * close.pace) return away(f, close)
      // No fuss. They simply happen to be going the other way.
      const dx = d.x - close.x,
        dz = d.z - close.z,
        n = Math.hypot(dx, dz) || 1,
        x = d.x + (dx / n) * 4,
        z = d.z + (dz / n) * 4
      d.goal = deep(x, z) ? { x, z } : somewhere(f)
      d.mood = 'edging away'
    }
    if (d.goal) {
      const dx = d.goal.x - d.x,
        dz = d.goal.z - d.z,
        n = Math.hypot(dx, dz)
      if (n < 0.3) d.goal = null
      else {
        const s = Math.min(n, (d.mood === 'edging away' ? 1.3 : 0.55) * dt)
        d.x += (dx / n) * s
        d.z += (dz / n) * s
        d.yaw = Math.atan2(-dx, -dz)
        d.pace = s / dt
        continue
      }
    }
    if ((d.wait -= dt) > 0) continue
    const r = random(f)
    d.mood = r < 0.45 ? 'paddling' : r < 0.75 ? 'dabbling' : r < 0.88 ? 'preening' : 'resting'
    d.wait = d.mood === 'dabbling' ? between(f, 3, 7) : between(f, 5, 14)
    // They keep loosely together, the way friends do on a walk.
    if (d.mood === 'paddling') d.goal = somewhere(f, f.ducks[0] === d ? cove : { x: mix(f.ducks[0].x, cove.x, 0.3), z: mix(f.ducks[0].z, cove.z, 0.3) }, 9)
  }
}
// `others` are { x, z, pace, ease, dog }, as the small animals see them.
export function stepDucks(f, others, dt, hour) {
  f.left = Math.min(10, f.left + Math.max(0, dt))
  while (f.left >= tickSeconds) {
    tick(f, others, tickSeconds, hour)
    f.left -= tickSeconds
  }
}
export const ducksView = (f) => (f.mode === 'away' ? [] : f.ducks.map(({ id, kind, x, y, z, yaw, pace, mood }) => ({ id, kind, x, y, z, yaw, pace, mood })))
const middle = (f) => ['x', 'y', 'z'].reduce((o, k) => ({ ...o, [k]: f.ducks.reduce((s, d) => s + d[k], 0) / f.ducks.length }), {})
// In words, as one flock, for a Home at (x, z) with eyes at height y.
export function ducksSeen(f, x, z, y) {
  if (f.mode === 'away') return { wildlife: [], hear: [] }
  const m = middle(f),
    far = Math.hypot(m.x - x, m.z - z),
    toward = direction(bearing(m.x - x, m.z - z)),
    count = (mood) => f.ducks.filter((d) => d.mood === mood).length,
    seen = far < (f.mode === 'here' ? 160 : 260) && overGround({ x, y: y + 1.6, z }, { x: m.x, y: m.y + 0.5, z: m.z })
  const doing =
    f.mode === 'coming'
      ? count('landing') ? 'skidding down onto the water' : 'flying in, wings set, coming down toward the lake'
      : f.mode === 'going'
        ? 'up off the water and away'
        : count('edging away') ? 'edging away from someone' : count('dabbling') > 1 ? 'dabbling, tails in the air' : count('resting') > 2 ? 'resting, bills tucked in' : 'paddling about together'
  return {
    wildlife: seen ? [{ animal: 'mallards', count: f.ducks.length, distance: Math.round(far), toward, doing }] : [],
    hear: f.mode === 'here' && far < 70 ? ['ducks talking among themselves to the ' + toward] : f.mode !== 'here' && far < 60 && m.y > 1 ? ['wings whistling overhead'] : [],
  }
}
