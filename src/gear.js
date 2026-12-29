import * as T from 'three'
import { glow, seep, canvas } from './glow.js'
const mat = new Map()
function part(parent, g, color, x, y, z) {
  if (!mat.has(color))
    mat.set(color, new T.MeshStandardMaterial({ color, roughness: 0.87 }))
  let m = new T.Mesh(g, mat.get(color))
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
function blob(parent, color, x, y, z, w, h, d) {
  let m = part(parent, new T.SphereGeometry(1, 16, 12), color, x, y, z)
  m.scale.set(w, h, d)
  return m
}
function box(parent, color, x, y, z, w, h, d) {
  return part(parent, new T.BoxGeometry(w, h, d), color, x, y, z)
}
function stick(p, col, a, b, r) {
  let v = new T.Vector3(...a),
    w = new T.Vector3(...b),
    m = part(
      p,
      new T.CylinderGeometry(r, r, v.distanceTo(w), 7),
      col,
      ...v.clone().lerp(w, 0.5).toArray(),
    )
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), w.sub(v).normalize())
  return m
}
function shade(p, s) {
  let m = new T.Mesh(
    new T.CircleGeometry(s, 30),
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.36,
      color: 0x140f06,
      depthWrite: false,
    }),
  )
  m.rotation.x = -Math.PI / 2
  m.position.y = 0.038
  p.add(m)
  return m
}
const leather = 0x492c21,
  ink = 0x1d2a32,
  brass = 0xe5b777
export function hiker(coat = 0xc75d25) {
  let p = new T.Group(),
    body = new T.Group(),
    legs = [],
    arms = []
  p.add(body)
  p.hikerBody = body
  const footShadow = shade(p, 0.36)
  blob(body, coat, 0, 1.13, 0, 0.278, 0.42, 0.19)
  blob(body, coat, 0, 1.39, 0.06, 0.26, 0.134, 0.204)
  blob(body, 0xb17955, 0, 1.59, -0.035, 0.15, 0.195, 0.145)
  blob(body, leather, 0, 1.61, 0.007, 0.16, 0.183, 0.151)
  blob(body, ink, 0, 1.71, 0, 0.178, 0.149, 0.169)
  part(
    body,
    new T.CylinderGeometry(0.18, 0.18, 0.073, 22),
    0x2c4049,
    0,
    1.676,
    0,
  )
  blob(body, 0x8e4029, 0, 1.428, 0, 0.191, 0.075, 0.174)
  for (let s of [-1, 1]) {
    let leg = new T.Group(),
      arm = new T.Group()
    leg.position.set(0.122 * s, 0.88, 0)
    arm.position.set(0.261 * s, 1.34, 0)
    body.add(arm, leg)
    legs.push(leg)
    arms.push(arm)
    blob(leg, ink, 0, -0.192, 0, 0.122, 0.299, 0.133)
    blob(leg, ink, 0, -0.568, 0, 0.094, 0.263, 0.103)
    blob(leg, leather, 0, -0.759, 0, 0.104, 0.128, 0.122)
    blob(leg, 0x39271e, 0, -0.797, -0.054, 0.107, 0.081, 0.17)
    box(leg, 0x151b20, 0, -0.85, -0.045, 0.19, 0.038, 0.275)
    blob(arm, coat, 0.043 * s, -0.247, 0, 0.105, 0.334, 0.117)
    blob(arm, ink, 0.046 * s, -0.573, -0.012, 0.071, 0.121, 0.081)
    blob(body, leather, 0.17 * s, 1.34, 0, 0.05, 0.118, 0.205)
  }
  box(body, 0x4d4934, 0, 1.16, 0.218, 0.397, 0.473, 0.22)
  blob(body, 0x777150, 0, 1.353, 0.24, 0.222, 0.104, 0.149)
  box(body, 0x726442, 0, 1.096, 0.335, 0.32, 0.207, 0.084)
  let roll = part(
    body,
    new T.CylinderGeometry(0.074, 0.074, 0.52, 16),
    0xa89874,
    0,
    0.938,
    0.239,
  )
  roll.rotation.z = Math.PI / 2
  for (let s of [-1, 1]) {
    box(body, leather, s * 0.115, 1.205, 0.38, 0.036, 0.316, 0.019)
    box(body, brass, s * 0.115, 1.226, 0.393, 0.05, 0.042, 0.014)
    let band = part(
      body,
      new T.CylinderGeometry(0.078, 0.078, 0.034, 16),
      leather,
      s * 0.141,
      0.938,
      0.239,
    )
    band.rotation.z = Math.PI / 2
  }
  p.stride = (t, k, pose = {}, now = 0) => {
    walk(t, k, pose, now)
    // The right hand holds the light out ahead, whatever the rest is doing.
    if (pose.light && !pose.swimming) {
      arms[1].rotation.x = pose.light === 'torch' ? 1.5 : 1.25
      arms[1].rotation.z = 0
    }
  }
  const walk = (t, k, pose, now) => {
    const swimming = pose.swimming,
      duck = pose.crouch || 0
    footShadow.visible = !swimming && !pose.airborne
    if (Number.isFinite(pose.sit)) {
      body.position.z = 0
      // Seated: hips to the ground, back resting, hands near the knees.
      body.scale.y = 1
      body.rotation.set(0.1, 0, 0)
      body.position.y = -0.71 + 0.006 * Math.sin(now * 1.6)
      legs.forEach((leg, i) => {
        leg.rotation.x = i ? 1.32 : 1.46
        arms[i].rotation.x = 0.62
        arms[i].rotation.z = 0
      })
      return
    }
    body.scale.y = 1 - 0.31 * duck
    body.rotation.x = swimming
      ? -0.78 * k
      : pose.airborne
        ? -0.15
        : -0.21 * duck
    if (swimming) {
      const wave = now * 4.8
      body.position.y =
        (1 - Math.cos(body.rotation.x)) * 1.54 + 0.03 * Math.sin(wave)
      body.rotation.z = 0.11 * Math.cos(wave)
      legs.forEach((leg, i) => {
        let phase = wave + i * Math.PI
        leg.rotation.x = 0.32 * Math.sin(phase * 1.5)
        arms[i].rotation.x = 1.5 + 1.28 * Math.sin(phase)
        arms[i].rotation.z = (i ? 1 : -1) * (0.45 + 0.32 * Math.cos(phase))
      })
      return
    }
    arms.forEach((a) => (a.rotation.z = 0))
    if (pose.wing?.up) {
      // Stretched out under the sail, hands on the bar, toes behind.
      body.rotation.set(-1.32, 0, 0)
      body.position.set(0, 0.62, 0.95)
      legs.forEach((leg, i) => {
        leg.rotation.x = -0.06 + 0.05 * Math.sin(now * 1.7 + i)
        arms[i].rotation.x = 2.35
      })
      return
    }
    body.position.z = 0
    if (pose.wing) {
      // Walking it out: both hands up on the frame.
      arms.forEach((a) => (a.rotation.x = 2.5))
      legs.forEach((v, i) => (v.rotation.x = k * (i ? 1 : -1) * 0.51 * Math.sin(t)))
      body.position.y = 0.042 * k * Math.abs(Math.sin(t))
      return
    }
    if (pose.airborne) {
      body.position.y = 0.04
      body.rotation.z = 0
      legs[0].rotation.x = 0.76
      legs[1].rotation.x = -0.32
      arms[0].rotation.x = -0.5
      arms[1].rotation.x = 0.96
      return
    }
    legs.forEach((v, i) => {
      v.rotation.x = k * (i ? 1 : -1) * 0.51 * Math.sin(t)
      arms[i].rotation.x = -v.rotation.x * 0.8
    })
    body.position.y = 0.042 * k * Math.abs(Math.sin(t))
    body.rotation.z = 0.021 * Math.sin(t * 0.58)
  }
  return p
}
export function shelter() {
  let p = new T.Group()
  shade(p, 1.22)
  const yellow = 0xd48226,
    ivory = 0xf7daa0
  for (let s of [-1, 1]) {
    let roof = box(p, yellow, 0.63 * s, 0.74, 0, 0.045, 2.12, 2.86)
    roof.rotation.z = s * 0.66
    roof.material.emissive.set(0xc4661a)
    canvas(roof.material)
    for (let e of [-1, 1]) {
      stick(p, leather, [s * 1.31, -0.17, e * 1.41], [0, 1.65, e * 1.41], 0.035)
      stick(p, ivory, [0, 1.61, e * 1.41], [s * 1.68, 0, e * 1.79], 0.014)
    }
  }
  stick(p, ink, [0, 1.6, -1.6], [0, 1.6, 1.6], 0.052)
  for (let s of [-1, 1]) {
    let g = new T.BufferGeometry()
    g.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [-1.27, -0.15, s * 1.36, 1.27, -0.15, s * 1.36, 0, 1.63, s * 1.36],
        3,
      ),
    )
    g.computeVertexNormals()
    const m = part(p, g, s === 1 ? 0x473429 : 0x955027, 0, 0, 0)
    m.material.side = T.DoubleSide
  }
  box(p, 0xffdb83, 1.39, 0.21, 1.49, 0.157, 0.29, 0.157)
  let lamp = new T.PointLight(0xff9a38, 2, 3)
  lamp.position.set(1.4, 0.46, 1.5)
  p.add(lamp)
  glow(p, 1.39, 0.3, 1.49, 1.5)
  glow(p, 0, 0.9, 0, 5)
  seep(p, 0, 2.2, 0, 7)
  return p
}
// Food drops come and go all day as you travel. They are all alike, so there is
// one, and the rest are copies that share its shapes.
let drop = null
export function parcel() {
  if (drop) return drop.clone()
  const p = (drop = new T.Group())
  shade(p, 0.49)
  box(p, 0xab693c, 0, 0.274, 0, 0.74, 0.53, 0.62)
  for (let s of [-1, 1]) box(p, 0xf4d294, 0.24 * s, 0.278, 0, 0.072, 0.55, 0.64)
  stick(p, leather, [0.25, 0, 0], [0.25, 1.62, 0], 0.018)
  box(p, 0xff763b, 0.46, 1.47, 0, 0.42, 0.24, 0.02)
  box(p, 0xfff0cf, 0.465, 1.47, 0, 0.135, 0.038, 0.024)
  box(p, 0xfff0cf, 0.465, 1.47, 0, 0.038, 0.135, 0.024)
  return p.clone()
}
