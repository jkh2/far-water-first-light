// Wood, stone and a pack to carry them. James: "cut down trees, giving us wood...
// Rocks can be found and collected in the world, trying to make them natural and
// not cheesy." The land is worked out, not stored, so all a world remembers is
// what's missing from it: which firs are down, which stones have been taken.
import { trunkBeside, felled } from './contact.js'
import { stonesNear, taken } from './stones.js'
export const regrowMs = 10 * 3600 * 1000,
  mostCarried = 200,
  armsLength = 1.3
const quick = 350
export const emptyPack = () => ({ wood: 0, stone: 0 })
export const laden = (k) => !!k && k.wood + k.stone > 0
// How many swings, and how much wood, for a fir of this size.
export const swings = (tree) => Math.max(2, Math.min(5, Math.ceil(tree.size / 3.6)))
export const lumber = (tree) => Math.round(tree.size * 0.6)
// The firs around First Light are everyone's shelter, and the squirrels' home.
export const sheltered = (t) => !!t.planted || Math.hypot(t.x, t.z) < 45 || Math.hypot(t.x + 11, t.z - 136) < 14
export function createLedger(saved = {}) {
  const l = { packs: new Map(saved.packs || []), lost: saved.lost || [], swung: new Map(), next: saved.next || 1, revision: 1 }
  felled.clear()
  taken.clear()
  for (const [id, at] of saved.felled || []) felled.set(id, at)
  for (const id of saved.taken || []) taken.add(id)
  return l
}
export const savedLedger = (l) => ({ packs: [...l.packs].filter(([, k]) => laden(k)), lost: l.lost, next: l.next, felled: [...felled], taken: [...taken] })
export const packOf = (l, who) => l.packs.get(who) || emptyPack()
const spot = (id) => id.split(',').map((n) => n / 100)
// A fir comes back on its own, unless something was built or pitched there.
export function regrow(l, now, busy = () => false) {
  for (const [id, at] of felled)
    if (now - at >= regrowMs && !busy(...spot(id))) {
      felled.delete(id)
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
export const lostNear = (l, who, p) => l.lost.find((k) => k.who === who && Math.hypot(k.x - p.x, k.z - p.z) < 2.4)
// What E would do here, nearest need first.
export function within(l, who, p) {
  if (p.under || p.swimming || p.airborne) return null
  const pack = lostNear(l, who, p)
  if (pack) return { what: 'recover', pack }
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
    // As in Rust: a little for every swing, and the most when it comes down.
    const chip = Math.floor(lumber(t) / (swings(t) + 2))
    if (cut.n < swings(t)) {
      l.revision++
      return `${cut.n + 1 === swings(t) ? 'It’s starting to lean' : 'Chop'} · ${give(l, who, 'wood', chip)} wood`
    }
    l.swung.delete(t.id)
    felled.set(t.id, now)
    l.revision++
    return `Timber! · ${give(l, who, 'wood', lumber(t) - chip * (swings(t) - 1))} wood`
  }
  return 'Gather what?'
}
// What one visitor may know: the missing trees and stones, and only their own packs.
export const gatherView = (l, who) => ({ revision: l.revision, felled: [...felled.keys()], taken: [...taken], pack: packOf(l, who), lost: l.lost.filter((k) => k.who === who).map(({ who: _, ...k }) => k) })
