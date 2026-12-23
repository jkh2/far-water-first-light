// Everything you hear out in the open: wind that belongs to the place you are
// standing, water from the side it lies on, and whoever is calling.
import { height, ramp } from './land.js'
import { forest } from './forest.js'
import { nearestWater } from './senses.js'
import { elapsedAt } from './clock.js'
import { callsBetween } from './wild.js'
import { toward } from './sound.js'
import { wolf, owl, thrush, creek, lapping, valley } from './voices.js'

const rate = 22050,
  singers = { wolf, owl, thrush },
  // How loud each is at its best, how much of it is echo, and how far it can
  // travel before the high notes are gone.
  manner = {
    wolf: { gain: 0.3, echo: 0.55, dulls: 900 },
    owl: { gain: 0.36, echo: 0.22, dulls: 260 },
    thrush: { gain: 0.26, echo: 0.3, dulls: 240 },
  }
export function openAir(audio) {
  const ears = audio.createBiquadFilter(),
    all = audio.createGain(),
    echo = audio.createConvolver(),
    chance = Math.random
  ears.type = 'lowpass'
  ears.frequency.value = 20000
  all.connect(ears).connect(audio.destination)
  const asBuffer = (channels, at = rate) => {
    const b = audio.createBuffer(channels.length, channels[0].length, at)
    channels.forEach((c, i) => b.copyToChannel(c, i))
    return b
  }
  echo.normalize = false
  // An echo, unlike a recording, has to be made at the sound card's own rate.
  const own = audio.sampleRate
  echo.buffer = asBuffer([valley(own, chance), valley(own, chance)], own)
  echo.connect(all)
  const place = () => {
    const p = audio.createPanner()
    p.panningModel = 'HRTF'
    // Loudness follows our own rules for each voice. This only sets the side.
    p.rolloffFactor = 0
    return p
  }
  function face(p, me, at, ease = 0.06) {
    const v = toward(me, at),
      n = Math.hypot(v.x, v.y, v.z) || 1,
      now = audio.currentTime
    p.positionX.setTargetAtTime(v.x / n, now, ease)
    p.positionY.setTargetAtTime(v.y / n, now, ease)
    p.positionZ.setTargetAtTime(v.z / n, now, ease)
  }
  function steady(samples, to) {
    const src = audio.createBufferSource(),
      gain = audio.createGain()
    src.buffer = asBuffer([samples])
    src.loop = true
    gain.gain.value = 0
    src.connect(gain).connect(to)
    src.start(0, chance() * src.buffer.duration)
    return gain
  }

  // Wind: a low body everywhere, and a hush that only branches make.
  const hiss = new Float32Array(rate * 9)
  for (let i = 0; i < hiss.length; i++) hiss[i] = chance() - 0.5
  const wind = [
    { type: 'lowpass', hz: 300, sway: 0.4, every: 9.2 },
    { type: 'bandpass', hz: 1150, sway: 0.35, every: 6.1 },
  ].map(({ type, hz, sway, every }) => {
    const f = audio.createBiquadFilter(),
      slow = audio.createOscillator(),
      depth = audio.createGain()
    f.type = type
    f.frequency.value = hz
    f.Q.value = 0.5
    slow.frequency.value = 1 / every
    depth.gain.value = hz * sway
    slow.connect(depth).connect(f.frequency)
    slow.start()
    f.connect(all)
    return steady(hiss, f)
  })
  const banks = [
    { flowing: true, make: creek, reach: 38, gain: 0.5 },
    { flowing: false, make: lapping, reach: 16, gain: 0.3 },
  ].map((w) => {
    const p = place()
    p.connect(all)
    return { ...w, p, level: steady(w.make(rate, chance), p) }
  })

  // A few takes of each voice, made one at a time so nothing stutters.
  const takes = { wolf: [], owl: [], thrush: [] }
  const toMake = [1, 2, 3].flatMap(() => Object.keys(singers))
  function rehearse() {
    const kind = toMake.shift()
    if (!kind) return
    takes[kind].push(asBuffer([singers[kind](rate, chance)]))
    setTimeout(rehearse, 120)
  }
  rehearse()

  const calling = new Set()
  function call(c, me) {
    const list = takes[c.kind]
    if (!list.length) return
    const { gain, echo: wet, dulls } = manner[c.kind],
      src = audio.createBufferSource(),
      far = audio.createBiquadFilter(),
      dry = audio.createGain(),
      send = audio.createGain(),
      p = place()
    src.buffer = list[Math.floor(c.seed * list.length) % list.length]
    src.playbackRate.value = 0.93 + 0.14 * ((c.seed * 7) % 1)
    far.type = 'lowpass'
    far.frequency.value = Math.max(900, 9000 / (1 + c.d / dulls))
    dry.gain.value = gain * c.loud
    // The farther a voice, the more of it reaches you off the hills.
    send.gain.value = gain * c.loud * wet * (0.5 + Math.min(1, c.d / 900))
    src.connect(far)
    far.connect(dry).connect(p).connect(all)
    far.connect(send).connect(echo)
    const live = { p, at: c }
    calling.add(live)
    face(p, me, c, 0.001)
    src.onended = () => {
      calling.delete(live)
      p.disconnect()
      send.disconnect()
    }
    src.start()
  }

  let heardTo = null,
    lookAt = 0
  return {
    calling,
    draw(me, time) {
      for (const { p, at } of calling) face(p, me, at)
      const now = audio.currentTime
      if (now < lookAt || audio.state !== 'running') return
      lookAt = now + 0.25
      ears.frequency.setTargetAtTime(me.under ? 420 : 20000, now, 0.12)
      all.gain.setTargetAtTime(me.under ? 0.5 : 1, now, 0.12)
      const h = height(me.x, me.z),
        trees = h > 1 ? ramp(0.42, 0.62, forest(me.x, me.z)) : 0,
        high = ramp(30, 130, h)
      wind[0].gain.setTargetAtTime(0.12 + 0.2 * high, now, 1.5)
      wind[1].gain.setTargetAtTime(0.012 + 0.075 * trees + 0.06 * high, now, 1.5)
      const w = nearestWater(me.x, me.z)
      for (const b of banks) {
        const near = w && w.flowing === b.flowing ? Math.max(0, 1 - w.distance / b.reach) : 0
        b.level.gain.setTargetAtTime(b.gain * near ** 1.7, now, 0.4)
        if (near) {
          const a = ((w.bearing ?? 0) * Math.PI) / 180,
            // Standing in it, the sound is simply underneath you.
            d = Math.max(w.distance, 0.01)
          face(b.p, me, { x: me.x + Math.sin(a) * d, y: (me.y ?? 0) - 1, z: me.z - Math.cos(a) * d }, 0.3)
        }
      }
      const to = elapsedAt(time)
      // After a pause or a corrected clock, begin again from now.
      if (heardTo === null || to < heardTo - 1000 || to - heardTo > 4000) heardTo = to - 250
      if (to > heardTo) {
        for (const c of callsBetween(heardTo, to, me.x, me.z)) call(c, me)
        heardTo = to
      }
    },
  }
}
