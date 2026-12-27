import { AnimationMixer, LoopOnce } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

// Use actual travel for pace. me.y already carries the whole jump arc.
// Let the original hiker handle actions that need a different pose or prop.
export function motionFor(pose, speed) {
  if (pose.swimming || pose.wing || pose.light) return null
  if (Number.isFinite(pose.sit)) return 'Sit'
  if (pose.airborne) return 'Jump'
  if (pose.crouch > 0.35) return 'Crouch'
  if (speed < 0.12) return 'Idle'
  return speed > 5 ? 'Run' : 'Walk'
}

export function animateAvatar({ scene, animations }) {
  const mixer = new AnimationMixer(scene)
  const clips = new Map(animations.map(clip => [clip.name, mixer.clipAction(clip)]))
  for (const name of ['Idle', 'Walk', 'Run', 'Sit', 'Crouch', 'Jump']) {
    if (!clips.has(name)) throw new Error('Missing avatar motion ' + name)
  }
  scene.traverse(o => {
    if (o.isSkinnedMesh) o.frustumCulled = false
  })
  const jump = clips.get('Jump')
  jump.setLoop(LoopOnce, 1)
  jump.clampWhenFinished = true
  let last = null
  return (motion, dt, speed) => {
    scene.visible = !!motion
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
  }
}

// One local choice per browser profile. No name matching or room state.
export function attachAvatar(player, toggle, storage, profile, toast, load = () => new GLTFLoader().loadAsync('./James.glb')) {
  const key = 'farwater.avatar.1:' + profile
  let animate, pending = false, shown = false, revision = 0
  toggle.checked = storage.getItem(key) === 'James'
  function save() {
    try {
      if (toggle.checked) storage.setItem(key, 'James')
      else storage.removeItem(key)
    } catch {
      toast('Avatar choice applies for this visit only')
    }
  }
  async function ensure() {
    if (!toggle.checked || pending || animate) return
    pending = true
    try {
      const gltf = await load()
      animate = animateAvatar(gltf)
      gltf.scene.visible = false
      player.add(gltf.scene)
    } catch {
      toggle.checked = false
      save()
      toast('Could not load James. Keeping the hiker.')
    } finally {
      pending = false
    }
  }
  toggle.onchange = () => {
    save()
    ensure()
  }
  ensure()
  return (pose, speed, dt, time) => {
    const motion = toggle.checked && animate && motionFor(pose, speed)
    if (shown !== !!motion) {
      shown = !!motion
      revision++
      player.hikerBody.visible = !shown
      if (!shown) animate(null, 0, 0)
    }
    if (shown) animate(motion, dt, speed)
    // Keep idle breathing visible through the software renderer's still-frame shortcut.
    return shown && player.visible ? revision + '/' + Math.floor(time * 12) : revision
  }
}
