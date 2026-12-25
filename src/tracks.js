import * as T from 'three'
import { height, noise, clamp } from './land.js'
import { trails, beds, nook } from './wildlife.js'
// What the deer leave behind: the ways they walk every day, worn into the
// grass, and the pressed places where each of them sleeps.
const soil = [0.24, 0.17, 0.1]
function ribbon(way) {
  const at = [],
    shade = [],
    index = []
  let walked = 0
  for (let i = 1; i < way.length; i++) {
    const a = way[i - 1],
      b = way[i],
      long = Math.hypot(b.x - a.x, b.z - a.z),
      n = Math.max(1, Math.ceil(long / 0.8)),
      sx = (b.z - a.z) / (long || 1),
      sz = -(b.x - a.x) / (long || 1)
    for (let k = i === 1 ? 0 : 1; k <= n; k++) {
      const x = a.x + ((b.x - a.x) * k) / n,
        z = a.z + ((b.z - a.z) * k) / n,
        // Fainter where the ground is hard, and gone where feeding scatters them.
        ends = Math.min(1, Math.min(walked, 400) / 14),
        dark = (0.6 + 0.35 * noise(x * 0.21, z * 0.21)) * ends,
        half = 0.22 + 0.1 * noise(x * 0.6 + 9, z * 0.6)
      walked += long / n
      for (const [off, alpha] of [[-half * 2.1, 0], [0, dark], [half * 2.1, 0]]) {
        const u = x + sx * off,
          v = z + sz * off
        at.push(u, height(u, v) + 0.06, v)
        shade.push(...soil, alpha)
      }
      const row = at.length / 3 / 3 - 1
      if (row) {
        const o = (row - 1) * 3
        for (const c of [0, 1]) index.push(o + c, o + c + 1, o + c + 3, o + c + 1, o + c + 4, o + c + 3)
      }
    }
  }
  return [at, shade, index]
}
function pressed({ x, z }, size) {
  const at = [x, height(x, z) + 0.04, z],
    shade = [0.42, 0.37, 0.2, 0.5],
    index = [],
    n = 18
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2,
      r = size * (0.85 + 0.25 * noise(x + Math.cos(a) * 2, z + Math.sin(a) * 2)),
      u = x + Math.cos(a) * r * 1.35,
      v = z + Math.sin(a) * r
    at.push(u, height(u, v) + 0.04, v)
    shade.push(0.42, 0.37, 0.2, 0)
    index.push(0, 1 + ((i + 1) % n), 1 + i)
  }
  return [at, shade, index]
}
export function drawTracks(scene) {
  const material = new T.MeshStandardMaterial({ vertexColors: true, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8, side: T.DoubleSide })
  const add = ([at, shade, index]) => {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(at, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(shade, 4))
    g.setIndex(index)
    g.computeVertexNormals()
    const m = new T.Mesh(g, material)
    m.layers.set(1)
    scene.add(m)
  }
  for (const way of trails()) add(ribbon(way))
  for (const bed of beds) for (const [id, kind] of ['doe', 'doe', 'buck', 'doe', 'fawn'].entries()) add(pressed(nook(bed, { id, kind }), kind === 'fawn' ? 0.42 : 0.68))
}
