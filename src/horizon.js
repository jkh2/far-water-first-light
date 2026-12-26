// The country beyond the near tiles. It used to stop about a kilometre out, in a
// row of square corners with a lake behind them. Now wide, plain blocks carry it on
// until the haze has it. No trees or stones: at this distance they're a tint.
import * as T from 'three'
import { relief } from './relief.js'
import { forest, tileSize } from './forest.js'
import { ground } from './light.js'
// Tiles along each side of a block, and faces along each side of a tile.
const wide = 8,
  faces = 2,
  size = wide * tileSize,
  // Haze is complete before the camera stops drawing, at 2400 m.
  gone = 2300
export const reach = gone + 100
const last = 'gl_FragColor=vec4(mist(c,p),1.);'
if (!ground.fragmentShader.includes(last)) throw Error('The ground shader ends differently now: see src/horizon.js')
const faded = ground.clone()
faded.uniforms = ground.uniforms
faded.fragmentShader = ground.fragmentShader.replace(
  last,
  `float far=distance(p,cameraPosition);
 gl_FragColor=vec4(mix(mist(c,p),horizon(normalize(p-cameraPosition)),smoothstep(1100.,${gone}.,far)),1.);`,
)
// Which blocks are wanted from here, nearest first.
export function blocksAround(x, z) {
  const list = []
  for (let i = Math.floor((x - reach) / size); i <= Math.floor((x + reach) / size); i++)
    for (let j = Math.floor((z - reach) / size); j <= Math.floor((z + reach) / size); j++) {
      const dx = Math.max(i * size - x, 0, x - (i + 1) * size),
        dz = Math.max(j * size - z, 0, z - (j + 1) * size),
        d = Math.hypot(dx, dz)
      if (d < reach) list.push({ i, j, d, key: i + ',' + j })
    }
  return list.sort((a, b) => a.d - b.d)
}
// The shape of one block. Each tile keeps its own corners and a skirt, so any of
// them can be left out where a near tile stands, without opening a crack.
export function blockShape(i, j) {
  const n = wide * faces,
    step = size / n,
    x0 = i * size,
    z0 = j * size,
    { ys, normals } = relief(x0, z0, step, n),
    pos = [],
    norm = [],
    cover = [],
    tiles = []
  const put = (a, b, drop) => {
    const k = b * (n + 1) + a,
      x = x0 + a * step,
      z = z0 + b * step
    pos.push(x, ys[k] - drop, z)
    norm.push(normals[3 * k], normals[3 * k + 1], normals[3 * k + 2])
    cover.push(forest(x, z))
    return pos.length / 3 - 1
  }
  for (let tj = 0; tj < wide; tj++)
    for (let ti = 0; ti < wide; ti++) {
      const a0 = ti * faces,
        b0 = tj * faces,
        at = [],
        index = []
      for (let b = 0; b <= faces; b++) for (let a = 0; a <= faces; a++) at.push(put(a0 + a, b0 + b, 0))
      const w = faces + 1
      for (let b = 0; b < faces; b++)
        for (let a = 0; a < faces; a++) {
          const m = b * w + a
          index.push(at[m], at[m + w], at[m + 1], at[m + 1], at[m + w], at[m + w + 1])
        }
      for (const side of [(k) => [k, 0], (k) => [k, faces], (k) => [0, k], (k) => [faces, k]])
        for (let k = 0, was; k <= faces; k++) {
          const [a, b] = side(k),
            top = at[b * w + a],
            low = put(a0 + a, b0 + b, 45)
          if (k) index.push(was[0], was[1], top, top, was[1], low)
          was = [top, low]
        }
      tiles.push(index)
    }
  return { pos, norm, cover, tiles }
}
// `near(i, j)` says whether a full tile already stands there.
export function farHills(scene, near) {
  const blocks = new Map(),
    dirty = new Set()
  let here = '',
    queue = []
  function fit(b) {
    const index = []
    b.tiles.forEach((faces, k) => {
      if (!near(b.i * wide + (k % wide), b.j * wide + Math.floor(k / wide))) for (const v of faces) index.push(v)
    })
    b.mesh.geometry.setIndex(index)
    b.mesh.visible = index.length > 0
  }
  function raise({ i, j, key }) {
    const { pos, norm, cover, tiles } = blockShape(i, j),
      g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(norm, 3))
    g.setAttribute('cover', new T.Float32BufferAttribute(cover, 1))
    const b = { i, j, tiles, mesh: new T.Mesh(g, faded) }
    fit(b)
    scene.add(b.mesh)
    blocks.set(key, b)
  }
  return {
    // A near tile came or went.
    touch(i, j) {
      dirty.add(Math.floor(i / wide) + ',' + Math.floor(j / wide))
    },
    draw(x, z, init = false) {
      const at = Math.floor(x / tileSize) + ',' + Math.floor(z / tileSize)
      if (at !== here) {
        here = at
        const wanted = blocksAround(x, z),
          keep = new Set(wanted.map((b) => b.key))
        for (const [key, b] of blocks)
          if (!keep.has(key)) {
            scene.remove(b.mesh)
            b.mesh.geometry.dispose()
            blocks.delete(key)
          }
        queue = wanted.filter((b) => !blocks.has(b.key))
      }
      for (const key of dirty) if (blocks.has(key)) fit(blocks.get(key))
      dirty.clear()
      // One a frame is plenty: a block is wider than anyone can cross in a second.
      do {
        if (queue.length) raise(queue.shift())
      } while (init && queue.length)
      return !queue.length
    },
  }
}
