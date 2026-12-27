// A light on each wingtip after dark, so friends can find each other in the sky.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { wear, lamps, lampSize, lampReach } from './src/sail.js'
import { lightLanterns } from './src/glow.js'
const wing = { up: true, bank: 0, head: 0, v: 11 },
  at = { x: 0, y: 100, z: 0, yaw: 0 },
  spots = (who) => who.sail.lamps.map((l) => l.getWorldPosition(new T.Vector3()))
test('Red to the pilot’s left and green to the right, whichever way they fly', () => {
  assert.deepEqual(lamps.map((l) => l.side), [-1, 1])
  const [red, green] = lamps.map((l) => new T.Color(l.color))
  assert(red.r > 3 * red.g && green.g > 3 * green.r)
  for (const head of [0, 1, Math.PI, -2]) {
    const scene = new T.Scene(),
      who = {}
    wear(scene, who, { ...wing, head }, at)
    scene.updateMatrixWorld(true)
    const [left, right] = spots(who),
      // Forward is (-sin, -cos), so the right hand is (cos, -sin).
      along = (p) => p.x * Math.cos(head) - p.z * Math.sin(head)
    assert(along(left) < -4 && along(right) > 4, `heading ${head}`)
  }
})
test('Lit at night, dark by day, and they go when the wing does', () => {
  const scene = new T.Scene(),
    who = {}
  lightLanterns({ night: 1, dusk: 0 })
  wear(scene, who, wing, at)
  assert(who.sail.lamps.every((l) => l.visible))
  lightLanterns({ night: 0, dusk: 0 })
  wear(scene, who, wing, at)
  assert(who.sail.lamps.every((l) => !l.visible))
  wear(scene, who, null, at)
  assert.equal(scene.children.length, 0)
})
test('Still a point of light across the valley, and gone gently far beyond it', () => {
  assert.equal(lampSize(8), lampSize(20))
  // The same size on screen at 200 m as at 800 m.
  assert(Math.abs(lampSize(200) / 200 - lampSize(800) / 800) < 1e-9)
  assert.equal(lampReach(800), 1)
  assert(lampReach(1350) > 0.4 && lampReach(1350) < 0.6)
  assert.equal(lampReach(2000), 0)
})
