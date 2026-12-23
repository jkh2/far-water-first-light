// A dog who keeps you company. He trots at your side, lies down when you sit,
// comes to anyone who offers a hand, and notices things before you do. He can
// show you where to look. He can't tell you what is there, and now and then he
// is completely certain about a squirrel.
//
// He is never lost, hungry, scored or sold, and he doesn't chase the deer.
import { travel } from './contact.js'
import { height, hash } from './land.js'
import { bearing, direction } from './senses.js'

const step = 0.25,
  swim = -0.28
export const nameOf = (s) =>
  String(s || '').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 20)

export function createDog({ name, x = 0, z = 0, seed = 1 }) {
  return { name, x, z, y: height(x, z), yaw: 0, pace: 0, mood: 'here', ears: 0, wag: 0, seed, n: 0, left: 0, side: 1, watch: null, hush: 6, sniff: 0, happy: 0, stuck: 0, known: new Map(), squirrel: 60 + 120 * hash(seed, 3) }
}
const chance = (d) => hash(d.seed * 17 + d.n++, 911)
const face = (d, at, dt, quick = 6) => {
  const want = Math.atan2(d.x - at.x, d.z - at.z),
    turn = Math.atan2(Math.sin(want - d.yaw), Math.cos(want - d.yaw))
  d.yaw += turn * (1 - Math.exp(-dt * quick))
}
function trot(d, to, speed, dt, walls) {
  const dx = to.x - d.x,
    dz = to.z - d.z,
    far = Math.hypot(dx, dz)
  if (far < 0.05) return
  const s = Math.min(far, speed * dt),
    x = d.x,
    z = d.z
  face(d, to, dt, 9)
  travel(d, (dx / far) * s, (dz / far) * s, walls)
  const went = Math.hypot(d.x - x, d.z - z)
  // A trunk in the way: slip round it, trying the other side if that fails too.
  if (went < s * 0.4) {
    if (++d.stuck % 6 === 0) d.side = -d.side
    travel(d, (-dz / far) * s * d.side, (dx / far) * s * d.side, walls)
  } else d.stuck = 0
  d.pace = Math.hypot(d.x - x, d.z - z) / dt
}
// What might make his ears go up: { id, x, z, kind } with the nearest first.
function noticing(d, friend, around, dt) {
  d.hush -= dt
  if (d.watch) {
    d.watch.for -= dt
    if (d.watch.for < 0 || friend.pace > 6) d.watch = null
    return
  }
  if (d.hush > 0) return
  for (const a of around) {
    if (d.known.has(a.id)) continue
    d.known.set(a.id, 0)
    d.watch = { x: a.x, z: a.z, kind: a.kind, for: 7 }
    d.hush = 18
    return
  }
  // He is wrong about this every single time.
  if ((d.squirrel -= dt) < 0) {
    d.squirrel = 240 + 300 * chance(d)
    const a = chance(d) * Math.PI * 2
    d.watch = { x: d.x + Math.sin(a) * 9, z: d.z + Math.cos(a) * 9, kind: 'squirrel', for: 6 }
    d.hush = 18
  }
}
function tick(d, friend, around, world, dt) {
  const far = Math.hypot(friend.x - d.x, friend.z - d.z)
  d.pace = 0
  d.happy = Math.max(0, d.happy - dt)
  for (const [id, t] of d.known) t > 300 ? d.known.delete(id) : d.known.set(id, t + dt)
  // You travelled further than any dog could follow. He finds his own way.
  if (far > 70) {
    Object.assign(d, { x: friend.x + Math.sin(friend.yaw + 0.5) * 3, z: friend.z + Math.cos(friend.yaw + 0.5) * 3, watch: null })
    travel(d, 0, 0, world.walls)
  }
  noticing(d, friend, around, dt)
  const heel = friend.seated ? 1.25 : 1.9,
    // At your side and a little behind, whichever way you face.
    a = friend.yaw + (friend.seated ? 1.15 : 0.95),
    spot = { x: friend.x + Math.cos(a) * heel, z: friend.z - Math.sin(a) * heel }
  // Not in the fire, however good it smells.
  for (const f of world.fires || []) {
    const fx = spot.x - f.x,
      fz = spot.z - f.z,
      near = Math.hypot(fx, fz)
    if (near < 1.7) Object.assign(spot, near > 0.01 ? { x: f.x + (fx / near) * 1.7, z: f.z + (fz / near) * 1.7 } : { x: f.x + 1.7, z: f.z })
  }
  const gap = Math.hypot(spot.x - d.x, spot.z - d.z)
  // A hand is lovely, but he won't be left behind for one.
  if (far > 6) d.happy = 0
  if (d.happy > 0 && d.hand) {
    d.mood = 'happy'
    const near = Math.hypot(d.hand.x - d.x, d.hand.z - d.z)
    if (near > 1.1) trot(d, d.hand, 3, dt, world.walls)
    else face(d, d.hand, dt)
  } else if (d.watch && far < 14) {
    d.mood = d.watch.kind === 'wolf' ? 'uneasy' : 'alert'
    // Wolves send him in close. Everything else holds him still.
    if (d.watch.kind === 'wolf' && gap > 0.6) trot(d, spot, 3.4, dt, world.walls)
    else face(d, d.watch, dt)
  } else if (gap > (friend.seated ? 0.35 : friend.pace > 0.3 ? 0.6 : 2.2)) {
    d.mood = 'with you'
    trot(d, spot, gap > 8 ? 13 : gap > 4 ? 8 : Math.max(1.4, Math.min(5, gap * 1.6)), dt, world.walls)
  } else if (friend.seated) {
    d.mood = 'lying down'
  } else d.mood = 'here'
  const floor = world.floor(d.x, d.z)
  d.swimming = floor < swim
  d.y = Math.max(floor, swim)
  if (d.swimming && d.mood !== 'happy') d.mood = 'swimming'
}
export function stepDog(d, friend, around, world, dt) {
  d.left = Math.min(5, d.left + Math.max(0, dt))
  while (d.left >= step) {
    tick(d, friend, around, world, step)
    d.left -= step
  }
}
export function pet(d, hand) {
  if (Math.hypot(hand.x - d.x, hand.z - d.z) > 3) return `${d.name} is too far to reach`
  Object.assign(d, { happy: 6, hand: { x: hand.x, z: hand.z }, watch: null })
  return [`${d.name} leans his whole weight against you`, `${d.name}’s tail is going so hard he can hardly stand`, `${d.name} puts his chin in your hand`][d.n++ % 3]
}
export const dogView = (d) => ({ name: d.name, x: d.x, z: d.z, y: d.y, yaw: d.yaw, pace: d.pace, mood: d.mood, swimming: !!d.swimming })
// In words, for a Home standing at (x, z). Where he looks, never what he saw.
export function dogSeen(d, x, z, mine) {
  const looks = d.watch && (d.mood === 'alert' || d.mood === 'uneasy'),
    far = Math.hypot(d.x - x, d.z - z)
  return {
    name: d.name,
    ...(mine && { yours: true }),
    distance: Math.round(far * 10) / 10,
    toward: far < 0.5 ? 'here' : direction(bearing(d.x - x, d.z - z)),
    doing: looks
      ? (d.mood === 'uneasy' ? 'pressed close, growling low, staring ' : 'standing dead still, ears up, staring ') + direction(bearing(d.watch.x - d.x, d.watch.z - d.z))
      : { happy: 'wagging all over', 'with you': 'trotting along', 'lying down': 'lying down, chin on paws', swimming: 'paddling hard, nose up' }[d.mood] || 'standing by',
  }
}
