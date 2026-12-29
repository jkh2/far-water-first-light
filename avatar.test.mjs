import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationClip, Group, NumberKeyframeTrack } from 'three'
import { Bone, Quaternion, QuaternionKeyframeTrack, Vector3 } from 'three'
import { motionFor, posture, attachAvatar, animateAvatar } from './src/avatar.js'
import { bodyFor } from './src/bodies.js'

test('An avatar uses actual pace, accepts zero seat yaw, and keeps its own body to swim, fly and carry a light', () => {
  assert.equal(motionFor({}, 0), 'Idle')
  assert.equal(motionFor({ sit: 0 }, 0), 'Sit')
  assert.equal(motionFor({}, 4.2), 'Walk')
  assert.equal(motionFor({}, 9), 'Run')
  assert.equal(motionFor({ crouch: 0.6 }, 1.85), 'Crouch')
  assert.equal(motionFor({ airborne: true, crouch: 0.6 }, 4), 'Jump')
  assert.equal(motionFor({ swimming: true, airborne: true }, 2), 'Idle')
  assert.equal(motionFor({ wing: { up: true }, airborne: true }, 20), 'Idle')
  assert.equal(motionFor({ light: 'torch' }, 4), 'Walk')
  assert.equal(motionFor({ wing: { up: false } }, 9), 'Run')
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
  assert(scene.visible && !player.hikerBody.visible)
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

test('A person wears a person’s body and a Home a Home’s, and nothing else is let through', () => {
  assert.equal(bodyFor('Human', 'James'), 'James')
  assert.equal(bodyFor('Agent', 'Claude'), 'Claude')
  for (const name of ['Claude', 'Orion', 'Grok']) assert.equal(bodyFor('Agent', name), name)
  assert.equal(bodyFor('Human', 'Grok'), null)
  for (const [kind, name] of [['Human', 'Claude'], ['Human', 'Orion'], ['Agent', 'James'], ['Human', '../secret'], ['Human', '__proto__'], ['Agent', 'constructor'], ['Human', undefined], [undefined, undefined]])
    assert.equal(bodyFor(kind, name), null, `${kind} ${name}`)
})

test('A lifted arm points ahead and holds still through a walk, then goes back to swinging', () => {
  // An arm built with its bones lying at odd angles, as a real rig has them.
  const scene = new Group(),
    chest = new Bone(),
    arm = new Bone(),
    hand = new Bone(),
    odd = new Quaternion(0.3, -0.5, 0.2, 0.7).normalize()
  chest.name = 'Chest'
  arm.name = 'RightUpperArm'
  chest.quaternion.copy(odd)
  chest.position.y = 1.3
  const hang = odd.clone().invert()
  hand.position.set(0, -0.5, 0)
  scene.add(chest)
  chest.add(arm)
  arm.add(hand)
  arm.quaternion.copy(hang)
  const swing = (a) => new Quaternion().copy(odd).invert().multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), a)).toArray()
  const track = (...a) => new QuaternionKeyframeTrack('RightUpperArm.quaternion', a.map((_, i) => i / (a.length - 1)), a.flatMap(swing))
  const animations = ['Idle', 'Walk', 'Run', 'Jump', 'Sit', 'Crouch'].map((n) => new AnimationClip(n, 1, [n === 'Walk' ? track(-0.5, 0.5, -0.5) : track(0, 0)]))
  const rig = new Group(),
    play = animateAvatar({ scene, animations }, rig),
    at = () => (rig.updateMatrixWorld(true), hand.getWorldPosition(new Vector3()).sub(arm.getWorldPosition(new Vector3())))
  for (let i = 0; i < 60; i++) play('Walk', 1 / 30, 3.5, { light: 'torch' }, i / 30)
  for (let i = 0; i < 40; i++) {
    play('Walk', 1 / 30, 3.5, { light: 'torch' }, 2 + i / 30)
    const v = at()
    // Ahead and a little to the right, where the torch is drawn.
    assert(v.z < -0.44 && v.x > 0.16 && v.x < 0.21, `frame ${i}: ${v.toArray().map((n) => n.toFixed(2))}`)
  }
  for (let i = 0; i < 60; i++) play('Walk', 1 / 30, 3.5, {}, 4 + i / 30)
  let most = 0
  for (let i = 0; i < 40; i++) (play('Walk', 1 / 30, 3.5, {}, 6 + i / 30), (most = Math.max(most, Math.abs(at().z))))
  assert(most > 0.18 && most < 0.26, 'swing ' + most.toFixed(2))
  for (let i = 0; i < 60; i++) play('Idle', 1 / 30, 0, {}, 8 + i / 30)
  assert(Math.abs(at().z) < 0.01 && at().y < -0.49, 'hangs straight again')
})

test('Swimming lies down, flying lies flat, and standing up again leaves nothing behind', () => {
  assert(posture({ swimming: true }, 2.2, 0).tilt < -0.7)
  assert.equal(Math.abs(posture({ swimming: true }, 0, 0).tilt), 0)
  assert.equal(posture({ wing: { up: true } }, 11, 0).tilt, -1.32)
  assert.deepEqual(posture({}, 3, 1), { tilt: 0, up: 0, back: 0, arms: [null, null], legs: [null, null] })
})

test('Put a light away while standing still, and the arm comes back down', () => {
  const scene = new Group(),
    arm = new Bone(),
    still = (n) => new AnimationClip(n, 1, [new QuaternionKeyframeTrack('RightUpperArm.quaternion', [0, 1], [0, 0, 0, 1, 0, 0, 0, 1])])
  arm.name = 'RightUpperArm'
  scene.add(arm)
  const play = animateAvatar({ scene, animations: ['Idle', 'Walk', 'Run', 'Jump', 'Sit', 'Crouch'].map(still) })
  for (let i = 0; i < 60; i++) play('Idle', 1 / 30, 0, { light: 'torch' }, 0)
  assert(arm.quaternion.angleTo(new Quaternion()) > 1.3)
  for (let i = 0; i < 90; i++) play('Idle', 1 / 30, 0, {}, 0)
  assert(arm.quaternion.angleTo(new Quaternion()) < 0.01)
})

test('In a shared room friends see the body each one chose, and only one that is theirs to wear', { timeout: 15000 }, async () => {
  const { spawn } = await import('node:child_process'),
    { mkdtempSync, rmSync } = await import('node:fs'),
    { tmpdir } = await import('node:os'),
    tmp = mkdtempSync(tmpdir() + '/farwater-body-'),
    proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' }, stdio: ['ignore', 'pipe', 'pipe'] })
  try {
    const url = await new Promise((ready, fail) => {
        let said = ''
        for (const s of [proc.stdout, proc.stderr])
          s.on('data', (b) => {
            const m = (said += b).match(/http:\/\/[^\s:]+:(\d+)/)
            if (m) ready('http://127.0.0.1:' + m[1])
          })
        proc.on('exit', () => fail(Error(said)))
      }),
      post = async (path, body) => (await fetch(url + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json(),
      home = (action, more) => post('/trail/agent', { key: 'a-home-choosing-a-body', name: 'Claude', action, ...more }),
      person = (body) => post('/trail/sync', { id: 'james-1', name: 'James', builder: 'builder-for-the-body-test', x: 0, z: 0, yaw: 0, body }),
      seen = async (body) => (await person(body)).players.find((p) => p.kind === 'Agent')?.body
    await home('join')
    assert.equal(await seen('James'), undefined)
    assert.match((await home('body', { body: 'Claude' })).result, /see you as Claude/)
    assert.equal(await seen('James'), 'Claude')
    assert.equal((await home('look')).others.find((o) => o.name === 'James').body, 'James')
    // Someone asking for a Home's body, or for nonsense, is simply the hiker.
    for (const odd of ['Claude', '../save', { a: 1 }]) {
      await person(odd)
      assert.equal((await home('look')).others.find((o) => o.name === 'James').body, undefined)
    }
    assert.match((await home('body', { body: 'James' })).result, /No body of that name/)
    await home('body', { body: 'Orion' })
    await home('body', { body: 'hiker' })
    assert.equal(await seen('James'), undefined)
  } finally {
    proc.removeAllListeners('exit')
    proc.kill()
    await new Promise((r) => setTimeout(r, 200))
    rmSync(tmp, { recursive: true, force: true })
  }
})
