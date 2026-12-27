// How a wing looks and sounds: striped sailcloth on three poles, and the wind.
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { halo, lampsLit } from './glow.js'
const cloth = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: T.DoubleSide }),
  poles = new T.MeshStandardMaterial({ color: 0x4d4a45, roughness: 0.5, metalness: 0.4 }),
  stripes = [0xe2622b, 0xf3e3bd, 0x1f8f8a, 0xf3e3bd, 0xe2622b, 0xf0b13c]
function sailcloth() {
  const at = [],
    tint = [],
    c = new T.Color(),
    n = 12
  // Each half runs from the keel to a tip, billowing between the poles.
  const point = (side, u, k) => {
    const nose = [0, 0.16, -2],
      tip = [4.5 * side, 0.05, 1.35],
      tail = [0, 0.16, 0.95],
      front = nose.map((v, i) => v + (tip[i] - v) * u),
      back = tail.map((v, i) => v + (tip[i] - v) * u)
    return front.map((v, i) => v + (back[i] - v) * k + (i === 1 ? 0.42 * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.min(1, k * 0.8 + 0.1)) : 0))
  }
  for (const side of [-1, 1])
    for (let i = 0; i < n; i++)
      for (let j = 0; j < 4; j++) {
        c.set(stripes[Math.floor((i / n) * stripes.length)])
        const [p, q, r, s] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => point(side, a / n, b / 4))
        for (const v of [p, q, r, p, r, s]) {
          at.push(...v)
          tint.push(c.r, c.g, c.b)
        }
      }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(at), 3))
  g.setAttribute('color', new T.BufferAttribute(new Float32Array(tint), 3))
  g.computeVertexNormals()
  return g
}
function pole(a, b, r = 0.028) {
  const from = new T.Vector3(...a),
    span = new T.Vector3(...b).sub(from)
  return new T.CylinderGeometry(r, r, span.length(), 6)
    .applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), span.clone().normalize()))
    .translate(...from.add(span.multiplyScalar(0.5)).toArray())
}
// A lamp on each tip after dark, so friends can find each other. James: "oh a
// light on our hang glider at night would be cool!" As on any aircraft, red is
// the pilot's left and green the right, so two lights also say which way it goes.
export const lamps = [
  { side: -1, color: 0xff3b30 },
  { side: 1, color: 0x35ff7a },
]
// How big its glow is drawn. Far off it stops shrinking, the way a real lamp
// stays a point of light long after the wing itself is too small to see.
export const lampSize = (d) => Math.max(0.9, d * 0.019)
// Plain across a valley, and gone gently rather than all at once.
export const lampReach = (d) => 1 - Math.min(1, Math.max(0, (d - 900) / 900))
const here = new T.Vector3()
let bulb
function tipLamp({ side, color }) {
  const g = new T.Group(),
    glass = new T.Mesh((bulb ??= new T.SphereGeometry(0.05, 10, 8)), new T.MeshBasicMaterial({ color })),
    mat = halo(color),
    shine = new T.Sprite(mat)
  mat.fog = false
  glass.layers.set(1)
  shine.renderOrder = 3
  // Measured from whoever is looking, so the lake's reflection gets its own.
  shine.onBeforeRender = (_, __, camera) => {
    here.setFromMatrixPosition(g.matrixWorld)
    const d = camera.position.distanceTo(here),
      size = lampSize(d)
    mat.opacity = 0.9 * lampsLit() * lampReach(d)
    shine.matrixWorld.makeScale(size, size, 1).setPosition(here)
  }
  g.position.set(4.5 * side, 0.06, 1.36)
  g.add(glass, shine)
  g.lit = () => (g.visible = lampsLit() > 0.01)
  return g
}
let sheet, frame
export function wingModel() {
  sheet ??= sailcloth()
  frame ??= mergeGeometries([
    pole([0, 0.14, -2.02], [4.5, 0.03, 1.36]),
    pole([0, 0.14, -2.02], [-4.5, 0.03, 1.36]),
    pole([0, 0.12, -2.02], [0, 0.12, 1.1]),
    pole([-2.1, 0.08, -0.42], [2.1, 0.08, -0.42]),
    pole([0, 0.1, -0.5], [0.72, -1.25, -0.62], 0.02),
    pole([0, 0.1, -0.5], [-0.72, -1.25, -0.62], 0.02),
    pole([-0.72, -1.25, -0.62], [0.72, -1.25, -0.62], 0.022),
  ])
  const m = new T.Group()
  for (const [geo, mat] of [[sheet, cloth], [frame, poles]]) {
    const part = new T.Mesh(geo, mat)
    part.layers.set(1)
    m.add(part)
  }
  m.lamps = lamps.map(tipLamp)
  m.add(...m.lamps)
  m.rotation.order = 'YXZ'
  return m
}
// Put a wing over somebody, or take it away. `who` holds on to the model.
export function wear(scene, who, wing, at) {
  if (!wing) {
    if (who.sail) {
      scene.remove(who.sail)
      who.sail.traverse((o) => (o.isSprite || o.geometry === bulb) && o.material.dispose())
    }
    who.sail = null
    return
  }
  if (!who.sail) scene.add((who.sail = wingModel()))
  const m = who.sail
  for (const lamp of m.lamps) lamp.lit()
  if (wing.up) {
    // The wing leans, and swings you out beneath it.
    const out = 1.95 * Math.sin(wing.bank)
    m.position.set(at.x + Math.cos(wing.head) * out, at.y + 1.95 * Math.cos(wing.bank), at.z - Math.sin(wing.head) * out)
  } else m.position.set(at.x, at.y + 2.15, at.z)
  m.rotation.set(wing.up ? -0.05 - 0.012 * (wing.v - 11) : 0.12, wing.up ? wing.head : at.yaw, wing.up ? -wing.bank : 0)
}
// The rush of it. Louder and higher the faster you go.
export function rushing(audio) {
  const n = audio.sampleRate * 3,
    b = audio.createBuffer(1, n, audio.sampleRate),
    d = b.getChannelData(0),
    src = audio.createBufferSource(),
    f = audio.createBiquadFilter(),
    gain = audio.createGain()
  let low = 0
  for (let i = 0; i < n; i++) d[i] = low = low * 0.86 + (Math.random() * 2 - 1) * 0.3
  // Fade the ends together, so the loop has no seam.
  for (let i = 0; i < 4000; i++) d[i] = d[i] * (i / 4000) + d[n - 4000 + i] * (1 - i / 4000)
  src.buffer = b
  src.loop = true
  src.loopEnd = (n - 4000) / audio.sampleRate
  f.type = 'bandpass'
  f.Q.value = 0.6
  gain.gain.value = 0
  src.connect(f).connect(gain).connect(audio.destination)
  src.start()
  return (speed, loud) => {
    const now = audio.currentTime
    f.frequency.setTargetAtTime(260 + speed * 42, now, 0.15)
    gain.gain.setTargetAtTime(loud * Math.min(1, (speed / 24) ** 2) * 0.55, now, 0.15)
  }
}
