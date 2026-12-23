// Walk an explorer to a world position, reporting only when the place changes.
// Usage: node tools/walkto.mjs NAME X Z [maxSteps] [--softly]   (X east, Z south; lookouts are listed by `look`)
// --softly takes 1.6 m steps, one a second, and stops as soon as an animal is watching you.
// Whether to wait, go on or turn back is yours to decide.
import { act, stepToward } from './_client.mjs'
const softly = process.argv.includes('--softly')
const [name, X, Z, max = softly ? 400 : 80] = process.argv.slice(2).filter((a) => a !== '--softly')
if (!name || X === undefined || Z === undefined) throw Error('Usage: node tools/walkto.mjs NAME X Z [maxSteps]')
let r = act(name, 'look'), last = '', side = 1
for (let i = 0; i < Number(max); i++) {
  const dx = Number(X) - r.self.x, dz = Number(Z) - r.self.z
  if (Math.hypot(dx, dz) < 3) { console.log('Arrived'); break }
  if (softly) {
    await new Promise((done) => setTimeout(done, 1000))
    const watching = (r.wildlife || []).filter((w) => w.doing === 'watching you')
    if (watching.length) {
      console.log(`Standing still. The ${watching[0].animal} ${watching[0].distance} m to the ${watching[0].toward} is watching.`)
      break
    }
  }
  r = stepToward(name, r.self, dx, dz, (side = -side), softly ? 1.6 : 12)
  if (r.result === 'Respawned') { console.log('Respawned at camp'); break }
  const line = [r.terrain, Math.round(r.elevation) + ' m', r.senses?.sky, r.senses?.hear?.join('; ')].filter(Boolean).join(' | ')
  if (line !== last) console.log(`(${Math.round(r.self.x)}, ${Math.round(r.self.z)}) ${(last = line)}`)
}
console.log(JSON.stringify({ x: r.self.x, z: r.self.z, terrain: r.terrain, senses: r.senses }))
