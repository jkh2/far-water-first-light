// Biscuit's voice, made from nothing but arithmetic: a small dog with a big
// opinion. Plain samples again, so a test, a file or a browser can share him.
import { level } from './voices.js'
const tau = Math.PI * 2
const between = (curve, u) => {
  for (let i = 1; i < curve.length; i++)
    if (u <= curve[i][0]) {
      const [a, p] = curve[i - 1],
        [b, q] = curve[i]
      return p + ((q - p) * (u - a)) / (b - a || 1)
    }
  return curve.at(-1)[1]
}
// Folds of the throat slapping shut, then a mouth that opens and closes around
// the noise. `mouth` is a list of resonances whose pitch moves with the jaw.
function speak(rate, r, { seconds, pitch, loud, mouth, breath, rough, flutter = 0, bite }) {
  const n = Math.floor(seconds * rate),
    out = new Float32Array(n),
    rings = mouth.map(() => [0, 0])
  let phase = 0,
    wobble = 0,
    air = 0
  for (let i = 0; i < n; i++) {
    const u = i / n
    wobble += (r() * 2 - 1 - wobble) * 0.02
    const f = between(pitch, u) * (1 + wobble * rough)
    phase += f / rate
    const turn = phase % 1,
      // A quick closing and a long silence is what gives a bark its edge.
      fold = turn < 0.55 ? Math.sin((Math.PI * turn) / 0.55) ** 2 : 0,
      // Every other slap a little weaker, which is the hoarseness in him.
      odd = Math.floor(phase) % 2 ? 1 - rough * 0.8 : 1
    air = r() * 2 - 1
    const push = (fold * odd - 0.28) * (1 - breath) + air * breath * (0.35 + fold),
      shake = flutter ? 0.35 + 0.65 * Math.max(0, Math.sin(tau * flutter * (i / rate) + wobble * 9)) ** 2 : 1
    let v = 0
    mouth.forEach(({ hz, wide, strong }, k) => {
      const w = (tau * between(hz, u)) / rate,
        q = Math.exp((-Math.PI * wide) / rate),
        [a, b] = rings[k],
        y = push * (1 - q) + 2 * q * Math.cos(w) * a - q * q * b
      rings[k] = [y, a]
      v += (y - b) * strong
    })
    out[i] = Math.tanh(v * bite) * between(loud, u) * shake
  }
  return level(out)
}
// One bark. High, short and cracked in the middle, like a thrown door.
// `size` is 1 for him; a bigger dog is lower all the way down his throat.
export function bark(rate, r, size = 1) {
  const f = 430 * size * (0.92 + 0.16 * r()),
    open = 0.95 + 0.1 * r()
  return speak(rate, r, {
    seconds: (0.16 + 0.04 * r()) / size ** 0.5,
    pitch: [[0, f * 0.72], [0.2, f * 1.55], [0.45, f * 1.3], [1, f * 0.55]],
    loud: [[0, 0], [0.05, 1], [0.4, 0.85], [0.7, 0.35], [1, 0]],
    mouth: [
      { hz: [[0, 560 * size], [0.3, 1050 * open * size], [1, 620 * size]], wide: 420, strong: 1 },
      { hz: [[0, 1600 * size], [0.3, 2150 * open * size], [1, 1700 * size]], wide: 700, strong: 1.1 },
      { hz: [[0, 3500 * size], [1, 3700 * size]], wide: 1300, strong: 1.1 },
    ],
    breath: 0.34,
    rough: 0.75,
    bite: 3.2,
  })
}
// A growl through shut teeth, swelling and sinking with his breath.
export function growl(rate, r, size = 1) {
  const f = 92 * size * (0.93 + 0.14 * r())
  return speak(rate, r, {
    seconds: 1.5 + 0.7 * r(),
    pitch: [[0, f * 0.9], [0.4, f * 1.14], [1, f * 0.86]],
    loud: [[0, 0], [0.18, 0.7], [0.5, 1], [0.8, 0.6], [1, 0]],
    mouth: [
      { hz: [[0, 300 * size], [0.5, 380 * size], [1, 310 * size]], wide: 200, strong: 1 },
      // Measured from a real small dog, whose growl rings here.
      { hz: [[0, 900 * size], [1, 950 * size]], wide: 150, strong: 1.3 },
      { hz: [[0, 2500 * size], [1, 2400 * size]], wide: 700, strong: 0.2 },
    ],
    breath: 0.3,
    rough: 0.4,
    flutter: 27,
    bite: 4,
  })
}
// When each bark in a burst goes off, in seconds. Never quite even.
export function burst(how, r) {
  if (how !== 'bark') return [0]
  const at = [0]
  for (let i = 1 + Math.floor(r() * 3); i > 0; i--) at.push(at.at(-1) + 0.27 + 0.16 * r())
  return at
}
