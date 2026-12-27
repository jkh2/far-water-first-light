import { AnimationMixer, LoopOnce, Group, Quaternion, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { bodies } from './bodies.js'

// Use actual travel for pace. me.y already carries the whole jump arc.
// Swimming and flying rest on Idle, and `posture` lays the body out for them.
export function motionFor(pose, speed) {
  if (pose.swimming || pose.wing?.up) return 'Idle'
  if (Number.isFinite(pose.sit)) return 'Sit'
  if (pose.airborne) return 'Jump'
  if (pose.crouch > 0.35) return 'Crouch'
  if (speed < 0.12) return 'Idle'
  return speed > 5 ? 'Run' : 'Walk'
}

// What the arms, legs and whole body do on top of the motion: angles forward
// from hanging at the side, the same ones the hiker uses.
export function posture(pose, speed, now) {
  if (pose.swimming) {
    const k = Math.min(1, speed / 2.2),
      beat = now * 4.8,
      tilt = -0.78 * k,
      limb = (i) => beat + i * Math.PI
    return {
      tilt,
      up: (1 - Math.cos(tilt)) * 1.54 + 0.03 * Math.sin(beat),
      back: 0,
      arms: [0, 1].map((i) => 1.5 + 1.28 * Math.sin(limb(i))),
      legs: [0, 1].map((i) => 0.32 * Math.sin(limb(i) * 1.5)),
    }
  }
  // Stretched out under the sail, hands on the bar, toes behind.
  if (pose.wing?.up) return { tilt: -1.32, up: 0.62, back: 0.95, arms: [2.35, 2.35], legs: [0, 1].map((i) => -0.06 + 0.05 * Math.sin(now * 1.7 + i)) }
  const flat = { tilt: 0, up: 0, back: 0, arms: [null, null], legs: [null, null] }
  if (pose.wing) flat.arms = [2.5, 2.5]
  // The right hand holds the light out ahead, whatever the rest is doing.
  // A little out to the side too, where `hand` in carry.js has always held it.
  if (pose.light) Object.assign(flat, { arms: [flat.arms[0], pose.light === 'torch' ? 1.5 : 1.25], aside: 0.38 })
  return flat
}

const across = new Vector3(1, 0, 0),
  upright = new Vector3(0, 1, 0),
  above = new Quaternion(),
  turn = new Quaternion(),
  want = new Quaternion()
export function animateAvatar({ scene, animations }, rig = new Group()) {
  rig.add(scene)
  const mixer = new AnimationMixer(scene)
  const clips = new Map(animations.map((clip) => [clip.name, mixer.clipAction(clip)]))
  for (const name of ['Idle', 'Walk', 'Run', 'Sit', 'Crouch', 'Jump']) {
    if (!clips.has(name)) throw new Error('Missing avatar motion ' + name)
  }
  scene.traverse((o) => {
    if (o.isSkinnedMesh) o.frustumCulled = false
  })
  const jump = clips.get('Jump')
  jump.setLoop(LoopOnce, 1)
  jump.clampWhenFinished = true
  // Every limb as it hangs when standing still. A lifted arm starts from here,
  // so the swing of a walk never shakes the torch.
  clips.get('Idle').play()
  mixer.update(0)
  const limb = (name) => {
    const bone = scene.getObjectByName(name)
    return bone && { bone, rest: bone.quaternion.clone(), was: null, k: 0, angle: 0 }
  }
  const arms = ['LeftUpperArm', 'RightUpperArm'].map(limb),
    elbows = ['LeftLowerArm', 'RightLowerArm'].map(limb),
    legs = ['LeftUpperLeg', 'RightUpperLeg'].map(limb),
    limbs = [...arms, ...elbows, ...legs].filter(Boolean)
  mixer.stopAllAction()
  function bend(l, angle, dt, straight = false, aside = 0) {
    if (!l) return
    if (angle !== null) Object.assign(l, { angle, aside })
    l.k += ((angle === null ? 0 : 1) - l.k) * (1 - Math.exp(-dt * 12))
    if (l.k < 0.004) return void (l.k = 0)
    want.copy(l.rest)
    if (!straight) {
      // Turn about the body's own left-to-right line, whichever way the bone lies.
      above.identity()
      for (let o = l.bone.parent; o && o !== rig; o = o.parent) above.premultiply(o.quaternion)
      turn.setFromAxisAngle(across, l.angle)
      want.premultiply(above).premultiply(turn)
      if (l.aside) want.premultiply(turn.setFromAxisAngle(upright, -l.aside))
      want.premultiply(above.invert())
    }
    l.was = l.was || new Quaternion()
    l.was.copy(l.bone.quaternion)
    l.bent = true
    l.bone.quaternion.slerp(want, l.k)
  }
  let last = null
  return (motion, dt, speed, pose = {}, now = 0) => {
    scene.visible = !!motion
    // Hand each limb back as the motion left it. The mixer skips what it thinks
    // has not changed.
    for (const l of limbs)
      if (l.bent) {
        l.bone.quaternion.copy(l.was)
        l.bent = false
      }
    if (!motion) {
      mixer.stopAllAction()
      last = null
      return
    }
    const next = clips.get(motion)
    if (next !== last) {
      next.reset().setEffectiveWeight(1).play()
      if (last) next.crossFadeFrom(last, next === jump ? 0.08 : 0.17, false)
      last = next
    }
    if (motion === 'Walk' || motion === 'Run') {
      next.timeScale = Math.max(0.55, Math.min(1.45, speed / (motion === 'Walk' ? 3.5 : 7.5)))
    }
    mixer.update(dt)
    const p = posture(pose, speed, now),
      ease = 1 - Math.exp(-dt * 9)
    rig.rotation.x += (p.tilt - rig.rotation.x) * ease
    rig.position.y += (p.up - rig.position.y) * ease
    rig.position.z += (p.back - rig.position.z) * ease
    for (const i of [0, 1]) {
      bend(arms[i], p.arms[i], dt, false, i ? p.aside : 0)
      bend(elbows[i], p.arms[i], dt, true)
      bend(legs[i], p.legs[i], dt)
    }
  }
}

// Put a chosen body on somebody, in place of the hiker. Files are fetched only
// when a body is first worn.
const fetchModel = (url) => new GLTFLoader().loadAsync(url)
export function wardrobe(player, load = fetchModel, failed = () => {}) {
  const ready = new Map(),
    asked = new Set()
  let visible = null,
    revision = 0
  async function fetch(name) {
    if (!bodies.has(name) || asked.has(name)) return
    asked.add(name)
    try {
      const gltf = await load('./' + name + '.glb'),
        rig = new Group(),
        apply = animateAvatar(gltf, rig)
      gltf.scene.visible = false
      player.add(rig)
      ready.set(name, apply)
    } catch {
      failed(name)
    }
  }
  return {
    fetch,
    again: (name) => asked.delete(name),
    wear(name, pose, speed, dt, time) {
      fetch(name)
      const next = ready.get(name) || null
      if (visible !== next) {
        if (visible) visible(null, 0, 0)
        visible = next
        player.hikerBody.visible = !visible
        revision++
      }
      if (visible) visible(motionFor(pose, speed), dt, speed, pose, time)
      return visible && player.visible ? revision + '/' + Math.floor(time * 12) : revision
    },
  }
}

// Explicit choice only. Never assign an appearance from a display name.
export function attachAvatar(player, select, storage, profile, toast, load = fetchModel) {
  const key = 'farwater.avatar.1:' + profile,
    preferred = storage.getItem(key)
  select.value = bodies.has(preferred) ? preferred : ''
  const closet = wardrobe(player, load, (name) => {
    closet.again(name)
    if (select.value !== name) return
    select.value = ''
    save()
    toast('Could not load ' + name + '. Keeping the hiker.')
  })
  function save() {
    try {
      if (bodies.has(select.value)) storage.setItem(key, select.value)
      else storage.removeItem(key)
    } catch {
      toast('Avatar choice applies for this visit only')
    }
  }
  select.onchange = () => {
    save()
    if (select.value) closet.fetch(select.value)
  }
  if (select.value) closet.fetch(select.value)
  return (pose, speed, dt, time) => closet.wear(select.value, pose, speed, dt, time)
}
