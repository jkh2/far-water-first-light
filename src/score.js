// Music, seldom. James made this song for Farwater. It has a beginning, a height
// and an end, so it isn't left running. It greets you once, the first time you
// turn your sound on, as an opening title would. After that it comes when you
// reach a lake you have never stood beside, when you top a summit, and at sunrise
// if you stayed out all night. Settings can play it whenever you like. Most of the time the wind and the animals have the place to themselves.
import { height } from './land.js'
export const restMs = 40 * 60 * 1000
const apart = { lake: 600, summit: 300 },
  most = 400,
  file = 'sounds/first-sight.mp3'
const spots = (list) => (Array.isArray(list) ? list : []).filter((p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)).slice(-most)
export const createScore = (saved) => ({ lake: spots(saved?.lake), summit: spots(saved?.summit), welcomed: saved?.welcomed === true, last: null, since: null, quiet: 0 })
export const savedScore = ({ lake, summit, welcomed }) => ({ lake, summit, welcomed })
export const atShore = (x, z) => {
  const h = height(x, z)
  if (h > 1.6 || h < -0.4) return false
  // Beside open water, not a creek or a puddle.
  let wet = 0
  for (const r of [15, 30, 45]) for (let i = 0; i < 8; i++) if (height(x + r * Math.sin((i * Math.PI) / 4), z + r * Math.cos((i * Math.PI) / 4)) < -0.5) wet++
  return wet >= 7
}
export const atSummit = (x, z) => {
  const h = height(x, z)
  if (h < 110) return false
  for (const r of [18, 45]) for (let i = 0; i < 8; i++) if (height(x + r * Math.sin((i * Math.PI) / 4), z + r * Math.cos((i * Math.PI) / 4)) > h + 0.5) return false
  return true
}
const nearest = (list, x, z) => Math.min(Infinity, ...list.map((p) => Math.hypot(p[0] - x, p[1] - z)))
// Call it about once a second. Returns why the music should start, or ''.
export function moment(w, { x, z }, { day, hour }, now, busy = false) {
  // Waking somewhere, or being carried there, is not the same as arriving.
  const arrived = w.last && Math.hypot(x - w.last.x, z - w.last.z) < 60
  let why = ''
  for (const [kind, here] of [['lake', atShore], ['summit', atSummit]]) {
    if (!here(x, z)) continue
    const d = nearest(w[kind], x, z)
    if (arrived && d > apart[kind]) why ||= kind
    // Every stretch you walk is known from then on, so one shore is one arrival.
    if (d > 100) w[kind] = [...w[kind], [Math.round(x), Math.round(z)]].slice(-most)
  }
  // Out since before four, and here to see it.
  const total = day * 24 + hour
  if (!arrived) w.since = total
  w.since ??= total
  if (w.last && w.last.total < day * 24 + 6 && total >= day * 24 + 6 && total - w.last.total < 1 && w.since < day * 24 + 4) why ||= 'sunrise'
  w.last = { x, z, total }
  if (!why || busy || now < w.quiet) return ''
  w.quiet = now + restMs
  return why
}
export function attachScore({ storage, key, loud }) {
  let saved = null
  try {
    saved = JSON.parse(storage.getItem(key))
  } catch {}
  const w = createScore(saved)
  let audio = null,
    song = null,
    next = 0
  function stop(seconds) {
    if (!song) return
    const { gain, source } = song,
      now = audio.currentTime
    song = null
    gain.gain.cancelScheduledValues(now)
    gain.gain.setTargetAtTime(0, now, seconds / 4)
    source.stop(now + seconds)
  }
  async function play() {
    const mine = (song = {})
    try {
      const reply = await fetch(file)
      if (!reply.ok) throw Error()
      const buffer = await audio.decodeAudioData(await reply.arrayBuffer())
      if (song !== mine) return
      const source = audio.createBufferSource(),
        gain = audio.createGain()
      source.buffer = buffer
      gain.gain.value = loud()
      source.connect(gain).connect(audio.destination)
      source.onended = () => song?.source === source && (song = null)
      source.start()
      Object.assign(mine, { source, gain })
    } catch {
      if (song === mine) song = null
    }
  }
  const save = () => {
    try {
      storage.setItem(key, JSON.stringify(savedScore(w)))
    } catch {}
  }
  return {
    listen: (ctx) => (audio = ctx),
    welcome() {
      if (w.welcomed || !loud()) return
      w.welcomed = true
      w.quiet = Date.now() + restMs
      save()
      play()
    },
    // For the button. Says whether it is playing now.
    toggle() {
      if (song) return (song.source ? stop(1.5) : (song = null)), false
      if (audio?.state !== 'running') return false
      play()
      return true
    },
    get playing() {
      return !!song?.source
    },
    // `hush`: something is after you, or the radio is on. `away`: nobody is walking.
    draw(me, time, t, { hush = false, away = false } = {}) {
      if (song?.source) {
        if (hush) stop(3)
        else song.gain.gain.setTargetAtTime(loud(), audio.currentTime, 0.2)
      } else if (song && hush) song = null
      if (t < next || away) return
      next = t + 1
      const known = w.lake.length + w.summit.length,
        ready = audio?.state === 'running' && loud() > 0
      if (moment(w, me, time, Date.now(), hush || !ready || !!song)) play()
      if (w.lake.length + w.summit.length !== known) save()
    },
  }
}
