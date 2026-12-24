// Draw the ducks, and let them be heard. The host decides where they are in a
// shared room. Exploring alone, this browser runs the same rules.
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { createDucks, stepDucks, ducksView } from './ducks.js'
import { clamp } from './land.js'
import { chatter, placeSound, playOnce } from './sound.js'
const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })
function tint(g, color) {
  const c = new T.Color(color),
    a = new Float32Array(g.attributes.position.count * 3)
  for (let i = 0; i < a.length; i += 3) c.toArray(a, i)
  g.setAttribute('color', new T.BufferAttribute(a, 3))
  return g
}
const ball = (color, x, y, z, w, h, d) => tint(new T.SphereGeometry(1, 14, 10), color).scale(w, h, d).translate(x, y, z)
const mesh = (parent, parts) => {
  const m = new T.Mesh(mergeGeometries(parts), material)
  parent.add(m)
  return m
}
const at = (parent, x, y, z) => {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
// Faces -Z, floating with the waterline at the origin.
export function mallard(kind) {
  const p = new T.Group(),
    body = at(p, 0, 0.03, 0),
    drake = kind === 'drake',
    side = drake ? 0xb9b6ad : 0x8a6a45,
    chest = drake ? 0x5a2f22 : 0x7d5d3b,
    crown = drake ? 0x1f5a3c : 0x6f5335
  mesh(body, [
    ball(side, 0, 0.045, 0.02, 0.105, 0.085, 0.2),
    ball(chest, 0, 0.055, -0.13, 0.088, 0.08, 0.085),
    ball(drake ? 0x6d6255 : 0x5f4629, 0, 0.1, 0.04, 0.085, 0.045, 0.17),
    ball(drake ? 0x191a1c : 0x6b4f30, 0, 0.075, 0.2, 0.05, 0.045, 0.06),
    ball(drake ? 0xf0ece2 : 0xa88a62, 0, 0.09, 0.255, 0.032, 0.018, 0.05),
  ])
  const neck = at(body, 0, 0.1, -0.17)
  mesh(neck, [
    ball(crown, 0, 0.07, -0.005, 0.034, 0.085, 0.036),
    ...(drake ? [ball(0xf4f1e8, 0, 0.012, 0, 0.041, 0.012, 0.043)] : []),
    ball(crown, 0, 0.155, -0.02, 0.043, 0.042, 0.055),
    ball(drake ? 0xd8b63c : 0xb9762f, 0, 0.142, -0.095, 0.021, 0.01, 0.042),
    ball(0x0f0d0c, -0.036, 0.166, -0.04, 0.008, 0.009, 0.009),
    ball(0x0f0d0c, 0.036, 0.166, -0.04, 0.008, 0.009, 0.009),
  ])
  const wings = [-1, 1].map((s) => {
    const w = at(body, s * 0.07, 0.1, -0.03)
    mesh(w, [
      ball(side, s * 0.15, 0, 0.02, 0.16, 0.012, 0.085),
      ball(drake ? 0x77705f : 0x644a2c, s * 0.34, 0, 0.045, 0.13, 0.009, 0.058),
      // The blue patch both of them wear.
      ball(0x2f4fa8, s * 0.17, 0.004, 0.085, 0.07, 0.01, 0.02),
    ])
    return w
  })
  p.scale.setScalar(1.2)
  let beat = 0,
    spread = 0,
    tip = 0,
    bow = 0
  p.pose = (d, dt, t) => {
    const n = Number(d.id.slice(-1)),
      ease = 1 - Math.exp(-dt * 6),
      flying = d.mood === 'flying',
      setDown = flying && d.y < 9 && d.falling
    beat += dt * (setDown ? 9 : 34)
    spread += ((flying || d.mood === 'landing' ? 1 : 0) - spread) * ease
    wings.forEach((w, i) => {
      const s = i ? 1 : -1
      w.visible = spread > 0.03
      w.scale.x = Math.max(0.05, spread)
      w.rotation.z = s * (setDown || d.mood === 'landing' ? 0.45 + 0.12 * Math.sin(beat) : 0.15 + 0.75 * Math.sin(beat + n)) * spread
    })
    tip += ((d.mood === 'dabbling' ? 1 : 0) - tip) * ease * 0.6
    bow += ((d.mood === 'preening' ? 1 : 0) - bow) * ease
    // Head under and tail in the air, wobbling.
    body.rotation.x = -1.35 * tip + (d.mood === 'landing' ? 0.45 : setDown ? 0.3 : 0) + 0.05 * tip * Math.sin(t * 4 + n)
    body.position.y = 0.03 + (flying ? 0 : 0.012 * Math.sin(t * 1.7 + n * 1.3)) - 0.02 * tip
    neck.rotation.x = flying ? -0.95 * spread : d.pace > 0.2 ? -0.1 + 0.07 * Math.sin(t * 6 + n) : d.mood === 'resting' ? 0.55 : 0
    neck.rotation.y = 2.2 * bow + 0.15 * bow * Math.sin(t * 9)
  }
  return p
}
export function attachDucks(scene, me, hour) {
  const models = new Map(),
    rings = [],
    ripple = new T.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2)
  let solo = null,
    list = [],
    stamp = 0,
    voice = null,
    ears = null,
    loud = () => 1,
    up = false
  function ring(x, z, size, life) {
    const m = new T.Mesh(ripple, new T.MeshBasicMaterial({ color: 0xe8f6f4, transparent: true, opacity: 0.5, depthWrite: false }))
    m.position.set(x, 0.03, z)
    m.renderOrder = 2
    m.layers.set(1)
    scene.add(m)
    rings.push({ m, age: 0, size, life })
  }
  return {
    start(room) {
      if (!room) solo = createDucks({ hour: hour() })
    },
    update(next) {
      if (next) list = next
    },
    listen(audio, how) {
      voice ??= chatter(audio, 'sounds/ducks.ogg', 11)
      ears = audio
      loud = how
    },
    get stamp() { return stamp },
    draw(dt, t, others) {
      if (solo) {
        stepDucks(solo, others(), dt, hour())
        list = ducksView(solo)
      }
      const here = new Set()
      let near = Infinity
      const mid = { x: 0, y: 0, z: 0 }
      for (const d of list) {
        here.add(d.id)
        let m = models.get(d.id)
        if (!m) {
          m = mallard(d.kind)
          m.position.set(d.x, d.y, d.z)
          m.rotation.y = d.yaw
          models.set(d.id, m)
          scene.add(m)
        }
        const was = m.position.y,
          k = 1 - Math.exp(-dt * 6)
        if (Math.hypot(d.x - m.position.x, d.z - m.position.z) > 60) m.position.set(d.x, d.y, d.z)
        m.position.x += (d.x - m.position.x) * k
        m.position.z += (d.z - m.position.z) * k
        m.position.y += (d.y - m.position.y) * k
        const turn = Math.atan2(Math.sin(d.yaw - m.rotation.y), Math.cos(d.yaw - m.rotation.y))
        m.rotation.y += clamp(turn, -1.2, 1.2) * (1 - Math.exp(-dt * 5))
        m.pose({ ...d, falling: m.position.y < was - 0.002 }, dt, t)
        if (d.mood === 'landing' && m.last !== 'landing') for (const s of [1.1, 2, 3]) ring(d.x, d.z, s, 1.4 + s * 0.5)
        else if (d.mood !== 'flying' && d.pace > 0.3 && t - (m.wake || 0) > 0.9) {
          m.wake = t
          ring(m.position.x, m.position.z, 0.7, 1.8)
        }
        m.last = d.mood
        near = Math.min(near, Math.hypot(m.position.x - me.x, m.position.z - me.z))
        for (const a of ['x', 'y', 'z']) mid[a] += m.position[a] / list.length
      }
      for (const [id, m] of models)
        if (!here.has(id)) {
          scene.remove(m)
          m.traverse((o) => o.geometry?.dispose())
          models.delete(id)
        }
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i],
          k = (r.age += dt) / r.life
        if (k >= 1) {
          scene.remove(r.m)
          r.m.material.dispose()
          rings.splice(i, 1)
        } else {
          r.m.scale.setScalar(0.15 + r.size * k)
          r.m.material.opacity = 0.42 * (1 - k)
        }
      }
      // Going up all at once, they say so.
      const rising = list.filter((d) => d.mood === 'flying').length > 2 && mid.y < 3 && list.some((d) => d.mood !== 'landing' && d.y < 1.5 && d.pace > 2)
      if (rising && !up && models.size && ears?.state === 'running' && list.every((d) => d.mood === 'flying')) playOnce(ears, 'sounds/ducks-away.ogg', me, mid, 0.9 * loud(), 14)
      up = list.length ? rising || (up && list.every((d) => d.mood === 'flying')) : false
      const settled = list.length && list.every((d) => d.mood !== 'flying')
      if (voice) placeSound(voice, me, settled && near < 160 ? mid : null, 0.55 * loud())
      stamp = near < 200 ? Math.floor(t * 8) : 0
    },
  }
}
