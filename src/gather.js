// Wood, stone and a pack to carry them. James: "cut down trees, giving us wood...
// Rocks can be found and collected in the world, trying to make them natural and
// not cheesy." The land is worked out, not stored, so all a world remembers is
// what's missing from it: which firs are down, which stones have been taken.
import { trunkBeside, felled } from './contact.js'
import { height, hash } from './land.js'
import { stonesNear, taken } from './stones.js'
export const regrowMs = 10 * 3600 * 1000,
  mostCarried = 200,
  armsLength = 1.3,
  // Logs lie where they landed for a couple of hours.
  rotMs = 2 * 3600 * 1000,
  logLength = 1.7
const quick = 350
export const emptyPack = () => ({ wood: 0, stone: 0 })
export const laden = (k) => !!k && k.wood + k.stone > 0
// How many swings, and how much wood is in the logs, for a fir of this size.
export const swings = (tree) => Math.max(2, Math.min(5, Math.ceil(tree.size / 3.6)))
export const lumber = (tree) => Math.round(tree.size * 0.6)
// James: "Trees could 'break into pieces' and we pick up the pieces." It goes over
// away from whoever swung last, and lies in a line of logs from the stump.
export const logCount = (tree) => Math.max(2, Math.min(4, Math.round(tree.size / 4)))
export function breakUp(tree, from, now) {
  const turn = Math.atan2(tree.x - from.x, tree.z - from.z),
    n = logCount(tree),
    logs = []
  for (let i = 0; i < n; i++) {
    const far = 1.7 + i * 2.1,
      x = tree.x + Math.sin(turn) * far,
      z = tree.z + Math.cos(turn) * far
    // One that would roll into the lake fetches up by the stump instead.
    const wet = height(x, z) < 0.2
    logs.push({ id: tree.id + '/' + i, tree: tree.id, x: wet ? tree.x + 0.9 * Math.cos(i * 2) : x, z: wet ? tree.z + 0.9 * Math.sin(i * 2) : z, turn: turn + (hash(i, Math.round(tree.x * 10)) - 0.5) * 0.35, r: 0.11 + tree.radius * 0.45 * (1 - i / (n + 2)), wood: Math.ceil(lumber(tree) / n), at: now })
  }
  return logs
}
// The firs around First Light are everyone's shelter, and the squirrels' home.
export const sheltered = (t) => !!t.planted || Math.hypot(t.x, t.z) < 45 || Math.hypot(t.x + 11, t.z - 136) < 14
export function createLedger(saved = {}) {
  const l = { packs: new Map(saved.packs || []), lost: saved.lost || [], logs: saved.logs || [], swung: new Map(), next: saved.next || 1, revision: 1 }
  felled.clear()
  taken.clear()
  for (const [id, at] of saved.felled || []) felled.set(id, at)
  for (const id of saved.taken || []) taken.add(id)
  return l
}
export const savedLedger = (l) => ({ packs: [...l.packs].filter(([, k]) => laden(k)), lost: l.lost, logs: l.logs, next: l.next, felled: [...felled], taken: [...taken] })
export const packOf = (l, who) => l.packs.get(who) || emptyPack()
const spot = (id) => id.split(',').map((n) => n / 100)
// A fir comes back on its own, unless something was built or pitched there.
export function regrow(l, now, busy = () => false) {
  for (const [id, at] of felled)
    if (now - at >= regrowMs && !busy(...spot(id))) {
      felled.delete(id)
      l.revision++
    }
  if (l.logs.some((g) => now - g.at > rotMs)) {
    l.logs = l.logs.filter((g) => now - g.at <= rotMs)
    l.revision++
  }
}
function give(l, who, what, n) {
  const k = { ...packOf(l, who) },
    got = Math.min(n, mostCarried - k[what])
  k[what] += got
  l.packs.set(who, k)
  return got
}
// Pay for something you make. All of it, or none.
export function spend(l, who, what, n) {
  const k = packOf(l, who)
  if (k[what] < n) return false
  l.packs.set(who, { ...k, [what]: k[what] - n })
  l.revision++
  return true
}
export const lostNear = (l, who, p) => l.lost.find((k) => k.who === who && Math.hypot(k.x - p.x, k.z - p.z) < 2.4)
const logNear = (l, p) => {
  let best = null,
    gap = 1.6
  for (const g of l.logs) {
    const d = Math.hypot(g.x - p.x, g.z - p.z)
    if (d < gap) [best, gap] = [g, d]
  }
  return best
}
// What E would do here, nearest need first.
export function within(l, who, p) {
  if (p.under || p.swimming || p.airborne) return null
  const pack = lostNear(l, who, p)
  if (pack) return { what: 'recover', pack }
  const log = logNear(l, p)
  if (log) return { what: 'log', log }
  const [stone] = stonesNear(p.x, p.z, 1.5)
  if (stone) return { what: 'stone', stone }
  const tree = trunkBeside(p.x, p.z, armsLength)
  return tree && !sheltered(tree) ? { what: 'chop', tree } : null
}
// Everything that changes the ledger. Returns what to say.
export function work(l, who, p, what, now) {
  if (what === 'drop') {
    // You died here. All you carried stays behind, for you alone.
    const k = packOf(l, who)
    if (!laden(k)) return ''
    l.lost.push({ id: 'pack-' + l.next++, who, x: p.x, z: p.z, ...k })
    l.packs.delete(who)
    l.revision++
    return 'Your pack is where you fell'
  }
  if (p.under || p.swimming || p.airborne) return 'Find your feet first'
  if (what === 'recover') {
    const k = lostNear(l, who, p)
    if (!k) return 'Your pack isn’t here'
    l.lost = l.lost.filter((o) => o !== k)
    give(l, who, 'wood', k.wood)
    give(l, who, 'stone', k.stone)
    l.revision++
    return `You have your pack back · ${k.wood} wood, ${k.stone} stone`
  }
  if (what === 'log') {
    // Anyone may carry them. One chops, another hauls.
    const g = logNear(l, p)
    if (!g) return 'No log in reach'
    if (packOf(l, who).wood >= mostCarried) return 'You can’t carry any more wood'
    l.logs = l.logs.filter((o) => o !== g)
    l.revision++
    return `You shoulder a log · ${give(l, who, 'wood', g.wood)} wood`
  }
  if (what === 'stone') {
    const [s] = stonesNear(p.x, p.z, 1.5)
    if (!s) return 'No loose stone in reach'
    if (packOf(l, who).stone >= mostCarried) return 'You can’t carry any more stone'
    taken.add(s.id)
    l.revision++
    return `You pick up a stone · ${give(l, who, 'stone', s.yields)} stone`
  }
  if (what === 'chop') {
    const t = trunkBeside(p.x, p.z, armsLength)
    if (!t) return 'Stand beside a fir'
    if (sheltered(t)) return 'These firs shelter everyone at First Light · Cut farther out'
    if (packOf(l, who).wood >= mostCarried) return 'You can’t carry any more wood'
    // Two friends can bring one down together, and nobody swings like a machine.
    const cut = l.swung.get(t.id) || { n: 0, by: new Map() }
    if (now - (cut.by.get(who) ?? -1e9) < quick) return ''
    cut.by.set(who, now)
    cut.n++
    if (l.swung.size > 500) l.swung.clear()
    l.swung.set(t.id, cut)
    // As in Rust: a little for every swing. The rest comes down with the tree.
    give(l, who, 'wood', 1)
    l.revision++
    if (cut.n < swings(t)) return `${cut.n + 1 === swings(t) ? 'It’s starting to lean' : 'Chop'} · 1 wood`
    l.swung.delete(t.id)
    felled.set(t.id, now)
    l.logs = [...l.logs, ...breakUp(t, p, now)].slice(-600)
    return 'Timber!'
  }
  return 'Gather what?'
}
// What one visitor may know: the missing trees and stones, and only their own packs.
export const gatherView = (l, who, now = Date.now()) => ({ logs: l.logs.map(({ at, wood, ...g }) => ({ ...g, age: now - at })), revision: l.revision, felled: [...felled.keys()], taken: [...taken], pack: packOf(l, who), lost: l.lost.filter((k) => k.who === who).map(({ who: _, ...k }) => k) })
