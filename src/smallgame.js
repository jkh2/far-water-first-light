// Rabbits and squirrels: the small lives going on underfoot. James asked for
// them for Biscuit's sake, and so the deer aren't the only ones out there.
// Shared by the host and a browser exploring alone, like the herd. They
// remember nobody. How near they let you come is all in how you move.
import { height, clamp, mix } from './land.js'
import { travel, trunkBeside, trunksNear } from './contact.js'
import { bearing, direction } from './senses.js'
import { inView } from './wildlife.js'
import { dry } from './trail.js'

const tickSeconds = 0.25
export const burrows = [
  { x: 13, z: 15 },
  { x: -9, z: 78 },
  { x: 16, z: 110 },
]
// Each squirrel keeps one particular fir. The first is right by the fire.
const firs = [
  [-6.5, -3.7],
  [8.6, -3.7],
  [1.9, 12.6],
  [-13.5, 129],
  [-9.9, 143.5],
]
let grown
export const nests = () => (grown ||= firs.map(([x, z]) => trunkBeside(x, z, 1.5)).filter(Boolean))

// Rabbits feed in the half light and lie low at noon. Squirrels keep our hours.
export function abroad(kind, hour, n) {
  if (kind === 'squirrel') return hour >= 6 && hour < 18.5
  if ((hour >= 5 && hour < 9.5) || (hour >= 16 && hour < 21.5)) return true
  return n % 2 === 0
}
const random = (w) => (w.seed = (Math.imul(w.seed, 1664525) + 1013904223) >>> 0) / 4294967296
const between = (w, a, b) => a + (b - a) * random(w)

export function createSmall({ hour = 12, seed = 412 } = {}) {
  const w = { seed, left: 0, walls: [], seen: new Map(), hour, snacks: [], tossed: 0, fires: [], others: [] }
  w.animals = [
    ...burrows.flatMap((home, b) => [0, 1].map((n) => ({ kind: 'rabbit', home, n, id: `rabbit-${b}-${n}` }))),
    ...nests().map((home, n) => ({ kind: 'squirrel', home, n, id: 'squirrel-' + n })),
  ]
  return placeSmall(w, hour)
}
export function placeSmall(w, hour) {
  w.hour = hour
  for (const a of w.animals) {
    Object.assign(a, { ...(clearSpot(w, a) || a.home), yaw: between(w, 0, 6), pace: 0, up: 0, mood: 'feeding', goal: null, wait: between(w, 0, 8), heed: 0, fear: null, after: null, treat: 0 })
    a.hidden = !abroad(a.kind, hour, a.n)
    if (a.hidden) goHome(a)
    a.y = height(a.x, a.z)
  }
  return w
}
const goHome = (a) => Object.assign(a, { x: a.home.x, z: a.home.z, pace: 0, up: 0, goal: null })
// Somewhere to feed: grass near the burrow, or the ground under the tree.
function clearSpot(w, a) {
  const [low, high] = a.kind === 'rabbit' ? [1.5, 8] : [1.4, 6]
  for (let i = 0; i < 8; i++) {
    const t = between(w, 0, Math.PI * 2),
      r = between(w, low, high),
      x = a.home.x + Math.sin(t) * r,
      z = a.home.z + Math.cos(t) * r
    if (dry(x, z) && !trunkBeside(x, z, 0.5)) return { x, z }
  }
  return null
}

// A marshmallow, tossed a little way ahead of you. James's idea. Anyone who
// keeps still may see who comes for it.
const keeps = 300,
  mostSnacks = 12
export function toss(w, from) {
  if (from.under || from.swimming || from.airborne) return 'Find your feet first'
  if (w.snacks.length >= mostSnacks) return 'There are plenty on the ground already'
  const r = between(w, 2.2, 3),
    lean = between(w, -0.2, 0.2)
  // Ahead if you can. Facing the fire or the lake, it goes off to one side.
  for (const turn of [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6, Math.PI]) {
    const a = from.yaw + lean + turn,
      x = from.x - Math.sin(a) * r,
      z = from.z - Math.cos(a) * r
    if (height(x, z) < 0.3 || trunkBeside(x, z, 0.35) || w.fires.some((f) => Math.hypot(f.x - x, f.z - z) < 1.5)) continue
    w.snacks.push({ id: 'snack-' + ++w.tossed, x, z, left: keeps })
    return 'You toss a marshmallow. Now keep still'
  }
  return 'It would only float away. Find some dry ground'
}
// Worth the risk? Only while everybody near it is quiet.
function tempted(w, a, others) {
  let best = null
  for (const s of w.snacks) {
    const d = Math.hypot(s.x - a.x, s.z - a.z)
    if (d > 13 || (best && d >= best.d)) continue
    if (others.some((o) => o.pace > 0.5 && Math.hypot(o.x - s.x, o.z - s.z) < 9)) continue
    if (w.animals.some((o) => o !== a && o.after === s.id)) continue
    best = { s, d }
  }
  return best?.s ?? null
}

// Who is near enough to matter, and by how much: below zero, it is time to go.
function nerves(a, others) {
  let worst = null
  for (const o of others) {
    const d = Math.hypot(o.x - a.x, o.z - a.z)
    if (d > 26) continue
    const rabbit = a.kind === 'rabbit',
      // With its mind on a marshmallow, it will pass quite close to anyone still.
      room = a.after && o.pace < 0.5 ? 0.9 : o.dog ? (o.pace > 0.4 ? 7.5 : 3) : ((rabbit ? 4.4 : 3.2) + 1.05 * Math.min(9, o.pace)) * o.ease,
      margin = d - room
    if (!worst || margin < worst.margin) worst = { ...o, d, margin }
  }
  return worst
}
function hop(w, a, to, speed, dt) {
  const dx = to.x - a.x,
    dz = to.z - a.z,
    far = Math.hypot(dx, dz)
  if (far < 0.05) return far
  const s = Math.min(far, speed * dt),
    x = a.x,
    z = a.z
  travel(a, (dx / far) * s, (dz / far) * s, w.walls)
  a.yaw = Math.atan2(-dx, -dz)
  a.pace = Math.hypot(a.x - x, a.z - z) / dt
  return Math.hypot(to.x - a.x, to.z - a.z)
}
function tick(w, others, dt) {
  for (const a of w.animals) {
    a.pace = 0
    const out = abroad(a.kind, w.hour, a.n),
      near = nerves(a, others)
    if (a.hidden) {
      // Nobody comes up while someone is standing over the hole.
      if ((a.wait -= dt) < 0 && out && !(near && near.margin < 3)) {
        Object.assign(a, { hidden: false, mood: 'watchful', heed: 4, wait: 0 })
        // A squirrel's front door is high up.
        if (a.kind === 'squirrel') {
          const t = between(w, 0, Math.PI * 2)
          Object.assign(a, { x: a.home.x + Math.sin(t) * (a.home.radius + 0.05), z: a.home.z + Math.cos(t) * (a.home.radius + 0.05), yaw: t, up: 5, mood: 'coming down', den: a.home })
          a.y = height(a.home.x, a.home.z) + a.up
        }
      }
      continue
    }
    if (a.kind === 'squirrel' && a.up > 0) {
      up(w, a, near, dt)
      continue
    }
    if (a.mood !== 'bolting' && ((near && near.margin < 0) || !out)) {
      a.fear = near && near.margin < 0 ? near.id : null
      a.mood = a.fear ? 'bolting' : 'going home'
      a.goal = a.after = null
      a.den = a.fear && a.kind === 'squirrel' ? refuge(a, near) : a.home
    }
    if (a.mood === 'bolting' || a.mood === 'going home') {
      const fast = a.mood === 'bolting' ? (a.kind === 'rabbit' ? 8.5 : 7) : 1.4,
        base = a.den.radius ?? 0
      // A rabbit never runs straight.
      a.zig = ((a.zig || 0) + dt * 7) % (Math.PI * 2)
      const far = Math.hypot(a.den.x - a.x, a.den.z - a.z),
        sway = a.kind === 'rabbit' && a.fear && far > 2.5 ? Math.sin(a.zig) * 1.1 : 0,
        ux = (a.den.x - a.x) / (far || 1),
        uz = (a.den.z - a.z) / (far || 1),
        // Whoever frightened it may be standing in the way. Swing wide of them.
        shy = a.fear && near && near.d < 4.5 && far > 1 ? (4.5 - near.d) * 1.6 : 0,
        side = Math.sign((near?.x - a.x) * uz - (near?.z - a.z) * ux) || 1,
        ahead = shy && (near.x - a.x) * ux + (near.z - a.z) * uz > 0 ? shy : 0,
        to = { x: a.den.x + uz * sway, z: a.den.z - ux * sway }
      if (ahead) Object.assign(to, { x: a.x + ux * 1.5 - uz * side * ahead, z: a.z + uz * 1.5 + ux * side * ahead })
      hop(w, a, to, fast, dt)
      const left = Math.hypot(a.den.x - a.x, a.den.z - a.z)
      a.y = height(a.x, a.z)
      a.long = (a.long || 0) + dt
      if (left - base < 0.55 || a.long > 15) {
        a.long = 0
        if (a.kind === 'squirrel') {
          // Onto the bark, on the side they came from.
          const t = Math.atan2(a.x - a.den.x, a.z - a.den.z)
          a.x = a.den.x + Math.sin(t) * (base + 0.05)
          a.z = a.den.z + Math.cos(t) * (base + 0.05)
          a.yaw = t
          a.up = 0.1
          a.top = a.fear || a.treat > 0 ? between(w, 1.9, 2.8) : 6
          a.wait = between(w, 12, 26)
          a.mood = 'climbing'
        } else {
          goHome(a)
          a.hidden = true
          a.wait = a.fear ? between(w, 45, 110) : between(w, 20, 60)
        }
        if (a.kind === 'rabbit') a.fear = null
      }
      continue
    }
    const snack = tempted(w, a, others)
    a.after = snack?.id ?? null
    if (snack) {
      // A few hops, then stop and look at everyone. A few more.
      const far = Math.hypot(snack.x - a.x, snack.z - a.z)
      a.nerve = (a.nerve ?? 0) - dt
      if (far < 0.3) {
        w.snacks = w.snacks.filter((s) => s !== snack)
        a.after = a.goal = null
        a.treat = between(w, 9, 16)
        if (a.kind === 'squirrel') {
          a.mood = 'going home'
          a.den = a.home
          continue
        }
      } else if (a.nerve > 0) {
        a.mood = 'creeping'
        hop(w, a, snack, 1.7, dt)
        a.y = height(a.x, a.z)
        continue
      } else {
        a.mood = 'wondering'
        if (near) a.yaw = Math.atan2(a.x - near.x, a.z - near.z)
        // The closer it gets to you, the longer it thinks about it.
        if (a.nerve < -between(w, 0.5, near && near.d < 4 ? 3 : 1.6)) a.nerve = between(w, 0.4, 0.9)
        continue
      }
    }
    if (a.treat > 0) {
      a.treat -= dt
      a.mood = 'eating'
      continue
    }
    // Something is there, but not too near. Sit up, stop chewing, wait and see.
    if (near && near.margin < 6 && a.heed > -5) {
      a.heed -= dt
      if (a.heed > 0) {
        a.mood = 'watchful'
        a.yaw = Math.atan2(a.x - near.x, a.z - near.z)
        continue
      }
    } else if (!near || near.margin >= 6) a.heed = Math.min(6, a.heed + dt)
    if (a.goal) {
      a.mood = 'feeding'
      const left = hop(w, a, a.goal, a.kind === 'rabbit' ? 1.5 : 2.2, dt)
      a.y = height(a.x, a.z)
      if (left < 0.2 || (a.goal.time -= dt) < 0) a.goal = null
      continue
    }
    if ((a.wait -= dt) > 0) continue
    a.wait = between(w, 2.5, 9)
    // Now and then a wash, for no reason but that it feels good.
    a.mood = random(w) < 0.18 ? 'washing' : 'feeding'
    if (a.mood === 'washing') continue
    const spot = clearSpot(w, a)
    if (!spot) continue
    const dx = spot.x - a.x,
      dz = spot.z - a.z,
      k = Math.min(1, between(w, 0.8, 2.4) / (Math.hypot(dx, dz) || 1))
    a.goal = { x: a.x + dx * k, z: a.z + dz * k, time: 4 }
  }
}
// Its own fir if it can get there first. Otherwise, any fir will do.
function refuge(a, from) {
  let best = a.home,
    least = Infinity
  for (const t of trunksNear(a.x, a.z, 9)) {
    if (t.radius < 0.12 || t.y < 0) continue
    const mine = Math.hypot(t.x - a.x, t.z - a.z),
      theirs = Math.hypot(t.x - from.x, t.z - from.z),
      cost = mine + Math.max(0, mine + 2.5 - theirs) * 4 - (Math.hypot(t.x - a.home.x, t.z - a.home.z) < 0.01 ? 2 : 0)
    if (cost < least) {
      least = cost
      best = t
    }
  }
  return best
}
// Up the trunk, and then a piece of its mind.
function up(w, a, near, dt) {
  const ground = height(a.den.x, a.den.z)
  if (a.mood === 'climbing') {
    a.up = Math.min(a.top, a.up + 2.4 * dt)
    a.pace = 2.4
    if (a.up >= a.top) {
      a.pace = 0
      if (a.treat > 0) return (a.mood = 'eating')
      if (!a.fear) return Object.assign(a, { hidden: true, wait: between(w, 20, 60) }, { x: a.home.x, z: a.home.z, up: 0 })
      a.mood = 'scolding'
    }
  } else if (a.mood === 'eating') {
    if ((a.treat -= dt) <= 0) a.mood = 'coming down'
  } else if (a.mood === 'scolding') {
    // It stops when it has made its point and they have backed off.
    if ((a.wait -= dt) < 0 && !(near && near.margin < 2)) a.mood = 'coming down'
    else if (near) a.fear = near.id
  } else {
    if (near && near.margin < 0) {
      a.mood = 'climbing'
      a.wait = between(w, 8, 16)
    } else {
      a.up -= 1.1 * dt
      a.pace = 1.1
      if (a.up <= 0) {
        const t = Math.atan2(a.x - a.den.x, a.z - a.den.z),
          r = a.den.radius + 0.4
        Object.assign(a, { up: 0, x: a.den.x + Math.sin(t) * r, z: a.den.z + Math.cos(t) * r, mood: 'feeding', fear: null, wait: 1, heed: 3 })
      }
    }
  }
  a.y = mix(height(a.x, a.z), ground, clamp(a.up)) + a.up
}

// Visitors are { id, x, z, under, seated }, dogs { id, x, z, pace }.
export function stepSmall(w, visitors, dogs, dt, hour = w.hour) {
  w.hour = hour
  w.left = Math.min(10, w.left + Math.max(0, dt))
  while (w.left >= tickSeconds) {
    const present = new Set(),
      others = []
    for (const v of visitors) {
      present.add(v.id)
      let s = w.seen.get(v.id)
      if (!s) w.seen.set(v.id, (s = { x: v.x, z: v.z, pace: 0, rest: 0 }))
      const moved = Math.hypot(v.x - s.x, v.z - s.z)
      s.pace = moved > 40 ? 0 : s.pace + (moved / tickSeconds - s.pace) * (1 - Math.exp(-tickSeconds / 1.2))
      s.x = v.x
      s.z = v.z
      // Sit quietly for five minutes and you are nearly furniture.
      s.rest = v.seated && s.pace < 0.6 ? s.rest + tickSeconds : 0
      if (!v.under) others.push({ id: v.id, x: v.x, z: v.z, pace: s.pace, ease: mix(1, 0.4, clamp(s.rest / 300)) })
    }
    for (const id of w.seen.keys()) if (!present.has(id)) w.seen.delete(id)
    for (const d of dogs) others.push({ id: d.id, x: d.x, z: d.z, pace: d.pace, ease: 1, dog: true })
    // The ducks go by the same comings and goings.
    w.others = others
    w.snacks = w.snacks.filter((s) => (s.left -= tickSeconds) > 0)
    tick(w, others, tickSeconds)
    w.left -= tickSeconds
  }
}

export const smallView = (w) =>
  w.animals.filter((a) => !a.hidden).map(({ id, kind, x, z, y, yaw, pace, mood, up, treat }) => ({ id, kind, x, z, y, yaw, pace, mood, up, ...(treat > 0 && { treat: true }) }))
export const snackView = (w) => w.snacks.map(({ id, x, z }) => ({ id, x, z }))

const doing = {
  rabbit: { creeping: 'creeping toward a marshmallow', wondering: 'stopped halfway to a marshmallow, looking around', eating: 'eating a marshmallow, whiskers going', feeding: 'nibbling grass', washing: 'washing its face with both paws', watchful: 'sitting up, perfectly still', bolting: 'bolting for its burrow, white tail flashing', 'going home': 'heading for its burrow' },
  squirrel: { creeping: 'creeping toward a marshmallow', wondering: 'stopped halfway to a marshmallow, tail twitching', eating: 'sitting in a fir, eating a marshmallow with both hands', feeding: 'gathering cones', washing: 'combing its tail', watchful: 'up on its hind legs, one paw on its chest', bolting: 'racing for its tree', climbing: 'going up a fir', 'coming down': 'coming down headfirst', 'going home': 'heading for its tree' },
}
export function smallSightings(w, id, x, z) {
  return w.animals
    .filter((a) => !a.hidden && Math.hypot(a.x - x, a.z - z) < 28 && inView(x, z, a.x, a.z))
    .map((a) => ({
      animal: a.kind,
      distance: Math.round(Math.hypot(a.x - x, a.z - z)),
      toward: direction(bearing(a.x - x, a.z - z)),
      doing: a.mood === 'scolding' ? `partway up a fir, scolding ${a.fear === id ? 'you' : String(a.fear).startsWith('dog') ? 'the dog' : 'someone else'}` : doing[a.kind][a.mood],
    }))
    .sort((a, b) => a.distance - b.distance)
}
export const scolding = (w, x, z) =>
  w.animals
    .filter((a) => !a.hidden && a.mood === 'scolding' && Math.hypot(a.x - x, a.z - z) < 30)
    .slice(0, 1)
    .map((a) => 'a squirrel scolding to the ' + direction(bearing(a.x - x, a.z - z)))
