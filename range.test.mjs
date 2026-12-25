// "How do we put animals (living their normal patterns) in the area where the
// people see them without having to populate the entire map?" And: "maybe our
// animals have hp, thirst, hunger, and stamina... (as a group)." James, 2026.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { elkHome, packHome, groupAt, wants, createRange, stepRange, rangeView, rangeSeen, bitesOn, sprayAt, hourSeconds, passable, wakeAt } from './src/range.js'
import { height } from './src/land.js'
import { press, puffs } from './src/spray.js'

const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const herds = [], packs = []
for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) herds.push(elkHome(i, j))
for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) packs.push(packHome(i, j))
const elk = herds.filter(Boolean), wolves = packs.filter(Boolean)
const clock = (s, from = 22) => { const h = from + s / hourSeconds; return { day: 12 + Math.floor(h / 24), hour: h % 24 } }
// A range with one group already up, as hungry as we like.
function put(r, home, hunger, from = 22) {
  const g = Object.assign(groupAt(home, clock(0, from)), { hunger, tired: 5, total: 12 * 24 + from })
  r.groups.set(home.key, g)
  return g
}
function stand(home, more = {}, { hunger = 85, secs = 90, from = 22, spray } = {}) {
  const r = createRange({ seed: 5 }), g = put(r, home, hunger, from),
    v = { id: 'p', x: g.x + 45, z: g.z, yaw: 0, pace: 0, ...more }, bites = new Map(), moods = new Set()
  let first = null
  for (let s = 0; s < secs; s += 0.25) {
    stepRange(r, [v], 0.25, clock(s, from))
    g.hunger = Math.max(g.hunger, hunger - 3)
    for (const b of bitesOn(r, 'p')) if (!bites.has(b.n)) { bites.set(b.n, b.amount); first ??= s }
    for (const o of rangeSeen(r, 'p', v)) moods.add(o.doing)
    if (s === spray) { const m = g.members.reduce((a, b) => (gap(a, v) < gap(b, v) ? a : b)); v.yaw = Math.atan2(-(m.x - v.x), -(m.z - v.z)); sprayAt(r, v) }
  }
  return { r, g, v, bites, first, moods }
}

test('The land decides who lives where, the same for everybody, and leaves room between', () => {
  assert(elk.length > 25 && elk.length < herds.length * 0.25, `${elk.length} of ${herds.length}: mostly empty country`)
  assert(wolves.length > 15)
  for (const h of elk) {
    for (const p of [h.graze, h.bed, h.drink]) assert(height(p.x, p.z) > 0)
    assert(height(h.drink.x, h.drink.z) < 0.75 && passable(h.graze, h.drink) && passable(h.graze, h.bed))
    assert(Math.hypot(h.graze.x, h.graze.z) > 300)
  }
  for (const h of wolves) assert(Math.hypot(h.den.x, h.den.z) > 700, 'First Light keeps its peace')
  const h = elk[4], a = groupAt(h, clock(500)), b = groupAt(h, clock(500))
  assert.deepEqual([a.x, a.z, a.hunger], [b.x, b.z, b.hunger])
})
test('Need gives a herd its habits: food at dawn and evening, shade at noon, water every day', () => {
  const at = { graze: 0, rest: 0 }, drank = new Set()
  for (const h of elk.slice(0, 20)) {
    for (const hour of [7, 18]) at.graze += groupAt(h, { day: 9, hour }).doing === 'graze'
    at.rest += groupAt(h, { day: 9, hour: 13 }).doing === 'rest'
    for (let hour = 0; hour < 24; hour += 0.25) if (groupAt(h, { day: 9, hour }).doing === 'drink') drank.add(h.key)
  }
  assert(at.graze >= 28, `grazing ${at.graze} of 40`)
  assert(at.rest >= 14, `resting ${at.rest} of 20`)
  assert.equal(drank.size, 20)
  // And never all together, like a clock striking.
  const doing = new Set(elk.slice(0, 20).map((h) => { const g = groupAt(h, { day: 9, hour: 15 }); return g.there ? g.doing : 'walking' }))
  assert(doing.size >= 3, [...doing].join())
  // An early herd is already lying up while a late one is still at breakfast.
  const herd = (early) => ({ home: { kind: 'elk', early }, hunger: 50, thirst: 0, tired: 45, doing: null })
  assert.deepEqual([wants(herd(2), 9), wants(herd(-2), 9)], ['rest', 'graze'])
})
test('Only what is near anyone is awake, and it wakes out of sight', () => {
  const r = createRange({ seed: 2 }), h = elk[2], g0 = groupAt(h, clock(0)), v = { id: 'p', x: g0.x - 900, z: g0.z, pace: 0 }
  let woke = null
  for (let s = 0; s < 400 && !woke; s += 1) {
    v.x += 3
    stepRange(r, [v], 1, clock(s))
    const g = r.groups.get(h.key)
    if (g && !g.asleep) woke = gap(g, v)
  }
  assert(woke > wakeAt - 40 && woke < wakeAt + 5, `${woke}`)
  assert(rangeView(r, v).filter((m) => m.kind !== 'wolf').length >= h.count)
  v.x += 5000
  for (let s = 0; s < 10; s++) stepRange(r, [v], 1, clock(400 + s))
  assert(r.groups.get(h.key).asleep)
  assert(!rangeView(r, v).some((m) => gap(m, g0) < 600))
})
test('Creep or sit still and elk let you be; run at them and they tire', () => {
  const near = (more, far) => {
    const r = createRange({ seed: 3 }), g = put(r, elk[6], 60, 7), v = { id: 'p', x: g.x + far, z: g.z, ...more }
    for (let s = 0; s < 8; s += 0.25) stepRange(r, [v], 0.25, clock(s, 7))
    return g
  }
  assert(!near({ seated: true, pace: 0 }, 34).flee)
  const g = near({ pace: 9 }, 34)
  assert(g.members.some((m) => m.mood === 'leaving') && g.members.every((m) => m.stamina < 90))
})
test('Startled, every one of them gets clear, and then the herd settles', () => {
  // James found two cows running on the spot against a tree, his first morning
  // among them, and the whole herd still fleeing on their account.
  let ran = 0, stuck = 0
  for (const home of elk) {
    const caught = new Map()
    const r = createRange({ seed: 7 }), g = put(r, home, 40, 9.5), v = { id: 'p', x: g.x + 30, z: g.z + 8, pace: 2 }
    // They may wander back and startle again. That is only being elk.
    let run = 0, longest = 0
    for (let s = 0; s < 60; s += 0.25) {
      stepRange(r, [v], 0.25, clock(s, 9.5))
      if (s > 0.5) v.pace = 0
      run = g.flee ? run + 0.25 : 0
      longest = Math.max(longest, run)
      for (const m of g.members) if (m.mood === 'leaving') { ran++; caught.set(m.id, m.pace < 1 ? (caught.get(m.id) || 0) + 0.25 : 0); stuck = Math.max(stuck, caught.get(m.id)) }
    }
    assert(longest < 30, `${home.key} fled ${longest} s without a rest`)
  }
  assert(ran > 1000 && stuck <= 2, `one ran on the spot for ${stuck} s`)
})
test('Run in among them and they run away, not round and round your feet', () => {
  // By the big lake a cow ran circles about James and me for a minute. "lol one
  // right here with us." She had swerved round a tree and never stopped turning.
  let circled = 0
  for (const home of elk) {
    const r = createRange({ seed: 7 }), g = put(r, home, 40, 9.5), us = [45, 47].map((d, n) => ({ id: 'p' + n, x: g.x + d, z: g.z + 2 * n, pace: 9 })), trail = new Map()
    for (let s = 0; s < 40; s += 0.25) {
      for (const v of us) s < 6 ? (v.x -= 2) : (v.pace = 0)
      stepRange(r, us, 0.25, clock(s, 9.5))
      for (const m of g.members) {
        const steps = m.mood === 'leaving' && m.pace > 3 ? [...(trail.get(m.id) || []), { x: m.x, z: m.z }] : []
        trail.set(m.id, steps.slice(-25))
        // Six seconds at a run ought to get you somewhere.
        if (steps.length > 24 && gap(steps[0], steps[24]) < 8) circled++
      }
    }
  }
  assert(circled < 20, `${circled} moments of running in circles`)
})
test('A full pack leaves you alone, a hungry one follows, a starving one circles before it bites', () => {
  const home = wolves[1]
  const full = stand(home, {}, { hunger: 8 })
  assert.equal(full.bites.size, 0)
  assert(!full.moods.has('circling you') && !full.moods.has('following you, keeping its distance'))
  const some = stand(home, {}, { hunger: 44 })
  assert.equal(some.bites.size, 0)
  assert(some.moods.has('following you, keeping its distance'), [...some.moods].join())
  const starved = stand(home)
  assert(starved.moods.has('circling you') && starved.bites.size > 3)
  assert(starved.first >= 7, `first bite after ${starved.first} s`)
})
test('Fire, a roof, water, a torch and the gentle setting each keep every wolf off', () => {
  for (const [why, more] of Object.entries({ 'fire or roof': { safe: true }, water: { swimming: true }, torch: { light: 'torch' }, gentle: { gentle: true }, 'under water': { under: true } }))
    for (const home of wolves.slice(0, 5)) assert.equal(stand(home, more).bites.size, 0, why)
})
test('A peaceful friend beside you neither shields you nor shares your danger', () => {
  const night = (hunger, secs, who) => {
    const r = createRange({ seed: 5 }), g = put(r, wolves[1], hunger), bitten = new Set(), followed = new Set()
    // The peaceful one stands nearer the pack.
    const calm = { id: 'calm', x: g.x + 30, z: g.z, yaw: 0, pace: 0, gentle: true }, bold = { id: 'bold', x: g.x + 45, z: g.z, yaw: 0, pace: 0 }
    for (let s = 0; s < secs; s += 0.25) {
      stepRange(r, [calm, bold].filter((v) => who.includes(v.id)), 0.25, clock(s))
      g.hunger = Math.max(g.hunger, hunger - 3)
      if (g.following) followed.add(g.following)
      for (const id of ['calm', 'bold']) if (bitesOn(r, id).length) bitten.add(id)
    }
    return { bitten: [...bitten], followed: [...followed] }
  }
  assert.deepEqual(night(44, 60, ['calm', 'bold']).followed, ['bold'])
  assert.deepEqual(night(85, 90, ['calm', 'bold']).bitten, ['bold'])
  assert.deepEqual(night(85, 90, ['calm']), { bitten: [], followed: [] })
})
test('Bear spray hurts nobody, and nobody stays for it', () => {
  // Five seconds on, every one of them is well away and still going.
  const soon = stand(wolves[1], {}, { spray: 15, secs: 20 })
  assert(soon.moods.has('running from the spray'))
  assert(soon.g.members.every((m) => gap(m, soon.v) > 20), soon.g.members.map((m) => Math.round(gap(m, soon.v))).join())
  const s = stand(wolves[1], {}, { spray: 15, secs: 80 })
  assert(s.bites.size <= 2, `${s.bites.size}`)
  assert(gap(s.g, s.v) > 60, `${gap(s.g, s.v)}`)
  assert(s.g.members.every((m) => m.hp === 100))
  // Pointed the other way it is only a cloud.
  const r = createRange({ seed: 1 }), g = put(r, wolves[1], 85), v = { id: 'p', x: g.x + 45, z: g.z, pace: 0 }
  for (let t = 0; t < 14; t += 0.25) stepRange(r, [v], 0.25, clock(t))
  const m = g.members[0]
  Object.assign(m, { x: v.x, z: v.z - 5 })
  for (const o of g.members.slice(1)) Object.assign(o, { x: v.x, z: v.z - 60 })
  assert.equal(sprayAt(r, { ...v, yaw: Math.PI }), 0)
  assert.equal(sprayAt(r, { ...v, yaw: 0 }), 1)
  const p = {}
  for (let i = puffs - 1; i >= 0; i--) { assert(press(p)); assert.equal(p.spray, i) }
  assert.equal(press(p), '')
})
test('Wolves hunt elk, usually fail, and a person close by breaks it up', () => {
  const evening = (home, watcherAt) => {
    const near = elk.map((h) => [gap(h.graze, home.den), h]).sort((a, b) => a[0] - b[0])[0][1],
      r = createRange({ seed: home.salt >>> 0 }), g = put(r, home, 72, 19), e = put(r, near, 40, 19)
    Object.assign(g, { x: e.x + 130, z: e.z })
    const v = { id: 'w', x: e.x - watcherAt, z: e.z, pace: 0, seated: true, safe: true }
    let hunted = false
    for (let s = 0; s < 150; s += 0.25) {
      stepRange(r, [v], 0.25, clock(s, 19))
      hunted ||= !!g.hunt?.elk
      Object.assign(v, { x: e.x - watcherAt, z: e.z })
    }
    return { hunted, lost: near.count - e.members.length, g }
  }
  const all = wolves.slice(0, 16).map((h) => evening(h, 300)), hunts = all.filter((a) => a.hunted).length, lost = all.reduce((n, a) => n + a.lost, 0)
  assert(hunts >= 4, `${hunts} hunts`)
  assert(lost <= hunts * 0.7, `${lost} caught in ${hunts}`)
  assert(all.every((a) => a.lost === 0 || a.g.hunger < 30), 'a meal is a meal')
  assert(!wolves.slice(0, 5).some((h) => evening(h, 20).lost))
})
test('Walk in on a hunt and they give it up', () => {
  let tried = 0
  for (const home of wolves.slice(0, 12)) {
    const near = elk.map((h) => [gap(h.graze, home.den), h]).sort((a, b) => a[0] - b[0])[0][1],
      r = createRange({ seed: 9 }), g = put(r, home, 72, 19), e = put(r, near, 40, 19)
    Object.assign(g, { x: e.x + 130, z: e.z })
    const v = { id: 'w', x: e.x - 300, z: e.z, pace: 0, seated: true, safe: true }
    let s = 0
    while (s < 40 && !g.hunt?.elk) stepRange(r, [v], 0.25, clock((s += 0.25), 19))
    if (!g.hunt?.elk) continue
    tried++
    const target = g.hunt.elk
    Object.assign(v, { x: target.x + 30, z: target.z })
    stepRange(r, [v], 0.25, clock(s + 0.25, 19))
    assert(!g.hunt?.elk, 'still hunting')
  }
  assert(tried >= 3, `${tried}`)
})
test('What a visitor is told is behaviour, never the numbers', () => {
  const s = stand(wolves[1], {}, { secs: 20 })
  const told = JSON.stringify([rangeView(s.r, s.v), rangeSeen(s.r, 'p', s.v)])
  assert(!/hunger|stamina|thirst|"hp"|tired/.test(told))
  assert(readFileSync(new URL('./server.mjs', import.meta.url), 'utf8').includes('rangeView(range, d)'))
})
