import { height } from './land.js'
// Heights and slopes for one square of terrain, n steps on a side. It looks one
// step past each edge, so neighbouring tiles agree on the slope where they meet.
// Averaging a tile's own faces would tilt its edge toward the skirt and draw a
// bright line down the mountains whenever the sun is low.
export function relief(x0, z0, step, n) {
  const w = n + 3,
    grid = new Float64Array(w * w),
    ys = [],
    normals = []
  for (let b = 0; b < w; b++)
    for (let a = 0; a < w; a++)
      grid[b * w + a] = height(x0 + (a - 1) * step, z0 + (b - 1) * step)
  for (let b = 1; b <= n + 1; b++)
    for (let a = 1; a <= n + 1; a++) {
      const at = b * w + a,
        nx = grid[at - 1] - grid[at + 1],
        nz = grid[at - w] - grid[at + w],
        len = Math.hypot(nx, 2 * step, nz)
      ys.push(grid[at])
      normals.push(nx / len, (2 * step) / len, nz / len)
    }
  return { ys, normals }
}
