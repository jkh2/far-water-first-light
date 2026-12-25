// Places you mean to come back to. James: "I would like to be able to save 3
// waypoints on a map that works the same on the compass", and a skull and
// crossbones where you died: "we only see it not everyone". So nothing here is
// ever sent to the host. It lives in this browser, with your tent.
export const mostMarks = 3,
  view = 60,
  arrived = 4
const place = (p) => (p && Number.isFinite(p.x) && Number.isFinite(p.z) && Math.max(Math.abs(p.x), Math.abs(p.z)) < 1e7 ? p : null)
const tidy = (s, n) => (typeof s === 'string' && s.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 24)) || 'Waypoint ' + (n + 1)
// Three numbered slots. A cleared one stays empty, so 3 is still 3.
export function readMarks(saved) {
  return Array.from({ length: mostMarks }, (_, n) => {
    const p = place(Array.isArray(saved) ? saved[n] : null)
    return p && { x: p.x, z: p.z, name: tidy(p.name, n) }
  })
}
export function readFall(saved) {
  const p = place(saved)
  return p && { x: p.x, z: p.z }
}
// Returns the slot it went in, or -1 when all three are taken.
export function setMark(marks, x, z, name) {
  const n = marks.findIndex((m) => !m)
  if (n >= 0 && place({ x, z })) marks[n] = { x, z, name: tidy(name, n) }
  return n
}
export const renameMark = (marks, n, name) => {
  if (marks[n]) marks[n].name = tidy(name, n)
}
export const farOff = (d) => (d < 1000 ? Math.round(d) + ' m' : (d / 1000).toFixed(1) + ' km')
// Where a place shows on the compass for someone facing `yaw`. `at` runs from -1
// at the left end to 1 at the right; `beyond` means turn that way to find it.
export function pointer(me, p) {
  const east = p.x - me.x,
    north = me.z - p.z,
    distance = Math.hypot(east, north),
    turn = (Math.atan2(east, north) + me.yaw) * (180 / Math.PI),
    off = ((((turn + 180) % 360) + 360) % 360) - 180
  return { distance, off, at: Math.max(-1, Math.min(1, off / view)), beyond: Math.abs(off) > view }
}
export function pointers(me, marks, fall) {
  const list = [...marks.map((m, n) => m && { id: String(n + 1), name: m.name, ...pointer(me, m) }), fall && { id: '☠', name: 'Where you died', ...pointer(me, fall) }].filter(Boolean)
  // Two places in nearly the same direction would print over each other, so the
  // second drops to the row below.
  for (const p of list) {
    p.row = 0
    while (list.some((q) => q !== p && q.row === p.row && Math.abs(q.at - p.at) < 0.24)) p.row++
  }
  return list
}
// Map metres to map pixels, held at the edge when a place is off the page.
export function onMap(me, p, width, height, scale = 2, edge = 16) {
  const x = width / 2 + (p.x - me.x) / scale,
    y = height / 2 + (p.z - me.z) / scale,
    X = Math.max(edge, Math.min(width - edge, x)),
    Y = Math.max(edge, Math.min(height - edge, y))
  return { x: X, y: Y, off: X !== x || Y !== y }
}
export const fromMap = (me, x, y, width, height, scale = 2) => ({ x: me.x + (x - width / 2) * scale, z: me.z + (y - height / 2) * scale })
