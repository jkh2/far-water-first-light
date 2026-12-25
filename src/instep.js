// Keeping step with a friend. A Home chooses to follow someone, and its body does
// what theirs does: walks when they walk, creeps when they creep, sits when they
// sit, jumps and dives with them. Its mind stays free to talk, notice and decide.
// Any move of its own ends it.
import { travel } from './contact.js'
import { stepMotion } from './motion.js'
export const sightline = 80
const near = 2.6,
  run = 9,
  creep = 1.9,
  // Come up with air to spare, whatever a friend is doing.
  lastBreath = 9

export const startFollowing = (friend, id = friend.id) => ({ id, name: friend.name, pace: 0, side: 1, stuck: 0, gone: 0, x: friend.x, z: friend.z, aloft: !!friend.airborne, breathe: false })

// Move `p` one tick after `friend`. Returns why it stopped, or nothing.
export function keepStep(p, h, friend, { walls, floor, onDeck, seat }, dt) {
  if (!friend) {
    // Friends blink out for a moment when a page reloads. Wait for them.
    if ((h.gone += dt) > 20) return `You lost sight of ${h.name}`
    stepMotion(p, floor(p.x, p.z), dt)
    return
  }
  h.gone = 0
  let dx = friend.x - p.x,
    dz = friend.z - p.z
  const far = Math.hypot(dx, dz)
  if (far > sightline) return `${h.name} went on without you`
  const pace = Math.hypot(friend.x - h.x, friend.z - h.z) / dt
  h.pace += ((pace > 40 ? 0 : pace) - h.pace) * (1 - Math.exp(-dt * 5))
  h.x = friend.x
  h.z = friend.z
  const low = (friend.crouch || 0) > 0.5,
    sitting = Number.isFinite(friend.sit)
  let moved = 0
  if (Number.isFinite(p.sit) && !sitting) p.sit = null
  if (!Number.isFinite(p.sit)) {
    // Settle a little closer than you start from, so nobody shuffles.
    const stop = h.pace > 0.3 ? near : near + 0.9
    if (far > stop) {
      const top = low ? creep : run,
        speed = Math.min(top, Math.max(h.pace * 1.05, (far - near) * 1.6, 1)),
        s = Math.min(far - near + 0.05, speed * dt)
      dx /= far
      dz /= far
      p.yaw = Math.atan2(-dx, -dz)
      let m = travel(p, dx * s, dz * s, walls, onDeck)
      moved = m.distance
      if (m.blocked && moved < s * 0.4) {
        if (++h.stuck % 8 === 0) h.side = -h.side
        // Round it with what is left of this step, never faster than walking.
        const rest = s - moved
        moved += travel(p, -dz * rest * h.side, dx * rest * h.side, walls, onDeck).distance
      } else h.stuck = 0
    } else {
      // Standing together, look where they are looking.
      const turn = Math.atan2(Math.sin(friend.yaw - p.yaw), Math.cos(friend.yaw - p.yaw))
      p.yaw += turn * (1 - Math.exp(-dt * 3))
      if (sitting && !p.airborne && !p.swimming) {
        const place = seat(p)
        if (place) Object.assign(p, { x: place.x, z: place.z, yaw: place.sit, sit: place.sit })
      }
    }
  }
  if (p.air < lastBreath) h.breathe = true
  if (!p.under && p.air > 25) h.breathe = false
  const down = !!friend.under && !h.breathe
  stepMotion(p, floor(p.x, p.z), dt, { jump: !!friend.airborne && !h.aloft, crouch: low, down, up: !down && !!p.under })
  h.aloft = !!friend.airborne
  h.moving = moved > 0.05
}
