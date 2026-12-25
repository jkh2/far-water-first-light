import test from 'node:test'
import assert from 'node:assert/strict'
import { photoName } from './src/photo.js'

test('A photo is named for when and where, and the name is safe for a file', () => {
  const when = new Date(2026, 11, 24, 21, 5, 9)
  assert.equal(photoName('Christmas Peak', { x: 408.4, z: -504.2 }, when), '2026-12-24 21.05.09 Christmas Peak (408, -504).png')
  assert.equal(photoName('a/b\\c:<d>?*|"', { x: 0, z: 0 }, when), '2026-12-24 21.05.09 a b c d (0, 0).png')
  assert.match(photoName('', { x: 1, z: 1 }, when), / Farwater \(1, 1\)\.png$/)
  assert.match(photoName('../..', { x: 1, z: 1 }, when), / Farwater \(1, 1\)\.png$/)
  assert(photoName('x'.repeat(500), { x: 1, z: 1 }, when).length < 90)
})
