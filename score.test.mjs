// James's song comes seldom, and only when something has earned it.
import test from 'node:test'
import assert from 'node:assert/strict'
import { height } from './src/land.js'
import { createScore, savedScore, moment, atShore, atSummit, restMs } from './src/score.js'
const noon = { day: 3, hour: 12 }
// Walk a straight line at five metres a second, listening all the way.
function walk(w, from, to, { time = () => noon, now = 0, busy } = {}) {
  const far = Math.hypot(to.x - from.x, to.z - from.z), heard = []
  // Every five metres, and the very last step.
  for (const d of [...Array(Math.ceil(far / 5)).keys()].map((n) => n * 5).concat(far)) {
    const at = { x: from.x + ((to.x - from.x) * d) / far, z: from.z + ((to.z - from.z) * d) / far },
      why = moment(w, at, time(d), now + d * 200, busy)
    if (why) heard.push({ why, ...at })
  }
  return heard
}
// The big lake where we camped on Christmas Eve, from the woods behind it.
const camp = { x: 3676, z: -6766 }, woods = { x: 3500, z: -6300 }
const beach = []
for (let r = 0; r <= 60; r += 4) for (let a = 0; a < 6.28; a += 0.157) beach.push({ x: camp.x + r * Math.sin(a), z: camp.z + r * Math.cos(a) })
const shore = beach.find((p) => atShore(p.x, p.z))
test('Reaching a lake you have never seen brings the music, once', () => {
  assert(shore)
  const w = createScore(), first = walk(w, woods, shore)
  assert.deepEqual(first.map((h) => h.why), ['lake'])
  const again = createScore(JSON.parse(JSON.stringify(savedScore(w))))
  assert.deepEqual(walk(again, woods, shore, { now: 1e9 }), [], 'and it is remembered')
})
test('Waking beside a lake is not finding one; nor is a creek a lake', () => {
  const w = createScore()
  for (let i = 0; i < 30; i++) assert.equal(moment(w, shore, noon, i * 1000), '')
  for (const [x, z] of [[63, 70], [63, 95], [70, 120]]) for (let a = 0; a < 6.28; a += 0.3) for (let r = 0; r < 40; r += 5) assert(!atShore(x + r * Math.sin(a), z + r * Math.cos(a)))
})
test('Never while busy, and never twice in forty minutes', () => {
  assert.deepEqual(walk(createScore(), woods, shore, { busy: true }), [])
  const w = createScore()
  w.quiet = restMs
  assert.deepEqual(walk(w, woods, shore), [])
})
test('A summit is a top, not a slope', () => {
  // Climb from Crown Peak’s shoulder until nothing nearby is higher.
  let p = { x: -93, z: -625 }
  for (let i = 0; i < 400; i++) {
    let best = p
    for (let a = 0; a < 16; a++) {
      const q = { x: p.x + 8 * Math.sin(a * 0.3927), z: p.z + 8 * Math.cos(a * 0.3927) }
      if (height(q.x, q.z) > height(best.x, best.z)) best = q
    }
    if (best === p) break
    p = best
  }
  const w = createScore(), below = { x: p.x + 50, z: p.z }
  assert(!atSummit(below.x, below.z))
  assert.equal(moment(w, below, noon, 0), '')
  assert.deepEqual(walk(w, below, p).map((h) => h.why), ['summit'])
})
test('Sunrise is for whoever stayed out all night', () => {
  const dawn = (from) => {
    const w = createScore(), heard = []
    for (let h = from; h < 7; h += 0.01) { const why = moment(w, { x: 300, z: 300 }, { day: 4 + Math.floor(h / 24), hour: ((h % 24) + 24) % 24 }, h * 750000 + 1e7); if (why) heard.push(why) }
    return heard
  }
  assert.deepEqual(dawn(1), ['sunrise'])
  assert.deepEqual(dawn(5.5), [])
})
