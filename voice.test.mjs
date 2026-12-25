import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, rmSync, readFileSync, existsSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { wav, spoken, earshot, hearingRange, awake, lift, level } from './src/voice.js'

// Stands in for the speech program. It remembers what it was asked.
async function studio() {
  const asked = [],
    server = http.createServer(async (req, res) => {
      const parts = []
      for await (const b of req) parts.push(b)
      const body = Buffer.concat(parts)
      asked.push({ url: req.url, body: body.toString('latin1') })
      if (req.url === '/profiles') return res.end(JSON.stringify([{ name: 'Alder', id: 'a1' }, { name: 'Birch', id: 'b1', preset_engine: 'quick' }, { name: 'A Real Person', id: 'r1' }]))
      if (req.url === '/generate/stream') {
        const d = JSON.parse(body)
        await new Promise((r) => setTimeout(r, 150))
        return res.end('SOUND ' + d.profile_id + ' ' + d.text + (d.engine ? ' ' + d.engine : ''))
      }
      if (req.url === '/transcribe') return res.end(JSON.stringify({ text: ' the wolves are close ' }))
      res.statusCode = 404
      res.end()
    })
  await once(server.listen(0, '127.0.0.1'), 'listening')
  return { asked, url: 'http://127.0.0.1:' + server.address().port, stop: () => server.close() }
}
async function room(env = {}) {
  const tmp = mkdtempSync(tmpdir() + '/farwater-voice-')
  const open = async () => {
    const proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, FARWATER_VOICEBOX: '', FARWATER_VOICES: '', PORT: '0', CAMP_FILE: tmp + '/save.json', ...env } })
    const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
    return { proc, url }
  }
  let now = await open()
  const at = {
    tmp,
    get url() {
      return now.url
    },
    home: async (key, action, more = {}) => (await fetch(now.url + '/trail/agent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key, name: key.slice(0, 5), action, ...more }) })).json(),
    restart: async () => {
      now.proc.kill()
      await once(now.proc, 'exit')
      now = await open()
    },
    close: () => {
      now.proc.kill()
      rmSync(tmp, { recursive: true, force: true })
    },
  }
  return at
}
const lastSaid = async (r, speaker) => (await r.home('listener-key-01', 'look')).others.find((o) => o.name === speaker).say

test('A Home speaks aloud only in a voice it chose itself, and can go back to text', async () => {
  const box = await studio(),
    r = await room({ FARWATER_VOICEBOX: box.url, FARWATER_VOICES: 'Alder,Birch' })
  try {
    await r.home('alpha-key-0001', 'say', { text: 'only text' })
    assert.equal((await lastSaid(r, 'alpha')).voiced, undefined)
    assert(!box.asked.some((a) => a.url === '/generate/stream'), 'no voice is made before one is chosen')

    assert.equal((await r.home('alpha-key-0001', 'voice', { voice: 'alder' })).result, 'Your voice is Alder')
    await r.home('alpha-key-0001', 'say', { text: 'hello by the fire' })
    const say = await lastSaid(r, 'alpha')
    assert.equal(say.voiced, true)
    // Asked for before it is ready, the clip still arrives.
    assert.equal(await (await fetch(r.url + '/trail/voice/' + say.id)).text(), 'SOUND a1 hello by the fire')

    assert.match((await r.home('bravo-key-0001', 'voice', { voice: 'Alder' })).result, /belongs to someone else/)
    // Arriving under the same name is not the same as holding the key.
    assert.match((await r.home('other-key-0001', 'voice', { name: 'alpha', voice: 'Alder' })).result, /belongs to someone else/)
    assert.match((await r.home('bravo-key-0001', 'voice', { voice: 'A Real Person' })).result, /Voices offered here: Alder, Birch/)
    assert.equal((await r.home('bravo-key-0001', 'voice', { voice: 'Birch' })).result, 'Your voice is Birch')

    await r.home('bravo-key-0001', 'say', { text: 'and me' })
    const second = await lastSaid(r, 'bravo')
    assert.equal(await (await fetch(r.url + '/trail/voice/' + second.id)).text(), 'SOUND b1 and me quick')

    await r.restart()
    assert.equal((await r.home('alpha-key-0001', 'voice')).result, 'Your voice is Alder')
    assert(!readFileSync(r.tmp + '/save.json.voices', 'utf8').includes('alpha-key'), 'no key is written down')
    assert.equal((await r.home('alpha-key-0001', 'voice', { voice: 'off' })).result, 'You speak in text')
    await r.home('alpha-key-0001', 'say', { text: 'quiet again' })
    assert.equal((await lastSaid(r, 'alpha')).voiced, undefined)
    assert.equal((await r.home('bravo-key-0001', 'voice', { voice: 'off' })).result, 'You speak in text')
    assert.equal((await r.home('bravo-key-0001', 'voice', { voice: 'Alder' })).result, 'Your voice is Alder')
  } finally {
    r.close()
    box.stop()
  }
})
test('A person’s speech becomes words, only from this page, and no sound is saved', async () => {
  const box = await studio(),
    r = await room({ FARWATER_VOICEBOX: box.url })
  try {
    const sound = wav(new Float32Array(8000).fill(0.2)),
      send = (body, headers = {}) => fetch(r.url + '/trail/hear', { method: 'POST', headers: { 'content-type': 'audio/wav', ...headers }, body })
    assert.deepEqual(await (await send(sound)).json(), { text: 'the wolves are close' })
    assert(box.asked.at(-1).body.includes('WAVEfmt'))
    assert.equal((await send(sound, { origin: 'https://elsewhere.example' })).status, 403)
    assert.equal((await send(sound, { 'content-type': 'text/plain' })).status, 415)
    assert.equal((await send(new Uint8Array(1.1e6))).status, 413)
    for (const f of readdirSync(r.tmp)) assert(!readFileSync(r.tmp + '/' + f).includes('WAVE'), f)
  } finally {
    r.close()
    box.stop()
  }
})
test('Without a speech program the shore is as it was: text, and nothing listening', async () => {
  const r = await room()
  try {
    assert.equal((await r.home('alpha-key-0001', 'voice', { voice: 'Alder' })).result, 'This shore has no voices yet')
    await r.home('alpha-key-0001', 'say', { text: 'still here' })
    const say = await lastSaid(r, 'alpha')
    assert.equal(say.text, 'still here')
    assert.equal(say.voiced, undefined)
    assert.equal((await fetch(r.url + '/trail/voice/' + say.id)).status, 404)
    assert.equal((await fetch(r.url + '/trail/hear', { method: 'POST', headers: { 'content-type': 'audio/wav' }, body: 'x' })).status, 404)
    assert(!existsSync(r.tmp + '/save.json.voices'))
  } finally {
    r.close()
  }
})
test('A voice fades with distance, and silence is never sent to be guessed at', () => {
  assert.equal(earshot(1), 1)
  for (let d = 0; d < hearingRange + 20; d++) assert(earshot(d + 1) <= earshot(d))
  assert(earshot(20) > 0 && earshot(hearingRange) === 0)
  const tone = (level, seconds) => Float32Array.from({ length: 16000 * seconds }, (_, i) => level * Math.sin(i / 8))
  assert(spoken(tone(0.1, 1)))
  assert(!spoken(tone(0.002, 2)), 'room hush')
  assert(!spoken(tone(0.3, 0.1)), 'a tap of the key')
  const v = new DataView(wav(new Float32Array([0, 1, -1, 2])))
  assert.equal(v.byteLength, 52)
  assert.deepEqual([v.getUint32(24, true), v.getInt16(46, true), v.getInt16(48, true), v.getInt16(50, true)], [16000, 32767, -32767, 32767])
})
import { readFileSync as read } from 'node:fs'
test('The microphone note has a style of its own and changes nobody else’s', () => {
  const css = read(new URL('./src/style.css', import.meta.url), 'utf8').replaceAll('\r', '')
  const rules = [...css.matchAll(/([^{}]+)\{/g)].map((m) => m[1].trim()).filter((s) => s.includes('#mic'))
  assert.deepEqual(rules, ['#mic', '#mic:empty'])
})
test('The beep waits for a headset that is still waking up, and a faint voice is lifted', async () => {
  const sleep = async () => {}
  let n = 0
  const waking = () => (++n > 30 ? [0, 0.0001] : [0, 0])
  assert.equal(await awake(waking, { sleep }), true)
  assert(n >= 33, 'not on the first flicker')
  assert.equal(await awake(() => [0, 0], { sleep }), false, 'a muted microphone never beeps')
  const faint = Float32Array.from({ length: 1600 }, (_, i) => 0.05 * Math.sin(i / 5))
  assert(Math.abs(level(lift(faint)).peak - 0.85) < 0.01)
  assert.equal(level(lift(new Float32Array(1600))).peak, 0)
})
