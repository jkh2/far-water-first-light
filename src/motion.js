// Positions are foot elevations in metres. Water is at y = 0.
import { clamp } from './land.js'
export const breathSeconds = 30,
  floatLevel = -1.31,
  eye = 1.62
export function resetMotion(p, floor) {
  Object.assign(p, {
    y: Math.max(floor, floatLevel),
    vy: 0,
    air: breathSeconds,
    swimming: floor < floatLevel,
    under: false,
    airborne: false,
    crouch: 0,
  })
}
export function stepMotion(
  p,
  floor,
  dt,
  { jump = false, up = false, down = false, crouch = false } = {},
) {
  const depth = Math.max(0, -floor)
  const water = depth > -floatLevel
  const target = Math.max(floor, floatLevel)
  if (!Number.isFinite(p.y)) resetMotion(p, floor)
  // A jump is a single impulse, never a held or mid-air repeat.
  if (jump && !p.airborne && !p.swimming && !water && floor > -0.65) {
    p.vy = 5.35
    p.airborne = true
  }
  if (p.airborne) {
    p.y += p.vy * dt - 5.6 * dt * dt
    p.vy -= 11.2 * dt
    if (p.y <= target && p.vy <= 0) {
      p.y = target
      // How hard the ground was. Water forgives any fall.
      if (!water) p.landed = -p.vy
      p.vy = 0
      p.airborne = false
    }
  }
  p.swimming = water && !p.airborne
  if (!p.airborne) {
    if (p.swimming) {
      const velocity = up ? 3.6 : down ? -2.65 : 0
      // Neutral buoyancy at depth. Shallow water lifts the swimmer naturally.
      p.y = clamp(Math.min(p.y, floatLevel) + velocity * dt, floor, floatLevel)
      if (!up && !down && p.y > -eye) p.y = Math.min(floatLevel, p.y + dt * 1.2)
    } else p.y = floor
  }
  p.crouch +=
    ((crouch && floor > -0.48 && !p.airborne ? 1 : 0) - p.crouch) *
    (1 - Math.exp(-dt * 15))
  p.under = p.swimming && p.y + eye < 0
  p.air = clamp(p.air + dt * (p.under ? -1 : 8), 0, breathSeconds)
  return p.air <= 0
}
