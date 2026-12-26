import { hash, noise, height } from './land.js'
export const tileSize = 96
export const grassDensity = (x, z) => noise(x * 0.25, z * 0.25)
export const rand = (x, z) => {
  let s = (hash(x, z) * 2147483647) | 0
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296
}
export const forest = (x, z) => noise(x * 0.008 + 31, z * 0.008)

// Both crossed needle planes, the close-up trunk and its collider share one root.
// Keep the original random draws in order. The next draws place the rocks.
export function stand(i, j, r = rand(i + 658, j), count = 395) {
  const roots = [],
    x0 = i * tileSize,
    z0 = j * tileSize
  function plant(x, y, z, size, angle, shade, planted = false) {
    roots.push({
      id: Math.round(x * 100) + ',' + Math.round(z * 100),
      x,
      y,
      z,
      size,
      angle,
      shade,
      planted,
      radius: 0.045 + size * 0.013,
    })
  }
  for (let k = 0; k < count; k++) {
    const x = x0 + r() * tileSize,
      z = z0 + r() * tileSize,
      t = r(),
      sz = r(),
      rot = r() * Math.PI,
      v = r(),
      f = forest(x, z)
    if (
      t > Math.max(z < -240 ? 0.48 : 0.11, (f - 0.29) * 1.8) ||
      (Math.abs(x) < 5 + Math.max(0, -z) * 0.67 && z > -58 && z < 12)
    )
      continue
    let h = height(x, z)
    if (h < 1.3 || h > 108 + v * 23 || Math.hypot(x - 63, z - 70) < 6) continue
    let s = 5 + sz * 10 + 3 * f
    plant(x, h - 0.59, z, s, rot, v)
  }
  if ((i === 0 && j === -1) || (i === -1 && j === -1)) {
    for (let [x, z, w] of [
      [-6.5, -3.7, 12],
      [-8.4, -4.8, 8],
      [7.2, -4.4, 11],
      [8.6, -3.7, 14],
      [6.9, -6.3, 6.3],
      [-9.3, -6.6, 15],
    ]) {
      if (Math.floor(x / tileSize) === i)
        plant(x, height(x, z) - 0.32, z, w, 0, 0.55, true)
    }
  }
  return roots
}

// Appearance gets its own hash. Consuming a draw from stand() here would
// move every tree and loose stone after this one, including in old camps.
export function crown(tree) {
  const a = Math.round(tree.x * 100), b = Math.round(tree.z * 100)
  const type = hash(a + 48, b - 29)
  const spread = type < .32 ? .168 : type < .72 ? .216 : .254
  return {
    spread: spread * (.94 + .12 * hash(b, a)),
    skirt: type < .32 ? .19 : type < .72 ? .125 : .095,
    turn: tree.angle + hash(b + 371, a) * Math.PI,
  }
}
