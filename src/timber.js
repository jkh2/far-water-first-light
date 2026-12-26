import * as T from 'three'
import { height } from './land.js'
import { rand } from './forest.js'
import { glow, seep } from './glow.js'
import { lettering } from './sign.js'

// One instanced mesh per piece. The same cut list drives both placement
// previews and finished joinery, including posts cut to the riverbed.
const cube = new T.BoxGeometry()
const noise = rand(49, 22),
  pixels = new Uint8Array(128 * 128 * 4)
for (let j = 0; j < 128; j++)
  for (let i = 0; i < 128; i++) {
    const v =
      213 +
      14 * Math.sin(j * 2.4 + 1.3 * Math.sin((i * Math.PI) / 64 + j * 0.09)) +
      noise() * 27
    pixels.set([v, v, v, 255], 4 * (i + 128 * j))
  }
const grain = new T.DataTexture(pixels, 128, 128)
grain.magFilter = T.LinearFilter
grain.minFilter = T.LinearMipMapLinearFilter
grain.generateMipmaps = true
grain.needsUpdate = true
const cedar = new T.MeshStandardMaterial({ map: grain, roughness: 0.86 })
const preview = (ok) =>
  new T.MeshBasicMaterial({
    color: ok ? 0x81ffd9 : 0xff8065,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  })
const good = preview(true),
  bad = preview(false)
const bark = 0x65351f,
  trim = 0x99542d,
  iron = 0x343431,
  edge = 0xc4874b
const obj = new T.Object3D()
// Old window glass: nearly clear, faintly green, and it catches the light.
const pane = new T.MeshStandardMaterial({
  color: 0xb9dcd8,
  transparent: true,
  opacity: 0.09,
  roughness: 0.12,
  metalness: 0.15,
  side: T.DoubleSide,
  depthWrite: false,
})
const place = (o, a) => {
  o.position.set(a.x, a.y, a.z)
  o.rotation.y = (-a.side * Math.PI) / 2
  return o
}
function glazing(a, ghost, ok) {
  const m = new T.Mesh(cube, ghost ? (ok ? good : bad) : pane),
    held = place(new T.Group(), a)
  m.position.set(0, 1.59, -1.5)
  m.scale.set(1.98, 1.27, 0.018)
  if (ghost) m.layers.set(1)
  held.add(m)
  held.dispose = () => {}
  return held
}
export function timber(a, ghost = false, ok = true) {
  if (a.kind === 'glass') return glazing(a, ghost, ok)
  const cuts = [],
    random = rand(a.x + 11, a.z + 13)
  function beam(x, y, z, w, h, d, color = trim, angle = 0) {
    cuts.push({ x, y, z, w, h, d, color, angle })
  }
  const board = () =>
    new T.Color(
      [0xb37343, 0xc88955, 0xad6339, 0xce935d, 0xbc7849][
        Math.floor(random() * 5)
      ],
    )
  if (a.kind === 'deck') {
    for (let i = 0; i < 14; i++)
      beam(0, -0.055, ((i - 6.5) * 3) / 14, 2.994, 0.11, 0.204, board())
    for (const sign of [-1, 1]) {
      beam(0, -0.23, sign * 1.39, 2.99, 0.24, 0.19, bark)
      beam(sign * 1.39, -0.23, 0, 0.19, 0.24, 2.59, bark)
      for (const other of [-1, 1]) {
        const x = sign * 1.21,
          z = other * 1.21
        const angle = (-a.side * Math.PI) / 2,
          c = Math.cos(angle),
          s = Math.sin(angle)
        const h = Math.max(
          0.37,
          a.y - height(a.x + x * c + z * s, a.z + z * c - x * s) + 0.4,
        )
        beam(x, -0.1 - h / 2, z, 0.235, h, 0.235, trim)
        beam(x, -0.39, z, 0.258, 0.088, 0.258, iron)
        beam(x, -0.004, z, 0.075, 0.014, 0.075, iron)
        if (h > 1)
          beam(
            sign * 0.94,
            -0.55,
            other * 1.22,
            0.93,
            0.105,
            0.12,
            bark,
            -sign * 0.8,
          )
      }
    }
  } else if (a.kind === 'fire') {
    // A ring of lake stones around split logs leaning together.
    for (let i = 0; i < 11; i++) {
      const t = (i / 11) * Math.PI * 2,
        r = 0.17 + 0.07 * random()
      beam(0.62 * Math.sin(t), 0.05, 0.62 * Math.cos(t), r * 1.15, r, r, [0x77736c, 0x8a857b, 0x65635f][i % 3], t * 2.3)
    }
    beam(0, 0.03, 0, 0.95, 0.03, 0.95, 0x2a231f)
    for (const s of [-1, 1]) {
      beam(0.13 * s, 0.24, 0.02 * s, 0.085, 0.56, 0.085, bark, 0.62 * s)
      beam(0, 0.1, 0.16 * s, 0.7, 0.095, 0.095, s > 0 ? bark : trim, 0.06 * s)
    }
    beam(0.02, 0.2, 0, 0.1, 0.09, 0.66, 0x4a2a1b)
  } else if (a.kind === 'bench') {
    // Low and deep, for staying a while. A blue blanket over one arm.
    for (let i = 0; i < 4; i++) beam(0, 0.1, -0.22 + i * 0.17, 1.74, 0.05, 0.15, board())
    for (let i = 0; i < 4; i++) beam(0, 0.27 + i * 0.165, 0.48 + i * 0.035, 1.74, 0.14, 0.045, board())
    for (const s of [-1, 1]) {
      beam(s * 0.92, 0.36, 0.08, 0.13, 0.05, 0.86, edge)
      beam(s * 0.92, 0.18, -0.26, 0.09, 0.36, 0.09, bark)
      beam(s * 0.92, 0.45, 0.5, 0.09, 0.9, 0.09, bark)
    }
    beam(-0.92, 0.395, 0.1, 0.2, 0.025, 0.5, 0x3d6f93)
    beam(-1.03, 0.25, 0.1, 0.02, 0.3, 0.5, 0x3d6f93)
    beam(-1.045, 0.17, 0.1, 0.02, 0.05, 0.5, 0xe9dcc0)
  } else if (a.kind === 'sign') {
    beam(0, 0.82, 0, 0.13, 2.2, 0.075, bark)
    beam(0, 1.42, 0, 1.62, 0.98, 0.1, trim)
    beam(0, 1.95, 0, 1.78, 0.075, 0.2, edge)
    beam(0, 0.06, 0, 0.2, 0.16, 0.16, iron)
  } else if (a.kind === 'roof') {
    // Open truss pavilion. Corner posts let a roof stand without solid walls.
    for (const s of [-1, 1]) {
      for (const e of [-1, 1]) {
        beam(1.395 * s, 1.42, 1.395 * e, 0.155, 2.84, 0.155, bark)
        beam(1.16 * s, 2.47, 1.39 * e, 0.79, 0.105, 0.118, trim, 0.81 * s)
        beam(0.715 * s, 3.21, 1.39 * e, 1.7, 0.15, 0.14, edge, -0.5 * s)
      }
      beam(0, 2.75, s * 1.39, 2.95, 0.18, 0.17, bark)
      beam(0, 3.18, s * 1.39, 0.12, 0.8, 0.12, trim)
      beam(s * 1.39, 2.8, 0, 0.17, 0.2, 2.96, bark)
      beam(0.75 * s, 3.24, 0, 1.71, 0.135, 2.99, 0x374f50, -0.5 * s)
      for (let j = -4; j <= 4; j++)
        beam(0.75 * s, 3.315, j * 0.36, 1.715, 0.044, 0.04, 0x243c40, -0.5 * s)
      beam(1.49 * s, 2.83, 0, 0.115, 0.18, 3, edge)
    }
    beam(0, 3.698, 0, 0.18, 0.12, 3, iron)
  } else if (a.kind === 'gable') {
    // Upright boards, each cut to run up under the slope of the roof.
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.2367,
        top = 3.163 - (Math.abs(x) - 0.75) * 0.5463 + 0.07
      beam(x, (2.76 + top) / 2, -1.5, 0.232, top - 2.76, 0.07, board())
    }
    beam(0, 2.86, -1.5, 2.84, 0.1, 0.12, trim)
    beam(0, 3.2, -1.5, 0.12, 0.62, 0.12, trim)
    // Bargeboards along the slope hide the stepped tops.
    for (const s of [-1, 1]) beam(0.752 * s, 3.232, -1.55, 1.73, 0.2, 0.07, edge, -0.5 * s)
    beam(0, 3.6, -1.56, 0.2, 0.24, 0.08, bark)
  } else if (a.kind === 'door') {
    // Measured from the hinge: five boards, two rails, a brace, iron straps.
    for (let i = 0; i < 5; i++) beam(0.142 + i * 0.274, 1.115, 0, 0.268, 2.19, 0.058, board())
    for (const s of [-1, 1]) {
      beam(0.69, 0.3, s * 0.045, 1.3, 0.15, 0.035, trim)
      beam(0.69, 1.93, s * 0.045, 1.3, 0.15, 0.035, trim)
      // The brace climbs from the bottom hinge, so the door can't sag.
      beam(0.69, 1.115, s * 0.043, 1.86, 0.13, 0.03, trim, 0.88)
      beam(0.27, 0.3, s * 0.067, 0.56, 0.05, 0.014, iron)
      beam(0.27, 1.93, s * 0.067, 0.56, 0.05, 0.014, iron)
      beam(1.26, 1.06, s * 0.062, 0.07, 0.24, 0.03, iron)
      beam(1.26, 1.06, s * 0.1, 0.04, 0.15, 0.05, edge)
    }
  } else {
    const z = -1.5
    const rail = a.kind === 'rail',
      door = a.kind === 'doorway',
      window = a.kind === 'window'
    const h = rail ? 1 : 2.82
    for (let s of [-1, 1]) {
      beam(s * 1.416, h * 0.5, z, 0.17, h, 0.17, bark)
      beam(s * 1.416, 0.145, z, 0.185, 0.23, 0.185, iron)
    }
    beam(0, h - 0.065, z, 3, 0.13, 0.205, edge)
    if (rail) {
      beam(0, 0.21, z, 2.83, 0.115, 0.105, trim)
      for (let s of [-1, 1])
        beam(0, 0.57, z + s * 0.035, 2.76, 0.081, 0.065, trim, 0.245 * s)
      beam(1.416, 1.06, z, 0.29, 0.12, 0.29, iron)
      beam(1.416, 1.255, z, 0.205, 0.28, 0.205, 0xffbf56)
      beam(1.416, 1.43, z, 0.285, 0.07, 0.285, iron)
      for (const s of [-1, 1])
        for (const e of [-1, 1])
          beam(1.416 + s * 0.1, 1.255, z + e * 0.1, 0.022, 0.28, 0.022, iron)
    } else {
      for (let i = 0; i < 12; i++) {
        const y = 0.1125 + i * 0.225
        if ((door && i < 10) || (window && i >= 4 && i < 10)) {
          const opening = door ? 0.7 : 0.99
          for (let s of [-1, 1])
            beam(
              (s * (1.335 + opening)) / 2,
              y,
              z,
              1.335 - opening,
              0.217,
              0.1,
              board(),
            )
        } else beam(0, y, z, 2.67, 0.217, 0.1, board())
      }
      if (window || door) {
        const bottom = door ? 0 : 0.9,
          w = door ? 0.7 : 0.99
        for (let s of [-1, 1])
          beam(
            s * (w + 0.035),
            (2.25 + bottom) / 2,
            z,
            0.1,
            2.25 - bottom,
            0.185,
            bark,
          )
        beam(0, 2.29, z, 2 * w + 0.25, 0.14, 0.2, trim)
        if (window) {
          beam(0, 0.9, z, 2.31, 0.12, 0.3, edge)
          beam(0, 1.55, z, 0.058, 1.32, 0.07, trim)
          beam(0, 1.92, z, 2, 0.052, 0.068, trim)
        }
      }
    }
  }
  const mesh = new T.InstancedMesh(
    cube,
    ghost ? (ok ? good : bad) : cedar,
    cuts.length,
  )
  cuts.forEach(({ x, y, z, w, h, d, color, angle }, i) => {
    obj.position.set(x, y, z)
    obj.rotation.set(0, 0, angle)
    obj.scale.set(w, h, d)
    obj.updateMatrix()
    mesh.setMatrixAt(i, obj.matrix)
    if (!ghost) mesh.setColorAt(i, new T.Color(color))
  })
  if (!ghost && a.kind === 'rail') {
    const glass = new T.Mesh(cube, flame)
    glass.position.set(1.416, 1.255, -1.5)
    glass.scale.set(0.207, 0.274, 0.207)
    mesh.add(glass)
    glow(mesh, 1.416, 1.255, -1.5, 2.6)
    seep(mesh, 1.416, 1.6, -1.5, 3.5)
  }
  if (!ghost && a.kind === 'sign') {
    const words = lettering(a)
    if (words) {
      mesh.add(words)
      mesh.addEventListener('dispose', words.dispose)
    }
  }
  if (ghost) mesh.layers.set(1)
  if (a.kind === 'door') return hung(mesh, a)
  return place(mesh, a)
}
// The leaf turns on its hinge. `hang` says which way, `turn` gets it there.
function hung(leaf, a) {
  const door = place(new T.Group(), a),
    angle = (open) => -(open || 0) * 1.75
  let want = angle(a.open)
  leaf.position.set(-0.69, 0, -1.5)
  leaf.rotation.y = want
  door.add(leaf)
  door.hang = (open) => {
    const changed = want !== angle(open)
    want = angle(open)
    return changed
  }
  door.turn = (dt) => {
    const left = want - leaf.rotation.y
    leaf.rotation.y = Math.abs(left) < 0.004 ? want : leaf.rotation.y + left * (1 - Math.exp(-dt * 7))
  }
  door.dispose = () => leaf.dispose()
  return door
}
const flame = new T.MeshBasicMaterial({ color: 0xffd77e })
