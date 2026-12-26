// Construction is stored as additions to seed 947. Positions are world metres.
// A single 3 m grid lets a Home and a hiker specify the same placement.
import { height, food, points } from './land.js'
import { tentFits } from './contact.js'
import { radioAt, covers } from './radio.js'
export const parts = [
  'deck',
  'wall',
  'window',
  'doorway',
  'rail',
  'roof',
  'sign',
  'fire',
  'door',
  'glass',
  'gable',
]
export const names = [
  'Cedar deck',
  'Timber wall',
  'Window',
  'Doorway',
  'Lantern rail',
  'Gable roof',
  'Signpost',
  'Campfire',
  'Timber door',
  'Window glass',
  'Gable end',
]
export const sides = ['North', 'East', 'South', 'West']
export const offsets = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
]
// James's lake house took 93, and he has said he never wants to limit big houses.
export const maxPieces = 480
export const maxWords = 240
// A sign orients. It is short, plain text, and nothing in it can hide or
// rearrange itself: control and direction-changing characters are dropped.
export const wording = (s) =>
  String(s ?? '')
    .normalize('NFC')
    .replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ')
    .replace(/\p{Cf}/gu, (c) => (c === '\u200d' ? c : ''))
    .replace(/\s+/g, ' ')
    .trim()
// Which sign's words to show someone walking by: each one speaks up for a while
// when they first come near, then only when they step up to it. On arrival the
// welcome would otherwise be hidden behind the visitor's own back.
export function passing(memory, list, x, z, now, { hail = 7, close = 2.5, ms = 14000 } = {}) {
  const near = signsNear(list, x, z, hail + 4)
  for (const id of memory.keys()) if (!near.some((s) => s.sign.id === id)) memory.delete(id)
  for (const { sign, d } of near) {
    if (d > hail) break
    if (!memory.has(sign.id)) memory.set(sign.id, now)
    if (d <= close || now - memory.get(sign.id) < ms) return sign
  }
  return null
}
// Signs close enough to read, nearest first.
export const signsNear = (list, x, z, reach = 12) =>
  list
    .filter((a) => a.kind === 'sign')
    .map((a) => ({ sign: a, d: Math.hypot(a.x - x, a.z - z) }))
    .filter((s) => s.d <= reach)
    .sort((a, b) => a.d - b.d)
const snap = (n) => Math.round(n / 3) * 3
const at = (a, x, z) => a.x === x && a.z === z
export function target(p, here = false) {
  const d = here ? 0 : 3
  return {
    x: snap(p.x - d * Math.sin(p.yaw)),
    z: snap(p.z - d * Math.cos(p.yaw)),
  }
}
export const findDeck = (list, x, z) =>
  list.find((a) => a.kind === 'deck' && at(a, snap(x), snap(z)))
export function shelterAt(list, x, z) {
  return list.some((a) => a.kind === 'roof' && at(a, snap(x), snap(z)))
}
export function floorAt(list, x, z) {
  return Math.max(height(x, z), findDeck(list, x, z)?.y ?? -Infinity)
}
export function overlapsTent(a, t) {
  if (!t) return false
  const c = Math.abs(Math.cos(t.yaw)),
    s = Math.abs(Math.sin(t.yaw))
  return (
    Math.abs(a.x - t.x) < 1.54 + 1.31 * c + 1.43 * s &&
    Math.abs(a.z - t.z) < 1.54 + 1.43 * c + 1.31 * s
  )
}
export function edge(a) {
  const [u, v] = offsets[a.side]
  return [a.x + u * 1.5, a.z + v * 1.5]
}
// A door hangs in a doorway and glass sits in a window. Neither stands alone.
const frames = { door: 'doorway', glass: 'window' }
const onEdge = (a) => !['deck', 'roof', 'sign', 'fire', 'door', 'glass', 'gable', 'bench'].includes(a.kind)
// The same edge can be named from the square on either side of it.
const sameEdge = (a, b) => {
  const [x, z] = edge(a),
    [u, v] = edge(b)
  return x === u && z === v
}
const fitted = (list, frame) => list.find((b) => frames[b.kind] === frame.kind && sameEdge(b, frame))
// A roof is open at both ends of its ridge. Boards go up there, except where
// the next roof carries straight on.
function roofEnds(list) {
  const roofs = list.filter((b) => b.kind === 'roof')
  return roofs
    .flatMap((b) => [b.side, (b.side + 2) % 4].map((side) => ({ kind: 'end', x: b.x, z: b.z, y: b.y, side })))
    .filter((e) => {
      const [u, v] = offsets[e.side]
      return (
        !list.some((b) => b.kind === 'gable' && sameEdge(b, e)) &&
        !roofs.some((b) => at(b, e.x + 3 * u, e.z + 3 * v) && b.y === e.y && (b.side - e.side) % 2 === 0)
      )
    })
}
// The empty doorway, window or roof end a new piece would go in: the edge that
// was asked for, or else whichever is nearest to where this visitor is looking.
function opening(list, a, p) {
  const free = a.kind === 'gable' ? roofEnds(list) : list.filter((b) => b.kind === frames[a.kind] && !fitted(list, b)),
    asked = free.find((b) => sameEdge(a, b))
  if (asked) return asked
  const x = p.x - 1.2 * Math.sin(p.yaw || 0),
    z = p.z - 1.2 * Math.cos(p.yaw || 0),
    far = (b) => Math.hypot(edge(b)[0] - x, edge(b)[1] - z)
  return free.filter((b) => far(b) < 3).sort((b, c) => far(b) - far(c))[0]
}
// The nearest door in arm's reach. Someone with a screen means the one they face.
export const doorReach = 2.4
export function doorNear(list, p, facing = false) {
  let best = null,
    near = doorReach
  for (const a of list) {
    if (a.kind !== 'door') continue
    const [x, z] = edge(a),
      d = Math.hypot(x - p.x, z - p.z),
      ahead = ((p.x - x) * Math.sin(p.yaw) + (p.z - z) * Math.cos(p.yaw)) / (d || 1)
    if (d > near || (facing && ahead < 0.55)) continue
    best = a
    near = d
  }
  return best
}
// How high up each piece the eye settles when somebody means that one.
const middle = { deck: 0, wall: 1.4, window: 0.45, doorway: 2.55, rail: 0.6, roof: 3.4, sign: 1.4, fire: 0.2, door: 1.1, glass: 1.6, gable: 3.05 }
// Whichever of your own pieces you are looking at. Pitch is up from level.
export function aim(list, p, pitch = 0) {
  let best = null,
    straight = 0.9
  for (const a of list) {
    if (!a.mine) continue
    const [x, z] = ['deck', 'roof', 'sign', 'fire'].includes(a.kind) ? [a.x, a.z] : edge(a),
      dx = x - p.x,
      dy = a.y + middle[a.kind] - ((p.y ?? height(p.x, p.z)) + 1.62),
      dz = z - p.z,
      d = Math.hypot(dx, dy, dz)
    if (d > 7 || d < 0.01) continue
    const along = (-dx * Math.sin(p.yaw) * Math.cos(pitch) + dy * Math.sin(pitch) - dz * Math.cos(p.yaw) * Math.cos(pitch)) / d
    if (along <= straight) continue
    straight = along
    best = a
  }
  return best
}
// Anyone may open a door; only people can. It swings away from whoever opens it,
// and never shuts on anybody. `open` is 0 for latched, or the way it swung.
export function swing(list, p, others = [], id) {
  const a = id ? list.find((b) => b.kind === 'door' && b.id === id) : doorNear(list, p)
  if (!a) return { error: 'No door in reach' }
  const [x, z] = edge(a),
    [u, v] = offsets[a.side]
  // A little grace for a step taken while the message was on its way.
  if (Math.hypot(x - p.x, z - p.z) > doorReach + 0.8) return { error: 'No door in reach' }
  const shut = { ...a, open: 0 }
  if (a.open) {
    if (nearWall(shut, p)) return { error: 'Step clear of the door first' }
    const inside = others.find((o) => nearWall(shut, o))
    if (inside) return { error: `${inside.name || 'Someone'} is in the doorway` }
  }
  const outside = (p.x - x) * u + (p.z - z) * v > 0
  const next = a.open ? shut : { ...a, open: outside ? 1 : -1 }
  return { list: list.map((b) => (b === a ? next : b)), result: next.open ? 'Door open' : 'Door latched' }
}
export function barriers(list) {
  const result = [],
    radio = radioAt(list)
  if (radio) result.push({ x: radio.x, z: radio.z, w: 0.27, d: 0.27, bottom: radio.y, top: radio.y + 0.75 })
  for (const a of list) {
    if (!onEdge(a) && (a.kind !== 'door' || a.open)) continue
    const [x, z] = edge(a)
    for (const [offset, half] of a.kind === 'doorway'
      ? [
          [-1.1, 0.4],
          [1.1, 0.4],
        ]
      : [[0, a.kind === 'door' ? 0.7 : 1.5]]) {
      const horizontal = a.side % 2 === 0
      result.push({
        x: x + (horizontal ? offset : 0),
        z: z + (horizontal ? 0 : offset),
        w: horizontal ? half : 0.09,
        d: horizontal ? 0.09 : half,
        bottom: a.y,
        top: a.y + (a.kind === 'rail' ? 1 : 2.8),
      })
    }
  }
  return result
}
function nearWall(a, p) {
  return barriers([a]).some(
    (b) => Math.abs(b.x - p.x) < b.w + 0.35 && Math.abs(b.z - p.z) < b.d + 0.35,
  )
}
export function plan(list, request, p, visitors = []) {
  const { x, z, kind, side } = request
  if (
    !parts.includes(kind) ||
    !Number.isInteger(side) ||
    !offsets[side] ||
    !Number.isSafeInteger(x) ||
    !Number.isSafeInteger(z) ||
    x % 3 ||
    z % 3 ||
    Math.hypot(x - p.x, z - p.z) > 5.2
  )
    return { error: 'Choose a nearby grid square' }
  const deck = findDeck(list, x, z)
  const a = { x, z, kind, side, y: deck?.y ?? height(x, z) + 0.24 }
  const fail = (error) => ({ piece: a, error })
  if (list.length >= maxPieces) return fail('Building limit reached')
  if (p.swimming || p.airborne) return fail('Stand on land or a deck')
  if (radioAt(list) && covers(a)) return fail('The radio stands here')
  if (kind === 'deck') {
    if (deck) return fail('Deck already here')
    if (list.some((b) => b.kind === 'sign' && at(b, x, z)))
      return fail('A signpost stands here')
    if (list.some((b) => b.kind === 'fire' && at(b, x, z)))
      return fail('There is a fire ring here')
    const levels = []
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        levels.push(height(x + 1.5 * i, z + 1.5 * j))
    const high = Math.max(...levels),
      low = Math.min(...levels)
    const adjacent = offsets
      .map(([i, j]) => findDeck(list, x + 3 * i, z + 3 * j))
      .filter(Boolean)
    a.y = adjacent[0]?.y ?? high + 0.24
    if (adjacent.some((b) => Math.abs(b.y - a.y) > 0.001))
      return fail('Adjacent decks are at different heights')
    if (!adjacent.length && low < 0.05)
      return fail('Start on land, then extend over water')
    if (high > a.y - 0.04) return fail('Ground rises above the deck')
    if (a.y - low > 5) return fail('Too high for the support posts')
    if (!tentFits(x, z, 0, 1.5, 1.5)) return fail('A tree is in the way')
    if ([p, ...visitors].some((other) => overlapsTent(a, other.tent)))
      return fail('Leave room for the tent')
    if (
      points.some(
        ([, px, pz]) => Math.abs(px - x) < 1.85 && Math.abs(pz - z) < 1.85,
      )
    )
      return fail('Keep the trailhead clear')
    if (
      food(x, z).some((b) => Math.abs(b.x - x) < 1.8 && Math.abs(b.z - z) < 1.8)
    )
      return fail('Leave the supply flag clear')
  } else if (kind === 'fire') {
    // Open ground only, and one to a gathering: come sit at the fire that's here.
    a.y = height(x, z)
    if (deck) return fail('Not on a wooden deck')
    if (list.some((b) => at(b, x, z))) return fail('Something stands here')
    if (a.y < 0.45) return fail('Find dry ground')
    if (!tentFits(x, z, 0, 1.3, 1.3)) return fail('Too close to a tree')
    if (list.some((b) => b.kind === 'fire' && Math.hypot(b.x - x, b.z - z) < 12))
      return fail('Another fire is close by')
    if ([p, ...visitors].some((other) => overlapsTent(a, other.tent)))
      return fail('Too close to a tent')
    if (food(x, z).some((b) => Math.hypot(b.x - x, b.z - z) < 1.6))
      return fail('Leave the supply flag clear')
    if ([p, ...visitors].some((v) => Math.hypot(v.x - x, v.z - z) < 0.9))
      return fail('Move away from this spot')
  } else if (kind === 'sign') {
    if (list.some((b) => b.kind === 'fire' && at(b, x, z)))
      return fail('There is a fire ring here')
    // A signpost stands on open ground or on a deck. Wren's proposal.
    if (list.some((b) => b.kind === 'sign' && at(b, x, z)))
      return fail('A signpost stands here')
    if (!deck) {
      a.y = height(x, z)
      if (a.y < 0.35) return fail('Find dry ground or a deck')
      if (!tentFits(x, z, 0, 0.8, 0.35)) return fail('A tree is in the way')
      if ([p, ...visitors].some((other) => overlapsTent(a, other.tent)))
        return fail('Leave room for the tent')
      if (food(x, z).some((b) => Math.hypot(b.x - x, b.z - z) < 1.2))
        return fail('Leave the supply flag clear')
    }
    if ([p, ...visitors].some((v) => Math.hypot(v.x - x, v.z - z) < 0.5))
      return fail('Move away from this spot')
  } else if (frames[kind] || kind === 'gable') {
    const frame = opening(list, a, p)
    if (!frame)
      return {
        error: {
          door: 'A door hangs in a doorway · Stand by an empty one',
          glass: 'Glass goes in a window · Stand by an empty one',
          gable: 'A gable closes the open end of a roof · Stand near one',
        }[kind],
      }
    Object.assign(a, { x: frame.x, z: frame.z, side: frame.side, y: frame.y })
    if (kind === 'door') {
      a.open = 0
      if ([p, ...visitors].some((other) => nearWall(a, other))) return fail('Move away from this doorway')
    }
  } else {
    if (!deck) return fail(`${kind === 'roof' ? 'A roof stands' : 'Walls stand'} on a deck · Press 1 and lay one here`)
    if (kind === 'roof') {
      if (list.some((b) => b.kind === 'roof' && at(b, x, z)))
        return fail('Roof already here')
    } else {
      const [ex, ez] = edge(a)
      if (list.some((b) => onEdge(b) && edge(b)[0] === ex && edge(b)[1] === ez))
        return fail('Edge occupied · R to rotate')
      if ([p, ...visitors].some((other) => nearWall(a, other)))
        return fail('Move away from this edge')
    }
  }
  return { piece: a }
}
export function change(list, cmd, p, visitors, owner) {
  // Undo takes back your newest piece. Remove takes down any one of yours.
  if (cmd.undo === true || cmd.remove) {
    if (!cmd.remove && !cmd.undoId) return { error: 'Say which piece: undo needs your undoId' }
    const a = cmd.remove
      ? list.find((b) => b.id === cmd.remove && b.owner === owner)
      : list.findLast((b) => b.owner === owner)
    if (!a) return { error: cmd.remove ? 'Only the one who built it can take it down' : 'Nothing of yours to undo' }
    if (!cmd.remove && a.id !== cmd.undoId)
      return { error: 'Plans changed · check before undoing' }
    if (cmd.remove && Math.hypot(a.x - p.x, a.z - p.z) > 8.5) return { error: 'Come closer to take it down' }
    if (a.kind === 'roof' && list.some((b) => b.kind === 'gable' && at(b, a.x, a.z)))
      return { error: 'A gable rests on this roof' }
    if (a.kind === 'deck' && list.some((b) => b !== a && at(b, a.x, a.z)))
      return { error: 'Another piece depends on this deck' }
    const held = Object.values(frames).includes(a.kind) && fitted(list, a)
    if (held) return { error: held.kind === 'door' ? 'A door hangs here' : 'There is glass in this window' }
    if (
      a.kind === 'deck' &&
      visitors.some(
        (v) => Math.abs(v.x - a.x) < 1.5 && Math.abs(v.z - a.z) < 1.5,
      )
    )
      return { error: 'Someone is standing on this deck' }
    return { list: list.filter((b) => b !== a), result: (cmd.remove ? 'Took down the ' : 'Undid ') + a.kind }
  }
  const { piece, error } = plan(list, cmd, p, visitors)
  if (error) return { error }
  if (piece.kind === 'sign') {
    const text = wording(cmd.text)
    if (!text) return { error: 'A sign needs a few words' }
    // Never cut someone's sentence short without telling them.
    const long = Array.from(text).length
    if (long > maxWords)
      return { error: `That is ${long} characters. A sign holds ${maxWords}` }
    // The maker and the day stay with the words.
    Object.assign(piece, {
      text,
      maker: wording(p.name).slice(0, 24) || 'Explorer',
      made: Date.now(),
    })
  }
  return {
    list: [
      ...list,
      {
        ...piece,
        owner,
        id:
          crypto.randomUUID?.() ??
          crypto.getRandomValues(new Uint32Array(4)).join('-'),
      },
    ],
    result: names[parts.indexOf(piece.kind)] + ' placed',
  }
}
export function publicPlan(list, owner) {
  return list.map(({ owner: author, ...piece }) => ({
    ...piece,
    mine: author === owner,
  }))
}
