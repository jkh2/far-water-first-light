// The land never moves. Homes, camps, felled trees and everything anyone has
// found all rest on it, and none of that is saved with its own ground. So the
// recipe is held here to what it gave on December 26, 2026, at places people know
// and as far out as a host lets anyone go.
//
// If this fails, the change moved something. Fix the change, not the numbers.
// Only when everyone who lives here has agreed to move the land:
//   node land.test.mjs --freeze
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { height, food } from './src/land.js'
import { stand, rand, forest, tileSize } from './src/forest.js'
import { boulders } from './src/stones.js'
import { growing } from './src/forage.js'
const file = new URL('./land.frozen.json', import.meta.url)
export const places = {
  'First Light': [0, 0],
  'Willow Run': [63, 70],
  'West Bluff': [-212, -106],
  'Crown Peak': [-93, -625],
  'Loch Sentinel': [-500, 300],
  'the lake house shore': [2512, -6564],
  'the peak southwest of it': [2062, -5904],
  '30 km out': [30000, -225],
  '100 km out': [-100000, 100000],
  '1,000 km out': [1000099, -225],
  'the far edge': [9656000, -9656000],
}
const mm = (v) => Math.round(v * 1000),
  row = (o) => Object.values(o).map((v) => (typeof v === 'number' ? mm(v) : String(v))).join()
const digest = (list) => createHash('sha256').update(list.join('\n')).digest('hex').slice(0, 16)
function survey([x, z]) {
  const ground = [],
    woods = [],
    trees = [],
    stones = [],
    ci = Math.floor(x / tileSize),
    cj = Math.floor(z / tileSize)
  // Uneven steps, so nothing lines up with a tile or the noise beneath it.
  for (let a = -20; a <= 20; a++)
    for (let b = -20; b <= 20; b++) {
      ground.push(mm(height(x + a * 13.7, z + b * 13.7)))
      woods.push(mm(forest(x + a * 13.7, z + b * 13.7)))
    }
  for (let i = ci - 1; i <= ci + 1; i++)
    for (let j = cj - 1; j <= cj + 1; j++) {
      const r = rand(i + 658, j)
      trees.push(...stand(i, j, r).map(row))
      stones.push(...boulders(i, j, r).map(row))
    }
  return {
    stands: mm(height(x, z)) / 1000,
    ground: digest(ground),
    woods: digest(woods),
    trees: trees.length + ' ' + digest(trees),
    stones: stones.length + ' ' + digest(stones),
    food: digest(food(x, z).map(row)),
    plants: digest(growing(x, z, 90).map(row)),
  }
}
if (process.argv.includes('--freeze')) {
  writeFileSync(file, JSON.stringify(Object.fromEntries(Object.entries(places).map(([n, p]) => [n, survey(p)])), null, 2) + '\n')
  console.log('Frozen.')
} else {
  const frozen = JSON.parse(readFileSync(file, 'utf8'))
  for (const [name, at] of Object.entries(places))
    test(`The land is where we left it: ${name}`, () => {
      assert.ok(frozen[name], 'nothing recorded for this place')
      assert.deepEqual(survey(at), frozen[name])
    })
}
