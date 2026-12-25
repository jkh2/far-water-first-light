// Health. James: "HP for players, ability to be hurt, die and respawn." And his
// measure for every danger here: "that way death counts but doesn't make the
// game no fun." So nothing kills at a stroke. Trouble wears you down, and there
// is time to run for the water, the fire or the lake.
import { mostCooties } from './oogles.js'
export const fullHealth = 100
const rest = 8
// What is wearing on you, worst first, in health a second.
export function troubles(p) {
  return [
    [p.air <= 0, 12, 'You ran out of air', 'You need air!'],
    [!p.hardy && p.warmth <= 0, 3, 'You got too cold', 'The cold is hurting you · Find a fire'],
    [p.cooties >= mostCooties, 3, 'Too many cooties', 'The cooties are hurting you · Run for the water'],
    [p.thirst <= 0, 2, 'You had nothing to drink', 'You’re parched, and it hurts · Find water'],
    [p.hunger <= 0, 1.2, 'You had nothing to eat', 'You’re starving, and it hurts · Find food'],
  ].filter(([on]) => on)
}
// Something hurt you just now. True when it was the last of your health.
export function hurt(p, amount, by) {
  if (!(amount > 0)) return false
  p.health = Math.max(0, (p.health ?? fullHealth) - amount)
  p.sore = rest
  p.hurtBy = by
  return p.health <= 0
}
// A leap off a snowbank costs nothing, and that is the fun of it. Past about
// ten metres straight down it starts to hurt; near forty, it is the end.
export const fallHurt = (speed) => Math.max(0, (speed - 15) * 7)
// Returns { died } with the reason, or { say } when something is worth saying.
export function stepHealth(p, dt, { fire = false, roof = false } = {}) {
  const was = p.health ?? fullHealth,
    bad = troubles(p)
  p.health = was
  p.sore = Math.max(0, (p.sore || 0) - dt)
  if (bad.length) {
    p.health = Math.max(0, was - bad.reduce((n, [, rate]) => n + rate, 0) * dt)
    p.sore = rest
  } else if (!p.sore && p.thirst > 20 && p.hunger > 20) p.health = Math.min(fullHealth, was + (fire ? 2 : roof ? 1.2 : 0.6) * dt)
  if (p.health <= 0) return { died: bad[0]?.[2] ?? p.hurtBy ?? 'You were badly hurt' }
  if (was > 25 && p.health <= 25) return { say: 'You’re badly hurt · Get somewhere safe' }
  // Each trouble is announced once, when it starts.
  const before = p.trouble
  p.trouble = bad[0]?.[2] ?? ''
  return bad.length && p.trouble !== before ? { say: bad[0][3] } : {}
}
// Everything a body needs, whole again. Where it wakes is up to the camp.
export const mended = () => ({ health: fullHealth, thirst: 100, hunger: 100, warmth: 100, cooties: 0, washed: 0, sore: 0, trouble: '', flask: 0, sit: null })
