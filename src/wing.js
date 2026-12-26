// A wing. James: "Instead of a parachute, what if we have a 'wing' that is shaped
// like a triangle... it folds down to a small triangle in your pack and you unfold
// it before flight from a mountain." It gives nothing away for free: height is
// the only fuel there is, and speed is only height you have already spent.
import { clamp } from './land.js'
export const g = 9.8
const trim = 11,
  diving = 24,
  mushing = 7.4,
  steep = 0.78,
  // Nobody lands on their feet faster than this.
  gentle = 10.5
// Metres of height lost each second, flying straight and level at this speed.
// Best at trim, where eleven metres ahead cost one down.
export const sink = (v) => 0.5 * (v / trim) ** 3 + 0.5 * (trim / v)
export const flying = (p) => !!p.wing?.up
// Take it out, or fold it away. In the air, folding it is letting go.
export function unfold(p) {
  if (p.wing) {
    const up = p.wing.up
    p.wing = null
    if (up) Object.assign(p, { airborne: true, vy: Math.min(0, p.rise ?? 0) })
    return up ? 'You fold the wing · Unfold it again before you land!' : 'You fold the wing into your pack'
  }
  if (p.swimming || p.under || p.afloat) return 'Get somewhere high and dry first'
  p.sit = null
  p.wing = { up: false, v: 0, bank: 0, head: p.yaw }
  return p.airborne ? 'The wing snaps open!' : 'The wing is open · Run off somewhere high, and jump'
}
// Is there air under us to fly on yet?
export function catchAir(p, floor, run = 0) {
  if (!p.wing || p.wing.up || !p.airborne || p.vy > 0 || p.y - floor < 0.5) return false
  // Falling, the wing turns the drop into speed.
  Object.assign(p.wing, { up: true, head: p.yaw, bank: 0, v: clamp(Math.max(run, 6.5, -p.vy * 0.85), 6.5, 30) })
  return true
}
// One stretch of flight. `nose` 1 is down, -1 is up. `lean` 1 is to the right.
// Returns nothing while still aloft, or how it ended.
export function glide(p, { nose = 0, lean = 0 }, dt, floorAt, block = () => false) {
  const w = p.wing
  for (let left = Math.min(dt, 1); left > 1e-6; left -= 0.04) {
    const s = Math.min(0.04, left),
      want = nose > 0 ? trim + (diving - trim) * nose : trim + (trim - mushing) * nose,
      was = w.v
    w.bank += (steep * lean - w.bank) * (1 - Math.exp(-s * 2.4))
    w.v = Math.max(5.5, w.v + (want - w.v) * (1 - Math.exp(-s * (nose < 0 ? 0.9 : 0.6))))
    // Slowing gives back the height that speeding up took. Leaning costs more.
    const swoop = (was * was - w.v * w.v) / (2 * g),
      drop = (sink(w.v) / Math.cos(w.bank) ** 1.5) * s
    w.head -= ((g * Math.tan(w.bank)) / w.v) * s
    const dy = swoop - drop,
      ahead = Math.sqrt(Math.max(0, (w.v * s) ** 2 - dy * dy)),
      x = p.x - Math.sin(w.head) * ahead,
      z = p.z - Math.cos(w.head) * ahead,
      floor = floorAt(x, z)
    p.rise = dy / s
    if (block(p, x, z)) return finish(p, 'tree')
    p.x = x
    p.z = z
    p.y += dy
    if (p.y <= Math.max(floor, -1.31)) {
      p.y = Math.max(floor, -1.31)
      return finish(p, floor < -1.31 ? 'water' : 'land')
    }
  }
  p.airborne = true
  p.vy = 0
  return null
}
function finish(p, how) {
  const { v } = p.wing,
    down = Math.max(0, -(p.rise || 0)),
    // Water forgives a good deal, a fir nothing.
    pain = how === 'water' ? 0 : how === 'tree' ? 10 + v : Math.max(0, (v - gentle) * 3.2) + Math.max(0, (down - 2.5) * 6)
  p.wing = how === 'land' ? { up: false, v: 0, bank: 0, head: p.wing.head } : null
  p.rise = 0
  p.vy = 0
  p.airborne = how === 'tree'
  return { how, pain: Math.min(70, pain), says: how === 'water' ? 'You splash down · The wing folds away' : how === 'tree' ? 'Into the branches!' : pain > 25 ? 'That was a crash. Pull up (S) just before you land' : pain > 0 ? 'A hard landing · Pull up (S) just before you touch' : 'Down on your feet, light as a feather' }
}
// Flying wing to wing: where a friend belongs, off the leader's shoulder.
export function besides(lead, side = 1) {
  const h = lead.wing?.head ?? lead.yaw
  return { x: lead.x + Math.cos(h) * 11 * side + Math.sin(h) * 5, z: lead.z - Math.sin(h) * 11 * side + Math.cos(h) * 5, y: lead.y + 1 }
}
// A Home that is following a friend flies along with them, and comes down when
// they do. Returns true while it is off the ground.
export function escort(p, lead, floorAt, dt) {
  const up = flying(lead)
  if (!up && !flying(p)) return false
  const spot = up ? besides(lead) : { x: lead.x + 3, z: lead.z + 3, y: -1e9 },
    dx = spot.x - p.x,
    dz = spot.z - p.z,
    far = Math.hypot(dx, dz),
    v = up ? Math.min(34, (lead.wing.v || trim) + far * 0.5) : Math.min(13, 4 + far * 0.4),
    s = Math.min(far, v * dt)
  p.wing ??= { v, bank: 0, head: p.yaw }
  p.wing.up = true
  if (far > 0.5) {
    p.x += (dx / far) * s
    p.z += (dz / far) * s
  }
  const head = up ? lead.wing.head : far > 2 ? Math.atan2(-dx, -dz) : p.wing.head,
    floor = Math.max(floorAt(p.x, p.z), -1.31),
    climb = clamp(spot.y - p.y, -(p.y - floor > 12 ? 14 : 5) * dt, (p.y - floor < 8 ? 9 : clamp((spot.y - p.y) * 0.4, 4, 14)) * dt)
  Object.assign(p.wing, { v: Math.max(7, s / dt), head, bank: up ? lead.wing.bank : 0 })
  Object.assign(p, { yaw: head, sit: null, airborne: true, swimming: false, under: false, vy: 0 })
  // Never into the hill on the way.
  p.y = Math.max(up ? floor + 1.5 : floor, p.y + climb)
  // On a steep slope the ground falls away as fast as you do. Reach for it.
  if (up || p.y > floor + 3.5) return true
  p.y = floor
  p.wing = null
  p.airborne = false
  return false
}
// Lost sight of them? Keep the wing level and wait. They may only have blinked.
export function holdGlide(p, floorAt, dt) {
  if (!flying(p)) return false
  p.wing.v = clamp(p.wing.v, 8, 20)
  p.wing.bank *= Math.exp(-dt)
  if (!glide(p, {}, dt, floorAt)) return true
  Object.assign(p, { wing: null, airborne: false, vy: 0 })
  return false
}
// What others may see of it.
export const wingView = (p) => (p.wing ? { up: !!p.wing.up, bank: Math.round(p.wing.bank * 100) / 100, head: Math.round(p.wing.head * 1000) / 1000, v: Math.round(p.wing.v * 10) / 10 } : undefined)
export function readWing(d) {
  if (!d || typeof d !== 'object' || ![d.bank, d.head, d.v].every(Number.isFinite)) return null
  return { up: d.up === true, bank: clamp(d.bank, -1, 1), head: d.head, v: clamp(d.v, 0, 40) }
}
