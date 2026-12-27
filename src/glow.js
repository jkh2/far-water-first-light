import * as T from 'three'
import { clamp } from './land.js'
import { overGround } from './sight.js'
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
const disc = new T.DataTexture(px, n, n)
disc.magFilter = T.LinearFilter
disc.needsUpdate = true
const material = new T.SpriteMaterial({
  map: disc,
  color: 0xffa94d,
  transparent: true,
  opacity: 0,
  depthWrite: false,
  blending: T.AdditiveBlending,
})
// A halo of its own colour and brightness, for something that isn't a lamp.
export function halo(color) {
  const m = material.clone()
  m.color.set(color)
  m.visible = true
  return m
}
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
// How strongly it seeps through the trees at a distance, in metres. Nothing up
// close, where the lamp itself is plain to see, and gone by 90 m.
export const seepAt = (d) => clamp((d - 7) / 9) * (1 - clamp((d - 45) / 45))
const near = 7
let level = 0
export const lampsLit = () => level
export function seep(parent, x, y, z, size, power = () => level, reach = 1) {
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
    const strength = power() * seepAt(d / reach)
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
