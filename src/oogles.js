// The Oogles: black, gooey, and mostly eyes. James dreamed them up on Christmas
// Eve 2026. They come only on the night with no moon, and only want your light
// out. His rules: a flashlight makes them freeze, and fire makes them back off.
// Yellow eyes want your light: a flashlight flickers and a torch burns fast with
// one close by. Red eyes want you: they creep while you look, and run when you
// turn your back. For now they do no harm at all. They come up and look at you.
import { height } from './land.js'
import { shelterAt } from './build.js'
import { travel } from './contact.js'
import { moonTonight } from './clock.js'
import { bearing, direction } from './senses.js'
export const torchCircle = 5
// Of the light a fire throws, this much is bright enough to stop them.
export const safeCircle = (reach) => reach * 0.6
export const theirNight = (time) => moonTonight(time) === 'new moon' && (time.hour >= 20 || time.hour < 4.7)
const each = 4,
  most = 14,
  creep = 1.15,
  dash = 3.7,
  hurry = 2.5,
  recoil = 3.4
const random = (w) => (w.seed = (Math.imul(w.seed, 1664525) + 1013904223) >>> 0) / 4294967296
const between = (w, a, b) => a + (b - a) * random(w)

export const createOogles = ({ seed = 31 } = {}) => ({ seed, left: 0, list: [], next: 0, wait: 8 })

// Is this flashlight, held by `p`, on that spot?
export function inBeam(p, at) {
  if (p.light !== 'flashlight') return false
  const dx = at.x - p.x,
    dz = at.z - p.z,
    d = Math.hypot(dx, dz)
  if (d > 36) return false
  if (d < 0.6) return true
  const flat = (-dx * Math.sin(p.yaw) - dz * Math.cos(p.yaw)) / d
  // Pointing it at the treetops or your boots doesn't count.
  return flat > 0.955 && Math.abs((p.look || 0) - Math.atan2((at.y ?? 0) + 0.6 - (p.y ?? 0) - 1.3, d)) < 0.42
}
// Is anybody even facing that way?
const watched = (visitors, o) =>
  visitors.some((p) => {
    const dx = o.x - p.x,
      dz = o.z - p.z,
      d = Math.hypot(dx, dz) || 1
    return d < 40 && (-dx * Math.sin(p.yaw) - dz * Math.cos(p.yaw)) / d > 0.35
  })
// How near the closest yellow-eyed one is to feeding on this light: 0 to 1.
export function hunger(list, p) {
  let near = 9
  for (const o of list) if (o.eyes === 'yellow') near = Math.min(near, Math.hypot(o.x - p.x, o.z - p.z))
  return Math.max(0, Math.min(1, (9 - near) / 3))
}
// A torch loses up to three extra seconds for every second one is near.
export const stolen = (list, p, dt) => (p.light === 'torch' ? 3000 * dt * hunger(list, p) : 0)
const inside = (circles, at, room = 0) => circles.find((c) => Math.hypot(at.x - c.x, at.z - c.z) < c.r + room)
const open = (w, x, z) => height(x, z) > 0.35 && !shelterAt(w.pieces, x, z)

function arrive(w, v, circles) {
  for (let i = 0; i < 12; i++) {
    const a = between(w, 0, Math.PI * 2),
      r = between(w, 21, 33),
      at = { x: v.x + Math.sin(a) * r, z: v.z + Math.cos(a) * r }
    if (!open(w, at.x, at.z) || inside(circles, at, 2)) continue
    const n = w.next++
    // One in every handful is bold, and one hangs back.
    w.list.push({ id: 'oogle-' + n, n, ...at, yaw: 0, pace: 0, held: 0, mood: 'creeping', after: v.id, turn: a, size: between(w, 0.75, 1.35), near: 2.3 + 1.3 * (n % 4), eyes: n % 3 === 1 ? 'red' : 'yellow' })
    return
  }
}
function tick(w, visitors, circles, dt) {
  w.wait -= dt
  // Somebody left, or swam out: they lose interest and sink into the dark.
  w.list = w.list.filter((o) => {
    const v = visitors.find((p) => p.id === o.after)
    return v && Math.hypot(v.x - o.x, v.z - o.z) < 60
  })
  if (w.wait <= 0 && w.list.length < most) {
    w.wait = between(w, 9, 22)
    const [v] = visitors
      .map((p) => ({ p, n: w.list.filter((o) => Math.hypot(o.x - p.x, o.z - p.z) < 40).length }))
      .filter((e) => e.n < each)
      .sort((a, b) => a.n - b.n)
    if (v) arrive(w, v.p, circles)
  }
  for (const o of w.list) {
    // Whoever is closest is the one it wants.
    const v = visitors.reduce((a, b) => (Math.hypot(b.x - o.x, b.z - o.z) < Math.hypot(a.x - o.x, a.z - o.z) ? b : a))
    o.after = v.id
    o.pace = 0
    o.yaw = Math.atan2(o.x - v.x, o.z - v.z)
    const hot = inside(circles, o, 0.4)
    // Fire first: nothing holds one still in firelight.
    if (hot) {
      const dx = o.x - hot.x,
        dz = o.z - hot.z,
        d = Math.hypot(dx, dz) || 1
      move(w, o, { x: hot.x + ((dx || 1) / d) * (hot.r + 2), z: hot.z + (dz / d) * (hot.r + 2) }, recoil, dt)
      o.mood = 'shrinking'
      continue
    }
    if (visitors.some((p) => inBeam(p, { ...o, y: height(o.x, o.z) }))) o.held = 0.5
    if ((o.held -= dt) > 0) {
      o.mood = 'frozen'
      continue
    }
    o.turn += dt * 0.05 * (o.n % 2 ? 1 : -1)
    const spot = { x: v.x + Math.sin(o.turn) * o.near, z: v.z + Math.cos(o.turn) * o.near }
    // Never into the light: as close to you as the dark allows.
    const lit = inside(circles, spot, 0.9)
    if (lit) {
      const dx = o.x - lit.x,
        dz = o.z - lit.z,
        d = Math.hypot(dx, dz) || 1
      Object.assign(spot, { x: lit.x + (dx / d) * (lit.r + 0.9), z: lit.z + (dz / d) * (lit.r + 0.9) })
    }
    const far = Math.hypot(spot.x - o.x, spot.z - o.z)
    if (far < 0.35) o.mood = 'staring'
    else {
      const bolt = o.eyes === 'red' && !watched(visitors, o)
      move(w, o, spot, bolt ? dash : far > 12 ? hurry : creep, dt, circles)
      o.mood = bolt ? 'running' : 'creeping'
    }
  }
}
function move(w, o, to, speed, dt, circles = []) {
  const dx = to.x - o.x,
    dz = to.z - o.z,
    far = Math.hypot(dx, dz)
  if (far < 0.01) return
  const s = Math.min(far, speed * dt),
    x = o.x,
    z = o.z
  travel(o, (dx / far) * s, (dz / far) * s, w.walls)
  // Not into a house, whatever the door is doing, nor the lake, nor the light.
  if (!open(w, o.x, o.z) || inside(circles, o, 0.4)) Object.assign(o, { x, z })
  const went = Math.hypot(o.x - x, o.z - z)
  // Something in the way: try from another side.
  if (went < s * 0.3) o.turn += dt * 0.9 * (o.n % 2 ? 1 : -1)
  o.pace = went / dt
}
// `visitors`: { id, x, z, y, yaw, look, light, swimming }. `flames`: { x, z, reach }.
export function stepOogles(w, visitors, flames, dt, time, { pieces = [], walls = [] } = {}) {
  if (!theirNight(time)) {
    w.list = []
    w.wait = 8
    return
  }
  w.pieces = pieces
  w.walls = walls
  const ashore = visitors.filter((v) => !v.swimming),
    circles = [
      ...flames.map((f) => ({ x: f.x, z: f.z, r: safeCircle(f.reach) })),
      ...visitors.filter((v) => v.light === 'torch').map((v) => ({ x: v.x, z: v.z, r: torchCircle })),
    ]
  if (!ashore.length) return void (w.list = [])
  w.left += Math.min(dt, 2)
  while (w.left >= 0.25) {
    w.left -= 0.25
    tick(w, ashore, circles, 0.25)
  }
}
const r2 = (n) => Math.round(n * 100) / 100
export const oogleView = (w) => w.list.map((o) => ({ id: o.id, n: o.n, x: r2(o.x), z: r2(o.z), yaw: r2(o.yaw), size: r2(o.size), eyes: o.eyes, mood: o.mood }))
// What a Home can make out: eyes in the dark, and now and then a wet sound.
export function ooglesSeen(w, x, z) {
  const all = w.list
    .map((o) => ({ o, d: Math.hypot(o.x - x, o.z - z) }))
    .filter((e) => e.d < 40)
    .sort((a, b) => a.d - b.d)
  const way = (o) => direction(bearing(o.x - x, o.z - z))
  return {
    oogles: all.map(({ o, d }) => ({ distance: Math.round(d * 10) / 10, toward: way(o), eyes: o.eyes, doing: { running: 'running at you while your back is turned', frozen: 'frozen in the beam, eyes wide', shrinking: 'shrinking back from the fire', staring: 'perfectly still, staring at you', creeping: 'creeping closer' }[o.mood] })),
    hear: all.length && all[0].d < 9 ? ['something wet shifting in the dark to the ' + way(all[0].o)] : [],
  }
}
