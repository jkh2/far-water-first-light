// A fire someone has to light, and someone has to keep. Wood lasts a while and
// a friend can add more. Left alone it sinks to embers, then goes cold.
const minute = 60000
export const lightMs = 45 * minute
export const feedMs = 30 * minute
export const mostMs = 120 * minute
export const emberMs = 12 * minute
export const arm = 2.4

// `until` is when the wood runs out. Heat is 1 for a good blaze, 0 for cold.
export function heatOf(until, now) {
  if (!until) return 0
  const left = until - now
  if (left >= 6 * minute) return 1
  if (left > 0) return 0.3 + (0.7 * left) / (6 * minute)
  return left > -emberMs ? 0.12 * (1 + left / emberMs) : 0
}
// How far its light carries: wider with every armful of wood, and closing in as
// the wood burns down. In metres.
export function reachOf(until, now) {
  const h = heatOf(until, now)
  if (h <= 0) return 0
  const left = until - now
  return left > 0 ? 7 + 17 * Math.sqrt(Math.min(1, left / (75 * minute))) : 3 + 33 * h
}
export const looks = (h) => (h > 0.6 ? 'burning bright' : h > 0.13 ? 'burning low' : h > 0 ? 'embers' : 'cold')
export const fireplaces = (pieces) => pieces.filter((a) => a.kind === 'fire')
export function fireNear(pieces, x, z, reach = arm) {
  let best = null,
    d = reach
  for (const a of fireplaces(pieces)) {
    const far = Math.hypot(a.x - x, a.z - z)
    if (far <= d) {
      d = far
      best = a
    }
  }
  return best
}
export function tend(fires, id, now) {
  const until = fires.get(id) || 0
  if (until <= now) {
    fires.set(id, now + lightMs)
    return heatOf(until, now) > 0 ? 'You blow on the embers and the fire catches' : 'You light the fire'
  }
  if (until - now > mostMs - 5 * minute) return 'The fire has all the wood it needs'
  fires.set(id, Math.min(now + mostMs, until + feedMs))
  return 'You add wood to the fire'
}
