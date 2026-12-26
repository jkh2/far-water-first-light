// Draw the herd. In a shared room the host decides what the deer do. Exploring
// alone, this browser runs the same rules and keeps its own memory of you.
import { createHerd, stepHerd, herdView, remembered, forget as startOver } from './wildlife.js'
import { height, clamp } from './land.js'
import { deer } from './deer.js'
import { createGlide } from './glide.js'

export function attachHerd(scene, me, profile, walls, hour) {
  const key = 'farwater.wildlife.1:' + profile,
    models = new Map()
  let solo = null,
    list = [],
    saved = 0,
    stamp = 0
  const glide = createGlide()
  function update(next, stamp = performance.now()) {
    if (next) glide.feed(next, stamp)
  }
  function start(room) {
    if (room) return
    let known = []
    try {
      known = JSON.parse(localStorage.getItem(key)) || []
    } catch {}
    solo = createHerd({ known, hour: hour() })
  }
  // Let a visitor be a stranger again, here or in the shared room.
  async function forget(builder) {
    if (solo) {
      startOver(solo, 'you')
      localStorage.removeItem(key)
      return true
    }
    try {
      const reply = await fetch('/trail/forget', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ builder }),
      })
      return reply.ok
    } catch {
      return false
    }
  }
  function draw(dt, t) {
    if (solo) {
      solo.walls = walls()
      stepHerd(solo, [{ key: 'you', x: me.x, z: me.z, under: me.under, seated: Number.isFinite(me.sit) }], dt, hour())
      glide.feed(herdView(solo), performance.now() - solo.left * 1000)
      if (t - saved > 5) {
        saved = t
        try {
          localStorage.setItem(key, JSON.stringify(remembered(solo)))
        } catch {}
      }
    }
    let close = false
    list = glide.list()
    for (const d of list) {
      let m = models.get(d.id)
      if (!m) {
        m = deer(d)
        m.position.set(d.x, d.y, d.z)
        m.rotation.y = d.yaw
        models.set(d.id, m)
        scene.add(m)
      }
      m.position.x = d.x
      m.position.z = d.z
      m.position.y = height(m.position.x, m.position.z)
      const turn = Math.atan2(Math.sin(d.yaw - m.rotation.y), Math.cos(d.yaw - m.rotation.y))
      m.rotation.y += clamp(turn, -1, 1) * (1 - Math.exp(-dt * 5))
      const far = Math.hypot(m.position.x - me.x, m.position.z - me.z)
      m.visible = far < 280
      close ||= far < 120
      if (m.visible) m.pose(d, dt, t)
    }
    // Software rendering skips identical frames. Keep a slow pulse near the herd.
    stamp = close ? Math.floor(t * 4) : 0
  }
  return { deer: () => solo?.deer ?? [], update, start, draw, forget, get stamp() { return stamp } }
}
