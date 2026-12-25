// "HP for players, ability to be hurt, die and respawn." James, Christmas Eve 2026.
import test from 'node:test'
import assert from 'node:assert/strict'
import { fullHealth, hurt, fallHurt, stepHealth, troubles, mended } from './src/health.js'
import { stepMotion, resetMotion } from './src/motion.js'
import { tick } from './src/shared.js'

const well = (more) => ({ ...mended(), air: 30, ...more })
const live = (p, seconds, around, step = 0.1) => {
  const said = []
  for (let s = 0; s < seconds; s += step) {
    const { say, died } = stepHealth(p, step, around)
    if (say) said.push(say)
    if (died) return { said, died, after: s }
  }
  return { said }
}

test('Nothing kills at a stroke: every trouble leaves you time to run', () => {
  const list = [
    [{ thirst: 0 }, /drink/, 45, 55],
    [{ hunger: 0 }, /eat/, 75, 90],
    [{ warmth: 0 }, /cold/, 30, 37],
    [{ cooties: 5 }, /cooties/, 30, 37],
    [{ air: 0 }, /air/, 7, 10],
  ]
  for (const [trouble, why, least, most] of list) {
    const r = live(well(trouble), 200)
    assert.match(r.died, why)
    assert(r.after >= least && r.after <= most, `${r.died} after ${r.after}`)
    assert.equal(r.said.length, 2, r.said.join())
  }
  assert.deepEqual(troubles(well({ warmth: 0, hardy: true })), [])
  assert.equal(live(well({ cooties: 4 }), 100).died, undefined)
})

test('Get to safety in time and you mend, sooner by a fire', () => {
  const p = well({ thirst: 0 })
  live(p, 20)
  assert(p.health > 55 && p.health < 65, `${p.health}`)
  p.thirst = 100
  const low = p.health
  live(p, 7)
  assert.equal(p.health, low, 'not at once')
  const byFire = { ...p }
  live(p, 20)
  live(byFire, 20, { fire: true })
  assert(p.health > low + 8 && byFire.health > p.health + 15)
  live(p, 300)
  assert.equal(p.health, fullHealth)
  const dry = well({ health: 50, thirst: 10 })
  live(dry, 60)
  assert.equal(dry.health, 50, 'a dry mouth heals nothing')
})

test('Hurts add up, and the last one is the last', () => {
  const p = well()
  assert.equal(hurt(p, 0), false)
  assert.equal(p.sore, 0)
  for (let i = 0; i < 12; i++) assert.equal(hurt(p, 8), false)
  assert.equal(hurt(p, 8), true)
  assert.equal(p.health, 0)
  assert.match(stepHealth(p, 0.1).died, /hurt/)
  assert.equal(stepHealth(Object.assign(p, mended()), 0.1).died, undefined)
})

test('A jump off a snowbank is free, a cliff is not, and water forgives', () => {
  const drop = (metres, floor = 0) => {
    const p = { x: 0, z: 0 }
    resetMotion(p, metres)
    Object.assign(p, { airborne: true, vy: 0 })
    for (let i = 0; i < 2000 && p.airborne; i++) stepMotion(p, floor, 1 / 60)
    return fallHurt(p.landed || 0)
  }
  assert.equal(drop(1.3), 0)
  assert.equal(drop(9), 0)
  assert(drop(15) > 10 && drop(15) < 40, `${drop(15)}`)
  assert(drop(45) >= 100, `${drop(45)}`)
  assert.equal(drop(45, -8), 0)
})

test('Empty is empty, and needs never go below it', () => {
  const p = { thirst: 1, hunger: 1 }
  assert(tick(p, 500, true))
  assert(!tick({ thirst: 50, hunger: 50 }, 1, true))
  assert.deepEqual([p.thirst, p.hunger], [0, 0])
})
