import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { version } from './tools/version.mjs'
test('the built page carries the mark of the files it was built from', () => {
  const [, mark] = /<meta name="farwater-version" content="(\w+)"/.exec(readFileSync('dist/index.html', 'utf8')) || []
  assert.equal(mark, version(), 'run: npm run build')
})
