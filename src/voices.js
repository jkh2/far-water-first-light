// The voices of the basin, made from nothing but arithmetic. Each one takes a
// sample rate and a source of chance and gives back plain samples, so a test,
// a file or a browser can all use the same wolf.
const tau = Math.PI * 2
const smooth = (t) => t * t * (3 - 2 * t)
// Read a curve given as [[seconds, value], ...], easing between its points.
function along(curve, t) {
  if (t <= curve[0][0]) return curve[0][1]
  for (let i = 1; i < curve.length; i++)
    if (t < curve[i][0]) {
      const [a, p] = curve[i - 1],
        [b, q] = curve[i]
      return p + (q - p) * smooth((t - a) / (b - a))
    }
  return curve.at(-1)[1]
}
// Sing one note into `out`: a gliding pitch, its overtones, and some breath.
// `throat` lists resonances [hertz, width, strength] that colour the overtones
// as the pitch moves through them, which is what makes a voice and not a siren.
function sing(out, rate, at, { seconds, pitch, loud, tones, throat, waver = 0, speed = 5, breath = 0, rough = 0, wander = 0.0006 }, r) {
  const n = Math.floor(seconds * rate),
    start = Math.floor(at * rate),
    lean = r() * tau,
    gains = tones.slice()
  let phase = 0,
    drift = 0,
    air = 0,
    body = 0,
    grit = 0
  for (let i = 0; i < n && start + i < out.length; i++) {
    const t = i / rate
    // A living throat never holds a pitch, or a loudness, exactly.
    drift += (r() - 0.5) * wander - drift * 0.0004
    grit += (r() * 2 - 1 - grit) * 0.004
    const f = along(pitch, t) * (1 + waver * Math.sin(tau * speed * t + lean) + drift + grit * rough * 0.12)
    phase += (tau * f) / rate
    if (throat && i % 64 === 0)
      for (let k = 0; k < tones.length; k++) {
        gains[k] = 0
        for (const [hz, wide, strong] of throat) gains[k] += tones[k] * strong * Math.exp(-(((f * (k + 1) - hz) / wide) ** 2))
      }
    let v = 0
    for (let k = 0; k < tones.length; k++)
      if (f * (k + 1) < rate * 0.46) v += gains[k] * Math.sin(phase * (k + 1) + grit * rough * (k + 1) * 4)
    air += (r() * 2 - 1 - air) * 0.25
    body += (air - body) * 0.2
    out[start + i] += (v * (1 + grit * rough * 5) + (air - body * 0.5) * breath) * along(loud, t)
  }
}
const blank = (seconds, rate) => new Float32Array(Math.floor(seconds * rate))
export function level(d, peak = 0.9) {
  let m = 0
  for (const v of d) m = Math.max(m, Math.abs(v))
  if (m) for (let i = 0; i < d.length; i++) d[i] *= peak / m
  return d
}

// One wolf. Climbs out of a moan, wavers at the top, and falls a long way.
export function wolf(rate, r) {
  const top = 560 * (0.86 + 0.28 * r()),
    rise = 0.4 + 0.2 * r(),
    hold = 2.7 + 1.5 * r(),
    end = rise + hold,
    seconds = end + 1.4 + 0.5 * r(),
    pitch = [[0, top * 0.5], [rise, top]],
    out = blank(seconds + 0.1, rate)
  for (let t = rise + 0.5; t < end; t += 0.35 + 0.5 * r()) pitch.push([t, top * (1 + (r() - 0.5) * 0.1 - (0.05 * (t - rise)) / hold)])
  pitch.push([end, top * 0.93], [seconds, top * 0.45])
  sing(out, rate, 0, {
    seconds,
    pitch,
    loud: [[0, 0], [rise * 0.5, 0.4], [rise + 0.3, 0.9], [rise + hold * 0.5, 1], [end, 0.7], [seconds, 0]],
    tones: [1, 0.55, 0.35, 0.16, 0.07],
    throat: [[430, 300, 1], [980, 380, 0.6], [1900, 600, 0.35]],
    waver: 0.003,
    speed: 4.5,
    breath: 0.05,
    rough: 0.35,
    wander: 0.002,
  }, r)
  return level(out)
}
// A great horned owl: hoo, h'HOO, hoo, hoo.
export function owl(rate, r) {
  const f = 300 + 60 * r(),
    out = blank(4, rate)
  for (const [at, long, high, loud] of [[0, 0.34, 1, 0.75], [0.62, 0.13, 1.02, 0.6], [0.82, 0.42, 1.06, 1], [1.85, 0.44, 1, 0.9], [2.85, 0.5, 0.98, 0.85]])
    sing(out, rate, at, {
      seconds: long,
      pitch: [[0, f * high * 0.93], [long * 0.3, f * high], [long, f * high * 0.92]],
      loud: [[0, 0], [long * 0.22, loud], [long * 0.65, loud * 0.8], [long, 0]],
      tones: [1, 0.1, 0.03],
      breath: 0.1,
    }, r)
  return level(out)
}
// A hermit thrush: one long clear note, then a flutter of flute above it.
export function thrush(rate, r) {
  const out = blank(10, rate)
  let at = 0
  for (let phrase = 0; phrase < 3; phrase++) {
    const f = [1950, 2650, 2250, 3000][Math.floor(r() * 4)] * (0.96 + 0.08 * r()),
      first = 0.42 + 0.2 * r()
    sing(out, rate, at, { seconds: first, pitch: [[0, f * 0.99], [0.06, f], [first, f * 0.995]], loud: [[0, 0], [0.09, 0.7], [first * 0.7, 0.8], [first, 0]], tones: [1, 0.04], breath: 0.02 }, r)
    let t = at + first - 0.02
    const steps = [1.5, 1.26, 1.68, 1.34, 1.89, 1.41]
    // Two sides of one throat: slurs that rise and fall, swelling then fading.
    const count = 5 + Math.floor(r() * 4)
    for (let k = 0; k < count; k++) {
      const n = f * steps[Math.floor(r() * 6)],
        m = n * (r() < 0.5 ? 1.16 : 0.84),
        long = 0.07 + 0.13 * r(),
        fade = (0.35 + 0.5 * r()) * (1 - k / (count + 2))
      sing(out, rate, t, { seconds: long, pitch: [[0, n], [long * 0.45, m], [long, n * 1.02]], loud: [[0, 0], [long * 0.35, fade], [long, 0]], tones: [1, 0.05], waver: 0.012, speed: 27 + 14 * r(), breath: 0.02 }, r)
      if (r() < 0.6) sing(out, rate, t + 0.015, { seconds: long, pitch: [[0, m * 1.26], [long, n * 1.31]], loud: [[0, 0], [long * 0.5, fade * 0.4], [long, 0]], tones: [1] }, r)
      t += long * (0.75 + 0.5 * r())
    }
    at += 2.7 + 0.8 * r()
  }
  return level(out)
}

// Sounds that never stop. Each is made a little long, and its tail is folded
// back under its head so the place where it repeats can't be heard.
function loop(seconds, rate, fill) {
  const over = Math.floor(rate * 0.8),
    n = Math.floor(seconds * rate),
    d = new Float32Array(n + over)
  fill(d, rate)
  for (let i = 0; i < over; i++) {
    const f = i / over
    d[i] = d[i] * Math.sqrt(f) + d[n + i] * Math.sqrt(1 - f)
  }
  return level(d.slice(0, n), 0.8)
}
// Running water: a soft rush, and hundreds of small bubbles closing.
export const creek = (rate, r) =>
  loop(11, rate, (d) => {
    let low = 0,
      lower = 0
    for (let i = 0; i < d.length; i++) {
      low += (r() * 2 - 1 - low) * 0.16
      lower += (low - lower) * 0.03
      d[i] = (low - lower) * (0.34 + 0.07 * Math.sin((i / rate) * 1.9) + 0.05 * Math.sin((i / rate) * 5.3))
    }
    for (let k = 0; k < d.length / rate * 46; k++) {
      const at = Math.floor(r() * (d.length - rate * 0.12)),
        f = 320 + 1250 * r() ** 1.8,
        fall = rate * (0.006 + 0.02 * r()),
        loud = 0.03 + 0.2 * r() ** 3,
        rise = (0.15 + 0.5 * r()) / (fall * 5)
      let phase = 0
      for (let i = 0; i < fall * 5; i++) {
        phase += (tau * f * (1 + rise * i)) / rate
        d[at + i] += Math.sin(phase) * loud * Math.min(1, i / (rate * 0.0015)) * Math.exp(-i / fall)
      }
    }
  })
// Small waves reaching a shore, one after another, never quite in time.
export const lapping = (rate, r) =>
  loop(17, rate, (d) => {
    let at = 0
    while (at < d.length / rate - 1) {
      const loud = 0.4 + 0.6 * r(),
        long = 1.5 + 0.9 * r()
      let low = 0,
        lower = 0
      for (let i = 0; i < long * rate; i++) {
        const j = Math.floor(at * rate) + i
        if (j >= d.length) break
        const t = i / (long * rate),
          shape = t < 0.3 ? smooth(t / 0.3) : (1 - (t - 0.3) / 0.7) ** 2
        low += (r() * 2 - 1 - low) * (0.05 + 0.16 * shape)
        lower += (low - lower) * 0.02
        d[j] += (low - lower) * shape * loud
      }
      at += 1.5 + 1.7 * r()
    }
  })

// Open country answering back: a few late echoes off the ridges, dissolving
// into a long soft tail. Used as the shape of the echo, never played itself.
export function valley(rate, r, seconds = 3.2) {
  const d = blank(seconds, rate)
  let low = 0
  for (let i = 0; i < d.length; i++) {
    const t = i / rate
    // Far slopes return less of the high notes, and later.
    low += (r() * 2 - 1 - low) * (0.5 * Math.exp(-t * 1.6) + 0.05) * (22050 / rate)
    d[i] = low * Math.exp(-t * 2.1) * Math.min(1, t / 0.03)
  }
  for (let k = 0; k < 7; k++) {
    const at = Math.floor((0.22 + 1.9 * r()) * rate),
      loud = 1.1 * Math.exp(-at / rate)
    for (let i = 0; i < rate * 0.03 && at + i < d.length; i++) d[at + i] += (r() * 2 - 1) * loud * Math.exp(-i / (rate * 0.008))
  }
  let power = 0
  for (const v of d) power += v * v
  for (let i = 0; i < d.length; i++) d[i] /= Math.sqrt(power)
  return d
}
