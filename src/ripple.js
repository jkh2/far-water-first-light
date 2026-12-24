// Rings that spread on the lake and are gone: a duck landing, a fish coming up.
import * as T from 'three'
const shape = new T.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2)
export function createRings(scene) {
  const rings = []
  return {
    add(x, z, size, life) {
      const m = new T.Mesh(shape, new T.MeshBasicMaterial({ color: 0xe8f6f4, transparent: true, opacity: 0.5, depthWrite: false }))
      m.position.set(x, 0.03, z)
      m.renderOrder = 2
      m.layers.set(1)
      scene.add(m)
      rings.push({ m, age: 0, size, life })
    },
    draw(dt) {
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
    },
  }
}
