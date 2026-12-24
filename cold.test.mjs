// "Safe in the water and cold or face the cooties." James, Christmas Eve 2026.
import test from 'node:test'
import assert from 'node:assert/strict'
import { chill, stepWarmth, byFire } from './src/cold.js'
import { lightMs } from './src/hearth.js'
import { createOogles, stepOogles } from './src/oogles.js'
import { height } from './src/land.js'

const low = { ground: 10 }, snow = { ground: 300 }
const minutes = (around, to = 0) => {
  const p = { warmth: 100 }
  let s = 0
  while (p.warmth > to && s < 7200) (stepWarmth(p, 1, around), s++)
  return s / 60
}
test('Down in the meadows you are fine, day or night', () => {
  assert(chill(low) > 0 && chill({ ...low, night: 1 }) > 0)
  assert(chill({ ground: 100 }) > 0, 'and on the ridges by day')
  assert(chill({ ground: 100, night: 1 }) < 0)
})
test('Snow gives you time by day and hurries you at night', () => {
  const day = minutes(snow), night = minutes({ ...snow, night: 1 })
  assert(day > 12 && day < 16, `${day}`)
  assert(night > 5 && night < 7, `${night}`)
  assert(minutes({ ...snow, night: 1, torch: true }) > night * 1.6)
  assert(minutes({ ...snow, night: 1, roof: true }) > night * 3)
})
test('Water is a refuge you can’t stay in', () => {
  const dark = minutes({ ...low, wet: true, night: 1 })
  assert(dark > 3 && dark < 4, `${dark}`)
  assert(minutes({ ...low, wet: true }) > 5)
  // Not even beside a fire, nor with a torch that has just gone out.
  assert(chill({ ...low, wet: true, fire: true, torch: true }) < 0)
})
test('A fire warms you in under a minute, even in the snow', () => {
  const p = { warmth: 5 }
  for (let s = 0; s < 45; s++) stepWarmth(p, 1, { ...snow, night: 1, fire: true })
  assert.equal(p.warmth, 100)
  const pieces = [{ id: 'f', kind: 'fire', x: 0, z: 0, y: 0 }]
  assert(byFire(pieces, new Map([['f', lightMs]]), 8, 0, 0))
  assert(!byFire(pieces, new Map([['f', lightMs]]), 30, 0, 0))
  assert(!byFire(pieces, new Map(), 1, 0, 0), 'a cold ring is no help')
})
test('It says so twice, then you wake somewhere warmer', () => {
  const p = { warmth: 100 }, said = []
  for (let s = 0; s < 1000 && said.at(-1) !== 'frozen'; s++) {
    const w = stepWarmth(p, 1, { ...snow, night: 1 })
    if (w) said.push(w)
  }
  assert.equal(said.length, 3)
  assert.match(said[0], /getting cold/)
  assert.match(said[1], /freezing/)
  assert.equal(stepWarmth({ hardy: true, warmth: 3 }, 100, { ...snow, night: 1 }), '')
})
test('The Oogles are afraid of water: wading saves you, and they keep back', () => {
  let shore = 0
  while (height(0, shore) > -0.1) shore -= 0.25
  const wader = { id: 'j', x: 0, z: shore, y: 0, yaw: Math.PI, look: 0, light: null }
  const w = createOogles({ seed: 5 })
  for (let i = 0; i < 600; i++) {
    stepOogles(w, [wader], [], 0.25, { day: 14, hour: 22 })
    assert.equal(w.caught.length, 0)
    for (const o of w.list) assert(height(o.x, o.z) > 0.8)
  }
  assert(w.list.length, 'but they do wait for you')
})
