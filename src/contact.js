import { height, ramp } from './land.js'
import { stand, tileSize, grassDensity, crown } from './forest.js'

export const shoulders = 0.32
// The host has no scene graph. Query the same seeded trees on both sides,
// including across tile boundaries, independently of graphics settings.
const cache = new Map()
// Firs that are down for now, by id, and when they fell.
export const felled = new Map()
function nearby(x, z, reach, all = false) {
  const trees = []
  const i0 = Math.floor((x - reach) / tileSize),
    j0 = Math.floor((z - reach) / tileSize)
  const i1 = Math.floor((x + reach) / tileSize),
    j1 = Math.floor((z + reach) / tileSize)
  for (let i = i0; i <= i1; i++)
    for (let j = j0; j <= j1; j++) {
      const key = i + ',' + j
      let roots = cache.get(key)
      if (!roots) {
        roots = stand(i, j)
        if (cache.size >= 32) cache.delete(cache.keys().next().value)
        cache.set(key, roots)
      }
      for (const tree of roots)
        if (Math.abs(tree.x - x) <= reach && Math.abs(tree.z - z) <= reach && (all || !felled.has(tree.id)))
          trees.push(tree)
    }
  return trees
}

// Sweep a circle along the entire step. Return the first point of entry,
// ignoring tangents and outward motion so the explorer can always back away.
function sweep(trees, x, z, dx, dz, radius) {
  const d2 = dx * dx + dz * dz
  let fraction = 1,
    tree = null
  if (d2 > 1e-14)
    for (const t of trees) {
      const a = t.x - x,
        b = t.z - z,
        along = a * dx + b * dz
      if (along <= 0) continue
      const r = t.radius + radius,
        cross = a * dz - b * dx
      const det = r * r * d2 - cross * cross
      if (det <= 0) continue
      const f = (along - Math.sqrt(det)) / d2
      if (f < fraction) {
        fraction = Math.max(0, f)
        tree = t
      }
    }
  return { fraction, tree }
}

// Movement substeps are shorter than the camera/player diameter. Test the
// leading face of each expanded wall box and preserve motion along that face.
function sweepWalls(walls, x, z, dx, dz, radius, best) {
  for (const wall of walls) {
    const w = wall.w + radius,
      d = wall.d + radius,
      rx = wall.x - x,
      rz = wall.z - z
    const fx = (rx - Math.sign(dx) * w) / dx,
      fz = (rz - Math.sign(dz) * d) / dz
    if (dx && fx >= 0 && fx < best && Math.abs(rz - dz * fx) <= d) best = fx
    if (dz && fz >= 0 && fz < best && Math.abs(rx - dx * fz) <= w) best = fz
  }
  return best
}

// Sitting must respect the same shoulder clearance as walking.
export function clearLean(x, z, dx, dz, walls) {
  const trees = nearby(x, z, Math.hypot(dx, dz) + 1)
  return sweep(trees, x, z, dx, dz, shoulders).fraction === 1 &&
    sweepWalls(walls, x, z, dx, dz, shoulders, 1) === 1
}

export function cameraLimit(x, z, dx, dz, walls = []) {
  const limit = sweep(
    nearby(x, z, Math.hypot(dx, dz) + 0.6),
    x,
    z,
    dx,
    dz,
    0.19,
  ).fraction
  return sweepWalls(walls, x, z, dx, dz, 0.19, limit)
}
function stopAtWalls(p, dx, dz, walls) {
  const startX = p.x,
    startZ = p.z
  let x = dx,
    z = dz
  for (const b of walls) {
    // Permit stepping out if a wall arrived while reconnecting.
    const w = b.w + shoulders,
      d = b.d + shoulders
    if (
      Math.abs(b.x - startX) >= w &&
      Math.abs(b.x - startX - x) < w &&
      Math.abs(b.z - startZ) < d
    )
      x = 0
    if (
      Math.abs(b.z - startZ) >= d &&
      Math.abs(b.z - startZ - z) < d &&
      Math.abs(b.x - startX - x) < w
    )
      z = 0
  }
  return [x, z]
}

function drag(trees, p, hiker) {
  let resistance = 0
  if (!p.airborne && !p.swimming) {
    const density = grassDensity(p.x, p.z)
    if (density > 0.74) {
      const y = height(p.x, p.z)
      if (y > 0.75 && y < 85) resistance = 0.16 * ramp(0.74, 0.96, density)
    }
  }
  for (const t of trees) {
    const d = Math.hypot(t.x - p.x, t.z - p.z)
    // Use the same skirt and spread that are drawn and felled. The solid
    // trunk keeps its original radius, even at the edge of a streamed tile.
    const shape = hiker ? crown(t) : null
    const edge = t.size * (shape ? shape.spread * .71 : .18) + shoulders
    if (d >= edge) continue
    // A crouching hiker can duck under higher boughs. Overlapping crowns
    // use the strongest resistance only, so a thicket never traps anyone.
    const head =
      (p.airborne ? p.y : height(p.x, p.z)) + 1.78 - 0.54 * (p.crouch || 0)
    const bottom = t.y + (shape ? shape.skirt : .125) * t.size
    const contact = ramp(bottom - 0.35, bottom + 0.35, head)
    resistance = Math.max(
      resistance,
      0.41 * contact * (1 - ramp(t.radius + shoulders, edge, d)),
    )
  }
  return resistance
}

// Hikers and Homes push through the visible canopy. Wildlife keeps its own
// brush clearance so its feeding and retreat paths do not change.
export const hike = (p, dx, dz, walls, onDeck) => travel(p, dx, dz, walls, onDeck, true)
export function travel(p, dx, dz, walls = [], onDeck = () => false, hiker = false) {
  const length = Math.hypot(dx, dz)
  const trees = nearby(p.x, p.z, length + (hiker ? 4.0 : 3.6))
  const steps = Math.ceil(length / 0.2),
    startX = p.x,
    startZ = p.z
  let wall = false,
    distance = 0,
    blocked = false,
    slowed = false
  for (let i = 0; i < steps; i++) {
    const resistance = onDeck(p.x, p.z) ? 0 : drag(trees, p, hiker)
    slowed ||= resistance > 0
    let vx = (dx * (1 - resistance)) / steps,
      vz = (dz * (1 - resistance)) / steps
    for (let k = 0; k < 3; k++) {
      const { fraction, tree } = sweep(trees, p.x, p.z, vx, vz, shoulders)
      const f = tree ? Math.max(0, fraction - 1e-6) : 1
      const [sx, sz] = stopAtWalls(p, vx * f, vz * f, walls)
      if (sx !== vx * f || sz !== vz * f) {
        wall = true
        blocked = true
        const slide = sweep(trees, p.x, p.z, sx, sz, shoulders)
        if (!slide.tree) {
          p.x += sx
          p.z += sz
          distance += Math.hypot(sx, sz)
        }
        break
      }
      p.x += vx * f
      p.z += vz * f
      distance += Math.hypot(vx, vz) * f
      if (!tree) break
      blocked = true
      // Project the unused displacement onto the tangent, then check the
      // slide itself against other trunks before committing it.
      const nx = p.x - tree.x,
        nz = p.z - tree.z
      const side = ((vz * nx - vx * nz) * (1 - f)) / (nx * nx + nz * nz)
      vx = -nz * side
      vz = nx * side
      if (vx * vx + vz * vz < 1e-14) break
    }
  }
  if (!blocked && !slowed) {
    // Preserve exact coordinates on an unobstructed path.
    p.x = startX + dx
    p.z = startZ + dz
    distance = length
  }
  return { distance, blocked, slowed, wall }
}

export const trunksNear = nearby
// The closest trunk within reach, for leaning against.
export function trunkBeside(x, z, reach = 1.8, all = false) {
  let best = null,
    gap = reach
  for (const t of nearby(x, z, reach + 0.5, all)) {
    const d = Math.hypot(t.x - x, t.z - z) - t.radius
    if (d < gap) {
      gap = d
      best = t
    }
  }
  return best
}

// Only relocate an old spawn if it lies inside a trunk. Leave saved tents intact.
export function clearSpawn(p) {
  const trees = nearby(p.x, p.z, 4)
  const clear = (x, z) =>
    trees.every((t) => Math.hypot(t.x - x, t.z - z) >= t.radius + shoulders)
  if (clear(p.x, p.z)) return p
  for (let r = 0.1; r <= 3; r += 0.1)
    for (let k = 0; k < 24; k++) {
      const a = (k * Math.PI) / 12 + p.yaw,
        x = p.x + r * Math.sin(a),
        z = p.z + r * Math.cos(a)
      if (clear(x, z) && height(x, z) > 0.4) return { ...p, x, z }
    }
  return p
}

export function tentFits(x, z, yaw, halfWidth = 1.31, halfDepth = 1.43) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return nearby(x, z, 2.4).every((t) => {
    const dx = t.x - x,
      dz = t.z - z
    const u = Math.max(0, Math.abs(c * dx - s * dz) - halfWidth)
    const v = Math.max(0, Math.abs(s * dx + c * dz) - halfDepth)
    return Math.hypot(u, v) > t.radius
  })
}
