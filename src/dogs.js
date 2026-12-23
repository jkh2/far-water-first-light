// Draw the dogs in a shared room. The host decides what each of them does.
import { clamp } from './land.js'
import { pup } from './pup.js'
export function attachDogs(scene, me, floor) {
  const models = new Map()
  let list = [],
    stamp = 0
  const near = () => list.find((d) => Math.hypot(d.x - me.x, d.z - me.z) < 2.2)
  function draw(dt, t) {
    let close = false
    const here = new Set()
    for (const d of list) {
      here.add(d.id)
      let m = models.get(d.id)
      if (!m) {
        m = pup()
        m.position.set(d.x, d.y, d.z)
        m.rotation.y = d.yaw
        models.set(d.id, m)
        scene.add(m)
      }
      if (Math.hypot(d.x - m.position.x, d.z - m.position.z) > 25) m.position.set(d.x, d.y, d.z)
      const k = 1 - Math.exp(-dt * 9)
      m.position.x += (d.x - m.position.x) * k
      m.position.z += (d.z - m.position.z) * k
      m.position.y = d.swimming ? d.y + 0.03 * Math.sin(t * 5) : floor(m.position.x, m.position.z)
      const turn = Math.atan2(Math.sin(d.yaw - m.rotation.y), Math.cos(d.yaw - m.rotation.y))
      m.rotation.y += clamp(turn, -1.5, 1.5) * (1 - Math.exp(-dt * 8))
      const far = Math.hypot(m.position.x - me.x, m.position.z - me.z)
      m.visible = far < 160
      close ||= far < 80
      if (m.visible) m.pose(d, dt, t)
    }
    for (const [id, m] of models)
      if (!here.has(id)) {
        scene.remove(m)
        models.delete(id)
      }
    // Software rendering skips identical frames. Keep a slow pulse near a dog.
    stamp = close ? Math.floor(t * 4) : 0
  }
  return { update: (next) => (list = next || []), draw, near, get stamp() { return stamp } }
}
