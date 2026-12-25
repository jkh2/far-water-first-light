// "I would like to be able to save 3 waypoints on a map that works the same on
// the compass." James, Christmas Eve 2026, thinking it up over the dishes.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { mostMarks, readMarks, readFall, setMark, renameMark, farOff, pointer, pointers, onMap, fromMap } from './src/marks.js'

const at = (x, z, yaw = 0) => ({ x, z, yaw })
const near = (a, b, e = 1e-6) => assert(Math.abs(a - b) < e, `${a} is not ${b}`)

test('Three waypoints, and a cleared slot keeps its number', () => {
  const m = readMarks()
  assert.equal(mostMarks, 3)
  assert.deepEqual(m, [null, null, null])
  assert.deepEqual([setMark(m, 1, 2), setMark(m, 3, 4, ' Lake Claude '), setMark(m, 5, 6)], [0, 1, 2])
  assert.equal(setMark(m, 7, 8), -1)
  assert.deepEqual(m.map((p) => p.name), ['Waypoint 1', 'Lake Claude', 'Waypoint 3'])
  m[1] = null
  assert.equal(m[2].x, 5)
  assert.equal(setMark(m, 9, 9), 1)
  renameMark(m, 1, 'x'.repeat(60))
  assert.equal(m[1].name.length, 24)
  renameMark(m, 1, '  ')
  assert.equal(m[1].name, 'Waypoint 2')
})

test('Waypoints and the skull come back after a reload, and nonsense does not', () => {
  const m = readMarks()
  setMark(m, 408, -504, 'Christmas Peak')
  m[2] = { x: -1, z: 1, name: 'Far' }
  assert.deepEqual(readMarks(JSON.parse(JSON.stringify(m))), m)
  for (const bad of [null, 'no', 7, {}, [{ x: 'a', z: 1 }, { x: 1 }, { x: 1e9, z: 0 }]]) assert.deepEqual(readMarks(bad), [null, null, null])
  assert.deepEqual(readFall({ x: 3, z: 4, extra: 1 }), { x: 3, z: 4 })
  assert.equal(readFall({ x: null, z: 4 }), null)
  assert.equal(readFall(undefined), null)
})

test('The compass points the way you would turn', () => {
  // Yaw 0 faces north, and north is negative z. Turning left raises yaw.
  near(pointer(at(0, 0), at(0, -100)).off, 0)
  near(pointer(at(0, 0), at(100, 0)).off, 90)
  near(pointer(at(0, 0), at(-100, 0)).off, -90)
  near(pointer(at(0, 0, Math.PI / 2), at(-100, 0)).off, 0)
  near(pointer(at(0, 0, -Math.PI / 2), at(100, 0)).off, 0)
  near(pointer(at(10, 10, 7 * Math.PI), at(10, 110)).off, 0)
  const ahead = pointer(at(0, 0), at(50, -100)),
    behind = pointer(at(0, 0), at(-10, 100))
  assert(ahead.at > 0 && ahead.at < 1 && !ahead.beyond)
  assert(behind.at === -1 && behind.beyond)
  near(pointer(at(0, 0), at(30, -40)).distance, 50)
})

test('Only the places you have are on the compass, and the skull is its own', () => {
  const m = readMarks()
  assert.deepEqual(pointers(at(0, 0), m, null), [])
  m[2] = { x: 0, z: -5, name: 'Home' }
  assert.deepEqual(pointers(at(0, 0), m, { x: 1, z: 1 }).map((p) => p.id), ['3', '☠'])
  assert.deepEqual([farOff(4.4), farOff(999.4), farOff(1234)], ['4 m', '999 m', '1.2 km'])
})

test('Places in the same direction take separate rows', () => {
  const m = readMarks()
  setMark(m, 0, -100)
  setMark(m, 1, -900)
  setMark(m, 100, -100)
  assert.deepEqual(pointers(at(0, 0), m, { x: -1, z: -50 }).map((p) => p.row), [0, 1, 0, 2])
  // Looking east-south-east, all three are off to the left and crowd that end.
  assert.deepEqual(pointers(at(0, 0, (-100 * Math.PI) / 180), m, null).map((p) => p.row), [0, 1, 2])
})

test('A click on the map lands where the map draws it, and far places wait at the edge', () => {
  const me = at(877, -3156)
  const p = fromMap(me, 100, 300, 520, 420),
    back = onMap(me, p, 520, 420)
  near(back.x, 100)
  near(back.y, 300)
  assert.equal(back.off, false)
  const far = onMap(me, at(877, 0), 520, 420)
  assert(far.off && far.y === 404 && far.x === 260)
})

test('Your waypoints and your skull never leave this browser', () => {
  const view = readFileSync(new URL('./src/view.js', import.meta.url), 'utf8')
  // Everything on `me` is sent to the room, whole. So they must never be on it.
  assert(/\.\.\.me,/.test(view))
  assert(!/me\.(marks|fall)\b/.test(view))
  assert.equal(view.split('drawPointers()').length, 3, 'the compass is drawn once a frame')
  const sent = [...view.matchAll(/body: JSON\.stringify\(([\s\S]*?)\}\)/g)].map((m) => m[1])
  assert(sent.length > 4)
  for (const s of sent) assert(!/\b(marks|fall)\b/.test(s), s)
})
