import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
const $ = (id) => document.getElementById(id)
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(31, 1, 0.02, 45),
  r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
r.setPixelRatio(Math.min(devicePixelRatio, 2))
$('stage').append(r.domElement)
const orbit = new OrbitControls(cam, r.domElement)
orbit.minDistance = 0.36
orbit.maxDistance = 7
orbit.maxPolarAngle = Math.PI * 0.545
const hemi = new T.HemisphereLight(0xfffbf5, 0xdbe4f2, 1.95)
scene.add(hemi)
function light(c, x, y, z, i) {
  const l = new T.DirectionalLight(c, i)
  l.position.set(x, y, z)
  scene.add(l)
}
light(0xfff2df, -3, 5, -4, 1.96)
light(0xe3f5ff, 3, 3, 4, 2.6)
const base = new T.Mesh(
  new T.CylinderGeometry(1.6, 1.62, 0.038, 96),
  new T.MeshStandardMaterial({ color: 0xb5c4be, roughness: 1 }),
)
base.position.y = -0.02
scene.add(base)
const oc = new T.Mesh(
  new T.CircleGeometry(1, 64),
  new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:
      'varying vec2 v;void main(){gl_FragColor=vec4(.10,.14,.13,.42*pow(max(0.,1.-length(v-.5)*2.),2.));}',
  }),
)
oc.rotation.x = -Math.PI / 2
oc.position.y = 0.002
oc.scale.set(0.69, 0.52, 1)
const names = AVATAR_NAMES
const shadows = names.map(() => oc.clone())
scene.add(...shadows)
let group = 1,
  playing = true,
  speed = 1,
  current = 'Idle',
  cast = [],
  mode = 'front'
function frameCamera() {
  const angle = mode === 'back' ? Math.PI : mode === 'side' ? 1.3 : mode === 'angled' ? 0.27 : 0
  const portrait = mode === 'portrait'
  const jump = current === 'Jump',
    sit = current === 'Sit',
    duck = current === 'Crouch'
  const height = portrait ? 1.535 : jump ? 1.45 : sit ? 0.55 : duck ? 0.66 : 0.87
  let d = portrait ? 1.2 : jump ? 5.99 : sit ? 3.1 : duck ? 3.12 : 3.87
  d = Math.max(
    d,
    group > 1 ? 4.08 : 0,
    group === names.length
      ? (sit ? 9.95 : 9.3) / cam.aspect
      : group === 2
        ? 4.3 / cam.aspect
        : 2.05 / cam.aspect,
  )
  cam.position.set(d * Math.sin(angle), height + (portrait ? 0.048 : 0.14), -d * Math.cos(angle))
  orbit.target.set(0, height, 0)
  orbit.maxDistance = Math.max(9, d + 1)
  orbit.update()
}
function resize() {
  let w = $('stage').clientWidth,
    h = $('stage').clientHeight
  cam.aspect = w / h
  cam.updateProjectionMatrix()
  r.setSize(w, h)
  frameCamera()
}
window.addEventListener('resize', resize)
resize()
async function loadActor(id) {
  const raw = Uint8Array.from(atob($(id).textContent), (c) => c.charCodeAt(0))
  const g = await new GLTFLoader().parseAsync(raw.buffer, '')
  const model = g.scene
  scene.add(model)
  model.traverse((o) => {
    if (o.isSkinnedMesh) o.frustumCulled = false
  })
  const mixer = new T.AnimationMixer(model)
  const acts = Object.fromEntries(g.animations.map((a) => [a.name, mixer.clipAction(a)]))
  return { model, mixer, acts, raw }
}
function set(n) {
  current = n
  for (let i = 0; i < cast.length; i++) {
    const a = cast[i]
    a.mixer.stopAllAction()
    a.sel = a.acts[n]
    a.sel.reset().play()
    if (i && n !== 'Jump')
      a.sel.time =
        a.sel.getClip().duration * (n === 'Walk' || n === 'Run' ? [0, 0.47, 0.13, 0.71][i] : i * 0.27)
    a.mixer.update(0)
    a.model.visible = i < group
    const column = (group - 1) / 2 - i
    a.model.position.x = column * 0.91
    a.model.rotation.y = n === 'Sit' ? column * 0.09 : 0
    const shade = shadows[i]
    shade.visible = a.model.visible
    shade.position.x = a.model.position.x
  }
  base.scale.setScalar(group === 1 ? 0.75 : group === 2 ? 0.84 : 1.26)
  $('pair').classList.toggle('active', group === 2)
  $('pair').textContent = group === 2 ? names[0] + ' solo' : 'With James'
  $('all').classList.toggle('active', group === names.length)
  $('all').textContent = group === names.length ? names[0] + ' solo' : 'All four'
  document.querySelectorAll('[data-move]').forEach((b) => {
    b.classList.toggle('active', b.dataset.move === n)
    b.setAttribute('aria-pressed', String(b.dataset.move === n))
  })
  frameCamera()
}
function render() {
  for (const actor of cast) {
    const t = actor.sel.time
    actor.model.position.y = current === 'Jump' ? 5.35 * t - 5.6 * t * t : 0
  }
  orbit.update()
  r.render(scene, cam)
}
async function init() {
  cast = await Promise.all(names.map(loadActor))
  for (const b of document.querySelectorAll('[data-move]'))
    b.onclick = () => {
      if (mode === 'portrait') mode = 'front'
      set(b.dataset.move)
    }
  $('play').onclick = () => {
    playing = !playing
    $('play').textContent = playing ? 'Pause' : 'Play'
  }
  $('half').onclick = () => {
    speed = speed === 1 ? 0.5 : 1
    $('half').classList.toggle('active', speed === 0.5)
  }
  $('reset').onclick = () => {
    mode = 'front'
    frameCamera()
  }
  $('front').onclick = () => {
    mode = 'back'
    frameCamera()
  }
  $('closeup').onclick = () => {
    mode = 'portrait'
    group = 1
    set('Idle')
  }
  $('pair').onclick = () => {
    group = group === 2 ? 1 : 2
    mode = 'front'
    set(current)
  }
  $('all').onclick = () => {
    group = group === names.length ? 1 : names.length
    mode = 'front'
    set(current)
  }
  $('download').onclick = () => {
    let a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([cast[0].raw], { type: 'model/gltf-binary' }))
    a.download = names[0] + '.glb'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  set('Idle')
  $('wait').remove()
  let last = performance.now()
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.12)
    last = now
    if (playing) for (const a of cast) if (a.model.visible) a.mixer.update(dt * speed)
    render()
    requestAnimationFrame(frame)
  }
  frame(last)
}
init().catch((e) => {
  $('wait').textContent = 'Unable to open the models. ' + e.message
})
