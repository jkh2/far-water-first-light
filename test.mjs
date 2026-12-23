import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn, campSite, tick, drinkable } from './src/shared.js'
import { height, food, points } from './src/land.js'
import { spawn as start } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
test('Terrain and landmarks, water and food', () => {
  for (const [, x, z] of points) assert(height(x, z) > 0)
  assert(drinkable(0, -12))
  assert(!drinkable(0, 0))
  assert(!campSite({ x: 0, z: -25, yaw: 0 }))
  assert(food(-5, -5)[0].d === 0)
})
test('A move replaces camp and both death and re-entry return to the new site', () => {
  let p = { ...spawn(null), thirst: 10, hunger: 20 }
  p.tent = campSite(p)
  assert(p.tent)
  p.x = -6
  p.z = 2
  p.tent = campSite(p)
  assert(p.tent)
  const login = spawn(JSON.parse(JSON.stringify(p.tent)))
  p.x = 499
  p.z = 300
  assert(tick(p, 200, true))
  assert.equal(p.x, -6)
  assert.equal(p.z, 2)
  assert.equal(p.x, login.x)
  assert.equal(p.z, login.z)
  assert.equal(p.thirst, 100)
  p.hunger = 0.001
  assert(tick(p, 1, false))
})
test('Two agent homes and a human share movement, speech and distinct camps across restarts', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-')
  let proc, url
  async function boot() {
    proc = start(process.execPath, ['server.mjs'], {
      env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' },
    })
    url = (await once(proc.stdout, 'data'))[0]
      .toString()
      .trim()
      .split(' ')
      .at(-1)
  }
  const post = async (action, more = {}, path = 'agent') => {
    let res = await fetch(url + '/trail/' + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action, key: 'testing-resident-01', ...more }),
    })
    assert(res.ok)
    return res.json()
  }
  try {
    await boot()
    await post('join', { name: 'Tester' })
    assert.equal((await post('camp')).result, 'Camp saved')
    await post('walk', { east: 4 })
    await post('say', { text: 'By the lake' })
    let second = await post('join', {
      name: 'Guest',
      key: 'testing-resident-02',
    })
    assert.equal(second.others[0].say.text, 'By the lake')
    assert.equal(second.self.tent, null)
    let human = await post(
      'sync',
      { x: 0, z: 1, yaw: 0, id: 'guest', name: 'Guest' },
      'sync',
    )
    assert.equal(human.length, 3)
    assert.equal(human[0].x, 4)
    assert((await post('look')).others.some((p) => p.kind === 'Human'))
    await post('walk', { north: 12 })
    assert.equal((await post('drink')).result, 'Drank')
    await post('walk', { north: 12 })
    const dive = await post('dive')
    assert(dive.self.under && dive.self.swimming)
    assert(!(await post('surface')).self.under)
    proc.kill()
    await once(proc, 'exit')
    await boot()
    let back = await post('join')
    assert.equal(back.self.z, 0)
    assert.equal(back.self.tent.z, -2.5)
    assert((await post('jump')).self.airborne)
  } finally {
    proc?.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { attachLook } from './src/look.js'
test('Walk to look without a held button, release, resume, touch and locked input', () => {
  const doc = new EventTarget()
  const view = new EventTarget()
  view.ownerDocument = doc
  view.setPointerCapture = () => {}
  let turns = []
  const controls = attachLook(
    view,
    (x, y) => turns.push([x, y]),
    () => {},
  )
  const dispatch = (to, type, args = {}) =>
    to.dispatchEvent(Object.assign(new Event(type), args))
  const motion = () =>
    dispatch(doc, 'mousemove', { movementX: 5, movementY: -3, buttons: 0 })
  view.requestPointerLock = () => {
    doc.pointerLockElement = view
    dispatch(doc, 'pointerlockchange')
  }
  doc.exitPointerLock = () => {
    doc.pointerLockElement = null
    dispatch(doc, 'pointerlockchange')
  }
  motion()
  controls.key('w')
  motion()
  assert.deepEqual(turns, [[5, -3]])
  doc.exitPointerLock()
  controls.key('a')
  motion()
  assert.equal(turns.length, 1)
  dispatch(view, 'pointerdown', { pointerType: 'mouse', button: 0 })
  motion()
  assert.equal(turns.length, 2)
  controls.release()
  assert.equal(doc.pointerLockElement, null)
  const touch = { pointerType: 'touch', pointerId: 7, clientX: 5, clientY: 9 }
  dispatch(view, 'pointerdown', touch)
  dispatch(view, 'pointermove', { ...touch, clientX: 9, clientY: 6 })
  dispatch(view, 'lostpointercapture', touch)
  dispatch(view, 'pointermove', touch)
  assert.deepEqual(turns, [
    [5, -3],
    [5, -3],
    [4, -3],
  ])
})

import {
  resetMotion,
  stepMotion,
  breathSeconds,
  floatLevel,
} from './src/motion.js'
import { streamMeadow, meadowWindow, span } from './src/meadow.js'
test('Jump has one impulse, a summit, a landing and a water entry', () => {
  const p = {}
  resetMotion(p, 1)
  stepMotion(p, 1, 0.1, { jump: true })
  assert.ok(p.airborne && p.y > 1)
  const v = p.vy
  stepMotion(p, 1, 0.1, { jump: true })
  assert.ok(p.vy < v)
  stepMotion(p, 1, 0.3)
  assert.ok(p.y > 2 && p.vy < 0)
  stepMotion(p, 1, 0.6)
  assert.equal(p.y, 1)
  assert(!p.airborne)
  stepMotion(p, 1, 0.2, { jump: true })
  stepMotion(p, -8, 1.5)
  assert.equal(p.y, floatLevel)
  assert(p.swimming && !p.under)
})
test('Diving, buoyancy, surfacing, breath recovery, shallow exit and drowning', () => {
  const p = {}
  resetMotion(p, -8)
  stepMotion(p, -8, 1, { down: true })
  assert(p.under && p.air < breathSeconds)
  const y = p.y
  stepMotion(p, -8, 4)
  assert.equal(p.y, y)
  stepMotion(p, -8, 5, { down: true })
  assert.equal(p.y, -8)
  stepMotion(p, -8, 2, { up: true })
  assert(!p.under && p.swimming)
  stepMotion(p, -8, 4)
  assert.equal(p.air, breathSeconds)
  stepMotion(p, -1, 1, { down: true })
  assert(!p.under && !p.swimming)
  stepMotion(p, -8, 1, { down: true })
  assert(stepMotion(p, -8, 30))
  resetMotion(p, 2)
  assert.equal(p.air, breathSeconds)
  assert(!p.under && !p.airborne)
})
test('Crossing the old 13 m boundary keeps nearby flowers and releases distant cells', () => {
  const live = new Set()
  let n = 0
  const stream = streamMeadow(
    (opts) => {
      let m = { ...opts, serial: n++ }
      live.add(m)
      return m
    },
    (m) => live.delete(m),
  )
  stream(0, 0, true)
  const first = [...live].find((m) => m.i === 0 && m.j === 0 && m.layer === 1)
  stream(14, 0, true)
  assert(live.has(first))
  for (let i = -100; i < 100; i++) {
    const x = i * span
    const a = meadowWindow(x - 0.01, 0),
      b = meadowWindow(x + 0.01, 0)
    for (const [id, p] of b) if (!a.has(id)) assert(p.margin > 5)
  }
  stream(180, 0, true)
  assert(!live.has(first))
  assert.equal(live.size, meadowWindow(180, 0).size)
})

import { settingsKey, preferences, lookDelta } from './src/settings.js'
test('Comfort controls persist, scale motion, invert pitch, and reset without touching camps', () => {
  const settings = preferences({
    fov: 85,
    sensitivity: 50,
    resolution: 75,
    invert: true,
    high: false,
  })
  assert.deepEqual(preferences(JSON.parse(JSON.stringify(settings))), settings)
  assert.deepEqual(lookDelta(100, 100, settings), [-0.25, 0.2])
  assert.deepEqual(lookDelta(100, 100, preferences()), [-0.5, -0.4])
  assert.equal(preferences(null, false).high, false)
  assert.equal(preferences({ resolution: 2 }).resolution, 50)
  assert.equal(preferences({ fov: 999 }).fov, 100)
  assert.notEqual(settingsKey, 'farwater.1')
})
