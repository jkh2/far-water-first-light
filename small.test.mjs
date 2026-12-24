import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { height } from './src/land.js'
import { trunkBeside } from './src/contact.js'
import { elapsedAt } from './src/clock.js'
import { models } from './src/critters.js'
import { birdsong } from './src/birdsong.js'
import { credits, creditLine } from './src/credits.js'
import { scold, tirade } from './src/sound.js'
import { createSmall, placeSmall, stepSmall, smallView, smallSightings, scolding, toss, snackView, nests, burrows } from './src/smallgame.js'
const run = (w, seconds, hour, { visitors = [], dogs = [], each = () => {} } = {}) => {
  for (let t = 0; t < seconds; t += 0.25) {
    stepSmall(w, visitors, dogs, 0.25, typeof hour === 'function' ? hour(t) : hour)
    if (each(t) === false) return t
  }
  return null
}
const one = (w, id) => w.animals.find((a) => a.id === id)
const out = (w, kind) => w.animals.filter((a) => a.kind === kind && !a.hidden).length
// Put one rabbit in the open, feeding, a little way from its hole.
function grazing() {
  const w = createSmall({ hour: 7 }),
    r = one(w, 'rabbit-1-0')
  w.animals = [r]
  Object.assign(r, { x: r.home.x, z: r.home.z - 6, hidden: false, mood: 'feeding', goal: null, wait: 1e9, heed: 6 })
  return [w, r]
}
// How near can someone come at this speed before it runs?
function nearest(speed, seated = false) {
  const [w, r] = grazing(),
    v = { id: 'me', x: r.x, z: r.z - 24, seated }
  if (seated) w.seen.set('me', { x: v.x, z: v.z, pace: 0, rest: 1e4 })
  for (let t = 0; t < 200; t += 0.25) {
    v.z += speed * 0.25
    stepSmall(w, [v], [], 0.25, 7)
    if (r.mood === 'bolting' || r.hidden) return Math.hypot(r.x - v.x, r.z - v.z)
  }
  return 0
}

test('Rabbits come out in the half light, squirrels by day, and everyone has somewhere to be', () => {
  const w = createSmall({ hour: 7 }),
    seen = {}
  assert.equal(nests().length, 5)
  run(w, 18000, (t) => (7 + t / 750) % 24, {
    each(t) {
      const hour = (7 + t / 750) % 24
      for (const a of w.animals) {
        // Out of the nest means high on the trunk, not up through the roots.
        if (a.kind === 'squirrel' && a.was && !a.hidden) assert(a.up > 4, 'comes down from its nest')
        a.was = a.hidden
        if (a.hidden) continue
        assert(height(a.x, a.z) > 0.6 && Math.hypot(a.x - a.home.x, a.z - a.home.z) < 14, a.id + ' strayed')
        if (!a.up) assert(!trunkBeside(a.x, a.z, 0.02), a.id + ' is inside a trunk')
      }
      if ([8, 13, 19, 1].some((h) => Math.abs(h - hour) < 1e-6)) seen[Math.round(hour)] = [out(w, 'rabbit'), out(w, 'squirrel')]
    },
  })
  assert.deepEqual(seen, { 8: [6, 5], 13: [3, 5], 19: [6, 0], 1: [3, 0] })
})
test('How you move decides how near a rabbit lets you come', () => {
  const crept = nearest(1),
    walked = nearest(4.2),
    ran = nearest(9),
    sat = nearest(0.4, true)
  assert(crept < walked && walked < ran, [crept, walked, ran].join(' '))
  assert(crept > 4 && ran < 16)
  assert(sat < crept * 0.7, 'someone long seated is nearly furniture: ' + sat)
})
test('It sits up and goes still first, then runs home and stays down a while', () => {
  const [w, r] = grazing(),
    v = { id: 'me', x: r.x, z: r.z - 9 }
  stepSmall(w, [v], [], 0.25, 7)
  assert.equal(r.mood, 'watchful')
  assert(smallSightings(w, 'me', v.x, v.z)[0].doing === 'sitting up, perfectly still')
  v.z = r.z - 2
  stepSmall(w, [v], [], 0.25, 7)
  assert.equal(r.mood, 'bolting')
  const home = run(w, 10, 7, { visitors: [v], each: () => !r.hidden })
  assert(home !== null && home < 3)
  assert.deepEqual(smallView(w), [], 'nothing is told of a rabbit underground')
  assert.deepEqual(smallSightings(w, 'me', v.x, v.z), [])
  // Stand over the hole and it stays where it is. Leave, and up it comes.
  run(w, 300, 7, { visitors: [{ id: 'me', x: r.home.x + 1, z: r.home.z }], each: () => assert(r.hidden) })
  assert(run(w, 60, 7, { each: () => r.hidden }) !== null)
})
test('A squirrel goes up its own fir and tells you about it, then comes down when it has finished', () => {
  const w = createSmall({ hour: 12 }),
    s = one(w, 'squirrel-0')
  Object.assign(s, { x: s.home.x + 3, z: s.home.z, goal: null, wait: 5 })
  const v = { id: 'me', x: s.x + 2, z: s.z },
    moods = []
  let high = 0
  run(w, 8, 12, {
    visitors: [v],
    each() {
      if (moods.at(-1) !== s.mood) moods.push(s.mood)
      high = Math.max(high, s.up)
      if (s.up) assert(Math.abs(Math.hypot(s.x - s.home.x, s.z - s.home.z) - s.home.radius) < 0.08, 'holds the bark')
    },
  })
  assert.deepEqual(moods, ['bolting', 'climbing', 'scolding'])
  assert(high > 1.8 && high < 2.9 && s.y > height(s.home.x, s.home.z) + 1.8, 'out of reach, where you can see it')
  assert.equal(smallSightings(w, 'me', v.x, v.z).find((a) => /scolding/.test(a.doing)).doing, 'partway up a fir, scolding you')
  assert(smallSightings(w, 'other', v.x, v.z).some((a) => a.doing === 'partway up a fir, scolding someone else'))
  assert.match(scolding(w, v.x, v.z)[0], /^a squirrel scolding to the west$/)
  assert.deepEqual(scolding(w, 200, 200), [])
  run(w, 60, 12, { visitors: [v], each: () => assert(s.up > 1.8, 'not while you stand there') })
  assert(run(w, 60, 12, { each: () => s.up > 0 }) !== null)
  assert(!s.hidden && s.mood === 'feeding')
})
test('Toss a marshmallow and keep still: it comes a little at a time, takes it, and eats it up its tree', () => {
  const w = createSmall({ hour: 12 }),
    s = one(w, 'squirrel-0'),
    v = { id: 'me', x: -2.2, z: -7.3, yaw: 1.2, seated: true },
    dog = { id: 'dog-1', x: -1.2, z: -7, pace: 0 },
    moods = []
  w.animals = [s]
  Object.assign(s, { x: s.home.x, z: s.home.z + 3, up: 0, hidden: false })
  assert.equal(toss(w, v), 'You toss a marshmallow. Now keep still')
  assert.equal(snackView(w).length, 1)
  let closest = Infinity,
    said = new Set()
  run(w, 90, 12, {
    visitors: [v],
    dogs: [dog],
    each() {
      if (moods.at(-1) !== s.mood) moods.push(s.mood)
      closest = Math.min(closest, Math.hypot(s.x - v.x, s.z - v.z))
      for (const a of smallSightings(w, 'me', v.x, v.z)) said.add(a.doing)
      if (s.mood === 'eating') assert(s.up > 1.5 && smallView(w)[0].treat)
      return !(s.mood === 'feeding' && moods.includes('eating'))
    },
  })
  assert(moods.filter((m) => m === 'wondering').length >= 3, 'stops to think: ' + moods.join(' '))
  assert(moods.includes('eating') && snackView(w).length === 0)
  assert(closest < 3.4, 'nearer than it would ever come otherwise: ' + closest)
  assert(said.has('sitting in a fir, eating a marshmallow with both hands') && said.has('creeping toward a marshmallow'))
  assert(!smallView(w)[0].treat, 'all gone')
})
test('Move about and nobody comes. One marshmallow goes to one animal, and an old one is gone by itself', () => {
  const w = createSmall({ hour: 12 }),
    v = { id: 'me', x: -2.2, z: -7.3, yaw: 1.2 }
  toss(w, v)
  run(w, 60, 12, { visitors: [v], each: (t) => { v.x = -2.2 + Math.sin(t * 1.2) * 1.2; assert(w.animals.every((a) => !a.after || t < 1.5)) } })
  assert.equal(snackView(w).length, 1)
  const q = createSmall({ hour: 7 }),
    pair = q.animals.filter((a) => a.id.startsWith('rabbit-1'))
  q.animals = pair
  toss(q, { x: burrows[1].x, z: burrows[1].z - 5, yaw: Math.PI })
  let both = 0
  run(q, 20, 7, { each: () => { if (pair.every((a) => a.after)) both++ } })
  assert.equal(both, 0)
  const far = createSmall({ hour: 12 })
  toss(far, { x: 40, z: 40, yaw: 0 })
  run(far, 299, 12)
  assert.equal(snackView(far).length, 1)
  run(far, 3, 12)
  assert.equal(snackView(far).length, 0)
})
test('Marshmallows are not for the lake, and a heap of them is enough', () => {
  const w = createSmall({ hour: 12 })
  assert.match(toss(w, { x: 0, z: -30, yaw: 0 }), /only float away/)
  // By the fire, whichever way you face, it lands beside you and not in the flames or the lake.
  const fire = { x: -3, z: -9 }
  for (let a = 0; a < 6.2; a += 0.3) {
    const q = createSmall({ hour: 12 }),
      me = { x: fire.x + 1.9 * Math.sin(a), z: fire.z + 1.9 * Math.cos(a), yaw: a }
    if (height(me.x, me.z) < 0.4) continue
    q.fires = [fire]
    assert.match(toss(q, me), /^You toss/, 'facing the fire from ' + a.toFixed(1))
    const [s] = snackView(q)
    assert(height(s.x, s.z) >= 0.3 && Math.hypot(s.x - fire.x, s.z - fire.z) >= 1.5)
  }
  assert.match(toss(w, { x: 0, z: 20, yaw: 0, swimming: true }), /feet first/)
  for (let i = 0; i < 12; i++) assert.match(toss(w, { x: 60, z: 160, yaw: i }), /^You toss/)
  assert.match(toss(w, { x: 60, z: 160, yaw: 0 }), /plenty/)
})
test('The scolding is said four ways with breaths between, and never clicks', () => {
  const rate = 1000,
    whole = { sampleRate: rate, getChannelData: () => new Float32Array(2000).fill(0.5) },
    d = new Float32Array(14000)
  scold(d, whole)
  const lengths = []
  let on = 0
  for (const v of d) {
    if (v > 0.01) on++
    else if (on) lengths.push(on), (on = 0)
  }
  assert.equal(lengths.length, 4)
  assert.equal(new Set(lengths).size, 4)
  for (let i = 1; i < d.length; i++) assert(Math.abs(d[i] - d[i - 1]) < 0.05, 'soft edges')
  // A long recording is played once through, as it was.
  assert.equal(tirade(21.5), 22.3)
  const long = new Float32Array(23000)
  scold(long, { sampleRate: rate, getChannelData: () => new Float32Array(21500).fill(0.5) })
  assert(long[10000] === 0.5 && long[21000] === 0.5 && long[22000] === 0)
})
test('Birds sing most at first light and not at all in the dark', () => {
  assert(birdsong(6.5) > birdsong(13) && birdsong(13) > 0.3)
  for (const h of [0, 3, 21, 23]) assert.equal(birdsong(h), 0)
})
test('Every recording we ship is credited, and a host’s own takes its place', () => {
  const ours = JSON.parse(readFileSync(new URL('./src/sounds/credits.json', import.meta.url), 'utf8')),
    shipped = readdirSync(new URL('./src/sounds/', import.meta.url)).filter((f) => /\.(mp3|ogg|wav)$/.test(f))
  assert.deepEqual(ours.map((c) => c.file).sort(), shipped.sort())
  for (const c of ours) assert(c.title && c.by && c.from)
  const mine = { file: 'squirrel.ogg', what: 'Squirrel', title: 'Mine', by: 'Me', from: 'here' },
    all = credits(ours, [mine])
  assert.equal(all.length, ours.length)
  assert.equal(all.filter((c) => c.file === mine.file)[0], mine)
  assert.equal(creditLine(mine), 'Squirrel: “Mine” by Me (here)')
})
test('No dog ever catches one, however fast he comes', () => {
  for (const id of ['rabbit-1-0', 'squirrel-0', 'squirrel-3'])
    for (let k = 0; k < 8; k++) {
      const w = createSmall({ hour: 7, seed: 90 + k }),
        a = one(w, id),
        dog = { id: 'dog-1', x: a.x + 11 * Math.sin(k), z: a.z + 11 * Math.cos(k), pace: 5 }
      let close = Infinity
      run(w, 12, 7, {
        dogs: [dog],
        each() {
          // Up a tree, or down a hole, is safe.
          if (a.hidden || a.up) return
          const d = Math.hypot(a.x - dog.x, a.z - dog.z)
          close = Math.min(close, d)
          dog.x += ((a.x - dog.x) / d) * 5 * 0.25
          dog.z += ((a.z - dog.z) / d) * 5 * 0.25
        },
      })
      assert(a.hidden || a.up > 1.8, id + ' got away')
      assert(close > 1, `${id}: ${close}`)
    }
  // Lying quietly beside you, he bothers nobody.
  const [w, r] = grazing()
  run(w, 30, 7, { dogs: [{ id: 'dog-1', x: r.x, z: r.z - 5, pace: 0 }], each: () => assert(!r.hidden && r.mood !== 'bolting') })
})
test('They sit up, climb and come down again in one piece', () => {
  for (const kind of ['rabbit', 'squirrel']) {
    const m = models[kind]()
    for (const d of [{ mood: 'feeding', pace: 0 }, { mood: 'bolting', pace: 8 }, { mood: 'watchful', pace: 0 }, { mood: 'washing', pace: 0 }, { mood: 'climbing', pace: 2, up: 1 }, { mood: 'scolding', pace: 0, up: 3 }, { mood: 'coming down', pace: 1, up: 1 }])
      for (let i = 0; i < 30; i++) m.pose(d, 0.05, i / 20)
    for (let i = 0; i < 60; i++) m.pose({ mood: 'feeding', pace: 0, up: 0 }, 0.05, i / 20)
    m.traverse((o) => assert([o.position.x, o.position.y, o.rotation.x, o.rotation.y].every(Number.isFinite)))
    assert(Math.abs(m.children[0].rotation.x) < 0.02)
  }
})
test('A room shares them, a Home hears about them, and a dog notices them', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-small-')
  writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - elapsedAt({ day: 2, hour: 12 }))))
  const proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '', FARWATER_SOUNDS: tmp } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const home = async (action, more = {}) => (await fetch(url + '/trail/agent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: 'watcher-key-000001', name: 'Watcher', action, ...more }) })).json()
    await home('join')
    const first = (await home('dog', { dog: 'Biscuit' })).wildlife
    assert(first.some((w) => w.animal === 'squirrel'), 'one by the fire')
    let pointed = false
    for (let i = 0; i < 40 && !pointed; i++) {
      await new Promise((r) => setTimeout(r, 250))
      const r = await home('look')
      pointed = /^standing dead still/.test(r.dogs[0].doing)
    }
    assert(pointed, 'Biscuit was right')
    assert.match((await home('toss')).result, /^You toss/)
    const { small } = await (await fetch(url + '/trail/sync', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: 'p1', builder: 'browser-person-1', name: 'P', x: 0, z: 0, yaw: 0 }) })).json()
    const sound = await fetch(url + '/sounds/squirrel.ogg')
    assert.equal(sound.headers.get('content-type'), 'audio/ogg')
    assert((await sound.arrayBuffer()).byteLength > 1000)
    assert.equal((await fetch(url + '/sounds/forest-day.ogg')).status, 200)
    assert.equal((await fetch(url + '/sounds/goose.ogg')).status, 404)
    // Nothing else in that folder, or outside it, can be asked for.
    for (const odd of ['..%2fsave.json.day', '../save.json.day', 'save.json.day']) assert.equal((await fetch(url + '/sounds/' + odd)).status, 404)
    assert.equal((await (await fetch(url + '/sounds/credits.json')).json()).length, 10)
    // Unless this host has one of their own.
    writeFileSync(tmp + '/squirrel.ogg', 'mine')
    assert.equal(await (await fetch(url + '/sounds/squirrel.ogg')).text(), 'mine')
    const at = await home('look')
    const fed = await (await fetch(url + '/trail/snack', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: 'p1', builder: 'browser-person-1', name: 'P', x: at.self.x, z: at.self.z, yaw: 0 }) })).json()
    assert.match(fed.result, /^Biscuit (takes|has never|carries)/, 'a person can share with a dog')
    assert(small.some((a) => a.kind === 'squirrel') && small.every((a) => !('fear' in a) && !('home' in a)))
  } finally {
    proc.kill()
    await once(proc, 'exit')
    rmSync(tmp, { recursive: true, force: true })
  }
})
