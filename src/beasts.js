// Draw the elk and the wolves. A shared room decides what they do; exploring
// alone, this browser runs the same rules for itself.
import * as T from 'three'
import { height, clamp } from './land.js'
import { createRange, stepRange, rangeView, bitesOn, sprayAt, wolvesUpTo } from './range.js'
import { createGlide } from './glide.js'
import { deer } from './deer.js'
import { pup } from './pup.js'
const as = { bull: 'buck', cow: 'doe', calf: 'fawn' }
export function attachBeasts(scene, me, { walls, time, safe }) {
  const glide = createGlide(16),
    models = new Map(),
    clouds = [],
    soft = document.createElement('canvas')
  soft.width = soft.height = 64
  const c = soft.getContext('2d'),
    glow = c.createRadialGradient(32, 32, 0, 32, 32, 32)
  glow.addColorStop(0, '#ffffffff')
  glow.addColorStop(0.45, '#ffffff66')
  glow.addColorStop(1, '#ffffff00')
  c.fillStyle = glow
  c.fillRect(0, 0, 64, 64)
  const mist = new T.CanvasTexture(soft)
  let solo = null,
    bites = [],
    last = null,
    audio = null,
    loud = () => 0,
    quietUntil = 0,
    from = null,
    stamp = 0,
    hunting = false
  function growl(d) {
    const gain = loud() / (1 + (d / 6) ** 2)
    if (!audio || audio.state !== 'running' || gain < 0.002) return
    const now = audio.currentTime,
      o = audio.createOscillator(),
      rough = audio.createOscillator(),
      depth = audio.createGain(),
      f = audio.createBiquadFilter(),
      g = audio.createGain(),
      long = 1.3 + Math.random() * 0.9
    o.type = 'sawtooth'
    o.frequency.setValueAtTime(62 + Math.random() * 14, now)
    o.frequency.linearRampToValueAtTime(48, now + long)
    // The rattle in the throat.
    rough.frequency.value = 23 + Math.random() * 6
    depth.gain.value = 26
    rough.connect(depth).connect(o.frequency)
    f.type = 'lowpass'
    f.frequency.value = 420
    g.gain.setValueAtTime(0.0001, now)
    g.gain.exponentialRampToValueAtTime(0.5 * gain, now + 0.25)
    g.gain.exponentialRampToValueAtTime(0.0001, now + long)
    o.connect(f).connect(g).connect(audio.destination)
    for (const x of [o, rough]) {
      x.start(now)
      x.stop(now + long)
    }
  }
  const model = (d) => {
    const m = d.kind === 'wolf' ? pup(d.id) : deer({ kind: as[d.kind], elk: true })
    m.scale.multiplyScalar((d.kind === 'wolf' ? 2.3 : 1) * (d.size || 1))
    // Lean and long in the leg, next to Biscuit.
    if (d.kind === 'wolf') m.scale.multiply(new T.Vector3(0.82, 1.1, 1.08))
    m.position.set(d.x, height(d.x, d.z), d.z)
    m.rotation.y = d.yaw
    scene.add(m)
    return m
  }
  return {
    // Close enough, and cross enough, that you'd rather hear them.
    get hunting() {
      return hunting
    },
    // Software rendering skips identical frames, so say when something moved.
    get stamp() {
      return stamp
    },
    // For a dog to judge, when there is no host to ask.
    wolves: () => (solo ? wolvesUpTo(solo) : []),
    start(room) {
      if (!room) solo = createRange({ seed: Date.now() >>> 0 })
    },
    listen(ctx, volume) {
      audio = ctx
      loud = volume
    },
    update(list, hurtful, stamp) {
      if (solo) return
      glide.feed(list || [], stamp)
      bites = hurtful || []
    },
    // How badly you were bitten since last asked.
    bitten() {
      const n = bites.at(-1)?.n ?? 0,
        fresh = last === null ? [] : bites.filter((b) => b.n > last)
      last = Math.max(last ?? 0, n)
      return fresh.reduce((s, b) => s + b.amount, 0)
    },
    spray() {
      const puff = new T.Group()
      for (let i = 0; i < 34; i++) {
        const s = new T.Sprite(new T.SpriteMaterial({ map: mist, color: i % 3 ? 0xd98a4e : 0xf0b07a, transparent: true, opacity: 0.4, depthWrite: false }))
        s.userData = { out: 1.2 + i * 0.28, side: (Math.random() - 0.5) * (0.3 + i * 0.17), up: (Math.random() - 0.35) * (0.3 + i * 0.05), big: 0.5 + i * 0.06 }
        puff.add(s)
      }
      puff.position.set(me.x, (me.y ?? height(me.x, me.z)) + 1.2, me.z)
      puff.rotation.y = me.yaw
      puff.userData.age = 0
      scene.add(puff)
      clouds.push(puff)
      return solo ? sprayAt(solo, me) : 0
    },
    draw(dt, t) {
      if (solo) {
        const pace = from && dt > 0 ? Math.hypot(me.x - from.x, me.z - from.z) / dt : 0
        from = { x: me.x, z: me.z }
        stepRange(solo, [{ id: 'me', x: me.x, z: me.z, under: me.under, swimming: me.swimming, seated: Number.isFinite(me.sit), crouch: me.crouch, pace, gentle: me.gentle, light: me.light, safe: safe() }], dt, time(), { walls: walls() })
        glide.feed(rangeView(solo, me), performance.now() - solo.left * 1000)
        bites = bitesOn(solo, 'me')
      }
      const here = new Set()
      let menace = Infinity,
        close = false
      for (const d of glide.list()) {
        here.add(d.id)
        let m = models.get(d.id)
        if (!m) models.set(d.id, (m = model(d)))
        m.position.set(d.x, height(d.x, d.z), d.z)
        const turn = Math.atan2(Math.sin(d.yaw - m.rotation.y), Math.cos(d.yaw - m.rotation.y))
        m.rotation.y += clamp(turn, -1.4, 1.4) * (1 - Math.exp(-dt * 6))
        const far = Math.hypot(d.x - me.x, d.z - me.z)
        m.visible = far < 480
        close ||= m.visible
        if (d.kind === 'wolf' && d.mood === 'uneasy') menace = Math.min(menace, far)
        if (m.visible) m.pose({ ...d, id: d.id % 97 }, dt, t)
      }
      for (const [id, m] of models)
        if (!here.has(id)) {
          scene.remove(m)
          m.traverse((o) => o.geometry?.dispose())
          models.delete(id)
        }
      stamp = clouds.length ? 'puff' + Math.floor(t * 12) : close ? Math.floor(t * 4) : 0
      hunting = menace < 60
      if (menace < 22 && t > quietUntil) {
        quietUntil = t + 1.6 + Math.random() * 2
        growl(menace)
      }
      for (const c of [...clouds]) {
        const a = (c.userData.age += dt),
          k = Math.min(1, a / 0.5)
        for (const s of c.children) {
          const u = s.userData
          s.position.set(u.side * k, u.up * k, -u.out * k)
          s.scale.setScalar(u.big * (0.4 + k + a * 0.5))
          s.material.opacity = 0.4 * Math.max(0, 1 - a / 2.6)
        }
        if (a < 2.6) continue
        scene.remove(c)
        for (const s of c.children) s.material.dispose()
        clouds.splice(clouds.indexOf(c), 1)
      }
    },
  }
}
