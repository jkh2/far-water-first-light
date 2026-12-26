// The wing: height is the only fuel, and speed is height you have already spent.
import test from 'node:test'
import assert from 'node:assert/strict'
import { unfold, catchAir, glide, sink, flying, escort, holdGlide, wingView, readWing, g } from './src/wing.js'
import { stepMotion, resetMotion } from './src/motion.js'
import { height } from './src/land.js'
const flat = (h = 0) => () => h,
  up = (y = 300, more) => ({ x: 0, z: 0, y, yaw: 0, vy: 0, airborne: true, wing: { up: true, v: 11, bank: 0, head: 0 }, ...more }),
  fly = (p, how, seconds, floor = flat(-1e6), dt = 0.05) => {
    let done = null
    for (let t = 0; t < seconds && !done; t += dt) done = glide(p, typeof how === 'function' ? how(t, p) : how, dt, floor)
    return done
  }
test('Eleven metres ahead for one down, straight and level', () => {
  const p = up()
  fly(p, {}, 60)
  const ratio = -p.z / (300 - p.y)
  assert(ratio > 10 && ratio < 12, `${ratio.toFixed(1)}`)
  for (const v of [6, 8, 16, 24]) assert(sink(v) / v > sink(11) / 11, `${v} is worse than trim`)
})
test('No free height: nothing you do with the bar ever gains energy', () => {
  const p = up()
  let before = p.y + p.wing.v ** 2 / (2 * g)
  for (let i = 0; i < 4000; i++) {
    glide(p, { nose: Math.sin(i / 37), lean: Math.sin(i / 91) }, 0.03, flat(-1e6))
    const now = p.y + p.wing.v ** 2 / (2 * g)
    assert(now < before, 'step ' + i)
    before = now
  }
})
test('Dive for speed, then pull up and trade it back for height', () => {
  const p = up()
  fly(p, { nose: 1 }, 5)
  assert(p.wing.v > 20)
  const low = p.y
  let best = low
  fly(p, () => ((best = Math.max(best, p.y)), { nose: -1 }), 5)
  assert(best > low + 8, `swooped up ${(best - low).toFixed(1)} m`)
  assert(best < 300)
})
test('Lean right to go right, and it costs a little height', () => {
  const p = up(),
    straight = up()
  fly(p, { lean: 1 }, 4)
  fly(straight, {}, 4)
  assert(p.x > 3 && p.wing.head < -0.5)
  assert(p.y < straight.y)
})
test('The same flight at any frame rate', () => {
  const how = (t) => ({ nose: t < 3 ? 1 : -0.5, lean: t > 5 ? 0.6 : 0 }),
    [a, b] = [0.0125, 0.1].map((dt) => {
      const p = up()
      fly(p, how, 10, flat(-1e6), dt)
      return p
    })
  assert(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 4, `${Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)}`)
})
test('Pull up before you touch and you land on your feet. Dive in and you don’t', () => {
  const soft = up(14),
    good = fly(soft, (t, p) => ({ nose: p.y < 6 ? -1 : 0 }), 60, flat(0))
  assert.equal(good.how, 'land')
  assert.equal(good.pain, 0, good.says)
  assert(!soft.airborne && soft.y === 0 && soft.wing && !flying(soft), 'wing still open, ready to go again')
  const bad = fly(up(60), { nose: 1 }, 60, flat(0))
  assert(bad.pain > 25 && bad.pain <= 70, `${bad.pain}`)
  const wet = up(20),
    splash = fly(wet, { nose: 1 }, 60, flat(-9))
  assert.deepEqual([splash.how, splash.pain, wet.wing], ['water', 0, null])
})
test('A fir stops you', () => {
  const p = up(8),
    hit = glide(p, {}, 0.5, flat(0), (_, x, z) => z < -2)
  assert.equal(hit.how, 'tree')
  assert(p.airborne && !p.wing)
})
test('Unfold it, run, jump, and you are flying. On flat ground you only skim', () => {
  const p = { x: 0, z: 0, yaw: 0 }
  resetMotion(p, 10)
  assert.match(unfold(p), /open/)
  stepMotion(p, 10, 0.02, { jump: true })
  let done = null,
    aloft = 0
  for (let t = 0; t < 20 && !done; t += 0.02) {
    if (flying(p) || catchAir(p, 10, 9)) {
      aloft += 0.02
      done = glide(p, {}, 0.02, flat(10))
    } else stepMotion(p, 10, 0.02)
  }
  assert.equal(done.how, 'land')
  assert(aloft > 0.4 && aloft < 6, `${aloft}`)
  assert(!catchAir({ x: 0, z: 0, y: 20, vy: -5, airborne: true }, 0), 'no wing, no flight')
})
test('Base jumping: fold it in the air, fall, open it again, and the fall becomes speed', () => {
  const p = up(300)
  assert.match(unfold(p), /before you land/)
  assert(!flying(p) && p.airborne)
  for (let t = 0; t < 2.5; t += 0.05) stepMotion(p, 0, 0.05)
  const y = p.y
  assert(y < 275)
  assert.match(unfold(p), /snaps open/)
  assert(catchAir(p, 0))
  assert(p.wing.v > 18)
  fly(p, { nose: -1 }, 3)
  assert(p.y > y, 'and up you go')
  assert(unfold({ swimming: true }).includes('dry'))
})
test('Off the real Christmas Peak, home is a long way below', () => {
  const p = up(height(406, -502) + 1.2, { x: 406, z: -502 })
  // Off whichever side falls away.
  const clear = (a) => Math.min(...[10, 25, 50, 100, 200].map((d) => p.y - d / 9 - height(p.x - Math.sin(a) * d, p.z - Math.cos(a) * d)))
  p.wing.head = [...Array(32).keys()].map((i) => (i * Math.PI) / 16).sort((a, b) => clear(b) - clear(a))[0]
  const done = fly(p, (t, q) => ({ nose: t > 20 && q.y - height(q.x, q.z) < 5 ? -1 : 0 }), 900, height),
    far = Math.hypot(p.x - 406, p.z + 502)
  assert(done, 'comes down in the end')
  assert(far > 1500, `${Math.round(far)} m`)
})
test('A Home that follows you flies at your shoulder, clear of the hill, and lands when you land', () => {
  const lead = up(300),
    p = { x: 4, z: 3, y: 298, yaw: 0 }
  let near = 0
  for (let t = 0; t < 40; t += 0.25) {
    for (let i = 0; i < 5; i++) glide(lead, { lean: Math.sin(t / 3) * 0.5, nose: 0.2 }, 0.05, flat(-1e6))
    assert(escort(p, lead, flat(100), 0.25))
    if (t > 5) near = Math.max(near, Math.hypot(p.x - lead.x, p.y - lead.y, p.z - lead.z))
  }
  assert(near < 22, `${near.toFixed(1)} m off`)
  Object.assign(lead, { y: 100, wing: null })
  let t = 0
  while (escort(p, lead, flat(100), 0.25)) assert((t += 0.25) < 120)
  assert(!p.wing && !p.airborne && p.y === 100 && Math.hypot(p.x - lead.x, p.z - lead.z) < 8)
  assert.equal(escort(p, lead, flat(100), 0.25), false)
})
test('Losing sight of you, a Home glides on; far below you, it climbs back quickly', () => {
  const p = up(200)
  for (let t = 0; t < 10; t += 0.25) assert(holdGlide(p, flat(0), 0.25))
  assert(p.y > 185 && p.y < 200)
  const lead = up(200),
    low = { x: 3, z: 3, y: 100, yaw: 0 }
  for (let t = 0; t < 20; t += 0.25) escort(low, lead, flat(0), 0.25)
  assert(low.y > 195, `${low.y}`)
  const near = up(0.5)
  for (let t = 0; t < 10 && holdGlide(near, flat(0), 0.25); t += 0.25);
  assert(!near.wing && !near.airborne)
})
test('A room passes on a wing, and nothing odd inside one', () => {
  const p = up()
  assert.deepEqual(readWing(wingView(p)), { up: true, bank: 0, head: 0, v: 11 })
  for (const odd of [null, 'wing', {}, { bank: 'x', head: 0, v: 1 }, { bank: NaN, head: 0, v: 1 }]) assert.equal(readWing(odd), null)
  assert.equal(readWing({ up: 1, bank: 99, head: 1, v: 1e9 }).v, 40)
  assert.equal(wingView({}), undefined)
})
test('In a shared room: a Home and a dog fly beside you, and all land together', { timeout: 30000 }, async () => {
  const { spawn } = await import('node:child_process'),
    { mkdtempSync, writeFileSync, rmSync } = await import('node:fs'),
    { createHmac } = await import('node:crypto'),
    { tmpdir } = await import('node:os'),
    tmp = mkdtempSync(tmpdir() + '/farwater-wing-'),
    salt = 'b'.repeat(72),
    key = 'a-home-with-a-head-for-heights',
    top = { x: 406, z: -502 }
  writeFileSync(tmp + '/save.json.salt', salt)
  // The Home has camped on the summit.
  writeFileSync(tmp + '/save.json', JSON.stringify([['k1:' + createHmac('sha256', salt).update('home-' + key).digest('hex'), { ...top, yaw: 0 }]]))
  const proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' }, stdio: ['ignore', 'pipe', 'pipe'] })
  try {
    const url = await new Promise((ready, fail) => {
        let said = ''
        for (const s of [proc.stdout, proc.stderr]) s.on('data', (b) => {
          const m = (said += b).match(/http:\/\/[^\s:]+:(\d+)/)
          if (m) ready('http://127.0.0.1:' + m[1])
        })
        proc.on('exit', () => fail(Error(said)))
      }),
      post = async (path, body) => (await fetch(url + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json(),
      home = (action, more) => post('/trail/agent', { key, name: 'Claude', action, ...more }),
      wait = (ms) => new Promise((r) => setTimeout(r, ms)),
      me = { id: 'james-1', name: 'James', builder: 'builder-for-the-wing-test', ...top, y: height(top.x, top.z) + 3, yaw: 0, vy: 0, airborne: true, wing: { up: true, v: 11, bank: 0, head: -1.6 } }
    await post('/trail/sync', me)
    await home('dog', { dog: 'Biscuit' })
    assert.match((await home('follow', { who: 'James' })).result, /Keeping step/)
    let look,
      seen,
      hills = 0
    for (let i = 0; i < 16; i++) {
      for (let k = 0; k < 5; k++) if (flying(me)) glide(me, {}, 0.05, height)
      seen = await post('/trail/sync', me)
      await wait(250)
      if (i % 4 === 3) {
        look = await home('look')
        if (look.self.y < height(look.self.x, look.self.z)) hills++
      }
    }
    assert.equal(hills, 0, 'never through the mountain')
    assert(look.self.flying?.above > 3, JSON.stringify(look.self))
    assert(Math.hypot(look.self.x - me.x, look.self.z - me.z) < 45)
    assert.match(look.dogs[0].doing, /harness/)
    const claude = seen.players.find((p) => p.name === 'Claude')
    assert(claude.wing.up && Number.isFinite(claude.wing.bank))
    // His browser goes quiet for a while. The Home holds its glide and waits.
    const high = look.self.y
    await wait(7000)
    look = await home('look')
    assert.equal(look.others.length, 0)
    assert(look.self.flying && look.self.y > high - 25, `fell from ${high} to ${look.self.y}`)
    // James comes down. So does everybody.
    Object.assign(me, { y: height(me.x, me.z), airborne: false, wing: null })
    for (let i = 0; i < 50; i++) {
      await post('/trail/sync', me)
      await wait(200)
      look = await home('look')
      if (!look.self.flying) break
    }
    assert(!look.self.flying && !look.self.airborne, JSON.stringify(look.self))
    assert(look.self.health === 100, 'and nobody is hurt')
    assert(Math.abs(look.self.y - height(look.self.x, look.self.z)) < 0.5)
  } finally {
    proc.removeAllListeners('exit')
    proc.kill()
    await new Promise((r) => proc.on('exit', r))
    rmSync(tmp, { recursive: true, force: true })
  }
})

import { PerspectiveCamera, Vector3 } from 'three'
import { flightNear, reflectCamera } from './src/render-budget.js'

test('Depth precision increases aloft and returns to normal by the treetops', () => {
  for (const clearance of [-2, 0, 8, 12]) assert.equal(flightNear(clearance, 9, false), .055)
  assert.equal(flightNear(100, 8.5, false), 1.5)
  assert.equal(flightNear(100, 8.5, true), .32)
  assert.equal(flightNear(100, 4, false), .055)
  let previous = .055
  for (let h = 0; h < 100; h += .25) {
    const next = flightNear(h, 8.5, false)
    assert(next >= previous && next - previous < .02)
    previous = next
  }
  for (let d = 4.9; d <= 9; d += .05)
    assert(flightNear(90, d, false) <= d - 4.8)
})

test('Reflections stay registered with the lake through a banking turn', () => {
  const cam = new PerspectiveCamera(62, 16/9, 1.5, 2400), mirror = cam.clone()
  cam.position.set(-350, 143, 370)
  for (const roll of [0, -.35, .35]) {
    cam.rotation.set(-.31, 1.25, roll, 'YXZ')
    cam.updateMatrixWorld()
    reflectCamera(cam, mirror, new Vector3())
    mirror.updateMatrixWorld()
    for (const point of [new Vector3(-690, 0, 280), new Vector3(-760, 0, 240)]) {
      const a = point.clone().project(cam), b = point.clone().project(mirror)
      assert(Math.abs(a.x + b.x) < 1e-9)
      assert(Math.abs(a.y - b.y) < 1e-9)
    }
  }
})
