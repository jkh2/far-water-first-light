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
]
export const sides = ['North', 'East', 'South', 'West']
export const offsets = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
]
export const maxPieces = 192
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
const onEdge = (a) => !['deck', 'roof', 'sign', 'fire'].includes(a.kind)
export function barriers(list) {
  const result = [],
    radio = radioAt(list)
  if (radio) result.push({ x: radio.x, z: radio.z, w: 0.27, d: 0.27, bottom: radio.y, top: radio.y + 0.75 })
  for (const a of list) {
    if (!onEdge(a)) continue
    const [x, z] = edge(a)
    for (const [offset, half] of a.kind === 'doorway'
      ? [
          [-1.1, 0.4],
          [1.1, 0.4],
        ]
      : [[0, 1.5]]) {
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
  } else {
    if (!deck) return fail('Place a deck here first')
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
  if (cmd.undo === true) {
    if (!cmd.undoId) return { error: 'Say which piece: undo needs your undoId' }
    const i = list.findLastIndex((a) => a.owner === owner)
    if (i < 0) return { error: 'Nothing of yours to undo' }
    const a = list[i]
    if (a.id !== cmd.undoId)
      return { error: 'Plans changed · check before undoing' }
    if (a.kind === 'deck' && list.some((b) => b !== a && at(b, a.x, a.z)))
      return { error: 'Another piece depends on this deck' }
    if (
      a.kind === 'deck' &&
      visitors.some(
        (v) => Math.abs(v.x - a.x) < 1.5 && Math.abs(v.z - a.z) < 1.5,
      )
    )
      return { error: 'Someone is standing on this deck' }
    return { list: list.filter((b) => b !== a), result: 'Undid ' + a.kind }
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
