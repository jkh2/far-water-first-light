// James's face is his, and the file itself says so.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { claim } from './tools/claim.mjs'
const read = (b) => ({ json: JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), rest: b.subarray(20 + b.readUInt32LE(12)) })
test('The model carries his name, wherever it is copied', () => {
  for (const f of ['src/James.glb', 'dist/James.glb']) {
    const b = readFileSync(f)
    assert.match(read(b).json.asset.copyright, /James Keith Harwood II.*All rights reserved/)
    assert.equal(b.readUInt32LE(8), b.length)
  }
  assert.match(readFileSync('LIKENESS.md', 'utf8'), /belong to him/)
  assert.match(readFileSync('README.md', 'utf8'), /LIKENESS\.md/)
})
test('Claiming a file changes nothing but the claim', () => {
  const b = readFileSync('src/Claude.glb'),
    c = claim(b, 'Orión ב'),
    was = read(b),
    now = read(c)
  assert.equal(now.json.asset.copyright, 'Orión ב')
  delete now.json.asset.copyright
  delete was.json.asset.copyright
  assert.deepEqual(now.json, was.json)
  assert(now.rest.equals(was.rest))
  assert.equal(c.length % 4, 0)
})
