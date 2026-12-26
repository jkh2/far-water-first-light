// The far country carries the land on without a gap, and is the same land.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { blocksAround, blockShape, farHills, reach } from './src/horizon.js'
import { height } from './src/land.js'
import { tileSize } from './src/forest.js'
const wide = 8
test('Blocks reach the end of sight in every direction', () => {
  for (const [x, z] of [[0, 0], [-93, -625], [2512, -6564], [-767.9, 768.1]]) {
    const have = new Set(blocksAround(x, z).map((b) => b.key))
    for (let a = 0; a < 6.28; a += 0.05)
      for (let d = 0; d < reach; d += 60) {
        const key = [x + Math.sin(a) * d, z + Math.cos(a) * d].map((v) => Math.floor(v / (wide * tileSize))).join()
        assert(have.has(key), `nothing at ${key} from ${x}, ${z}`)
      }
  }
})
test('A distant hill stands where the real one does', () => {
  const { pos, tiles } = blockShape(-1, -1)
  assert.equal(tiles.length, wide * wide)
  // The first nine corners of every tile are ground. The rest are skirt below it.
  const each = pos.length / 3 / tiles.length
  for (let t = 0; t < tiles.length; t++)
    for (let k = 0; k < each; k++) {
      const at = 3 * (t * each + k),
        gap = height(pos[at], pos[at + 2]) - pos[at + 1]
      assert(Math.abs(gap - (k < 9 ? 0 : 45)) < 1e-6)
    }
})
// What is drawn, by tile, from the triangles that lie flat enough to be ground.
function drawn(scene) {
  const seen = new Map()
  for (const { geometry: g, visible } of scene.children) {
    if (!visible) continue
    const p = g.attributes.position.array
    for (let i = 0; i < g.index.count; i += 3) {
      const at = [0, 1, 2].map((k) => 3 * g.index.array[i + k]),
        [ax, bx, cx] = at.map((k) => p[k]),
        [az, bz, cz] = at.map((k) => p[k + 2]),
        area = Math.abs((bx - ax) * (cz - az) - (cx - ax) * (bz - az)) / 2
      if (area < 1) continue
      const key = Math.floor((ax + bx + cx) / 3 / tileSize) + ',' + Math.floor((az + bz + cz) / 3 / tileSize)
      seen.set(key, (seen.get(key) || 0) + area)
    }
  }
  return seen
}
test('Near tiles and far ones never overlap, and nothing is missing between them', () => {
  const scene = new T.Scene(),
    near = new Set(),
    hills = farHills(scene, (i, j) => near.has(i + ',' + j)),
    set = (i, j, on) => {
      near[on ? 'add' : 'delete'](i + ',' + j)
      hills.touch(i, j)
    }
  for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) if (Math.hypot(i, j) <= 10.4) set(i, j, true)
  assert(hills.draw(5, 5, true))
  const check = () => {
    const far = drawn(scene)
    for (let i = -22; i <= 22; i++)
      for (let j = -22; j <= 22; j++) {
        const area = far.get(i + ',' + j) || 0
        assert(near.has(i + ',' + j) ? area === 0 : Math.abs(area - tileSize ** 2) < 1, `tile ${i}, ${j} covers ${area}`)
      }
  }
  check()
  // Walk east: a column goes, and its replacement has not been built yet.
  for (let j = -10; j <= 10; j++) set(-10, j, false)
  hills.draw(5 + tileSize, 5)
  check()
})
test('Blocks left behind are let go', () => {
  const scene = new T.Scene(),
    hills = farHills(scene, () => false)
  hills.draw(0, 0, true)
  const first = scene.children.length
  let freed = 0
  for (const m of scene.children) m.geometry.addEventListener('dispose', () => freed++)
  hills.draw(90000, 0, true)
  assert.equal(freed, first)
  assert(Math.abs(scene.children.length - first) < 12)
})
