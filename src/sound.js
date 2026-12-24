// Sound that comes from somewhere. Louder as you near it, and from the side it
// is really on, as James asked. Everything here is made in code, so there is
// nothing to download and nobody's recording to credit.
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
// A squirrel giving somebody a piece of its mind.
export function chatter(audio) {
  const out = audio.createPanner(),
    gain = audio.createGain(),
    src = audio.createBufferSource()
  out.panningModel = 'HRTF'
  out.distanceModel = 'inverse'
  out.refDistance = 2.5
  out.rolloffFactor = 1.2
  gain.gain.value = 0
  src.buffer = noiseBuffer(audio, 8, (d, rate) => {
    let at = 0.1
    while (at < 7.6) {
      const n = 4 + Math.floor(Math.random() * 9)
      for (let k = 0; k < n && at < 7.8; k++) {
        const o = Math.floor(at * rate),
          long = rate * 0.045,
          pitch = 2900 - 60 * k + 240 * Math.random()
        for (let i = 0; i < long; i++) {
          const f = i / long
          d[o + i] += 0.3 * Math.sin(Math.PI * f) ** 0.7 * (0.55 * Math.sin((2 * Math.PI * pitch * (1 - 0.45 * f) * i) / rate) + 0.45 * (Math.random() * 2 - 1))
        }
        at += 0.085 + 0.02 * Math.random()
      }
      at += 0.35 + 0.9 * Math.random()
    }
  })
  src.loop = true
  src.connect(gain).connect(out).connect(audio.destination)
  src.start()
  return { out, gain, audio }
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
