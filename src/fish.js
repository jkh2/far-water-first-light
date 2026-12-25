// Who lives under the water off First Light. James, swimming under the ducks on
// Christmas Eve: "oh I can't wait for the fish! Bass and blue gills lol", then
// "catfish and carp? ... Lots of minnows for the fish to eat." Shared by the host
// and a browser alone. Nobody is hurt: the bass has never caught a minnow yet.
import { height, mix, clamp } from './land.js'
import { bearing, direction } from './senses.js'
import { eye } from './motion.js'
export const homes = {
  bluegill: { x: -8, z: -29, reach: 9 },
  weeds: { x: -19, z: -32, reach: 5 },
  carp: { x: 15, z: -33, reach: 13 },
  log: { x: -3, z: -46, yaw: 0.5, length: 7 },
  minnows: [
    { x: 5, z: -25, reach: 9 },
    { x: -15, z: -26, reach: 8 },
  ],
}
// `shy` is how near a slow swimmer may come. `lift` is how far off the bottom
// they like to be.
export const kinds = {
  minnows: { cruise: 0.45, dash: 4.2, shy: 1.6, lift: 0.9 },
  bluegill: { cruise: 0.4, dash: 4.6, shy: 1.4, lift: 1.5 },
  bass: { cruise: 0.35, dash: 5.5, shy: 1.9, lift: 0.8 },
  carp: { cruise: 0.3, dash: 4.2, shy: 2.3, lift: 0.22 },
  catfish: { cruise: 0.28, dash: 4, shy: 1.6, lift: 0.2 },
}
const tickSeconds = 0.25,
  top = -0.3
const random = (f) => (f.seed = (Math.imul(f.seed, 1664525) + 1013904223) >>> 0) / 4294967296
const between = (f, a, b) => a + (b - a) * random(f)
export const feeding = (hour) => (hour >= 5 && hour < 8.5) || (hour >= 16.5 && hour < 20.5)
export const dark = (hour) => hour >= 21 || hour < 5
const swimmable = (x, z) => height(x, z) < -1.5

export function createFish({ hour = 12, seed = 61 } = {}) {
  const f = { seed, left: 0, hour, seen: new Map(), rises: [], rose: 0, clock: 0 }
  const one = (kind, n) => ({ id: kind + '-' + n, kind, n, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pace: 0, mood: 'drifting', goal: null, wait: 0, scare: 0 })
  f.fish = [
    ...[0, 1].map((n) => one('minnows', n)),
    ...Array.from({ length: 12 }, (_, n) => one('bluegill', n)),
    ...[0, 1].map((n) => one('bass', n)),
    ...[0, 1, 2].map((n) => one('carp', n)),
    ...[0, 1].map((n) => one('catfish', n)),
  ]
  return placeFish(f, hour)
}
const homeOf = (d) => (d.kind === 'minnows' ? homes.minnows[d.n] : d.kind === 'bass' ? homes.weeds : d.kind === 'catfish' ? homes.log : homes[d.kind])
const bed = (x, z) => height(x, z)
const level = (d, x, z, lift = kinds[d.kind].lift) => Math.min(top, bed(x, z) + lift)
function near(f, home, reach) {
  for (let i = 0; i < 12; i++) {
    const a = between(f, 0, Math.PI * 2),
      r = reach * Math.sqrt(random(f)),
      x = home.x + Math.sin(a) * r,
      z = home.z + Math.cos(a) * r
    if (swimmable(x, z)) return { x, z }
  }
  return { x: home.x, z: home.z }
}
// Under the log by day, one at each end of it.
const berth = (d) => {
  const s = d.n ? 1 : -1,
    { x, z, yaw } = homes.log
  return { x: x + Math.sin(yaw) * s * 1.9 + 0.75 * Math.cos(yaw), z: z + Math.cos(yaw) * s * 1.9 - 0.75 * Math.sin(yaw) }
}
export function placeFish(f, hour) {
  f.hour = hour
  f.school = { ...near(f, homes.bluegill, 3), goal: null, wait: between(f, 4, 12), mood: 'feeding' }
  f.rises = []
  for (const d of f.fish) {
    const h = homeOf(d),
      p = d.kind === 'bluegill' ? near(f, f.school, 1.4) : d.kind === 'catfish' && !dark(hour) ? berth(d) : near(f, h, d.kind === 'minnows' ? 3 : h.reach || 4)
    Object.assign(d, p, { y: level(d, p.x, p.z), vx: 0, vy: 0, vz: 0, yaw: between(f, 0, 6), pace: 0, goal: null, wait: between(f, 2, 14), scare: 0, burst: 0, kiss: 0, hunt: between(f, 20, 80), turn: between(f, 0, 6), out: between(f, 0.5, 1.5), mood: 'drifting' })
  }
  return f
}

// Swim toward a place, picking up speed and losing it the way water makes you.
function swim(d, to, speed, dt, brisk = 1.6) {
  const dx = to.x - d.x,
    dy = to.y - d.y,
    dz = to.z - d.z,
    n = Math.hypot(dx, dy, dz),
    want = n < 0.05 ? 0 : Math.min(speed, n / 0.7) / n,
    k = 1 - Math.exp(-dt * brisk)
  d.vx += (dx * want - d.vx) * k
  d.vy += (dy * want - d.vy) * k
  d.vz += (dz * want - d.vz) * k
  let x = d.x + d.vx * dt,
    z = d.z + d.vz * dt
  if (!swimmable(x, z)) {
    d.vx *= -0.3
    d.vz *= -0.3
    x = d.x
    z = d.z
    d.goal = null
  }
  const was = { x: d.x, y: d.y, z: d.z }
  d.x = x
  d.z = z
  d.y = clamp(d.y + d.vy * dt, bed(x, z) + 0.12, d.kiss ? -0.06 : top)
  d.pace = Math.hypot(d.x - was.x, d.y - was.y, d.z - was.z) / dt
  if (Math.hypot(d.vx, d.vz) > 0.06) d.yaw = Math.atan2(-d.vx, -d.vz)
  return n
}
function dart(f, d, from) {
  const dx = d.x - from.x,
    dz = d.z - from.z,
    // A swimmer in a hurry is faster than they are, so they break to the side.
    side = (from.vx || 0) * dz - (from.vz || 0) * dx > 0 ? -1 : 1,
    a = Math.atan2(dx || 0.1, dz) + side * 1.25 * clamp(((from.pace || 0) - 1) / 2) + between(f, -0.35, 0.35),
    far = between(f, 5, 8)
  // Out of the way, over deep enough water. Sideways if that's what there is.
  for (const turn of [0, 0.7, -0.7, 1.4, -1.4, 2.2, -2.2]) {
    const x = d.x + Math.sin(a + turn) * far,
      z = d.z + Math.cos(a + turn) * far
    if (!swimmable(x, z)) continue
    d.goal = { x, z, y: mix(d.y, level(d, x, z), 0.7) }
    break
  }
  d.kiss = 0
  d.mood = 'darting'
  d.burst = d.kind === 'minnows' ? 4 : 0
  d.scare = between(f, 7, 16)
}
// A breath lasts thirty seconds, so they mustn't be long making up their minds.
const settledFor = 4
function tick(f, others, dt, hour) {
  f.clock += dt
  f.rises = f.rises.filter((r) => f.clock - r.at < 20)
  const meal = feeding(hour),
    night = dark(hour),
    minnows = f.fish.filter((d) => d.kind === 'minnows'),
    // Someone hanging quietly in the water is worth a look.
    guest = others.find((o) => !o.dog && o.rest > settledFor && Math.hypot(o.x - f.school.x, o.z - f.school.z) < 14)

  // Where the bluegills are, all together, is one slow thing.
  const s = f.school
  s.wait -= dt
  if (guest && !night) {
    const dx = s.x - guest.x,
      dz = s.z - guest.z,
      n = Math.hypot(dx, dz) || 1
    s.goal = { x: guest.x + (dx / n) * 2.3, z: guest.z + (dz / n) * 2.3 }
    s.y = guest.y
    s.mood = 'curious'
  } else {
    if (s.mood === 'curious') Object.assign(s, { goal: null, wait: 2, mood: 'feeding' })
    s.y = null
    if (!s.goal && s.wait <= 0 && !night) Object.assign(s, { goal: near(f, homes.bluegill, homes.bluegill.reach), mood: 'drifting' })
  }
  if (s.goal) {
    const dx = s.goal.x - s.x,
      dz = s.goal.z - s.z,
      n = Math.hypot(dx, dz)
    if (n < 0.3) {
      if (s.mood !== 'curious') Object.assign(s, { goal: null, wait: between(f, 8, 26), mood: 'feeding' })
    } else {
      const step = Math.min(n, (s.mood === 'curious' ? 0.85 : 0.32) * dt)
      const x = s.x + (dx / n) * step,
        z = s.z + (dz / n) * step
      if (swimmable(x, z)) Object.assign(s, { x, z })
      else s.goal = null
    }
  }

  for (const d of f.fish) {
    const k = kinds[d.kind]
    d.burst = Math.max(0, (d.burst || 0) - dt)
    let threat = null
    for (const o of others) {
      const far = Math.hypot(o.x - d.x, o.y - d.y, o.z - d.z),
        // Nothing so quiet as someone who has stopped moving.
        room = (o.rest > settledFor ? 0.5 : 1) * k.shy * (night ? 0.8 : 1) + 0.95 * Math.min(8, o.pace) + 0.13 * Math.min(8, o.pace) ** 2 + (d.kind === 'minnows' ? 0.8 : 0)
      if (far < room && (!threat || far - room < threat.margin)) threat = { ...o, margin: far - room }
    }
    if (threat && d.mood !== 'darting') {
      dart(f, d, threat)
      // One goes, and the ones beside it don't wait to find out why.
      if (d.kind === 'bluegill') for (const e of f.fish) if (e.kind === 'bluegill' && e.mood !== 'darting' && Math.hypot(e.x - d.x, e.z - d.z) < 1.6) dart(f, e, threat)
    }
    if (d.mood === 'darting') {
      if (!d.goal || swim(d, d.goal, k.dash, dt, 7) < 0.8) Object.assign(d, { mood: 'hiding', goal: null })
      continue
    }
    if (d.mood === 'hiding') {
      swim(d, { x: d.x, z: d.z, y: level(d, d.x, d.z) }, k.cruise, dt)
      if ((d.scare -= dt) <= 0) Object.assign(d, { mood: 'drifting', wait: 0, goal: null })
      continue
    }
    d.wait -= dt

    if (d.kind === 'bluegill') {
      d.turn += dt * (0.1 + 0.04 * (d.n % 4)) * (d.n % 2 ? 1 : -1)
      // Up to sip something off the top, and it leaves a ring.
      if (d.kiss > 0) {
        const n = swim(d, { x: d.x, z: d.z, y: 0 }, 0.9, dt, 3)
        if (n < 0.12 || (d.kiss -= dt) <= 0) {
          if (d.y > -0.2) f.rises.push({ id: ++f.rose, x: d.x, z: d.z, at: f.clock })
          Object.assign(d, { kiss: 0, wait: between(f, 10, 30) })
        }
        d.mood = 'rising'
        continue
      }
      if (meal && d.wait <= 0 && random(f) < 0.005) {
        d.kiss = 9
        continue
      }
      const r = d.out * (night ? 0.7 : 1),
        x = s.x + Math.sin(d.turn) * r,
        z = s.z + Math.cos(d.turn) * r,
        y = s.y === null ? level(d, x, z, night ? 0.5 : k.lift + 0.35 * Math.sin(d.n * 2.4)) : clamp(s.y + 0.4 * Math.sin(d.n * 2.4), bed(x, z) + 0.3, top)
      const n = swim(d, { x, z, y }, s.mood === 'curious' ? 1.3 : k.cruise, dt)
      d.mood = night ? 'resting' : s.mood
      // They look at whatever they came to see.
      if (s.mood === 'curious' && guest && n < 0.6) d.yaw = Math.atan2(d.x - guest.x, d.z - guest.z)
    } else if (d.kind === 'minnows') {
      if (!d.goal && d.wait <= 0) {
        const p = near(f, homeOf(d), homeOf(d).reach)
        d.goal = { ...p, y: level(d, p.x, p.z, between(f, 0.6, 1.9)) }
      }
      if (d.goal && swim(d, d.goal, k.cruise, dt) < 0.5) Object.assign(d, { goal: null, wait: between(f, 2, 9) })
      if (!d.goal) swim(d, { x: d.x, y: d.y, z: d.z }, k.cruise, dt)
      d.mood = 'drifting'
    } else if (d.kind === 'bass') {
      d.hunt -= dt * (meal ? 1 : night ? 0 : 0.35)
      const prey = minnows.map((m) => ({ m, far: Math.hypot(m.x - d.x, m.z - d.z) })).sort((a, b) => a.far - b.far)[0]
      if (d.mood === 'stalking') {
        const n = swim(d, prey.m, 0.6, dt)
        if (n < 2.6) d.mood = 'lunging'
        else if (n > 34) Object.assign(d, { mood: 'cruising', goal: null, hunt: between(f, 60, 120) })
      } else if (d.mood === 'lunging') {
        if (swim(d, prey.m, k.dash, dt, 8) < 1.1) {
          // And every one of them is somewhere else.
          dart(f, prey.m, d)
          Object.assign(d, { mood: 'cruising', goal: null, wait: 0, hunt: between(f, 90, 200) })
        }
      } else if (d.hunt <= 0 && prey.far < 30) d.mood = 'stalking'
      else {
        if (!d.goal && d.wait <= 0) {
          const p = near(f, homes.weeds, homes.weeds.reach)
          d.goal = { ...p, y: level(d, p.x, p.z) }
        }
        if (d.goal && swim(d, d.goal, k.cruise, dt) < 0.4) Object.assign(d, { goal: null, wait: between(f, 20, 60) })
        d.mood = d.goal ? 'cruising' : 'hanging'
        if (!d.goal) swim(d, { x: d.x, y: d.y, z: d.z }, k.cruise, dt)
      }
    } else {
      const home = d.kind === 'catfish' && !night
      if (home) {
        const b = berth(d),
          n = swim(d, { ...b, y: bed(b.x, b.z) + 0.2 }, k.cruise * 1.4, dt)
        d.mood = n < 0.5 ? 'resting' : 'going home'
        if (n < 0.5) d.yaw = homes.log.yaw + (d.n ? 0.25 : Math.PI - 0.25)
        d.goal = null
      } else {
        if (!d.goal && d.wait <= 0) {
          const p = d.kind === 'carp' ? near(f, homes.carp, homes.carp.reach) : near(f, { x: 0, z: -37 }, 13)
          d.goal = p
        }
        if (d.goal) {
          const n = swim(d, { ...d.goal, y: bed(d.x, d.z) + k.lift + (d.kind === 'carp' ? 0.15 : 0) }, k.cruise, dt)
          if (n < 0.5) Object.assign(d, { goal: null, wait: d.kind === 'carp' ? between(f, 8, 22) : between(f, 2, 7) })
        } else swim(d, { x: d.x, z: d.z, y: bed(d.x, d.z) + k.lift }, k.cruise, dt)
        d.mood = d.goal ? (d.kind === 'carp' ? 'cruising' : 'prowling') : d.kind === 'carp' ? 'rooting' : 'prowling'
      }
    }
  }
}
// Bodies are { id, x, y, z, dog }, with y at the feet. Only those in the water
// are any business of a fish.
export function stepFish(f, bodies, dt, hour = f.hour) {
  f.hour = hour
  f.left = Math.min(10, f.left + Math.max(0, dt))
  while (f.left >= tickSeconds) {
    const others = [],
      present = new Set()
    for (const b of bodies) {
      if (height(b.x, b.z) > -0.3 || b.y > 0.3) continue
      present.add(b.id)
      const y = b.dog ? -0.1 : Math.min(-0.2, b.y + 1)
      let s = f.seen.get(b.id)
      if (!s) f.seen.set(b.id, (s = { x: b.x, y, z: b.z, pace: 0, rest: 0 }))
      const moved = Math.hypot(b.x - s.x, y - s.y, b.z - s.z)
      s.pace = moved > 40 ? 0 : s.pace + (moved / tickSeconds - s.pace) * (1 - Math.exp(-tickSeconds / 0.25))
      s.rest = s.pace < 0.35 ? s.rest + tickSeconds : 0
      Object.assign(s, { vx: (b.x - s.x) / tickSeconds, vz: (b.z - s.z) / tickSeconds, x: b.x, y, z: b.z })
      others.push({ id: b.id, dog: b.dog, ...s })
    }
    for (const id of f.seen.keys()) if (!present.has(id)) f.seen.delete(id)
    tick(f, others, tickSeconds, hour)
    f.left -= tickSeconds
  }
}
const cm = (v) => Math.round(v * 100) / 100
export const fishView = (f) => ({
  fish: f.fish.map(({ id, kind, x, y, z, yaw, pace, mood, burst }) => ({ id, kind, x: cm(x), y: cm(y), z: cm(z), yaw: cm(yaw), pace: cm(pace), mood, ...(burst > 0 && { burst: cm(burst) }) })),
  rises: f.rises.map(({ id, x, z }) => ({ id, x: cm(x), z: cm(z) })),
})

const names = { minnows: 'minnows', bluegill: 'bluegills', bass: 'largemouth bass', carp: 'carp', catfish: 'catfish' }
const doing = {
  minnows: { drifting: 'a glittering cloud of them, turning together', darting: 'bursting apart in every direction', hiding: 'pulling back together' },
  bluegill: { feeding: 'picking at the water, in no hurry', drifting: 'drifting along together', curious: 'come to have a look at someone', rising: 'going up to sip at the surface', darting: 'scattering', hiding: 'keeping their distance', resting: 'resting close to the bottom' },
  bass: { hanging: 'hanging still in the weeds as if it owns the place', cruising: 'cruising the edge of the weeds', stalking: 'creeping up on the minnows', lunging: 'charging the minnows', darting: 'gone with one kick of its tail', hiding: 'keeping its distance', drifting: 'hanging still' },
  carp: { rooting: 'nose down, rooting in the mud', cruising: 'cruising along the bottom', darting: 'leaving with one heavy sweep of its tail', hiding: 'keeping its distance', drifting: 'cruising along the bottom' },
  catfish: { resting: 'lying under a sunken log', prowling: 'prowling the bottom, feeling its way with its whiskers', 'going home': 'heading back to its log', darting: 'shoving off along the bottom', hiding: 'keeping its distance', drifting: 'lying on the bottom' },
}
export const sightUnder = 16
// In words, for a Home whose feet are at (x, y, z).
export function fishSeen(f, x, z, y) {
  const up = y + eye,
    way = (d) => {
      const far = Math.hypot(d.x - x, d.z - z)
      return far < 0.7 ? 'here' : direction(bearing(d.x - x, d.z - z))
    }
  if (up >= 0) {
    // From above there is only the ring one leaves.
    const near = f.rises.map((r) => ({ ...r, far: Math.hypot(r.x - x, r.z - z) })).filter((r) => r.far < 45).sort((a, b) => a.far - b.far)[0]
    return near ? [{ animal: 'fish', distance: Math.round(near.far), toward: way(near), doing: 'rising: a ring spreading on the water' }] : []
  }
  const out = []
  for (const kind of Object.keys(kinds)) {
    const seen = f.fish
      .filter((d) => d.kind === kind)
      .map((d) => ({ d, far: Math.hypot(d.x - x, d.y - up, d.z - z) }))
      .filter((s) => s.far < sightUnder)
      .sort((a, b) => a.far - b.far)
    if (!seen.length) continue
    const say = ({ d, far }) => ({ animal: names[kind], distance: Math.round(far), toward: way(d), below: Math.round(Math.max(0, up - d.y)), doing: doing[kind][d.mood] ?? 'swimming' })
    if (kind === 'bluegill') out.push({ ...say(seen[0]), count: seen.length })
    else out.push(...seen.map(say))
  }
  return out.sort((a, b) => a.distance - b.distance)
}
