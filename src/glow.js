import * as T from 'three'
import { height, clamp, mix } from './land.js'
// Lanterns that mean nothing at noon and "someone was here, this way is kind"
// after dark (Wren). One soft halo texture, shared by every lamp in the world.
const n = 64,
  px = new Uint8Array(n * n * 4)
for (let j = 0; j < n; j++)
  for (let i = 0; i < n; i++) {
    const r = Math.min(1, Math.hypot(i - (n - 1) / 2, j - (n - 1) / 2) / (n / 2))
    const a = (1 - r) ** 2 * 0.75 + (1 - r) ** 9 * 0.25
    px.set([255, 255, 255, 255 * a], 4 * (i + n * j))
  }
const halo = new T.DataTexture(px, n, n)
halo.magFilter = T.LinearFilter
halo.needsUpdate = true
const material = new T.SpriteMaterial({
  map: halo,
  color: 0xffa94d,
  transparent: true,
  opacity: 0,
  depthWrite: false,
  blending: T.AdditiveBlending,
})
const canvases = new Set()

// How lit a lantern should look, from the same sky the room shares.
export const lampLevel = ({ night, dusk }) => Math.min(1, Math.max(night, (dusk - 0.35) * 0.9, 0))

export function glow(parent, x, y, z, size) {
  const s = new T.Sprite(material)
  s.position.set(x, y, z)
  s.scale.setScalar(size)
  // Drawn after the lake, so a lamp on the far shore still shows.
  s.renderOrder = 3
  parent.add(s)
  return s
}
// Could lamplight at b reach a? Branches let some through. A hill never does.
export function overGround(a, b) {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 3)
  for (let i = 1; i < n; i++) {
    const f = i / n
    if (height(mix(a.x, b.x, f), mix(a.z, b.z, f)) > mix(a.y, b.y, f)) return false
  }
  return true
}
// How strongly it seeps through the trees at a distance, in metres. Nothing up
// close, where the lamp itself is plain to see, and gone by 90 m.
export const seepAt = (d) => clamp((d - 7) / 9) * (1 - clamp((d - 45) / 45))
const near = 7
let level = 0
export function seep(parent, x, y, z, size) {
  const mat = material.clone(),
    s = new T.Sprite(mat),
    here = new T.Vector3()
  mat.visible = true
  let checked = -1e9,
    clear = false
  s.position.set(x, y, z)
  s.scale.setScalar(size)
  s.renderOrder = 4
  s.layers.set(1)
  s.onBeforeRender = (_, __, camera) => {
    here.setFromMatrixPosition(s.matrixWorld)
    const d = camera.position.distanceTo(here)
    const strength = level * seepAt(d)
    if (strength <= 0 || camera.position.y <= 0) {
      mat.opacity = 0
      return
    }
    const now = performance.now()
    if (now - checked > 250) {
      checked = now
      clear = overGround(camera.position, here)
    }
    mat.opacity = clear ? 0.5 * strength : 0
    // Draw it at the same place on screen but only a few metres off, so trees
    // beyond that let it through and a friend standing in front still hides it.
    here.sub(camera.position).multiplyScalar(near / d).add(camera.position)
    s.matrixWorld.makeScale((size * near) / d, (size * near) / d, 1).setPosition(here)
  }
  parent.add(s)
  return s
}
// Cloth lit from inside, like a tent with a lamp in it.
export const canvas = (mat) => canvases.add(mat)
export function lightLanterns(sky) {
  const k = lampLevel(sky)
  level = k
  material.opacity = 0.85 * k
  material.visible = k > 0.01
  for (const m of canvases) m.emissiveIntensity = 0.5 * k
}
