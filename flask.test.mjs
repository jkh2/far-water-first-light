import test from 'node:test'
import assert from 'node:assert/strict'
import { sips, swallow, fill, sip } from './src/flask.js'
import { mended } from './src/health.js'
import { tick } from './src/shared.js'

test('A flask holds four drinks, and any shore fills it', () => {
  const p = { thirst: 10, flask: 0 }
  assert.match(sip(p), /empty/)
  assert.equal(p.thirst, 10)
  fill(p)
  assert.deepEqual([p.thirst, p.flask], [100, sips])
  assert.match(sip(p), /not thirsty/)
  assert.equal(p.flask, sips, 'nothing is wasted')
  for (let left = sips - 1; left >= 0; left--) {
    p.thirst = 20
    sip(p)
    assert.deepEqual([p.thirst, p.flask], [20 + swallow, left])
  }
  p.thirst = 85
  p.flask = 1
  assert.match(sip(p), /last/)
  assert.equal(p.thirst, 100)
})
test('You set out with it full, cannot drink it under water, and wake with it empty', () => {
  const p = { thirst: 40 }
  sip(p)
  assert.equal(p.flask, sips - 1)
  assert.match(sip({ thirst: 5, flask: 3, under: true }), /Not/)
  Object.assign(p, mended())
  assert.equal(p.flask, 0)
})
test('It takes you about twice as far from water', () => {
  const far = (flask) => {
    const p = { thirst: 100, hunger: 1e6, flask }
    let s = 0
    while (!tick(p, 1, true)) {
      s++
      if (p.thirst < 60) sip(p)
    }
    return s
  }
  const ratio = far(sips) / far(0)
  assert(ratio > 1.9 && ratio < 2.4, `${ratio}`)
})
