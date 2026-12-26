import { mended } from './src/health.js'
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
  assert(tick(p, 2000, true))
  assert.equal(p.thirst, 0)
  assert.equal(p.x, 499, 'thirst alone does not move you')
  Object.assign(p, spawn(p.tent), mended())
  assert.equal(p.x, -4)
  assert.equal(p.z, 2)
  assert.equal(p.x, login.x)
  assert.equal(p.z, login.z)
  assert.equal(p.thirst, 100)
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
      { x: 0, z: 1, yaw: 0, id: 'guest', name: 'Guest', builder: 'guest-browser-01' },
      'sync',
    )
    human = human.players
    assert.equal(human.length, 3)
    assert.equal(human[0].x, 4)
    assert((await post('look')).others.some((p) => p.kind === 'Human'))
    await post('walk', { north: 12 })
    assert.equal((await post('drink')).result, 'Drank, and filled your canteen')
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

import { settingsKey, preferences, lookDelta, loudOf } from './src/settings.js'
test('Danger is opt-in: nobody is hunted until they have been asked and said yes', () => {
  for (const v of [undefined, null, {}, { gentle: false }, { asked: true }, { asked: 'yes', gentle: false }, { asked: true, gentle: true }]) assert.equal(preferences(v).gentle, true, JSON.stringify(v))
  assert.equal(preferences({ asked: true, gentle: false }).gentle, false)
})
test('Comfort controls persist, scale motion, invert pitch, and reset without touching camps', () => {
  const settings = preferences({
    fov: 85,
    sensitivity: 50,
    resolution: 75,
    sound: { wind: 0, radio: 140, animals: 900, voices: 'loud' },
    invert: true,
    high: false,
  })
  assert.deepEqual(settings.sound, { all: 100, wind: 0, streams: 25, animals: 150, hearth: 25, radio: 140, music: 60, voices: 100 })
  assert.equal(loudOf(settings, 'wind'), 0)
  assert.equal(loudOf(settings, 'voices'), 1)
  assert.deepEqual(preferences().sound, { all: 100, wind: 25, streams: 25, animals: 100, hearth: 25, radio: 100, music: 60, voices: 100 })
  for (const k of ['wind', 'streams', 'animals', 'hearth', 'radio', 'music', 'voices']) assert.equal(loudOf(preferences({ sound: { all: 0 } }), k), 0, 'one knob for everything')
  assert(loudOf(preferences({ sound: { wind: 50 } }), 'wind') < 0.5)
  assert.deepEqual(preferences({ fov: 70 }).sound, preferences().sound, 'older saves start where new ones do')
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

import { callsBetween, lately, callers, ridges, carries } from './src/wild.js'
import * as voices from './src/voices.js'
import { elapsedAt } from './src/clock.js'
test('Everyone in a room hears the same calls, at the hours they belong to', () => {
  const night = callsBetween(dayMs, dayMs * 2, 0, 0)
  for (const kind of ['wolf', 'owl', 'thrush']) assert(night.some((c) => c.kind === kind), 'no ' + kind + ' at First Light')
  // Listening in small sips hears exactly what one long listen does.
  const sips = []
  for (let t = dayMs; t < dayMs * 2; t += 7001) sips.push(...callsBetween(t, Math.min(dayMs * 2, t + 7001), 0, 0))
  assert.deepEqual(sips.map((c) => c.id), night.map((c) => c.id))
  // A friend across camp hears the same wolves from the same places.
  const wolves = (list) => list.filter((c) => c.kind === 'wolf').map((c) => [c.id, c.at, c.x, c.z])
  assert.deepEqual(wolves(callsBetween(dayMs, dayMs * 2, 60, 70)), wolves(night))
  assert(wolves(night).length < 45)
  // A pack joins in on some nights, and never talks over a lone wolf.
  const many = callsBetween(0, dayMs * 6, 0, 0).filter((c) => c.kind === 'pack' || c.kind === 'wolf')
  const packs = many.filter((c) => c.kind === 'pack')
  assert(packs.length >= 6 && packs.length < 40, packs.length + ' packs')
  for (let i = 0; i < many.length - 1; i++) assert(many[i + 1].at - many[i].at >= callers[many[i].kind].long * 1000, many[i].id + ' is interrupted')
  for (const c of night) {
    const { hour } = worldTime(c.at)
    if (c.kind === 'owl') assert(hour >= 19 || hour < 5.5)
    if (c.kind === 'wolf') assert(hour >= 18.5 || hour < 6.75)
  }
  assert(!callsBetween(dayMs + 3 * 750000, dayMs + 8 * 750000, 0, 0).length, 'midday should be quiet')
})
test('Wolves are heard from far off, never beside anyone, and take turns', () => {
  for (const [x, z] of ridges) assert(Math.hypot(x, z) > 600)
  const all = callsBetween(0, dayMs * 12, 0, 0).filter((c) => c.kind === 'wolf')
  for (let i = 1; i < all.length; i++) assert(all[i].at - all[i - 1].at > callers.wolf.long * 1000)
  const c = all[0]
  assert(!callsBetween(c.at - 1, c.at, c.x + 50, c.z).length, 'the ridge goes quiet when you come close')
  assert.equal(carries('wolf', 100), 0)
  assert(carries('wolf', 700) > carries('wolf', 1500))
  assert.equal(carries('wolf', 5000), 0)
})
test('A Home is told in words what a person would have heard', () => {
  const c = callsBetween(dayMs, dayMs * 2, 0, 0).find((c) => c.kind === 'wolf')
  const told = lately(c.at + 20000, 0, 0).find((w) => w.secondsAgo === 20)
  assert.equal(told.heard, 'a wolf howling')
  assert.equal(told.from, 'far away')
  assert.equal(told.toward, direction(bearing(c.x, c.z)))
  assert(!lately(c.at + 95000, 0, 0).some((w) => w.secondsAgo >= 90))
  assert.equal(Math.round(elapsedAt(worldTime(c.at))), Math.round(c.at))
})
test('Every voice is a whole sound: finite, audible, and silent at its edges', () => {
  let s = 9
  const r = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296
  for (const name of ['wolf', 'owl', 'thrush', 'creek', 'lapping']) {
    const d = voices[name](22050, r)
    let most = 0
    for (const v of d) {
      assert(Number.isFinite(v), name)
      most = Math.max(most, Math.abs(v))
    }
    assert(most > 0.7 && most <= 1, name + ' peaks at ' + most)
    // A loop has no edges, so its end must meet its beginning without a jump.
    if (name === 'creek' || name === 'lapping') assert(Math.abs(d[0] - d.at(-1)) < 0.25, name + ' clicks')
    else assert(Math.abs(d[0]) < 0.02 && Math.abs(d.at(-1)) < 0.02, name + ' clicks')
  }
})
import { onLoch } from './src/land.js'
test('Loch Sentinel is one lake, and no other water borrows its name', () => {
  // Follow the water outward from the middle, 8 m at a time.
  const reached = new Set(), next = [[-50, 31]]
  while (next.length) {
    const [i, j] = next.pop(), k = i + ',' + j
    if (reached.has(k) || height(i * 8, j * 8) >= 0) continue
    reached.add(k)
    assert(onLoch(i * 8, j * 8), 'unnamed water at ' + k)
    next.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1])
  }
  assert(reached.size > 8000)
  let named = 0
  for (let i = -200; i <= 60; i++)
    for (let j = -60; j <= 110; j++) if (onLoch(i * 8, j * 8)) named++
  assert(Math.abs(named - reached.size) <= reached.size * 0.002, named + ' named, ' + reached.size + ' reached')
  for (const [x, z] of [[0, -24], [-110, -120], [46, 0], [-117, 129]]) assert(!onLoch(x, z))
  // Someone standing on its near shore learns what they are looking at.
  const [, x, z] = points.find((p) => p[0] === 'Loch Sentinel')
  const { water } = senses(x, z)
  assert.equal(water.name, 'Loch Sentinel')
  assert(water.distance <= 40)
  assert.equal(senses(0, 0).water.name, undefined)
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

import {
  plan,
  change,
  target,
  barriers,
  floorAt,
  publicPlan,
} from './src/build.js'
test('The pier starts on shore, snaps level, protects tents and outlasts a visit', () => {
  const p = { x: 0, z: -6, yaw: 0 }
  const command = { ...target(p), kind: 'deck', side: 0 }
  assert.equal(command.z, -9)
  assert.match(
    plan([], command, { ...p, tent: { x: 0, z: -8, yaw: 0 } }).error,
    /tent/,
  )
  assert.match(plan([], { ...command, z: -12 }, { ...p, z: -9 }).error, /land/)
  assert(plan([], { ...command, x: 1 }, p).error)
  assert(plan([], { ...command, z: 0 }, { ...p, z: 0 }).error)
  const first = change([], command, p, [], 'a').list
  const pier = change(
    first,
    { ...command, z: -12 },
    { ...p, z: -9 },
    [],
    'b',
  ).list
  const end = change(
    pier,
    { ...command, z: -15 },
    { ...p, z: -12 },
    [],
    'b',
  ).list
  assert.equal(floorAt(JSON.parse(JSON.stringify(end)), 0, -15), first[0].y)
  assert(plan(end, command, p).error)
  const joined = change(end, { ...command, kind: 'rail' }, p, [], 'b').list
  assert(
    plan(
      joined,
      { ...command, kind: 'window', z: -12, side: 2 },
      { ...p, z: -9 },
    ).error,
  )
  assert(change(joined, { undo: true, undoId: first[0].id }, p, [], 'a').error)
  assert(change(joined, { undo: true, undoId: first[0].id }, p, [], 'b').error)
  assert(!('owner' in publicPlan(joined, 'b')[0]))
})
test('Open doorways permit walking. Side walls, windows and the railing stop movement.', () => {
  const a = { x: 0, z: -9, kind: 'doorway', side: 2, y: 1.4 }
  const walls = barriers([
    a,
    { ...a, kind: 'rail', side: 0 },
    { ...a, kind: 'window', side: 1 },
    { ...a, kind: 'wall', side: 3 },
  ])
  const p = { x: 0, z: -6 }
  assert(!travel(p, 0, -3, walls).blocked)
  assert(travel(p, 0, -4, walls).wall)
  assert(p.z > -10.5)
  for (const sign of [-1, 1]) {
    const q = { x: 0, z: -9 }
    assert(travel(q, sign * 9, 0, walls).blocked)
    assert(Math.abs(q.x) < 1.5)
  }
  assert(cameraLimit(0, -9, 0, -4, walls) < 0.4)
})
test('A Home and a browser build together, retain ownership and reload after restart', async () => {
  const dir = mkdtempSync(tmpdir() + '/village-')
  let proc, base
  const env = {
    ...process.env,
    CAMP_FILE: dir + '/camp',
    FARWATER_PROFILE: dir + '/walker',
    // Raised here from bare ground, as this test always has.
    FARWATER_WELCOME: 'off',
    PORT: '0',
  }
  async function open() {
    proc = start(process.execPath, ['server.mjs'], { env })
    base = (await once(proc.stdout, 'data'))[0]
      .toString()
      .trim()
      .split(' ')
      .at(-1)
  }
  const cli = async (...args) =>
    JSON.parse(
      (
        await promisify(execFile)(
          process.execPath,
          ['explore.mjs', 'Walker', ...args],
          { env: { ...env, PORT: new URL(base).port } },
        )
      ).stdout,
    )
  const visitor = async (command) => {
    const res = await fetch(base + '/trail/' + (command ? 'build' : 'sync'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 'visitor',
        builder: 'test-builder-99',
        x: 0,
        z: -6,
        yaw: 0,
        command,
      }),
    })
    assert(res.ok)
    return res.json()
  }
  try {
    await open()
    await cli('join')
    await cli('camp')
    await cli('walk', '0', '6')
    const pre = await cli('preview', 'deck', '0', '-9')
    assert.equal(pre.result, 'Ready to build')
    assert.equal(pre.nearbyPieces.length, 0)
    const deck = await cli('build', 'deck', '0', '-9')
    assert.equal(deck.result, 'Cedar deck placed')
    const human = await visitor({ x: 0, z: -9, kind: 'rail', side: 0 })
    assert.equal(human.result, 'Lantern rail placed')
    assert.deepEqual(
      human.site.pieces.map((p) => p.mine),
      [false, true],
    )
    assert(!JSON.stringify(human).includes('test-builder-99'))
    assert.match((await cli('undo', deck.undoId)).result, /depends/)
    const stop = await cli('walk', '0', '8')
    assert.equal(stop.result, 'Wall in path')
    assert.equal(stop.senses.shelter, 'on an open cedar deck')
    proc.kill()
    await once(proc, 'exit')
    await open()
    const after = await cli('join')
    assert(after.senses.hear.length)
    assert.deepEqual(
      after.nearbyPieces.map((p) => p.mine),
      [true, false],
    )
    assert.equal((await visitor()).site.pieces.length, 2)
    const undone = await visitor({
      undo: true,
      undoId: human.site.pieces[1].id,
    })
    assert.equal(undone.site.pieces.length, 1)
    assert.equal((await cli('walk', '0', '6')).result, 'Moved')
    assert.equal(
      (await cli('build', 'rail', '0', '-9', 'north')).result,
      'Lantern rail placed',
    )
  } finally {
    proc?.kill()
    rmSync(dir, { recursive: true, force: true })
  }
})

test('Browser workshop places all seven models, persists them locally and restores them for undo', async () => {
  const { Scene } = await import('three')
  const { workshop } = await import('./src/workshop.js')
  const elements = new Map(),
    data = new Map()
  const node = () => ({
    children: [],
    classList: { toggle() {} },
    setAttribute() {},
    append(child) {
      this.children.push(child)
    },
    querySelectorAll() {
      return []
    },
  })
  const doc = {
    createElement: node,
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, node())
      return elements.get(id)
    },
  }
  const old = ['document', 'localStorage', 'window'].map((k) => [
    k,
    Object.getOwnPropertyDescriptor(globalThis, k),
  ])
  try {
    Object.defineProperties(globalThis, {
      window: { value: { addEventListener() {} }, configurable: true },
      document: { value: doc, configurable: true },
      localStorage: {
        value: {
          setItem: (k, v) => data.set(k, v),
          getItem: (k) => data.get(k),
        },
        configurable: true,
      },
    })
    const p = { x: 3, z: -6, yaw: 0 }
    const open = (scene) => {
      const kit = workshop(
        scene,
        p,
        'Test',
        () => [],
        () => {},
      )
      kit.start(false)
      kit.keyDown('b')
      return kit
    }
    const scene = new Scene(),
      kit = open(scene)
    for (const k of '1f5fr2fr4fr3f6f7') {
      kit.keyDown(k)
      await new Promise((resolve) => setImmediate(resolve))
    }
    doc.getElementById('words').value = 'Rest here'
    p.z = -5.2
    kit.keyDown('f')
    await new Promise((resolve) => setImmediate(resolve))
    kit.keyDown('b')
    // The welcome camp stands beside whatever this visitor builds.
    assert.equal(kit.pieces.length, withWelcome([]).length + 7)
    assert.equal(kit.pieces.filter((a) => a.mine).length, 7)
    assert(!data.get('farwater.structures.1').includes('welcomed and loved'))
    assert.equal(kit.pieces.at(-1).text, 'Rest here')
    assert.equal(scene.children.length, withWelcome([]).length + 7)
    for (const m of scene.children) {
      m.computeBoundingBox()
      assert(Number.isFinite(m.boundingBox.max.y) && m.count >= 3)
    }
    const other = open(new Scene())
    assert.deepEqual(other.pieces, kit.pieces)
    other.keyDown('z')
    await new Promise((resolve) => setImmediate(resolve))
    assert.equal(other.pieces.length, withWelcome([]).length + 6)
  } finally {
    for (const [k, d] of old)
      if (d) Object.defineProperty(globalThis, k, d)
      else delete globalThis[k]
  }
})

import { dayMs, worldTime, clockLabel, skyClock, sunlight, skyView } from './src/clock.js'
import { writeFileSync, readFileSync } from 'node:fs'

test('A new basin opens in morning light and crosses midnight exactly once', () => {
  assert.equal(clockLabel(worldTime(0)), 'Day 1 · 07:15 · morning')
  assert.deepEqual(worldTime(-100), worldTime(0))
  assert.equal(clockLabel(worldTime(dayMs)), 'Day 2 · 07:15 · morning · full moon tonight')
  const at = hour => worldTime((hour - 7.25) * dayMs / 24)
  assert.equal(clockLabel(at(24)), 'Day 2 · 00:00 · night · waxing gibbous')
  assert.equal(clockLabel(at(24 - 1/3600)), 'Day 1 · 23:59 · night · waxing gibbous')
  assert.deepEqual([11,14,17,19,29,31].map(h=>at(h).phase),
    ['midday','afternoon','dusk','night','dawn','morning'])
  assert(sunlight(7).x > 0 && sunlight(17).x < 0)
  assert.equal(sunlight(12).night,0)
  assert.equal(sunlight(0).night,1)
  for (let m=0;m<1440;m++) {
    const a = sunlight(m/60), b = sunlight((m+1)%1440/60)
    for (const k in a) assert(Math.abs(a[k]-b[k])<.03)
  }
})

test('Two clocks with different local dates agree, coast offline and resync on wake', () => {
  let wall = 600, mono = 100
  const a = skyClock(0, () => wall, () => mono)
  const b = skyClock(0, () => wall + 9000000, () => mono + 5000)
  assert.notDeepEqual(a.read(), b.read())
  a.sample(dayMs-50,0)
  b.sample(dayMs-10,5080)
  assert.deepEqual(a.read(),worldTime(dayMs))
  wall += 90000000
  mono += 25000
  b.sample(NaN,0)
  b.sample(1,1)
  assert.deepEqual(a.read(), b.read())
  assert.deepEqual(a.read(),worldTime(dayMs+25000))
  a.sample(dayMs*2,mono)
  assert.deepEqual(a.read(),worldTime(dayMs*2))
})

test('A room shares a dusk across browser sync, Home visits and a host restart', async () => {
  const dir = mkdtempSync(tmpdir() + '/farwater-sky-')
  const db = dir + '/camp'
  const epoch = Date.now() - (17.5 - 7.25) * dayMs / 24
  writeFileSync(db + '.day', String(epoch))
  try {
    for(let i=0;i<2;i++){
      const host = start(process.execPath,['server.mjs'],{env:{...process.env,PORT:'0',CAMP_FILE:db}})
      try {
        const url = (await once(host.stdout,'data'))[0].toString().trim().split(' ').at(-1)
        const info = await (await fetch(url+'/trail/info')).json()
        const post = async (path, body) => {
          const res = await fetch(url+'/trail/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
          assert.ok(res.ok)
          return res.json()
        }
        const browser = await post('sync',{x:0,z:0,yaw:0,name:'Test',id:'guest',builder:'test-clock-001',elapsedMs:0})
        const home = await post('agent',{name:'Home',action:'join',key:'test-visitor-001'})
        assert.ok(browser.elapsedMs>=info.elapsedMs)
        const time = worldTime(browser.elapsedMs)
        assert.equal(time.phase,'dusk')
        assert.equal(home.senses.time.phase,time.phase)
        assert.ok(Math.abs(home.senses.time.hour-time.hour) < .01)
        assert.equal(readFileSync(db+'.day','utf8'),String(epoch))
      } finally {
        host.kill()
        await once(host,'exit')
      }
    }
  } finally { rmSync(dir,{recursive:true,force:true}) }
})

test('A lighting preview leaves the room time and clouds alone', () => {
  const time = Object.freeze(worldTime((23-7.25)*dayMs/24))
  const live = skyView(time)
  assert.equal(live.night, 1)
  for(const preview of [1,2]) {
    const light = skyView(time, preview)
    assert.equal(light.night, 0)
    assert.equal(light.drift, live.drift)
    assert.equal(time.phase,'night')
  }
  assert.deepEqual(live, skyView(time))
  assert(Math.abs(skyView(worldTime(dayMs)).drift - 7.1) < 1e-6)
})

import { seat } from './src/shared.js'
test('A dry porch over water is a seat, and leaning never crosses a wall', () => {
  const p = { x: 0, z: -15, yaw: 1 }
  assert(height(p.x, p.z) < 0)
  assert.equal(seat(p), null)
  const pieces = [{ ...p, kind: 'deck', y: 1.4 }]
  assert.deepEqual(seat(p, pieces), { x: 0, z: -15, sit: 1, against: false })
  assert.equal(seat({ ...p, airborne: true }, pieces), null)
  const fir = { x: 7.2, z: -2.6, yaw: 0 }
  assert(seat(fir).against)
  const wall = { x: 7.2, z: -3.24, w: 1.5, d: 0.09 }
  assert.equal(seat(fir, [], [wall]).z, fir.z)
})

test('A Home can wait under a roof over the lake and stand up again', async () => {
  const dir = mkdtempSync(tmpdir() + '/farwater-pier-')
  const host = start(process.execPath, ['server.mjs'], {
    env: { ...process.env, PORT: '0', FARWATER_WELCOME: 'off', CAMP_FILE: dir + '/camp' },
  })
  try {
    const url = (await once(host.stdout, 'data'))[0]
      .toString().trim().split(' ').at(-1)
    async function act(action, data = {}) {
      const response = await fetch(url + '/trail/agent', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action, key: 'test-porch-001', ...data }),
      })
      assert(response.ok)
      return response.json()
    }
    await act('join')
    await act('walk', { north: 6 })
    for (const z of [-9, -12, -15]) {
      const deck = await act('build', { piece: { kind: 'deck', x: 0, z, side: 0 } })
      assert.equal(deck.result, 'Cedar deck placed')
      await act('walk', { north: 3 })
    }
    await act('build', { piece: { kind: 'roof', x: 0, z: -15, side: 0 } })
    const seated = await act('sit')
    assert.equal(seated.senses.shelter, 'under a gable roof')
    assert(seated.self.seated && seated.self.y > 0 && height(seated.self.x, seated.self.z) < 0)
    assert((await act('look')).self.seated)
    assert.equal((await act('stand')).self.seated, false)
    await act('sit')
    assert.equal((await act('walk', { north: -1 })).self.seated, false)
  } finally {
    host.kill()
    rmSync(dir, { recursive: true, force: true })
  }
})

import { relief } from './src/relief.js'
import { lampLevel, seepAt } from './src/glow.js'
import { overGround } from './src/sight.js'
test('Neighbouring terrain tiles agree on height and slope where they meet', () => {
  // The mountain front across the lake, where low sun once drew bright seams.
  for (const [i, j, n] of [[-1, -5, 12], [0, -5, 20], [1, -4, 6]]) {
    const step = 96 / n,
      west = relief(i * 96, j * 96, step, n),
      east = relief((i + 1) * 96, j * 96, step, n)
    for (let b = 0; b <= n; b++) {
      const p = b * (n + 1) + n,
        q = b * (n + 1)
      assert.equal(west.ys[p], east.ys[q])
      for (let k = 0; k < 3; k++)
        assert(Math.abs(west.normals[3 * p + k] - east.normals[3 * q + k]) < 1e-9)
    }
    assert(west.normals.every((v, k) => k % 3 !== 1 || v > 0))
  }
})
test('Lanterns are dark at noon, waking at dusk and full at night', () => {
  assert.equal(lampLevel(sunlight(12)), 0)
  const dusk = lampLevel(sunlight(17.8))
  assert(dusk > 0.2 && dusk < 0.9, 'dusk ' + dusk)
  assert(lampLevel(sunlight(0)) > 0.98)
})
test('Lamplight seeps through trees but never through a hill', () => {
  const lamp = { x: 0, y: height(0, -3) + 2.2, z: -3 },
    eye = (x, z) => ({ x, y: height(x, z) + 1.7, z })
  assert(overGround(eye(0, 28), lamp))
  assert(!overGround(eye(-93, -625), { x: -93, y: height(-93, -900) + 2, z: -900 }))
  assert.equal(seepAt(3), 0)
  assert(seepAt(29) > 0.9)
  assert.equal(seepAt(95), 0)
})

import { detectRoom } from './src/room.js'
test('A static web visit can start without a host, including a missing trail endpoint', async () => {
  const samples = []
  const clock = { sample: ms => samples.push(ms) }
  for (const response of [new Response('missing', { status: 404 }),
    new Response('<html>fallback</html>'), Response.json({}), null]) {
    assert.equal(await detectRoom('https:', clock, async () => {
      if (!response) throw Error('offline')
      return response
    }), false)
  }
  assert.equal(await detectRoom('file:', clock), false)
  assert.deepEqual(samples, [])
  assert(await detectRoom('http:', clock, async path => {
    assert.equal(path, '/trail/info')
    return Response.json({ farwater: true, elapsedMs: 123 })
  }))
  assert.deepEqual(samples, [123])
})

import { attachTalk } from './src/talk.js'
test('T opens the chat line, Enter sends, Escape closes, and every t typed is only a letter', () => {
  const node = () => {
    const on = {}, names = new Set(), kids = []
    return { on, kids, children: kids, value: '', textContent: '', scrollTop: 0, scrollHeight: 0,
      classList: { add: (n) => names.add(n), remove: (n) => names.delete(n), has: (n) => names.has(n) },
      addEventListener: (k, f) => (on[k] = f), append: (...k) => kids.push(...k), focus() {}, blur() {} }
  }
  const [box, log, form, line, view] = Array.from({ length: 5 }, node), doc = node(), said = []
  view.ownerDocument = doc
  doc.pointerLockElement = null
  doc.createElement = node
  let held = 0
  const talk = attachTalk({ box, log, form, line, view, say: (s) => said.push(s), hold: () => held++ })
  const press = (key, more = {}) => {
    let stopped = false, prevented = false
    line.on.keydown({ key, stopPropagation: () => (stopped = true), preventDefault: () => (prevented = true), ...more })
    assert(stopped, 'the world never hears typing')
    return prevented
  }
  talk.open()
  assert(talk.active && box.classList.has('open') && held === 1)
  assert(!press('t') && talk.active, 'a sentence may start with T')
  assert(press('T', { repeat: true }) && talk.active, 'a held T writes nothing')
  line.value = 'wai'
  assert(!press('t') && talk.active)
  line.value = ' wait for me '
  form.onsubmit({ preventDefault() {} })
  assert.deepEqual(said, ['wait for me'])
  assert(!talk.active && line.value === '')
  talk.open()
  form.onsubmit({ preventDefault() {} })
  assert.equal(said.length, 1)
  talk.open()
  press('Escape')
  assert(!talk.active)
  talk.open()
  doc.on.pointerlockchange()
  assert(!talk.active, 'the browser took the first Escape')
  // If the line is open but lost the keys, T must win them back, not go dead.
  let focused = 0
  line.focus = () => focused++
  talk.open()
  talk.open()
  assert.equal(focused, 2)
  assert.equal(held, 5, 'and it only settles the body once')
})

import { wording, signsNear, change as alter, publicPlan as shown } from './src/build.js'
test('A sign is short plain words, keeps its maker and day, and only its maker takes it down', () => {
  assert.equal(wording('  You are\n\nwelcomed \u202e and\u0007 loved.  '), 'You are welcomed and loved.')
  const wren = { name: 'Wren', x: 0, z: -3, yaw: 0 }, at = { x: 0, z: -6, side: 0, kind: 'sign' }
  assert.equal(alter([], { ...at, text: ' \n ' }, wren, [], 'w').error, 'A sign needs a few words')
  const { list, error } = alter([], { ...at, text: 'You are welcomed and loved.', maker: 'Someone else' }, wren, [], 'w')
  assert.equal(error, undefined)
  assert.equal(list[0].maker, 'Wren')
  assert(Math.abs(Date.now() - list[0].made) < 5000)
  assert.equal(list[0].y, height(0, -6))
  assert(!('owner' in shown(list, 'other')[0]))
  assert.equal(alter(list, { ...at, text: 'Mine' }, wren, [], 'x').error, 'A signpost stands here')
  assert.equal(alter(list, { ...at, kind: 'deck' }, wren, [], 'x').error, 'A signpost stands here')
  assert.equal(alter(list, { undo: true, undoId: list[0].id }, wren, [], 'x').error, 'Nothing of yours to undo')
  assert.equal(alter(list, { undo: true, undoId: list[0].id }, wren, [], 'w').list.length, 0)
  // Wren's first sign lost its last two words when signs were cut to fit.
  const first = 'You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company.'
  assert.equal(alter([], { ...at, text: first }, wren, [], 'w').list[0].text, first)
  const long = alter([], { ...at, text: 'a'.repeat(241) }, wren, [], 'w')
  assert.equal(long.error, 'That is 241 characters. A sign holds 240')
  assert.equal(long.list, undefined)
  assert.equal(alter([], { ...at, z: -21, text: 'Hi' }, { ...wren, z: -18 }, [], 'w').error, 'Find dry ground or a deck')
  assert.equal(signsNear(list, 0, 2).length, 1)
  assert.equal(signsNear(list, 0, 20).length, 0)
})
test('A Home reads a sign without eyes, and the words survive a restart', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-sign-')
  let proc, url
  const boot = async () => {
    proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
    url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  }
  const run = (profile, ...args) =>
    promisify(execFile)(process.execPath, ['explore.mjs', ...args], {
      env: { ...process.env, PORT: new URL(url).port, FARWATER_PROFILE: tmp + '/' + profile },
    }).then((r) => JSON.parse(r.stdout))
  try {
    await boot()
    await run('w.json', 'Wren', 'join')
    await run('w.json', 'Wren', 'walk', '3', '3')
    const built = await run('w.json', 'Wren', 'build', 'sign', '3', '-6', 'north', 'Some', 'peaks', 'you', 'save', 'for', 'company.')
    assert.equal(built.result, 'Signpost placed')
    proc.kill()
    await once(proc, 'exit')
    await boot()
    const guest = await run('g.json', 'Guest', 'join')
    assert.equal(guest.senses.signs[0].maker, 'Wren')
    assert.match(guest.senses.signs[0].reads, /^You are welcomed and loved\..*Some peaks you save for company\./)
    assert.deepEqual(guest.senses.signs.slice(1), [
      { distance: 7, toward: 'northeast', x: 3, z: -6, reads: 'Some peaks you save for company.', maker: 'Wren', made: new Date().toLocaleDateString('en-CA') },
    ])
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { welcome, withWelcome, onlySaved } from './src/welcome.js'
test('Every copy opens with Wren’s porch and sign, which step aside for earlier builders', () => {
  assert.deepEqual(welcome.map((a) => a.kind), ['deck', 'rail', 'roof', 'fire', 'sign'])
  const sign = welcome.at(-1)
  assert.equal(sign.maker, 'Wren')
  assert(sign.text.includes('save for company.'))
  assert.deepEqual(onlySaved(withWelcome([])), [])
  // Nobody can take it down, and it never lands in anyone's save.
  const p = { name: 'New', x: 3, z: -6, yaw: 0 }
  assert.equal(alter(withWelcome([]), { undo: true, undoId: 'welcome-sign' }, p, [], 'home-x').error, 'Nothing of yours to undo')
  const built = alter(withWelcome([]), { kind: 'deck', x: 3, z: -9, side: 0 }, p, [], 'home-x').list
  assert.equal(onlySaved(built).length, 1)
  assert.equal(built.find((a) => a.x === 3).y, welcome[0].y)
  // A porch raised here before the camp shipped stays exactly as it was.
  const old = [{ kind: 'deck', x: 0, z: -9, side: 0, y: 2, owner: 'home-y', id: 'mine' }]
  assert.deepEqual(withWelcome(old).map((a) => a.id).filter((id) => !/pier|seat/.test(id)), ['welcome-fire', 'welcome-sign', 'mine'])
  const theirs = [{ kind: 'sign', x: 0, z: -6, side: 0, y: 1, text: 'Hi', owner: 'home-y', id: 'hi' }]
  assert.equal(withWelcome(theirs).filter((a) => a.kind === 'sign' && !/pier/.test(a.id)).length, 1)
  assert.match(alter([], { undo: true }, p, [], 'x').error, /undoId/)
})

import { passing } from './src/build.js'
test('A new arrival is shown the welcome, which then lets them be', () => {
  const memory = new Map(), camp = withWelcome([])
  const { x, z } = spawn(null)
  assert.equal(passing(memory, camp, x, z, 0)?.maker, 'Wren')
  assert.equal(passing(memory, camp, x, z, 13000)?.maker, 'Wren')
  assert.equal(passing(memory, camp, x, z, 15000), null)
  // Step up to it to read it again, or come back later.
  assert.equal(passing(memory, camp, 0, -4, 16000)?.maker, 'Wren')
  assert.equal(passing(memory, camp, 0, 40, 17000), null)
  assert.equal(passing(memory, camp, x, z, 18000)?.maker, 'Wren')
})

import { existsSync as there } from 'node:fs'
test('Seeing someone’s session does not let you be them, and no save holds a key', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-locks-'), save = tmp + '/save.json', key = 'an-older-home-0001', builder = 'an-older-browser-02'
  const env = process.env
  // Files as an earlier version wrote them, with the keys inside.
  writeFileSync(save, JSON.stringify([[key, { x: 3, z: 2, yaw: 0 }]]))
  writeFileSync(save + '.builds', JSON.stringify([
    { kind: 'deck', x: 3, z: -9, side: 0, y: 2, owner: 'home-' + key, id: 'old-deck' },
    { kind: 'rail', x: 3, z: -9, side: 0, y: 2, owner: 'visitor-' + builder, id: 'old-rail' },
  ]))
  let proc, url
  const boot = async () => {
    proc = start(process.execPath, ['server.mjs'], { env: { ...env, PORT: '0', CAMP_FILE: save } })
    url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  }
  const stop = async () => { proc.kill(); await once(proc, 'exit') }
  const post = (path, body) =>
    fetch(url + '/trail/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  try {
    await boot()
    // The upgrade keeps every tent and every maker.
    const home = await (await post('agent', { key, action: 'join' })).json()
    assert.deepEqual(home.self.tent, { x: 3, z: 2, yaw: 0 })
    assert.equal(home.undoId, 'old-deck')
    const me = { id: 'body-1', name: 'LumberDork', x: 1, z: 1, yaw: 0, builder }
    const site = (await (await post('sync', me)).json()).site
    assert.deepEqual(site.pieces.filter((a) => a.mine).map((a) => a.id), ['old-rail'])
    // A stranger can see the session. Using it gets them nowhere.
    const stranger = { ...me, x: 90, say: { text: 'I never said this', id: 's', when: Date.now() } }
    for (const other of ['a-strangers-browser', undefined]) {
      assert.equal((await post('sync', { ...stranger, builder: other })).status, 400)
      assert.equal((await post('build', { ...stranger, builder: other, command: { kind: 'sign', x: 0, z: 3, side: 0, text: 'x' } })).status, 400)
    }
    const seen = (await (await post('sync', { id: 'watcher', x: 2, z: 2, yaw: 0, builder: 'a-watching-browser' })).json()).players
    const lumber = seen.find((p) => p.name === 'LumberDork')
    assert.equal(lumber.x, 1)
    assert.equal(lumber.say, undefined)
    // Nothing on disk, and nothing said to a guest, contains a key.
    const files = ['', '.builds', '.wildlife', '.salt', '.day'].map((f) => save + f).filter(there)
    assert(files.length >= 4)
    for (const text of [...files.map((f) => readFileSync(f, 'utf8')), JSON.stringify(seen)])
      assert(!text.includes(key) && !text.includes(builder))
    // And it still holds after another restart.
    await stop()
    await boot()
    assert.deepEqual((await (await post('agent', { key, action: 'join' })).json()).self.tent, { x: 3, z: 2, yaw: 0 })
    assert.equal((await (await post('agent', { key: 'someone-else-0001', action: 'join' })).json()).self.tent, null)
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { bends, growing, ripeNear, pick, regrowMs, kinds } from './src/forage.js'
import { creek } from './src/land.js'
import { trunkBeside as trunkAt } from './src/contact.js'
test('A berry patch waits inside every bend of the creek, always in the same place', () => {
  assert(bends.length >= 4)
  for (const { z, side } of bends) {
    const patch = growing(creek(z), z, 30).filter((p) => p.kind === 'berries')
    assert(patch.length >= 4, 'bend at ' + z)
    // Inside the curve: the creek is farther toward that side just up and downstream.
    assert(side * (creek(z + 12) - creek(z)) > 0 && side * (creek(z - 12) - creek(z)) > 0)
  }
  assert.deepEqual(growing(63, 70, 60), growing(63, 70, 60))
  for (const p of growing(0, 60, 160)) {
    assert(p.y > 0.7 && !trunkAt(p.x, p.z, 0.5), p.id)
    assert(kinds[p.kind])
  }
  // A walk from camp finds food without the map.
  assert(growing(0, 0, 90).length >= 10)
})
test('What one person picks is gone for everyone until it grows back', async () => {
  const picked = new Map(), p = growing(63, 70, 60)[0]
  assert.equal(pick(picked, p.x + 5, p.z, 0), null)
  assert.equal(pick(picked, p.x, p.z, 0, p.id).id, p.id)
  assert.equal(pick(picked, p.x, p.z, 1000, p.id), null)
  assert.equal(pick(picked, p.x, p.z, regrowMs, p.id).id, p.id)
  const tmp = mkdtempSync(tmpdir() + '/farwater-forage-')
  // Two tents beside the same patch, one Home and one browser.
  const spot = growing(74, 46, 40).find((q) => q.kind === 'berries')
  const proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const post = async (path, body) => (await fetch(url + '/trail/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json()
    const me = { id: 'berry-body', name: 'Picker', x: spot.x, z: spot.z, y: spot.y, yaw: 0, builder: 'berry-browser-01' }
    const first = await post('pick', { ...me, plant: spot.id })
    assert.equal(first.plant, 'berries')
    assert.deepEqual(first.picked, [spot.id])
    assert.equal((await post('pick', { ...me, plant: spot.id })).plant, null)
    assert.equal((await post('pick', { ...me, x: 0, z: 0, plant: spot.id })).plant, null)
    const home = { key: 'berry-home-00001' }
    let r = await post('agent', { ...home, action: 'join' })
    for (let i = 0; i < 25 && Math.hypot(spot.x - r.self.x, spot.z - r.self.z) > 1.2; i++) {
      const dx = spot.x - r.self.x, dz = spot.z - r.self.z, d = Math.min(1, 9 / Math.hypot(dx, dz)), dodge = r.result === 'Trunk in path' ? 4 : 0
      r = await post('agent', { ...home, action: 'walk', east: dx * d + dodge, north: -dz * d })
    }
    const near = Math.hypot(spot.x - r.self.x, spot.z - r.self.z)
    assert(near < 1.9, 'arrived within ' + near)
    assert(r.forage.length > 0)
    assert(r.forage.every((f) => Math.hypot(f.x - spot.x, f.z - spot.z) > 0.2), 'the picked bush is not offered')
    const left = r.forage.length, ate = await post('agent', { ...home, action: 'eat' })
    if (r.forage[0].distance < 1.8) assert.match(ate.result, /^Ate /)
    assert(ate.forage.length <= left)
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { heatOf, looks, tend, lightMs, mostMs, emberMs } from './src/hearth.js'
import { seat as settle } from './src/shared.js'
import { toward as heardFrom } from './src/sound.js'
test('A fire is lit by hand, kept by friends, and sinks to embers when they go', () => {
  const fires = new Map(), min = 60000
  assert.equal(heatOf(fires.get('f'), 0), 0)
  assert.equal(tend(fires, 'f', 0), 'You light the fire')
  assert.equal(looks(heatOf(fires.get('f'), 1)), 'burning bright')
  assert.equal(tend(fires, 'f', min), 'You add wood to the fire')
  assert(fires.get('f') > lightMs)
  for (let i = 0; i < 9; i++) tend(fires, 'f', min)
  assert(fires.get('f') <= min + mostMs)
  assert.equal(tend(fires, 'f', min), 'The fire has all the wood it needs')
  const out = fires.get('f')
  assert.equal(looks(heatOf(out, out - min)), 'burning low')
  assert.equal(looks(heatOf(out, out + min)), 'embers')
  assert.equal(looks(heatOf(out, out + emberMs + 1)), 'cold')
  assert.match(tend(fires, 'f', out + min), /embers/)
  // It never leaps: heat only falls until someone tends it.
  for (let t = out - 10 * min; t < out + 14 * min; t += 20000) assert(heatOf(out, t + 20000) <= heatOf(out, t))
})
test('Sitting by the fire turns you toward it, on dry ground and out of the flames', () => {
  const fire = welcome.find((a) => a.kind === 'fire')
  for (const [dx, dz] of [[0.4, 0.2], [2.2, 0], [0, 2.6], [-2.4, 0.5]]) {
    const s = settle({ x: fire.x + dx, z: fire.z + dz, yaw: 1 }, withWelcome([]))
    assert(s.fire)
    const d = Math.hypot(s.x - fire.x, s.z - fire.z)
    assert(d >= 1.5 && d < 2.4, 'close enough to add wood')
    assert(Math.hypot(s.x - Math.sin(s.sit) * d - fire.x, s.z - Math.cos(s.sit) * d - fire.z) < 1e-6)
  }
})
test('A sound comes from the side it is really on', () => {
  // Facing north, then east, with something to the east.
  assert(heardFrom({ x: 0, z: 0, yaw: 0 }, { x: 5, z: 0 }).x > 4.9)
  const ahead = heardFrom({ x: 0, z: 0, yaw: -Math.PI / 2 }, { x: 5, z: 0 })
  assert(Math.abs(ahead.x) < 1e-9 && ahead.z < -4.9)
  assert(heardFrom({ x: 0, z: 0, yaw: Math.PI }, { x: 5, z: 0 }).x < -4.9)
})
test('A Home lights the fire for everyone, hears it, and sees it from across the water after dark', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-fire-')
  // A room whose clock already stands near midnight.
  writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - (16.5 / 24) * dayMs)))
  const proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const post = async (path, body) => (await fetch(url + '/trail/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json()
    const home = { key: 'fire-keeper-0001' }
    let r = await post('agent', { ...home, action: 'join' })
    assert.equal(r.senses.fires[0].looks, 'cold')
    assert.equal((await post('agent', { ...home, action: 'tend' })).result, 'No fire ring in reach')
    r = await post('agent', { ...home, action: 'walk', east: -2.6, north: 7.4 })
    const lit = await post('agent', { ...home, action: 'tend' })
    assert.equal(lit.result, 'You light the fire')
    assert.equal(lit.senses.fires[0].looks, 'burning bright')
    assert(lit.senses.hear.some((h) => h.startsWith('a fire crackling')))
    assert.equal((await post('agent', { ...home, action: 'sit' })).result, 'Seated facing the fire')
    const friend = { id: 'friend-body', name: 'Friend', x: -3, z: -7.4, yaw: 0, builder: 'friend-browser-01' }
    const seen = await post('sync', friend)
    assert(seen.fires[0][0] === 'welcome-fire' && seen.fires[0][1] > 40 * 60000)
    assert.equal((await post('tend', friend)).result, 'You add wood to the fire')
    assert.equal((await post('tend', { ...friend, x: 40 })).result, 'No fire ring in reach')
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})
