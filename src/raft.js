// A raft for three. James: "We need boats that can hold 3 people. Maybe raft? We
// make it from wood in our build menu", and "we anchor at shore." The first
// aboard has the paddle, the others look at the mountains, and a dog takes the
// bow. A host and a lone browser run these same rules.
import { height, clamp } from './land.js'
import { findDeck } from './build.js'
export const raftWood = 12,
  deckAt = 0.2,
  // A long step, or a short wade.
  reach = 5.6
const wide = 1.15,
  long = 1.75,
  // A raft floats in a puddle, so long as the logs clear the sand.
  draught = -0.13,
  fast = 5.6,
  slow = 1.8
// [to the right, toward the bow], in metres. The paddle is at the stern.
export const seats = [
    [0, -1.15],
    [-0.55, 0.1],
    [0.55, 0.1],
  ],
  bow = [0, 1.3]
export const onRaft = (r, [right, ahead]) => {
  const s = Math.sin(r.yaw),
    c = Math.cos(r.yaw)
  return { x: r.x + right * c - ahead * s, z: r.z - right * s - ahead * c }
}
export function createRafts(saved = {}) {
  return { next: saved.next || 1, list: (saved.list || []).map((r) => ({ ...r, v: 0, crew: [null, null, null] })) }
}
export const savedRafts = (w) => ({ next: w.next, list: w.list.map(({ id, who, x, z, yaw }) => ({ id, who, x, z, yaw })) })
export const raftView = (w) => w.list.map(({ id, x, z, yaw, v, crew }) => ({ id, x, z, yaw, v, crew }))
const hull = [[0, 0], [wide, long], [-wide, long], [wide, -long], [-wide, -long], [wide, 0], [-wide, 0]]
export const aground = (r, pieces) =>
  hull.some((p) => {
    const at = onRaft(r, p)
    return height(at.x, at.z) > draught || !!findDeck(pieces, at.x, at.z)
  })
const touching = (w, r) => w.list.some((o) => o.id !== r.id && Math.hypot(o.x - r.x, o.z - r.z) < 3.1)
// Where one would go in: the first water ahead of you that will float her.
export function berth(w, p, pieces) {
  for (let d = 2.4; d < 10; d += 0.3) {
    const r = { x: p.x - Math.sin(p.yaw) * d, z: p.z - Math.cos(p.yaw) * d, yaw: p.yaw }
    if (!aground(r, pieces) && !touching(w, r)) return r
  }
  return null
}
export const aboard = (w, id) => w.list.find((r) => r.crew.includes(id)) || null
export function launch(w, who, p, pieces, pay) {
  if (p.swimming || p.under || p.airborne) return { error: 'Stand at the water’s edge to build a raft' }
  const spot = berth(w, p, pieces)
  if (!spot) return { error: 'Face the water, close to the edge' }
  const old = w.list.find((r) => r.who === who)
  if (old?.crew.some(Boolean)) return { error: 'Someone is aboard your other raft' }
  if (!pay(raftWood)) return { error: `A raft takes ${raftWood} wood · Chop a fir or two` }
  // One each. The last one goes back to the lake.
  w.list = w.list.filter((r) => r !== old)
  const raft = { id: 'raft-' + w.next++, who, ...spot, v: 0, crew: [null, null, null] }
  w.list.push(raft)
  return { raft, result: 'You lash the logs together and push her in · ' + (old ? 'Your old raft is broken up' : 'Wade out and climb aboard') }
}
export function raftNear(w, p) {
  return w.list
    .map((r) => ({ r, d: Math.hypot(r.x - p.x, r.z - p.z) }))
    .filter(({ d }) => d < reach)
    .sort((a, b) => a.d - b.d)[0]?.r
}
export function board(w, id, p) {
  if (aboard(w, id)) return { error: 'You are already aboard' }
  const near = raftNear(w, p)
  if (!near) return { error: 'No raft in reach' }
  if (p.under || p.airborne) return { error: 'Find your feet first' }
  const seat = near.crew.indexOf(null)
  if (seat < 0) return { error: 'All three places are taken' }
  near.crew[seat] = id
  return { raft: near, seat, result: seat ? 'You climb aboard and sit back' : 'You take the paddle' }
}
// The nearest ground, deck or shallows you could step onto.
export function landing(r, pieces) {
  for (let d = 1.9; d < 6; d += 0.4)
    for (let i = 0; i < 16; i++) {
      const a = r.yaw + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 8),
        x = r.x - Math.sin(a) * d,
        z = r.z - Math.cos(a) * d
      if (height(x, z) > -0.3 || findDeck(pieces, x, z)) return { x, z }
    }
  return null
}
export function leave(w, id, pieces) {
  const r = aboard(w, id)
  if (!r) return { error: 'You are not aboard a raft' }
  const seat = r.crew.indexOf(id)
  r.crew[seat] = null
  // The paddle is never left lying while a friend is still aboard.
  if (!seat) {
    const next = r.crew.findIndex(Boolean)
    if (next > 0) [r.crew[0], r.crew[next]] = [r.crew[next], null]
  }
  const shore = landing(r, pieces),
    empty = !r.crew.some(Boolean)
  if (empty) r.v = 0
  return {
    ...(shore ?? onRaft(r, [wide + 1, 0])),
    raft: r,
    result: shore ? (empty ? 'You drop the anchor and step ashore' : 'You step ashore') : 'You slip over the side',
  }
}
// Paddle and rudder, f and a from -1 to 1. She is heavy: slow to start, and she
// carries on a while after you stop.
export function paddle(r, f, a, dt, pieces, w = null) {
  let hit = false
  for (let left = Math.min(dt, 1); left > 1e-6; left -= 0.05) {
    const s = Math.min(0.05, left),
      want = f > 0 ? fast * f : slow * f,
      stuck = aground(r, pieces)
    r.v += (want - r.v) * (1 - Math.exp(-s * (f ? 0.8 : 0.45)))
    const yaw = r.yaw - a * s * (0.55 + 0.12 * Math.abs(r.v)),
      turned = { ...r, yaw }
    if (stuck || !aground(turned, pieces)) r.yaw = yaw
    const next = { ...r, x: r.x - Math.sin(r.yaw) * r.v * s, z: r.z - Math.cos(r.yaw) * r.v * s }
    if ((!stuck && aground(next, pieces)) || (w && touching(w, next))) {
      hit ||= Math.abs(r.v) > 0.8
      r.v = 0
    } else Object.assign(r, { x: next.x, z: next.z })
  }
  if (Math.abs(r.v) < 0.02) r.v = 0
  return hit
}
// A browser with the paddle says where she is. Believe it only if she could be.
export function report(w, id, said, dt, pieces) {
  const r = aboard(w, id)
  if (!r || r.crew[0] !== id || said?.id !== r.id || ![said.x, said.z, said.yaw].every(Number.isFinite)) return false
  if (Math.hypot(said.x - r.x, said.z - r.z) > (fast + 1.5) * clamp(dt, 0.25, 3) + 1.5) return false
  const next = { ...r, x: said.x, z: said.z, yaw: said.yaw, v: clamp(Number(said.v) || 0, -slow, fast) }
  if (aground(next, pieces) || touching(w, next)) return false
  Object.assign(r, next)
  return true
}
// Anyone who has left the world gives up their place.
export function muster(w, here) {
  for (const r of w.list) {
    r.crew = r.crew.map((id) => (id && here(id) ? id : null))
    if (!r.crew[0]) {
      const next = r.crew.findIndex(Boolean)
      if (next > 0) [r.crew[0], r.crew[next]] = [r.crew[next], null]
      else r.v = 0
    }
  }
}
