// Keep both grass layers on a fixed world grid. A full cell of margin
// lets the renderer prepare the next strip before it can become visible.
export const span = 12
export const layers = [
  { radius: 42, count: 164, light: 66 },
  { radius: 17, count: 620, light: 209 },
]
export function meadowWindow(x, z) {
  const result = new Map()
  const cx = Math.floor(x / span),
    cz = Math.floor(z / span)
  for (const [layer, options] of layers.entries()) {
    const r = options.radius + span
    const n = Math.ceil(r / span)
    for (let a = -n; a <= n; a++)
      for (let b = -n; b <= n; b++) {
        const edge =
          Math.hypot(
            Math.max(0, Math.abs(a) - 1),
            Math.max(0, Math.abs(b) - 1),
          ) * span
        if (edge > r) continue
        const i = cx + a,
          j = cz + b
        result.set([i, j, layer].join(','), {
          i,
          j,
          layer,
          margin: edge - options.radius,
        })
      }
  }
  return result
}
export function streamMeadow(add, remove) {
  const live = new Map()
  let cell = '',
    queue = []
  return (x, z, init = false) => {
    const next = Math.floor(x / span) + ',' + Math.floor(z / span)
    if (cell !== next) {
      cell = next
      const wanted = meadowWindow(x, z)
      for (const [id, m] of live)
        if (!wanted.has(id)) {
          remove(m)
          live.delete(id)
        }
      queue = [...wanted]
        .filter(([id]) => !live.has(id))
        .sort((a, b) => b[1].margin - a[1].margin)
    }
    const start = performance.now()
    while (queue.length && (init || performance.now() - start < 1.8)) {
      const [id, opts] = queue.pop()
      live.set(id, add(opts))
    }
    for (const m of live.values()) {
      const patch = m.userData?.patch
      if (patch) m.visible = Math.hypot(x - patch.x, z - patch.z) < patch.radius
    }
    return !queue.length
  }
}
