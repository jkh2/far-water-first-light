import { test } from 'node:test'
import assert from 'node:assert/strict'
import { height } from './src/land.js'
import { deer } from './src/deer.js'
import { createHerd, stepHerd, sightings, remembered, flightDistance, inView, forget, herdView, meadow, wary } from './src/wildlife.js'

const nearest = (herd, v) => Math.min(...herd.deer.map((d) => Math.hypot(d.x - v.x, d.z - v.z)))
const run = (herd, visitors, seconds, each = () => {}) => {
  for (let t = 0; t < seconds; t += 0.25) {
    stepHerd(herd, visitors, 0.25)
    if (each(t) === false) return
  }
}
// Walk a visitor toward the herd. Returns how far off they were when it bolted.
function approach(herd, v, speed, seconds, stop = 0) {
  for (let t = 0; t < seconds; t += 0.25) {
    const dx = herd.deer[0].x - v.x, dz = herd.deer[0].z - v.z, d = Math.hypot(dx, dz)
    if (d > stop) { v.x += (dx / d) * speed * 0.25; v.z += (dz / d) * speed * 0.25 }
    stepHerd(herd, [v], 0.25)
    if (herd.alarm > 0) return nearest(herd, v)
  }
  return null
}

test('Unwatched, the herd grazes, goes down to the creek to drink, and comes home', () => {
  const herd = createHerd()
  const drank = new Set()
  let farthest = 0
  run(herd, [], 1500, () => {
    for (const d of herd.deer) {
      assert(height(d.x, d.z) > (d.errand || drank.has(d.id) ? -0.06 : 0.6))
      farthest = Math.max(farthest, Math.hypot(d.x - meadow.x, d.z - meadow.z))
      if (d.mood === 'drinking') {
        drank.add(d.id)
        assert(Math.abs(height(d.x, d.z)) < 0.12, 'stands at the shoreline')
      }
    }
  })
  assert.equal(drank.size, 5)
  assert(farthest > 40 && farthest < 110, 'farthest ' + farthest)
  run(herd, [], 400, () => !herd.deer.every((d) => Math.hypot(d.x - meadow.x, d.z - meadow.z) < 30))
  assert(herd.deer.every((d) => Math.hypot(d.x - meadow.x, d.z - meadow.z) < 30))
})

test('A drinking muzzle reaches the water', () => {
  const herd = createHerd(), models = new Map(), low = new Map()
  let clock = 0
  run(herd, [], 700, () => {
    clock += 0.25
    for (const d of herd.deer) {
      if (d.mood !== 'drinking') continue
      let m = models.get(d.id)
      if (!m) models.set(d.id, (m = deer(d)))
      m.position.set(d.x, height(d.x, d.z), d.z)
      m.rotation.y = d.yaw
      m.pose(d, 0.25, clock)
      m.updateMatrixWorld(true)
      const e = m.getObjectByName('nose').matrixWorld.elements
      if (!low.has(d.id) || e[13] < low.get(d.id).y) low.set(d.id, { y: e[13], bed: height(e[12], e[14]) })
    }
  })
  assert.equal(low.size, 5)
  for (const [id, n] of low) {
    assert(n.y > -0.06 && n.y < 0.09, `deer ${id} muzzle at ${n.y}`)
    assert(n.bed < 0, `deer ${id} is over dry ground`)
  }
})

test('Only the deer who sensed a visitor looks at them. The others look to her', () => {
  // Astra's case: from (-56, 58) one still visitor is in view of the buck alone.
  const herd = createHerd(), v = { key: 'edge', x: -56, z: 58 }
  stepHerd(herd, [v], 0.25)
  const inSight = herd.deer.filter((d) => inView(d.x, d.z, v.x, v.z))
  assert.deepEqual(inSight.map((d) => d.kind), ['buck'])
  assert.deepEqual(herd.deer.filter((d) => d.facing === 'edge').map((d) => d.kind), ['buck'])
  const buck = inSight[0]
  for (const d of herd.deer) {
    if (d === buck) continue
    assert.equal(d.mood, 'alert')
    assert(Math.abs(Math.sin(d.yaw - Math.atan2(d.x - buck.x, d.z - buck.z))) < 1e-9)
  }
})

test('One person in two tabs is one memory, and a fright outweighs stillness', () => {
  const learn = (bodies) => {
    const herd = createHerd()
    run(herd, bodies.map((id) => ({ id, key: 'same', x: meadow.x, z: meadow.z + 42 })), 50)
    return herd.known.get('same')
  }
  assert(learn(['a']) > 0.1)
  assert.equal(learn(['a', 'b']), learn(['a']))
  const herd = createHerd()
  run(herd, [{ id: 'far', key: 'same', x: meadow.x, z: meadow.z + 45 }, { id: 'close', key: 'same', x: meadow.x, z: meadow.z + 5 }], 0.25)
  assert.equal(herd.known.get('same'), -0.08)
})

test('A fawn keeps near its mother', () => {
  const herd = createHerd(), fawn = herd.deer.find((d) => d.kind === 'fawn'), mother = herd.deer.find((d) => d.mother)
  let total = 0, n = 0
  run(herd, [], 1200, (t) => { if (t > 60) { total += Math.hypot(fawn.x - mother.x, fawn.z - mother.z); n++ } })
  assert(total / n < 9, 'average ' + total / n)
})

test('A runner scatters them from farther off than someone walking softly', () => {
  assert(flightDistance(0, 9) > flightDistance(0, 4.2))
  assert(flightDistance(0, 4.2) > flightDistance(0, 1.85))
  assert(flightDistance(wary, 0) > flightDistance(0, 0))
  const herd = createHerd(), v = { key: 'runner', x: meadow.x, z: meadow.z + 80 }
  const ran = approach(herd, v, 9, 20)
  const quiet = approach(createHerd(), { key: 'soft', x: meadow.x, z: meadow.z + 80 }, 1.6, 60)
  assert(ran > quiet + 8, `ran ${ran}, quiet ${quiet}`)
  run(herd, [v], 4)
  assert(nearest(herd, v) > ran + 20)
  assert(Math.abs(herd.known.get('runner') + 0.15) < 0.01)
})

test('Keeping a respectful distance earns as much familiarity as coming close', () => {
  const near = createHerd(), far = createHerd()
  run(near, [{ key: 'v', x: meadow.x, z: meadow.z + 42 }], 100)
  run(far, [{ key: 'v', x: meadow.x, z: meadow.z + 58 }], 100)
  assert(near.known.get('v') > 0.15)
  assert(Math.abs(near.known.get('v') - far.known.get('v')) < 0.03)
})

test('Familiar deer still want room, still leave to drink, and only sometimes come to look', () => {
  // Even an old friend at rest is left a few metres, and a sprint always scatters them.
  assert(flightDistance(1, 0) > 5 && flightDistance(1, 9) > 14)
  const herd = createHerd({ known: [['friend', 1]] }), v = { key: 'friend', x: meadow.x, z: meadow.z + 32 }
  const cautious = herd.deer[3]
  let closer = 0, away = 0, ticks = 0, boldest = 99, shyest = 99
  run(herd, [v], 1800, () => {
    ticks++
    assert.equal(herd.alarm, 0)
    if (herd.deer[0].mood === 'approaching') closer++
    if (herd.deer.some((d) => d.mood === 'drinking')) away++
    assert.notEqual(cautious.mood, 'approaching')
    boldest = Math.min(boldest, Math.hypot(herd.deer[0].x - v.x, herd.deer[0].z - v.z))
    shyest = Math.min(shyest, Math.hypot(cautious.x - v.x, cautious.z - v.z))
  })
  assert(closer > 0 && closer < ticks / 3, `approached ${closer} of ${ticks}`)
  assert(away > 0, 'thirst does not wait for company')
  assert(boldest < 14 && boldest > 5, 'boldest ' + boldest)
  assert(shyest > boldest, 'shyest ' + shyest)
})

test('They cannot know what they could not have seen or heard', () => {
  const herd = createHerd(), d = herd.deer[0]
  // Find a place in range where a ridge or thick firs hide a visitor.
  let hidden = null
  for (let a = 0; a < 64 && !hidden; a++)
    for (let r = 40; r < 58 && !hidden; r += 3) {
      const x = d.x + Math.sin(a / 10) * r, z = d.z + Math.cos(a / 10) * r
      if (herd.deer.every((o) => !inView(o.x, o.z, x, z))) hidden = { key: 'unseen', x, z }
    }
  assert(hidden)
  // Close enough that a visitor in the open would be watched, and learned from.
  run(herd, [hidden], 5, () => assert(herd.deer.every((o) => o.mood !== 'watching')))
  assert(!herd.known.has('unseen'))
  assert(herd.deer.every((o) => o.facing !== 'unseen'))
  // The visitor cannot see them either.
  assert.deepEqual(sightings(createHerd(), 'unseen', hidden.x, hidden.z), [])
  // Nor does a swimmer below the surface, or a jump to a lookout, frighten them.
  const calm = createHerd(), v = { key: 'k', x: 0, z: -600 }
  run(calm, [v], 0.25)
  Object.assign(v, { x: meadow.x, z: meadow.z + 45 })
  run(calm, [v, { key: 'diver', x: meadow.x, z: meadow.z, under: true }], 1)
  assert.equal(calm.alarm, 0)
})

test('Each visitor is remembered separately, across a restart, until they ask to start again', () => {
  const herd = createHerd({ known: [['gentle', 1], ['rough', wary]] })
  const again = createHerd({ known: JSON.parse(JSON.stringify(remembered(herd))) })
  assert.deepEqual(remembered(again), [['gentle', 1], ['rough', wary]])
  const spot = { x: meadow.x, z: meadow.z + 38 }
  run(again, [{ key: 'gentle', ...spot }], 1)
  assert.equal(again.alarm, 0)
  run(again, [{ key: 'rough', ...spot }], 1)
  assert(again.alarm > 0)
  assert.equal(again.known.get('gentle'), 1)
  forget(again, 'rough')
  assert(!again.known.has('rough'))
})

test('Neither sightings nor the shared view reveal what the herd remembers', () => {
  const herd = createHerd({ known: [['secret-key', 0.5]] })
  run(herd, [{ key: 'secret-key', x: meadow.x, z: meadow.z + 45 }], 2)
  const seen = sightings(herd, 'secret-key', meadow.x, meadow.z + 45)
  assert(seen.length)
  for (const s of seen) for (const k of Object.keys(s)) assert(['animal', 'marking', 'distance', 'toward', 'doing'].includes(k))
  assert(!JSON.stringify([seen, herdView(herd)]).includes('secret-key'))
})

import { spawn as start } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
test('A host shows people and Homes one herd, keeps its memory private, and lets it go', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-deer-'), key = 'quiet-resident-01', builder = 'browser-visitor-02'
  let proc, url
  const boot = async () => {
    proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
    url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  }
  const post = async (path, body) => {
    const r = await fetch(url + '/trail/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    assert(r.ok)
    return r.json()
  }
  const file = () => readFileSync(tmp + '/save.json.wildlife', 'utf8')
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const human = { id: 'body-1', name: 'Watcher', x: meadow.x, z: meadow.z + 50, y: height(meadow.x, meadow.z + 50), yaw: 0, builder }
  try {
    writeFileSync(tmp + '/save.json', JSON.stringify([[key, {x:0,z:59.5,yaw:0}]]))
    await boot()
    // Start at rest. A burst of walk requests can trigger flight halfway
    // through setup, depending on when the host's first simulation tick lands.
    assert.deepEqual((await post('agent', { key: 'first-light-guest', action: 'join' })).wildlife.filter((w) => !['rabbit', 'squirrel', 'mallards', 'fish'].includes(w.animal)), [], 'the firs hide the meadow')
    const r = await post('agent', { key, name: 'Quiet', action: 'join' })
    assert(r.wildlife.length > 0)
    const s = await post('sync', human)
    assert.equal(s.wildlife.length, 5)
    assert(s.players.every((p) => !('trail' in p)))
    for (let i = 0; i < 30; i++) {
      await wait(250)
      await post('sync', human)
      await post('agent', { key, action: 'look' })
      if (existsSync(tmp + '/save.json.wildlife') && JSON.parse(file()).known.length === 2) break
    }
    const kept = JSON.parse(file())
    assert.equal(kept.known.length, 2)
    assert(!file().includes(key) && !file().includes(builder))
    proc.kill()
    await once(proc, 'exit')
    await boot()
    await post('agent', { key, name: 'Quiet', action: 'join' })
    assert.match((await post('agent', { key, action: 'forget' })).result, /no longer know you/)
    await post('forget', { builder })
    // Acknowledged means kept, even if the host stops this instant.
    proc.kill()
    await once(proc, 'exit')
    assert.deepEqual(JSON.parse(file()), { salt: kept.salt, known: [] })
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { seat, tick as needs, spawn as begin } from './src/shared.js'
import { trunkBeside } from './src/contact.js'
import { hiker } from './src/gear.js'
test('A visitor can sit against a fir for an evening, facing away from the trunk', () => {
  // The planted fir at (7.2, -4.4) stands beside First Light.
  const p = { x: 7.2, z: -3.2, yaw: 2, swimming: false, airborne: false }
  const t = trunkBeside(p.x, p.z), s = seat(p)
  assert(t && s.against)
  const gap = Math.hypot(s.x - t.x, s.z - t.z) - t.radius
  assert(gap > 0.4 && gap < 0.5, 'gap ' + gap)
  // Forward is (-sin, -cos). A step forward leads away from the trunk.
  assert(Math.hypot(s.x - Math.sin(s.sit) - t.x, s.z - Math.cos(s.sit) - t.z) > gap + 0.9)
  assert.equal(seat({ ...p, swimming: true }), null)
  assert.equal(seat({ x: 0, z: 0, yaw: 1 }).against, false)
  const sitter = { ...begin(null), thirst: 100, hunger: 100, sit: s.sit }, stander = { ...begin(null), thirst: 100, hunger: 100, sit: null }
  for (let i = 0; i < 4 * 3600; i++) assert(!needs(sitter, 1, false))
  assert(sitter.thirst > 60 && sitter.hunger > 60)
  let lasted = 0
  while (!needs(stander, 1, false)) lasted++
  assert(lasted < 2600)
  const body = hiker()
  body.stride(0, 0, { sit: 0 }, 1)
  const hips = body.children[0].position.y + 0.88
  assert(hips > 0.1 && hips < 0.25, 'hips ' + hips)
})

test('Staying seated lets them graze nearer, and only while you stay', () => {
  const closest = (seated) => {
    // How near can a still visitor be, after ten minutes, before the herd leaves?
    for (let d = 60; d > 4; d--) {
      const herd = createHerd({ known: [['v', 0.5]] })
      herd.seen.set('v', { x: 0, z: 0, pace: 0, rest: seated ? 600 : 0 })
      const deerAt = herd.deer[3]
      Object.assign(herd.seen.get('v'), { x: deerAt.x, z: deerAt.z + d })
      herd.deer = [deerAt]
      stepHerd(herd, [{ key: 'v', x: deerAt.x, z: deerAt.z + d, seated }], 0.25)
      if (herd.alarm > 0) return d
    }
  }
  const sat = closest(true), stood = closest(false)
  assert(sat < stood * 0.75, `seated ${sat}, standing ${stood}`)
  const herd = createHerd(), v = { key: 'v', x: meadow.x, z: meadow.z + 50, seated: true }
  run(herd, [v], 60)
  assert(herd.seen.get('v').rest > 55)
  v.seated = false
  run(herd, [v], 1)
  assert.equal(herd.seen.get('v').rest, 0)
})
