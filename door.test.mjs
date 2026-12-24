// Doors and glass, for the cabin James built in the firs on Christmas Eve 2026.
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn as start, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { once } from 'node:events'
import { mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { change, plan, swing, doorNear, barriers, publicPlan } from './src/build.js'
import { travel } from './src/contact.js'

const y = 52.5
const piece = (kind, x, z, side, more) => ({ kind, x, z, side, y, id: kind + x + z + side, owner: 'home-j', ...more })
// One room far from any tree: a doorway to the north, a window to the east.
const room = () => [
  piece('deck', 885, -3162, 0),
  piece('doorway', 885, -3162, 0),
  piece('window', 885, -3162, 1),
]
const inside = { id: 'a', name: 'James', x: 885, z: -3161.4, yaw: 0 }
const add = (list, kind, p = inside, side = 0, others = []) => change(list, { kind, x: 885, z: -3162, side }, p, others, 'home-j')
const only = (list) => list.find((a) => a.kind === 'door')

test('A door hangs only in an empty doorway, and glass only in an empty window', () => {
  assert.match(add([piece('deck', 885, -3162, 0)], 'door').error, /hangs in a doorway/)
  assert.match(add([piece('deck', 885, -3162, 0)], 'glass').error, /goes in a window/)
  const { list } = add(room(), 'door')
  assert.deepEqual([only(list).x, only(list).z, only(list).side, only(list).y, only(list).open], [885, -3162, 0, y, 0])
  assert.match(add(list, 'door').error, /doorway/, 'one door to a doorway')
  const glazed = add(list, 'glass', inside, 1)
  assert.equal(glazed.result, 'Window glass placed')
  assert.match(add(glazed.list, 'glass', inside, 1).error, /window/)
})
test('Nobody has to work out which side is which', () => {
  // R still says North, but he is looking east at the window.
  const east = { ...inside, z: -3162, yaw: -Math.PI / 2 }
  assert.equal(plan(room(), { kind: 'glass', x: 888, z: -3162, side: 0 }, east).piece.side, 1)
  // A doorway raised from the square next door is still this doorway.
  const other = [piece('deck', 885, -3162, 0), piece('doorway', 885, -3165, 2)]
  const { list } = add(other, 'door')
  assert.deepEqual([only(list).z, only(list).side], [-3165, 2])
  assert.match(add(list, 'door').error, /doorway/)
  // Of two, the one in view.
  const two = [...room(), piece('doorway', 885, -3162, 2)]
  const south = { ...inside, z: -3162, yaw: Math.PI }
  assert.equal(plan(two, { kind: 'door', x: 885, z: -3159, side: 1 }, south).piece.side, 2)
  // A Home that names an edge gets that edge, whichever square it counts from.
  const pair = [piece('deck', 885, -3162, 0), piece('doorway', 885, -3165, 2), piece('doorway', 885, -3162, 2)]
  const named = plan(pair, { kind: 'door', x: 885, z: -3162, side: 0 }, south).piece
  assert.deepEqual([named.z, named.side], [-3165, 2])
  // Not one across the clearing.
  assert.match(plan(room(), { kind: 'door', x: 885, z: -3156, side: 0 }, { ...south, z: -3157 }).error, /doorway/)
})
test('A latched door stops a body and an open one does not', () => {
  const { list } = add(room(), 'door')
  const through = (l) => {
    const p = { x: 885, z: -3162.4 }
    travel(p, 0, -2.4, barriers(l), () => true)
    return p.z
  }
  assert(through(room()) < -3164.7, 'an empty doorway lets you out')
  assert(through(list) > -3163.2, 'the door holds')
  const open = swing(list, inside).list
  assert(through(open) < -3164.7, 'and lets you out when it is open')
  // The frame on each side is solid either way.
  const p = { x: 886.1, z: -3162.4 }
  travel(p, 0, -2.4, barriers(open), () => true)
  assert(p.z > -3163.2)
})
test('It swings away from whoever opens it, and back to latched', () => {
  const { list } = add(room(), 'door')
  const out = swing(list, inside)
  assert.deepEqual([out.result, only(out.list).open], ['Door open', -1])
  const inward = swing(list, { ...inside, z: -3165 })
  assert.equal(only(inward.list).open, 1)
  const shut = swing(out.list, inside)
  assert.deepEqual([shut.result, only(shut.list).open], ['Door latched', 0])
  assert.equal(only(list).open, 0, 'the old plan is untouched')
  assert.equal(only(publicPlan(out.list, 'someone')).open, -1, 'everyone can see it')
  assert(!('owner' in only(publicPlan(out.list, 'someone'))))
})
test('It never shuts on anyone', () => {
  const open = swing(add(room(), 'door').list, inside).list
  const between = { name: 'Biscuit', x: 885.2, z: -3163.6 }
  assert.equal(swing(open, inside, [between]).error, 'Biscuit is in the doorway')
  assert.equal(swing(open, { ...inside, z: -3163.5 }).error, 'Step clear of the door first')
  assert.equal(swing(open, inside, [{ ...between, z: -3166 }]).result, 'Door latched')
  // Opening is always allowed: it is how you let him in.
  assert.equal(swing(add(room(), 'door').list, inside, [between]).result, 'Door open')
  assert.match(add(room(), 'door', inside, 0, [between]).error, /Move away/)
})
test('Only a door in reach, and on a screen only the one you face', () => {
  const { list } = add(room(), 'door')
  const far = { ...inside, z: -3158 }
  assert.equal(doorNear(list, far), null)
  assert.equal(swing(list, far).error, 'No door in reach')
  assert.equal(swing(list, far, [], only(list).id).error, 'No door in reach')
  assert.equal(swing(list, inside, [], 'doorway885-31620').error, 'No door in reach', 'a doorway is not a door')
  assert.equal(doorNear(list, inside, true).kind, 'door')
  assert.equal(doorNear(list, { ...inside, yaw: Math.PI }, true), null)
  assert.equal(doorNear(list, { ...inside, yaw: Math.PI }).kind, 'door')
})
test('A frame stays while something hangs in it', () => {
  const doorway = piece('doorway', 885, -3162, 0)
  const hung = [piece('deck', 885, -3162, 0, { owner: 'x' }), { ...only(add(room(), 'door').list), owner: 'x' }, doorway]
  assert.equal(change(hung, { undo: true, undoId: doorway.id }, inside, [], 'home-j').error, 'A door hangs here')
  const pane = piece('window', 885, -3162, 1)
  const glazed = [piece('deck', 885, -3162, 0, { owner: 'x' }), piece('glass', 885, -3162, 1, { owner: 'x' }), pane]
  assert.equal(change(glazed, { undo: true, undoId: pane.id }, inside, [], 'home-j').error, 'There is glass in this window')
  // Take the door down first and the doorway follows.
  const { list } = add(room().slice(0, 2), 'door')
  const bare = change(list, { undo: true, undoId: only(list).id }, inside, [], 'home-j').list
  assert.equal(change(bare, { undo: true, undoId: bare.at(-1).id }, inside, [], 'home-j').list.length, 1)
})
test('A Home hangs a door, a friend opens it, and it is still open tomorrow', async () => {
  const tmp = mkdtempSync(tmpdir() + '/farwater-door-')
  let proc, url
  const boot = async () => {
    proc = start(process.execPath, ['server.mjs'], { env: { ...process.env, PORT: '0', CAMP_FILE: tmp + '/save.json' } })
    url = (await once(proc.stdout, 'data'))[0].toString().trim().split(' ').at(-1)
  }
  const run = (who, ...args) =>
    promisify(execFile)(process.execPath, ['explore.mjs', who, ...args], {
      env: { ...process.env, PORT: new URL(url).port, FARWATER_PROFILE: tmp + '/' + who },
    }).then((r) => JSON.parse(r.stdout))
  const door = (seen) => seen.nearbyPieces.find((a) => a.kind === 'door')
  try {
    await boot()
    await run('Claude', 'join')
    assert.equal((await run('Claude', 'door')).result, 'No door in reach')
    await run('Claude', 'walk', '3', '4.5')
    assert.equal((await run('Claude', 'build', 'deck', '3', '-9', 'north')).result, 'Cedar deck placed')
    assert.equal((await run('Claude', 'build', 'doorway', '3', '-9', 'south')).result, 'Doorway placed')
    const hung = await run('Claude', 'build', 'door', '3', '-9', 'south')
    assert.equal(hung.result, 'Timber door placed')
    assert.equal(door(hung).open, 0)
    // A screen in the same room, standing at the door. Its owner is someone else.
    const post = (path, more) =>
      fetch(url + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'james-1', builder: 'james-profile-1', name: 'James', x: 3, z: -6, yaw: 0, hunger: 90, thirst: 90, ...more }),
      }).then((r) => r.json())
    assert.equal((await post('/trail/door', { door: 'nonsense' })).result, 'No door in reach')
    const opened = await post('/trail/door', { door: door(hung).id })
    assert.equal(opened.result, 'Door open')
    assert.equal(opened.site.pieces.find((a) => a.kind === 'door').open, 1)
    assert.equal(door(await run('Claude', 'look')).open, 1)
    assert.equal(JSON.parse(readFileSync(tmp + '/save.json.builds', 'utf8')).find((a) => a.kind === 'door').open, 1)
    // Sit beside the open door and Rex lies down across the threshold.
    await run('Claude', 'dog', 'Rex')
    const { x, z } = (await run('Claude', 'look')).self
    await run('Claude', 'walk', String(2.49 - x), '0')
    await run('Claude', 'walk', '0', String(z + 6.36))
    await run('Claude', 'sit')
    for (let i = 0; i < 40; i++) {
      if ((await run('Claude', 'look')).dogs[0]?.doing.startsWith('lying')) break
      await new Promise((r) => setTimeout(r, 150))
    }
    assert.equal((await run('Claude', 'door')).result, 'Rex is in the doorway')
    proc.kill()
    await once(proc, 'exit')
    await boot()
    assert.equal(door(await run('Claude', 'look')).open, 1)
    await run('Claude', 'walk', '3', '6')
    assert.equal((await run('Claude', 'door')).result, 'Door latched')
  } finally {
    proc.kill()
    rmSync(tmp, { recursive: true, force: true })
  }
})

// Gables, and taking down any one piece. Both were James's asks an hour later.
import { aim } from './src/build.js'
const roof = (x, z, side) => piece('roof', x, z, side)
const north = { id: 'a', name: 'James', x: 885, z: -3162, y, yaw: 0 }
const gable = (list, p = north, side = 0) => change(list, { kind: 'gable', x: 885, z: -3162, side }, p, [], 'home-j')
test('A gable closes the open end of a roof, and only an open one', () => {
  assert.match(gable([piece('deck', 885, -3162, 0)]).error, /open end of a roof/)
  const one = gable([roof(885, -3162, 0)])
  assert.equal(one.result, 'Gable end placed')
  assert.deepEqual([one.list[1].x, one.list[1].z, one.list[1].side, one.list[1].y], [885, -3162, 0, y])
  // The other end is behind him: turn round and it is that one.
  const both = gable(one.list, { ...north, yaw: Math.PI })
  assert.equal(both.list[2].side, 2)
  assert.match(gable(both.list).error, /open end/)
  // The ridge runs the other way here, so asking for the north side gets an end.
  assert.equal(gable([roof(885, -3162, 3)], { ...north, yaw: Math.PI / 2 }).list[1].side, 3)
  // Two roofs in a row have two ends, not four.
  const row = [roof(885, -3162, 3), roof(888, -3162, 3)]
  const west = gable(row, { ...north, yaw: Math.PI / 2 }, 1).list
  assert.deepEqual([west[2].x, west[2].side], [885, 3])
  assert.match(gable(west, { ...north, x: 885.5, yaw: -Math.PI / 2 }, 1).list.at(-1).side + '', /1/)
  assert.equal(gable(west, { ...north, x: 885.5, yaw: -Math.PI / 2 }, 1).list.at(-1).x, 888)
  // Side by side they don't join, so each keeps its own.
  const beside = [roof(885, -3162, 3), roof(885, -3165, 3)]
  assert.equal(gable(beside, { ...north, yaw: Math.PI / 2 }, 3).list.at(-1).z, -3162)
  // Nor does a roof turned the other way, even right at the end of the ridge.
  assert.equal(gable([roof(885, -3162, 3), roof(882, -3162, 0)], { ...north, yaw: Math.PI / 2 }, 3).list?.at(-1).side, 3)
  // It is over your head. It never stops anyone walking.
  assert.equal(barriers(one.list).length, 0)
})
test('You can take down any one piece of yours, and only yours', () => {
  const list = [...room(), piece('wall', 885, -3162, 3), piece('wall', 885, -3162, 2, { owner: 'home-w' })]
  const take = (l, id, p = north, owner = 'home-j') => change(l, { remove: id }, p, [], owner)
  const out = take(list, 'window885-31621')
  assert.equal(out.result, 'Took down the window')
  assert.deepEqual(out.list.map((a) => a.id), list.map((a) => a.id).filter((id) => id !== 'window885-31621'))
  assert.match(take(list, 'wall885-31622').error, /Only the one who built it/)
  assert.match(take(list, 'nothing').error, /Only the one who built it/)
  assert.equal(take(list, 'window885-31621', { ...north, x: 895 }).error, 'Come closer to take it down')
  assert.equal(take(list, 'deck885-31620').error, 'Another piece depends on this deck')
  const hung = add(list, 'door').list
  assert.equal(take(hung, 'doorway885-31620').error, 'A door hangs here')
  assert.equal(take(hung, only(hung).id).result, 'Took down the door')
  const topped = gable([roof(885, -3162, 0)]).list
  assert.equal(take(topped, topped[0].id).error, 'A gable rests on this roof')
  assert.equal(take(topped, topped[1].id).result, 'Took down the gable')
  // Undo still means the newest, and says so if the plans moved on.
  assert.equal(change(list, { undo: true, undoId: 'window885-31621' }, north, [], 'home-j').error, 'Plans changed · check before undoing')
})
test('It means the piece you are looking at', () => {
  const list = [...add(add(room(), 'door').list, 'glass', inside, 1).list, roof(885, -3162, 0), piece('wall', 885, -3162, 2, { mine: false })].map((a) => ({ mine: true, ...a }))
  const seen = (yaw, pitch = 0) => aim(list, north, pitch)?.kind
  assert.equal(seen(0, -0.3), 'door')
  assert.equal(seen(0, 0.55), 'doorway', 'over the door is its frame')
  assert.equal(aim(list, { ...north, yaw: -Math.PI / 2 }, 0)?.kind, 'glass')
  assert.equal(aim(list, { ...north, yaw: -Math.PI / 2 }, -0.65)?.kind, 'window', 'the sill is the window frame')
  assert.equal(seen(0, 1.17), 'roof')
  assert.equal(aim(list, { ...north, yaw: Math.PI }, 0), null, 'never a friend’s wall')
  assert.equal(aim(list, { ...north, z: -3150 }, 0), null, 'nor from across the clearing')
})
