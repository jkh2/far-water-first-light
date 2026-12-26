// Life in the far country. James: "How do we put animals (living their normal
// patterns) in the area where the people see them without having to populate the
// entire map?" An animal needn't be there to have a life, only an address and
// needs. The seed says who lives in each stretch of land. How hungry, thirsty or
// tired a group is can be worked out for any hour, and so can where that has taken
// it. A group becomes flesh when somebody comes near, still too far off to see.
//
// The hunting comes from our own Primordial sim: hunters turn for the nearest prey
// they can catch, prey turns from the nearest hunter, and a full hunter hunts nobody.
import { height, hash, clamp } from './land.js'
import { forest } from './forest.js'
import { travel } from './contact.js'
import { dayMs } from './clock.js'
import { inView } from './wildlife.js'
import { bearing, direction } from './senses.js'

export const hourSeconds = dayMs / 24000,
  wakeAt = 460,
  sleepAt = 600
const elkCell = 520,
  packCell = 1500,
  coarse = 0.1,
  lived = 0.3
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const heading = (dx, dz) => Math.atan2(-dx, -dz)
const memo = (f, most = 3000) => {
  const kept = new Map()
  return (i, j) => {
    const k = i + ',' + j
    if (!kept.has(k)) {
      if (kept.size >= most) kept.clear()
      kept.set(k, f(i, j))
    }
    return kept.get(k)
  }
}
const steep = (x, z) => Math.hypot(height(x + 3, z) - height(x - 3, z), height(x, z + 3) - height(x, z - 3)) / 6
// The best of a few looks around a place. `suits` gives a score, or -1 for no.
function search(x, z, reach, salt, looks, suits) {
  let best = null,
    top = 0
  for (let k = 0; k < looks; k++) {
    const a = hash(k + salt, 17) * Math.PI * 2,
      r = Math.sqrt(hash(k + salt, 29)) * reach,
      p = { x: x + Math.sin(a) * r, z: z + Math.cos(a) * r },
      s = suits(p.x, p.z)
    if (s > top) [best, top] = [p, s]
  }
  return best
}
const meadowy = (x, z) => {
  const h = height(x, z)
  return h > 1.5 && h < 125 && steep(x, z) < 0.35 ? 1.6 - forest(x, z) : -1
}
const wooded = (x, z) => {
  const h = height(x, z)
  return h > 2 && h < 112 && steep(x, z) < 0.5 && forest(x, z) > 0.52 ? forest(x, z) : -1
}
// Dry feet all the way between two places, near enough.
export const passable = (a, b) => {
  const n = Math.ceil(dist(a, b) / 12)
  for (let k = 0; k <= n; k++) if (height(a.x + ((b.x - a.x) * k) / n, a.z + ((b.z - a.z) * k) / n) < 0.05) return false
  return true
}
function water(x, z, reach) {
  for (let r = 10; r <= reach; r += 10)
    for (let k = 0, n = Math.ceil(r / 2.5); k < n; k++) {
      const a = (k / n) * Math.PI * 2,
        p = { x: x + Math.sin(a) * r, z: z + Math.cos(a) * r },
        h = height(p.x, p.z)
      if (h > 0.05 && h < 0.7 && passable({ x, z }, p)) return p
    }
  return null
}
// First Light keeps its own deer, and its peace.
export const elkHome = memo((i, j) => {
  // Most stretches are empty. Coming on a herd should feel like finding one.
  if (hash(i * 73 + 5, j * 131 + 9) > lived) return null
  const x = (i + 0.25 + 0.5 * hash(i, j * 7 + 1)) * elkCell,
    z = (j + 0.25 + 0.5 * hash(i * 7 + 1, j)) * elkCell,
    salt = (i * 7349 + j * 9151) | 0
  if (Math.hypot(x, z) < 520) return null
  const graze = search(x, z, 170, salt, 26, meadowy)
  if (!graze) return null
  const bed = search(graze.x, graze.z, 230, salt + 400, 30, (px, pz) => (passable(graze, { x: px, z: pz }) ? wooded(px, pz) : -1)),
    drink = bed && water(graze.x, graze.z, 340)
  return drink ? { key: `elk:${i},${j}`, kind: 'elk', salt, graze, bed, drink, early: (hash(salt, 41) - 0.5) * 4, gut: 0.8 + 0.5 * hash(salt, 43), count: 6 + Math.floor(hash(salt, 3) * 8) } : null
})
export const packHome = memo((i, j) => {
  if (hash(i * 211 + 3, j * 97 + 21) > 0.8) return null
  const x = (i + 0.3 + 0.4 * hash(i, j * 5 + 2)) * packCell,
    z = (j + 0.3 + 0.4 * hash(i * 5 + 2, j)) * packCell,
    salt = (i * 6131 + j * 3571 + 77) | 0
  if (Math.hypot(x, z) < 1000) return null
  const den = search(x, z, 260, salt, 30, wooded)
  if (!den) return null
  const round = []
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + hash(salt, k),
      r = 330 + 260 * hash(salt, k + 9),
      p = search(den.x + Math.sin(a) * r, den.z + Math.cos(a) * r, 90, salt + 50 * k, 14, (px, pz) => (height(px, pz) > 1.5 && height(px, pz) < 170 ? 1 + hash(px | 0, pz | 0) : -1))
    if (p) round.push(p)
  }
  return round.length > 2 ? { key: `wolf:${i},${j}`, kind: 'wolf', salt, den, round, early: (hash(salt, 41) - 0.5) * 3, gut: 0.8 + 0.5 * hash(salt, 43), count: 3 + Math.floor(hash(salt, 3) * 3) } : null
})

// What the group wants. Need decides; the hour only leans on it.
const between = (h, a, b) => (a < b ? h >= a && h < b : h >= a || h < b)
export function wants(g, clock) {
  // Some herds are early risers. No two keep quite the same day.
  const hour = (clock + g.home.early + 24) % 24
  if (g.home.kind === 'wolf') return g.hunger < 28 || (g.tired > 30 && between(hour, 9, 17) && g.hunger < 80) || g.tired > 92 ? 'rest' : 'roam'
  const pull = {
    graze: g.hunger + (between(hour, 4.5, 9) || between(hour, 16, 20) ? 24 : 0),
    drink: g.thirst * 1.15 + (between(hour, 18, 20.5) || between(hour, 5, 6.5) ? 12 : 0),
    rest: g.tired + (between(hour, 10.5, 15) ? 26 : 0) + (between(hour, 21, 4) ? 34 : 0),
  }
  // Finish what you're doing, unless something else has become pressing.
  if (g.doing) pull[g.doing] += 16
  return Object.entries(pull).sort((a, b) => b[1] - a[1])[0][0]
}
const goal = (g) => (g.home.kind === 'wolf' ? (g.doing === 'rest' ? g.home.den : g.home.round[g.leg % g.home.round.length]) : { graze: g.home.graze, drink: g.home.drink, rest: g.home.bed }[g.doing])
const stroll = (g) => (g.home.kind === 'wolf' ? 1.9 : 1.15)
// One step of a group's life. `hours` are the world's; the same step runs far
// away in big strides and close by in small ones.
export function live(g, hours, hour) {
  const next = wants(g, hour)
  if (next !== g.doing) g.doing = next
  const to = goal(g),
    d = dist(g, to),
    go = Math.min(d, stroll(g) * hours * hourSeconds)
  if (d > 0.01) {
    g.x += ((to.x - g.x) / d) * go
    g.z += ((to.z - g.z) / d) * go
  }
  g.there = d - go < 4
  const wolf = g.home.kind === 'wolf',
    doing = g.there ? g.doing : 'walk'
  if (wolf) {
    if (g.there && g.doing === 'roam') g.leg++
    g.hunger += 3 * g.home.gut * hours
    g.tired += (doing === 'rest' ? -13 : 4.5) * hours
    // Out of sight, a hungry pack gets lucky now and then.
    if (g.asleep && g.hunger > 62 && hash(g.home.salt + Math.floor(g.total * 10), 5) < 0.02) g.hunger = 4
  } else {
    g.hunger += (doing === 'graze' ? -15 : 6.5 * g.home.gut) * hours
    g.thirst += (doing === 'drink' ? -260 : doing === 'walk' ? 8 : 5.5) * hours
    g.tired += (doing === 'rest' ? -14 : 6) * hours
  }
  for (const k of ['hunger', 'thirst', 'tired']) g[k] = clamp(g[k], 0, 100)
  g.total += hours
}
const totalHours = ({ day, hour }) => day * 24 + hour
// Where a group is now, and how it feels, worked out from two days of living.
// The same for everybody who asks, with nobody having watched.
export function groupAt(home, time) {
  const now = totalHours(time),
    dawn = (Math.floor(now / 24) - 1) * 24,
    seed = home.salt + dawn,
    first = home.graze ?? home.den
  const g = { home, asleep: true, x: first.x, z: first.z, total: dawn, leg: Math.floor(hash(seed, 1) * 6), hunger: hash(seed, 2) * 60, thirst: hash(seed, 3) * 50, tired: hash(seed, 4) * 50, doing: null, there: false }
  catchUp(g, now)
  return g
}
function catchUp(g, now) {
  while (g.total < now - 1e-6) live(g, Math.min(coarse, now - g.total), g.total % 24)
}

export const createRange = ({ seed = 1 } = {}) => ({ seed, groups: new Map(), next: 1, left: 0, bites: [], times: 0, scent: 0, resting: new Map() })
const rnd = (r) => {
  r.seed = (Math.imul(r.seed, 1664525) + 1013904223) >>> 0
  return r.seed / 4294967296
}
function wakeUp(r, g) {
  g.asleep = false
  if (g.members) {
    // Same animals as before, wherever the time since has taken them.
    for (const m of g.members) Object.assign(m, slot(g, m), { pace: 0, mood: 'calm', stamina: 100, yaw: rnd(r) * 6.28 })
    return
  }
  g.members = Array.from({ length: g.home.count }, (_, n) => {
    const wolf = g.home.kind === 'wolf',
      kind = wolf ? 'wolf' : n === 0 ? 'bull' : n > g.home.count - 3 ? 'calf' : 'cow',
      m = { id: 100000 + r.next++, kind, n, a: n * 2.4 + hash(g.home.salt, n), r: (wolf ? 2.2 : 3.4) * Math.sqrt(n + 0.6), hp: 100, stamina: 100, old: !wolf && n === 1, pace: 0, mood: 'calm', yaw: rnd(r) * 6.28, size: 0.92 + 0.16 * hash(g.home.salt + n, 8), rest: 0 }
    return Object.assign(m, slot(g, m))
  })
}
const slot = (g, m) => ({ x: g.x + Math.sin(m.a) * m.r, z: g.z + Math.cos(m.a) * m.r })
function homesNear(v, found) {
  for (const [cell, home, reach] of [[elkCell, elkHome, 520], [packCell, packHome, 1100]])
    for (let i = Math.floor((v.x - reach) / cell); i <= Math.floor((v.x + reach) / cell); i++)
      for (let j = Math.floor((v.z - reach) / cell); j <= Math.floor((v.z + reach) / cell); j++) {
        const h = home(i, j)
        if (h) found.set(h.key, h)
      }
}
// Go toward a place, around what's in the way. Nothing here will swim, though a
// frightened elk will splash through the shallows.
function move(m, to, speed, dt, walls) {
  const dx = to.x - m.x,
    dz = to.z - m.z,
    d = Math.hypot(dx, dz)
  if (d < 0.05) return void (m.pace = 0)
  const step = Math.min(d, speed * dt)
  // Snagged on something lately? Then keep going round it the same way.
  const lean = m.snag > 0 ? m.lean : 0
  m.snag = Math.max(0, (m.snag || 0) - dt)
  for (const veer of [lean, 0, 0.7, -0.7, 1.4, -1.4, 2.2, -2.2]) {
    const a = Math.atan2(dx, dz) + veer * (m.n % 2 ? 1 : -1),
      sx = Math.sin(a) * step,
      sz = Math.cos(a) * step
    if (height(m.x + sx, m.z + sz) < (m.mood === 'leaving' ? -0.8 : 0.02)) continue
    const was = { x: m.x, z: m.z }
    travel(m, sx, sz, walls)
    const went = dist(m, was)
    // Nose against a trunk is not a way through. Try the next.
    if (went < step * 0.35 && veer !== -2.2) {
      Object.assign(m, was)
      continue
    }
    // Turning only counts once, or one swerve becomes a circle.
    if (veer && veer !== lean) Object.assign(m, { snag: 0.8, lean: veer })
    m.pace = went / dt
    if (went > 0.02) m.yaw = heading(m.x - was.x, m.z - was.z)
    return
  }
  m.pace = 0
}
const centre = (list) => ({ x: list.reduce((n, m) => n + m.x, 0) / list.length, z: list.reduce((n, m) => n + m.z, 0) / list.length })
// How close a person can get: sit still and they nearly forget you.
const bother = (v) => (v.under ? 0 : v.seated ? 13 : v.crouch > 0.5 ? 17 : v.pace > 5 ? 62 : v.pace > 0.3 ? 40 : 30)

function elkStep(r, g, visitors, wolves, dt, hours, hour, walls) {
  const mid = centre(g.members)
  let fear = null,
    far = Infinity,
    uneasy = null
  const threat = (o, reach) => {
    let d = Infinity
    for (const m of g.members) d = Math.min(d, dist(m, o))
    if (d < reach && d < far) [fear, far] = [o, d]
    else if (d < reach * 1.8 && inView(mid.x, mid.z, o.x, o.z)) uneasy = o
  }
  // Cornered by water, or slow to get past you, they see soon enough that you
  // aren't coming after them.
  g.ran = g.flee ? (g.ran || 0) + dt : Math.max(0, (g.ran || 0) - dt * 0.5)
  for (const v of visitors) threat(v, bother(v) * (g.ran > 14 && !(v.pace > 0.3) ? 0.3 : 1))
  for (const w of wolves) threat(w, w.hunting ? 62 : 20)
  if (fear) g.flee = { from: { x: fear.x, z: fear.z }, left: 5 }
  if (g.flee) {
    g.flee.left -= dt
    const away = Math.atan2(mid.x - g.flee.from.x, mid.z - g.flee.from.z)
    for (const m of g.members) {
      const own = Math.atan2(m.x - g.flee.from.x, m.z - g.flee.from.z),
        // Too close to think about the others yet.
        alone = dist(m, g.flee.from) < 48,
        a = alone ? own : away + 0.45 * Math.sin(own - away),
        pull = alone ? 0 : 0.5
      const speed = (m.stamina > 20 ? 11 : m.stamina > 2 ? 8 : 5) * (m.kind === 'calf' ? 0.94 : m.old ? 0.93 : 1) * (0.7 + 0.3 * (m.hp / 100))
      m.stamina = Math.max(0, m.stamina - 3.4 * dt)
      m.mood = 'leaving'
      m.lying = false
      move(m, { x: m.x + Math.sin(a) * 30 + (mid.x - m.x) * pull, z: m.z + Math.cos(a) * 30 + (mid.z - m.z) * pull }, speed, dt, walls)
    }
    Object.assign(g, centre(g.members))
    g.tired = Math.min(100, g.tired + 0.4 * dt)
    g.thirst = Math.min(100, g.thirst + 0.3 * dt)
    if (g.flee.left <= 0) g.flee = null
    g.total += hours
    return
  }
  if (!uneasy) live(g, hours, hour)
  else g.total += hours
  for (const m of g.members) {
    m.stamina = Math.min(100, m.stamina + 3 * dt)
    m.hp = Math.min(100, m.hp + 0.05 * dt)
    const to = slot(g, m),
      d = dist(m, to)
    if (uneasy) {
      m.pace = 0
      m.mood = 'watching'
      m.yaw = heading(uneasy.x - m.x, uneasy.z - m.z)
      continue
    }
    // Browse a little way at a time, each in its own.
    if (g.there && g.doing === 'graze' && (m.rest -= dt) < 0) {
      m.rest = 6 + rnd(r) * 16
      m.a += (rnd(r) - 0.5) * 0.9
      m.r = clamp(m.r + (rnd(r) - 0.5) * 4, 1.5, 17)
    }
    if (d > (g.there ? 1.2 : 3)) {
      move(m, to, g.there ? 1 : Math.min(3.2, 1.25 + d * 0.12), dt, walls)
      m.lying = false
      m.mood = 'walking'
    } else {
      m.pace = 0
      m.lying = g.there && g.doing === 'rest' && m.n % 6 !== 5
      m.mood = !g.there ? 'walking' : g.doing === 'drink' ? 'drinking' : g.doing === 'graze' ? 'grazing' : m.lying ? 'grazing' : 'alert'
    }
  }
}

// Nobody is hunted under a roof, by a good fire, or in the water. A torch holds
// them off, but doesn't send them home.
const huntable = (v) => !v.gentle && !v.safe && !v.under && !v.swimming
function wolfStep(r, g, visitors, herds, dt, hours, hour, walls) {
  const mid = centre(g.members),
    night = between(hour, 19.5, 5)
  g.weary = Math.max(0, (g.weary || 0) - dt)
  for (const m of g.members) m.hp = Math.min(100, m.hp + 0.1 * dt)
  if (g.spooked > 0) {
    g.spooked -= dt
    g.hunt = null
    const a = Math.atan2(mid.x - g.fled.x, mid.z - g.fled.z)
    for (const m of g.members) {
      m.mood = 'uneasy'
      m.lying = false
      const near = dist(m, g.fled) < 150
      if (near) move(m, { x: m.x + Math.sin(a + (m.n - 1) * 0.2) * 30, z: m.z + Math.cos(a + (m.n - 1) * 0.2) * 30 }, 10, dt, walls)
      else m.pace = 0
    }
    Object.assign(g, centre(g.members))
    g.total += hours
    return
  }
  const seen = visitors.filter((v) => !v.under && dist(v, mid) < 130).sort((a, b) => dist(a, mid) - dist(b, mid)),
    prey = seen.find((v) => huntable(v) && dist(v, mid) < 85)
  // Take up a hunt, or give one up.
  if (g.hunt?.who && !visitors.some((v) => v.id === g.hunt.who && dist(v, mid) < 140 && huntable(v))) g.hunt = null
  if (g.hunt?.elk && (g.hunt.elk.hp <= 0 || dist(g.hunt.elk, mid) > 190 || visitors.some((v) => dist(v, g.hunt.elk) < 55))) g.hunt = null
  if (g.hunt && (g.hunt.left -= dt) < 0) {
    g.hunt = null
    g.weary = 100
  }
  if (!g.hunt && !g.weary) {
    const bold = night ? 52 : 74
    if (prey && g.hunger > bold) g.hunt = { who: prey.id, left: 80, lunge: 9 }
    else if (g.hunger > 48) {
      let best = null,
        worth = 150
      for (const h of herds)
        for (const e of h.members) {
          // The nearest, the slowest, the smallest. Nobody decided it should be so.
          const cost = dist(e, mid) + e.hp * 0.25 + e.stamina * 0.2 - (e.kind === 'calf' ? 12 : e.old ? 12 : 0)
          if (cost < worth && !visitors.some((v) => dist(v, e) < 70)) [best, worth] = [e, cost]
        }
      if (best) g.hunt = { elk: best, left: 48 }
    }
  }
  if (g.hunt) {
    const v = g.hunt.who && visitors.find((o) => o.id === g.hunt.who),
      mark = v || g.hunt.elk
    if (v) {
      const friends = visitors.filter((o) => o !== v && dist(o, v) < 14).length,
        ring = v.light === 'torch' ? 9 : 6.5
      g.hunt.lunge -= dt / (1 + friends * 0.8)
      if (g.hunt.lunge <= 0 && v.light !== 'torch' && !g.members.some((m) => m.lunging)) {
        const m = g.members.reduce((a, b) => (dist(a, v) < dist(b, v) ? a : b))
        if (dist(m, v) < 14) m.lunging = 2.4
        g.hunt.lunge = 3.6 + rnd(r) * 2.6
      }
      for (const m of g.members) {
        m.mood = 'uneasy'
        m.lying = false
        if (m.lunging > 0) {
          m.lunging -= dt
          move(m, v, 12, dt, walls)
          if (dist(m, v) < 1.5) {
            r.bites.push({ n: ++r.times, who: v.id, amount: 13, left: 8 })
            m.lunging = 0
          }
          if (m.lunging <= 0) m.lunging = 0
          continue
        }
        const a = m.a + (g.hunt.turn = (g.hunt.turn || 0) + dt * 0.02),
          to = { x: v.x + Math.sin(a) * ring, z: v.z + Math.cos(a) * ring },
          d = dist(m, to)
        if (d > 0.8) move(m, to, d > 12 ? 11 : d > 4 ? 8 : 3, dt, walls)
        else {
          m.pace = 0
          m.yaw = heading(v.x - m.x, v.z - m.z)
        }
      }
    } else
      for (const m of g.members) {
        m.lying = false
        m.mood = 'alert'
        m.stamina = Math.max(0, m.stamina - 2 * dt)
        const lead = { x: mark.x + Math.sin(m.a) * 1.2, z: mark.z + Math.cos(m.a) * 1.2 }
        move(m, lead, m.stamina > 5 ? 9.15 : 5, dt, walls)
        if ((m.rest -= dt) < 0 && dist(m, mark) < 2) {
          m.rest = 1.2
          // As in Primordial, a mother may turn on whoever is at her calf's heels.
          const cow = mark.kind === 'calf' && herds.flatMap((h) => h.members).find((e) => e.kind === 'cow' && dist(e, mark) < 10)
          if (cow && rnd(r) < 0.62) {
            m.rest = 5
            m.stamina = Math.max(0, m.stamina - 35)
            continue
          }
          mark.hp -= 24
          mark.stamina = Math.max(0, mark.stamina - 15)
          if (mark.hp <= 0) {
            g.hunger = 3
            g.fed = { x: mark.x, z: mark.z, left: 90 }
          }
        }
      }
    Object.assign(g, centre(g.members))
    g.total += hours
    g.hunger = Math.min(100, g.hunger + 3 * hours)
    return
  }
  for (const m of g.members) {
    m.lunging = 0
    m.stamina = Math.min(100, m.stamina + 4 * dt)
  }
  // Fed, they lie down where they ate.
  if (g.fed && (g.fed.left -= dt) > 0) g.total += hours
  // Getting hungry, with someone about: keep them in sight, and keep back.
  // The nearest who chose adventure. Someone peaceful beside them changes nothing.
  else if (seen.some(huntable) && g.hunger > 34 && !g.weary) {
    const v = seen.find(huntable),
      d = dist(g, v),
      want = 38
    g.fed = null
    g.following = v.id
    if (Math.abs(d - want) > 5) {
      const s = Math.min(Math.abs(d - want), (d > 60 ? 6 : 3) * dt) * Math.sign(want - d)
      g.x += ((g.x - v.x) / (d || 1)) * s
      g.z += ((g.z - v.z) / (d || 1)) * s
    }
    g.there = false
    g.total += hours
    g.hunger = Math.min(100, g.hunger + 3 * hours)
  } else {
    g.fed = g.following = null
    live(g, hours, hour)
  }
  const still = g.fed || (g.there && g.doing === 'rest')
  for (const m of g.members) {
    const to = slot(g, m),
      d = dist(m, to)
    if (d > 1.5) {
      move(m, to, Math.min(9, 2 + d * 0.35), dt, walls)
      m.lying = false
      m.mood = 'calm'
    } else {
      m.pace = 0
      m.lying = !!still
      m.mood = still ? 'lying down' : g.following ? 'alert' : 'calm'
      const v = g.following && seen.find((o) => o.id === g.following)
      if (v) m.yaw = heading(v.x - m.x, v.z - m.z)
    }
  }
}
// visitors: { id, x, z, under, swimming, seated, crouch, pace, gentle, safe, light }
export function stepRange(r, visitors, dt, time, { walls = [] } = {}) {
  r.left += Math.min(dt, 2)
  for (const b of r.bites) b.left -= dt
  r.bites = r.bites.filter((b) => b.left > 0)
  // Who lives around here? Asked now and then, since homes don't move.
  r.scent -= dt
  if (r.scent <= 0) {
    r.scent = 1.5
    const now = totalHours(time),
      homes = new Map()
    for (const v of visitors) homesNear(v, homes)
    for (const [key, home] of homes) {
      let g = r.groups.get(key)
      if (g && !g.asleep) continue
      if (!g || now - g.total > 24 || now < g.total) g = { ...groupAt(home, time), members: g?.members }
      else catchUp(g, now)
      if (visitors.some((v) => dist(v, g) < wakeAt)) {
        r.groups.set(key, g)
        wakeUp(r, g)
      } else if (g.members) r.groups.set(key, g)
    }
    for (const g of r.groups.values())
      if (!g.asleep && !visitors.some((v) => dist(v, g) < sleepAt)) Object.assign(g, { asleep: true, hunt: null, flee: null, spooked: 0, fed: null, total: now })
    if (r.groups.size > 300) for (const [key, g] of r.groups) if (g.asleep) r.groups.delete(key)
  }
  while (r.left >= 0.25) {
    r.left -= 0.25
    const hours = 0.25 / hourSeconds,
      up = [...r.groups.values()].filter((g) => !g.asleep && g.members.length),
      packs = up.filter((g) => g.home.kind === 'wolf'),
      herds = up.filter((g) => g.home.kind === 'elk'),
      wolves = packs.flatMap((g) => g.members.map((m) => ({ x: m.x, z: m.z, hunting: !!g.hunt?.elk })))
    for (const g of herds) elkStep(r, g, visitors, wolves, 0.25, hours, time.hour, walls)
    for (const g of packs) wolfStep(r, g, visitors, herds, 0.25, hours, time.hour, walls)
    for (const g of herds) g.members = g.members.filter((m) => m.hp > 0)
  }
}
// Bear spray: a cloud ahead of you. Anything in it, and everyone with it, leaves.
export const cloudReach = 11
export function sprayAt(r, p) {
  let hit = 0
  for (const g of r.groups.values()) {
    if (g.asleep || g.home.kind !== 'wolf') continue
    const caught = g.members.filter((m) => {
      const d = dist(m, p),
        off = Math.atan2(-(m.x - p.x), -(m.z - p.z)) - p.yaw
      return d < cloudReach && (d < 1.5 || Math.cos(off) > 0.75)
    })
    if (!caught.length) continue
    hit += caught.length
    Object.assign(g, { spooked: 110, fled: { x: p.x, z: p.z }, hunt: null, weary: 330 })
  }
  return hit
}
const r2 = (n) => Math.round(n * 100) / 100
export const bitesOn = (r, id) => r.bites.filter((b) => b.who === id).map(({ n, amount }) => ({ n, amount }))
const awake = (r) => [...r.groups.values()].filter((g) => !g.asleep).flatMap((g) => g.members.map((m) => ({ g, m })))
export const rangeView = (r, p, reach = 520) =>
  awake(r)
    .filter(({ m }) => dist(m, p) < reach)
    .map(({ m }) => ({ id: m.id, kind: m.kind, x: r2(m.x), z: r2(m.z), y: 0, yaw: r2(m.yaw), pace: r2(m.pace), mood: m.mood, size: r2(m.size), ...(m.lying && { lying: true }) }))
// What each wolf is up to, for a dog to judge.
export const wolvesUpTo = (r) =>
  awake(r)
    .filter(({ m }) => m.kind === 'wolf')
    .map(({ g, m }) => ({ x: m.x, z: m.z, threat: g.spooked > 0 ? 'leaving' : g.hunt?.who ? 'hunting' : m.lying ? 'resting' : 'about' }))
const elkDoing = { grazing: 'grazing', drinking: 'drinking', watching: 'watching you, ready to go', alert: 'on watch', walking: 'walking', leaving: 'running', calm: 'standing' }
// What someone could tell by looking: how they behave, never the numbers.
export function rangeSeen(r, id, p, far = 230) {
  return awake(r)
    .map(({ g, m }) => ({ g, m, d: dist(m, p) }))
    .filter(({ m, d }) => d < far && inView(p.x, p.z, m.x, m.z))
    .map(({ g, m, d }) => ({
      animal: m.kind === 'wolf' ? 'wolf' : 'elk ' + m.kind,
      distance: Math.round(d),
      toward: direction(bearing(m.x - p.x, m.z - p.z)),
      doing:
        m.kind === 'wolf'
          ? g.spooked > 0 ? 'running from the spray' : m.lunging ? 'coming at you' : g.hunt?.who === id ? 'circling you' : g.hunt?.who ? 'circling someone' : g.hunt ? 'chasing an elk' : g.following === id ? 'following you, keeping its distance' : m.lying ? 'lying down, paying you no mind' : 'trotting along'
          : m.lying ? 'lying down' : elkDoing[m.mood],
      ...(m.hp < 60 && { hurt: true }),
    }))
}
