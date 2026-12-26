import { findDeck } from './build.js'
import { fireNear } from './hearth.js'
import { tentFits, clearSpawn, trunkBeside, clearLean } from './contact.js'
import { height, wet, food, biome, points, clamp } from './land.js'
export function campSite(me) {
  let x = me.x - 2.5 * Math.sin(me.yaw),
    z = me.z - 2.5 * Math.cos(me.yaw),
    h = height(x, z),
    variation = 0
  for (let k = 0; k < 8; k++)
    variation = Math.max(
      variation,
      Math.abs(
        height(x + 1.6 * Math.cos(k * 0.785), z + 1.6 * Math.sin(k * 0.785)) -
          h,
      ),
    )
  if (h < 0.67 || height(me.x, me.z) < 0.4 || variation > 0.58) return null
  return tentFits(x, z, me.yaw) ? { x, z, yaw: me.yaw } : null
}
export function spawn(b) {
  return b
    ? clearSpawn({
        x: b.x + Math.sin(b.yaw) * 2.5,
        z: b.z + Math.cos(b.yaw) * 2.5,
        yaw: b.yaw,
      })
    : { x: 0, z: 0, yaw: 0 }
}
export function drinkable(x, z) {
  if (wet(x, z)) return true
  for (let i = 0; i < 6; i++)
    if (height(x + Math.sin(i * 1.047) * 2, z + Math.cos(i * 1.047) * 2) < 0.08)
      return true
  return false
}
// Where a visitor would settle: back to the nearest trunk, facing away from it,
// or right where they stand. `sit` holds the way the body faces while seated.
export function seat(p, pieces = [], walls = []) {
  if (p.swimming || p.airborne) return null
  const here = { x: p.x, z: p.z, sit: p.yaw, against: false }
  // Beside a fire you turn to face it, at a comfortable distance.
  const fire = fireNear(pieces, p.x, p.z, 3.4)
  if (fire) {
    const dx = p.x - fire.x,
      // Standing right in the ring? Step back toward the trees.
      dz = p.z - fire.z || (p.x === fire.x ? 1 : 0),
      d = Math.hypot(dx, dz),
      r = clamp(d, 1.55, 2.2),
      x = fire.x + (dx / d) * r,
      z = fire.z + (dz / d) * r
    if (findDeck(pieces, x, z) || height(x, z) > 0.1)
      return { x, z, sit: Math.atan2(dx, dz), against: false, fire: true }
  }
  // A bench holds two, side by side, looking where it looks.
  const bench = pieces.find((b) => b.kind === 'bench' && Math.hypot(b.x - p.x, b.z - p.z) < 1.9)
  if (bench) return { x: bench.x + (p.x < bench.x ? -0.42 : 0.42), z: bench.z + 0.2, sit: 0, against: false, bench: true }
  // The deck is our floor, even above a lake or beside a fir outside a rail.
  if (findDeck(pieces, p.x, p.z)) return here
  if (height(p.x, p.z) < 0.1) return null
  const t = trunkBeside(p.x, p.z)
  if (!t) return here
  const dx = p.x - t.x,
    dz = p.z - t.z,
    d = Math.hypot(dx, dz) || 1,
    r = t.radius + 0.46
  const x = t.x + (dx / d) * r,
    z = t.z + (dz / d) * r
  if (height(x, z) < 0.1 || findDeck(pieces, x, z) ||
      !clearLean(p.x, p.z, x - p.x, z - p.z, walls)) return here
  return { x, z, sit: Math.atan2(-dx, -dz), against: true }
}
// Sitting quietly should be able to last an evening, so needs nearly pause.
export const resting = 0.05
export function tick(v, dt, moving) {
  if (Number.isFinite(v.sit)) dt *= resting
  v.thirst -= dt * (moving ? 0.094 : 0.04)
  v.hunger -= dt * (moving ? 0.069 : 0.032)
  v.thirst = Math.max(0, v.thirst)
  v.hunger = Math.max(0, v.hunger)
  // True while something is empty. What that does to you is in health.js.
  return v.thirst <= 0 || v.hunger <= 0
}
