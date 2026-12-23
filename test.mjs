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
  p.x = -4
  p.z = 2
  p.tent = campSite(p)
  assert(p.tent)
  const login = spawn(JSON.parse(JSON.stringify(p.tent)))
  p.x = 499
  p.z = 300
  assert(tick(p, 200, true))
  assert.equal(p.x, -4)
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
    // The lakebed here is shallower than one 2 m dive, so the swimmer reports reaching it.
    assert(dive.self.atBottom && dive.self.floorDepth > 0)
    assert(Math.abs(dive.self.depth - dive.self.floorDepth) < 1e-6)
    assert.equal(dive.senses.water.toward, 'here')
    assert(!(await post('surface')).self.under)
    proc.kill()
    await once(proc, 'exit')
    await boot()
    let back = await post('join')
    assert.equal(back.self.z, 0)
    assert.equal(back.self.tent.z, -2.5)
    assert((await post('jump')).self.airborne)
    const bump = await post('walk', { east: -9.75, north: 5.55 })
    assert.equal(bump.result, 'Trunk in path')
    assert(bump.moved.covered < bump.moved.requested)
    assert.equal(bump.moved.requested, Math.round(Math.hypot(9.75, 5.55) * 100) / 100)
    assert(bump.self.x > -6.5 && bump.self.z > -3.7)
    assert(Math.hypot(bump.self.x + 6.5, bump.self.z + 3.7) > 0.52)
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

import { stand } from './src/forest.js'
import { travel, cameraLimit, shoulders, tentFits } from './src/contact.js'
import { renderRatio } from './src/settings.js'

test('A planted fir stops a direct sprint or jump, but allows sliding and backing away', () => {
  const tree = stand(-1, -1).find((t) => t.x === -6.5)
  const stop = tree.x + tree.radius + shoulders
  for (const airborne of [true, false]) {
    const p = { x: -4, z: tree.z, y: tree.y + 1.6, airborne }
    assert(travel(p, -12, 0).blocked)
    assert(p.x >= stop && p.x - stop < 1e-5)
    for (let i = 0; i < 20; i++) assert(travel(p, -0.9, 0).distance < 1e-5)
    assert(travel(p, 1, 0).distance > 0.5)
  }
  const p = { x: -4, z: tree.z + 0.25 }
  assert(travel(p, -4, 0).blocked)
  assert(p.z > tree.z + 0.5 && p.x < tree.x)
  assert(Math.hypot(p.x - tree.x, p.z - tree.z) >= tree.radius + shoulders)
  const fraction = cameraLimit(-4, tree.z, -4.35, 0)
  assert(fraction > 0 && fraction < 1)
  assert(-4 - 4.35 * fraction > tree.x + tree.radius)
  assert.equal(cameraLimit(-4, tree.z, 4.35, 0), 1)
})

test('A procedural trunk across a tile edge is solid from the adjacent tile', () => {
  const tree = stand(0, 0).find((t) => t.x < 0.5 && t.z > 80)
  const p = { x: tree.x - 1.5, z: tree.z }
  assert(p.x < 0)
  assert(travel(p, 4, 0).blocked)
  assert(p.x < 0 && Math.abs(tree.x - p.x - tree.radius - shoulders) < 1e-5)
})

test('Branches resist movement, thick grass yields to a jump, and plain paths stay clear', () => {
  const brush = travel({ x: -5.5, z: -3.7 }, 0.1, 0)
  assert(
    brush.slowed &&
      !brush.blocked &&
      brush.distance > 0.05 &&
      brush.distance < 0.09,
  )
  const grass = travel({ x: 16, z: 24 }, 0.1, 0)
  assert(grass.slowed && grass.distance > 0.08 && grass.distance < 0.1)
  assert.equal(
    travel({ x: 16, z: 24, airborne: true, y: height(16, 24) + 1 }, 0.1, 0)
      .distance,
    0.1,
  )
  assert.equal(travel({ x: 0, z: 0 }, 0, -1).distance, 1)
})

test('A tent cannot intersect a trunk. Old camps keep their records and spawn clear', () => {
  assert(!tentFits(-6, -0.5, 0))
  assert.equal(campSite({ x: -6, z: 2, yaw: 0 }), null)
  const legacy = Object.freeze({ x: -6.5, z: -6.2, yaw: 0 })
  const p = spawn(legacy)
  const d = Math.hypot(p.x + 6.5, p.z + 3.7)
  assert(d > 0.52 && d < 1)
  assert.deepEqual(spawn(legacy), p)
  assert.deepEqual(spawn({ x: -6, z: -0.5, yaw: 0 }), { x: -6, z: 2, yaw: 0 })
})

test('Desktop High allows native 1080p and 1440p, respecting scale and Light', () => {
  const high = preferences()
  assert.equal(renderRatio(1920, 1080, 1, false, high), 1)
  assert.equal(renderRatio(2560, 1440, 1, false, high), 1)
  assert.equal(renderRatio(3840, 2160, 1, false, high), 2 / 3)
  assert.equal(
    renderRatio(1920, 1080, 1, false, { ...high, resolution: 75 }),
    0.75,
  )
  assert.equal(
    renderRatio(1920, 1080, 1, false, preferences({}, false)),
    980 / 1920,
  )
})

import { senses, bearing, direction, flowing } from './src/senses.js'
test('A visiting Home can hear the creek at Willow Run and the lake from First Light', () => {
  assert.equal(direction(bearing(0, -1)), 'north')
  assert.equal(direction(bearing(1, 0)), 'east')
  assert.equal(direction(bearing(0, 1)), 'south')
  assert.equal(direction(bearing(-1, -1)), 'northwest')
  // The creek runs just east of the Willow Run lookout; the lake lies north of camp.
  const run = senses(63, 70)
  assert(run.water.flowing && run.water.toward === 'east' && run.water.distance <= 6)
  assert(run.hear.some((s) => s.startsWith('running water')))
  const camp = senses(0, 0)
  assert(!camp.water.flowing && camp.water.toward === 'north')
  assert(camp.water.distance > 2 && camp.water.distance <= 20)
  assert.equal(camp.sky, 'under firs')
  assert(!camp.hear.some((s) => s.includes('water')))
  // Out on the lake, the water is underfoot and still. High on Crown Peak, none is near.
  assert.deepEqual(senses(0, -24).water, { distance: 0, bearing: null, toward: 'here', flowing: false })
  assert.equal(senses(-93, -625).water, null)
  assert(senses(-93, -625).hear.includes('strong wind'))
  assert(!flowing(0, -24) && flowing(46, 0))
  // The same place always reports the same thing.
  assert.deepEqual(senses(63, 70), senses(63, 70))
})

import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
test('The walking tools take one Home to Willow Run and bring a friend beside it', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-tools-')
  const proc = start(process.execPath, ['server.mjs'], {
    env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' },
  })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const port = new URL(url).port
    const run = (profile, ...args) =>
      promisify(execFile)(process.execPath, args, {
        env: { ...process.env, PORT: port, FARWATER_PROFILE: tmp + '/' + profile },
      }).then((r) => r.stdout)
    await run('a.json', 'explore.mjs', 'Walker', 'join')
    await run('b.json', 'explore.mjs', 'Friend', 'join')
    const walked = await run('a.json', 'tools/walkto.mjs', 'Walker', '63', '70')
    assert.match(walked, /Arrived/)
    const end = JSON.parse(walked.trim().split('\n').at(-1))
    assert(Math.hypot(end.x - 63, end.z - 70) < 3)
    assert(end.senses.water.flowing)
    assert.match(await run('b.json', 'tools/follow.mjs', 'Friend', 'Walker'), /Beside Walker/)
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})
