import test from 'node:test'
import assert from 'node:assert/strict'
import { createClock, createTrack, createGlide, behind } from './src/glide.js'
// Play a path the way a screen gets it: moved every 250 ms, heard of every 260 or
// so with a jittery network, drawn sixty times a second.
function watch(path, seconds, { jitter = 60, limit, seed = 5 } = {}) {
  let s = seed
  const chance = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296,
    g = createGlide(limit),
    frames = []
  let next = 0,
    mail = []
  for (let now = 0; now < seconds * 1000; now += 1000 / 60) {
    if (now >= next) {
      const stamp = Math.floor(now / 250) * 250
      mail.push({ at: now + 8 + jitter * chance(), stamp, d: { id: 'a', yaw: 0, ...path(stamp / 1000) } })
      next = now + 260
    }
    mail = mail.filter((m) => (m.at <= now ? (g.feed([m.d], m.stamp + 7000, now), false) : true))
    const [d] = g.list(now)
    if (d) frames.push({ now, ...d })
  }
  return frames
}
const speeds = (f) => f.slice(1).map((b, i) => (Math.hypot(b.x - f[i].x, b.z - f[i].z) / (b.now - f[i].now)) * 1000)
const spread = (v) => {
  const m = v.reduce((a, b) => a + b, 0) / v.length
  return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) / m
}

test('A steady walk is drawn as a steady walk, where chasing the latest word lurched', () => {
  const path = (t) => ({ x: 1.15 * t, z: 0.4 * t }),
    f = watch(path, 20).slice(200),
    smooth = spread(speeds(f))
  // What every screen did before: ease toward the newest place it had heard of.
  let x = 0
  const old = []
  for (let now = 0; now < 20000; now += 1000 / 60) {
    const goal = 1.15 * (Math.floor((Math.floor(now / 260) * 260) / 250) * 0.25),
      step = (goal - x) * (1 - Math.exp(-7 / 60))
    x += step
    if (now > 4000) old.push(step * 60)
  }
  assert(spread(old) > 0.3, 'it really did lurch: ' + spread(old))
  assert(smooth < 0.03, 'now: ' + smooth)
  assert(Math.abs(f.at(-1).pace - Math.hypot(1.15, 0.4)) < 0.05, 'and the legs are told the true pace')
})
test('It draws where they really were, a moment ago, round corners too', () => {
  const path = (t) => ({ x: 9 * Math.cos(t * 0.4), z: 9 * Math.sin(t * 0.4) })
  for (const d of watch(path, 20).slice(200)) {
    const near = Math.min(...Array.from({ length: 80 }, (_, i) => path((d.now - behind + 100 - i * 5) / 1000)).map((p) => Math.hypot(p.x - d.x, p.z - d.z)))
    assert(near < 0.08, 'off by ' + near)
  }
})
test('Stopping means stopping: no sliding past and coming back', () => {
  const f = watch((t) => ({ x: Math.min(6, 3 * t), z: 0 }), 8)
  assert(Math.max(...f.map((d) => d.x)) <= 6 + 1e-9)
  assert.equal(f.at(-1).pace, 0)
  for (let i = 1; i < f.length; i++) assert(f[i].x >= f[i - 1].x - 1e-9)
})
test('A Home’s one long step is seen as a walk, and begins when it was taken', () => {
  const t = createTrack(14, 5.6)
  t.push(1000, { x: 0, z: 0 })
  // Ten quiet seconds, then 4.6 m at once.
  t.push(11000, { x: 4.6, z: 0 })
  assert(t.read(10700).x < 0.01, 'not creeping while it was still')
  let top = 0
  for (let k = 10700; k < 12200; k += 16) top = Math.max(top, t.read(k).pace)
  assert(top > 4 && top < 9, 'a brisk walk, not a leap: ' + top)
  assert.equal(t.read(12300).x, 4.6)
  // One step after another, each before the last is done with, is one steady walk.
  const w = createTrack(14, 5.6)
  for (let i = 0; i < 12; i++) w.push(i * 450, { x: i * 2.6, z: 0 })
  const paces = []
  for (let k = 1500; k < 4500; k += 16) paces.push(w.read(k).pace)
  assert(spread(paces) < 0.02 && Math.abs(paces[0] - 2.6 / 0.45) < 0.1)
  // Travelling to a lookout is not a walk at all.
  t.push(13000, { x: 400, z: 0 })
  assert.equal(t.read(13000).x, 400)
})
test('One slow word doesn’t make everybody stumble, and a restarted host is believed', () => {
  const c = createClock()
  for (let i = 0; i < 40; i++) c.hear(i * 250, i * 250 + 20)
  const before = c.then(10000)
  c.hear(10000, 10400)
  assert(Math.abs(c.then(10000) - before) < 3)
  c.hear(50, 10700)
  assert(Math.abs(c.then(10700) - (50 - behind)) < 1)
})
test('Whoever leaves is let go, and whoever comes back starts from where they are', () => {
  const g = createGlide()
  for (let i = 0; i < 8; i++) g.feed([{ id: 'r', x: i, z: 0 }], i * 250, i * 250)
  for (let i = 8; i < 12; i++) g.feed([], i * 250, i * 250)
  assert.equal(g.list(12 * 250).length, 0)
  g.feed([{ id: 'r', x: 30, z: 5 }], 3000, 3000)
  assert.deepEqual(g.list(3000).map((d) => [d.x, d.z]), [[30, 5]])
})
test('Late word is a pause and then walking on, never a leap', () => {
  const t = createTrack(14, 5.6)
  for (let i = 0; i < 5; i++) t.push(i * 450, { x: i * 2.6, z: 0 })
  const frames = []
  for (let k = 1200; k < 4200; k += 16) {
    // The sixth step was taken at 2250, but we didn't hear until 2400 was on screen.
    if (k >= 2400) t.push(2250, { x: 13, z: 0 })
    frames.push({ now: k, ...t.read(k) })
  }
  assert(Math.max(...speeds(frames)) < 22, 'fastest: ' + Math.max(...speeds(frames)))
  assert.equal(frames.at(-1).x, 13)
})
