// "I'd like to make it possible for us to cut down trees, giving us wood... Rocks
// can be found and collected in the world." James, Christmas Eve 2026.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn as start } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { createLedger, savedLedger, gatherView, work, regrow, within, packOf, laden, swings, lumber, sheltered, regrowMs, mostCarried, logCount, breakUp, rotMs } from './src/gather.js'
import { hike, felled, trunkBeside, travel, tentFits, trunksNear } from './src/contact.js'
import { boulders, stonesNear, taken, loose } from './src/stones.js'
import { stand, rand } from './src/forest.js'
import { height } from './src/land.js'
import { contents } from './src/satchel.js'

// A fir well away from First Light, on dry ground, with nothing else close by.
const lone = stand(3, 3).find((t) => height(t.x, t.z) > 3 && trunksNear(t.x, t.z, 4).length === 1 && !stonesNear(t.x + t.radius + 0.5, t.z, 1.6).length)
const beside = (t) => ({ x: t.x + t.radius + 0.5, z: t.z })
const chopDown = (l, who, t, from = 0) => {
  let said = ''
  for (let n = 0; n < swings(t); n++) said = work(l, who, beside(t), 'chop', from + n * 1000)
  return said
}

test('A fir takes a few swings, then comes down in logs that hold the rest', () => {
  const l = createLedger()
  assert.equal(within(l, 'a', beside(lone)).what, 'chop')
  const got = []
  for (let n = 0; n < swings(lone); n++) {
    assert(!felled.has(lone.id))
    work(l, 'a', beside(lone), 'chop', n * 1000)
    got.push(packOf(l, 'a').wood)
  }
  assert(felled.has(lone.id))
  assert.deepEqual(got, got.map((_, n) => n + 1), 'one for each swing')
  assert.equal(l.logs.length, logCount(lone))
  assert(l.logs.reduce((n, g) => n + g.wood, 0) >= lumber(lone))
  // It goes over away from whoever cut it, and lies in a line.
  const from = beside(lone)
  for (const g of l.logs) assert((g.x - lone.x) * (lone.x - from.x) + (g.z - lone.z) * (lone.z - from.z) > 0)
  // One chops, another hauls, and nobody can take the same log twice.
  const first = l.logs[0]
  assert.equal(within(l, 'b', first).what, 'log')
  assert.match(work(l, 'b', first, 'log', 0), /shoulder/)
  assert.equal(packOf(l, 'b').wood, first.wood)
  assert(!l.logs.includes(first))
  for (const g of [...l.logs]) work(l, 'b', g, 'log', 0)
  assert.equal(l.logs.length, 0)
  assert.match(work(l, 'b', first, 'log', 0), /No log/)
})
test('Logs rot away in time, and none rolls into the lake', () => {
  const l = createLedger()
  chopDown(l, 'a', lone, 5000)
  regrow(l, 5000 + rotMs - 1)
  assert(l.logs.length)
  regrow(l, 10000 + rotMs + 1)
  assert.equal(l.logs.length, 0)
  let shore = 0
  while (height(0, shore) > 0.6) shore -= 0.25
  const t = { id: '0,0', x: 0, z: shore, size: 16, radius: 0.25 }
  for (const g of breakUp(t, { x: 0, z: shore + 1 }, 0)) assert(height(g.x, g.z) > 0, `${height(g.x, g.z)}`)
})
test('Nobody swings like a machine, and two friends are quicker than one', () => {
  const l = createLedger()
  for (let i = 0; i < 50; i++) work(l, 'a', beside(lone), 'chop', i)
  assert(!felled.has(lone.id))
  work(l, 'b', beside(lone), 'chop', 60)
  assert.equal(l.swung.get(lone.id)?.n ?? swings(lone), 2)
})
test('A fallen fir is out of the way for walking, camping and seeing, until it grows back', () => {
  const l = createLedger(),
    past = () => {
      const p = { x: lone.x - 2, z: lone.z }
      return travel(p, 4, 0).blocked
    }
  assert(past())
  assert(!tentFits(lone.x, lone.z, 0))
  chopDown(l, 'a', lone, 1000)
  assert(!past())
  assert(tentFits(lone.x, lone.z, 0))
  assert.equal(trunkBeside(lone.x, lone.z, 1, true)?.id, lone.id, 'the land still knows it')
  const fell = felled.get(lone.id)
  regrow(l, fell + regrowMs - 1)
  assert(felled.has(lone.id))
  regrow(l, fell + regrowMs + 1, () => true)
  assert(felled.has(lone.id), 'not up through somebody’s floor')
  regrow(l, fell + regrowMs + 1)
  assert(!felled.has(lone.id) && past())
})
test('The firs at First Light are not for cutting', () => {
  const l = createLedger(),
    t = trunkBeside(-6.5, -3.7, 1.5)
  assert(t && sheltered(t))
  assert.equal(within(l, 'a', beside(t))?.what === 'chop', false)
  assert.match(work(l, 'a', beside(t), 'chop', 0), /shelter/)
  assert.equal(packOf(l, 'a').wood, 0)
})
test('Loose stones are the ones already lying there, and each is there once', () => {
  const l = createLedger(),
    r = rand(3 + 658, 3)
  stand(3, 3, r)
  const all = boulders(3, 3, r),
    s = all.find((b) => loose(b) && b.y > 1)
  assert(all.some((b) => !loose(b)))
  assert.equal(stonesNear(s.x, s.z, 0.1)[0].id, s.id)
  assert.match(work(l, 'a', s, 'stone', 0), /pick up/)
  const had = packOf(l, 'a').stone
  assert(had >= 1 && had <= 3)
  assert(taken.has(s.id))
  assert(!stonesNear(s.x, s.z, 0.1).length)
  const big = all.find((b) => b.w > 0.8)
  assert(big && !stonesNear(big.x, big.z, 0.1).some((x) => x.id === big.id))
})
test('Die, and your pack waits where you fell, for you alone', () => {
  const l = createLedger()
  chopDown(l, 'a', lone)
  const wood = packOf(l, 'a').wood,
    grave = { x: 500, z: 500, under: true }
  assert.equal(work(l, 'nobody', grave, 'drop', 0), '', 'nothing carried, nothing left')
  work(l, 'a', grave, 'drop', 0)
  assert(!laden(packOf(l, 'a')))
  assert.equal(gatherView(l, 'a').lost.length, 1)
  assert.equal(gatherView(l, 'b').lost.length, 0)
  assert(!JSON.stringify(gatherView(l, 'a').lost).includes('who'))
  const there = { x: 500.5, z: 500 }
  assert.match(work(l, 'b', there, 'recover', 0), /isn’t here/)
  // Dying again on the way back leaves a second pack, and the first stays put.
  chopDown(l, 'a', lone)
  felled.clear()
  chopDown(l, 'a', lone, 1e6)
  work(l, 'a', { x: 600, z: 600 }, 'drop', 0)
  assert.equal(gatherView(l, 'a').lost.length, 2)
  assert.match(work(l, 'a', there, 'recover', 0), /back/)
  assert.equal(packOf(l, 'a').wood, wood)
  assert.equal(gatherView(l, 'a').lost.length, 1)
})
test('All of it survives a restart', () => {
  const l = createLedger()
  chopDown(l, 'a', lone, 5000)
  work(l, 'a', { x: 9, z: 9 }, 'drop', 0)
  felled.set('1,1', 7)
  l.packs.set('b', { wood: 3, stone: 4 })
  taken.add('2,2')
  const again = createLedger(JSON.parse(JSON.stringify(savedLedger(l))))
  assert(felled.has(lone.id) && taken.has('2,2'))
  assert.deepEqual(packOf(again, 'b'), { wood: 3, stone: 4 })
  assert.equal(gatherView(again, 'a').lost.length, 1)
  assert(again.next > 1)
})
test('A pack has a bottom, and hands do nothing under water', () => {
  const l = createLedger()
  l.packs.set('a', { wood: mostCarried - swings(lone), stone: 0 })
  assert.match(chopDown(l, 'a', lone), /Timber/)
  assert.equal(packOf(l, 'a').wood, mostCarried)
  felled.clear()
  assert.match(work(l, 'a', beside(lone), 'chop', 9000), /can’t carry/)
  assert.match(work(l, 'b', { ...beside(lone), under: true }, 'chop', 0), /feet/)
  assert.deepEqual(contents({ wood: 5, stone: 0 }, { flask: 2 }, 4).map((i) => i.kind), ['flask', 'flashlight', 'glass', 'wood'])
})
test('A person and a Home gather in one forest, and it is remembered', async () => {
  createLedger()
  const dir = mkdtempSync(tmpdir() + '/farwater-gather-')
  let proc, url
  const boot = async () => {
    proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: dir + '/camps.json' } })
    url = await new Promise((ok, no) => {
      proc.stdout.on('data', (d) => { const m = String(d).match(/http:\/\/[^\s]+/); if (m) ok(m[0].replace(/\/$/, '')) })
      proc.on('exit', no)
    })
  }
  const post = (to, body) => fetch(url + to, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json())
  const at = beside(lone), who = { id: 'james-1', builder: 'james-profile-1', name: 'James', yaw: 0, ...at }
  try {
    await boot()
    for (let n = 0; n < swings(lone); n++) {
      await post('/trail/gather', { ...who, what: 'chop' })
      await new Promise((r) => setTimeout(r, 380))
    }
    const seen = await post('/trail/sync', who)
    assert.deepEqual(seen.gathered.felled, [lone.id])
    assert.equal(seen.gathered.pack.wood, swings(lone))
    assert.equal(seen.gathered.logs.length, logCount(lone))
    assert(seen.gathered.logs.every((g) => g.age >= 0 && g.age < 5000 && !('wood' in g)))
    assert.equal((await post('/trail/sync', { ...who, gathered: seen.gathered.revision })).gathered, undefined, 'sent only when it changes')
    const home = await post('/trail/agent', { key: 'a-stable-test-key-1', name: 'Home', action: 'chop' })
    assert.deepEqual(home.self.pack, { wood: 0, stone: 0 })
    assert.deepEqual(home.lostPacks, [])
    await post('/trail/gather', { ...who, what: 'drop' })
    proc.kill()
    await new Promise((r) => proc.on('exit', r))
    await boot()
    const after = await post('/trail/sync', who)
    assert.deepEqual(after.gathered.felled, [lone.id])
    assert.equal(after.gathered.lost[0].wood, swings(lone))
    assert.equal(after.gathered.logs.length, logCount(lone))
    assert(!JSON.stringify(after).includes('k1:'), 'no owner is ever shown')
  } finally {
    proc.kill()
    rmSync(dir, { recursive: true, force: true })
  }
})

import { crown } from './src/forest.js'
import { canSeePlane } from './src/render-budget.js'
test('Growing new crowns never moves a fir or changes the next rock draw', () => {
  for (const [i, j, count, first, last, after] of [
    [0, -1, 40, '3034,-725', '690,-630', 0.14042001590132713],
    [3, 3, 124, '33352,33613', '35469,31922', 0.2738983884919435],
    [-7, -3, 262, '-66354,-26569', '-60518,-20945', 0.25833486020565033],
  ]) {
    const r = rand(i + 658, j), roots = stand(i, j, r)
    assert.deepEqual([roots.length, roots[0].id, roots.at(-1).id], [count, first, last])
    const shapes = roots.map(crown)
    assert.equal(new Set(shapes.map(a => a.skirt)).size, 3)
    assert.deepEqual(stand(i, j).map(crown), shapes)
    assert.equal(r(), after)
  }
})
test('The same crown and solid trunk return after the camp is saved and the fir regrows', () => {
  const l = createLedger(), p = beside(lone), before = crown(lone)
  assert(hike({ ...p }, -2, 0).blocked)
  chopDown(l, 'one', lone)
  const restored = createLedger(savedLedger(l))
  assert(!hike({ ...p }, -2, 0).blocked)
  regrow(restored, regrowMs + 10000)
  assert(hike({ ...p }, -2, 0).blocked)
  assert.deepEqual(crown(trunkBeside(p.x, p.z)), before)
})
test('Skip the mirror only when even the lowest corner looks above the lake', () => {
  assert(canSeePlane(0, 1, 0, .6, 1.78))
  assert(!canSeePlane(.8, .6, 0, .6, 1.78))
  assert(canSeePlane(.6, .5, .61, .6, 1.78)) // banking in the wing
  assert(canSeePlane(-.75, .66, 0, .6, 1.78))
})

test('A hiker slides past the flag fir and can back away from the bark', () => {
  const t = stand(-1, -1).find(a => a.x === -6.5)
  const p = { x: -4, z: t.z + .25 }
  assert(hike(p, -4, 0).blocked)
  assert(p.z > t.z + .5 && p.x < t.x)
  const direct = { x: -4, z: t.z }
  assert(hike(direct, -12, 0).blocked)
  assert(hike(direct, 1, 0).distance > .5)
})
