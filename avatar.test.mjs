import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationClip, Group, NumberKeyframeTrack } from 'three'
import { motionFor, attachAvatar } from './src/avatar.js'

test('An avatar uses actual pace, accepts zero seat yaw, and leaves specialist poses to the hiker', () => {
  assert.equal(motionFor({}, 0), 'Idle')
  assert.equal(motionFor({ sit: 0 }, 0), 'Sit')
  assert.equal(motionFor({}, 4.2), 'Walk')
  assert.equal(motionFor({}, 9), 'Run')
  assert.equal(motionFor({ crouch: 0.6 }, 1.85), 'Crouch')
  assert.equal(motionFor({ airborne: true, crouch: 0.6 }, 4), 'Jump')
  for (const p of [{ swimming: true }, { light: 'torch' }, { wing: { up: false } }])
    assert.equal(motionFor(p, 1), null)
})

for (const name of ['James', 'Claude', 'Orion', 'Grok'])
  test(name + ' built avatar has a rig, embedded materials and six playable tracks', () => {
    const bytes = readFileSync('src/' + name + '.glb')
    assert(bytes.equals(readFileSync('dist/' + name + '.glb')))
    assert.equal(bytes.toString('ascii', 0, 4), 'glTF')
    assert.equal(bytes.readUInt32LE(8), bytes.length)
    const doc = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)))
    assert.deepEqual(doc.animations.map((a) => a.name).sort(), [
      'Crouch',
      'Idle',
      'Jump',
      'Run',
      'Sit',
      'Walk',
    ])
    assert(doc.animations.every((a) => a.channels.length > 1))
    assert(doc.skins[0].joints.length >= 18)
    assert(doc.images.length && doc.images.every((i) => i.bufferView !== undefined))
  })

test('local opt-in loads once, handles a late response and leaves other profiles unchanged', async () => {
  const prefs = new Map()
  const storage = {
    getItem: (k) => prefs.get(k),
    setItem: (k, v) => prefs.set(k, v),
    removeItem: (k) => prefs.delete(k),
  }
  const player = new Group(),
    scene = new Group(),
    toggle = {}
  player.hikerBody = new Group()
  const animations = ['Idle', 'Walk', 'Run', 'Jump', 'Sit', 'Crouch'].map(
    (n) => new AnimationClip(n, 1, [new NumberKeyframeTrack('.position[y]', [0, 1], [0, 1])]),
  )
  let calls = 0
  const load = async () => {
    calls++
    return { scene, animations }
  }
  const draw = attachAvatar(player, toggle, storage, 'a', assert.fail, load)
  assert.equal(calls, 0)
  const switchTo = (v) => {
    toggle.value = v ? 'James' : ''
    toggle.onchange()
  }
  switchTo(true)
  switchTo(false)
  await new Promise((resolve) => setImmediate(resolve))
  draw({}, 0, 0.1, 0)
  assert(!scene.visible && player.hikerBody.visible)
  switchTo(true)
  draw({}, 0, 0.1, 1)
  assert(scene.visible && !player.hikerBody.visible)
  assert.equal(calls, 1)
  draw({ swimming: true }, 0, 0.1, 2)
  assert(!scene.visible && player.hikerBody.visible)
  const other = {}
  attachAvatar(new Group(), other, storage, 'b', assert.fail, load)
  assert.equal(other.value, '')
  assert.equal(calls, 1)
})

test('an earlier model finishing later cannot replace the selected avatar', async () => {
  const player = new Group(),
    pick = {},
    requests = new Map()
  player.hikerBody = new Group()
  const pref = new Map([['farwater.avatar.1:g', 'James']])
  const storage = {
    getItem: (k) => pref.get(k),
    setItem: (k, v) => pref.set(k, v),
    removeItem: (k) => pref.delete(k),
  }
  const load = (url) => new Promise((resolve) => requests.set(url, resolve))
  const draw = attachAvatar(player, pick, storage, 'g', assert.fail, load)
  pick.value = 'Claude'
  pick.onchange()
  const finish = async (name) => {
    const scene = new Group()
    const animations = ['Idle', 'Walk', 'Run', 'Jump', 'Sit', 'Crouch'].map(
      (n) => new AnimationClip(n, 1, [new NumberKeyframeTrack('.position[y]', [0, 1], [0, 1])]),
    )
    requests.get('./' + name + '.glb')({ scene, animations })
    await new Promise((resolve) => setImmediate(resolve))
    draw({}, 0, 0.1, 0)
    return scene
  }
  const c = await finish('Claude'),
    j = await finish('James')
  assert(c.visible && !j.visible && !player.hikerBody.visible)
  pick.value = 'James'
  pick.onchange()
  draw({}, 0, 0.1, 1)
  assert(!c.visible && j.visible && !player.hikerBody.visible)
  pick.value = ''
  pick.onchange()
  draw({}, 0, 0.1, 2)
  assert(!c.visible && !j.visible && player.hikerBody.visible)
})

test('a failed Orion load falls back cleanly and a saved unknown value cannot supply a URL', async () => {
  const preference = new Map([['farwater.avatar.1:p', './other.glb']])
  const storage = {
    getItem: (k) => preference.get(k),
    setItem: (k, v) => preference.set(k, v),
    removeItem: (k) => preference.delete(k),
  }
  const player = new Group(),
    select = {},
    requests = [],
    errors = []
  player.hikerBody = new Group()
  const draw = attachAvatar(
    player,
    select,
    storage,
    'p',
    (m) => errors.push(m),
    async (url) => {
      requests.push(url)
      throw new Error('missing file')
    },
  )
  assert.equal(select.value, '')
  assert.equal(requests.length, 0)
  select.value = 'Orion'
  select.onchange()
  await new Promise((resolve) => setImmediate(resolve))
  draw({}, 0, 0.1, 0)
  assert.deepEqual(requests, ['./Orion.glb'])
  assert.equal(select.value, '')
  assert(player.hikerBody.visible)
  assert.equal(preference.size, 0)
  assert.match(errors[0], /Orion/)
})
