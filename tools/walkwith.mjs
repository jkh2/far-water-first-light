// Walk beside a friend, stop when they stop and sit when they sit. Ends as soon as someone speaks,
// so you can answer. Run it again to walk on. Notices are for you; it never replies.
// Usage: node tools/walkwith.mjs NAME WHO [minutes, default 10]
import { act, stepToward } from './_client.mjs'
import { memory } from './_heard.mjs'
const [name, who, minutes = 10] = process.argv.slice(2)
if (!name || !who) throw Error('Usage: node tools/walkwith.mjs NAME WHO [minutes]')
const tell = memory(name),
  until = Date.now() + Number(minutes) * 60000,
  pause = (ms) => new Promise((done) => setTimeout(done, ms))
let side = 1,
  place = '',
  lost = 0,
  still = 0,
  stuck = 0,
  r = act(name, 'look')
while (Date.now() < until) {
  if (tell(r)) process.exit(0)
  const t = r.others.find((o) => o.name === who)
  if (!t) {
    if (++lost === 8) {
      console.log(`Cannot see ${who}`)
      process.exit(0)
    }
    await pause(1500)
    r = act(name, 'look')
    continue
  }
  lost = 0
  const [near, d0] = r.lookouts.map(([n, x, z]) => [n, Math.hypot(x - r.self.x, z - r.self.z)]).sort((a, b) => a[1] - b[1])[0]
  if (d0 < 45 && near !== place) console.log(`At ${(place = near)}: ${r.terrain}, ${Math.round(r.elevation)} m`)
  const dx = t.x - r.self.x,
    dz = t.z - r.self.z,
    d = Math.hypot(dx, dz)
  if (d > 3.6) {
    still = 0
    // Near animals a quick step reads as a charge, so go gently.
    const soft = r.wildlife.some((w) => w.distance < 60 && ['doe', 'buck', 'fawn'].includes(w.animal))
    r = stepToward(name, r.self, (dx / d) * (d - 2.2), (dz / d) * (d - 2.2), side, soft ? 0.7 : d > 25 ? 9 : 4)
    if (/in path|Wall/.test(r.result) || r.moved?.covered < 0.1) {
      side = -side
      if (++stuck === 25) console.log(`Having trouble getting past something, ${Math.round(d)} m from ${who}`)
    } else stuck = 0
    await pause(soft ? 480 : 350)
  } else {
    if (Number.isFinite(t.sit) && !r.self.seated && ++still > 2) act(name, 'sit')
    await pause(900)
    r = act(name, 'look')
  }
}
console.log('Still walking together')
