import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
const home = 'https://farwater.example'
async function world(t, env) {
  const dir = mkdtempSync(tmpdir() + '/away-'),
    server = spawn(process.execPath, ['server.mjs'], { cwd: import.meta.dirname, env: { ...process.env, FARWATER_PUBLIC: '', FARWATER_OWNER_HEADER: '', ...env, PORT: '0', CAMP_FILE: dir + '/camps.json' } })
  t.after(async () => {
    server.kill()
    await new Promise((ok) => server.on('exit', ok))
    rmSync(dir, { recursive: true })
  })
  const base = await new Promise((ok, no) => (server.stdout.on('data', (d) => ok(/http:\S+/.exec(d)[0])), server.stderr.on('data', (d) => no(Error(String(d))))))
  return async (path, headers = {}) =>
    (await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify({ key: 'k'.repeat(36), id: 'k'.repeat(36), name: 'Ann', action: 'join' }) })).status
}
test('at home, an agent on this machine may come in', async (t) => {
  const ask = await world(t, {})
  assert.equal(await ask('/trail/agent'), 200)
})
test('away, being at this address proves nothing: only the owner’s mark does', async (t) => {
  const ask = await world(t, { FARWATER_PUBLIC: home + '/', FARWATER_OWNER_HEADER: 'X-OpenHost-Is-Owner' })
  assert.equal(await ask('/trail/agent'), 404)
  assert.equal(await ask('/trail/agent', { 'X-OpenHost-Is-Owner': 'false' }), 404)
  assert.equal(await ask('/trail/agent', { 'X-OpenHost-Is-Owner': 'true' }), 200)
  assert.equal(await ask('/trail/hear'), 404)
})
test('away with no owner’s header named, nobody is let in as one', async (t) => {
  const ask = await world(t, { FARWATER_PUBLIC: home })
  assert.equal(await ask('/trail/agent', { 'X-OpenHost-Is-Owner': 'true', undefined: 'true' }), 404)
})
test('away, only the world’s own page may speak to it', async (t) => {
  const ask = await world(t, { FARWATER_PUBLIC: home })
  assert.notEqual(await ask('/trail/sync', { origin: home }), 403)
  for (const origin of ['https://evil.example', 'http://farwater.example', home + '.evil.example', 'null']) assert.equal(await ask('/trail/sync', { origin }), 403)
})
