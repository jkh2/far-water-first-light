import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { height } from './src/land.js'
import { forest } from './src/forest.js'
import { trunkBeside } from './src/contact.js'
import { besidePath, dry } from './src/trail.js'
import { elapsedAt } from './src/clock.js'
import { deer } from './src/deer.js'
import { createHerd, stepHerd, partOfDay, beds, trails, nook, meadow, sightings, herdView, tracksAt, placeHerd } from './src/wildlife.js'
const centre = (herd) => ['x', 'z'].map((k) => herd.deer.reduce((a, d) => a + d[k], 0) / herd.deer.length)
const from = (herd, p) => Math.hypot(centre(herd)[0] - p.x, centre(herd)[1] - p.z)
// Live through the hours at the world's own pace. Twenty-four take five of ours.
function live(herd, start, hours, each = () => {}, visitors = []) {
  for (let s = 0; s < hours * 750; s += 0.25) {
    const hour = (start + s / 750) % 24
    stepHerd(herd, visitors, 0.25, hour)
    if (each(hour, s) === false) return hour
  }
}

test('They feed at both ends of the day, lie up under the firs between, and rest in the open at night', () => {
  const herd = createHerd({ hour: 7 }),
    drank = { morning: 0, evening: 0 },
    slept = new Set()
  let beddedDown = 0,
    midday = 0,
    dark = 0,
    late = 0
  live(herd, 7, 24, (hour) => {
    for (const d of herd.deer) {
      assert(height(d.x, d.z) > -0.06, 'dry feet')
      if (d.mood === 'drinking') drank[hour < 12 ? 'morning' : 'evening']++
    }
    if (hour > 10.6 && hour < 16) {
      midday++
      if (from(herd, beds[0]) < 12) beddedDown++
      for (const d of herd.deer) if (d.lying) slept.add(d.id)
    }
    if (hour > 22.5 || hour < 4.4) {
      dark++
      if (from(herd, meadow) < 16 && herd.deer.some((d) => d.lying)) late++
    }
    if ((hour > 5 && hour < 10) || (hour > 17 && hour < 22)) assert(herd.deer.every((d) => !d.lying), 'nobody lies down to feed')
  })
  assert.equal(beddedDown, midday)
  assert.equal(slept.size, 5)
  assert(late > dark * 0.9)
  assert(drank.morning && drank.evening)
})
test('Lying up is not one long sleep: each gets up to stretch and lies down again in its own place', () => {
  const herd = createHerd({ hour: 11 }),
    rose = new Map()
  let were = herd.deer.map((d) => d.lying)
  live(herd, 11, 4.5, () => {
    herd.deer.forEach((d, i) => {
      if (were[i] && !d.lying) rose.set(i, (rose.get(i) || 0) + 1)
      if (!were[i] && d.lying) {
        const spot = nook(beds[0], d)
        assert(Math.hypot(spot.x - d.x, spot.z - d.z) < 2, 'own place')
      }
    })
    were = herd.deer.map((d) => d.lying)
  })
  assert.equal(rose.size, 5)
  for (const n of rose.values()) assert(n >= 2 && n <= 8, 'rose ' + n)
})
test('They go in single file along the same worn way, the mother first with the fawn behind her', () => {
  const herd = createHerd({ hour: 9.9 }),
    way = trails()[0]
  let off = 0,
    n = 0,
    first = null
  live(herd, 9.9, 1, () => {
    for (const d of herd.deer)
      if (d.file && d.file.n > 2 && d.pace) {
        n++
        off = Math.max(off, besidePath(way, d.x, d.z).d)
        first ??= d
      }
  })
  assert(n > 500)
  assert(off < 2.6, 'strayed ' + off)
  assert(first.mother)
  for (const w of trails()) for (const p of w) assert(dry(p.x, p.z) && !trunkBeside(p.x, p.z, 0.4))
})
test('Their beds are in deep shade, dry and clear of the trunks', () => {
  for (const b of beds) {
    assert(forest(b.x, b.z) > 0.54)
    const spots = createHerd().deer.map((d) => nook(b, d))
    for (const [i, s] of spots.entries()) {
      assert(height(s.x, s.z) > 2 && !trunkBeside(s.x, s.z, 0.9))
      if (i === 4) assert(Math.hypot(s.x - spots[1].x, s.z - spots[1].z) < 2, 'the fawn sleeps beside its mother')
      for (const o of spots.slice(i + 1)) assert(Math.hypot(s.x - o.x, s.z - o.z) > 1.2, 'room to lie down')
    }
  }
})
test('Frightened out of one bed, they settle in the other. Someone far off or still leaves them be', () => {
  const herd = createHerd({ hour: 12 })
  live(herd, 12, 0.3, () => {}, [{ key: 'quiet', x: beds[0].x, z: beds[0].z - 60, seated: true }])
  assert.equal(herd.bed, 0)
  assert(from(herd, beds[0]) < 12)
  const v = { key: 'loud', x: beds[0].x, z: beds[0].z + 45 }
  let ran = false
  for (let s = 0; s < 12; s += 0.25) {
    v.z -= 9 * 0.25
    stepHerd(herd, [v], 0.25, 12.4)
    ran ||= herd.alarm > 0
  }
  assert(ran && herd.deer.every((d) => !d.lying))
  live(herd, 12.4, 1.2)
  assert(from(herd, beds[1]) < 12, 'went to the other bed')
  assert(herd.deer.filter((d) => d.lying).length >= 3)
})
test('Told plainly to a Home: who is lying down, who has noticed you, and what the grass shows', () => {
  const herd = createHerd({ hour: 13 }),
    here = [beds[0].x, beds[0].z - 34]
  assert(sightings(herd, 'me', ...here).some((s) => s.doing === 'lying down, chewing slowly'))
  stepHerd(herd, [{ key: 'me', x: here[0], z: here[1] }], 0.25, 13)
  assert(sightings(herd, 'me', ...here).some((s) => s.doing === 'lying down, watching you'))
  assert(herdView(herd).some((d) => d.lying === true))
  const spot = nook(beds[0], herd.deer[0])
  assert.deepEqual(tracksAt(herd, spot.x, spot.z).filter((t) => /pressed/.test(t)), [], 'not while they are lying there')
  placeHerd(herd, 18)
  assert(tracksAt(herd, spot.x, spot.z).includes('grass pressed flat where a deer has slept'))
  const mid = trails()[0][10]
  assert.match(tracksAt(herd, mid.x, mid.z)[0], /^a deer trail worn into the grass, running (north|south)/)
  assert.deepEqual(tracksAt(herd, 0, 0), [])
})
test('A lying deer rests on the ground with its legs under it, and stands up whole again', () => {
  const m = deer({ kind: 'doe', id: 0 }),
    look = (d) => {
      for (let i = 0; i < 40; i++) m.pose({ id: 0, pace: 0, mood: 'grazing', ...d }, 0.1, 100 + i / 10)
      return { y: m.children[0].position.y, legs: m.children[0].children.filter((c) => c.scale.y < 0.9).length }
    }
  const lying = look({ lying: true })
  assert(lying.y < -0.58 && lying.y > -0.66 && lying.legs === 4)
  const up = look({})
  assert(Math.abs(up.y) < 0.01 && up.legs === 0)
  look({ lying: true })
  assert.equal(look({ mood: 'leaving', pace: 10 }).legs, 0, 'no short legs on a running deer')
})
test('A room keeps their hours, and they go on with the day while nobody is there', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-day-'),
    noon = { day: 3, hour: 13 }
  // A clock that can be moved on by hand.
  const ahead = JSON.stringify(tmp + '/ahead')
  writeFileSync(tmp + '/clock.mjs', `import { existsSync, readFileSync } from 'node:fs'
const real = Date.now
Date.now = () => real() + (existsSync(${ahead}) ? Number(readFileSync(${ahead}, 'utf8')) : 0)`)
  writeFileSync(tmp + '/save.json.day', String(Math.round(Date.now() - elapsedAt(noon))))
  const proc = spawn(process.execPath, ['--import', 'file:///' + (tmp + '/clock.mjs').replaceAll('\\', '/').replace(/^\//, ''), 'server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' } })
  try {
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    const visit = async () => (await (await fetch(url + '/trail/sync', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: 'p1', builder: 'browser-person-1', name: 'P', x: 0, z: 0, yaw: 0 }) })).json()).wildlife
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    assert((await visit()).every((d) => Math.hypot(d.x - beds[0].x, d.z - beds[0].z) < 13 && d.lying))
    // Leave at one in the afternoon and come back at six.
    writeFileSync(tmp + '/ahead', String(5 * 750 * 1000))
    await wait(600)
    await visit()
    await wait(600)
    assert((await visit()).every((d) => Math.hypot(d.x - meadow.x, d.z - meadow.z) < 20 && !d.lying))
  } finally {
    proc.kill()
    await once(proc, 'exit')
    rmSync(tmp, { recursive: true, force: true })
  }
})
