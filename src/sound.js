// Sound that comes from somewhere. Louder as you near it, and from the side it
// is really on, as James asked. Whose recordings they are is in src/sounds.
import { ramp } from './land.js'
function noiseBuffer(audio, seconds, fill) {
  const b = audio.createBuffer(1, Math.floor(audio.sampleRate * seconds), audio.sampleRate)
  fill(b.getChannelData(0), audio.sampleRate)
  return b
}
// Which way a sound lies from someone facing `yaw`: x to their right, z behind.
export function toward(me, at) {
  const dx = at.x - me.x,
    dz = at.z - me.z,
    c = Math.cos(me.yaw),
    s = Math.sin(me.yaw)
  return { x: dx * c - dz * s, y: (at.y ?? 0) - (me.y ?? 0), z: dx * s + dz * c }
}
export function crackle(audio) {
  const out = audio.createPanner(),
    gain = audio.createGain()
  out.panningModel = 'HRTF'
  out.distanceModel = 'inverse'
  out.refDistance = 1.8
  out.rolloffFactor = 1.3
  gain.gain.value = 0
  // A soft roar with pops scattered over it, long enough not to seem to repeat.
  const pops = noiseBuffer(audio, 11, (d, rate) => {
    for (let k = 0; k < 90; k++) {
      const at = Math.floor(Math.random() * (d.length - rate * 0.06)),
        loud = 0.12 + 0.75 * Math.random() ** 4,
        fall = rate * (0.0015 + 0.009 * Math.random())
      for (let i = 0; i < fall * 6; i++) d[at + i] += (Math.random() * 2 - 1) * loud * Math.exp(-i / fall)
    }
  })
  const roar = noiseBuffer(audio, 7, (d) => {
    let low = 0
    for (let i = 0; i < d.length; i++) {
      low += (Math.random() * 2 - 1 - low) * 0.022
      d[i] = low * (1.7 + 0.5 * Math.sin((i / d.length) * Math.PI * 6))
    }
  })
  for (const [buffer, level] of [[pops, 0.8], [roar, 0.75]]) {
    const src = audio.createBufferSource(),
      g = audio.createGain()
    src.buffer = buffer
    src.loop = true
    g.gain.value = level
    src.connect(g).connect(gain)
    src.start()
  }
  gain.connect(out).connect(audio.destination)
  return { out, gain, audio }
}
// A squirrel giving somebody a piece of its mind: one recorded scolding, said
// again and again with breaths between and never twice at quite the same pitch.
// Until it has loaded, or if it can't, the squirrel only looks cross.
export function chatter(audio, file = 'sounds/squirrel.ogg', carries = 2.5) {
  const out = audio.createPanner(),
    gain = audio.createGain()
  out.panningModel = 'HRTF'
  out.distanceModel = 'inverse'
  // Within this many metres it is as loud as it gets.
  out.refDistance = carries
  out.rolloffFactor = 1.2
  gain.gain.value = 0
  gain.connect(out).connect(audio.destination)
  fetch(file)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((bytes) => audio.decodeAudioData(bytes))
    .then((whole) => {
      const src = audio.createBufferSource()
      src.buffer = noiseBuffer(audio, tirade(whole.duration), (d) => scold(d, whole))
      src.loop = true
      src.connect(gain)
      src.start()
    })
    .catch(() => {})
  return { out, gain, audio }
}
const says = [
  { rate: 1, rest: 1.1 },
  { rate: 1.05, rest: 0.6 },
  { rate: 0.96, rest: 2.2 },
  { rate: 1.02, rest: 1.6 },
]
// A long recording already has its own pauses, and needs no help from us.
const parts = (long) => (long > 8 ? [{ rate: 1, rest: 0.8 }] : says)
export const tirade = (long) => parts(long).reduce((t, { rate, rest }) => t + long / rate + rest, 0)
export function scold(d, whole) {
  let at = 0
  const from = whole.getChannelData(0),
    own = whole.sampleRate
  for (const { rate, rest } of parts(from.length / own)) {
    const n = Math.floor((from.length - 1) / rate),
      soft = own * 0.03
    for (let i = 0; i < n && at + i < d.length; i++) {
      const p = i * rate,
        k = Math.floor(p),
        edge = Math.min(1, i / soft, (n - i) / soft)
      d[at + i] = (from[k] + (from[k + 1] - from[k]) * (p - k)) * edge
    }
    at += n + Math.floor(rest * own)
  }
}
// When a swimmer under water takes a stroke: about every arm's length of water,
// never hurried, and never the same one twice running. Hanging still is silent.
export const strokes = { count: 12, long: 1.4, reach: 1.9, beat: 0.85 }
export function createStrokes(chance = Math.random) {
  let was = null,
    gone = 0,
    last = -Infinity,
    n = -1
  return (me, now) => {
    const step = was ? Math.hypot(me.x - was.x, me.y - was.y, me.z - was.z) : 0
    // Just gone under, so the first pull is heard at once.
    if (me.under && !was?.under) gone = strokes.reach
    was = { x: me.x, y: me.y, z: me.z, under: me.under }
    if (!me.under || step > 5) return null
    gone = Math.min(gone + step, strokes.reach)
    if (!step || gone < strokes.reach || now - last < strokes.beat) return null
    gone = 0
    last = now
    n = (n + 1 + Math.floor(chance() * (strokes.count - 1))) % strokes.count
    return n
  }
}
// How much of the shallows and how much of the deep you hear, by how far your
// ears are under.
export function atDepth(down) {
  if (!(down > 0)) return { shallow: 0, deep: 0 }
  const d = ramp(2.5, 13, down)
  return { shallow: 1 - 0.65 * d, deep: d }
}
// Something that happens once, where it happened. Fetched the first time only.
const once = new Map()
export async function playOnce(audio, file, me, at, loud, carries = 6) {
  try {
    if (!once.has(file)) once.set(file, fetch(file).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => audio.decodeAudioData(b)))
    const src = audio.createBufferSource(),
      gain = audio.createGain(),
      out = audio.createPanner(),
      p = toward(me, at)
    src.buffer = await once.get(file)
    out.panningModel = 'HRTF'
    out.distanceModel = 'inverse'
    out.refDistance = carries
    out.rolloffFactor = 1.2
    out.positionX.value = p.x
    out.positionY.value = p.y
    out.positionZ.value = p.z
    gain.gain.value = loud
    src.connect(gain).connect(out).connect(audio.destination)
    src.onended = () => out.disconnect()
    src.start()
  } catch {
    once.delete(file)
  }
}
export function placeSound({ out, gain, audio }, me, at, loud) {
  const now = audio.currentTime
  gain.gain.setTargetAtTime(at ? loud * (me.under ? 0.12 : 0.9) : 0, now, 0.25)
  if (!at) return
  const p = toward(me, at)
  out.positionX.setTargetAtTime(p.x, now, 0.06)
  out.positionY.setTargetAtTime(p.y, now, 0.06)
  out.positionZ.setTargetAtTime(p.z, now, 0.06)
}
