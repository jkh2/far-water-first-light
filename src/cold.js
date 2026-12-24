// The cold. James: "Need to make a fire to get warm." Snow takes your warmth, the
// night takes it faster, and so does any water. That last is his trade: safe from
// the Oogles in the lake and freezing, or dry land and face the cooties.
import { reachOf, fireplaces } from './hearth.js'
export const snowline = 150,
  ridge = 82
// Close enough to a fire to feel it: the bright part of its circle.
export const byFire = (pieces, fires, x, z, now) =>
  fireplaces(pieces).some((a) => {
    const r = reachOf(fires.get(a.id), now)
    return r > 0 && Math.hypot(a.x - x, a.z - z) < Math.max(3, r * 0.6)
  })
// Warmth gained or lost each second. `night` runs from 0 to 1.
export function chill({ ground, wet, night = 0, fire, roof, torch }) {
  const after = (day, dark) => day + (dark - day) * night
  if (wet) return -after(0.28, 0.5)
  if (fire) return 2.2
  const loss = ground > snowline ? after(0.12, 0.3) : ground > ridge ? after(0, 0.12) : 0
  if (loss > 0) return -loss * (roof ? 0.25 : 1) * (torch ? 0.55 : 1)
  return roof ? 0.6 : 0.25
}
// Changes p.warmth. Returns what to say when it crosses a line, or 'frozen'.
export function stepWarmth(p, dt, around) {
  const was = p.warmth ?? 100
  if (p.hardy) {
    p.warmth = 100
    return ''
  }
  p.warmth = Math.max(0, Math.min(100, was + chill(around) * dt))
  if (p.warmth <= 0) return 'frozen'
  if (was > 20 && p.warmth <= 20) return 'You’re freezing · Get to a fire'
  if (was > 50 && p.warmth <= 50) return 'You’re getting cold · A fire would help'
  return ''
}
