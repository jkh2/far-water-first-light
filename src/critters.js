// Draw the rabbits and squirrels. The host decides what they do in a shared
// room. Exploring alone, this browser runs the same rules.
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { createSmall, stepSmall, smallView, snackView, toss, burrows } from './smallgame.js'
import { height, clamp } from './land.js'
import { chatter, placeSound } from './sound.js'
import { createGlide } from './glide.js'

const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })
function tint(g, color) {
  const c = new T.Color(color),
    a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) c.toArray(a, i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
const ball = (color, x, y, z, w, h, d) => tint(new T.SphereGeometry(1, 12, 9), color).scale(w, h, d).translate(x, y, z)
function mesh(parent, parts) {
  const m = new T.Mesh(mergeGeometries(parts), material)
  m.layers.set(1)
  parent.add(m)
}
const at = (parent, x, y, z) => {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
// Both face -Z at yaw zero with their feet at the origin.
const fur = 0x8c7a62,
  grey = 0x6d6252,
  white = 0xf1ece0,
  dark = 0x1d1714,
  rust = 0x9a4f26,
  cream = 0xe9d9bd
function rabbit() {
  const p = new T.Group(),
    // Turns about the haunches, so sitting up lifts the front.
    body = at(p, 0, 0.05, 0.07)
  mesh(body, [
    ball(fur, 0, 0.06, 0, 0.075, 0.08, 0.095),
    ball(fur, 0, 0.055, -0.1, 0.06, 0.064, 0.085),
    ball(white, 0, 0.02, -0.06, 0.05, 0.036, 0.1),
    ball(grey, 0, 0.105, -0.02, 0.05, 0.036, 0.1),
    ball(white, 0, 0.075, 0.1, 0.034, 0.034, 0.03),
    ball(fur, -0.05, -0.028, -0.03, 0.022, 0.02, 0.07),
    ball(fur, 0.05, -0.028, -0.03, 0.022, 0.02, 0.07),
  ])
  const paws = at(body, 0, 0.0, -0.15)
  mesh(paws, [ball(fur, -0.027, -0.02, 0, 0.014, 0.036, 0.016), ball(fur, 0.027, -0.02, 0, 0.014, 0.036, 0.016)])
  const head = at(body, 0, 0.1, -0.17)
  head.name = 'head'
  mesh(head, [
    ball(fur, 0, 0.012, -0.01, 0.044, 0.046, 0.058),
    ball(white, 0, -0.012, -0.045, 0.026, 0.02, 0.024),
    ball(dark, 0, 0.002, -0.069, 0.007, 0.006, 0.005),
    ball(dark, -0.038, 0.022, -0.022, 0.009, 0.011, 0.011),
    ball(dark, 0.038, 0.022, -0.022, 0.009, 0.011, 0.011),
  ])
  const ears = at(head, 0, 0.045, 0.015)
  mesh(ears, [-1, 1].flatMap((s) => [ball(fur, s * 0.02, 0.055, 0, 0.014, 0.062, 0.009), ball(0xc9a08c, s * 0.02, 0.055, -0.006, 0.008, 0.046, 0.006)]))
  p.scale.setScalar(1.25)
  let gait = 0,
    rise = 0,
    lay = 0
  p.pose = (d, dt, t) => {
    const fast = d.mood === 'bolting',
      ease = 1 - Math.exp(-dt * 9)
    gait += dt * (d.pace > 0.2 ? (fast ? 17 : 11) : 0)
    const air = d.pace > 0.2 ? Math.abs(Math.sin(gait / 2)) : 0
    rise += ((['watchful', 'washing', 'wondering', 'eating'].includes(d.mood) ? 0.95 : 0) - rise) * ease
    lay += ((fast ? 1.25 : d.mood === 'watchful' ? -0.1 : 0.45) - lay) * ease
    body.position.y = 0.05 + air * (fast ? 0.15 : 0.07)
    body.rotation.x = rise + (air ? 0.3 * Math.cos(gait / 2) : 0)
    head.rotation.x = -rise * 0.85 + (d.mood === 'feeding' && !d.pace ? -0.45 + 0.05 * Math.sin(t * 13) : 0) + (d.mood === 'washing' ? -0.35 + 0.16 * Math.sin(t * 11) : 0)
    ears.rotation.x = lay + (d.mood === 'watchful' ? 0.08 * Math.sin(t * 2.1) : 0)
    paws.position.y = d.mood === 'washing' ? 0.06 + 0.02 * Math.sin(t * 11) : 0
  }
  return p
}
function squirrel() {
  const p = new T.Group(),
    body = at(p, 0, 0.035, 0.04)
  mesh(body, [
    ball(rust, 0, 0.035, 0, 0.042, 0.046, 0.065),
    ball(rust, 0, 0.035, -0.07, 0.034, 0.036, 0.055),
    ball(cream, 0, 0.012, -0.04, 0.027, 0.022, 0.07),
    ...[-1, 1].flatMap((s) => [ball(rust, s * 0.034, 0, 0.01, 0.014, 0.022, 0.03), ball(rust, s * 0.026, -0.008, -0.09, 0.009, 0.024, 0.011)]),
  ])
  const head = at(body, 0, 0.066, -0.115)
  head.name = 'head'
  mesh(head, [
    ball(rust, 0, 0, -0.005, 0.028, 0.027, 0.036),
    ball(cream, 0, -0.012, -0.026, 0.015, 0.012, 0.015),
    ball(dark, 0, -0.004, -0.041, 0.005, 0.004, 0.004),
    ball(cream, -0.022, 0.008, -0.016, 0.009, 0.011, 0.011),
    ball(cream, 0.022, 0.008, -0.016, 0.009, 0.011, 0.011),
    ball(dark, -0.026, 0.008, -0.018, 0.007, 0.008, 0.008),
    ball(dark, 0.026, 0.008, -0.018, 0.007, 0.008, 0.008),
    ball(rust, -0.017, 0.032, 0.008, 0.007, 0.015, 0.006),
    ball(rust, 0.017, 0.032, 0.008, 0.007, 0.015, 0.006),
  ])
  // The tail is most of him.
  const tail = at(body, 0, 0.04, 0.06)
  mesh(tail, Array.from({ length: 18 }, (_, i) => {
    const k = i / 17
    return ball(k > 0.8 ? 0xb8683a : k > 0.5 ? 0xa65a2e : rust, 0, 0.03 + 0.17 * k, 0.03 + 0.055 * Math.sin(k * 3.6), 0.02 + 0.018 * Math.sin(k * 2.9), 0.03, 0.022 + 0.014 * Math.sin(k * 2.9))
  }))
  p.scale.setScalar(1.45)
  let gait = 0,
    rise = 0,
    climb = 0
  p.pose = (d, dt, t) => {
    const ease = 1 - Math.exp(-dt * 9),
      bark = d.up > 0
    gait += dt * (d.pace > 0.2 ? 19 : 0)
    const air = d.pace > 0.2 && !bark ? Math.abs(Math.sin(gait / 2)) : 0
    // On the trunk, head up to climb and scold, head down to come back.
    climb += ((bark ? (d.mood === 'coming down' ? -Math.PI / 2 : Math.PI / 2) : 0) - climb) * ease
    rise += ((!bark && ['watchful', 'washing', 'wondering'].includes(d.mood) ? 1.05 : 0) - rise) * ease
    p.rotation.x = 0
    body.position.y = 0.035 + air * 0.05
    body.rotation.x = climb + rise + (air ? 0.35 * Math.cos(gait / 2) : 0)
    head.rotation.x = -rise * 0.9 + (d.mood === 'feeding' && !d.pace ? -0.4 + 0.06 * Math.sin(t * 15) : 0) + (d.mood === 'scolding' ? 0.35 : 0) + (d.mood === 'eating' ? 0.25 + 0.09 * Math.sin(t * 18) : 0)
    head.rotation.y = d.mood === 'scolding' ? 0.9 * Math.sin(t * 0.9) : 0
    // Every word of it comes with a flick.
    const cross = d.mood === 'scolding' ? Math.max(0, Math.sin(t * 9)) ** 3 * (Math.sin(t * 1.3) > -0.5 ? 1 : 0) : 0
    tail.rotation.x = (bark ? 1.15 : d.pace > 0.2 ? 1.1 : 0.05) - 0.75 * cross + 0.04 * Math.sin(t * 2)
  }
  return p
}
function burrow({ x, z }) {
  const g = new T.Group()
  const hole = new T.Mesh(new T.CircleGeometry(0.15, 18), new T.MeshBasicMaterial({ color: 0x0d0906 }))
  hole.rotation.x = -Math.PI / 2 + 0.35
  hole.scale.y = 0.75
  hole.position.set(0, 0.1, 0)
  const earth = new T.MeshStandardMaterial({ color: 0x5b4330, roughness: 1 })
  for (const [u, v, w, h, d] of [[0, -0.17, 0.27, 0.13, 0.13], [-0.18, -0.03, 0.1, 0.085, 0.17], [0.18, -0.03, 0.1, 0.085, 0.17], [0.05, 0.27, 0.25, 0.035, 0.16]]) {
    const m = new T.Mesh(new T.SphereGeometry(1, 10, 8), earth)
    m.position.set(u, 0.02, v)
    m.scale.set(w, h, d)
    g.add(m)
  }
  g.add(hole)
  g.position.set(x, height(x, z), z)
  g.traverse((o) => o.layers.set(1))
  return g
}

// One marshmallow, a little squashed.
const puff = new T.CylinderGeometry(0.026, 0.028, 0.042, 12),
  sugar = new T.MeshStandardMaterial({ color: 0xfff6ee, roughness: 1 })
function marshmallow() {
  const m = new T.Mesh(puff, sugar)
  m.layers.set(1)
  return m
}
export function attachSmall(scene, me, walls, hour) {
  const models = new Map(),
    treats = new Map(),
    glide = createGlide()
  let snacks = []
  let solo = null,
    list = [],
    dogs = () => [],
    stamp = 0,
    voice = null,
    loud = () => 1
  for (const b of burrows) scene.add(burrow(b))
  return {
    start(room) {
      if (!room) solo = createSmall({ hour: hour() })
    },
    update(next, fallen, stamp = performance.now()) {
      if (next) glide.feed(next, stamp)
      if (fallen) snacks = fallen
    },
    // Alone, the marshmallow is yours to toss. In a room, the host throws it.
    get solo() { return solo },
    others: () => solo?.others ?? [],
    // Whose dog is about, when there is no host to say.
    mind: (pack) => (dogs = pack),
    toss: () => toss(solo, me),
    listen(audio, how) {
      voice ??= chatter(audio)
      loud = how
    },
    get stamp() { return stamp },
    draw(dt, t) {
      if (solo) {
        solo.walls = walls()
        stepSmall(solo, [{ id: 'you', x: me.x, z: me.z, under: me.under, seated: Number.isFinite(me.sit) }], dogs(), dt, hour())
        glide.feed(smallView(solo), performance.now() - solo.left * 1000)
        snacks = snackView(solo)
      }
      const here = new Set()
      list = glide.list()
      let close = false
      for (const d of list) {
        here.add(d.id)
        let m = models.get(d.id)
        if (!m) {
          m = d.kind === 'rabbit' ? rabbit() : squirrel()
          m.position.set(d.x, d.y, d.z)
          m.rotation.y = d.yaw
          models.set(d.id, m)
          scene.add(m)
        }
        m.position.set(d.x, d.up > 0 ? d.y : height(d.x, d.z), d.z)
        const turn = Math.atan2(Math.sin(d.yaw - m.rotation.y), Math.cos(d.yaw - m.rotation.y))
        m.rotation.y += clamp(turn, -1.5, 1.5) * (1 - Math.exp(-dt * 10))
        const far = Math.hypot(m.position.x - me.x, m.position.z - me.z)
        m.visible = far < 75
        close ||= far < 40
        if (m.visible) m.pose(d, dt, t)
        if (!m.held) {
          m.held = marshmallow()
          m.held.scale.setScalar(0.7)
          m.held.rotation.z = Math.PI / 2
          m.held.position.set(0, d.kind === 'rabbit' ? -0.035 : -0.03, d.kind === 'rabbit' ? -0.075 : -0.05)
          m.children[0].children.find((c) => c.name === 'head').add(m.held)
        }
        m.held.visible = !!d.treat
      }
      const lying = new Set(snacks.map((s) => s.id))
      for (const s of snacks) {
        let m = treats.get(s.id)
        if (!m) {
          treats.set(s.id, (m = marshmallow()))
          m.rotation.y = s.x * 7
          m.rotation.z = s.z % 2 > 1 ? Math.PI / 2 : 0
          m.fall = 1
          scene.add(m)
        }
        // It drops in from the hand, with one small bounce.
        m.fall = Math.max(0, m.fall - dt * 2.4)
        const f = 1 - m.fall
        m.position.set(s.x, height(s.x, s.z) + 0.03 + (f < 0.6 ? 1.1 * (1 - (f / 0.6) ** 2) : 0.12 * Math.sin(((f - 0.6) / 0.4) * Math.PI)), s.z)
      }
      for (const [id, m] of treats)
        if (!lying.has(id)) {
          scene.remove(m)
          treats.delete(id)
        }
      for (const [id, m] of models)
        if (!here.has(id)) {
          scene.remove(m)
          m.traverse((o) => o.geometry?.dispose())
          models.delete(id)
        }
      if (voice) {
        const [cross] = list.filter((d) => d.mood === 'scolding').sort((a, b) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(b.x - me.x, b.z - me.z))
        const hear = cross && Math.hypot(cross.x - me.x, cross.z - me.z) < 45
        placeSound(voice, me, hear ? cross : null, 0.5 * loud())
      }
      stamp = close ? Math.floor(t * 8) : 0
    },
  }
}
export const models = { rabbit, squirrel }
