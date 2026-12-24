// Hearing one another. A Home's own voice comes from where it stands. Hold V to
// speak: the microphone is open only while the key is down, and what you said
// goes into the room as words.
import { toward } from './sound.js'
export const hearingRange = 60
export const earshot = (d) => Math.max(0, Math.min(1, 3.2 / Math.max(d, 3.2))) * Math.max(0, Math.min(1, (hearingRange - d) / 15))
const rate = 16000
// Sixteen-bit mono WAV, which any speech program can read.
export function wav(samples, at = rate) {
  const b = new DataView(new ArrayBuffer(44 + samples.length * 2)),
    text = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  b.setUint32(4, 36 + samples.length * 2, true)
  text(8, 'WAVEfmt ')
  b.setUint32(16, 16, true)
  b.setUint16(20, 1, true)
  b.setUint16(22, 1, true)
  b.setUint32(24, at, true)
  b.setUint32(28, at * 2, true)
  b.setUint16(32, 2, true)
  b.setUint16(34, 16, true)
  text(36, 'data')
  b.setUint32(40, samples.length * 2, true)
  samples.forEach((v, i) => b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true))
  return b.buffer
}
// A speech program asked to transcribe silence makes something up, so silence
// is never sent.
export function spoken(samples, at = rate) {
  if (samples.length < at * 0.3) return false
  const step = Math.floor(at / 20)
  let loud = 0
  for (let i = 0; i + step <= samples.length; i += step) {
    let sum = 0
    for (let j = i; j < i + step; j++) sum += samples[j] ** 2
    if (Math.sqrt(sum / step) > 0.008) loud++
  }
  // More than the length of our own beep.
  return loud >= 4
}
// How a recording came out, in numbers only: length, how loud speech ran and the
// loudest moment. Enough to tell a faint microphone from a poor guess.
export function level(samples, at = rate) {
  let peak = 0,
    sum = 0
  for (const v of samples) {
    peak = Math.max(peak, Math.abs(v))
    sum += v * v
  }
  return { seconds: samples.length / at, loud: Math.sqrt(sum / (samples.length || 1)), peak }
}
// Bring a faint voice up to a good level before anyone tries to read it.
export function lift(samples) {
  const { peak } = level(samples),
    k = peak > 0.001 ? Math.min(20, 0.85 / peak) : 1
  return k > 1.05 ? samples.map((v) => v * k) : samples
}
// A wireless headset says it is on a second or two before it is: until then it
// sends perfect silence. Wait for real sound, however quiet, before the beep.
export async function awake(read, { limit = 4000, every = 40, enough = 3, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  let alive = 0
  for (let t = 0; t < limit; t += every) {
    alive = read().some((v) => v !== 0) ? alive + 1 : 0
    if (alive >= enough) return true
    await sleep(every)
  }
  return false
}
export function attachVoice({ say, toast, mark, loud = () => 1 }) {
  const speaking = new Map(),
    queue = new Map()
  let audio, me
  // Lines from one speaker follow each other instead of piling up.
  function heard(speaker, id) {
    if (!audio) return
    const next = (queue.get(speaker.id) || Promise.resolve()).then(() => play(speaker, id)).catch(() => {})
    queue.set(speaker.id, next)
  }
  async function play(speaker, id) {
    const res = await fetch('/trail/voice/' + encodeURIComponent(id))
    if (!res.ok) return
    const clip = await audio.decodeAudioData(await res.arrayBuffer())
    if (audio.state !== 'running') return
    const src = audio.createBufferSource(),
      gain = audio.createGain(),
      side = audio.createPanner()
    side.panningModel = 'HRTF'
    // Our own earshot sets the loudness. This only sets the side.
    side.rolloffFactor = 0
    gain.gain.value = 0
    src.buffer = clip
    src.connect(gain).connect(side).connect(audio.destination)
    const live = { speaker, gain, side }
    speaking.set(id, live)
    place(live, 0.001)
    await new Promise((done) => {
      src.onended = done
      src.start()
    })
    speaking.delete(id)
    side.disconnect()
  }
  function place({ speaker, gain, side }, ease = 0.08) {
    if (!me) return
    const at = speaker.at(),
      v = toward(me, at),
      n = Math.hypot(v.x, v.y, v.z) || 1,
      now = audio.currentTime
    gain.gain.setTargetAtTime(1.1 * loud() * earshot(n) * (me.under ? 0.25 : 1), now, ease)
    side.positionX.setTargetAtTime(v.x / n, now, ease)
    side.positionY.setTargetAtTime(v.y / n, now, ease)
    side.positionZ.setTargetAtTime(v.z / n, now, ease)
  }

  // Two small notes: going up when the microphone is truly open, down when it
  // has closed. James asked for this, so nobody loses their first words.
  let bell
  function note(from, to) {
    const a = audio?.state === 'running' ? audio : (bell ||= new AudioContext()),
      o = a.createOscillator(),
      g = a.createGain(),
      t = a.currentTime
    o.frequency.setValueAtTime(from, t)
    o.frequency.linearRampToValueAtTime(to, t + 0.07)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.09, t + 0.008)
    g.gain.linearRampToValueAtTime(0, t + 0.08)
    o.connect(g).connect(a.destination)
    o.start(t)
    o.stop(t + 0.09)
  }
  let held = false,
    busy = false,
    mic0 = '',
    mic = null
  async function press() {
    if (held || busy) return
    held = true
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
    } catch {
      held = false
      return toast('The browser needs your OK to use the microphone')
    }
    const off = () => stream.getTracks().forEach((t) => t.stop())
    mic0 = stream.getAudioTracks()[0]?.label || 'unnamed'
    // Let go before it opened? Then nothing was said.
    if (!held) return off()
    mark('One moment…')
    const a = audio || (bell ||= new AudioContext()),
      ear = a.createAnalyser(),
      tap = a.createMediaStreamSource(stream),
      frame = new Float32Array(ear.fftSize)
    await a.resume()
    tap.connect(ear)
    const ready = await awake(() => (held ? (ear.getFloatTimeDomainData(frame), frame) : [1]))
    tap.disconnect()
    if (!held || !ready) {
      off()
      mark('')
      held = false
      if (!ready) toast('No sound from the microphone. Is it muted?')
      return
    }
    const rec = new MediaRecorder(stream),
      parts = []
    rec.ondataavailable = (e) => parts.push(e.data)
    rec.onstop = async () => {
      off()
      note(660, 440)
      mark('')
      busy = true
      try {
        await words(new Blob(parts, { type: rec.mimeType }))
      } catch {
        toast('I couldn’t catch that. Try once more, or press T to type')
      }
      busy = false
      mark('')
    }
    // Ready only once it is really recording.
    rec.onstart = () => {
      note(620, 930)
      mark('Listening · let go of V when you’re done')
    }
    rec.start()
    mic = rec
    // Half a minute is plenty, and a stuck key can't hold the microphone open.
    setTimeout(() => mic === rec && release(), 28000)
  }
  function release() {
    held = false
    // Fingers are quicker than last words, so listen a moment longer.
    const rec = mic
    mic = null
    if (rec?.state === 'recording') setTimeout(() => rec.state === 'recording' && rec.stop(), 400)
  }
  async function words(blob) {
    const own = audio || new AudioContext(),
      raw = await own.decodeAudioData(await blob.arrayBuffer())
    if (!audio) own.close()
    const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(raw.duration * rate)), rate),
      src = off.createBufferSource()
    src.buffer = raw
    src.connect(off.destination)
    src.start()
    const samples = (await off.startRendering()).getChannelData(0)
    const how = level(samples)
    console.info('Microphone:', mic0, how.seconds.toFixed(1) + ' s, loudness ' + how.loud.toFixed(3) + ', peak ' + how.peak.toFixed(2))
    if (!spoken(samples)) return toast('I didn’t hear anything. Hold V while you talk')
    mark('…')
    const res = await fetch('/trail/hear', { method: 'POST', headers: { 'Content-Type': 'audio/wav' }, body: wav(lift(samples)) })
    if (res.status === 404) return toast('This shore has no ears yet. Press T to type')
    if (!res.ok) throw Error()
    let { text } = await res.json()
    // A chat line holds 200 characters. Say the rest in the next breath.
    while (text) {
      const part = text.length <= 200 ? text : text.slice(0, text.lastIndexOf(' ', 200) + 1 || 200)
      say(part.trim())
      text = text.slice(part.length)
      if (text) await new Promise((r) => setTimeout(r, 700))
    }
  }
  return {
    press,
    release,
    heard,
    listen: (a) => (audio = a),
    draw(now) {
      me = now
      for (const live of speaking.values()) place(live)
    },
  }
}
