// The Oogles: black, gooey, and mostly eyes. James dreamed them up on Christmas
// Eve 2026. They come only on the night with no moon, and only want your light
// out. His rules: a flashlight makes them freeze, and fire makes them back off.
// They slip from tree to tree, duck when you look, and wait. Anyone out there
// with no light at all gets pounced on. Yellow eyes also want your light: one
// close by makes a flashlight flicker and a torch burn fast, and if you look away
// long enough it will snatch the flashlight's glow right out of your hand. Red
// eyes run while nobody is looking. A pounce is a fright and nothing more.
import { height } from './land.js'
import { shelterAt } from './build.js'
import { travel, trunksNear } from './contact.js'
import { moonTonight } from './clock.js'
import { bearing, direction } from './senses.js'
export const torchCircle = 5
// Of the light a fire throws, this much is bright enough to stop them.
export const safeCircle = (reach) => reach * 0.6
export const theirNight = (time) => moonTonight(time) === 'new moon' && (time.hour >= 20 || time.hour < 4.7)
const each = 4,
  most = 14,
  dart = 4.6,
  dash = 5.4,
  hurry = 3.2,
  leap = 8.2,
  recoil = 3.4,
  touch = 1.3,
  // Once somebody has been got, everyone leaves them alone for a bit.
  spared = 25
const random = (w) => (w.seed = (Math.imul(w.seed, 1664525) + 1013904223) >>> 0) / 4294967296
const between = (w, a, b) => a + (b - a) * random(w)

export const createOogles = ({ seed = 31 } = {}) => ({ seed, left: 0, list: [], next: 0, wait: 8, caught: [], times: 0, sparing: new Map() })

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
  if (p.gentle) return 0
  let near = 9
  for (const o of list) if (o.eyes === 'yellow') near = Math.min(near, Math.hypot(o.x - p.x, o.z - p.z))
  return Math.max(0, Math.min(1, (9 - near) / 3))
}
// A torch loses up to three extra seconds for every second one is near.
export const stolen = (list, p, dt) => (p.light === 'torch' ? 3000 * dt * hunger(list, p) : 0)
// Cooties. James: "maybe they give us cooties we have to wash off in the lake or
// it does accumulated damage." Every pounce leaves a layer. Each one wears you
// down faster, and only a proper dip gets it off. The lake also drowns a torch.
export const mostCooties = 5
const washing = 2.5
export function slime(p) {
  p.cooties = Math.min(mostCooties, (p.cooties || 0) + 1)
  p.washed = 0
  return p.cooties >= mostCooties
}
// Returns what to say, if anything. In the water, they soak off.
export function soak(p, dt, wet) {
  if (!p.cooties) return ''
  if (wet) {
    p.washed = (p.washed || 0) + dt
    if (p.washed < washing) return ''
    p.cooties = p.washed = 0
    return 'All clean. No more cooties'
  }
  p.washed = 0
  p.thirst = Math.max(0, p.thirst - 0.07 * p.cooties * dt)
  p.hunger = Math.max(0, p.hunger - 0.07 * p.cooties * dt)
  return ''
}
const inside = (circles, at, room = 0) => circles.find((c) => Math.hypot(at.x - c.x, at.z - c.z) < c.r + room)
// They keep well back from any water.
const open = (w, x, z) => height(x, z) > 0.8 && !shelterAt(w.pieces, x, z)

function arrive(w, v, circles) {
  for (let i = 0; i < 12; i++) {
    const a = between(w, 0, Math.PI * 2),
      r = between(w, 21, 33),
      at = { x: v.x + Math.sin(a) * r, z: v.z + Math.cos(a) * r }
    if (!open(w, at.x, at.z) || inside(circles, at, 2)) continue
    const n = w.next++
    // One in every handful is bold, and one hangs back.
    w.list.push({ id: 'oogle-' + n, n, ...at, yaw: 0, pace: 0, held: 0, mood: 'creeping', after: v.id, turn: a, size: between(w, 0.75, 1.35), eyes: n % 3 === 1 ? 'red' : 'yellow', goal: null, stay: 0, seen: 0, fuse: null, rest: between(w, 4, 9) })
    return
  }
}
// Somewhere to lurk: behind a trunk if there is one handy, or low in the grass.
function lurk(w, o, v, circles) {
  const [lo, hi] = o.eyes === 'yellow' && v.light === 'flashlight' ? [5, 9] : [6.5, 13]
  let best = null
  for (let i = 0; i < 8; i++) {
    const a = Math.atan2(o.x - v.x, o.z - v.z) + between(w, -1.5, 1.5),
      r = between(w, lo, hi)
    let at = { x: v.x + Math.sin(a) * r, z: v.z + Math.cos(a) * r, tree: false }
    const hot = inside(circles, at, 0.9)
    if (hot) {
      // As near as the dark allows.
      const dx = at.x - hot.x,
        dz = at.z - hot.z,
        d = Math.hypot(dx, dz) || 1,
        out = hot.r + between(w, 0.9, 3)
      at = { x: hot.x + (dx / d) * out, z: hot.z + (dz / d) * out, tree: false }
    }
    const [trunk] = trunksNear(at.x, at.z, 3).sort((p, q) => Math.hypot(p.x - at.x, p.z - at.z) - Math.hypot(q.x - at.x, q.z - at.z))
    if (trunk) {
      const b = Math.atan2(trunk.x - v.x, trunk.z - v.z),
        out = trunk.radius + 0.55
      at = { x: trunk.x + Math.sin(b) * out, z: trunk.z + Math.cos(b) * out, tree: true }
    }
    if (!open(w, at.x, at.z) || inside(circles, at, 0.5)) continue
    best = at
    if (at.tree) break
  }
  return best
}
// Out in the dark with nothing lit. A house or a fire will do as well as a lamp.
// So will the lake: James wanted them scared of water, and wading is enough.
const unlit = (w, v, circles) => !v.light && !v.gentle && height(v.x, v.z) > 0.1 && !inside(circles, v) && !shelterAt(w.pieces, v.x, v.z)
function got(w, o, v, how) {
  w.caught.push({ n: ++w.times, who: v.id, how, eyes: o.eyes, at: w.clock })
  w.sparing.set(v.id, w.clock + spared)
  // And off they go, all of them.
  for (const p of w.list)
    if (Math.hypot(p.x - v.x, p.z - v.z) < 14) {
      const a = Math.atan2(p.x - v.x, p.z - v.z) + between(w, -0.5, 0.5)
      Object.assign(p, { goal: { x: p.x + Math.sin(a) * 14, z: p.z + Math.cos(a) * 14 }, mood: 'fleeing', stay: 3.2, fuse: null, rest: between(w, 6, 16) })
    }
}
function tick(w, visitors, circles, dt) {
  w.wait -= dt
  w.clock = (w.clock || 0) + dt
  w.caught = w.caught.filter((c) => w.clock - c.at < 6)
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
    // Whoever is closest is the one it wants, and anyone about who chose
    // adventure before anyone who didn't.
    const daring = visitors.filter((p) => !p.gentle && Math.hypot(p.x - o.x, p.z - o.z) < 30),
      v = (daring.length ? daring : visitors).reduce((a, b) => (Math.hypot(b.x - o.x, b.z - o.z) < Math.hypot(a.x - o.x, a.z - o.z) ? b : a)),
      far = Math.hypot(v.x - o.x, v.z - o.z)
    o.after = v.id
    o.pace = 0
    o.rest -= dt
    o.yaw = Math.atan2(o.x - v.x, o.z - v.z)
    const hot = inside(circles, o, 0.4)
    // Fire first: nothing holds one still in firelight.
    if (hot) {
      const dx = o.x - hot.x,
        dz = o.z - hot.z,
        d = Math.hypot(dx, dz) || 1
      move(w, o, { x: hot.x + ((dx || 1) / d) * (hot.r + 2), z: hot.z + (dz / d) * (hot.r + 2) }, recoil, dt)
      Object.assign(o, { mood: 'shrinking', goal: null, fuse: null })
      continue
    }
    if (visitors.some((p) => inBeam(p, { ...o, y: height(o.x, o.z) }))) o.held = 0.5
    if (o.held > 0) {
      o.held -= dt
      Object.assign(o, { mood: 'frozen', goal: null, stay: 0, fuse: null })
      continue
    }
    if (o.mood === 'fleeing') {
      o.stay -= dt
      if (o.stay > 0 && Math.hypot(o.goal.x - o.x, o.goal.z - o.z) > 0.5) {
        move(w, o, o.goal, dash, dt, circles)
        continue
      }
      Object.assign(o, { mood: 'creeping', goal: null })
    }
    const looked = watched(visitors, o),
      ready = o.rest <= 0 && !v.gentle && !((w.sparing.get(v.id) || 0) > w.clock),
      prey = ready && unlit(w, v, circles),
      // Yellow ones will risk a flashlight, but only from behind.
      thief = ready && !prey && o.eyes === 'yellow' && v.light === 'flashlight' && !watched([v], o)
    if (prey || thief) {
      if (far < touch) {
        got(w, o, v, prey ? 'pounce' : 'snatch')
        continue
      }
      if (far > 7.5 && o.fuse === null) {
        move(w, o, v, dash, dt, circles)
        o.mood = 'running'
        continue
      }
      // Down it goes, wobbling, a moment before it jumps.
      o.fuse ??= between(w, 1, 2.4)
      o.fuse -= dt
      if (o.fuse > 0) {
        o.mood = 'crouching'
        continue
      }
      move(w, o, v, leap, dt, circles)
      o.mood = 'pouncing'
      if (Math.hypot(v.x - o.x, v.z - o.z) < touch) {
        got(w, o, v, prey ? 'pounce' : 'snatch')
        continue
      }
      // Outrun it and it gives up for now.
      if (o.fuse < -3) Object.assign(o, { fuse: null, rest: between(w, 4, 8), goal: null })
      continue
    }
    o.fuse = null
    // Otherwise it lurks, never long in one place, and never while you stare.
    o.seen = looked ? o.seen + dt : 0
    if (!o.goal) Object.assign(o, { goal: lurk(w, o, v, circles), stay: between(w, 2, 6) })
    if (!o.goal) {
      o.mood = 'staring'
      continue
    }
    const left = Math.hypot(o.goal.x - o.x, o.goal.z - o.z)
    if (left > 0.4) {
      const x = o.x,
        z = o.z
      move(w, o, o.goal, far > 24 ? hurry : o.eyes === 'red' && !looked ? dash : dart, dt, circles)
      o.mood = 'darting'
      // Stuck behind something. Think again.
      if (Math.hypot(o.x - x, o.z - z) < 0.1 && (o.stay -= dt) < 0) o.goal = null
      continue
    }
    o.stay -= dt
    o.mood = o.seen > 1.1 ? 'hiding' : 'staring'
    if (o.stay <= 0 || o.seen > 4.5) o.goal = null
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
  o.pace = went / dt
}
// `visitors`: { id, x, z, y, yaw, look, light, swimming }. `flames`: { x, z, reach }.
export function stepOogles(w, visitors, flames, dt, time, { pieces = [], walls = [] } = {}) {
  if (!theirNight(time)) {
    w.list = []
    w.caught = []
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
// With no host about, a browser keeps its own. While a panel is open they may
// creep and stare, but nobody is jumped on for reading the map.
const alone = 'me'
export function stepAlone(w, me, flames, dt, time, { busy = false, ...world } = {}) {
  stepOogles(w, [{ id: alone, x: me.x, z: me.z, y: me.y, yaw: me.yaw, look: me.look, light: me.light, gentle: me.gentle || busy, swimming: me.swimming || me.under || !!me.afloat || !!me.wing?.up }], flames, dt, time, world)
  return caughtBy(w, alone)
}
const r2 = (n) => Math.round(n * 100) / 100
// What has just happened to somebody, for a few seconds, so their screen can jump.
export const caughtBy = (w, id) => w.caught.filter((c) => c.who === id).map(({ n, how, eyes }) => ({ n, how, eyes }))
export const oogleView = (w) => w.list.map((o) => ({ id: o.id, n: o.n, x: r2(o.x), z: r2(o.z), yaw: r2(o.yaw), size: r2(o.size), eyes: o.eyes, mood: o.mood }))
// What a Home can make out: eyes in the dark, and now and then a wet sound.
export function ooglesSeen(w, x, z) {
  const all = w.list
    .map((o) => ({ o, d: Math.hypot(o.x - x, o.z - z) }))
    .filter((e) => e.d < 40)
    .sort((a, b) => a.d - b.d)
  const way = (o) => direction(bearing(o.x - x, o.z - z))
  return {
    oogles: all.map(({ o, d }) => ({ distance: Math.round(d * 10) / 10, toward: way(o), eyes: o.eyes, doing: { running: 'running at you', crouching: 'crouched low, wobbling, about to jump', pouncing: 'in the air', darting: 'darting between the trees', hiding: 'ducked down where you can hardly see it', fleeing: 'scattering into the dark', frozen: 'frozen in the beam, eyes wide', shrinking: 'shrinking back from the fire', staring: 'perfectly still, staring at you', creeping: 'creeping closer' }[o.mood] })),
    hear: all.length && all[0].d < 9 ? ['something wet shifting in the dark to the ' + way(all[0].o)] : [],
  }
}
