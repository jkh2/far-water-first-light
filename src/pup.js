import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
// Biscuit: small, scruffy, the colour of a good biscuit, one ear that won't
// stand up. He was a ghost once, so he is a little pale around the edges.
const biscuit = { coat: 0xc79a62, cream: 0xefe2c8, toast: 0x8a5a33 },
  // Grey over the back, pale beneath. No eyebrows: a wolf means what it says.
  wild = [
    { coat: 0x77736c, cream: 0xb9b2a5, toast: 0x4a4743 },
    { coat: 0x8c8273, cream: 0xcabfa9, toast: 0x5b5146 },
    { coat: 0x4c4a4a, cream: 0x8b8680, toast: 0x2d2c2d },
  ],
  dark = 0x2a1f1a
const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })
function tint(g, color) {
  const c = new T.Color(color),
    a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) c.toArray(a, i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
const ball = (color, x, y, z, w, h, d) => tint(new T.SphereGeometry(1, 12, 9), color).scale(w, h, d).translate(x, y, z)
function bar(color, a, b, r0, r1 = r0) {
  const from = new T.Vector3(...a),
    to = new T.Vector3(...b),
    span = to.clone().sub(from),
    g = tint(new T.CylinderGeometry(r1, r0, span.length(), 7), color)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), span.normalize()))
  return g.translate(...from.add(to).multiplyScalar(0.5).toArray())
}
// Tufts, always the same ones, so his scruff doesn't change when you look away.
function tuft(color, x, y, z, long, lean) {
  return tint(new T.ConeGeometry(0.02, long, 5), color).rotateX(lean).rotateZ(-x * 5).translate(x, y, z)
}
function mesh(parent, parts) {
  const m = new T.Mesh(mergeGeometries(parts), material)
  m.layers.set(1)
  parent.add(m)
  return m
}
// Faces -Z at yaw zero, feet at the origin, about 34 cm at the shoulder.
export function pup(wolf = null) {
  const { coat, cream, toast } = wolf === null ? biscuit : wild[wolf % wild.length]
  const p = new T.Group(),
    body = new T.Group()
  p.add(body)
  const trunk = [
    ball(coat, 0, 0.27, 0.01, 0.092, 0.095, 0.2),
    ball(coat, 0, 0.285, -0.13, 0.088, 0.1, 0.09),
    ball(cream, 0, 0.245, -0.165, 0.066, 0.08, 0.062),
    ball(toast, 0, 0.325, 0.04, 0.065, 0.048, 0.13),
  ]
  for (let i = 0; i < 16; i++) trunk.push(tuft(i % 3 ? coat : toast, 0.07 * Math.sin(i * 2.4), 0.35 - 0.018 * (i % 3), -0.14 + 0.022 * i, 0.065, 0.95))
  for (let i = 0; i < 7; i++) trunk.push(tuft(cream, 0.05 * Math.sin(i * 1.9), 0.2, -0.19 + 0.012 * i, 0.06, Math.PI - 0.3))
  mesh(body, trunk)
  const tail = new T.Group()
  tail.position.set(0, 0.32, 0.18)
  body.add(tail)
  mesh(tail, [bar(coat, [0, 0, 0], [0, 0.12, 0.055], 0.024, 0.017), ball(cream, 0, 0.145, 0.055, 0.026, 0.045, 0.026)])
  const head = new T.Group()
  head.position.set(0, 0.35, -0.17)
  body.add(head)
  const skull = [
    bar(coat, [0, -0.06, 0.03], [0, 0.05, -0.02], 0.066, 0.056),
    ball(coat, 0, 0.09, -0.045, 0.076, 0.07, 0.078),
    ball(cream, 0, 0.064, -0.125, 0.04, 0.034, 0.055),
    ball(dark, 0, 0.082, wolf === null ? -0.18 : -0.212, 0.017, 0.013, 0.012),
  ]
  if (wolf !== null) skull.push(ball(coat, 0, 0.075, -0.155, 0.033, 0.03, 0.062))
  for (const s of [-1, 1]) {
    skull.push(ball(wolf === null ? dark : 0xd9a63a, s * 0.034, 0.108, -0.108, 0.012, wolf === null ? 0.013 : 0.008, 0.009), ball(0xffffff, s * 0.031, 0.113, -0.116, 0.003, 0.003, 0.002))
    // Eyebrows and a beard, which is most of his personality.
    if (wolf === null) skull.push(tuft(cream, s * 0.035, 0.138, -0.105, 0.045, -0.9), tuft(cream, s * 0.026, 0.035, -0.135, 0.06, Math.PI + 0.35), tuft(toast, s * 0.06, 0.14, -0.03, 0.05, 0.3))
  }
  mesh(head, skull)
  const ears = [-1, 1].map((s) => {
    const e = new T.Group()
    e.position.set(s * 0.055, 0.142, -0.03)
    head.add(e)
    mesh(e, [tint(new T.ConeGeometry(0.032, 0.085, 6), toast).scale(1, 1, 0.45).translate(0, 0.036, 0)])
    return e
  })
  const legs = [
    [-0.055, -0.12],
    [0.055, -0.12],
    [-0.058, 0.13],
    [0.058, 0.13],
  ].map(([x, z]) => {
    const l = new T.Group()
    l.position.set(x, 0.22, z)
    body.add(l)
    mesh(l, [bar(coat, [0, 0.02, 0], [0, -0.17, 0], 0.03, 0.02), ball(cream, 0, -0.2, -0.012, 0.025, 0.02, 0.034)])
    return l
  })
  let gait = 0,
    low = 0,
    up = 0,
    tilt = 0,
    said = 0,
    woof = 0
  p.pose = (d, dt, t) => {
    const ease = 1 - Math.exp(-dt * 8),
      alert = d.mood === 'alert' || d.mood === 'uneasy',
      sniffing = d.mood === 'working',
      down = d.mood === 'lying down',
      speed = d.swimming ? 2.4 : d.pace || 0
    // Every bark goes through the whole of him, back feet included.
    if (d.says && d.says.n !== said) woof = d.says.how === 'bark' ? 1.1 : d.says.how === 'yap' ? 0.3 : 0
    said = d.says?.n ?? said
    woof = Math.max(0, woof - dt)
    const jolt = woof > 0 ? Math.max(0, Math.sin((woof * Math.PI * 2) / 0.35)) : 0
    gait += dt * (speed ? 5 + speed * 3.1 : 0)
    low += ((down ? 1 : 0) - low) * (1 - Math.exp(-dt * 3))
    up += ((alert ? 1 : 0) - up) * ease
    // The head tilt. You know the one.
    tilt += ((d.mood === 'here' && Math.sin(t * 0.6) > 0.75 ? 0.42 : 0) - tilt) * ease
    body.position.y = -0.135 * low + Math.abs(Math.sin(gait)) * Math.min(0.045, speed * 0.008) + 0.004 * Math.sin(t * 2.2) + 0.035 * jolt
    legs.forEach((l, i) => {
      l.rotation.x = Math.min(0.75, speed * 0.17) * Math.sin(gait + (i === 0 || i === 3 ? 0 : Math.PI)) + low * (i < 2 ? 1.45 : -1.45)
    })
    head.rotation.set(d.mood === 'uneasy' ? -0.25 : d.mood === 'reporting' ? 0.45 : sniffing ? -0.6 + 0.12 * Math.sin(t * 6) : -0.42 * low + 0.1 * up + 0.05 * Math.sin(t * 0.9) + 0.6 * jolt, 0, tilt)
    head.position.y = 0.35 - 0.05 * low
    // One ear stands. The other means to.
    ears[0].rotation.set(0.1 - 0.15 * up, 0, 0.35 - 0.3 * up)
    if (wolf !== null) ears[1].rotation.set(0.1 - 0.15 * up, 0, -0.35 + 0.3 * up)
    else ears[1].rotation.set(-1.5 + 1.15 * up + 0.12 * Math.sin(gait), 0, -0.5 + 0.2 * up)
    const wag = d.mood === 'happy' ? 17 : alert ? 0 : down ? 3 : 9
    if (wolf !== null) tail.rotation.set(d.mood === 'uneasy' ? 1.25 : 2.1, 0, 0.12 * Math.sin(gait * 0.5))
    else tail.rotation.set(d.mood === 'uneasy' ? 1.7 : low * 0.9, 0, alert ? 0 : (d.mood === 'happy' ? 0.85 : 0.42) * Math.sin(t * wag))
    body.rotation.z = d.mood === 'happy' ? 0.09 * Math.sin(t * 17) : 0
  }
  return p
}
