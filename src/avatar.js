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

// Explicit local choice only. Never assign an appearance from a display name.
const models = new Map([
  ['James', './James.glb'],
  ['Claude', './Claude.glb'],
  ['Orion', './Orion.glb'],
  ['Grok', './Grok.glb'],
])
const fetchModel = (url) => new GLTFLoader().loadAsync(url)
export function attachAvatar(player, select, storage, profile, toast, load = fetchModel) {
  const key = 'farwater.avatar.1:' + profile
  const ready = new Map(),
    loading = new Set()
  const preferred = storage.getItem(key)
  select.value = models.has(preferred) ? preferred : ''
  let visible = null,
    revision = 0
  function save() {
    try {
      if (models.has(select.value)) storage.setItem(key, select.value)
      else storage.removeItem(key)
    } catch {
      toast('Avatar choice applies for this visit only')
    }
  }
  async function ensure() {
    const name = select.value
    if (!models.has(name) || loading.has(name) || ready.has(name)) return
    loading.add(name)
    try {
      const gltf = await load(models.get(name))
      const apply = animateAvatar(gltf)
      gltf.scene.visible = false
      player.add(gltf.scene)
      ready.set(name, apply)
    } catch {
      if (select.value === name) {
        select.value = ''
        save()
        toast('Could not load ' + name + '. Keeping the hiker.')
      }
    } finally {
      loading.delete(name)
    }
  }
  select.onchange = () => {
    save()
    ensure()
  }
  ensure()
  return (pose, speed, dt, time) => {
    const motion = motionFor(pose, speed)
    const next = (motion && ready.get(select.value)) || null
    if (visible !== next) {
      if (visible) visible(null, 0, 0)
      visible = next
      player.hikerBody.visible = !visible
      revision++
    }
    if (visible) visible(motion, dt, speed)
    return visible && player.visible ? revision + '/' + Math.floor(time * 12) : revision
  }
}
