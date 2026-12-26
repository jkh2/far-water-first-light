// What a dog says about danger, and what he keeps to himself.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createDog, stepDog, noseFor, dogView, dogSeen, dogsHeard, pitchOf } from './src/dog.js'
import { bark, growl, burst } from './src/bark.js'
import { createRange, wolvesUpTo } from './src/range.js'

const land = { walls: [], fires: [], floor: () => 5 },
  friend = (more) => ({ x: 0, z: 0, yaw: 0, pace: 0, ...more }),
  dog = (more) => Object.assign(createDog({ name: 'Biscuit', x: 1.5, z: 1, ...more }), { squirrel: 1e9 })
// Everything he says over some seconds, as [when, how].
function listen(d, seconds, smells, { f = friend(), world = land } = {}) {
  const said = []
  for (let t = 0; t < seconds; t += 0.25) {
    const n = d.voice?.n ?? 0
    stepDog(d, f, typeof smells === 'function' ? smells(t) : smells, world, 0.25)
    if ((d.voice?.n ?? 0) !== n) said.push([t, d.voice.how])
  }
  return said
}
const wolf = (threat, far = 40) => noseFor({ x: 0, z: 0 }, { wolves: [{ x: 0, z: -far, threat }] }),
  oogle = (mood, far = 9) => noseFor({ x: 0, z: 0 }, { oogles: [{ x: far, z: 0, mood }] }),
  how = (said) => [...new Set(said.map(([, h]) => h))].join()
test('Hunted, he barks, and keeps on until it is over', () => {
  const d = dog(),
    said = listen(d, 30, wolf('hunting'))
  assert.equal(how(said), 'bark')
  assert(said[0][0] < 0.5, 'at once')
  assert(said.length >= 7 && said.length <= 15, `${said.length} times in half a minute`)
  assert.equal(d.mood, 'uneasy')
  assert.match(dogSeen(d, 0, 0, true).doing, /^barking, hackles up, staring north$/)
  assert.equal(listen(d, 10, wolf('leaving')).length, 0, 'and stops when they run')
})
test('He barks again next time, however lately he last saw a wolf', () => {
  const d = dog()
  listen(d, 20, wolf('hunting'))
  listen(d, 20, [])
  assert(listen(d, 2, wolf('hunting')).length > 0)
})
test('Wolves far off get a low growl, and sleeping ones only the first', () => {
  const about = listen(dog(), 60, wolf('about'))
  assert.equal(how(about), 'growl')
  assert(about.length >= 3 && about.length <= 7, `${about.length}`)
  assert.deepEqual(listen(dog(), 100, wolf('resting')).map(([, h]) => h), ['growl'])
  assert.equal(listen(dog(), 20, wolf('about', 75)).length, 0, 'too far to be sure')
})
test('When they stop watching and start hunting he says so that moment', () => {
  const said = listen(dog(), 12, (t) => wolf(t < 1 ? 'about' : 'hunting'))
  // Even with the growl barely out of his mouth.
  assert.equal(said[0][1], 'growl')
  assert.equal(said.find(([, h]) => h === 'bark')[0], 1)
})
test('One sharp bark for an Oogle, and another when it is about to jump', () => {
  assert.deepEqual(listen(dog(), 30, oogle('staring')).map(([, h]) => h), ['yap'])
  const said = listen(dog(), 12, (t) => oogle(t < 6 ? 'staring' : 'crouching'))
  assert(said.some(([t, h]) => t === 6 && h === 'yap'), JSON.stringify(said))
  assert.equal(listen(dog(), 20, oogle('crouching', 16)).length, 0)
})
test('Elk, deer, ducks, rabbits and squirrels never hear a word from him', () => {
  const d = dog({ squirrel: 1 })
  d.squirrel = 1
  const smells = noseFor(d, { deer: [{ x: 0, z: 20 }], small: [{ id: 'r', kind: 'rabbit', x: 4, z: 0 }], ducks: [{ x: 10, z: 10 }], howls: [{ toward: 'east' }] })
  assert(smells.length >= 3)
  assert.equal(listen(d, 120, smells).length, 0)
  assert(!d.voice)
})
test('He can’t bark while he is swimming', () => {
  assert.equal(listen(dog(), 20, wolf('hunting'), { world: { ...land, floor: () => -4 } }).length, 0)
})
test('He doesn’t fall behind to bark: running from wolves he stays with you', () => {
  const f = friend({ pace: 9 }),
    d = dog()
  let worst = 0
  for (let t = 0; t < 20; t += 0.25) {
    f.z += 9 * 0.25
    stepDog(d, f, noseFor(d, { wolves: [{ x: d.x, z: d.z - 20, threat: 'hunting' }] }), land, 0.25)
    if (t > 3) worst = Math.max(worst, Math.hypot(d.x - f.x, d.z - f.z))
  }
  assert(worst < 14, `${worst.toFixed(1)} m behind`)
  assert(d.voice.n > 4)
  // At a jog, with his eyes on them the whole way, he is still at your heel.
  const jog = friend({ pace: 5.5 }),
    beside = dog()
  let gap = 0
  for (let t = 0; t < 20; t += 0.25) {
    jog.z += 5.5 * 0.25
    stepDog(beside, jog, noseFor(beside, { wolves: [{ x: beside.x, z: beside.z - 20, threat: 'hunting' }] }), land, 0.25)
    if (t > 3) gap = Math.max(gap, Math.hypot(beside.x - jog.x, beside.z - jog.z))
  }
  assert(gap < 8, `${gap.toFixed(1)} m behind at a jog`)
})
test('The worst thing about is the one he warns you of', () => {
  const [first] = noseFor({ x: 0, z: 0 }, { wolves: [{ x: 0, z: 10, threat: 'resting' }, { x: 0, z: -50, threat: 'hunting' }] })
  assert.equal(first.threat, 'hunting')
  assert(first.z < 0)
})
test('Everyone near hears him, a Home in words, and a growl doesn’t carry', () => {
  const d = dog()
  listen(d, 1, wolf('hunting'))
  assert.match(dogsHeard([d], d.x, d.z + 50)[0], /^Biscuit barking hard to the north$/)
  assert.deepEqual(dogsHeard([d], d.x, d.z + 200), [])
  assert.deepEqual(dogView(d).says, { n: 1, how: 'bark' })
  listen(d, 9, [])
  assert.equal(dogView(d).says, undefined)
  assert.deepEqual(dogsHeard([d], d.x, d.z), [])
  const low = dog()
  listen(low, 1, wolf('about'))
  assert.equal(dogsHeard([low], low.x + 30, low.z).length, 0)
  assert.equal(dogsHeard([low], low.x, low.z).length, 1)
})
test('Each dog has his own voice, the same every time', () => {
  const pitch = (name) => pitchOf({ name })
  assert.equal(pitch('Biscuit'), 1)
  const names = ['Camper', 'Champ', 'Roy', 'Richie', 'Rex', 'Luna', 'Bo']
  for (const n of names) assert(pitch(n) >= 0.6 && pitch(n) <= 1.15 && pitch(n) === pitch(n.toUpperCase()), n)
  assert(new Set(names.map(pitch)).size > 5)
})
test('His voice is real samples: short barks, long growls, never silent or clipped', () => {
  let s = 5
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (const size of [0.62, 1, 1.12])
    for (const [sound, lo, hi] of [[bark, 0.1, 0.32], [growl, 1.2, 2.5]]) {
      const d = sound(44100, r, size),
        long = d.length / 44100
      assert(long > lo && long < hi, `${sound.name} ${long}`)
      let peak = 0
      for (const v of d) {
        assert(Number.isFinite(v))
        peak = Math.max(peak, Math.abs(v))
      }
      assert(peak > 0.85 && peak <= 0.91)
      assert(Math.abs(d.at(-1)) < 0.05, 'ends quietly')
    }
  for (let i = 0; i < 40; i++) {
    const b = burst('bark', r)
    assert(b.length >= 2 && b.length <= 4 && b.every((t, k) => !k || t - b[k - 1] > 0.2))
  }
  assert.deepEqual(burst('yap', r), [0])
})
test('A pack tells a dog what it is doing', () => {
  const m = (more) => ({ id: 1, kind: 'wolf', x: 0, z: 0, ...more }),
    group = (more, wolf) => ({ asleep: false, spooked: 0, home: { kind: 'wolf' }, members: [m(wolf)], ...more }),
    r = createRange({ seed: 1 })
  const saying = (g) => (r.groups.clear(), r.groups.set('a', g), wolvesUpTo(r)[0]?.threat)
  assert.equal(saying(group({ hunt: { who: 'me' } })), 'hunting')
  assert.equal(saying(group({ hunt: { elk: {} } })), 'about')
  assert.equal(saying(group({ spooked: 50, hunt: null })), 'leaving')
  assert.equal(saying(group({}, { lying: true })), 'resting')
  assert.equal(saying(group({ asleep: true })), undefined)
  assert.equal(saying(group({}, { kind: 'cow' })), undefined)
})
test('One dog, both worlds: the host and a lone browser ask the same nose', () => {
  for (const f of ['server.mjs', 'src/dogs.js']) assert(/noseFor\(/.test(readFileSync(new URL(f, import.meta.url), 'utf8')), f)

})
