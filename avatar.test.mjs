import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { AnimationClip, Group, NumberKeyframeTrack } from 'three'
import { motionFor, attachAvatar } from './src/avatar.js'

test('James uses actual pace, accepts zero seat yaw, and leaves specialist poses to the hiker', () => {
  assert.equal(motionFor({}, 0), 'Idle')
  assert.equal(motionFor({ sit: 0 }, 0), 'Sit')
  assert.equal(motionFor({}, 4.2), 'Walk')
  assert.equal(motionFor({}, 9), 'Run')
  assert.equal(motionFor({ crouch: 0.6 }, 1.85), 'Crouch')
  assert.equal(motionFor({ airborne: true, crouch: 0.6 }, 4), 'Jump')
  for (const p of [{swimming:true}, {light:'torch'}, {wing:{up:false}}]) assert.equal(motionFor(p, 1), null)
})

test('built avatar has a rig, embedded materials and six playable tracks', () => {
  const bytes = readFileSync('src/James.glb')
  assert(bytes.equals(readFileSync('dist/James.glb')))
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF')
  assert.equal(bytes.readUInt32LE(8), bytes.length)
  const doc = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)))
  assert.deepEqual(doc.animations.map(a => a.name).sort(), ['Crouch','Idle','Jump','Run','Sit','Walk'])
  assert(doc.animations.every(a => a.channels.length > 1))
  assert(doc.skins[0].joints.length >= 18)
  assert(doc.images.length && doc.images.every(i => i.bufferView !== undefined))
})

test('local opt-in loads once, handles a late response and leaves other profiles unchanged', async () => {
  const prefs = new Map()
  const storage = {getItem:k=>prefs.get(k), setItem:(k,v)=>prefs.set(k,v), removeItem:k=>prefs.delete(k)}
  const player = new Group(), scene = new Group(), toggle = {}
  player.hikerBody = new Group()
  const animations = ['Idle','Walk','Run','Jump','Sit','Crouch'].map(n =>
    new AnimationClip(n, 1, [new NumberKeyframeTrack('.position[y]', [0,1], [0,1])]))
  let calls = 0
  const load = async () => { calls++; return {scene, animations} }
  const draw = attachAvatar(player, toggle, storage, 'a', assert.fail, load)
  assert.equal(calls, 0)
  const switchTo = v => { toggle.checked = v; toggle.onchange() }
  switchTo(true)
  switchTo(false)
  await new Promise(resolve=>setImmediate(resolve))
  draw({}, 0, 0.1, 0)
  assert(!scene.visible && player.hikerBody.visible)
  switchTo(true)
  draw({}, 0, 0.1, 1)
  assert(scene.visible && !player.hikerBody.visible)
  assert.equal(calls,1)
  draw({swimming:true}, 0, 0.1, 2)
  assert(!scene.visible && player.hikerBody.visible)
  const other = {}
  attachAvatar(new Group(), other, storage, 'b', assert.fail, load)
  assert(!other.checked)
  assert.equal(calls,1)
})
