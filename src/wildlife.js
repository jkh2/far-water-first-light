// A small herd of mule deer with a life of its own. It remembers how each
// visitor behaves around it. Shared by the Node host (one herd per room) and a
// browser exploring alone. Nothing here is scored or announced: a visitor
// learns it from the deer. People and visiting Homes follow identical rules.
import { height, clamp, mix } from './land.js'
import { forest } from './forest.js'
import { travel } from './contact.js'
import { bearing, direction } from './senses.js'

export const meadow = { x: -8, z: 100 }
// Temperament scales how much room a deer wants. Only the bold doe ever walks
// up to look at someone. The last doe stays cautious however well she knows you.
const roster = [
  { kind: 'doe', room: 0.85, bold: true, mark: true },
  { kind: 'doe', room: 1.1, mother: true },
  { kind: 'buck', room: 1.2 },
  { kind: 'doe', room: 1.4 },
  { kind: 'fawn', room: 1 },
]
const tickSeconds = 0.25,
  sight = 90
// Familiarity runs from -0.4 (you have frightened them) to 1 (they know you).
export const wary = -0.4

// How close a visitor may come before a deer leaves, in metres. Pace is recent
// speed in m/s: standing 0, crouching about 1.9, walking 4.2, running 9.
// Even a familiar visitor always leaves them some room.
export function flightDistance(familiarity, pace, room = 1) {
  const ease = familiarity < 0 ? mix(38, 60, familiarity / wary) : mix(38, 10, familiarity)
  return room * ease * clamp(0.55 + 0.107 * pace, 0.55, 1.8)
}

// Could two pairs of eyes meet? Ridges hide everything. Dense firs hide what
// is more than 45 m away. The same test serves deer and visitors.
export function inView(ax, az, bx, bz) {
  const d = Math.hypot(bx - ax, bz - az)
  if (d > sight) return false
  if (d > 45 && forest((ax + bx) / 2, (az + bz) / 2) > 0.54) return false
  const a = Math.max(0, height(ax, az)) + 1.4,
    b = Math.max(0, height(bx, bz)) + 1.4,
    n = Math.ceil(d / 4)
  for (let i = 1; i < n; i++) {
    const f = i / n
    if (height(mix(ax, bx, f), mix(az, bz, f)) > mix(a, b, f)) return false
  }
  return true
}
const heard = (d, pace) => d < 8 + 3 * Math.min(pace, 9)

// Walk east from the meadow to the edge of the creek.
function bank(home, z) {
  let x = home.x
  while (x < home.x + 160 && height(x + 0.5, z) > 0.75) x += 0.5
  return { x, z }
}

export function createHerd({ home = meadow, seed = 947, known = [] } = {}) {
  const herd = {
    home,
    seed: seed >>> 0,
    left: 0,
    alarm: 0,
    // Whatever people have built. Set by the caller when a room changes.
    walls: [],
    // What the herd remembers, by visitor. Only familiarity outlives a visit.
    known: new Map(known.map(([key, f]) => [key, clamp(Number(f) || 0, wary, 1)])),
    seen: new Map(),
  }
  herd.thirst = 150 + 200 * random(herd)
  herd.interest = 30 + 60 * random(herd)
  herd.deer = roster.map((nature, i) => {
    const x = home.x + Math.sin(i * 2.4) * (4 + 2 * i),
      z = home.z + Math.cos(i * 2.4) * (4 + 2 * i)
    return { ...nature, id: i, x, z, y: height(x, z), yaw: i * 1.7, pace: 0, mood: 'grazing', goal: null, wait: i * 2, heed: 10, errand: null }
  })
  return herd
}

function random(herd) {
  herd.seed = (Math.imul(herd.seed, 1664525) + 1013904223) >>> 0
  return herd.seed / 4294967296
}
const between = (herd, a, b) => a + (b - a) * random(herd)
const passable = (x, z) => {
  const h = height(x, z)
  return h > 0.7 && h < 82
}

// Walk toward a heading, swinging wider if water or high ground is in the way.
function step(d, dx, dz, speed, dt, walls) {
  const angle = Math.atan2(dx, dz),
    ahead = Math.min(4, speed)
  for (const turn of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.4, -2.4]) {
    const a = angle + turn,
      sx = Math.sin(a),
      sz = Math.cos(a)
    if (!passable(d.x + sx * ahead, d.z + sz * ahead) || !passable(d.x + sx * speed * dt, d.z + sz * speed * dt)) continue
    travel(d, sx * speed * dt, sz * speed * dt, walls)
    d.y = height(d.x, d.z)
    d.yaw = Math.atan2(-sx, -sz)
    d.pace = speed
    return
  }
}

// Notice who is around. Returns the visitor who sets the herd running, if any,
// the one worth a look, and one who is keeping still in familiar company.
function notice(herd, visitors, dt) {
  const present = new Set()
  let threat = null,
    watched = null,
    company = null
  for (const v of visitors) {
    // Two tabs may share a profile. Track each body's pace on its own.
    const body = v.id ?? v.key
    present.add(body)
    let s = herd.seen.get(body)
    if (!s) herd.seen.set(body, (s = { x: v.x, z: v.z, pace: 0 }))
    const moved = Math.hypot(v.x - s.x, v.z - s.z)
    // Fast travel to a lookout is not a charge across the meadow.
    s.pace = moved > 40 ? 0 : s.pace + (moved / dt - s.pace) * (1 - Math.exp(-dt / 2))
    s.x = v.x
    s.z = v.z
    if (v.under) continue
    const f = herd.known.get(v.key) || 0
    let d = Infinity,
      margin = Infinity
    for (const deer of herd.deer) {
      const far = Math.hypot(v.x - deer.x, v.z - deer.z)
      if (far > sight || far > Math.max(d, margin + 95)) continue
      // They act only on what one of them could have seen or heard.
      if (!heard(far, s.pace) && !inView(deer.x, deer.z, v.x, v.z)) continue
      d = Math.min(d, far)
      margin = Math.min(margin, far - flightDistance(f, s.pace, deer.room))
    }
    if (d === Infinity) continue
    if (margin < 0) {
      if (!threat || margin < threat.margin) threat = { ...v, margin }
      // One fright is one memory, however long the chase that follows it.
      if (herd.alarm <= 0) herd.known.set(v.key, Math.max(wary, f - (s.pace > 5 ? 0.15 : 0.08)))
    } else if (herd.alarm <= 0) {
      if (d < 60 && (!watched || d < watched.d)) watched = { ...v, d, pace: s.pace }
      // Stillness is the whole skill. About eight quiet minutes in their sight.
      // Hanging back earns exactly as much as coming close.
      if (s.pace < 0.6 && d < 75) {
        herd.known.set(v.key, Math.min(1, f + dt / 480))
        if (f > 0.7 && s.pace < 0.2 && d < 40 && (!company || d < company.d))
          company = { ...v, d, near: flightDistance(f, 0, 1.4) + 2 }
      }
    }
  }
  for (const body of herd.seen.keys()) if (!present.has(body)) herd.seen.delete(body)
  return { threat, watched, company }
}

function wander(herd, d) {
  const a = random(herd) * Math.PI * 2,
    mother = d.kind === 'fawn' && herd.deer.find((o) => o.mother),
    dx = herd.home.x - d.x,
    dz = herd.home.z - d.z,
    back = Math.hypot(dx, dz)
  d.wait = between(herd, 6, 18)
  let x, z
  if (mother) {
    x = mother.x + Math.sin(a) * 2.5
    z = mother.z + Math.cos(a) * 2.5
    d.wait *= 0.4
  } else if (back > 18) {
    // Drift home a little at a time after being driven off or going to drink.
    const pull = Math.min(14, back) / back
    x = d.x + dx * pull + Math.sin(a) * 3
    z = d.z + dz * pull + Math.cos(a) * 3
    d.wait *= 0.3
  } else {
    const r = between(herd, 3, 14)
    x = herd.home.x + Math.sin(a) * r
    z = herd.home.z + Math.cos(a) * r
  }
  if (passable(x, z)) d.goal = { x, z, time: 30 }
}

function tick(herd, visitors, dt) {
  const { threat, watched, company } = notice(herd, visitors, dt)
  if (threat) {
    herd.alarm = between(herd, 3.5, 5)
    herd.from = { x: threat.x, z: threat.z }
    herd.thirst = Math.max(herd.thirst, 90)
  } else herd.alarm = Math.max(0, herd.alarm - dt)

  // Thirst comes round whether or not anybody is there to see it.
  if (herd.alarm <= 0 && (herd.thirst -= dt) < 0) {
    herd.thirst = between(herd, 420, 780)
    for (const d of herd.deer) {
      const spot = bank(herd.home, herd.home.z + (d.id - 2) * 3.2)
      d.errand = { ...spot, delay: between(herd, 0, 9), drink: between(herd, 20, 45), time: 240 }
      d.goal = null
    }
  }
  // Curiosity comes and goes by itself. Good behaviour only makes it possible.
  herd.interest -= dt
  if (herd.interest < -45) herd.interest = between(herd, 120, 360)
  const curious = company && herd.interest < 0

  for (const d of herd.deer) {
    d.pace = 0
    d.facing = null
    if (herd.alarm > 0) {
      d.mood = 'leaving'
      d.goal = d.errand = null
      d.wait = between(herd, 2, 6)
      step(d, d.x - herd.from.x, d.z - herd.from.z, d.kind === 'fawn' ? 9.8 : 10.4, dt, herd.walls)
      continue
    }
    // Look up at a newcomer for a while, then get on with the day.
    // Hurrying makes them look again.
    d.heed = watched ? d.heed - dt * (watched.pace > 2 && d.heed > 0 ? 0.3 : 1) : Math.min(d.heed + dt, 8 + d.id)
    if (watched && watched.pace > 2 && d.heed < -6) d.heed = between(herd, 4, 9)
    if (watched && d.heed > 0) {
      d.mood = 'watching'
      d.facing = watched.key
      d.yaw = Math.atan2(d.x - watched.x, d.z - watched.z)
      continue
    }
    if (d.errand) {
      const e = d.errand,
        dx = e.x - d.x,
        dz = e.z - d.z
      d.mood = 'grazing'
      if ((e.delay -= dt) > 0) continue
      if ((e.time -= dt) < 0) d.errand = null
      else if (Math.hypot(dx, dz) > 1) step(d, dx, dz, 1.2, dt, herd.walls)
      else {
        d.mood = 'drinking'
        d.yaw = -Math.PI / 2
        if ((e.drink -= dt) < 0) d.errand = null
      }
      continue
    }
    if (d.bold && curious) {
      const dx = company.x - d.x,
        dz = company.z - d.z
      d.facing = company.key
      if (Math.hypot(dx, dz) > company.near) {
        d.mood = 'approaching'
        step(d, dx, dz, 0.7, dt, herd.walls)
      } else {
        d.mood = 'watching'
        d.yaw = Math.atan2(-dx, -dz)
      }
      continue
    }
    d.mood = 'grazing'
    if (d.goal) {
      const dx = d.goal.x - d.x,
        dz = d.goal.z - d.z
      if (Math.hypot(dx, dz) < 0.8 || (d.goal.time -= dt) < 0) d.goal = null
      else step(d, dx, dz, 0.8, dt, herd.walls)
    } else if ((d.wait -= dt) < 0) wander(herd, d)
  }
}

// Advance by elapsed seconds in fixed ticks. Visitors are { id, key, x, z,
// under }: one key per person or Home, one id per body. A long absence is
// capped, not replayed.
export function stepHerd(herd, visitors, dt) {
  herd.left = Math.min(10, herd.left + Math.max(0, dt))
  while (herd.left >= tickSeconds) {
    tick(herd, visitors, tickSeconds)
    herd.left -= tickSeconds
  }
}

// A visitor may ask to be a stranger again.
export const forget = (herd, key) => herd.known.delete(key)

const doing = {
  grazing: 'grazing',
  drinking: 'drinking',
  leaving: 'bounding away',
}
// What someone at (x, z) can see: behaviour, never the number behind it.
export function sightings(herd, key, x, z) {
  return herd.deer
    .filter((d) => inView(x, z, d.x, d.z))
    .map((d) => ({
      animal: d.kind,
      ...(d.mark && Math.hypot(d.x - x, d.z - z) < 25 && { marking: 'small white patch on one shoulder' }),
      distance: Math.round(Math.hypot(d.x - x, d.z - z)),
      toward: direction(bearing(d.x - x, d.z - z)),
      doing:
        d.mood === 'watching'
          ? d.facing === key ? 'watching you' : 'watching someone else'
          : d.mood === 'approaching'
            ? d.facing === key ? 'coming closer to you' : 'walking toward someone else'
            : d.mood === 'grazing' && d.pace > 0 ? 'walking' : doing[d.mood],
    }))
    .sort((a, b) => a.distance - b.distance)
}

export const remembered = (herd) => [...herd.known].map(([key, f]) => [key, Math.round(f * 1000) / 1000])
export const herdView = (herd) =>
  herd.deer.map(({ id, kind, mark, x, z, y, yaw, pace, mood }) => ({ id, kind, mark, x, z, y, yaw, pace, mood }))
