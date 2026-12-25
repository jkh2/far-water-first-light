import { height, mix } from './land.js'
// Could lamplight at b reach a? Branches let some through. A hill never does.
export function overGround(a, b) {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 3)
  for (let i = 1; i < n; i++) {
    const f = i / n
    if (height(mix(a.x, b.x, f), mix(a.z, b.z, f)) > mix(a.y, b.y, f)) return false
  }
  return true
}
