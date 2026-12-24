// Light you can carry, and a fire that keeps as much ground as you feed it.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn as start, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { takeLight, mindLight, torchHeat, torchMs, hand } from './src/carry.js'
import { tend, reachOf, lightMs, feedMs, emberMs } from './src/hearth.js'

const pieces = [{ id: 'f', kind: 'fire', x: 0, z: 0, y: 1 }]
const minute = 60000
test('A torch is lit at a burning fire and nowhere else', () => {
  const p = { x: 1, z: 1 }, fires = new Map()
  assert.match(takeLight(p, 'torch', pieces, fires, 0), /burning fire/)
  tend(fires, 'f', 0)
  assert.match(takeLight({ x: 9, z: 0 }, 'torch', pieces, fires, 0), /burning fire/)
  assert.match(takeLight({ ...p, swimming: true }, 'torch', pieces, fires, 0), /water/)
  assert.equal(p.light, undefined)
  assert.match(takeLight(p, 'torch', pieces, fires, 0), /Torch lit/)
  assert.deepEqual([p.light, p.lightUntil], ['torch', torchMs])
  // Embers won't do it.
  assert.match(takeLight({ x: 1, z: 1 }, 'torch', pieces, fires, lightMs + minute), /burning fire/)
  // A fresh one from the same fire starts over.
  takeLight(p, 'torch', pieces, fires, 5 * minute)
  assert.equal(p.lightUntil, 5 * minute + torchMs)
})
test('It burns ten minutes, gutters, and goes out; water is quicker', () => {
  assert.equal(torchHeat(torchMs, 0), 1)
  assert(torchHeat(torchMs, torchMs - 20000) < 0.7)
  assert.equal(torchHeat(torchMs, torchMs), 0)
  assert.equal(torchHeat(null, 0), 0)
  const p = { light: 'torch', lightUntil: torchMs }
  assert.equal(mindLight(p, minute), '')
  assert.equal(mindLight(p, torchMs), 'Your torch burned out')
  assert.deepEqual([p.light, p.lightUntil], [null, null])
  assert.equal(mindLight(p, torchMs), '', 'and says so once')
  const wet = { light: 'torch', lightUntil: torchMs, swimming: true }
  assert.match(mindLight(wet, 0), /water/)
  const lamp = { light: 'flashlight', swimming: true }
  assert.equal(mindLight(lamp, 9e9), '')
  assert.equal(lamp.light, 'flashlight')
})
test('A flashlight goes on and off, and one light replaces another', () => {
  const p = { x: 1, z: 1 }, fires = new Map([['f', lightMs]])
  assert.equal(takeLight(p, 'flashlight', pieces, fires, 0), 'Flashlight on')
  assert.equal(takeLight(p, 'flashlight', pieces, fires, 0), 'Flashlight off')
  assert.equal(p.light, null)
  takeLight(p, 'torch', pieces, fires, 0)
  takeLight(p, 'flashlight', pieces, fires, 0)
  assert.deepEqual([p.light, p.lightUntil], ['flashlight', null])
  takeLight(p, 'torch', pieces, fires, 0)
  assert.match(takeLight(p, 'off', pieces, fires, 0), /put the torch out/)
  assert.match(takeLight(p, 'off', pieces, fires, 0), /no light/)
  assert.match(takeLight(p, 'lava', pieces, fires, 0), /torch or a flashlight/)
})
test('The circle of firelight grows with wood and closes in as it burns', () => {
  const fires = new Map()
  assert.equal(reachOf(fires.get('f'), 0), 0)
  tend(fires, 'f', 0)
  const one = reachOf(fires.get('f'), 0)
  tend(fires, 'f', 0)
  const two = reachOf(fires.get('f'), 0)
  assert(two > one + 3, `${one} then ${two}`)
  assert(two <= 24)
  let was = two
  for (let now = minute; now < lightMs + feedMs + emberMs; now += minute) {
    const r = reachOf(fires.get('f'), now)
    assert(r < was, `minute ${now / minute}`)
    was = r
  }
  assert(was < 4)
  assert.equal(reachOf(fires.get('f'), lightMs + feedMs + emberMs), 0)
})
test('The light is in the right hand, ahead of you', () => {
  const at = hand({ x: 0, y: 0, z: 0, yaw: 0 })
  assert(at.z < 0 && at.x > 0)
  const west = hand({ x: 0, y: 0, z: 0, yaw: Math.PI / 2 })
  assert(west.x < 0 && west.z < 0)
  assert(hand({ x: 0, y: 0, z: 0, yaw: 0, crouch: 1 }).y < at.y)
})
test('A friend sees what you carry, and nobody can carry nonsense', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-torch-')
  const proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const run = (...args) =>
      promisify(execFile)(process.execPath, ['explore.mjs', 'Claude', ...args], { env: { ...process.env, PORT: new URL(url).port, FARWATER_PROFILE: tmp + '/me' } }).then((r) => JSON.parse(r.stdout))
    const sync = (more) =>
      fetch(url + '/trail/sync', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: 'james-1', builder: 'james-profile-1', name: 'James', x: 0, z: -4, yaw: 0, ...more }) }).then((r) => r.json())
    await run('join')
    assert.match((await run('light', 'torch')).result, /burning fire/)
    await run('walk', '-3', '7')
    assert.match((await run('tend')).result, /light the fire/)
    const lit = await run('light', 'torch')
    assert.match(lit.result, /Torch lit/)
    assert.equal(lit.self.carrying, 'torch')
    assert(lit.self.torchMinutes > 9.8)
    assert(lit.senses.fires[0].reach >= 19)
    const { players } = await sync({ light: 'flashlight', look: 0.3 })
    assert.equal(players.find((p) => p.name === 'Claude').light, 'torch')
    const james = (await run('look')).others[0]
    assert.deepEqual([james.light, james.look], ['flashlight', 0.3])
    await sync({ light: '<b>sun</b>', look: 'up' })
    assert(!('light' in (await run('look')).others[0]))
  } finally {
    proc.kill()
    await once(proc, 'exit')
    rmSync(tmp, { recursive: true, force: true })
  }
})
