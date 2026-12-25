import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { height } from './src/land.js'
import { elapsedAt } from './src/clock.js'
import { createDucks, stepDucks, ducksView, ducksSeen, due, cove, visits } from './src/ducks.js'
import { mallard } from './src/flock.js'
const run = (f, seconds, hour, { others = [], each = () => {} } = {}) => {
  for (let t = 0; t < seconds; t += 0.25) {
    stepDucks(f, others, 0.25, typeof hour === 'function' ? hour(t) : hour)
    if (each(t) === false) return t
  }
  return null
}
const calm = { id: 'me', pace: 0, ease: 1 }

test('They come twice a day and leave by themselves, over the hills and never through them', () => {
  const f = createDucks({ hour: 12 }),
    modes = []
  run(f, 18000, (t) => (12 + t / 750) % 24, {
    each(t) {
      if (modes.at(-1) !== f.mode) modes.push(f.mode)
      for (const d of ducksView(f)) {
        assert(d.y >= Math.max(0, height(d.x, d.z)) - 1e-9, `${f.mode} through the ground at ${d.x.toFixed()}, ${d.z.toFixed()}`)
        assert(d.pace < 30, 'no faster than a duck: ' + d.pace)
        if (f.mode === 'here') assert(d.y === 0 && height(d.x, d.z) < -0.4 && Math.hypot(d.x - cove.x, d.z - cove.z) < 26, 'afloat in the cove')
      }
    },
  })
  assert.deepEqual(modes, ['away', 'coming', 'here', 'going', 'away', 'coming', 'here', 'going', 'away'])
  assert(!due(12) && !due(23) && due(visits[0][0]) && due(18))
})
test('They land one after another, each in its own place on the water', () => {
  const f = createDucks({ hour: 16 }),
    order = [],
    when = new Set()
  run(f, 40, 16.5, { each: (t) => { for (const d of f.ducks) if (d.mood === 'landing' && !order.includes(d.id)) order.push(d.id), when.add(t) } })
  assert(when.size >= 4, 'not all in the same splash')
  assert.deepEqual(order, ['duck-0', 'duck-1', 'duck-2', 'duck-3', 'duck-4'])
  assert.equal(f.mode, 'here')
})
test('Swim gently and they only edge away. Rush them and they are gone, for a good while', () => {
  const f = createDucks({ hour: 17 }),
    d = f.ducks[2],
    before = { x: d.x, z: d.z }
  let edged = false
  run(f, 6, 17, { others: [{ ...calm, x: d.x + 4, z: d.z }], each: () => { edged ||= d.mood === 'edging away' } })
  assert(edged)
  assert.equal(f.mode, 'here')
  assert(Math.hypot(d.x - before.x - 4, d.z - before.z) > 5, 'gave them room')
  // Someone quiet on the shore is nothing to them.
  const g = createDucks({ hour: 17 })
  run(g, 60, 17, { others: [{ ...calm, x: 0, z: -9 }], each: () => assert(g.mode === 'here' && g.ducks.every((k) => k.mood !== 'edging away')) })
  run(g, 1, 17, { others: [{ ...calm, pace: 9, x: g.ducks[0].x + 8, z: g.ducks[0].z }] })
  assert.equal(g.mode, 'going')
  run(g, 25, 17)
  assert.equal(g.mode, 'away')
  assert.equal(run(g, 200, 17, { each: () => g.mode === 'away' }), null)
  assert(run(g, 300, 17, { each: () => g.mode === 'away' }) !== null, 'but they forgive')
})
test('Nobody swims through them: they are off before you get there, and away from you', () => {
  for (const pace of [2, 4, 8])
    for (const from of [0, 1.5, 3, 4.5]) {
      const f = createDucks({ hour: 17 }),
        m = { x: f.ducks.reduce((s, d) => s + d.x, 0) / 5, z: f.ducks.reduce((s, d) => s + d.z, 0) / 5 },
        me = { ...calm, pace, x: m.x + Math.sin(from) * 40, z: m.z + Math.cos(from) * 40 },
        shown = []
      let nearest = Infinity,
        fled = false
      run(f, 60 / pace + 3, 17, {
        others: [me],
        each() {
          me.x -= Math.sin(from) * pace * 0.25
          me.z -= Math.cos(from) * pace * 0.25
          fled ||= f.mode === 'going'
          // What the swimmer sees is most of a second old.
          shown.push(f.ducks.map((d) => ({ x: d.x, y: d.y, z: d.z })))
          for (const d of shown.at(-5) ?? []) nearest = Math.min(nearest, Math.hypot(d.x - me.x, d.y, d.z - me.z))
        },
      })
      assert(fled, 'they went, at ' + pace)
      assert(nearest > 0.8, `passed through one at ${pace} m/s from ${from}: ${nearest.toFixed(2)}`)
    }
  // Whoever is nearest goes first.
  const g = createDucks({ hour: 17 }),
    d = g.ducks[4],
    was = g.ducks.map((k) => ({ x: k.x, z: k.z }))
  run(g, 0.75, 17, { others: [{ ...calm, pace: 8, x: d.x + 1, z: d.z }] })
  const gone = g.ducks.map((k, i) => Math.hypot(k.x - was[i].x, k.z - was[i].z))
  assert.equal(gone.indexOf(Math.max(...gone)), 4)
})
test('A Home is told of them as one flock, and hears them before it sees them', () => {
  const f = createDucks({ hour: 17 })
  const { wildlife, hear } = ducksSeen(f, 0, -9, 0.7)
  assert.equal(wildlife.length, 1)
  assert.deepEqual([wildlife[0].animal, wildlife[0].count, wildlife[0].toward], ['mallards', 5, 'north'])
  assert.deepEqual(hear, ['ducks talking among themselves to the north'])
  assert.deepEqual(ducksSeen(f, 0, 120, 19).wildlife, [], 'not through the woods')
  assert.deepEqual(ducksSeen(createDucks({ hour: 12 }), 0, -9, 0.7), { wildlife: [], hear: [] })
  const g = createDucks({ hour: 16 })
  run(g, 16, 16.5)
  assert.match(ducksSeen(g, 0, -9, 0.7).wildlife[0].doing, /^flying in/)
})
test('Wings fold away on the water and open in the air', () => {
  for (const kind of ['drake', 'hen']) {
    const m = mallard(kind),
      hold = (d) => { for (let i = 0; i < 60; i++) m.pose({ id: 'duck-1', pace: 0, y: 0, ...d }, 0.05, i / 20) },
      wings = () => m.children[0].children.filter((c) => Math.abs(c.position.x) > 0.05)
    hold({ mood: 'flying', y: 20, pace: 14 })
    assert(wings().length === 2 && wings().every((w) => w.visible && w.scale.x > 0.95))
    hold({ mood: 'dabbling' })
    assert(wings().every((w) => !w.visible) && m.children[0].rotation.x < -1.2, 'tail up')
    hold({ mood: 'paddling' })
    assert(Math.abs(m.children[0].rotation.x) < 0.05)
  }
})
test('A room shares them, and Biscuit has an opinion', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-ducks-')
  writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - elapsedAt({ day: 2, hour: 17 }))))
  const proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const post = async (path, body) => (await fetch(url + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json()
    const home = (action, more) => post('/trail/agent', { key: 'watcher-key-000001', name: 'Watcher', action, ...more })
    await home('join')
    const r = await home('walk', { east: 0, north: 8 })
    assert(r.wildlife.some((w) => w.animal === 'mallards'), 'seen from the shore')
    const { ducks } = await post('/trail/sync', { id: 'p1', builder: 'browser-person-1', name: 'P', x: 0, z: 0, yaw: 0 })
    assert.equal(ducks.length, 5)
    for (const f of ['ducks', 'ducks-away', 'underwater', 'strokes', 'deep']) assert.equal((await fetch(url + '/sounds/' + f + '.ogg')).status, 200)
  } finally {
    proc.kill()
    await once(proc, 'exit')
    rmSync(tmp, { recursive: true, force: true })
  }
})
