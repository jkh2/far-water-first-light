// Everything you hear out in the open: wind that belongs to the place you are
// standing, water from the side it lies on, and whoever is calling.
import { height, ramp } from './land.js'
import { forest } from './forest.js'
import { nearestWater } from './senses.js'
import { elapsedAt } from './clock.js'
import { callsBetween } from './wild.js'
import { toward, createStrokes, strokes, atDepth } from './sound.js'
import { birdsong } from './birdsong.js'
import { eye } from './motion.js'
import { wolf, owl, thrush, creek, lapping, valley, level } from './voices.js'

const rate = 22050,
  singers = { wolf, owl, thrush },
  // How loud each is at its best, how much of it is echo, and how far it can
  // travel before the high notes are gone.
  // Real animals, once they have loaded. See src/sounds/README.md for whose
  // voices they are. Until then, or without a network, ours stand in.
  recorded = [
    // [kind, file, from, seconds]
    ['wolf', 'wolf-denali.mp3', 0, 4.4],
    ['wolf', 'wolf-denali.mp3', 0, 8.38],
    ['pack', 'wolves-fws.ogg', 0, 28.3],
    ['thrush', 'thrush-yosemite.ogg', 0, 99],
  ],
  manner = {
    wolf: { gain: 0.17, echo: 0.4, dulls: 900 },
    pack: { gain: 0.2, echo: 0.3, dulls: 900 },
    owl: { gain: 0.36, echo: 0.22, dulls: 260 },
    thrush: { gain: 0.26, echo: 0.3, dulls: 240 },
  }
export function openAir(audio, loud = () => 1) {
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
  // Wind, water and animals each pass through their own knob.
  const knobs = Object.fromEntries(['wind', 'streams', 'animals'].map((k) => [k, audio.createGain()]))
  for (const k in knobs) knobs[k].connect(all)
  echo.normalize = false
  // An echo, unlike a recording, has to be made at the sound card's own rate.
  const own = audio.sampleRate
  echo.buffer = asBuffer([valley(own, chance), valley(own, chance)], own)
  echo.connect(knobs.animals)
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
    f.connect(knobs.wind)
    return steady(hiss, f)
  })
  const banks = [
    { flowing: true, make: creek, reach: 38, gain: 0.5 },
    { flowing: false, make: lapping, reach: 16, gain: 0.3 },
  ].map((w) => {
    const p = place()
    p.connect(knobs.streams)
    return { ...w, p, level: steady(w.make(rate, chance), p) }
  })

  // Something long and quiet that goes round and round, once it has loaded.
  const always = (file, to) =>
    fetch('sounds/' + file)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((bytes) => audio.decodeAudioData(bytes))
      .then((whole) => {
        const src = audio.createBufferSource(),
          gain = audio.createGain()
        gain.gain.value = 0
        src.buffer = whole
        src.loop = true
        src.connect(gain).connect(to)
        src.start(0, chance() * whole.duration)
        return gain
      })
      .catch(() => null)
  // Birds in the trees by day, and the lake from inside it. That one goes round
  // the muffling: it is already what water does to sound.
  let birds = null,
    shallows = null,
    deep = null
  always('forest-day.ogg', knobs.animals).then((g) => (birds = g))
  always('underwater.ogg', audio.destination).then((g) => (shallows = g))
  always('deep.ogg', audio.destination).then((g) => (deep = g))

  // A few takes of each voice, made one at a time so nothing stutters.
  const takes = { wolf: [], owl: [], thrush: [], pack: [] }
  const toMake = [1, 2, 3].flatMap(() => Object.keys(singers))
  function rehearse() {
    const kind = toMake.shift()
    if (!kind) return
    takes[kind].push(asBuffer([singers[kind](rate, chance)]))
    setTimeout(rehearse, 120)
  }
  rehearse()

  // Cut one call out of a recording: one channel, an even loudness, soft edges.
  function cut(whole, from, seconds) {
    const at = whole.sampleRate,
      a = Math.floor(from * at),
      n = Math.min(whole.length - a, Math.floor(seconds * at)),
      d = new Float32Array(n),
      soft = at * 0.12
    for (let c = 0; c < whole.numberOfChannels; c++) {
      const s = whole.getChannelData(c)
      for (let i = 0; i < n; i++) d[i] += s[a + i]
    }
    level(d)
    for (let i = 0; i < n; i++) d[i] *= Math.min(1, i / soft, (n - 1 - i) / (soft * 3))
    return asBuffer([d], at)
  }
  const real = { wolf: [], thrush: [], pack: [] }
  for (const file of new Set(recorded.map((r) => r[1])))
    fetch('sounds/' + file)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((bytes) => audio.decodeAudioData(bytes))
      .then((whole) => {
        for (const [kind, name, from, seconds] of recorded) if (name === file) real[kind].push(cut(whole, from, seconds))
      })
      .catch(() => {})

  const calling = new Set()
  function call(c, me) {
    // A pack that hasn't loaded is one of our own wolves, alone.
    const list = real[c.kind]?.length ? real[c.kind] : takes[c.kind].length ? takes[c.kind] : c.kind === 'pack' ? takes.wolf : []
    if (!list.length) return
    const { gain, echo: wet, dulls } = manner[c.kind],
      src = audio.createBufferSource(),
      far = audio.createBiquadFilter(),
      dry = audio.createGain(),
      send = audio.createGain(),
      p = place()
    src.buffer = list[Math.floor(((c.at % 1009) / 1009) * list.length)]
    src.playbackRate.value = 0.94 + 0.12 * ((c.seed * 7 + (c.at % 977) / 977) % 1)
    far.type = 'lowpass'
    far.frequency.value = Math.max(900, 9000 / (1 + c.d / dulls))
    dry.gain.value = gain * c.loud
    // The farther a voice, the more of it reaches you off the hills.
    send.gain.value = gain * c.loud * wet * (0.5 + Math.min(1, c.d / 900))
    src.connect(far)
    far.connect(dry).connect(p).connect(knobs.animals)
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

  let arms = null
  const stroke = createStrokes(chance)
  fetch('sounds/strokes.ogg')
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((bytes) => audio.decodeAudioData(bytes))
    .then((whole) => (arms = whole))
    .catch(() => {})
  function pull(n) {
    const src = audio.createBufferSource(),
      gain = audio.createGain()
    src.buffer = arms
    src.playbackRate.value = 0.94 + 0.12 * chance()
    gain.gain.value = 1.5 * loud('streams') * (0.7 + 0.3 * chance())
    src.connect(gain).connect(audio.destination)
    src.onended = () => gain.disconnect()
    src.start(0, n * strokes.long, strokes.long - 0.02)
  }

  let heardTo = null,
    lookAt = 0
  return {
    calling,
    real,
    draw(me, time) {
      for (const { p, at } of calling) face(p, me, at)
      const now = audio.currentTime
      const n = stroke(me, now)
      if (n !== null && arms && audio.state === 'running') pull(n)
      for (const k in knobs) knobs[k].gain.setTargetAtTime(loud(k), now, 0.08)
      if (now < lookAt || audio.state !== 'running') return
      lookAt = now + 0.25
      ears.frequency.setTargetAtTime(me.under ? 420 : 20000, now, 0.12)
      all.gain.setTargetAtTime(me.under ? 0.5 : 1, now, 0.12)
      const lake = atDepth(me.under ? -(me.y + eye) : 0),
        slow = me.under ? 0.4 : 0.12
      shallows?.gain.setTargetAtTime(1.4 * lake.shallow * loud('streams'), now, slow)
      deep?.gain.setTargetAtTime(1.6 * lake.deep * loud('streams'), now, slow)
      const h = height(me.x, me.z),
        trees = h > 1 ? ramp(0.42, 0.62, forest(me.x, me.z)) : 0,
        high = ramp(30, 130, h)
      wind[0].gain.setTargetAtTime(0.12 + 0.2 * high, now, 1.5)
      wind[1].gain.setTargetAtTime(0.012 + 0.075 * trees + 0.06 * high, now, 1.5)
      birds?.gain.setTargetAtTime(0.75 * birdsong(time.hour) * (0.12 + 0.88 * trees) * (1 - high), now, 2)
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
