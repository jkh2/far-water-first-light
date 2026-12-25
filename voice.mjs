// Voices for the room, made by a speech program on the host's own machine
// (Voicebox). Optional: without FARWATER_VOICEBOX every word stays text.
//
// A Home speaks aloud only after choosing a voice with its own key, and can go
// back to text whenever it likes. The host lists which voices are on offer. One
// voice belongs to one explorer. What a person says into a microphone is turned
// into words and let go: nothing here writes sound to a file.
import { existsSync, readFileSync } from 'node:fs'
const kept = 24
export function openVoices({ box, offer = [], file, keep, ask = fetch }) {
  const chosen = new Map(file && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : []),
    clips = new Map()
  let line = Promise.resolve()
  const save = () => keep(file, JSON.stringify([...chosen]))
  async function choose(who, want) {
    want = String(want || '').trim()
    if (!want) return chosen.has(who) ? 'Your voice is ' + chosen.get(who).name : 'You speak in text'
    if (want === 'off') {
      chosen.delete(who)
      save()
      return 'You speak in text'
    }
    if (!box) return 'This shore has no voices yet'
    const name = offer.find((n) => n.toLowerCase() === want.toLowerCase())
    if (!name) return 'Voices offered here: ' + (offer.join(', ') || 'none')
    if ([...chosen].some(([k, v]) => k !== who && v.name === name)) return 'That voice belongs to someone else'
    let list
    try {
      const r = await ask(box + '/profiles', { signal: AbortSignal.timeout(5000) })
      if (!r.ok) throw Error()
      list = await r.json()
    } catch {
      return 'The voices are asleep. Try again soon'
    }
    const p = list.find((p) => p.name === name)
    if (!p) return 'That voice is not here now'
    // Someone else may have taken it while we were asking.
    if ([...chosen].some(([k, v]) => k !== who && v.name === name)) return 'That voice belongs to someone else'
    const engine = p.default_engine || p.preset_engine
    chosen.set(who, { name, profile: p.id, ...(engine && { engine }) })
    save()
    return 'Your voice is ' + name
  }
  // One at a time, in the order spoken. A listener can ask before it is ready.
  function speak(who, say) {
    const v = chosen.get(who)
    if (!box || !v || !say.text) return false
    const clip = line.then(async () => {
      const r = await ask(box + '/generate/stream', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ profile_id: v.profile, text: say.text, ...(v.engine && { engine: v.engine }) }),
        signal: AbortSignal.timeout(60000),
      })
      if (!r.ok) throw Error('No sound')
      return Buffer.from(await r.arrayBuffer())
    })
    line = clip.catch(() => {})
    clip.catch(() => {})
    clips.set(say.id, clip)
    while (clips.size > kept) clips.delete(clips.keys().next().value)
    return true
  }
  async function hear(wav) {
    const form = new FormData()
    form.append('file', new Blob([wav], { type: 'audio/wav' }), 'words.wav')
    form.append('language', 'en')
    form.append('model', 'turbo')
    const r = await ask(box + '/transcribe', { method: 'POST', body: form, signal: AbortSignal.timeout(30000) })
    if (!r.ok) throw Error('Could not make out the words')
    return String((await r.json()).text || '').trim()
  }
  return { on: !!box, choose, speak, hear, clip: (id) => clips.get(id) }
}
