// This browser's side of the rafts: drawing them, paddling, and riding along.
// A shared room keeps them and we follow; walking alone, the browser keeps its own.
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { createGlide } from './glide.js'
import { createRings } from './ripple.js'
import { createRafts, savedRafts, launch, board, leave, paddle, raftNear, aboard, berth, onRaft, seats, bow, deckAt } from './raft.js'
const wood = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
  ghostly = [true, false].map((ok) => new T.MeshBasicMaterial({ color: ok ? 0x81ffd9 : 0xff8065, transparent: true, opacity: 0.5, depthWrite: false }))
const tint = (g, hex) => {
  const c = new T.Color(hex),
    a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) c.toArray(a, i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
const log = (r, l, hex) => tint(new T.CylinderGeometry(r, r * 1.06, l, 9), hex)
function shape() {
  const parts = []
  // Seven fir logs, none quite the same, lashed to three cross poles.
  for (let i = 0; i < 7; i++) {
    const r = 0.15 + 0.012 * ((i * 5) % 3),
      l = 3.6 + 0.16 * Math.sin(i * 2.3)
    parts.push(log(r, l, [0x7a573b, 0x6d4c33, 0x83613f][i % 3]).rotateX(Math.PI / 2).translate((i - 3) * 0.325, 0.07, 0.05 * Math.sin(i * 1.7)))
    for (const e of [-1, 1]) parts.push(tint(new T.CylinderGeometry(r * 0.96, r * 0.96, 0.02, 9), 0xc9a56b).rotateX(Math.PI / 2).translate((i - 3) * 0.325, 0.07, 0.05 * Math.sin(i * 1.7) + (e * l) / 2))
  }
  for (const z of [-1.35, 0.55, 1.45]) {
    parts.push(log(0.055, 2.35, 0x8d6b48).rotateZ(Math.PI / 2).translate(0, 0.27, z))
    for (let i = 0; i < 7; i++) parts.push(tint(new T.TorusGeometry(0.085, 0.018, 5, 9), 0xd9c79a).rotateY(Math.PI / 2).translate((i - 3) * 0.325, 0.25, z))
  }
  // A coil of rope and the anchor stone, at the stern.
  for (let i = 0; i < 3; i++) parts.push(tint(new T.TorusGeometry(0.17 - 0.015 * i, 0.026, 6, 14), 0xd9c79a).rotateX(Math.PI / 2).translate(0.82, 0.27 + 0.045 * i, 1.05))
  parts.push(tint(new T.IcosahedronGeometry(0.15, 0), 0x77766f).scale(1.1, 0.8, 1).translate(-0.85, 0.32, 1.08))
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)).map((g) => (g.deleteAttribute('uv'), g)))
}
function oar() {
  const g = mergeGeometries([log(0.026, 1.75, 0xb58a58), tint(new T.BoxGeometry(0.17, 0.5, 0.03), 0xc79a62).translate(0, -1.05, 0)].map((p) => p.toNonIndexed()).map((p) => (p.deleteAttribute('uv'), p)))
  return new T.Mesh(g, wood)
}
let made = null
function model(ghost = null) {
  const g = new T.Group(),
    hull = new T.Mesh((made ??= shape()), ghost === null ? wood : ghostly[ghost ? 0 : 1])
  hull.layers.set(1)
  g.add(hull)
  if (ghost !== null) return g
  g.oar = oar()
  g.oar.layers.set(1)
  g.add(g.oar)
  return g
}
export function attachRafts(scene, me, { profile, pieces, post, pay, toast, splash = () => {} }) {
  const key = 'farwater.rafts.1:' + profile,
    glide = createGlide(9),
    rings = createRings(scene),
    models = new Map(),
    who = () => (solo ? 'me' : me.id)
  let world = createRafts(),
    solo = false,
    list = [],
    // The one we have the paddle of moves here first; everyone hears after.
    mine = null,
    riding = null,
    ghost = null,
    stroke = 0,
    wake = 0,
    busy = false,
    stamp = 0,
    turned = null
  const store = () => {
    try {
      localStorage.setItem(key, JSON.stringify(savedRafts(world)))
    } catch {}
  }
  const find = (id) => (mine?.id === id ? mine : list.find((r) => r.id === id))
  function settle() {
    const r = world.list.find((o) => o.crew.includes(who())),
      seat = r ? r.crew.indexOf(who()) : -1
    if (!r) return void ((riding = null), (mine = null), (me.afloat = null))
    if (riding?.id !== r.id) turned = null
    riding = { id: r.id, seat }
    me.afloat = r.id
    if (seat) mine = null
    else if (mine?.id !== r.id) mine = { ...(find(r.id) || r), crew: r.crew }
    else mine.crew = r.crew
  }
  function step(x, z) {
    me.sit = null
    Object.assign(me, { x, z })
  }
  async function act(what) {
    if (busy) return
    if (solo) {
      if (mine) Object.assign(world.list.find((r) => r.id === mine.id), { x: mine.x, z: mine.z, yaw: mine.yaw, v: mine.v })
      const done = what === 'launch' ? launch(world, 'me', me, pieces(), pay) : what === 'board' ? board(world, 'me', me) : leave(world, 'me', pieces())
      if (what === 'leave' && !done.error) step(done.x, done.z)
      settle()
      if (!done.error) store()
      return toast(done.error || done.result, 3)
    }
    busy = true
    try {
      const done = await post({ what, raft: mine && { id: mine.id, x: mine.x, z: mine.z, yaw: mine.yaw, v: mine.v } })
      world.list = done.rafts
      if (what === 'leave' && Number.isFinite(done.x)) step(done.x, done.z)
      settle()
      toast(done.result, 3)
    } catch {
      toast('Check the room connection and try again', 2)
    } finally {
      busy = false
    }
  }
  return {
    start(room) {
      solo = !room
      if (!solo) return
      try {
        world = createRafts(JSON.parse(localStorage.getItem(key)) || {})
      } catch {}
    },
    update(next, when = performance.now()) {
      if (solo || !next) return
      if (!busy) {
        world.list = next
        settle()
      }
      glide.feed(next.map((r) => ({ ...r, y: 0 })), when)
    },
    act,
    // What to send with everything else we say about ourselves.
    get helm() {
      return mine && !solo ? { id: mine.id, x: mine.x, z: mine.z, yaw: mine.yaw, v: mine.v } : undefined
    },
    get riding() {
      return riding
    },
    near: () => (riding ? null : raftNear({ list }, me)),
    full: (r) => r.crew.every(Boolean),
    // Paddle, and carry us along. Returns the floor under our feet, or null.
    ride(dt, { f = 0, a = 0 } = {}) {
      if (!riding) return null
      if (mine) {
        const was = mine.yaw
        if (paddle(mine, f, a, dt, pieces(), { list: world.list })) splash('bump')
        me.yaw += mine.yaw - was
        stroke = f || a ? stroke + dt * 4.4 : 0
        if (solo) Object.assign(world.list.find((r) => r.id === mine.id), { x: mine.x, z: mine.z, yaw: mine.yaw, v: mine.v })
      }
      const r = find(riding.id)
      if (!r) return deckAt
      if (!mine && turned !== null) me.yaw += Math.atan2(Math.sin(r.yaw - turned), Math.cos(r.yaw - turned))
      turned = r.yaw
      const at = onRaft(r, seats[riding.seat])
      Object.assign(me, { x: at.x, z: at.z, sit: r.yaw })
      return deckAt
    },
    // Where someone aboard is, so nobody is seen sitting on open water.
    place(id, seat) {
      const r = find(id)
      return r && { ...onRaft(r, seat === 'bow' ? bow : (seats[seat] ?? [0, 0])), y: deckAt, yaw: r.yaw }
    },
    seatOf(id) {
      for (const r of list) {
        const seat = r.crew.indexOf(id)
        if (seat >= 0) return { id: r.id, seat }
      }
      return null
    },
    // Where a new one would go in, while the build menu is open on it.
    preview(on) {
      if (ghost) {
        scene.remove(ghost)
        ghost = null
      }
      if (!on) return null
      const spot = berth(world, me, pieces())
      if (spot) {
        ghost = model(true)
        ghost.position.set(spot.x, 0.02, spot.z)
        ghost.rotation.y = spot.yaw
        scene.add(ghost)
      }
      return spot
    },
    draw(dt, t) {
      list = solo ? world.list : glide.list()
      if (mine) list = [...list.filter((r) => r.id !== mine.id), mine]
      const here = new Set()
      let close = false
      for (const r of list) {
        here.add(r.id)
        let m = models.get(r.id)
        if (!m) {
          m = model()
          scene.add(m)
          models.set(r.id, m)
        }
        const far = Math.hypot(r.x - me.x, r.z - me.z)
        m.visible = far < 420
        close ||= far < 120
        m.position.set(r.x, -0.02 + 0.022 * Math.sin(t * 1.3 + r.x), r.z)
        m.rotation.set(0.012 * Math.sin(t * 0.9 + r.z), r.yaw, 0.016 * Math.sin(t * 1.1 + r.x))
        // The paddle works when she does, one side and then the other.
        const beat = r === mine ? stroke : Math.abs(r.v) > 0.5 && r.crew[0] ? t * 4.4 : 0,
          side = Math.floor(beat / (Math.PI * 2)) % 2 ? -1 : 1
        if (r.crew[0] && beat) {
          m.oar.position.set(side * 0.75, 0.95 + 0.12 * Math.cos(beat), 0.75 - 0.35 * Math.sin(beat))
          m.oar.rotation.set(0.55 * Math.sin(beat), 0, side * 0.42)
        } else {
          m.oar.position.set(0.95, 0.3, 0)
          m.oar.rotation.set(Math.PI / 2, 0, 0)
        }
      }
      for (const [id, m] of models)
        if (!here.has(id)) {
          scene.remove(m)
          m.oar.geometry.dispose()
          models.delete(id)
        }
      if ((wake -= dt) < 0) {
        wake = 0.55
        for (const r of list) if (Math.abs(r.v) > 1.2 && Math.hypot(r.x - me.x, r.z - me.z) < 90) for (const s of [-0.9, 0.9]) rings.add(...Object.values(onRaft(r, [s, -1.7])), 1.5, 2.2)
      }
      rings.draw(dt)
      stamp = close ? Math.floor(t * (list.some((r) => r.v) ? 12 : 3)) + ':' + list.length : list.length
    },
    // A photo finish: forget nothing when the page closes.
    keep: () => solo && store(),
    get stamp() {
      return stamp
    },
  }
}
