import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { createDog, stepDog, pet, dogSeen, nameOf } from './src/dog.js'
import { height } from './src/land.js'
import { stand, tileSize } from './src/forest.js'
const ground = { walls: [], fires: [], floor: height },
  dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z),
  // Quiet dogs for following tests: nothing to notice, no squirrels.
  dog = (o) => Object.assign(createDog({ name: 'Biscuit', ...o }), { squirrel: 1e9 }),
  // He covers a couple of metres between looks, so follow his whole path.
  passed = (a, b, t) => {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      k = Math.max(0, Math.min(1, ((t.x - a.x) * dx + (t.z - a.z) * dz) / (dx * dx + dz * dz || 1)))
    return Math.hypot(a.x + k * dx - t.x, a.z + k * dz - t.z)
  },
  run = (d, f, seconds, around = [], world = ground, each) => {
    for (let t = 0; t < seconds; t += 0.25) {
      each?.(t)
      stepDog(d, f, around, world, 0.25)
    }
  }
test('He keeps up at a walk and a run, through the firs, and never passes through a trunk', () => {
  for (const speed of [4.2, 9]) {
    const f = { x: 0, z: 2, yaw: Math.PI, pace: speed },
      d = dog({ x: 2, z: 0 })
    let worst = 0,
      was = { x: d.x, z: d.z }
    run(d, f, 15, [], ground, (t) => {
      f.z += speed * 0.25
      if (t > 3) worst = Math.max(worst, dist(d, f))
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++)
          for (const tree of stand(Math.floor(d.x / tileSize) + i, Math.floor(d.z / tileSize) + j)) if (dist(was, d) < 6) assert(passed(was, d, tree) > tree.radius, 'through a trunk')
      was = { x: d.x, z: d.z }
    })
    assert(worst < 14, `${speed} m/s: fell ${worst.toFixed(1)} m behind`)
    f.pace = 0
    run(d, f, 8)
    assert(dist(d, f) < 4.5, 'settles near you')
  }
})
test('With a trunk square in his way he goes round it, from every side', () => {
  const trees = []
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) for (const t of stand(i, j)) if (height(t.x, t.z) > 1) trees.push(t)
  // Trees with room around them, so the only question is this one.
  const alone = trees.filter((t) => trees.every((o) => o === t || dist(o, t) > 3.5)).slice(0, 12)
  assert(alone.length >= 8)
  for (const t of alone)
    for (const a of [0, 1.6, 3.1, 4.7]) {
      const d = dog({ x: t.x + 3 * Math.sin(a), z: t.z + 3 * Math.cos(a) }),
        // He makes for a place at your side, so put that place straight behind the tree.
        f = { x: t.x - 6 * Math.sin(a) - 1.9 * Math.cos(0.95), z: t.z - 6 * Math.cos(a) + 1.9 * Math.sin(0.95), yaw: 0, pace: 0 }
      let was = { x: d.x, z: d.z }
      run(d, f, 10, [], ground, () => {
        assert(passed(was, d, t) > t.radius, 'through a trunk')
        was = { x: d.x, z: d.z }
      })
      assert(dist(d, f) < 4.5, `stuck ${dist(d, f).toFixed(1)} m away`)
    }
})
test('Sit, and he lies down within reach, but never in the fire', () => {
  const fire = { x: -3, z: -9 }
  for (let a = 0; a < 6; a += 0.7) {
    const f = { x: fire.x + 2 * Math.sin(a), z: fire.z + 2 * Math.cos(a), yaw: a, seated: true, pace: 0 },
      d = dog({ x: f.x + 4, z: f.z + 4 })
    run(d, f, 12, [], { ...ground, fires: [fire] })
    assert.equal(d.mood, 'lying down')
    assert(dist(d, f) < 2.9, 'close enough to reach')
    assert(dist(d, fire) > 1.2, 'out of the flames')
  }
})
test('He shows where something is, not what it is, and goes in close for a wolf', () => {
  const f = { x: 0, z: 0, yaw: 0, pace: 0 },
    d = dog({ x: 1.5, z: 1 })
  run(d, f, 7)
  assert.equal(d.mood, 'here')
  run(d, f, 2, [{ id: 'deer', kind: 'deer', x: d.x, z: d.z + 40 }])
  const seen = dogSeen(d, f.x, f.z, true)
  assert.match(seen.doing, /^standing dead still, ears up, staring south$/)
  assert(!/deer/.test(JSON.stringify(seen)))
  const before = { x: d.x, z: d.z }
  run(d, f, 3, [{ id: 'deer', kind: 'deer', x: d.x, z: d.z + 40 }])
  assert(dist(d, before) < 0.01, 'he doesn’t chase')
  run(d, f, 40, [{ id: 'deer', kind: 'deer', x: d.x, z: d.z + 40 }])
  assert.equal(d.mood, 'here', 'once is enough')
  run(d, f, 1, [{ id: 'wolf', kind: 'wolf', x: 50, z: 0 }])
  assert.match(dogSeen(d, 0, 0).doing, /pressed close, growling low, staring east/)
})
test('A squirrel is announced with the same certainty as anything else', () => {
  const f = { x: 0, z: 0, yaw: 0, pace: 0 },
    d = Object.assign(createDog({ name: 'Biscuit', x: 1.5, z: 1 }), { squirrel: 1 })
  run(d, f, 9)
  assert.equal(d.watch.kind, 'squirrel')
  assert(!/squirrel/.test(dogSeen(d, 0, 0).doing))
})
test('A hand has to reach him', () => {
  const d = dog({ x: 0, z: 0 })
  assert.match(pet(d, { x: 9, z: 0 }), /too far/)
  assert.match(pet(d, { x: 1.5, z: 0 }), /^Biscuit/)
  run(d, { x: 1.5, z: 0, yaw: 0, pace: 0 }, 1)
  assert.equal(d.mood, 'happy')
  assert.equal(nameOf('  Old <b>Blue</b>\n '), 'Old bBlueb')
})
test('Biscuit belongs to one key, meets friends, swims, and is there again after a restart', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-dog-')
  let proc, url
  const open = async () => {
    proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' } })
    url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  }
  const post = async (path, body) => (await fetch(url + '/trail/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json(),
    home = (key, action, more) => post('agent', { key: key + '-key-000001', name: key, action, ...more }),
    wait = (ms) => new Promise((r) => setTimeout(r, ms)),
    james = { id: 'person-1', builder: 'person-browser-1', name: 'Person', x: 0, z: 0, yaw: 0 }
  try {
    await open()
    assert.match((await home('alpha', 'dog')).result, /no dog yet/)
    assert.equal((await home('alpha', 'dog', { dog: 'Biscuit' })).result, 'Biscuit comes running')
    await wait(2200)
    let r = await home('alpha', 'look')
    assert(r.dogs[0].yours && r.dogs[0].distance < 4, JSON.stringify(r.dogs))
    assert.equal((await home('bravo', 'join')).dogs[0].yours, undefined)
    const shown = await post('sync', james)
    assert.equal(shown.dogs[0].name, 'Biscuit')
    assert(!JSON.stringify(shown.dogs).includes('k1:'), 'whose he is stays private')
    assert.match((await post('pet', { ...james, x: shown.dogs[0].x, z: shown.dogs[0].z })).result, /^Biscuit (leans|puts)|^Biscuit’s tail/)
    // Round the porch, then out into the lake.
    await home('alpha', 'walk', { east: 7, north: 2 })
    for (let i = 0; i < 4; i++) await home('alpha', 'walk', { east: 0, north: 11 })
    await wait(3500)
    r = await home('alpha', 'look')
    assert(r.self.swimming)
    assert.equal(r.dogs[0].doing, 'paddling hard, nose up')
    await home('alpha', 'leave')
    await wait(400)
    assert.deepEqual((await post('sync', james)).dogs, [], 'he goes home with you')
    assert(!readFileSync(tmp + '/save.json.dogs', 'utf8').includes('alpha'))
    proc.kill()
    await once(proc, 'exit')
    await open()
    await home('alpha', 'join')
    await wait(500)
    assert.equal((await home('alpha', 'look')).dogs[0].name, 'Biscuit')
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})
import { giveJob, treat } from './src/dog.js'
const open = { ...ground, floor: () => 5 },
  place = { x: 0, z: 2600 }
// Walk north at an easy pace and see where he is, relative to the way you go.
function patrol(job, seconds = 20, extra = {}) {
  const f = { ...place, yaw: 0, pace: 4 },
    d = dog({ x: place.x + 1, z: place.z + 1 }),
    out = []
  if (job) giveJob(d, job)
  run(d, f, seconds, [], { ...open, ...extra }, (t) => {
    f.z -= 1
    if (t > 8) out.push({ ahead: f.z - d.z, aside: d.x - f.x, far: dist(d, f), angle: Math.atan2(d.x - f.x, d.z - f.z) })
  })
  return { d, f, out }
}
test('Sent ahead he stays in front, sent behind he stays behind, and roaming he goes all the way round', () => {
  assert(patrol('ahead').out.every((o) => o.ahead > 8 && o.far < 30))
  assert(patrol('behind').out.every((o) => o.ahead < -5 && o.far < 20))
  const round = patrol('roam', 60).out
  for (const quarter of [0, 1, 2, 3]) assert(round.some((o) => Math.floor(((o.angle + 2 * Math.PI) % (2 * Math.PI)) / (Math.PI / 2)) === quarter), 'quarter ' + quarter)
  assert(patrol().out.every((o) => o.far < 6), 'close, until he is asked')
})
test('A scout points at what he finds, then comes back to tell you, then goes out again', () => {
  const { d, f } = patrol('ahead')
  f.pace = 0
  const deer = [{ id: 'deer', kind: 'deer', x: d.x, z: d.z - 30 }]
  run(d, f, 1, deer, open)
  assert.equal(d.mood, 'alert')
  assert(dist(d, f) > 8)
  run(d, f, 11, deer, open)
  assert.equal(d.mood, 'reporting')
  assert(dist(d, f) < 3, 'at your side')
  assert.match(dogSeen(d, f.x, f.z, true).doing, /back at your side, looking up at you, then north/)
  run(d, f, 14, deer, open)
  assert(dist(d, f) > 8, 'back to work')
})
test('A wolf brings a scout straight in, and he is never sent into deep water', () => {
  const { d, f } = patrol('ahead')
  run(d, f, 4, [{ id: 'wolf', kind: 'wolf', x: d.x, z: d.z - 50 }], open)
  assert(dist(d, f) < 3.5, `${dist(d, f)}`)
  const lakeAhead = { floor: (x, z) => (z < place.z - 85 ? -6 : 5) }
  const shore = patrol('ahead', 20, lakeAhead)
  assert(!shore.d.swimming && lakeAhead.floor(shore.d.x, shore.d.z) > 0)
})
test('Told to stay he waits, and a snack is always the best thing that ever happened', () => {
  const f = { ...place, yaw: 0, pace: 4 },
    d = dog({ x: place.x + 1, z: place.z })
  assert.match(giveJob(d, 'fetch'), /knows: close, ahead, behind, roam, stay/)
  giveJob(d, 'stay')
  run(d, f, 30, [], open, () => (f.z -= 4))
  assert(dist(d, place) < 2 && d.mood === 'lying down')
  assert.match(treat(d, { x: d.x + 1, z: d.z }), /^Biscuit/)
  run(d, f, 1, [], open)
  assert.equal(d.mood, 'happy')
  giveJob(d, 'close')
  run(d, f, 5, [], open)
  assert(dist(d, f) < 5, 'and he comes when called')
})
