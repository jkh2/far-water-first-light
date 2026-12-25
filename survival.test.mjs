// What Astra found on Christmas morning, kept found.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { survive } from './src/survival.js'
const you = (more) => ({ x: 0, z: 0, health: 80, thirst: 50, hunger: 50, warmth: 60, cooties: 3, washed: 0, sore: 0, light: 'torch', lightUntil: 1e6, ...more })
const cold = { ground: 400, wet: false, night: 1, fire: false, roof: false, thieves: [{ eyes: 'yellow', x: 1, z: 0 }] }
const run = (me, around, paused) => {
  let died = ''
  for (let i = 0; i < 100; i++) died ||= survive(me, 0.1, around, paused).died
  return died
}
test('With the guide open nothing wears on you: not cold, cooties, thieves or wounds', () => {
  for (const around of [cold, { ...cold, wet: true }]) {
    const me = you(), before = structuredClone(me)
    assert.equal(run(me, around, true), '')
    assert.deepEqual(me, before)
  }
})
test('Close it and they all do again', () => {
  const me = you()
  run(me, cold, false)
  assert(me.warmth < 60 && me.thirst < 50 && me.hunger < 50 && me.lightUntil < 1e6)
  const dying = you({ health: 0.01, thirst: 0, hunger: 0, warmth: 0 })
  assert(run(dying, cold, false))
})
test('Everything that moves can wake a renderer that skips still frames', () => {
  const view = readFileSync(new URL('./src/view.js', import.meta.url), 'utf8').replace(/\r/g, ''),
    signature = view.slice(view.indexOf('let signature = ['), view.indexOf("].join('|')")),
    moving = [...view.matchAll(/^const (\w+) = attach(Herd|Small|Ducks|Fish|Dogs|Oogles|Beasts|Radio|Woods)\(/gm)].map((m) => m[1])
  assert(moving.length === 9, moving.join())
  for (const name of moving) assert(signature.includes(`${name}.stamp`), name)
  assert(/soft &&\s+!shutter &&/.test(view), 'a photo never waits for something to move')
})
