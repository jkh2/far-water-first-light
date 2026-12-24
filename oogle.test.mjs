// The Oogles keep James's rules: light freezes them, fire backs them off.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn as start, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { createOogles, stepOogles, oogleView, ooglesSeen, theirNight, inBeam, safeCircle, torchCircle, hunger, stolen } from './src/oogles.js'
import { shelterAt } from './src/build.js'
import { height } from './src/land.js'
import { elapsedAt } from './src/clock.js'

const night = { day: 14, hour: 22 }
const you = (more) => ({ id: 'j', x: 0, z: 0, y: height(0, 0), yaw: 0, look: 0, light: null, ...more })
// Let a night go by a quarter second at a time, checking every beat.
function pass(w, seconds, visitors, flames = [], world = {}, each = () => {}) {
  for (let i = 0; i < seconds * 4; i++) {
    stepOogles(w, visitors, flames, 0.25, night, world)
    each(w, i / 4)
  }
  return w
}
const gap = (o, p) => Math.hypot(o.x - p.x, o.z - p.z)
// One standing where we want it.
const put = (x, z, more) => ({ id: 'o', n: 0, x, z, yaw: 0, pace: 0, held: 0, mood: 'creeping', after: 'j', turn: Math.atan2(x, z), size: 1, near: 2.3, eyes: 'yellow', ...more })
const with1 = (o) => Object.assign(createOogles(), { list: [o], wait: 1e9 })

test('They come only on the night with no moon, and go before dawn', () => {
  assert(theirNight(night) && theirNight({ day: 15, hour: 3 }))
  for (const t of [{ day: 14, hour: 15 }, { day: 14, hour: 19 }, { day: 15, hour: 5 }, { day: 15, hour: 22 }, { day: 10, hour: 22 }]) assert(!theirNight(t), JSON.stringify(t))
  const w = pass(createOogles(), 120, [you()])
  assert(w.list.length >= 3 && w.list.length <= 4, `${w.list.length}`)
  assert(w.list.some((o) => o.eyes === 'red') && w.list.some((o) => o.eyes === 'yellow'))
  stepOogles(w, [you()], [], 0.25, { day: 15, hour: 5 })
  assert.equal(w.list.length, 0)
})
test('They arrive far off in the dark, creep up, and stop short of you', () => {
  const first = new Map()
  const w = pass(createOogles({ seed: 5 }), 240, [you()], [], {}, (w) => {
    for (const o of w.list) if (!first.has(o.id)) first.set(o.id, gap(o, you()))
    for (const o of w.list) assert(gap(o, you()) > 1.6, 'nobody is touched')
  })
  for (const d of first.values()) assert(d > 19)
  assert(Math.min(...w.list.map((o) => gap(o, you()))) < 4)
})
test('Fire keeps them out, and as it burns down they come in', () => {
  const at = (reach) => [{ x: 0, z: -3, reach }]
  const w = pass(createOogles({ seed: 9 }), 200, [you()], at(20))
  const nearest = () => Math.min(...w.list.map((o) => gap(o, { x: 0, z: -3 })))
  assert(w.list.length)
  const wide = nearest()
  assert(wide >= safeCircle(20), `${wide}`)
  pass(w, 60, [you()], at(9))
  assert(nearest() < wide - 3, `${nearest()}`)
  assert(nearest() >= safeCircle(9))
  // Throw on wood and they shrink back.
  pass(w, 8, [you()], at(24))
  assert(nearest() >= safeCircle(24) - 0.5, `${nearest()}`)
})
test('A torch is a small fire that goes where you go', () => {
  const w = pass(with1(put(2, 12)), 60, [you({ light: 'torch' })])
  const d = gap(w.list[0], you())
  assert(d >= torchCircle && d < torchCircle + 1.6, `${d}`)
  // Walk at it, and it gives ground.
  const closer = you({ light: 'torch', x: w.list[0].x, z: w.list[0].z - 3 })
  stepOogles(w, [closer], [], 0.25, night)
  assert.equal(w.list[0].mood, 'shrinking')
})
test('A flashlight freezes the one you point it at, and only that one', () => {
  const lamp = you({ light: 'flashlight' })
  const w = Object.assign(createOogles(), { list: [put(0, -10), put(10, 0, { id: 'p', turn: Math.PI / 2 })], wait: 1e9 })
  pass(w, 5, [lamp])
  assert.equal(w.list[0].mood, 'frozen')
  assert.equal(w.list[0].z, -10)
  assert(w.list[1].x < 9)
  // Turn it off and it comes on again.
  pass(w, 5, [you()])
  assert(w.list[0].z > -9)
  assert(inBeam(lamp, { x: 0, z: -10, y: lamp.y }))
  assert(!inBeam({ ...lamp, look: 1 }, { x: 0, z: -10, y: lamp.y }), 'not at the treetops')
  assert(!inBeam({ ...lamp, light: 'torch' }, { x: 0, z: -10, y: lamp.y }))
  assert(!inBeam(lamp, { x: 0, z: -50, y: lamp.y }))
})
test('A flashlight never pins one inside the firelight', () => {
  const w = pass(with1(put(0, -4)), 0.25, [you({ light: 'flashlight' })], [{ x: 0, z: 0, reach: 20 }])
  assert.equal(w.list[0].mood, 'shrinking')
})
test('Red eyes run when your back is turned. Yellow ones never hurry', () => {
  const far = (eyes, yaw) => {
    const w = pass(with1(put(0, -11, { eyes })), 1, [you({ yaw })])
    return 11 + w.list[0].z
  }
  assert(far('red', Math.PI) > 2 * far('red', 0))
  assert(Math.abs(far('yellow', Math.PI) - far('yellow', 0)) < 0.01)
  assert.equal(pass(with1(put(0, -11, { eyes: 'red' })), 1, [you({ yaw: Math.PI })]).list[0].mood, 'running')
  // A friend watching your back is enough.
  const two = [you({ yaw: Math.PI }), you({ id: 'k', x: 1, z: 1, yaw: 0 })]
  assert.equal(pass(with1(put(0, -11, { eyes: 'red' })), 1, two).list[0].mood, 'creeping')
})
test('Yellow eyes drink a torch; red ones leave it alone', () => {
  const torch = you({ light: 'torch' })
  assert.equal(hunger([put(0, -5)], torch), 1)
  assert.equal(hunger([put(0, -9.5)], torch), 0)
  assert.equal(hunger([put(0, -5, { eyes: 'red' })], torch), 0)
  assert.equal(stolen([put(0, -5)], torch, 1), 3000)
  assert.equal(stolen([put(0, -5)], you({ light: 'flashlight' }), 1), 0)
})
test('Never indoors, whatever the door is doing', () => {
  const pieces = []
  for (const x of [0, 3]) for (const z of [0, 3]) pieces.push({ kind: 'roof', x, z, side: 0, y: 5, id: `${x},${z}` })
  const w = pass(createOogles({ seed: 3 }), 240, [you({ x: 1.5, z: 1.5 })], [], { pieces }, (w) => {
    for (const o of w.list) assert(!shelterAt(pieces, o.x, o.z))
  })
  // But they will stand outside and look in.
  assert(Math.min(...w.list.map((o) => gap(o, { x: 1.5, z: 1.5 }))) < 7)
})
test('They lose interest in a swimmer, and in an empty shore', () => {
  const w = pass(createOogles(), 60, [you()])
  assert(w.list.length)
  stepOogles(w, [you({ swimming: true })], [], 0.25, night)
  assert.equal(w.list.length, 0)
})
test('A Home sees the eyes, and everyone’s screen is told', async () => {
  const w = with1(put(0, -5, { eyes: 'red', mood: 'staring' }))
  assert.deepEqual(ooglesSeen(w, 0, 0), { oogles: [{ distance: 5, toward: 'north', eyes: 'red', doing: 'perfectly still, staring at you' }], hear: ['something wet shifting in the dark to the north'] })
  assert.deepEqual(Object.keys(oogleView(w)[0]), ['id', 'n', 'x', 'z', 'yaw', 'size', 'eyes', 'mood'])
  const tmp = mkdtempSync(tmpdir() + '/farwater-oogle-')
  writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - elapsedAt(night))))
  const proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const run = (...args) =>
      promisify(execFile)(process.execPath, ['explore.mjs', 'Claude', ...args], { env: { ...process.env, PORT: new URL(url).port, FARWATER_PROFILE: tmp + '/me' } }).then((r) => JSON.parse(r.stdout))
    let seen = await run('join')
    for (let i = 0; i < 60 && !seen.senses.oogles; i++) {
      await new Promise((r) => setTimeout(r, 250))
      seen = await run('look')
    }
    assert(seen.senses.oogles[0].distance > 5)
    const { oogles } = await fetch(url + '/trail/sync', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: 'james-1', builder: 'james-profile-1', name: 'James', x: 0, z: -4, yaw: 0 }) }).then((r) => r.json())
    assert(['red', 'yellow'].includes(oogles[0].eyes))
  } finally {
    proc.kill()
    await once(proc, 'exit')
    rmSync(tmp, { recursive: true, force: true })
  }
})
