// How an Oogle looks: a lump of wet dark with eyes in it. You see the eyes first.
// A shared room decides what they do; exploring alone, this browser does.
import * as T from 'three'
import { height } from './land.js'
import { createGlide } from './glide.js'
import { halo } from './glow.js'
import { inBeam, hunger, createOogles, stepAlone, oogleView } from './oogles.js'
const goo = new T.MeshStandardMaterial({ color: 0x07090a, roughness: 0.16, metalness: 0.25 }),
  yellow = new T.MeshBasicMaterial({ color: 0xffe23d }),
  red = new T.MeshBasicMaterial({ color: 0xff2a12 }),
  pupil = new T.MeshBasicMaterial({ color: 0x050604 }),
  ball = new T.SphereGeometry(1, 18, 14),
  shines = { yellow: halo(0xffd23a), red: halo(0xff3a1c) }
shines.yellow.opacity = 0.2
shines.red.opacity = 0.26
// The eyes are from old cartoons, as James asked: big, bright, and blinking in
// the black between the trees. The red ones look cross about it.
function oogle({ n, size, eyes: kind }) {
  const g = new T.Group(),
    body = new T.Group(),
    eyes = []
  g.add(body)
  const lump = (x, y, z, w, h, d) => {
    const m = new T.Mesh(ball, goo)
    m.position.set(x, y, z)
    m.scale.set(w, h, d)
    body.add(m)
    return m
  }
  lump(0, 0.42, 0, 0.42, 0.5, 0.38)
  lump(0.03, 0.8, 0.02, 0.27, 0.3, 0.25)
  // A puddle it never quite pulls free of, and drips on their way down.
  lump(0, 0.05, 0.05, 0.64, 0.07, 0.58)
  const drips = [lump(-0.33, 0.4, -0.12, 0.09, 0.17, 0.09), lump(0.34, 0.33, 0.1, 0.1, 0.2, 0.1)]
  const angry = kind === 'red'
  const eye = (x, y, r) => {
    const e = new T.Group(),
      w = new T.Mesh(ball, angry ? red : yellow),
      p = new T.Mesh(ball, pupil),
      s = new T.Sprite(shines[kind] || shines.yellow)
    w.scale.set(r * (angry ? 1.12 : 0.86), r * (angry ? 0.66 : 1.22), r * 0.5)
    p.position.z = -r * 0.4
    e.rotation.z = angry ? (x < 0 ? -0.42 : 0.42) : 0
    e.r = r
    s.scale.setScalar(r * 5)
    s.renderOrder = 3
    e.add(w, p, s)
    e.position.set(x, y, -0.27)
    body.add(e)
    eyes.push(e)
    e.pupil = p
  }
  eye(-0.135, 0.8, 0.125)
  eye(0.135, 0.82, 0.112)
  if (n % 6 === 2) eye(0.02, 0.56, 0.075)
  g.scale.setScalar(size)
  g.tall = 1
  g.pose = (o, t, caught) => {
    const w = t * 1.7 + n * 2.1,
      still = caught || o.mood === 'frozen'
    // Low and wide when it ducks or crouches, long and thin when it goes.
    const want = still ? 1 : { hiding: 0.3, crouching: 0.55 + 0.05 * Math.sin(t * 22), darting: 0.8, running: 0.85, fleeing: 0.75, pouncing: 1.45 }[o.mood] ?? 1
    g.tall += (want - g.tall) * 0.16
    if (!still) {
      const fat = 1 / Math.sqrt(g.tall)
      body.scale.set(fat * (1 + 0.05 * Math.sin(w)), g.tall * (1 + 0.07 * Math.sin(w * 1.3 + 1)), fat * (1 + 0.05 * Math.cos(w)))
      body.position.y = o.mood === 'pouncing' ? Math.min(0.7, body.position.y + 0.07) : body.position.y * 0.8
      body.rotation.x = o.mood === 'pouncing' ? -0.5 : o.mood === 'running' || o.mood === 'darting' ? -0.22 : 0
      body.rotation.z = 0.07 * Math.sin(w * 0.7)
      drips.forEach((d, i) => (d.position.y = 0.42 - 0.3 * ((t * 0.13 + i * 0.5 + n * 0.37) % 1)))
    }
    // A slow blink, never both in step. Caught in a beam, they can't look away.
    eyes.forEach((e, i) => {
      const b = (t * 0.23 + n * 0.31 + i * 0.013) % 1
      e.scale.y = still ? 1.25 : b < 0.03 ? 0.08 : 1
      // Slits for the red, dots for the yellow. Both shrink to pins in a beam.
      const k = e.r * (still ? 0.4 : 1)
      e.pupil.scale.set(k * (angry ? 0.17 : 0.4), k * (angry ? 0.62 : 0.5), e.r * 0.3)
    })
  }
  return g
}
export function attachOogles(scene, me, floor, { world, caught: tell }) {
  const glide = createGlide(10),
    models = new Map()
  let solo = null,
    stamp = 0,
    list = [],
    ears = null,
    loud = () => 1,
    next = 0
  // One fat bubble, coming up through something thick.
  function blup(from) {
    const now = ears.currentTime,
      o = ears.createOscillator(),
      g = ears.createGain(),
      pan = ears.createStereoPanner(),
      d = Math.hypot(from.x - me.x, from.z - me.z),
      pitch = 70 + 60 * Math.random(),
      gain = (0.3 * loud()) / (1 + (d / 4) ** 2)
    if (gain < 0.002) return
    pan.pan.value = (0.8 * ((from.x - me.x) * Math.cos(me.yaw) - (from.z - me.z) * Math.sin(me.yaw))) / Math.max(1.5, d)
    o.frequency.setValueAtTime(pitch, now)
    o.frequency.exponentialRampToValueAtTime(pitch * 2.6, now + 0.13)
    g.gain.setValueAtTime(0, now)
    g.gain.linearRampToValueAtTime(gain, now + 0.02)
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.17)
    o.connect(g).connect(pan).connect(ears.destination)
    o.start(now)
    o.stop(now + 0.2)
  }
  // Two enormous eyes, and then nothing at all for a moment.
  const dark = document.createElement('div')
  dark.id = 'got'
  dark.innerHTML = '<i></i><i></i>'
  document.body.append(dark)
  function gulp() {
    if (ears?.state !== 'running') return
    const now = ears.currentTime,
      o = ears.createOscillator(),
      g = ears.createGain()
    o.frequency.setValueAtTime(52, now)
    o.frequency.exponentialRampToValueAtTime(210, now + 0.16)
    o.frequency.exponentialRampToValueAtTime(45, now + 0.5)
    g.gain.setValueAtTime(0, now)
    g.gain.linearRampToValueAtTime(0.75 * loud(), now + 0.03)
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.62)
    o.connect(g).connect(ears.destination)
    o.start(now)
    o.stop(now + 0.65)
  }
  let last = null
  return {
    start(room) {
      if (!room) solo = createOogles({ seed: Date.now() >>> 0 })
    },
    listen(audio, how) {
      ears = audio
      loud = how
    },
    // Anything new that got you since we last heard. Says what it was.
    got(list = []) {
      const n = list.at(-1)?.n ?? 0,
        fresh = last !== null && n > last ? list.at(-1) : null
      last = Math.max(last ?? 0, n)
      if (!fresh) return null
      gulp()
      if (fresh.how === 'pounce') {
        dark.className = ''
        void dark.offsetWidth
        dark.className = fresh.eyes
      }
      return fresh.how
    },
    update(list, when = performance.now()) {
      glide.feed(list || [], when)
    },
    get stamp() {
      return stamp
    },
    get list() {
      return list
    },
    lurking: () => solo?.list ?? [],
    // How hard they are pulling on your light.
    hunger: () => hunger(list, me),
    draw(dt, t, pitch = 0) {
      if (solo) {
        const { flames, time, ...rest } = world()
        tell(stepAlone(solo, { ...me, look: pitch }, flames, dt, time, rest))
        glide.feed(oogleView(solo), performance.now() - solo.left * 1000)
      }
      const here = new Set()
      list = glide.list()
      for (const o of list) {
        here.add(o.id)
        let m = models.get(o.id)
        const fresh = !m
        if (fresh) {
          m = oogle(o)
          models.set(o.id, m)
          scene.add(m)
        }
        // What we're shown is a moment old, so your own beam stops one right here.
        const caught = !fresh && inBeam({ ...me, look: pitch }, m.position)
        if (fresh || !caught || Math.hypot(o.x - m.position.x, o.z - m.position.z) > 1.5) m.position.set(o.x, floor(o.x, o.z), o.z)
        m.rotation.y = o.yaw
        m.pose(o, t, caught)
      }
      for (const [id, m] of models)
        if (!here.has(id)) {
          scene.remove(m)
          models.delete(id)
        }
      if (ears?.state === 'running' && models.size && t > next) {
        next = t + 1.2 + 4 * Math.random()
        const all = [...models.values()]
        blup(all[Math.floor(Math.random() * all.length)].position)
      }
      stamp = models.size ? Math.floor(t * 12) : 0
    },
  }
}
