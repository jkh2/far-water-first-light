// A small herd of mule deer with a life of its own. It remembers how each
// visitor behaves around it. Shared by the Node host (one herd per room) and a
// browser exploring alone. Nothing here is scored or announced: a visitor
// learns it from the deer. People and visiting Homes follow identical rules.
import { height, clamp, mix } from './land.js'
import { forest } from './forest.js'
import { travel, trunkBeside } from './contact.js'
import { route, besidePath, dry as passable } from './trail.js'
import { bearing, direction } from './senses.js'

export const meadow = { x: -8, z: 100 }
// Two places under the firs of South Wood to lie up through the bright hours.
// Drive them out of one and they will use the other.
export const beds = [
  { x: -8, z: 206 },
  { x: -38, z: 238 },
]
// Out to feed at first light and again toward evening, in the shade between, and
// lying in the open meadow for the deep of the night. James's favourite part of
// theHunter: Call of the Wild. No hour given means a herd that only feeds.
export const partOfDay = (hour) =>
  hour === undefined ? 'feed' : hour < 4.5 || hour >= 22 ? 'night' : hour < 10 || hour >= 16 ? 'feed' : 'bed'
let worn
// The ways between, always the same, so they wear into the grass.
export const trails = () => (worn ||= beds.map((b) => route(meadow, b)))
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

// Walk east from the meadow to where the ground meets the water at y = 0.
function shoreline(home, z) {
  let x = home.x
  while (x < home.x + 160 && height(x + 0.5, z) > 0) x += 0.5
  while (height(x + 0.02, z) > 0) x += 0.02
  return { x, z }
}

export function createHerd({ home = meadow, seed = 947, known = [], hour } = {}) {
  const herd = {
    home,
    // Where they mean to be at this time of day, and which bed is theirs today.
    at: home,
    part: 'feed',
    bed: 0,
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
    return { ...nature, id: i, x, z, y: height(x, z), yaw: i * 1.7, pace: 0, mood: 'grazing', goal: null, wait: i * 2, heed: 10, errand: null, file: null, lying: false, up: 0, rest: 0 }
  })
  return placeHerd(herd, hour)
}
// Where they would be by now. For a world nobody has been watching.
export function placeHerd(herd, hour) {
  const part = partOfDay(hour)
  herd.alarm = 0
  herd.startled = false
  if (part === herd.part && part === 'feed') return herd
  herd.part = part
  herd.at = part === 'bed' ? beds[herd.bed] : herd.home
  for (const d of herd.deer) {
    const spot = part === 'feed' ? { x: herd.at.x + Math.sin(d.id * 2.4) * (4 + 2 * d.id), z: herd.at.z + Math.cos(d.id * 2.4) * (4 + 2 * d.id) } : nook(herd.at, d)
    Object.assign(d, spot, { y: height(spot.x, spot.z), goal: null, errand: null, file: null, lying: part !== 'feed', mood: 'grazing', rest: between(herd, 120, 900), up: 0 })
  }
  return herd
}
// Each lies in the same spot, clear of the trunks, the fawn beside its mother.
export function nook(at, d) {
  const mother = roster.findIndex((o) => o.mother)
  if (d.kind === 'fawn') {
    const m = nook(at, { id: mother, kind: 'doe' })
    return clearOf(m.x, m.z, 1.7)
  }
  return clearOf(at.x, at.z, 3.5 + 1.6 * d.id, d.id * 1.9)
}
function clearOf(x, z, r, lean = 0) {
  for (let k = 0; k < 16; k++) {
    const a = lean + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * 0.4,
      p = { x: x + Math.sin(a) * r, z: z + Math.cos(a) * r }
    if (passable(p.x, p.z) && !trunkBeside(p.x, p.z, 1)) return p
  }
  return { x, z }
}
// Off they go in single file, the mother leading and the buck last.
const order = [1, 4, 0, 3, 2]
function moveTo(herd, at, way) {
  herd.at = at
  way ||= route(herd.deer[1], at)
  for (const d of herd.deer) {
    // Join the path wherever it passes nearest.
    let n = 0
    way.forEach((p, i) => {
      if (Math.hypot(p.x - d.x, p.z - d.z) < Math.hypot(way[n].x - d.x, way[n].z - d.z) - 0.01) n = i
    })
    Object.assign(d, { file: { way, n, delay: order.indexOf(d.id) * 5 + between(herd, 0, 2), time: 60 }, goal: null, errand: null, lying: false, up: 0 })
  }
}
function turnOfDay(herd, part) {
  if (part === herd.part) return
  const was = herd.part
  herd.part = part
  if (part === 'bed') moveTo(herd, beds[herd.bed], trails()[herd.bed])
  else if (was === 'bed') {
    moveTo(herd, herd.home, trails()[herd.bed].toReversed())
    // Water first, after a warm day lying up.
    herd.thirst = 20
  }
}

function random(herd) {
  herd.seed = (Math.imul(herd.seed, 1664525) + 1013904223) >>> 0
  return herd.seed / 4294967296
}
const between = (herd, a, b) => a + (b - a) * random(herd)
export const arrival = 0.1

// Walk toward a heading, swinging wider if water or high ground is in the way.
// Climbing out of the shallows is always allowed. Only a drinker walks in.
function step(d, dx, dz, speed, dt, walls, drinking = false) {
  const angle = Math.atan2(dx, dz),
    here = height(d.x, d.z),
    ahead = drinking ? 0 : Math.min(4, speed),
    clear = (x, z) => passable(x, z) || (drinking && height(x, z) > -0.05) || (height(x, z) > here && here < 0.8)
  for (const turn of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.4, -2.4]) {
    const a = angle + turn,
      sx = Math.sin(a),
      sz = Math.cos(a)
    if (!clear(d.x + sx * ahead, d.z + sz * ahead) && ahead) continue
    if (!clear(d.x + sx * speed * dt, d.z + sz * speed * dt)) continue
    travel(d, sx * speed * dt, sz * speed * dt, walls)
    d.y = height(d.x, d.z)
    d.yaw = Math.atan2(-sx, -sz)
    d.pace = speed
    return
  }
}

// Notice who is around. A fright passes through the whole herd at once, but each
// deer keeps its own account of whom it has personally seen or heard.
// Returns the visitor who sets them running, if any.
function notice(herd, visitors, dt) {
  const present = new Set()
  // One person is one memory, however many bodies or tabs they bring.
  const lessons = new Map()
  let threat = null
  for (const deer of herd.deer) deer.sensed = null
  for (const v of visitors) {
    // Two tabs may share a profile. Track each body's pace on its own.
    const body = v.id ?? v.key
    present.add(body)
    let s = herd.seen.get(body)
    if (!s) herd.seen.set(body, (s = { x: v.x, z: v.z, pace: 0, rest: 0 }))
    const moved = Math.hypot(v.x - s.x, v.z - s.z)
    // Fast travel to a lookout is not a charge across the meadow.
    s.pace = moved > 40 ? 0 : s.pace + (moved / dt - s.pace) * (1 - Math.exp(-dt / 2))
    s.x = v.x
    s.z = v.z
    // Someone seated and still slowly becomes part of the place.
    s.rest = v.seated && s.pace < 0.6 ? s.rest + dt : 0
    const ease = mix(1, 0.65, clamp(s.rest / 600))
    if (v.under) continue
    const f = herd.known.get(v.key) || 0
    let d = Infinity,
      margin = Infinity
    for (const deer of herd.deer) {
      const far = Math.hypot(v.x - deer.x, v.z - deer.z)
      if (far > sight) continue
      // They act only on what one of them could have seen or heard.
      if (!heard(far, s.pace) && !inView(deer.x, deer.z, v.x, v.z)) continue
      if (far < 60 && (!deer.sensed || far < deer.sensed.d))
        deer.sensed = { key: v.key, x: v.x, z: v.z, d: far, pace: s.pace, familiar: f }
      d = Math.min(d, far)
      margin = Math.min(margin, far - flightDistance(f, s.pace, deer.room) * ease * (deer.lying ? 0.8 : 1))
    }
    if (d === Infinity) continue
    if (margin < 0) {
      if (!threat || margin < threat.margin) threat = { ...v, margin }
      // One fright is one memory, however long the chase that follows it.
      lessons.set(v.key, Math.min(lessons.get(v.key) ?? 0, s.pace > 5 ? -0.15 : -0.08))
    } else if (s.pace < 0.6 && d < 75 && !lessons.has(v.key)) {
      // Stillness is the whole skill. About eight quiet minutes in their sight.
      // Hanging back earns exactly as much as coming close.
      lessons.set(v.key, dt / 480)
    }
  }
  if (herd.alarm <= 0)
    for (const [key, change] of lessons)
      herd.known.set(key, clamp((herd.known.get(key) || 0) + change, wary, 1))
  for (const body of herd.seen.keys()) if (!present.has(body)) herd.seen.delete(body)
  return threat
}

// Lie up, and now and then get to your feet, stretch, nibble something close by
// and lie down again.
function settleDown(herd, d, dt) {
  d.mood = 'grazing'
  if (d.lying) {
    if ((d.rest -= dt) > 0) return
    d.lying = false
    d.up = between(herd, 50, 110)
    d.wait = between(herd, 8, 20)
  }
  const spot = nook(herd.at, d)
  if ((d.up -= dt) > 0 && Math.hypot(spot.x - d.x, spot.z - d.z) < 9) {
    if (d.goal) {
      const dx = d.goal.x - d.x,
        dz = d.goal.z - d.z
      if (Math.hypot(dx, dz) < 0.5 || (d.goal.time -= dt) < 0) d.goal = null
      else step(d, dx, dz, 0.6, dt, herd.walls)
    } else if ((d.wait -= dt) < 0) {
      const a = random(herd) * Math.PI * 2
      d.goal = { x: spot.x + Math.sin(a) * 3, z: spot.z + Math.cos(a) * 3, time: 12 }
      d.wait = between(herd, 10, 25)
    }
    return
  }
  const dx = spot.x - d.x,
    dz = spot.z - d.z,
    far = Math.hypot(dx, dz)
  if (far > 0.4 && d.up > -45) return step(d, dx, dz, Math.min(0.9, far / dt), dt, herd.walls)
  d.goal = null
  d.lying = true
  // They sleep in short stretches, and shorter ones out in the open at night.
  d.rest = herd.part === 'night' ? between(herd, 240, 600) : between(herd, 480, 1000)
}

function wander(herd, d) {
  const a = random(herd) * Math.PI * 2,
    mother = d.kind === 'fawn' && herd.deer.find((o) => o.mother),
    dx = herd.at.x - d.x,
    dz = herd.at.z - d.z,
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
    x = herd.at.x + Math.sin(a) * r
    z = herd.at.z + Math.cos(a) * r
  }
  if (passable(x, z)) d.goal = { x, z, time: 30 }
}

function tick(herd, visitors, dt, hour) {
  if (herd.alarm <= 0) turnOfDay(herd, partOfDay(hour))
  const threat = notice(herd, visitors, dt)
  if (threat) {
    herd.alarm = between(herd, 3.5, 5)
    herd.from = { x: threat.x, z: threat.z }
    herd.thirst = Math.max(herd.thirst, 90)
    herd.startled = true
  } else herd.alarm = Math.max(0, herd.alarm - dt)
  if (herd.startled && herd.alarm <= 0) {
    herd.startled = false
    // Nobody goes back to sleep where they were just frightened.
    if (herd.part === 'bed') moveTo(herd, beds[(herd.bed = 1 - herd.bed)])
  }
  const travelling = herd.deer.some((d) => d.file)

  // Thirst comes round whether or not anybody is there to see it.
  if (herd.alarm <= 0 && herd.part === 'feed' && !travelling && (herd.thirst -= dt) < 0) {
    herd.thirst = between(herd, 420, 780)
    for (const d of herd.deer) {
      const spot = shoreline(herd.home, herd.home.z + (d.id - 2) * 3.2)
      d.errand = { ...spot, delay: between(herd, 0, 9), drink: between(herd, 20, 45), time: 240 }
      d.goal = null
    }
  }
  // Curiosity comes and goes by itself. Good behaviour only makes it possible.
  herd.interest -= dt
  if (herd.interest < -45) herd.interest = between(herd, 120, 360)
  // Someone who has looked up at a visitor. The others notice her, not the visitor.
  const lookout = herd.deer.find((d) => d.sensed && d.heed > 0)

  for (const d of herd.deer) {
    d.pace = 0
    d.facing = null
    if (herd.alarm > 0) {
      d.mood = 'leaving'
      d.goal = d.errand = d.file = null
      d.lying = false
      d.up = between(herd, 40, 120)
      d.wait = between(herd, 2, 6)
      step(d, d.x - herd.from.x, d.z - herd.from.z, d.kind === 'fawn' ? 9.8 : 10.4, dt, herd.walls)
      continue
    }
    // Look up at a newcomer for a while, then get on with the day. Hurrying makes
    // them look again. A deer who has sensed nothing herself looks to the one who has.
    const seen = d.sensed,
      cue = seen || (lookout !== d && lookout)
    d.heed = cue ? d.heed - dt * (seen?.pace > 2 && d.heed > 0 ? 0.3 : 1) : Math.min(d.heed + dt, 8 + d.id)
    if (seen?.pace > 2 && d.heed < -6) d.heed = between(herd, 4, 9)
    if (cue && d.heed > 0) {
      d.mood = seen ? 'watching' : 'alert'
      d.facing = seen ? seen.key : null
      if (!d.lying) d.yaw = Math.atan2(d.x - cue.x, d.z - cue.z)
      continue
    }
    if (d.file) {
      const f = d.file,
        p = f.way[f.n]
      d.mood = 'grazing'
      if ((f.delay -= dt) > 0) continue
      const dx = p.x - d.x,
        dz = p.z - d.z
      // A tangle of branches is something to go round, not to stand in front of.
      if (Math.hypot(dx, dz) < 1.6 || (f.time -= dt) < 0) {
        f.time = 30
        if (++f.n >= f.way.length) d.file = null
      } else step(d, dx, dz, d.kind === 'fawn' ? 1.25 : 1.15, dt, herd.walls)
      continue
    }
    if (herd.part !== 'feed') {
      settleDown(herd, d, dt)
      continue
    }
    d.lying = false
    if (d.errand) {
      const e = d.errand,
        dx = e.x - d.x,
        dz = e.z - d.z
      d.mood = 'grazing'
      if ((e.delay -= dt) > 0) continue
      if ((e.time -= dt) < 0) d.errand = null
      else if (Math.hypot(dx, dz) > arrival)
        step(d, dx, dz, Math.min(1.2, Math.hypot(dx, dz) / dt), dt, herd.walls, Math.hypot(dx, dz) < 6)
      else {
        d.mood = 'drinking'
        d.yaw = -Math.PI / 2
        if ((e.drink -= dt) < 0) d.errand = null
      }
      continue
    }
    if (d.bold && herd.interest < 0 && seen && seen.familiar > 0.7 && seen.pace < 0.2 && seen.d < 40) {
      const dx = seen.x - d.x,
        dz = seen.z - d.z
      d.facing = seen.key
      if (seen.d > flightDistance(seen.familiar, 0, 1.4) + 2) {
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
// under, seated }: one key per person or Home, one id per body. A long absence is
// capped, not replayed: see placeHerd. The hour is the room's own.
export function stepHerd(herd, visitors, dt, hour) {
  herd.left = Math.min(10, herd.left + Math.max(0, dt))
  while (herd.left >= tickSeconds) {
    tick(herd, visitors, tickSeconds, hour)
    herd.left -= tickSeconds
  }
}

// What anyone could read in the grass here: a worn way, or a place one of them
// sleeps, when it is not lying there now.
export function tracksAt(herd, x, z) {
  const found = []
  for (const way of trails()) {
    const { d, dx, dz } = besidePath(way, x, z)
    if (d > 2.5 || found.length) continue
    const one = direction(bearing(dx, dz)),
      other = direction(bearing(-dx, -dz))
    found.push(`a deer trail worn into the grass, running ${one} and ${other}`)
  }
  const empty = beds.some((b) => roster.some((o, id) => {
    const spot = nook(b, { ...o, id })
    return Math.hypot(spot.x - x, spot.z - z) < 4 && !herd.deer.some((d) => d.lying && Math.hypot(d.x - spot.x, d.z - spot.z) < 1.5)
  }))
  if (empty) found.push('grass pressed flat where a deer has slept')
  return found
}

// A visitor may ask to be a stranger again.
export const forget = (herd, key) => herd.known.delete(key)

const doing = {
  grazing: 'grazing',
  drinking: 'drinking',
  leaving: 'bounding away',
  alert: 'looking where another deer is looking',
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
        d.lying
          ? d.mood === 'watching' ? (d.facing === key ? 'lying down, watching you' : 'lying down, watching someone else') : d.mood === 'alert' ? 'lying down, ears up' : 'lying down, chewing slowly'
        : d.mood === 'watching'
          ? d.facing === key ? 'watching you' : 'watching someone else'
          : d.mood === 'approaching'
            ? d.facing === key ? 'coming closer to you' : 'walking toward someone else'
            : d.mood === 'grazing' && d.pace > 0 ? 'walking' : doing[d.mood],
    }))
    .sort((a, b) => a.distance - b.distance)
}

export const remembered = (herd) => [...herd.known].map(([key, f]) => [key, Math.round(f * 1000) / 1000])
export const herdView = (herd) =>
  herd.deer.map(({ id, kind, mark, x, z, y, yaw, pace, mood, lying }) => ({ id, kind, mark, x, z, y, yaw, pace, mood, ...(lying && { lying }) }))
