// Everything that wears on you or mends you, in one place, so all of it waits
// together while the map or guide is open. Astra measured the cold getting in
// through an open field guide on Christmas morning, and asked for this module.
import { stepWarmth } from './cold.js'
import { stepHealth } from './health.js'
import { soak, stolen } from './oogles.js'
// `around`: { ground, wet, night, fire, roof, thieves }. Returns what to say,
// for how many seconds, and what killed you if anything did.
export function survive(me, dt, around, paused = false) {
  const says = []
  if (paused) return { says, died: '' }
  if (me.light === 'torch') me.lightUntil -= stolen(around.thieves, me, dt)
  const clean = soak(me, dt, around.wet)
  if (clean) says.push([clean, 3])
  const felt = stepWarmth(me, dt, { ...around, torch: me.light === 'torch' })
  if (felt && felt !== 'frozen') says.push([felt, 4])
  const { say, died } = stepHealth(me, dt, around)
  if (say) says.push([say, 4])
  return { says, died: died || '' }
}
