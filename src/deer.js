import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
// Mule deer: large ears, pale rump, dark-tipped tail, and a stiff-legged bound.
const mule = 0x8f6a47,
  belly = 0xcdb591,
  dark = 0x3b2a20,
  pale = 0xe9dfcb,
  bone = 0xc9b48f
const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })

function tint(g, color) {
  const c = new T.Color(color),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) c.toArray(a, i * 3)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
const ball = (color, x, y, z, w, h, d) =>
  tint(new T.SphereGeometry(1, 14, 10), color).scale(w, h, d).translate(x, y, z)
const ear = (color, s, w, h, d, z) =>
  tint(new T.SphereGeometry(1, 10, 8), color).scale(w, h, d).rotateZ(-s * 0.95).translate(s * 0.155, 0.6, z)
function bar(color, a, b, r0, r1 = r0) {
  const from = new T.Vector3(...a),
    to = new T.Vector3(...b),
    span = to.clone().sub(from)
  const g = tint(new T.CylinderGeometry(r1, r0, span.length(), 7), color)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), span.normalize()))
  return g.translate(...from.add(to).multiplyScalar(0.5).toArray())
}
function mesh(parent, parts) {
  const m = new T.Mesh(mergeGeometries(parts), material)
  // Layer 1 is left out of the lake reflection, like the near trunks.
  m.layers.set(1)
  parent.add(m)
}

// Faces -Z at yaw zero, feet at the origin, about a metre at the shoulder.
export function deer({ kind, mark, elk }) {
  // Elk are the same shape written larger: a pale tan body and a dark mane.
  const coat = elk ? 0xa98a63 : mule,
    mane = elk ? 0x4b3324 : mule
  const p = new T.Group(),
    body = new T.Group()
  p.add(body)
  const trunk = [
    ball(coat, 0, 0.88, 0.02, 0.2, 0.225, 0.5),
    ball(mane, 0, 0.92, -0.32, 0.175, 0.23, 0.24),
    ball(coat, 0, 0.91, 0.36, 0.195, 0.23, 0.23),
    ball(belly, 0, 0.77, 0.02, 0.15, 0.13, 0.4),
    ball(pale, 0, 0.93, 0.51, 0.115, 0.15, 0.09),
  ]
  // One doe can be told apart, if you have looked at her long enough.
  if (mark) trunk.push(ball(pale, 0.158, 0.99, -0.3, 0.03, 0.055, 0.045))
  if (kind === 'fawn')
    for (let i = 0; i < 14; i++)
      trunk.push(
        ball(pale, (i % 2 ? 1 : -1) * 0.183, 0.92 + 0.05 * Math.sin(i * 2.1), -0.28 + 0.045 * i, 0.022, 0.022, 0.024),
      )
  mesh(body, trunk)
  const tail = new T.Group()
  tail.position.set(0, 1.02, 0.55)
  body.add(tail)
  mesh(tail, [bar(pale, [0, 0, 0], [0, -0.13, 0.03], 0.022), ball(dark, 0, -0.17, 0.035, 0.024, 0.045, 0.024)])

  // The neck pivots at the chest, so grazing and looking up share one joint.
  const neck = new T.Group()
  neck.position.set(0, 1.0, -0.42)
  body.add(neck)
  const head = [
    bar(mane, [0, -0.08, 0.06], [0, 0.42, -0.2], elk ? 0.15 : 0.125, elk ? 0.09 : 0.075),
    ball(mane, 0, 0.48, -0.26, 0.082, 0.092, 0.125),
    ball(belly, 0, 0.44, -0.39, 0.052, 0.054, 0.1),
    ball(dark, 0, 0.45, -0.482, 0.033, 0.028, 0.022),
  ]
  for (const s of [-1, 1]) {
    head.push(
      ball(dark, s * 0.073, 0.5, -0.31, 0.014, 0.018, 0.02),
      ear(coat, s, 0.046, 0.125, 0.02, -0.19),
      ear(belly, s, 0.03, 0.095, 0.014, -0.203),
    )
    if (kind === 'buck')
      head.push(
        bar(bone, [s * 0.045, 0.55, -0.22], [s * 0.2, 0.78, -0.17], 0.017, 0.014),
        bar(bone, [s * 0.2, 0.78, -0.17], [s * 0.18, 0.99, -0.26], 0.014, 0.006),
        bar(bone, [s * 0.2, 0.78, -0.17], [s * 0.33, 0.95, -0.1], 0.014, 0.01),
        bar(bone, [s * 0.33, 0.95, -0.1], [s * 0.32, 1.08, -0.2], 0.01, 0.005),
        bar(bone, [s * 0.33, 0.95, -0.1], [s * 0.42, 1.06, -0.02], 0.01, 0.005),
      )
    // A bull carries his antlers swept back over his shoulders.
    if (kind === 'buck' && elk)
      head.push(
        bar(bone, [s * 0.33, 0.95, -0.1], [s * 0.4, 1.2, 0.14], 0.016, 0.01),
        bar(bone, [s * 0.4, 1.2, 0.14], [s * 0.34, 1.42, 0.12], 0.01, 0.004),
        bar(bone, [s * 0.4, 1.2, 0.14], [s * 0.46, 1.34, 0.34], 0.01, 0.004),
        bar(bone, [s * 0.12, 0.66, -0.2], [s * 0.15, 0.8, -0.42], 0.012, 0.004),
      )
  }
  mesh(neck, head)
  // Where the muzzle is, for anyone checking that it reaches the water.
  const nose = new T.Object3D()
  nose.name = 'nose'
  nose.position.set(0, 0.45, -0.482)
  neck.add(nose)

  const legs = []
  for (const [x, z] of [
    [-0.1, -0.34],
    [0.1, -0.34],
    [-0.11, 0.38],
    [0.11, 0.38],
  ]) {
    const leg = new T.Group(),
      back = z > 0 ? 1 : 0
    leg.position.set(x, 0.82, z)
    body.add(leg)
    mesh(leg, [
      bar(elk ? mane : coat, [0, 0.06, 0], [0, -0.38, back * 0.07], back ? 0.085 : 0.062, 0.032),
      bar(coat, [0, -0.38, back * 0.07], [0, -0.76, back * 0.02], 0.03, 0.02),
      ball(dark, 0, -0.785, back * 0.02 - 0.012, 0.029, 0.035, 0.042),
    ])
    legs.push(leg)
  }
  p.scale.setScalar((kind === 'fawn' ? 0.58 : kind === 'buck' ? 1.12 : 1) * (elk ? 1.42 : 1))
  let nod = 0,
    gait = 0,
    down = null
  p.pose = (d, dt, t) => {
    const speed = d.pace || 0,
      bounding = d.mood === 'leaving' && speed > 3
    gait += dt * (bounding ? 9 : speed * 5.2)
    // Lying down takes a moment, front knees first. So does getting up.
    down = down === null ? (d.lying ? 1 : 0) : down + ((d.lying ? 1 : 0) - down) * (1 - Math.exp(-dt * 1.6))
    const eating = !d.lying && (d.mood === 'drinking' || (d.mood === 'grazing' && speed < 0.1))
    // Every so often a deer lifts its head to look around.
    const peek = eating && Math.sin(t * 0.37 + d.id * 2.3) > 0.86
    const want =
      eating && !peek
        ? -2.05 + 0.05 * Math.sin(t * 5 + d.id)
        : bounding
          ? -0.12
          : d.mood === 'watching' || d.mood === 'alert'
            ? 0.12
            : -0.35
    nod += (want - nod) * (1 - Math.exp(-dt * 3.2))
    neck.rotation.x = nod
    // Lower the shoulders into the grass as the head goes down.
    const reach = Math.max(0, Math.min(1, (-nod - 0.5) / 1.5))
    const bow = d.mood === 'drinking' ? 0.33 : 0.27
    neck.position.set(0, 1 - bow * reach, -0.42 - 0.07 * reach)
    // Chewing the cud, with a pause to swallow.
    if (d.lying && d.mood === 'grazing') neck.rotation.x += 0.02 * Math.sin(t * 7 + d.id) * (Math.sin(t * 0.5 + d.id) > -0.7 ? 1 : 0)
    tail.rotation.x = bounding ? -1.5 : 0.18 * Math.max(0, Math.sin(t * 2.7 + d.id * 4)) ** 12
    if (bounding) {
      // All four feet leave and land together.
      const hop = Math.abs(Math.sin(gait / 2))
      down = 0
      legs.forEach((l) => (l.scale.y = 1))
      body.position.y = 0.52 * hop
      body.rotation.x = 0.13 * Math.cos(gait)
      legs.forEach((l, i) => (l.rotation.x = (i < 2 ? 1 : -1) * 0.32 * hop))
    } else {
      body.position.y = 0
      body.rotation.x = 0
      const k = Math.min(1, speed) * 0.34
      legs.forEach(
        (l, i) => (l.rotation.x = k * Math.sin(gait + [0, Math.PI, Math.PI * 1.5, Math.PI / 2][i])),
      )
      if (down > 0.001) {
        const fore = Math.min(1, down * 1.5),
          hind = Math.max(0, down * 1.5 - 0.5)
        body.position.y = -0.31 * (fore + hind)
        body.rotation.x = -0.35 * (fore - hind)
        // The legs fold in underneath, shortened out of sight.
        legs.forEach((l, i) => {
          const fold = i < 2 ? fore : hind
          l.rotation.x += (i < 2 ? -1.35 : 1.35) * fold
          l.scale.y = 1 - 0.55 * fold
        })
      } else legs.forEach((l) => (l.scale.y = 1))
    }
  }
  return p
}
