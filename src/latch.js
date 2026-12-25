// A door made in code: a dry creak as it swings, then wood meeting wood and the
// iron latch dropping. Heard from the side the door is on.
export function knock(audio, open, { gain = 1, side = 0 } = {}) {
  if (!(gain > 0.001) || audio.state !== 'running') return
  const now = audio.currentTime,
    out = audio.createGain(),
    pan = audio.createStereoPanner()
  out.gain.value = gain
  pan.pan.value = side
  out.connect(pan).connect(audio.destination)
  const thud = (at, pitch, long, loud) => {
    const o = audio.createOscillator(),
      g = audio.createGain()
    o.type = 'triangle'
    o.frequency.setValueAtTime(pitch, at)
    o.frequency.exponentialRampToValueAtTime(pitch * 0.55, at + long)
    g.gain.setValueAtTime(loud, at)
    g.gain.exponentialRampToValueAtTime(0.0001, at + long)
    o.connect(g).connect(out)
    o.start(at)
    o.stop(at + long)
  }
  // The creak is a slow run of little clicks through a narrow wooden throat.
  const long = open ? 0.55 : 0.3,
    n = Math.ceil(audio.sampleRate * long),
    buffer = audio.createBuffer(1, n, audio.sampleRate),
    d = buffer.getChannelData(0)
  for (let i = 0, next = 0; i < n; i++) {
    if (i < next) continue
    d[i] = 0.5 + Math.random() * 0.5
    next = i + audio.sampleRate / (42 + 50 * (i / n) + Math.random() * 22)
  }
  const creak = audio.createBufferSource(),
    throat = audio.createBiquadFilter(),
    soft = audio.createGain()
  creak.buffer = buffer
  throat.type = 'bandpass'
  throat.frequency.value = 720
  throat.Q.value = 5
  soft.gain.setValueAtTime(0, now)
  soft.gain.linearRampToValueAtTime(0.9, now + 0.05)
  soft.gain.linearRampToValueAtTime(0, now + long)
  creak.connect(throat).connect(soft).connect(out)
  creak.start(now + 0.04)
  if (open) {
    // The latch lifts first.
    thud(now, 1900, 0.035, 0.12)
    thud(now + 0.012, 260, 0.06, 0.2)
  } else {
    thud(now + 0.34, 112, 0.2, 0.9)
    thud(now + 0.345, 310, 0.07, 0.35)
    thud(now + 0.43, 2100, 0.04, 0.14)
  }
}
