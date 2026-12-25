import * as T from 'three'
import { uniforms as U } from './light.js'
import { hand } from './carry.js'
// Flashlights. The two nearest throw a real beam; anyone's can be seen lit.
const metal = new T.MeshStandardMaterial({ color: 0x23282b, roughness: 0.5, metalness: 0.4 }),
  lens = new T.MeshBasicMaterial({ color: 0xfff3d2 }),
  tube = new T.CylinderGeometry(0.024, 0.032, 0.2, 10),
  disc = new T.CircleGeometry(0.03, 12)
export function flashlights(scene) {
  const held = new Map(),
    spot = new T.SpotLight(0xfff1d6, 0, 48, 0.34, 0.55, 1.1),
    to = new T.Vector3()
  scene.add(spot, spot.target)
  let stamp = ''
  return {
    get stamp() {
      return stamp
    },
    // `pull` is how close a yellow-eyed Oogle is to drinking your light.
    draw(people, me, pull = 0, t = 0) {
      const on = people.filter((p) => p.light === 'flashlight')
      for (const [id, m] of held) if (!on.some((p) => p.id === id)) (scene.remove(m), held.delete(id))
      const dark = Math.max(U.night.value, U.dusk.value * 0.8, 0.08)
      on.sort((p, q) => Math.hypot(p.x - me.x, p.z - me.z) - Math.hypot(q.x - me.x, q.z - me.z))
      on.forEach((p) => {
        if (!held.has(p.id)) {
          const g = new T.Group(),
            t = new T.Mesh(tube, metal),
            l = new T.Mesh(disc, lens)
          t.rotation.x = Math.PI / 2
          l.position.z = -0.101
          l.rotation.y = Math.PI
          g.add(t, l)
          g.rotation.order = 'YXZ'
          scene.add(g)
          held.set(p.id, g)
        }
        const g = held.get(p.id),
          at = hand(p, 1.3)
        g.position.set(at.x, at.y, at.z)
        g.rotation.set(p.look || 0, Number.isFinite(p.sit) ? p.sit : p.yaw, 0)
      })
      let steady = 1
      for (const i of [0, 1]) {
        const p = on[i]
        if (!p) {
          U.beams.value[i].set(0, -999, 0, 0)
          continue
        }
        const g = held.get(p.id)
        to.set(0, 0, -1).applyEuler(g.rotation)
        const weak = p.id === 'me' ? 1 - pull * (0.45 + 0.55 * Math.max(0, Math.sin(t * 23) * Math.sin(t * 7.3) > 0.25 ? 1 : Math.sin(t * 3.1))) : 1
        if (!i) steady = weak
        U.beams.value[i].set(g.position.x, g.position.y, g.position.z, dark * weak)
        U.beamsTo.value[i].copy(to)
        if (!i) {
          spot.position.copy(g.position)
          spot.target.position.copy(g.position).addScaledVector(to, 5)
        }
      }
      spot.intensity = on.length ? 22 * dark * steady : 0
      // Redraw when a beam moves, and not otherwise.
      stamp = (pull > 0 && on.length ? Math.floor(t * 30) : '') + on.map((p) => [p.id, p.x.toFixed(2), p.z.toFixed(2), p.yaw.toFixed(3), (p.look || 0).toFixed(3)].join()).join(';')
    },
  }
}
