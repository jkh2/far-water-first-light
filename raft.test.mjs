// The raft: built of wood, carries three and a dog, and stays where you leave her.
import test from 'node:test'
import assert from 'node:assert/strict'
import { createRafts, savedRafts, raftView, launch, board, leave, paddle, aground, aboard, report, muster, onRaft, seats, raftWood, berth, landing } from './src/raft.js'
import { height } from './src/land.js'
// First Light's own beach, facing the lake to the north.
const shore = (() => {
  for (let z = 0; z > -60; z -= 0.25) if (height(0, z) < 0.05) return { x: 0, z: z + 0.5, yaw: 0 }
})()
const rich = () => true,
  afloat = (who = 'me') => {
    const w = createRafts(),
      made = launch(w, who, shore, [], rich)
    assert(made.raft, made.error)
    return { w, r: made.raft }
  }
test('She takes wood, and goes in where there is water to float her', () => {
  const w = createRafts()
  let paid = 0
  assert.match(launch(w, 'me', shore, [], () => false).error, /12 wood/)
  assert.equal(w.list.length, 0)
  const { raft } = launch(w, 'me', shore, [], (n) => (paid = n))
  assert.equal(paid, raftWood)
  assert(!aground(raft, []))
  assert(Math.hypot(raft.x - shore.x, raft.z - shore.z) < 8)
  let asked = 0
  assert(launch(createRafts(), 'me', { ...shore, z: shore.z + 60, yaw: Math.PI }, [], () => ++asked).error)
  assert.equal(asked, 0, 'nothing is paid for a raft you can’t have')
  assert(launch(w, 'me', { ...shore, swimming: true }, [], rich).error)
})
test('Three fit, the first has the paddle, and a fourth is told so', () => {
  const { w, r } = afloat()
  assert.equal(board(w, 'a', r).seat, 0)
  assert.equal(board(w, 'b', r).seat, 1)
  assert.equal(board(w, 'c', r).seat, 2)
  assert.match(board(w, 'd', r).error, /taken/)
  assert(board(w, 'a', r).error)
  assert(board(createRafts(), 'a', r).error)
  const spots = seats.map((s) => onRaft(r, s))
  for (const [i, a] of spots.entries()) for (const b of spots.slice(i + 1)) assert(Math.hypot(a.x - b.x, a.z - b.z) > 0.9)
  assert(board(afloat().w, 'e', { x: r.x + 9, z: r.z }).error, 'out of reach')
})
test('When the paddler steps off, a friend takes the paddle', () => {
  const { w, r } = afloat()
  for (const id of ['a', 'b']) board(w, id, r)
  leave(w, 'a', [])
  assert.deepEqual(r.crew, ['b', null, null])
  board(w, 'c', r)
  muster(w, (id) => id !== 'b')
  assert.deepEqual(r.crew, ['c', null, null])
})
test('Forward is where she points, right is to starboard, and she is slow to start and stop', () => {
  const { w, r } = afloat()
  for (let i = 0; i < 8; i++) paddle(r, 1, 0, 0.5, [])
  const speed = r.v
  assert(speed > 4 && speed < 5.7, `${speed}`)
  assert(r.z < shore.z - 10)
  paddle(r, 0, 0, 0.5, [])
  assert(r.v > speed * 0.6, 'she carries on')
  const yaw = r.yaw
  paddle(r, 0, 1, 0.5, [])
  assert(r.yaw < yaw, 'to the right')
  for (let i = 0; i < 40; i++) paddle(r, 0, 0, 0.5, [])
  assert.equal(r.v, 0)
  assert(w)
})
test('She never climbs the beach, at any frame rate, and can always back off it', () => {
  for (const dt of [0.016, 0.1, 0.9]) {
    const { r } = afloat()
    r.yaw = Math.PI
    for (let t = 0; t < 20; t += dt) {
      paddle(r, 1, Math.sin(t), dt, [])
      assert(!aground(r, []), `aground at ${t.toFixed(1)} s, dt ${dt}`)
    }
    const at = { x: r.x, z: r.z }
    let away = 0
    for (let t = 0; t < 12; t += dt) {
      paddle(r, -1, 0, dt, [])
      away = Math.max(away, Math.hypot(r.x - at.x, r.z - at.z))
    }
    assert(away > 3, `backed off ${away.toFixed(1)} m`)
  }
})
test('A dock stops her, and two rafts don’t pass through each other', () => {
  const { w, r } = afloat(),
    snap = (n) => Math.round(n / 3) * 3,
    pieces = [-3, 0, 3].map((x) => ({ kind: 'deck', x: snap(r.x) + x, z: snap(r.z - 12), y: 1 }))
  for (let i = 0; i < 40; i++) paddle(r, 1, 0, 0.25, pieces)
  assert(r.z > snap(r.z - 12) && !aground(r, pieces))
  const far = r.z
  assert(far > pieces[0].z + 1.5)
  const other = launch(w, 'you', shore, [], rich).raft
  if (other) {
    for (let i = 0; i < 60; i++) paddle(other, 1, 0, 0.25, [], w)
    assert(Math.hypot(other.x - r.x, other.z - r.z) >= 3.05)
  }
})
test('Near land you drop anchor and step onto it; out in the lake you go over the side', () => {
  const { w, r } = afloat()
  board(w, 'a', r)
  const at = { x: r.x, z: r.z },
    off = leave(w, 'a', [])
  assert.match(off.result, /anchor/)
  assert(height(off.x, off.z) > -0.3)
  assert.deepEqual({ x: r.x, z: r.z }, at, 'she stays right there')
  board(w, 'a', r)
  for (let i = 0; i < 24; i++) paddle(r, 1, 0, 0.5, [])
  assert.equal(landing(r, []), null)
  const over = leave(w, 'a', [])
  assert.match(over.result, /over the side/)
  assert(height(over.x, over.z) < -1)
  assert.equal(r.v, 0)
})
test('One raft each. A new one replaces the old, unless someone is on it', () => {
  const { w, r } = afloat()
  for (let i = 0; i < 12; i++) paddle(r, 1, 0, 0.5, [])
  board(w, 'b', r)
  assert.match(launch(w, 'me', shore, [], rich).error, /aboard/)
  leave(w, 'b', [])
  assert(launch(w, 'me', shore, [], rich).raft)
  assert.equal(w.list.length, 1)
})
test('She is still there tomorrow, with nobody aboard, and her owner’s key stays home', () => {
  const { w, r } = afloat('k1:secret')
  board(w, 'a', r)
  const again = createRafts(JSON.parse(JSON.stringify(savedRafts(w))))
  assert.deepEqual([again.list[0].x, again.list[0].z, again.list[0].crew], [r.x, r.z, [null, null, null]])
  assert.notEqual(launch(again, 'you', { ...shore, x: 30 }, [], rich).raft?.id, r.id)
  assert(!JSON.stringify(raftView(w)).includes('secret'))
})
test('A room only believes the paddler, and only what a raft could do', () => {
  const { w, r } = afloat()
  board(w, 'a', r)
  board(w, 'b', r)
  const said = (more) => ({ id: r.id, x: r.x, z: r.z - 1, yaw: 0, v: 2, ...more })
  assert(!report(w, 'b', said(), 0.25, []), 'a passenger can’t steer')
  assert(!report(w, 'a', said({ z: r.z - 80 }), 0.25, []), 'nor can she fly')
  assert(!report(w, 'a', said({ x: NaN }), 0.25, []))
  assert(!report(w, 'a', { ...said(), x: shore.x, z: shore.z + 1 }, 1, []), 'nor sail on land')
  const z = r.z
  assert(report(w, 'a', said({ v: 99 }), 0.25, []))
  assert(r.z === z - 1 && r.v < 6)
  assert(aboard(w, 'b') === r)
  assert(berth(w, shore, []) === null || Math.hypot(berth(w, shore, []).x - r.x, berth(w, shore, []).z - r.z) >= 3.1)
})
test('In a shared room: build, paddle, a Home and a dog come along, and she outlives the host', { timeout: 30000 }, async () => {
  const { spawn } = await import('node:child_process'),
    { mkdtempSync, writeFileSync, rmSync } = await import('node:fs'),
    { createHmac } = await import('node:crypto'),
    { tmpdir } = await import('node:os'),
    tmp = mkdtempSync(tmpdir() + '/farwater-raft-'),
    salt = 'a'.repeat(72),
    builder = 'builder-for-the-raft-test',
    mine = 'k1:' + createHmac('sha256', salt).update('visitor-' + builder).digest('hex')
  writeFileSync(tmp + '/save.json.salt', salt)
  writeFileSync(tmp + '/save.json.gathered', JSON.stringify({ packs: [[mine, { wood: raftWood + 3, stone: 0 }]] }))
  let proc, url
  const open = () =>
      new Promise((ready, fail) => {
        proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' }, stdio: ['ignore', 'pipe', 'pipe'] })
        let said = ''
        for (const s of [proc.stdout, proc.stderr]) s.on('data', (b) => {
          said += b
          const m = said.match(/http:\/\/[^\s:]+:(\d+)/)
          if (m) ready((url = 'http://127.0.0.1:' + m[1]))
        })
        proc.on('exit', () => fail(Error(said)))
      }),
    shut = () => new Promise((r) => (proc.removeAllListeners('exit'), proc.on('exit', r), proc.kill())),
    post = async (path, body) => {
      const res = await fetch(url + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      assert.equal(res.status, 200, path + ' ' + (await res.clone().text()))
      return res.json()
    },
    me = { id: 'james-1', name: 'James', builder, x: shore.x, z: shore.z, y: 0, yaw: 0 },
    home = (action, more) => post('/trail/agent', { key: 'a-home-of-its-own', name: 'Claude', action, ...more }),
    wait = (ms) => new Promise((r) => setTimeout(r, ms))
  try {
    await open()
    await post('/trail/sync', me)
    await home('dog', { dog: 'Biscuit' })
    const made = await post('/trail/raft', { ...me, what: 'launch' })
    assert.match(made.result, /lash the logs/)
    assert.equal(made.gathered.pack.wood, 3)
    assert(!JSON.stringify(made.rafts).includes('k1:'))
    assert.match((await post('/trail/raft', { ...me, what: 'launch' })).result, /12 wood|close to the edge/)
    assert.match((await post('/trail/raft', { ...me, what: 'board' })).result, /paddle/)
    for (let i = 0; i < 40; i++) {
      const at = await home('look')
      const d = Math.hypot(shore.x - at.self.x, shore.z - at.self.z)
      if (d < 3) break
      await home('walk', { east: shore.x - at.self.x, north: at.self.z - shore.z })
    }
    // His screen has him at the stern now.
    Object.assign(me, onRaft(made.rafts[0], seats[0]))
    await post('/trail/sync', me)
    assert.match((await home('follow', { who: 'James' })).result, /Keeping step/)
    let look
    for (let i = 0; i < 25; i++) {
      await post('/trail/sync', me)
      await wait(120)
      look = await home('look')
      if (look.rafts[0].you) break
    }
    assert.equal(look.rafts[0].you, 'are aboard')
    assert.equal(look.self.swimming, false)
    assert.deepEqual(look.rafts[0].aboard, ['James', 'Claude'])
    // James paddles out, as his browser would.
    const raft = made.rafts[0]
    let sync
    for (let i = 0; i < 10; i++) {
      await wait(260)
      raft.z -= 1.2
      sync = await post('/trail/sync', { ...me, x: raft.x, z: raft.z, helm: { id: raft.id, x: raft.x, z: raft.z, yaw: raft.yaw, v: 4 } })
    }
    assert(Math.abs(sync.rafts[0].z - raft.z) < 0.01, 'the room agrees where she is')
    await wait(300)
    look = await home('look')
    assert(Math.hypot(look.self.x - raft.x, look.self.z - raft.z) < 1.5, 'and carries the Home')
    assert(look.self.y > 0 && !look.self.swimming)
    assert.match(look.dogs[0].doing, /bow/)
    assert(look.dogs[0].distance < 3)
    assert.match((await home('walk', { east: 0, north: 5 })).result, /friend has the paddle/)
    assert.match((await home('ashore')).result, /over the side|ashore/)
    await post('/trail/raft', { ...me, x: raft.x, z: raft.z, what: 'leave' })
    // Alone, a Home can paddle too.
    look = await home('look')
    if (Math.hypot(look.self.x - raft.x, look.self.z - raft.z) > 3) await home('walk', { east: raft.x - look.self.x, north: look.self.z - raft.z })
    assert.match((await home('board')).result, /paddle/)
    const before = (await home('look')).rafts[0]
    const rowed = await home('walk', { east: 8, north: 0 })
    assert(rowed.moved.covered > 5, JSON.stringify(rowed.moved))
    assert(rowed.rafts[0].x > before.x + 3)
    await home('ashore')
    const left = (await home('look')).rafts[0]
    await shut()
    await open()
    const again = await post('/trail/sync', { ...me, id: 'james-2' })
    assert(Math.hypot(again.rafts[0].x - left.x, again.rafts[0].z - left.z) < 0.01)
    assert.deepEqual(again.rafts[0].crew, [null, null, null])
  } finally {
    await shut()
    rmSync(tmp, { recursive: true, force: true })
  }
})
