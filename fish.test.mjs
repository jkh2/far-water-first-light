import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { height } from './src/land.js'
import { elapsedAt } from './src/clock.js'
import { createFish, stepFish, fishView, fishSeen, homes, kinds, feeding } from './src/fish.js'
import { bodies } from './src/shoal.js'
import { createStrokes, strokes, atDepth } from './src/sound.js'
const run = (f, seconds, { bodies = [], each = () => {} } = {}) => {
  for (let t = 0; t < seconds; t += 0.25) {
    stepFish(f, bodies, 0.25)
    if (each(t) === false) return t
  }
  return null
}
const of = (f, kind) => f.fish.filter((d) => d.kind === kind)

test('Round the clock they stay in the water, off the bottom, and swim like fish', () => {
  for (const hour of [2, 7, 12, 18, 23]) {
    const f = createFish({ hour }),
      was = new Map()
    run(f, 900, {
      each(t) {
        for (const d of f.fish) {
          assert(d.y < 0 && d.y >= height(d.x, d.z) + 0.1, `${d.id} at ${d.y} over ${height(d.x, d.z)}, hour ${hour}`)
          assert(d.pace <= kinds[d.kind].dash + 0.01, d.id + ' going ' + d.pace)
          const w = was.get(d.id)
          assert(!w || Math.hypot(d.x - w.x, d.y - w.y, d.z - w.z) < 1.5, d.id + ' leapt')
          was.set(d.id, { x: d.x, y: d.y, z: d.z })
        }
      },
    })
    assert.equal(f.rises.length > 0, feeding(hour), 'rings only when they feed: ' + hour)
  }
})
test('The bass hunts the minnows. They burst apart, and there are always as many as before', () => {
  const f = createFish({ hour: 18 })
  let lunges = 0,
    bursts = 0,
    last = ''
  run(f, 1500, {
    each() {
      const now = of(f, 'bass').map((d) => d.mood).join() + of(f, 'minnows').map((d) => d.burst > 0).join()
      if (now !== last && now.includes('lunging') && !last.includes('lunging')) lunges++
      if (now.includes('true') && !last.includes('true')) bursts++
      last = now
    },
  })
  assert(lunges >= 3 && bursts >= 3, `${lunges} lunges, ${bursts} bursts`)
  assert.equal(f.fish.length, 21)
  const g = createFish({ hour: 1 })
  run(g, 900, { each: () => assert(of(g, 'bass').every((d) => d.mood !== 'lunging')) })
})
test('Nobody swims through a fish', () => {
  for (const kind of Object.keys(kinds))
    for (const pace of [1.85, 4.2, 9])
      for (const from of [0, 2, 4]) {
        const f = createFish({ hour: 12 }),
          d = of(f, kind)[0],
          me = { id: 'me', x: d.x + Math.sin(from) * 22, y: d.y - 1, z: d.z + Math.cos(from) * 22 },
          goal = { x: d.x, z: d.z },
          shown = []
        let nearest = Infinity
        run(f, 26 / pace, {
          bodies: [me],
          each() {
            me.x -= Math.sin(from) * pace * 0.25
            me.z -= Math.cos(from) * pace * 0.25
            if (height(me.x, me.z) > -1.5) return false
            shown.push(of(f, kind).map((k) => ({ x: k.x, y: k.y, z: k.z })))
            // Seen most of a second late.
            for (const k of shown.at(-5) ?? []) nearest = Math.min(nearest, Math.hypot(k.x - me.x, k.y - me.y - 1, k.z - me.z))
          },
        })
        assert(nearest > 0.35, `${kind} at ${pace} from ${from}: ${nearest.toFixed(2)} ${JSON.stringify(goal)}`)
      }
})
test('From someone faster than they are, they break to the side and not straight ahead', () => {
  let wide = 0
  for (let seed = 1; seed <= 30; seed++) {
    const f = createFish({ hour: 12, seed: seed * 31 }),
      d = of(f, 'bass')[0],
      was = { x: d.x, z: d.z },
      me = { id: 'me', x: d.x + 16, y: d.y - 1, z: d.z }
    run(f, 1.25, { bodies: [me], each: () => { me.x -= 2.25 } })
    if (Math.abs(d.z - was.z) > Math.abs(d.x - was.x)) wide++
  }
  assert(wide > 24, wide + ' of 30')
})
test('Keep still and the bluegills come to look, inside one breath. Splash and they scatter, then forgive', () => {
  const f = createFish({ hour: 12 }),
    me = { id: 'me', x: f.school.x + 5, y: -3.2, z: f.school.z + 4 },
    nearest = () => Math.min(...of(f, 'bluegill').map((d) => Math.hypot(d.x - me.x, d.z - me.z)))
  const took = run(f, 60, { bodies: [me], each: () => nearest() > 2.2 })
  assert(took !== null && took < 18, 'they took ' + took)
  run(f, 6, { bodies: [me] })
  assert(of(f, 'bluegill').some((d) => d.mood === 'curious'))
  // Kick at them.
  run(f, 1.5, { bodies: [me], each: () => { me.x -= 1 } })
  assert(of(f, 'bluegill').filter((d) => d.mood === 'darting' || d.mood === 'hiding').length >= 6)
  assert(run(f, 60, { each: () => of(f, 'bluegill').some((d) => d.mood === 'hiding' || d.mood === 'darting') }) !== null, 'but they come back')
  // Someone on shore is nothing to them.
  const g = createFish({ hour: 12 })
  run(g, 60, { bodies: [{ id: 'dry', x: 0, y: height(0, -9), z: -9 }], each: () => assert(g.fish.every((d) => !['curious', 'darting'].includes(d.mood) || d.kind === 'minnows')) })
})
test('Catfish keep to their log by day and prowl at night', () => {
  const far = (d) => Math.hypot(d.x - homes.log.x, d.z - homes.log.z),
    f = createFish({ hour: 12 })
  run(f, 120, { each: () => assert(of(f, 'catfish').every((d) => far(d) < 3 && d.mood === 'resting')) })
  stepFish(f, [], 0.25, 23)
  assert(run(f, 600, { each: () => of(f, 'catfish').every((d) => far(d) < 8) }) !== null, 'out they go')
  stepFish(f, [], 0.25, 9)
  assert(run(f, 600, { each: () => of(f, 'catfish').some((d) => d.mood !== 'resting') }) !== null, 'and home by morning')
})
test('Words for a Home: the fish from below, a ring from above, nothing through the lid', () => {
  const f = createFish({ hour: 12 }),
    s = f.school,
    under = fishSeen(f, s.x, s.z + 3, -3)
  const gills = under.find((w) => w.animal === 'bluegills')
  assert.equal(gills.count, 12)
  assert(gills.distance < 6 && gills.doing)
  assert.deepEqual(fishSeen(f, s.x, s.z + 3, -1.31), [])
  assert.deepEqual(fishSeen(f, 0, 100, 19), [])
  const g = createFish({ hour: 18 })
  run(g, 600, { each: () => !g.rises.length })
  assert.equal(fishSeen(g, 0, -9, 0.7)[0].animal, 'fish')
})
test('Every body is whole, one length long, and points north', () => {
  for (const [kind, make] of Object.entries(bodies)) {
    const g = make()
    g.computeBoundingBox()
    const { min, max } = g.boundingBox
    assert(min.z > -0.56 && min.z < -0.47 && Math.abs(max.z - 0.5) < 0.01, kind)
    assert(g.attributes.position.array.every(Number.isFinite) && g.attributes.normal.array.every(Number.isFinite), kind)
    assert.equal(g.attributes.tone.count, g.attributes.position.count)
  }
})
test('The deep takes over from the shallows as you go down, and neither is heard on top', () => {
  assert.deepEqual(atDepth(0), { shallow: 0, deep: 0 })
  assert.deepEqual(atDepth(1), { shallow: 1, deep: 0 })
  let last = atDepth(1)
  for (let d = 2; d < 30; d++) {
    const a = atDepth(d)
    assert(a.deep >= last.deep && a.shallow <= last.shallow && a.shallow > 0.3)
    last = a
  }
  assert.equal(last.deep, 1)
})
test('Under water every stroke is heard, and hanging still is silent', () => {
  const swim = (pace, seconds, under = true) => {
    const heard = createStrokes(() => 0.4),
      out = []
    for (let t = 0; t < seconds; t += 1 / 60) {
      const n = heard({ x: pace * t, y: -3, z: 0, under }, t)
      if (n !== null) out.push({ t, n })
    }
    return out
  }
  assert.deepEqual(swim(0, 20), [])
  assert.deepEqual(swim(4, 20, false), [])
  const easy = swim(1.85, 20),
    hard = swim(9, 20)
  assert(easy[0].t < 0.1 && easy.length > 16 && easy.length < 22, 'easy: ' + easy.length)
  assert(hard.length <= 20 / strokes.beat + 1, 'no rattling: ' + hard.length)
  for (let i = 1; i < hard.length; i++) assert(hard[i].n !== hard[i - 1].n && hard[i].n < strokes.count)
})
test('A room shares them', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-fish-')
  writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - elapsedAt({ day: 2, hour: 12 }))))
  const proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const post = async (path, body) => (await fetch(url + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json()
    const see = async () => (await post('/trail/sync', { id: 'p1', builder: 'browser-person-1', name: 'P', x: 0, z: 0, yaw: 0 })).fish
    const a = await see()
    assert.equal(a.fish.length, 21)
    await new Promise((r) => setTimeout(r, 1200))
    const b = await see()
    assert(b.fish.some((d, i) => Math.hypot(d.x - a.fish[i].x, d.z - a.fish[i].z) > 0.05), 'and they swim')
    assert.deepEqual(Object.keys(fishView(createFish())), Object.keys(b))
    const home = (action, more) => post('/trail/agent', { key: 'diver-key-0000001', name: 'Diver', action, ...more })
    await home('join')
    await home('walk', { east: -8, north: 0 })
    let r
    for (let i = 0; i < 5; i++) r = await home('walk', { east: 0, north: 6 })
    assert(!r.wildlife.some((w) => w.animal === 'bluegills'), 'not from above')
    await home('dive')
    r = await home('dive')
    assert(r.wildlife.some((w) => ['bluegills', 'minnows', 'largemouth bass', 'carp'].includes(w.animal)), JSON.stringify(r.wildlife))
  } finally {
    proc.kill()
    await once(proc, 'exit')
    rmSync(tmp, { recursive: true, force: true })
  }
})
