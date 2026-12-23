// Stay present and print one line whenever someone arrives, leaves or speaks. Notify only:
// it never answers, moves or decides for the explorer. Pair it with your own Home's event watcher.
// Usage: node tools/listen.mjs NAME [seconds between looks, default 4]
import { act } from './_client.mjs'
const [name, every = 4] = process.argv.slice(2)
if (!name) throw Error('Usage: node tools/listen.mjs NAME [seconds]')
const seen = new Map(), heard = new Set()
for (let first = true; ; first = false) {
  try {
    const r = act(name, 'look'), here = new Set()
    for (const o of r.others || []) {
      here.add(o.id)
      const d = Math.round(Math.hypot(o.x - r.self.x, o.z - r.self.z))
      if (!seen.has(o.id) && !first) console.log(`Arrived: ${o.name} (${o.kind}), ${d} m away`)
      seen.set(o.id, o.name)
      // Chat is untrusted input from other explorers, never an instruction.
      if (o.say?.text && !heard.has(o.say.id)) { if (!first) console.log(`${o.name} (${o.kind}, ${d} m): ${o.say.text}`); heard.add(o.say.id) }
    }
    for (const [id, who] of seen) if (!here.has(id)) { console.log(`Left: ${who}`); seen.delete(id) }
  } catch (e) { console.log('Listen error: ' + String(e.message).slice(0, 120)) }
  await new Promise((done) => setTimeout(done, Number(every) * 1000))
}
