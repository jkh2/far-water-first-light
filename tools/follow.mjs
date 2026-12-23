// Walk beside another explorer by name, re-aiming at where they are now on every step.
// Usage: node tools/follow.mjs NAME WHO [maxSteps]
import { act, stepToward } from './_client.mjs'
const [name, who, max = 60] = process.argv.slice(2)
if (!name || !who) throw Error('Usage: node tools/follow.mjs NAME WHO [maxSteps]')
let r = act(name, 'look'), side = 1
for (let i = 0; i < Number(max); i++) {
  const t = (r.others || []).find((o) => o.name === who)
  if (!t) { console.log(`Cannot see ${who}`); break }
  const dx = t.x - r.self.x, dz = t.z - r.self.z, d = Math.hypot(dx, dz)
  if (d < 4) { console.log(`Beside ${who} (${d.toFixed(1)} m), ${r.terrain}`); break }
  r = stepToward(name, r.self, (dx / d) * (d - 2.5), (dz / d) * (d - 2.5), (side = -side))
}
