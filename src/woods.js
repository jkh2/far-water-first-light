// This browser's side of cutting, gathering and carrying. A shared room keeps the
// ledger and we follow it; walking alone, the browser keeps its own.
import * as T from 'three'
import { createLedger, savedLedger, gatherView, packOf, work, spend, regrow, within, laden, emptyPack, logLength } from './gather.js'
import { felled, trunkBeside } from './contact.js'
import { loneFir, dispose } from './flora.js'
import { taken } from './stones.js'
import { tileSize } from './forest.js'
import { height } from './land.js'
const me1 = 'me',
  // How long a fir takes to go over: slowly at first, and then all at once.
  topple = 1700
export const lean = (age) => (Math.min(1, age / topple) ** 2.6 * Math.PI) / 2
export function attachWoods(scene, profile, { stream, near, post, say }) {
  const flake = new T.Object3D()
  const key = 'farwater.gathered.1:' + profile,
    packs = new Map(),
    logs = new Map(),
    falling = new Map(),
    rind = new T.MeshStandardMaterial({ color: 0x5a4231, roughness: 1 }),
    grain = new T.MeshStandardMaterial({ color: 0xc9a56b, roughness: 0.9 }),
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
  function logModel({ x, z, turn, r }) {
    const m = new T.Mesh(new T.CylinderGeometry(r * 0.9, r, logLength, 9).rotateX(Math.PI / 2), [rind, grain, grain]),
      lift = (s) => height(x + Math.sin(turn) * s, z + Math.cos(turn) * s)
    // Lie along the slope, not through it.
    m.position.set(x, (lift(0.7) + lift(-0.7)) / 2 + r * 0.8, z)
    m.rotation.order = 'YXZ'
    m.rotation.set(-Math.atan2(lift(0.7) - lift(-0.7), 1.4), turn, 0)
    scene.add(m)
    return m
  }
  function drawLogs(list) {
    ledger.logs = list.map(({ age, ...g }) => ({ ...g, at: Date.now() - age }))
    const here = new Set(list.map((g) => g.id))
    for (const [id, m] of logs)
      if (!here.has(id)) {
        scene.remove(m)
        m.geometry.dispose()
        logs.delete(id)
      }
    for (const g of ledger.logs) {
      if (logs.has(g.id)) continue
      const m = logModel(g)
      logs.set(g.id, m)
      // Fresh cut: watch it go over before there are any logs to see.
      const left = topple - (Date.now() - g.at)
      if (left <= 0) continue
      m.visible = false
      if (falling.has(g.tree)) continue
      const [x, z] = g.tree.split(',').map((n) => n / 100),
        t = trunkBeside(x, z, 0.5, true)
      if (!t) continue
      const fir = loneFir(t),
        pivot = new T.Group()
      pivot.add(fir)
      pivot.position.set(t.x, t.y + 0.5, t.z)
      fir.position.y = -0.5
      const way = Math.atan2(g.x - t.x, g.z - t.z)
      // A short spray of fresh splinters at the hinge. The saved log ledger
      // remains the only authority on what can be carried away.
      const chips = new T.InstancedMesh(new T.BoxGeometry(.056,.014,.023), grain, 14)
      chips.position.set(t.x, t.y + .96, t.z)
      chips.frustumCulled = false
      chips.layers.set(1)
      scene.add(chips)
      falling.set(g.tree, { chips, pivot, at: g.at, axis: new T.Vector3(Math.cos(way), 0, -Math.sin(way)) })
      scene.add(pivot)
    }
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
    drawLogs(view.logs)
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
    const wood = new Map(ledger.logs.map((g) => [g.id, g.wood]))
    update(gatherView(ledger, me1))
    // Alone, the view and the ledger are one; keep what each log is worth.
    for (const g of ledger.logs) g.wood = wood.get(g.id)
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
      const wood = new Map(ledger.logs.map((g) => [g.id, g.wood]))
      update(gatherView(ledger, me1))
      for (const g of ledger.logs) g.wood = wood.get(g.id)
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
    // Nothing to pick up until it has landed.
    within(me) {
      const job = within(ledger, me1, me)
      return job?.log && !logs.get(job.log.id)?.visible ? null : job
    },
    // Returns the firs that hit the ground just now, for the sound of it.
    draw(now = Date.now()) {
      const landed = []
      for (const [id, f] of falling) {
        f.pivot.quaternion.setFromAxisAngle(f.axis, lean(now - f.at))
        const age = Math.max(0, (now - f.at) / 1000)
        f.chips.visible = age < .57
        if (f.chips.visible) {
          for (let i = 0; i < f.chips.count; i++) {
            const a = 2.4*i, r = .16 + age*(.8 + i%4*.45)
            flake.position.set(r*Math.sin(a), age*(1.25+i%5*.22-4.905*age), r*Math.cos(a))
            flake.rotation.set(a+age*7, age*14, i+age*11)
            flake.scale.setScalar(1 - age/.57)
            flake.updateMatrix()
            f.chips.setMatrixAt(i,flake.matrix)
          }
          f.chips.instanceMatrix.needsUpdate = true
        }
        if (now - f.at < topple) continue
        dispose(f.chips)
        scene.remove(f.pivot)
        dispose(f.pivot)
        falling.delete(id)
        for (const g of ledger.logs) if (g.tree === id) logs.get(g.id).visible = true
        landed.push(f.pivot.position)
      }
      return landed
    },
    get pack() {
      return pack
    },
    // Alone, pay out of your own pack. In a room the host takes it.
    pay(n) {
      if (!solo || !spend(ledger, me1, 'wood', n)) return false
      pack = packOf(ledger, me1)
      try {
        localStorage.setItem(key, JSON.stringify(savedLedger(ledger)))
      } catch {}
      return true
    },
    // Moves with every step of a falling tree, for renderers that skip still frames.
    get stamp() {
      return falling.size ? 'fall' + Math.floor(Date.now() / 80) : seen
    },
    get laden() {
      return laden(pack)
    },
    get revision() {
      return seen
    },
  }
}
