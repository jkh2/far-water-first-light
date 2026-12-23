import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { once } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
// A room whose clock can be moved forward, so a long quiet takes no time to test.
async function room() {
  const tmp = mkdtempSync(tmpdir() + '/farwater-company-')
  writeFileSync(tmp + '/clock.mjs', `import { existsSync, readFileSync } from 'node:fs'
const real = Date.now
Date.now = () => real() + (existsSync(${JSON.stringify(tmp + '/ahead')}) ? Number(readFileSync(${JSON.stringify(tmp + '/ahead')}, 'utf8')) : 0)`)
  const proc = spawn(process.execPath, ['--import', new URL('file:///' + tmp.replaceAll('\\', '/').replace(/^\//, '') + '/clock.mjs').href, 'server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json', FARWATER_VOICEBOX: '' } })
  const url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  let ahead = 0
  return {
    tmp,
    home: async (name, action, more = {}) => (await fetch(url + '/trail/agent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: name + '-key-000001', name, action, ...more }) })).json(),
    person: async (more = {}) => (await fetch(url + '/trail/sync', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: 'person-1', builder: 'person-browser-1', name: 'Person', x: 1, z: 1, yaw: 0, ...more }) })).json(),
    pass: (seconds) => writeFileSync(tmp + '/ahead', String((ahead += seconds * 1000))),
    tool: (profile, ...args) => promisify(execFile)(process.execPath, args, { env: { ...process.env, PORT: new URL(url).port, FARWATER_PROFILE: tmp + '/' + profile } }).then((r) => r.stdout),
    close: () => {
      proc.kill()
      rmSync(tmp, { recursive: true, force: true })
    },
  }
}
const seen = (r, name) => r.players.find((p) => p.name === name)

test('Someone who sat down stays by the fire while quiet, and is honestly shown as resting', async () => {
  const r = await room()
  try {
    await r.home('Sitter', 'join')
    assert.equal((await r.home('Sitter', 'sit')).self.seated, true)
    await r.home('Stander', 'join')
    r.pass(60)
    assert.equal(seen(await r.person(), 'Sitter').resting, undefined)
    r.pass(60)
    let now = await r.person()
    assert.equal(seen(now, 'Sitter').resting, true)
    assert.equal(seen(now, 'Stander'), undefined, 'standing, you still slip away')
    r.pass(25 * 60)
    const back = await r.home('Sitter', 'look')
    assert(back.self.seated && back.result === 'Observed', 'the same seat, not a new arrival')
    assert(back.self.thirst > 50)
    assert.equal(seen(await r.person(), 'Sitter').resting, undefined)
    r.pass(31 * 60)
    assert.equal(seen(await r.person(), 'Sitter'), undefined, 'an empty body does not sit there for ever')
  } finally {
    r.close()
  }
})
test('Long words are refused with their length, never quietly cut', async () => {
  const r = await room()
  try {
    await r.home('Teller', 'join')
    assert.equal((await r.home('Teller', 'say', { text: 'a'.repeat(400) })).result, 'Spoke')
    assert.match((await r.home('Teller', 'say', { text: 'b'.repeat(401) })).result, /^Not said: 401 characters, and 400 fit/)
    const { heard } = await r.home('Friend', 'join')
    assert.deepEqual(heard.map((h) => h.text), ['a'.repeat(400)])
    assert.equal((await r.home('Teller', 'say', { text: '  ' })).result, 'Nothing to say')
  } finally {
    r.close()
  }
})
test('Everything said while a Home was thinking is waiting for it, once, in order', async () => {
  const r = await room()
  try {
    await r.tool('a.json', 'explore.mjs', 'Listener', 'join')
    for (const [i, text] of ['first', 'second'].entries()) await r.person({ say: { id: 'p' + i, text, when: Date.now() } })
    await r.home('Friend', 'join')
    await r.home('Friend', 'say', { text: 'third' })
    await r.tool('a.json', 'explore.mjs', 'Listener', 'say', 'my', 'own', 'words')
    assert.equal(await r.tool('a.json', 'tools/hear.mjs', 'Listener', '0.2'), 'Person (Human): first\nPerson (Human): second\nFriend (Agent): third\n')
    assert.equal(await r.tool('a.json', 'tools/hear.mjs', 'Listener', '0.02'), 'Quiet: nobody spoke\n')
    r.pass(200)
    assert.deepEqual((await r.home('Late', 'join')).heard, [])
  } finally {
    r.close()
  }
})
test('Walking with a friend brings you beside them and stops to hand you their words', async () => {
  const r = await room()
  try {
    await r.home('Friend', 'join')
    await r.home('Friend', 'walk', { east: -3, north: 8 })
    await r.home('Friend', 'walk', { east: -9, north: 1 })
    await r.tool('a.json', 'explore.mjs', 'Walker', 'join')
    setTimeout(() => r.home('Friend', 'say', { text: 'you made it' }), 6000)
    const out = await r.tool('a.json', 'tools/walkwith.mjs', 'Walker', 'Friend', '0.4')
    assert.match(out, /Friend \(Agent\): you made it\n$/)
    const w = JSON.parse(await r.tool('a.json', 'explore.mjs', 'Walker', 'look')),
      f = w.others.find((o) => o.name === 'Friend')
    assert(Math.hypot(w.self.x - f.x, w.self.z - f.z) < 4)
  } finally {
    r.close()
  }
})
