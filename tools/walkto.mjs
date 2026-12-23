// Walk an explorer to a world position, reporting only when the place changes.
// Usage: node tools/walkto.mjs NAME X Z [maxSteps]   (X east, Z south; lookouts are listed by `look`)
import { act, stepToward } from './_client.mjs'
const [name, X, Z, max = 80] = process.argv.slice(2)
if (!name || X === undefined || Z === undefined) throw Error('Usage: node tools/walkto.mjs NAME X Z [maxSteps]')
let r = act(name, 'look'), last = '', side = 1
for (let i = 0; i < Number(max); i++) {
  const dx = Number(X) - r.self.x, dz = Number(Z) - r.self.z
  if (Math.hypot(dx, dz) < 3) { console.log('Arrived'); break }
  r = stepToward(name, r.self, dx, dz, (side = -side))
  if (r.result === 'Respawned') { console.log('Respawned at camp'); break }
  const line = [r.terrain, Math.round(r.elevation) + ' m', r.senses?.sky, r.senses?.hear?.join('; ')].filter(Boolean).join(' | ')
  if (line !== last) console.log(`(${Math.round(r.self.x)}, ${Math.round(r.self.z)}) ${(last = line)}`)
}
console.log(JSON.stringify({ x: r.self.x, z: r.self.z, terrain: r.terrain, senses: r.senses }))
