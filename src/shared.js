import { tentFits, clearSpawn } from './contact.js'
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
export function tick(v, dt, moving) {
  v.thirst -= dt * (moving ? 0.094 : 0.04)
  v.hunger -= dt * (moving ? 0.069 : 0.032)
  if (v.thirst <= 0 || v.hunger <= 0) {
    Object.assign(v, spawn(v.tent), { thirst: 100, hunger: 100 })
    return true
  }
  return false
}
