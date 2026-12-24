// Light you can carry: a torch, lit at somebody's fire, or a flashlight. James's
// idea, for the nights with no moon. A torch burns for ten minutes. Only a flame
// will count as fire when the Oogles come; that part is Grok Sentinel's counsel.
import { heatOf, fireNear } from './hearth.js'
export const torchMs = 10 * 60000
export const lights = ['torch', 'flashlight']
// How brightly a torch burns: steady, then guttering through its last minute.
export const torchHeat = (until, now) => {
  const left = (until || 0) - now
  return left <= 0 ? 0 : left > 60000 ? 1 : 0.35 + 0.65 * (left / 60000)
}
// What happens when `p` asks for a light. Changes p.light and p.lightUntil.
export function takeLight(p, want, pieces, fires, now) {
  if (want === 'off' || (want && want === p.light && want === 'flashlight')) {
    const had = p.light
    p.light = p.lightUntil = null
    return had === 'torch' ? 'You put the torch out' : had ? 'Flashlight off' : 'You carry no light'
  }
  if (want === 'torch') {
    if (p.swimming || p.under) return 'Not in the water'
    const fire = fireNear(pieces, p.x, p.z)
    if (!fire || heatOf(fires.get(fire.id), now) <= 0.13) return 'Light a torch at a burning fire'
    p.light = 'torch'
    p.lightUntil = now + torchMs
    return 'Torch lit · It burns for ten minutes'
  }
  if (want !== 'flashlight') return 'Carry a torch or a flashlight, or say off'
  p.light = 'flashlight'
  p.lightUntil = null
  return 'Flashlight on'
}
// Water puts a torch out, and so does time. Says so once.
export function mindLight(p, now) {
  if (p.light !== 'torch') return ''
  const wet = p.swimming || p.under
  if (!wet && torchHeat(p.lightUntil, now) > 0) return ''
  p.light = p.lightUntil = null
  return wet ? 'The water put your torch out' : 'Your torch burned out'
}
// Where the hand that holds it is: a little ahead and to the right.
export const hand = ({ x, y, z, yaw, sit, crouch = 0 }, up = 1.42) => {
  const a = Number.isFinite(sit) ? sit : yaw,
    low = Number.isFinite(sit) ? 0.7 : 0.45 * crouch
  return { x: x - 0.5 * Math.sin(a) + 0.4 * Math.cos(a), y: y + up - low, z: z - 0.5 * Math.cos(a) - 0.4 * Math.sin(a) }
}
