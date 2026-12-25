import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { growing, resting, regrowMs } from './forage.js'
// Draw what grows nearby. Each kind has one ripe and one picked shape, batched
// so a whole hillside costs a handful of draws.
const material = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.9,
  side: T.DoubleSide,
})
function tint(g, color) {
  const c = new T.Color(color),
    a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) c.toArray(a, i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
const ball = (color, x, y, z, w, h = w, d = w) =>
  // Berries and petals are a few pixels wide, so they get the simplest shape.
  tint(new T.IcosahedronGeometry(1, w > 0.03 ? 1 : 0), color).scale(w, h, d).translate(x, y, z)
const stem = (color, x, z, h, r, lean = 0) =>
  tint(new T.CylinderGeometry(r * 0.7, r, h, 6), color).toNonIndexed().rotateZ(lean).translate(x, h / 2, z)
const spin = (k) => [Math.sin(k * 2.4), Math.cos(k * 2.4)]

// Small folded leaves set around a loose dome, each tilted its own way and
// shaded from the damp inside to the sunlit tips.
function leaves(count, radius, tall, size, dark, bright) {
  const pos = [],
    normal = [],
    color = [],
    a = new T.Color(dark),
    b = new T.Color(bright),
    c = new T.Color()
  const up = new T.Vector3(),
    out = new T.Vector3(),
    side = new T.Vector3(),
    at = new T.Vector3()
  for (let k = 0; k < count; k++) {
    const t = (k + 0.5) / count,
      [sx, cz] = spin(k),
      ring = Math.sqrt(1 - (1 - t) ** 2) * radius * (0.72 + 0.4 * Math.abs(Math.sin(k * 7.3))),
      y = tall * (1 - t * 0.86) * (0.8 + 0.3 * Math.abs(Math.sin(k * 3.7)))
    at.set(sx * ring, y, cz * ring)
    out.set(sx + 0.5 * Math.sin(k * 5.1), 0.35 + 0.6 * Math.sin(k * 1.9), cz + 0.5 * Math.cos(k * 4.3)).normalize()
    side.set(-out.z, 0.25 * Math.sin(k), out.x).normalize()
    up.crossVectors(side, out).normalize()
    const l = size * (0.8 + 0.45 * Math.abs(Math.sin(k * 2.9))),
      w = l * 0.36
    const tip = at.clone().addScaledVector(out, l),
      left = at.clone().addScaledVector(out, l * 0.45).addScaledVector(side, w).addScaledVector(up, w * 0.35),
      right = at.clone().addScaledVector(out, l * 0.45).addScaledVector(side, -w).addScaledVector(up, w * 0.35)
    c.copy(a).lerp(b, Math.min(1, (y / tall) * 0.75 + 0.35 * Math.abs(Math.sin(k * 11.7))))
    // Lit mostly from above, so a bush reads as one soft shape.
    const n = new T.Vector3(sx * 0.55, 1, cz * 0.55).normalize()
    for (const v of [at, right, tip, at, tip, left]) {
      pos.push(v.x, v.y, v.z)
      normal.push(n.x, n.y, n.z)
      color.push(c.r, c.g, c.b)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normal, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2))
  g.setAttribute('color', new T.Float32BufferAttribute(color, 3))
  return g
}
function berries(ripe) {
  const g = [leaves(150, 0.42, 0.46, 0.115, 0x2f4a22, 0x86a04a)]
  for (let k = 0; k < 7; k++) {
    const [s, c] = spin(k)
    g.push(stem(0x5b3f2a, s * 0.1, c * 0.1, 0.34, 0.011, -s * 0.5))
  }
  if (ripe)
    for (let k = 0; k < 26; k++) {
      const [s, c] = spin(k * 1.7 + 0.3),
        t = (k + 0.5) / 26,
        r = 0.14 + 0.31 * Math.sqrt(t)
      g.push(ball([0x3a2a63, 0x4b3a7d, 0x2c2350, 0x7a2f55][k % 4], s * r, 0.43 - 0.27 * t, c * r, 0.021))
    }
  return mergeGeometries(g)
}
function mushroom(ripe) {
  const g = []
  for (const [x, z, h] of [[0, 0, 0.17], [0.13, 0.06, 0.12], [-0.07, 0.12, 0.09]]) {
    g.push(stem(0xe9dcc0, x, z, ripe ? h : 0.03, 0.026))
    if (ripe) g.push(ball(0xd99a35, x, h, z, 0.075, 0.042), ball(0xf0c878, x, h - 0.012, z, 0.06, 0.03))
  }
  return mergeGeometries(g)
}
function root(ripe) {
  const g = []
  for (let k = 0; k < 6; k++) {
    const [s, c] = spin(k)
    if (ripe) g.push(stem(0x6d8550, s * 0.05, c * 0.05, 0.16, 0.009, -s * 0.6))
  }
  g.push(leaves(ripe ? 46 : 14, 0.24, ripe ? 0.2 : 0.07, 0.12, 0x4d6e35, 0x9ab868))
  if (ripe)
    for (let k = 0; k < 4; k++) {
      const [s, c] = spin(k)
      g.push(stem(0x7f9a57, s * 0.06, c * 0.06, 0.34 + 0.05 * k, 0.012))
      for (let m = 0; m < 5; m++) {
        const [a, b] = spin(m)
        g.push(ball(0xf1e08a, s * 0.06 + a * 0.05, 0.35 + 0.05 * k, c * 0.06 + b * 0.05, 0.026, 0.016))
      }
    }
  return mergeGeometries(g)
}
const shapes = { berries: [berries(false), berries(true)], mushroom: [mushroom(false), mushroom(true)], root: [root(false), root(true)] }
const spot = new T.Object3D()

export function thicket(scene, far = 85) {
  const meshes = new Map()
  let sig = '',
    stamp = 0
  for (const [kind, pair] of Object.entries(shapes))
    pair.forEach((g, ripe) => {
      const m = new T.InstancedMesh(g, material, 160)
      m.count = 0
      m.frustumCulled = false
      m.layers.set(1)
      scene.add(m)
      meshes.set(kind + ripe, m)
    })
  // Redraw only after a few steps, a pick, or something growing back.
  return {
    draw(x, z, picked, now) {
      resting(picked, now)
      const next = [Math.round(x / 9), Math.round(z / 9), picked.size, [...picked.keys()].at(-1)].join()
      if (next === sig) return
      sig = next
      stamp++
      for (const m of meshes.values()) m.count = 0
      for (const p of growing(x, z, far)) {
        const m = meshes.get(p.kind + (picked.has(p.id) ? 0 : 1))
        if (m.count >= 160) continue
        spot.position.set(p.x, p.y - 0.02, p.z)
        spot.rotation.set(0, p.turn, 0)
        spot.scale.setScalar(p.size * (p.kind === 'berries' ? 1.25 : 1.1))
        spot.updateMatrix()
        m.setMatrixAt(m.count++, spot.matrix)
      }
      for (const m of meshes.values()) m.instanceMatrix.needsUpdate = true
    },
    get stamp() {
      return stamp
    },
  }
}

// What this browser knows about picked plants. A shared room is the authority;
// exploring alone, the browser remembers for itself.
export function basket(profile) {
  const key = 'farwater.picked.1:' + profile,
    picked = new Map()
  let solo = false
  return {
    picked,
    start(room) {
      solo = !room
      if (!solo) return
      try {
        for (const [id, at] of JSON.parse(localStorage.getItem(key)) || [])
          if (Date.now() - at < regrowMs) picked.set(id, at)
      } catch {}
    },
    save() {
      if (!solo) return
      try {
        localStorage.setItem(key, JSON.stringify([...resting(picked, Date.now())]))
      } catch {}
    },
    // The room sends the ids that are still growing back.
    update(ids) {
      if (!ids || solo) return
      for (const id of picked.keys()) if (!ids.includes(id)) picked.delete(id)
      for (const id of ids) if (!picked.has(id)) picked.set(id, Date.now())
    },
    get solo() {
      return solo
    },
  }
}
