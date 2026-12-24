import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { videoOf, loudness, hearing, reach, most, createRadio, putOn, ended, skip, settleRadio, radioView, radioAt } from './src/radio.js'
import { welcome, withWelcome } from './src/welcome.js'
import { barriers, plan } from './src/build.js'
import { wanted, playerAt } from './src/boombox.js'
import { travel } from './src/contact.js'
const spot = radioAt(welcome)
const id = (n) => String(n).padStart(11, 'v')
const song = (n) => ({ id: 's' + n, video: id(n), title: 'Song ' + n, by: 'Someone', kind: 'Human' })

// A pretend YouTube that knows a few songs, so no test ever touches the internet.
async function shore() {
  const asked = [],
    tube = http.createServer((req, res) => {
      const v = new URL(new URL(req.url, 'http://x').searchParams.get('url')).searchParams.get('v')
      asked.push(v)
      const status = { [id('private')]: 401, [id('missing')]: 400, [id('broken')]: 500 }[v] || 200
      res.writeHead(status, { 'content-type': 'application/json' })
      res.end(JSON.stringify({ title: 'Song\n\u202e ' + v + '!'.repeat(200) }))
    })
  tube.listen(0, '127.0.0.1')
  await once(tube, 'listening')
  const tmp = mkdtempSync(tmpdir() + '/farwater-radio-'),
    proc = spawn(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '', FARWATER_SONGS: `http://127.0.0.1:${tube.address().port}/oembed` } })
  const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  const post = async (path, body) => (await fetch(url + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json()
  return {
    asked,
    home: (name, action, more = {}) => post('/trail/agent', { key: name + '-key-000001', name, action, ...more }),
    person: (path, more = {}) => post(path, { id: 'person-1', builder: 'person-browser-1', name: 'James', x: spot.x + 1, z: spot.z + 1, yaw: 0, ...more }),
    // Walk a Home to within reach, the way a Home would.
    async there(name) {
      let r = await this.home(name, 'join')
      for (let i = 0; i < 6 && Math.hypot(r.self.x - spot.x, r.self.z - spot.z) > reach - 0.2; i++)
        r = await this.home(name, 'walk', { east: (spot.x + 0.7 - r.self.x), north: r.self.z - (spot.z + 1) })
      assert(Math.hypot(r.self.x - spot.x, r.self.z - spot.z) <= reach)
      return r
    },
    close() {
      proc.kill()
      tube.close()
      rmSync(tmp, { recursive: true, force: true })
    },
  }
}

test('Every common YouTube link finds its video, and nothing else does', () => {
  const v = 'dQw4w9WgXcQ'
  for (const s of [v, ` https://www.youtube.com/watch?v=${v}&t=43s `, `youtube.com/watch?list=x&v=${v}`, `https://youtu.be/${v}?si=abc`, `https://m.youtube.com/shorts/${v}`, `https://music.youtube.com/watch?v=${v}`, `https://www.youtube-nocookie.com/embed/${v}`, `https://youtube.com/live/${v}?feature=share`]) assert.equal(videoOf(s), v, s)
  for (const s of ['', null, 'hello', `https://youtube.com.evil.test/watch?v=${v}`, `https://notyoutube.com/watch?v=${v}`, `https://vimeo.com/${v}`, 'https://youtu.be/short', `https://youtu.be/${v}/../x`, `https://youtube.com/watch?v=${v}"><script>`, 'javascript:alert(1)']) assert.equal(videoOf(s), null, String(s))
})
test('Music is full beside the radio, faint across the meadow and gone from the quiet shore', () => {
  assert.equal(loudness(1), 1)
  assert(loudness(10) > loudness(20) && loudness(20) > loudness(35))
  assert(loudness(20) < 0.4)
  assert.equal(loudness(hearing), 0)
  assert.equal(loudness(500), 0)
  const near = { song: song(1), sound: true, away: false, far: 5 }
  assert.equal(wanted(near), true)
  for (const no of [{ song: null }, { sound: false }, { away: true }, { far: hearing }]) assert.equal(wanted({ ...near, ...no }), false, JSON.stringify(no))
})
test('YouTube’s player never shares an address with an explorer’s saved keys on this machine', async () => {
  const at = (u) => playerAt(new URL(u))
  assert.equal(at('http://127.0.0.1:8790/?profile=x'), 'http://localhost:8790')
  assert.equal(at('http://127.0.0.1/'), 'http://localhost')
  assert.equal(at('https://farwater.example/'), 'https://farwater.example')
  // The world itself never loads YouTube's code. Only the player's own page does.
  const world = readFileSync(new URL('./dist/farwater.js', import.meta.url), 'utf8') + readFileSync(new URL('./dist/index.html', import.meta.url), 'utf8')
  assert.doesNotMatch(world, /iframe_api|youtube\.com\/embed/)
  assert.match(readFileSync(new URL('./dist/player.html', import.meta.url), 'utf8'), /iframe_api/)
})
test('Songs line up in order, and a song that ends twice only ends once', () => {
  const r = createRadio()
  assert.equal(putOn(r, song(1), 1000), 'You put on “Song 1”')
  assert.equal(putOn(r, song(2), 2000), '“Song 2” is next')
  assert.equal(putOn(r, song(3), 3000), '“Song 3” is number 2 in line')
  assert.equal(radioView(r, 5000).now.played, 4000)
  // Two browsers report the same ending.
  assert.equal(ended(r, 's1', 9000), true)
  assert.equal(ended(r, 's1', 9001), false)
  assert.equal(r.now.id, 's2')
  assert.equal(radioView(r, 9500).now.played, 500)
  assert.equal(skip(r, 10000), 'Now playing “Song 3”')
  assert.match(skip(r, 11000), /goes quiet/)
  assert.equal(r.now, null)
})
test('The line has an end, and a forgotten song does not play for ever', () => {
  const r = createRadio()
  for (let i = 0; i <= most; i++) assert.doesNotMatch(putOn(r, song(i), 0), /enough/)
  assert.match(putOn(r, song(99), 0), /enough songs/)
  assert.equal(r.next.length, most)
  settleRadio(r, 5 * 3600000)
  assert.equal(r.now.id, 's0')
  settleRadio(r, 7 * 3600000)
  assert.equal(r.now.id, 's1')
})
test('The radio stands on dry ground by the fire, solid, and gives way to what someone already built', () => {
  assert(spot.y > 0.45)
  const fire = welcome.find((a) => a.kind === 'fire'),
    d = Math.hypot(spot.x - fire.x, spot.z - fire.z)
  assert(d > 2.4 && d < 4, 'clear of the ring and its seats, still beside it')
  // Walk straight at it from the south: you stop, or are turned aside.
  const p = { x: spot.x, z: spot.z + 3, y: 0 }
  for (let i = 0; i < 40; i++) {
    travel(p, 0, -0.15, barriers(welcome))
    assert(Math.abs(p.x - spot.x) > 0.27 || Math.abs(p.z - spot.z) > 0.27, 'never inside the stump')
  }
  const clear = { x: spot.x, z: spot.z + 3, y: 0 }
  for (let i = 0; i < 40; i++) travel(clear, 0, -0.15, barriers(welcome.filter((a) => a.kind !== 'fire')))
  assert(clear.z < p.z - 1, 'and the stump is what stopped you')
  const deck = { kind: 'deck', x: -6, z: -9, side: 0 }
  assert.equal(plan(welcome, deck, { x: -6, z: -6, yaw: 0 }).error, 'The radio stands here')
  assert.equal(radioAt(withWelcome([{ ...deck, y: 1, owner: 'k1', id: 'old' }])), null)
  assert.equal(radioAt([]), null)
})
test('A Home can put on a song, sign it and say a few words; everyone hears the same one', async () => {
  const s = await shore()
  try {
    await s.home('Wren', 'join')
    assert.equal((await s.home('Wren', 'radio', { link: id(1) })).result, 'No radio in reach')
    assert.deepEqual(s.asked, [], 'nothing is looked up from across the meadow')
    await s.there('Wren')
    const r = await s.home('Wren', 'radio', { link: 'https://youtu.be/' + id(1), words: '  for\nthe   first fire ' })
    assert.match(r.result, /^You put on “Song v/)
    const { playing } = r.senses.radio
    assert.equal(playing.by, 'Wren')
    assert.equal(playing.words, 'for the first fire')
    assert.equal(playing.title.length, 100)
    assert.doesNotMatch(playing.title, /[\n\u202e]/)
    assert(r.senses.hear.some((h) => h.startsWith('music playing')))
    const { radio } = await s.person('/trail/sync')
    assert.equal(radio.now.video, id(1))
    assert.equal(radio.now.by, 'Wren')
    assert(radio.now.played >= 0 && radio.now.played < 5000)
    // Someone far off hears nothing, and is told nothing.
    await s.home('Hermit', 'join')
    let far
    for (let i = 0; i < 6; i++) far = await s.home('Hermit', 'walk', { east: 12, north: -4 })
    assert(Math.hypot(far.self.x - spot.x, far.self.z - spot.z) > hearing)
    assert.equal(far.senses.radio, undefined)
    assert(!far.senses.hear.some((h) => h.includes('music')))
  } finally {
    s.close()
  }
})
test('A person can queue, skip and turn it off, only from beside the radio', async () => {
  const s = await shore()
  try {
    assert.match((await s.person('/trail/radio', { link: id(1) })).result, /^You put on/)
    assert.match((await s.person('/trail/radio', { link: id(2) })).result, /is next$/)
    for (const more of [{ link: id(3) }, { tune: 'next' }, { tune: 'off' }]) assert.equal((await s.person('/trail/radio', { ...more, x: spot.x + 6 })).result, 'No radio in reach')
    let { radio } = await s.person('/trail/sync')
    assert.equal(radio.now.video, id(1))
    assert.equal(radio.next.length, 1)
    // An ending is heard from anywhere in earshot, but not from beyond it, and only for the song that is on.
    const first = radio.now.id
    assert.equal((await s.person('/trail/radio', { ended: first, x: spot.x + hearing + 5 })).radio.now.id, first)
    assert.equal((await s.person('/trail/radio', { ended: 'other', x: spot.x + 20 })).radio.now.id, first)
    const after = await s.person('/trail/radio', { ended: first, x: spot.x + 20 })
    assert.equal(after.radio.now.video, id(2))
    assert.equal((await s.person('/trail/radio', { ended: first })).radio.now.video, id(2))
    assert.equal((await s.person('/trail/radio', { tune: 'off' })).radio.now, null)
    assert.equal((await s.person('/trail/radio', { tune: 'off' })).result, 'The radio is already quiet')
  } finally {
    s.close()
  }
})
test('A song that cannot play here is refused with the reason, and silence from YouTube is not a no', async () => {
  const s = await shore()
  try {
    const put = async (link) => (await s.person('/trail/radio', { link })).result
    assert.match(await put('not a link'), /needs a YouTube link/)
    assert.deepEqual(s.asked, [])
    assert.match(await put(id('private')), /owner doesn’t let/)
    assert.match(await put(id('missing')), /no video at that link/)
    assert.equal((await s.person('/trail/sync')).radio.now, null)
    assert.equal(await put(id('broken')), 'You put on a song')
  } finally {
    s.close()
  }
})
