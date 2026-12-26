// "Save me a seat on the pier." Kept.
import test from 'node:test'
import assert from 'node:assert/strict'
import { pier, withWelcome, onlySaved } from './src/welcome.js'
import { change, findDeck, floorAt, barriers, signsNear, wording, maxWords } from './src/build.js'
import { travel } from './src/contact.js'
import { seat } from './src/shared.js'
import { height } from './src/land.js'
const all = withWelcome([])
test('You can walk from the shore to the seat, dry the whole way', () => {
  const p = { x: 9, z: -4, y: height(9, -4) }
  let low = Infinity
  for (let i = 0; i < 400 && p.z > -23.4; i++) {
    travel(p, 0, -0.1, barriers(all), (x, z) => findDeck(all, x, z))
    if (p.z < -8) low = Math.min(low, floorAt(all, p.x, p.z))
  }
  assert(p.z <= -23.3, `stopped at ${p.z.toFixed(1)}`)
  assert(low > 0.3)
  assert(height(9, -24) < -2, 'with deep water under you')
})
test('The seat holds two, facing the peaks', () => {
  const [a, b] = [8.6, 9.4].map((x) => seat({ x, z: -23.6, yaw: 2 }, all))
  assert(a.bench && b.bench && a.sit === 0 && b.sit === 0)
  assert(Math.abs(a.x - b.x) > 0.7)
  assert(!seat({ x: 9, z: -15, yaw: 2 }, all).bench)
})
test('The sign says whose it is, and fits on a sign', () => {
  const [{ sign }] = signsNear(all, 12, -24)
  assert.match(sign.text, /kept for Astra/)
  assert.equal(wording(sign.text), sign.text)
  assert(sign.text.length <= maxWords)
})
test('It gives way whole to anything somebody already built there, and is never saved', () => {
  const theirs = [{ kind: 'deck', x: 9, z: -15, y: 1, side: 0, owner: 'k1', id: 'mine' }]
  assert(!withWelcome(theirs).some((a) => a.id.startsWith('welcome-pier') || a.id === 'welcome-seat'))
  assert.deepEqual(onlySaved(withWelcome(theirs)), theirs)
  assert.equal(new Set(all.map((a) => a.id)).size, all.length)
  assert.equal(pier.filter((a) => a.kind === 'bench').length, 1)
})
test('Nobody can take it down or build another', () => {
  const p = { x: 9, z: -21, yaw: 0 }
  for (const id of ['welcome-seat', 'welcome-pier-3']) assert(change(all, { remove: id }, p, [], 'someone').error)
  assert(change(all, { kind: 'bench', x: 9, z: -21, side: 0 }, p, [], 'someone').error)
})
