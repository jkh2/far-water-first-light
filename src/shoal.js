// Draw the fish, their weeds and their log. Only a swimmer sees them. From above
// there is just the ring one leaves when it comes up for something.
import * as T from 'three'
import { createFish, stepFish, fishView, homes } from './fish.js'
import { createGlide } from './glide.js'
import { height, clamp, mix, hash } from './land.js'
import { fishSkin, pondweed } from './light.js'
import { createRings } from './ripple.js'
const rgb = (hex) => [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255]
const blend = (a, b, k) => a.map((v, i) => mix(v, b[i], clamp(k)))
// Every fish is one unit long, nose at -Z, so the skin can bend it by length.
function build() {
  const pos = [],
    tone = [],
    index = [],
    point = (p, c) => (pos.push(...p), tone.push(...c), pos.length / 3 - 1)
  return {
    point,
    index,
    // Rings of [z, half width, up, down] joined into a body.
    loft(profile, paint, rings = 30, around = 18) {
      const at = (z) => {
        let i = 1
        while (i < profile.length - 1 && profile[i][0] < z) i++
        const a = profile[Math.max(0, i - 2)], b = profile[i - 1], c = profile[i], d = profile[Math.min(profile.length - 1, i + 1)],
          u = (z - b[0]) / (c[0] - b[0])
        return [1, 2, 3].map((k) => Math.max(0.002, 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)))
      }
      const from = profile[0][0],
        to = profile.at(-1)[0],
        first = pos.length / 3
      for (let i = 0; i <= rings; i++) {
        const z = mix(from, to, i / rings),
          [w, up, down] = at(z)
        for (let j = 0; j < around; j++) {
          const a = (j / around) * Math.PI * 2,
            v = Math.sin(a)
          point([Math.cos(a) * w, v * (v > 0 ? up : down), z], paint(v, z))
        }
      }
      for (let i = 0; i < rings; i++)
        for (let j = 0; j < around; j++) {
          const a = first + i * around + j,
            b = first + i * around + ((j + 1) % around)
          index.push(a, a + around, b, b, a + around, b + around)
        }
      for (const [ring, flip] of [[0, 1], [rings, 0]]) {
        const z = ring ? to : from,
          c = point([0, 0, z], paint(0, z)),
          o = first + ring * around
        for (let j = 0; j < around; j++) index.push(c, o + (flip ? j : (j + 1) % around), o + (flip ? (j + 1) % around : j))
      }
      return this
    },
    // A thin fin: a fan of corners round the first.
    fin(corners, inner, outer = inner) {
      const ids = corners.map((p, i) => point(p, i ? outer : inner))
      for (let i = 1; i < ids.length - 1; i++) index.push(ids[0], ids[i], ids[i + 1])
      return this
    },
    eye(x, y, z, r, white) {
      for (const s of [-1, 1])
        for (const [size, out, c] of [[r, 0, white], [r * 0.6, r * 0.12, [0.03, 0.03, 0.04]]]) {
          const ids = Array.from({ length: 10 }, (_, i) => point([s * (x + out), y + size * Math.sin((i / 10) * Math.PI * 2), z + size * Math.cos((i / 10) * Math.PI * 2)], c))
          for (let i = 1; i < 9; i++) index.push(ids[0], ids[i], ids[i + 1])
        }
      return this
    },
    done() {
      const g = new T.BufferGeometry()
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      g.setAttribute('tone', new T.Float32BufferAttribute(tone, 3))
      g.setIndex(index)
      g.computeVertexNormals()
      return g
    },
  }
}
const pair = (b, corners, a, c) => { for (const s of [-1, 1]) b.fin(corners.map(([x, y, z]) => [s * x, y, z]), a, c) }
export const bodies = {
  bluegill() {
    const olive = rgb(0x3f4d30), side = rgb(0x7d8a52), breast = rgb(0xe09a3c), belly = rgb(0xb9b98a), bar = rgb(0x4c5a3a), ear = rgb(0x10183c), cheek = rgb(0x4f86a8), fin = rgb(0x5c6a45), dim = rgb(0x39452e),
      b = build().loft([[-0.49, 0.022, 0.028, 0.03], [-0.44, 0.042, 0.06, 0.055], [-0.32, 0.07, 0.14, 0.12], [-0.15, 0.082, 0.205, 0.185], [0, 0.074, 0.195, 0.185], [0.15, 0.048, 0.125, 0.12], [0.27, 0.024, 0.06, 0.056], [0.35, 0.013, 0.05, 0.046]],
        (v, z) => {
          let c = v > 0 ? blend(side, olive, v * 1.5) : blend(side, z < -0.05 ? breast : belly, -v * 2.2)
          if (z > -0.18 && v > -0.55) c = blend(c, bar, 0.75 * clamp(Math.sin(z * 58) * 2 - 0.6))
          if (z < -0.26 && v < 0.05) c = blend(c, cheek, 0.55 * clamp(1 - Math.abs(v + 0.35) * 3))
          return c
        }, 44, 22)
    // The dark ear it is named for.
    pair(b, Array.from({ length: 12 }, (_, i) => [0.089, 0.035 + 0.036 * Math.sin((i / 12) * Math.PI * 2), -0.2 + 0.028 * Math.cos((i / 12) * Math.PI * 2)]), ear)
    b.fin([[0, 0.17, -0.16], [0, 0.27, -0.1], [0, 0.285, 0.02], [0, 0.3, 0.12], [0, 0.22, 0.21], [0, 0.1, 0.19]], fin, dim)
    b.fin([[0, -0.15, 0.05], [0, -0.27, 0.1], [0, -0.2, 0.21], [0, -0.09, 0.2]], fin, dim)
    b.fin([[0, 0, 0.32], [0, 0.12, 0.47], [0, 0.07, 0.5], [0, 0, 0.46], [0, -0.07, 0.5], [0, -0.12, 0.47]], fin, dim)
    pair(b, [[0.075, -0.05, -0.2], [0.13, 0, -0.08], [0.15, -0.07, -0.03], [0.1, -0.11, -0.1]], fin, side)
    pair(b, [[0.03, -0.17, -0.12], [0.06, -0.27, -0.04], [0.02, -0.18, 0]], breast, fin)
    return b.eye(0.052, 0.035, -0.385, 0.03, rgb(0xc99a4a)).done()
  },
  bass() {
    const back = rgb(0x33452b), side = rgb(0x7f9159), belly = rgb(0xe6e6cf), band = rgb(0x1c2718), fin = rgb(0x55663f), dim = rgb(0x36452c),
      b = build().loft([[-0.5, 0.022, 0.016, 0.034], [-0.43, 0.052, 0.05, 0.068], [-0.3, 0.074, 0.093, 0.098], [-0.12, 0.08, 0.122, 0.125], [0.05, 0.07, 0.108, 0.115], [0.2, 0.045, 0.07, 0.07], [0.31, 0.022, 0.043, 0.04], [0.38, 0.013, 0.045, 0.042]],
        (v, z) => {
          const c = v > 0 ? blend(side, back, v * 1.7) : blend(side, belly, -v * 2.4),
            ragged = 0.2 + 0.1 * Math.sin(z * 70) + 0.06 * Math.sin(z * 131)
          return blend(c, band, clamp((ragged - Math.abs(v - 0.08)) * 9) * 0.85)
        }, 48, 22)
    // A jaw that runs back past the eye.
    pair(b, [[0.026, -0.008, -0.497], [0.058, -0.022, -0.43], [0.074, -0.044, -0.35], [0.07, -0.054, -0.36], [0.056, -0.034, -0.43]], band)
    b.fin([[0, 0.09, -0.14], [0, 0.175, -0.09], [0, 0.17, 0], [0, 0.12, 0.05], [0, 0.09, 0.03]], fin, dim)
    b.fin([[0, 0.085, 0.06], [0, 0.185, 0.1], [0, 0.17, 0.18], [0, 0.06, 0.21]], fin, dim)
    b.fin([[0, -0.08, 0.11], [0, -0.16, 0.16], [0, -0.13, 0.22], [0, -0.05, 0.23]], fin, dim)
    b.fin([[0, 0, 0.35], [0, 0.115, 0.48], [0, 0.08, 0.5], [0, 0, 0.455], [0, -0.08, 0.5], [0, -0.11, 0.48]], fin, dim)
    pair(b, [[0.07, -0.04, -0.2], [0.13, -0.03, -0.09], [0.12, -0.08, -0.07]], fin, side)
    pair(b, [[0.03, -0.11, -0.14], [0.06, -0.18, -0.07], [0.02, -0.12, -0.05]], fin, belly)
    return b.eye(0.056, 0.025, -0.4, 0.017, rgb(0xb98d3a)).done()
  },
  carp() {
    const back = rgb(0x5a4a26), side = rgb(0xb08a3e), belly = rgb(0xe2c884), scale = rgb(0x7c5f2a), fin = rgb(0x8a5a30), dim = rgb(0x5a3a22),
      b = build().loft([[-0.5, 0.018, 0.012, 0.022], [-0.43, 0.052, 0.05, 0.05], [-0.3, 0.078, 0.105, 0.08], [-0.12, 0.09, 0.152, 0.105], [0.05, 0.078, 0.128, 0.1], [0.2, 0.05, 0.08, 0.07], [0.31, 0.025, 0.05, 0.042], [0.37, 0.014, 0.05, 0.042]],
        (v, z) => {
          const c = v > 0 ? blend(side, back, v * 1.3) : blend(side, belly, -v * 1.8)
          return z > -0.27 ? blend(c, scale, 0.5 * clamp(Math.sin(z * 150 + (Math.round(v * 9) % 2) * Math.PI))) : c
        }, 60, 26)
    b.fin([[0, 0.12, -0.12], [0, 0.24, -0.09], [0, 0.19, 0.02], [0, 0.17, 0.16], [0, 0.08, 0.18]], fin, dim)
    b.fin([[0, -0.07, 0.15], [0, -0.16, 0.2], [0, -0.05, 0.25]], fin, dim)
    b.fin([[0, 0, 0.34], [0, 0.15, 0.5], [0, 0.06, 0.47], [0, 0, 0.43], [0, -0.06, 0.47], [0, -0.14, 0.5]], fin, dim)
    pair(b, [[0.07, -0.06, -0.24], [0.15, -0.09, -0.13], [0.09, -0.1, -0.12]], fin, dim)
    pair(b, [[0.04, -0.09, -0.05], [0.09, -0.15, 0.04], [0.03, -0.09, 0.04]], fin, dim)
    pair(b, [[0.02, -0.02, -0.47], [0.045, -0.06, -0.48], [0.024, -0.026, -0.455]], belly, back)
    return b.eye(0.058, 0.03, -0.4, 0.013, rgb(0xd6b45c)).done()
  },
  catfish() {
    const back = rgb(0x2f3338), side = rgb(0x5c625f), belly = rgb(0xcfcabb), fin = rgb(0x3e4346),
      b = build().loft([[-0.49, 0.065, 0.022, 0.026], [-0.45, 0.088, 0.04, 0.04], [-0.34, 0.105, 0.07, 0.06], [-0.2, 0.088, 0.09, 0.08], [0, 0.066, 0.085, 0.078], [0.2, 0.04, 0.06, 0.055], [0.33, 0.018, 0.036, 0.034], [0.39, 0.01, 0.034, 0.032]],
        (v, z) => blend(v > -0.1 ? blend(side, back, v * 1.6 + 0.2) : blend(side, belly, (-v - 0.1) * 2.2), back, 0.35 * clamp(Math.sin(z * 43 + v * 7) * Math.sin(z * 91) * 2)), 40, 22)
    b.fin([[0, 0.08, -0.16], [0, 0.19, -0.1], [0, 0.085, -0.06]], fin)
    b.fin([[0, 0.05, 0.2], [0, 0.1, 0.27], [0, 0.04, 0.28]], fin)
    b.fin([[0, -0.06, 0.02], [0, -0.13, 0.08], [0, -0.11, 0.24], [0, -0.03, 0.29]], fin)
    b.fin([[0, 0, 0.36], [0, 0.12, 0.5], [0, 0, 0.44], [0, -0.12, 0.5]], fin)
    pair(b, [[0.085, -0.03, -0.26], [0.19, -0.05, -0.15], [0.09, -0.05, -0.16]], fin)
    // Whiskers, four to a side counting the short ones under the chin.
    for (const [x, y, z, x2, y2, z2] of [[0.08, 0, -0.47, 0.24, -0.03, -0.33], [0.035, 0.02, -0.49, 0.07, 0.07, -0.53], [0.05, -0.03, -0.45, 0.1, -0.09, -0.44], [0.025, -0.03, -0.46, 0.045, -0.09, -0.47]])
      pair(b, [[x, y, z], [x, y + 0.006, z + 0.006], [x2, y2, z2]], back)
    return b.eye(0.085, 0.045, -0.41, 0.009, rgb(0x8c8a76)).done()
  },
  minnows() {
    const back = rgb(0x4a5a4c), side = rgb(0xe2ebe6), stripe = rgb(0x46525c),
      b = build().loft([[-0.5, 0.012, 0.01, 0.012], [-0.38, 0.042, 0.055, 0.05], [-0.15, 0.052, 0.085, 0.08], [0.1, 0.038, 0.06, 0.058], [0.34, 0.012, 0.028, 0.028]], (v) => (v > 0.45 ? back : Math.abs(v - 0.2) < 0.16 ? stripe : side), 10, 12)
    b.fin([[0, 0, 0.32], [0, 0.09, 0.5], [0, 0, 0.42], [0, -0.09, 0.5]], back, side)
    b.fin([[0, 0.07, -0.02], [0, 0.14, 0.05], [0, 0.05, 0.1]], back)
    return b.eye(0.036, 0.018, -0.41, 0.019, side).done()
  },
}
const size = { bluegill: 0.24, bass: 0.62, carp: 0.78, catfish: 0.86, minnows: 0.085 }
const count = { bluegill: 12, bass: 2, carp: 3, catfish: 2, minnows: 140 }
const small = (n, k) => hash(n * 7.13 + k * 31.7, n * 1.91 - k * 11.3)

function weeds() {
  // One tuft: seven ribbons leaning out from a root.
  const b = build(),
    low = rgb(0x24402a),
    tip = rgb(0x8fa348)
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      lean = 0.08 + 0.05 * (i % 3),
      tall = 0.7 + 0.3 * small(i, 1),
      wide = 0.02 + 0.008 * (i % 2)
    let last = null
    for (let j = 0; j <= 7; j++) {
      const u = j / 7,
        x = Math.sin(a) * (0.05 + lean * u * u * 2),
        z = Math.cos(a) * (0.05 + lean * u * u * 2),
        w = wide * Math.sin(Math.PI * (0.18 + 0.8 * u)),
        c = blend(low, tip, u),
        row = [-1, 1].map((s) => b.point([x + s * w * Math.cos(a), u * tall, z - s * w * Math.sin(a)], c))
      if (last) b.index.push(last[0], last[1], row[0], row[0], last[1], row[1])
      last = row
    }
  }
  const spots = []
  for (let n = 0; spots.length < 230 && n < 900; n++) {
    const thick = n % 3 < 2,
      a = small(n, 2) * Math.PI * 2,
      r = Math.sqrt(small(n, 3)),
      x = thick ? homes.weeds.x + Math.sin(a) * r * 7 : mix(-34, 32, small(n, 4)),
      z = thick ? homes.weeds.z + Math.cos(a) * r * 6 : mix(-44, -19, small(n, 5)),
      deep = -height(x, z)
    if (deep < 1.6 || (!thick && small(Math.floor(x / 4), Math.floor(z / 4)) < 0.62)) continue
    spots.push({ x, z, y: -deep - 0.04, tall: Math.min(deep - 0.5, 0.7 + 2.1 * small(n, 6)), turn: a * 3 })
  }
  const m = new T.InstancedMesh(b.done(), pondweed, spots.length),
    o = new T.Object3D()
  spots.forEach((s, i) => {
    o.position.set(s.x, s.y, s.z)
    o.rotation.y = s.turn
    o.scale.set(1.1, s.tall, 1.1)
    o.updateMatrix()
    m.setMatrixAt(i, o.matrix)
  })
  return m
}
function log() {
  const { x, z, yaw, length } = homes.log,
    b = build(),
    dark = rgb(0x3a2f26),
    pale = rgb(0x8a785c),
    moss = rgb(0x53663a),
    bark = (v, k) => blend(blend(dark, pale, 0.5 + 0.5 * Math.sin(k * 9 + Math.round(v * 6) * 2.1)), moss, v * 1.2 - 0.25)
  b.loft([[-0.5, 0.05, 0.05, 0.05], [-0.49, 0.062, 0.062, 0.062], [-0.2, 0.056, 0.058, 0.056], [0.1, 0.05, 0.051, 0.05], [0.4, 0.04, 0.041, 0.04], [0.5, 0.034, 0.035, 0.034]], (v, k) => bark(v, k * 7), 36, 16)
  for (const [k, s, up, out] of [[-0.12, 1, 0.13, 0.1], [0.14, -1, 0.15, 0.06], [0.3, 1, 0.06, 0.13]])
    for (let i = 0; i < 3; i++) {
      const a = i * 2.1
      b.fin([[s * out, up, k + 0.03], [0.012 * Math.cos(a), 0.03 + 0.012 * Math.sin(a), k], [0.012 * Math.cos(a + 2.1), 0.03 + 0.012 * Math.sin(a + 2.1), k + 0.012]], pale, dark)
    }
  const m = new T.Mesh(b.done(), fishSkin),
    end = (s) => height(x + Math.sin(yaw) * s * length * 0.5, z + Math.cos(yaw) * s * length * 0.5)
  m.scale.setScalar(length)
  m.rotation.order = 'YXZ'
  m.rotation.set(-Math.atan2(end(1) - end(-1), length), yaw, 0)
  m.position.set(x, (end(1) + end(-1)) / 2 + 0.42, z)
  return m
}

export function attachFish(scene, me, hour) {
  const glide = createGlide(8),
    rings = createRings(scene),
    group = new T.Group(),
    told = new Set(),
    swimmers = new Map(),
    o = new T.Object3D(),
    meshes = {}
  let solo = null,
    news = [],
    first = true,
    stamp = 0
  group.visible = false
  scene.add(group)
  function make() {
    for (const kind of Object.keys(bodies)) {
      const g = bodies[kind](),
        m = new T.InstancedMesh(g, fishSkin, count[kind])
      m.instanceMatrix.setUsage(T.DynamicDrawUsage)
      g.setAttribute('swim', new T.InstancedBufferAttribute(new Float32Array(count[kind] * 2), 2).setUsage(T.DynamicDrawUsage))
      m.frustumCulled = false
      meshes[kind] = m
      group.add(m)
    }
    const w = weeds()
    w.frustumCulled = false
    group.add(w, log())
    group.traverse((c) => c.layers.set(1))
  }
  const minnows = Array.from({ length: count.minnows }, (_, i) => ({
    school: 'minnows-' + (i % 2),
    a: small(i, 1) * Math.PI * 2,
    r: 0.25 + 1.15 * Math.sqrt(small(i, 2)),
    h: small(i, 3) * 2 - 1,
    k: 1.6 + 1.8 * small(i, 4),
    phase: small(i, 5) * 9,
    x: null, y: 0, z: 0, yaw: 0,
  }))
  function put(kind, i, x, y, z, yaw, pitch, scale, phase, amp) {
    o.position.set(x, y, z)
    o.rotation.set(pitch, yaw, 0, 'YXZ')
    o.scale.setScalar(scale)
    o.updateMatrix()
    meshes[kind].setMatrixAt(i, o.matrix)
    meshes[kind].geometry.attributes.swim.setXY(i, phase, amp)
  }
  const turned = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from))
  return {
    start(room) {
      if (!room) solo = createFish({ hour: hour() })
    },
    update(next, when = performance.now()) {
      if (!next) return
      glide.feed(next.fish, when)
      news = next.rises
    },
    get stamp() { return stamp },
    draw(dt, t, dogs = []) {
      if (solo) {
        stepFish(solo, [{ id: 'you', x: me.x, y: me.y, z: me.z }, ...dogs.map((d) => ({ ...d, y: 0, dog: true }))], dt, hour())
        const v = fishView(solo)
        glide.feed(v.fish, performance.now() - solo.left * 1000)
        news = v.rises
      }
      for (const r of news) {
        if (told.has(r.id)) continue
        told.add(r.id)
        // What came up before we got here has already faded.
        if (!first && !me.under) for (const s of [0.6, 1.3]) rings.add(r.x, r.z, s, 1.6 + s)
      }
      if (news.length || solo) first = false
      rings.draw(dt)
      group.visible = !!me.under
      stamp = me.under ? Math.floor(t * 20) : 0
      if (!me.under) return
      if (!meshes.bass) make()
      const list = glide.list(),
        schools = {}
      for (const d of list) {
        if (d.kind === 'minnows') {
          schools[d.id] = d
          continue
        }
        const n = Number(d.id.split('-')[1])
        let s = swimmers.get(d.id)
        if (!s) swimmers.set(d.id, (s = { yaw: d.yaw, pitch: 0, phase: n * 1.7, y: d.y, amp: 0 }))
        const ease = 1 - Math.exp(-dt * 5),
          rising = dt ? (d.y - s.y) / dt : 0
        s.y = d.y
        s.yaw += turned(s.yaw, d.yaw) * ease
        const nose = d.mood === 'rooting' ? -0.5 + 0.12 * Math.sin(t * 1.3 + n * 2) : d.mood === 'rising' ? 0.8 : clamp(Math.atan2(rising, Math.max(0.3, d.pace)), -0.6, 0.6)
        s.pitch += (nose - s.pitch) * ease * 0.6
        // Big fish beat their tails slowly, small ones fast.
        const long = size[d.kind] * (0.9 + 0.2 * small(n, 8))
        s.phase += dt * (1.6 + (d.pace * 4.2) / Math.sqrt(long))
        s.amp += (0.022 + 0.075 * clamp(d.pace / 1.6) - s.amp) * ease
        put(d.kind, n, d.x, d.y + 0.015 * Math.sin(t * 1.1 + n), d.z, s.yaw, s.pitch, long, s.phase, s.amp)
      }
      minnows.forEach((m, i) => {
        const s = schools[m.school]
        if (!s) return
        const apart = s.burst > 0 ? 1 + 1.3 * clamp(s.burst / 2.5) : 1,
          a = m.a + t * 0.16,
          r = m.r * apart,
          x = s.x + Math.sin(a) * r + 0.12 * Math.sin(t * 0.9 + m.phase),
          z = s.z + Math.cos(a) * r + 0.12 * Math.cos(t * 0.8 + m.phase),
          y = clamp(s.y + m.h * 0.42 * apart + 0.06 * Math.sin(t + m.phase), height(x, z) + 0.12, -0.1)
        if (m.x === null || Math.hypot(m.x - x, m.z - z) > 12) Object.assign(m, { x, y, z, yaw: s.yaw })
        const k = 1 - Math.exp(-dt * m.k * (s.burst > 0 ? 2.4 : 1)),
          dx = (x - m.x) * k,
          dz = (z - m.z) * k
        m.x += dx
        m.y += (y - m.y) * k
        m.z += dz
        const pace = dt ? Math.hypot(dx, dz) / dt : 0
        // All facing one way, more or less, until something frightens them.
        const facing = pace > 0.55 ? Math.atan2(-dx, -dz) : s.yaw + 0.35 * Math.sin(m.phase + t * 0.3)
        m.yaw += turned(m.yaw, facing) * (1 - Math.exp(-dt * 6))
        m.phase += dt * 2 * clamp(pace, 0, 3)
        put('minnows', i, m.x, m.y, m.z, m.yaw, 0, size.minnows * (0.8 + 0.4 * small(i, 7)), t * 9 + m.phase * 5, 0.05 + 0.05 * clamp(pace))
      })
      for (const m of Object.values(meshes)) {
        m.instanceMatrix.needsUpdate = true
        m.geometry.attributes.swim.needsUpdate = true
      }
    },
  }
}
