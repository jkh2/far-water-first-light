// This browser's side of cutting, gathering and carrying. A shared room keeps the
// ledger and we follow it; walking alone, the browser keeps its own.
import * as T from 'three'
import { createLedger, savedLedger, gatherView, work, regrow, within, laden, emptyPack } from './gather.js'
import { felled } from './contact.js'
import { taken } from './stones.js'
import { tileSize } from './forest.js'
import { height } from './land.js'
const me1 = 'me'
export function attachWoods(scene, profile, { stream, near, post, say }) {
  const key = 'farwater.gathered.1:' + profile,
    packs = new Map(),
    leather = new T.MeshStandardMaterial({ color: 0x7a5232, roughness: 0.9 }),
    strap = new T.MeshStandardMaterial({ color: 0xd8b98a, roughness: 0.9 })
  let ledger = createLedger(),
    solo = false,
    pack = emptyPack(),
    seen = 0,
    busy = false
  function dropped() {
    const g = new T.Group(),
      add = (m, w, h, d, x, y, z) => {
        const b = new T.Mesh(new T.BoxGeometry(w, h, d), m)
        b.position.set(x, y, z)
        g.add(b)
      }
    add(leather, 0.46, 0.56, 0.3, 0, 0.28, 0)
    add(leather, 0.5, 0.16, 0.34, 0, 0.58, 0)
    add(leather, 0.34, 0.24, 0.1, 0, 0.2, 0.19)
    add(strap, 0.05, 0.5, 0.36, -0.13, 0.32, 0)
    add(strap, 0.05, 0.5, 0.36, 0.13, 0.32, 0)
    g.rotation.x = -0.25
    scene.add(g)
    return g
  }
  const touch = (id) => {
    const [x, z] = id.split(',').map((n) => n / 100)
    stream.touch(Math.floor(x / tileSize), Math.floor(z / tileSize))
  }
  // Bring our missing trees and stones into line, redrawing only what changed.
  function match(set, ids, put, drop) {
    const want = new Set(ids)
    for (const id of [...set.keys()]) if (!want.has(id)) (drop(id), touch(id))
    for (const id of want) if (!set.has(id)) (put(id), touch(id))
  }
  function update(view) {
    if (!view) return
    seen = view.revision
    pack = view.pack
    match(felled, view.felled, (id) => felled.set(id, Date.now()), (id) => felled.delete(id))
    match(taken, view.taken, (id) => taken.add(id), (id) => taken.delete(id))
    ledger.lost = view.lost.map((k) => ({ ...k, who: me1 }))
    const here = new Set(ledger.lost.map((k) => k.id))
    for (const [id, m] of packs)
      if (!here.has(id)) {
        scene.remove(m)
        m.traverse((o) => o.geometry?.dispose())
        packs.delete(id)
      }
    for (const k of ledger.lost)
      if (!packs.has(k.id)) {
        const m = dropped()
        m.position.set(k.x, Math.max(near.floor(k.x, k.z), height(k.x, k.z)), k.z)
        packs.set(k.id, m)
      }
  }
  // Alone, we are the room. Do the work, then look at the result as anyone would.
  function alone(what, me) {
    const was = [new Map(felled), new Set(taken)],
      result = work(ledger, me1, me, what, Date.now())
    for (const id of felled.keys()) if (!was[0].has(id)) touch(id)
    for (const id of taken) if (!was[1].has(id)) touch(id)
    update(gatherView(ledger, me1))
    try {
      localStorage.setItem(key, JSON.stringify(savedLedger(ledger)))
    } catch {}
    return result
  }
  return {
    start(room) {
      solo = !room
      if (!solo) return
      try {
        ledger = createLedger(JSON.parse(localStorage.getItem(key)) || {})
        regrow(ledger, Date.now(), near.built)
      } catch {}
      for (const id of [...felled.keys(), ...taken]) touch(id)
      update(gatherView(ledger, me1))
    },
    update: (view) => solo || update(view),
    async act(what, me) {
      if (busy && what !== 'drop') return
      if (solo) return say(what, alone(what, me))
      // Written out now, before dying moves us home.
      const body = { ...me, what }
      busy = true
      try {
        const { result, gathered } = await post(body)
        update(gathered)
        say(what, result)
      } catch {
        say('', 'Check the room connection and try again')
      } finally {
        busy = false
      }
    },
    within: (me) => within(ledger, me1, me),
    get pack() {
      return pack
    },
    get laden() {
      return laden(pack)
    },
    get revision() {
      return seen
    },
  }
}
