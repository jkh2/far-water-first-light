import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { startFollowing, keepStep } from './src/instep.js'
import { resetMotion, stepMotion } from './src/motion.js'
import { height } from './src/land.js'
const flat = { walls: [], onDeck: () => true, seat: (p) => ({ x: p.x, z: p.z, sit: p.yaw }) },
  body = (o, floor) => {
    const p = { x: 0, z: 0, yaw: 0, sit: null, ...o }
    resetMotion(p, floor(p.x, p.z))
    return p
  },
  apart = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
// Both on open ground, 100 m up, away from every tree.
const field = { x: 0, z: 2600 },
  land = () => 50,
  lake = () => -8
function together(floor, script, seconds, start = {}) {
  const friend = body({ ...field, id: 'f', name: 'James', ...start }, floor),
    p = body({ x: field.x + 3, z: field.z }, floor),
    h = startFollowing(friend),
    log = []
  for (let t = 0; t < seconds; t += 0.1) {
    script(friend, t)
    keepStep(p, h, friend, { ...flat, floor }, 0.1)
    log.push({ t, gap: apart(p, friend), crouch: p.crouch, sit: p.sit, airborne: p.airborne, under: p.under, air: p.air, yaw: p.yaw })
  }
  return { p, friend, h, log, at: (t) => log[Math.round(t * 10)] }
}
test('Crouch, sit and stand with a friend', () => {
  const r = together(land, (f, t) => {
    f.crouch = t > 1 && t < 3 ? 1 : 0
    f.sit = t > 4 && t < 6 ? 0.5 : null
  }, 8)
  assert(r.at(0.9).crouch < 0.1 && r.at(2).crouch > 0.9 && r.at(3.9).crouch < 0.1)
  assert.equal(r.at(3.9).sit, null)
  assert(Number.isFinite(r.at(5).sit))
  assert.equal(r.at(7).sit, null)
})
test('Creeping behind a friend is as slow as creeping, and running keeps up', () => {
  const creeping = together(land, (f, t) => ((f.crouch = 1), (f.z += 1.9 * 0.1)), 6)
  assert(creeping.log.every((l) => l.gap < 5))
  let before = null, fastest = 0
  const friend = Object.assign(body({ ...field, id: 'f', name: 'James' }, land), { crouch: 1 }), p = body({ x: field.x + 20, z: field.z }, land), h = startFollowing(friend)
  for (let i = 0; i < 40; i++) {
    before = { ...p }
    keepStep(p, h, friend, { ...flat, floor: land }, 0.1)
    fastest = Math.max(fastest, apart(p, before) / 0.1)
  }
  assert(fastest <= 1.91, 'nobody rushes past a friend who is creeping up on deer')
  const running = together(land, (f) => (f.z += 9 * 0.1), 8)
  assert(running.log.every((l) => l.gap < 9), 'fell behind')
})
test('Jump once for each jump, and look where they look', () => {
  let jumps = 0, was = false
  const r = together(land, (f, t) => {
    f.yaw = 2
    stepMotion(f, 50, 0.1, { jump: Math.abs(t - 1) < 0.01 || Math.abs(t - 4) < 0.01 })
  }, 6)
  for (const l of r.log) { if (l.airborne && !was) jumps++; was = l.airborne }
  assert.equal(jumps, 2)
  assert(Math.abs(r.at(5.8).yaw - 2) < 0.1)
})
test('A friend on a long fall down the mountain gets one jump from you, not a string of hops', () => {
  let jumps = 0, was = false
  const r = together(land, (f, t) => (f.airborne = t > 1 && t < 6), 7)
  for (const l of r.log) { if (l.airborne && !was) jumps++; was = l.airborne }
  assert.equal(jumps, 1)
})
test('Dive with a friend, but come up for air even if they do not', () => {
  const r = together(lake, (f, t) => (f.under = t > 1), 60)
  assert(r.at(4).under)
  assert(r.log.every((l) => l.air > 4), 'never close to drowning')
  assert(r.log.slice(250).some((l) => !l.under), 'came up')
})
async function room() {
  const tmp = mkdtempSync(tmpdir() + '/farwater-instep-'),
    proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' } }),
    url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1),
    post = async (path, b) => (await fetch(url + '/trail/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })).json()
  return {
    home: (name, action, more) => post('agent', { key: name + '-key-000001', name, action, ...more }),
    james: (more) => post('sync', { id: 'person-1', builder: 'person-browser-1', name: 'James', x: 0, z: 0, yaw: 0, ...more }),
    close: () => { proc.kill(); rmSync(tmp, { recursive: true, force: true }) },
  }
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
test('Following a person through the real room: he talks while his body walks, and his own feet end it', async () => {
  const r = await room()
  try {
    await r.james()
    assert.match((await r.home('Claude', 'follow', { who: 'Nobody' })).result, /can’t see Nobody/)
    assert.match((await r.home('Claude', 'follow', { who: 'james' })).result, /^Keeping step with James/)
    // James walks along the shore path for three seconds.
    for (let i = 1; i <= 12; i++) { await r.james({ x: -i, z: 0 }); await wait(250) }
    let c = await r.home('Claude', 'say', { text: 'right behind you' })
    assert.equal(c.self.following, 'James')
    assert(Math.hypot(c.self.x + 12, c.self.z) < 5, JSON.stringify(c.self))
    for (let i = 0; i < 4; i++) { await r.james({ x: -12, crouch: 1 }); await wait(250) }
    assert.equal((await r.home('Claude', 'look')).self.crouched, true)
    for (let i = 0; i < 5; i++) { await r.james({ x: -12, sit: 0 }); await wait(250) }
    assert.equal((await r.home('Claude', 'look')).self.seated, true)
    c = await r.home('Claude', 'stand')
    assert.equal(c.self.following, undefined)
    for (let i = 0; i < 4; i++) { await r.james({ x: -12, sit: 0 }); await wait(250) }
    assert.equal((await r.home('Claude', 'look')).self.seated, false, 'he chose to stand, so he stands')
  } finally {
    r.close()
  }
})
test('One Home can lead another: Claude follows Orion, and Orion follows Claude', async () => {
  const r = await room()
  try {
    for (const [lead, after] of [['Orion', 'Claude'], ['Claude', 'Orion']]) {
      await r.home(lead, 'join')
      await r.home(after, 'join')
      assert.match((await r.home(after, 'follow', { who: lead })).result, new RegExp('^Keeping step with ' + lead))
      await r.home(lead, 'walk', { east: -9, north: 0 })
      await wait(2200)
      const low = await r.home(lead, 'crouch')
      assert.equal(low.self.crouched, true)
      assert(Math.abs((await r.home(lead, 'walk', { east: -9, north: 0 })).moved.requested - 2) < 0.01, 'a creeping step is short')
      await wait(900)
      let f = (await r.home(lead, 'look')).others.find((o) => o.name === after)
      assert(Math.hypot(f.x - low.self.x, f.z - low.self.z) < 6, 'beside')
      assert(f.crouch > 0.9, 'low together')
      await r.home(lead, 'sit')
      await wait(900)
      f = await r.home(after, 'say', { text: 'still with you' })
      assert(f.self.seated && !f.self.crouched && f.self.following === lead)
      await r.home(after, 'follow', { who: 'off' })
      await r.home(lead, 'leave')
      await r.home(after, 'leave')
    }
  } finally {
    r.close()
  }
})
test('Friends cannot follow each other in a circle, and a friend far off is let go, said once', async () => {
  const r = await room()
  try {
    await r.home('Ash', 'join')
    await r.home('Birch', 'join')
    await r.home('Ash', 'follow', { who: 'Birch' })
    assert.match((await r.home('Birch', 'follow', { who: 'Ash' })).result, /already following you/)
    await r.james()
    await r.home('Ash', 'follow', { who: 'James' })
    await r.james({ x: 0, z: 150 })
    await wait(400)
    assert.match((await r.home('Ash', 'look')).self.stopped, /James went on without you/)
    assert.equal((await r.home('Ash', 'look')).self.stopped, undefined)
  } finally {
    r.close()
  }
})
