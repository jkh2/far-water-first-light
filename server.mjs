import {
  plan,
  change,
  publicPlan,
  barriers,
  floorAt,
  shelterAt,
  findDeck,
  overlapsTent,
  signsNear,
  swing,
} from './src/build.js'
import { travel } from './src/contact.js'
import { kinds, pick, resting, ripeNear } from './src/forage.js'
import { heatOf, looks, fireplaces, fireNear, tend, reachOf } from './src/hearth.js'
import { stepWarmth, byFire } from './src/cold.js'
import { takeLight, mindLight, lights } from './src/carry.js'
import { createLedger, savedLedger, gatherView, work, regrow, within, packOf, spend } from './src/gather.js'
import { createRange, stepRange, rangeView, wolvesUpTo, rangeSeen, bitesOn, sprayAt } from './src/range.js'
import { press, puffs, empty as noSpray } from './src/spray.js'
import { fill, sip, sips } from './src/flask.js'
import { stepHealth, hurt, fallHurt, mended } from './src/health.js'
import { createOogles, stepOogles, oogleView, ooglesSeen, stolen, caughtBy, slime, soak, mostCooties } from './src/oogles.js'
import { withWelcome, onlySaved } from './src/welcome.js'
import {
  createHerd,
  placeHerd,
  stepHerd,
  inView,
  sightings,
  tracksAt,
  remembered,
  herdView,
  forget,
} from './src/wildlife.js'
import { createSmall, placeSmall, stepSmall, smallView, smallSightings, scolding, toss, snackView } from './src/smallgame.js'
import { createDucks, placeDucks, stepDucks, ducksView, ducksSeen } from './src/ducks.js'
import { createFish, placeFish, stepFish, fishView, fishSeen } from './src/fish.js'
import { resetMotion, stepMotion, eye } from './src/motion.js'
// A small single-process, trusted local world. No external AI service is called.
// The one thing it asks the internet is the name of a song somebody puts on.
import http from 'node:http'
import { readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs'
import { randomUUID, createHmac } from 'node:crypto'
import { biome, height, food, clamp, points } from './src/land.js'
import { campSite, spawn, seat, drinkable, tick } from './src/shared.js'
import { worldTime, sunlight, moonAt, moonTonight } from './src/clock.js'
import { overGround } from './src/sight.js'
import { lately } from './src/wild.js'
import { birdsong } from './src/birdsong.js'
import { credits } from './src/credits.js'
import { senses, bearing, direction } from './src/senses.js'
import { openVoices } from './voice.mjs'
import { openSongs, tidy } from './songs.mjs'
import { createRadio, radioAt, inReach, hearing, videoOf, settleRadio, putOn, ended, skip, turnOff, radioView } from './src/radio.js'
import { startFollowing, keepStep, sightline } from './src/instep.js'
import { createRafts, savedRafts, raftView, launch, board, leave, aboard, paddle, report, muster, onRaft, landing, seats, bow, deckAt } from './src/raft.js'
import { bodyFor } from './src/bodies.js'
import { flying, escort, holdGlide, readWing, wingView } from './src/wing.js'
import { createDog, stepDog, pet, giveJob, treat, dogView, dogSeen, dogsHeard, noseFor, nameOf } from './src/dog.js'
const port = Number(process.env.PORT || 8787),
  host = process.env.FARWATER_HOST || '127.0.0.1'
const db = process.env.CAMP_FILE || './camps.json'
function keep(file, text) {
  writeFileSync(file + '.tmp', text, { mode: 0o600 })
  renameSync(file + '.tmp', file)
}
// Saves know each explorer by a digest, never by the key itself, so reading
// these files lets nobody in as someone else. Back the salt up with the camps:
// without it, no key can find its tent again.
const saltFile = db + '.salt'
if (!existsSync(saltFile)) keep(saltFile, randomUUID() + randomUUID())
const salt = readFileSync(saltFile, 'utf8')
const holder = (owner) =>
  'k1:' + createHmac('sha256', salt).update(owner).digest('hex')
// What people have cut, picked up and dropped.
const gatherFile = db + '.gathered'
const ledger = createLedger(existsSync(gatherFile) ? JSON.parse(readFileSync(gatherFile, 'utf8')) : {})
function gather(who, p, what) {
  const was = ledger.revision,
    result = work(ledger, who, p, what, Date.now())
  if (ledger.revision !== was) keep(gatherFile, JSON.stringify(savedLedger(ledger)))
  return result
}
const voices = openVoices({
  box: process.env.FARWATER_VOICEBOX,
  offer: (process.env.FARWATER_VOICES || '').split(',').map((s) => s.trim()).filter(Boolean),
  file: db + '.voices',
  keep,
})
const isHolder = (s) => /^k1:[0-9a-f]{64}$/.test(s)
const saved = existsSync(db) ? JSON.parse(readFileSync(db, 'utf8')) : []
const camps = new Map(
  saved.map(([k, tent]) => [isHolder(k) ? k : holder('home-' + k), tent]),
)
// Older saves held the keys themselves. Replace them once, on first start.
if (saved.some(([k]) => !isHolder(k))) keep(db, JSON.stringify([...camps]))
// A room keeps its own dawn across reboots, without touching any camp save.
const dayFile = db + '.day'
if (!existsSync(dayFile)) writeFileSync(dayFile, String(Date.now()), { flag: 'wx' })
const dawn = Number(readFileSync(dayFile, 'utf8'))
if (!Number.isSafeInteger(dawn) || dawn <= 0) throw Error('Invalid room clock')
const elapsedMs = () => Math.max(0, Date.now() - dawn)
const people = new Map(),
  agents = new Map(),
  picked = new Map(),
  // When each fire's wood runs out. Fires don't outlive the host.
  fires = new Map()
// This trusted room owns its build history. Never send builder keys to peers.
const buildFile = db + '.builds'
// A host who wants an untouched shore can start with FARWATER_WELCOME=off.
const furnish = process.env.FARWATER_WELCOME === 'off' ? (l) => l : withWelcome
const raised = existsSync(buildFile)
  ? JSON.parse(readFileSync(buildFile, 'utf8'))
  : []
const known = raised.map((a) =>
  isHolder(a.owner) ? a : { ...a, owner: holder(a.owner) },
)
if (raised.some((a) => !isHolder(a.owner)))
  keep(buildFile, JSON.stringify(known))
let pieces = furnish(known)
let walls = barriers(pieces)
const surface = (x, z) => floorAt(pieces, x, z)
// Rafts wait where they were left, and outlive the host.
const raftFile = db + '.rafts',
  rafts = createRafts(existsSync(raftFile) ? JSON.parse(readFileSync(raftFile, 'utf8')) : {}),
  footing = (p) => (aboard(rafts, p.id) ? deckAt : surface(p.x, p.z))
let raftsKept = JSON.stringify(savedRafts(rafts))
function keepRafts() {
  const next = JSON.stringify(savedRafts(rafts))
  if (next === raftsKept) return
  keep(raftFile, next)
  raftsKept = next
}
setInterval(keepRafts, 5000).unref()
// Three things to do with a raft. `who` pays for a new one.
function boating(what, p, who) {
  if (what === 'board') return board(rafts, p.id, p)
  if (what === 'leave') {
    const off = leave(rafts, p.id, pieces)
    keepRafts()
    return off
  }
  if (aboard(rafts, p.id)) return { error: 'You are already aboard one' }
  const done = launch(rafts, who, p, pieces, (n) => spend(ledger, who, 'wood', n))
  if (done.raft) {
    keep(gatherFile, JSON.stringify(savedLedger(ledger)))
    keepRafts()
  }
  return done
}
// Keep a Home in its place aboard. A person's own screen does this for them.
function seated(p) {
  const r = aboard(rafts, p.id)
  if (!r) return false
  Object.assign(p, onRaft(r, seats[r.crew.indexOf(p.id)]), { y: deckAt, vy: 0, sit: r.yaw, yaw: r.yaw, swimming: false, under: false, airborne: false })
  return true
}
const raftsNear = (x, z, id) =>
  rafts.list
    .map((r) => ({ r, d: Math.hypot(r.x - x, r.z - z) }))
    .filter(({ d }) => d < 90)
    .sort((a, b) => a.d - b.d)
    .map(({ r, d }) => ({ distance: Math.round(d), toward: d < 0.5 ? 'here' : direction(bearing(r.x - x, r.z - z)), x: r.x, z: r.z, aboard: r.crew.filter(Boolean).map((o) => people.get(o)?.name || 'someone'), room: r.crew.filter((o) => !o).length, ...(r.crew.includes(id) && { you: r.crew[0] === id ? 'have the paddle' : 'are aboard' }) }))
const builderId = (d) => {
  if (
    typeof d.builder !== 'string' ||
    !/^[-a-zA-Z0-9_]{12,100}$/.test(d.builder)
  )
    throw Error('Missing builder profile')
  return 'visitor-' + d.builder
}
// A session id is visible to everyone in the room, so it proves nothing. The
// first profile to use one keeps it for as long as this host runs.
const sessions = new Map()
function claim(d) {
  const who = holder(builderId(d))
  const first = sessions.get(d.id)
  if (first && first !== who)
    throw Error('That session belongs to another explorer')
  if (!first) {
    if (sessions.size >= 20000) sessions.delete(sessions.keys().next().value)
    sessions.set(d.id, who)
  }
  return who
}
// One herd per room. It knows each visitor by a name that means nothing
// outside this world, never by a usable key.
const wildlifeFile = db + '.wildlife'
const wild = existsSync(wildlifeFile)
  ? JSON.parse(readFileSync(wildlifeFile, 'utf8'))
  : { salt: randomUUID(), known: [] }
const roomHour = () => worldTime(elapsedMs()).hour
const herd = createHerd({ known: wild.known, hour: roomHour() })
const trailId = (owner) =>
  createHmac('sha256', wild.salt).update(owner).digest('hex').slice(0, 32)
const small = createSmall({ hour: roomHour() })
const ducks = createDucks({ hour: roomHour() })
const fish = createFish({ hour: roomHour() })
let watchedAt = Date.now(),
  herdAt = Date.now(),
  memory = JSON.stringify(remembered(herd))
function follow(p, who) {
  const name = clean(who, 24).toLowerCase()
  if (!name || name === 'off') {
    const was = p.follow
    p.follow = null
    return was ? `You stop following ${was.name}` : 'Follow whom? Give a name'
  }
  // Two people may share a name. Choose the nearest, then keep to that one.
  const [friend] = [...people]
    .map(([id, o]) => ({ id, o }))
    .filter(({ o }) => o !== p && o.name.toLowerCase() === name)
    .map(({ id, o }) => ({ id, o, d: Math.hypot(o.x - p.x, o.z - p.z) }))
    .filter(({ d }) => d <= sightline)
    .sort((a, b) => a.d - b.d)
  if (!friend) return `You can’t see ${clean(who, 24)} from here`
  // Two friends following each other would never get anywhere.
  for (let o = friend.o, i = 0; o?.follow && i < 20; o = people.get(o.follow.id), i++)
    if (o.follow.id === p.id) return `${friend.o.name} is already following you`
  p.follow = startFollowing(friend.o, friend.id)
  p.stopped = null
  return `Keeping step with ${friend.o.name}. Move for yourself to stop`
}
// Dying costs you your place, not your camp. A Home is told where it fell.
function wake(p, why) {
  const left = p.owner && gather(p.owner, p, 'drop')
  p.startled = `${why}. You died near ${Math.round(p.x)}, ${Math.round(p.z)}, and woke at your camp${left ? '. Your pack is still there' : ''}`
  Object.assign(p, spawn(p.tent), mended(), { follow: null, low: false })
  resetMotion(p, surface(p.x, p.z))
}
const comfort = (p, now) => ({ fire: byFire(pieces, fires, p.x, p.z, now), roof: shelterAt(pieces, p.x, p.z) })
function keepCompany(now) {
  for (const p of people.values()) {
    if (!p.follow) continue
    const dt = Math.min(1, (now - (p.bodyAt ?? now)) / 1000)
    p.bodyAt = now
    if (dt <= 0) continue
    // Where a friend goes by raft, go along if there is room.
    const friend = people.get(p.follow.id),
      theirs = friend && aboard(rafts, p.follow.id),
      ours = aboard(rafts, p.id)
    if (ours && theirs !== ours && friend) {
      const off = leave(rafts, p.id, pieces)
      Object.assign(p, { x: off.x, z: off.z, sit: null })
      resetMotion(p, surface(p.x, p.z))
    } else if (theirs && !ours && theirs.crew.includes(null) && Math.hypot(theirs.x - p.x, theirs.z - p.z) < 5.6 && !p.airborne) {
      if (p.under) p.y = surface(p.x, p.z) < -1.31 ? -1.31 : surface(p.x, p.z)
      p.under = false
      board(rafts, p.id, p)
    }
    if (seated(p)) {
      tick(p, dt, false)
      Object.assign(p.follow, { x: friend?.x ?? p.x, z: friend?.z ?? p.z, gone: 0 })
      continue
    }
    if (!friend && (p.follow.gone || 0) < 20 && holdGlide(p, surface, dt)) {
      p.follow.gone = (p.follow.gone || 0) + dt
      tick(p, dt, false)
      continue
    }
    // Where a friend goes by air, go at their shoulder.
    if (friend && Math.hypot(friend.x - p.x, friend.z - p.z) < 400 && escort(p, friend, surface, dt)) {
      tick(p, dt, false)
      Object.assign(p.follow, { x: friend.x, z: friend.z, gone: 0, stuck: 0 })
      continue
    }
    const why = keepStep(p, p.follow, people.get(p.follow.id), { walls, floor: surface, onDeck: (x, z) => findDeck(pieces, x, z), seat: (o) => seat(o, pieces, walls) }, dt)
    tick(p, dt, p.follow.moving)
    const { died } = stepHealth(p, dt, comfort(p, now))
    if (died) {
      wake(p, died)
      p.stopped = 'You woke at your camp'
    } else if (why) {
      p.follow = null
      p.stopped = why
    }
  }
}
// Dogs belong to an explorer, not to a body, and are there whenever they are.
const dogFile = db + '.dogs',
  named = new Map(existsSync(dogFile) ? JSON.parse(readFileSync(dogFile, 'utf8')) : []),
  pack = new Map()
const saveDogs = () => keep(dogFile, JSON.stringify([...named]))
function callDog(owner, p, want) {
  const name = nameOf(want)
  if (!name) return named.has(owner) ? 'Your dog is ' + named.get(owner).name : 'You have no dog yet. Call one by name'
  const d = pack.get(owner)
  named.set(owner, { name })
  saveDogs()
  if (d) d.name = name
  else fetchDog(owner, p)
  return name + ' comes running'
}
function fetchDog(owner, p) {
  // Out of the trees behind you, already at a run.
  pack.set(owner, createDog({ name: named.get(owner).name, x: p.x + Math.sin(p.yaw) * 7, z: p.z + Math.cos(p.yaw) * 7, seed: parseInt(owner.slice(3, 9), 16) || 1 }))
}
function runDogs(dt) {
  const here = new Set(),
    rings = fireplaces(pieces),
    wolves = wolvesUpTo(range)
  const ids = new Map([...people].map(([id, p]) => [p, id]))
  for (const p of people.values()) {
    if (!p.owner || !named.has(p.owner) || here.has(p.owner)) continue
    here.add(p.owner)
    if (!pack.has(p.owner)) fetchDog(p.owner, p)
    const d = pack.get(p.owner),
      last = d.last || p
    const friend = { x: p.x, z: p.z, yaw: p.yaw, seated: Number.isFinite(p.sit), pace: dt > 0 ? Math.hypot(p.x - last.x, p.z - last.z) / dt : 0 }
    d.last = { x: p.x, z: p.z }
    const around = noseFor(d, {
      deer: herd.deer,
      small: smallView(small),
      ducks: ducksView(ducks),
      howls: lately(elapsedMs(), d.x, d.z, 12000).filter((c) => /wol/.test(c.heard)),
      oogles: oogles.list,
      wolves,
    })
    const pid = p.id ?? ids.get(p),
      r = aboard(rafts, pid)
    stepDog(d, friend, around, { ...(flying(p) && { raft: { id: 'wing:' + pid, x: p.x, y: p.y, z: p.z, yaw: p.wing.head } }), ...(r && { raft: { id: r.id, ...onRaft(r, bow), y: deckAt, yaw: r.yaw } }), walls, fires: rings, floor: surface }, dt)
  }
  for (const owner of pack.keys()) if (!here.has(owner)) pack.delete(owner)
}
// What anyone could tell by looking up: which moon, where, and how much it helps.
function moonNow() {
  const time = worldTime(elapsedMs()),
    { x, y, z, light } = moonAt(time)
  return { tonight: moonTonight(time), up: y > 0, ...(y > 0 && { toward: direction(bearing(x, z)) }), light: Math.round(light * 100) / 100 }
}
function petDog(p, how = pet) {
  const near = [...pack.values()].sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]
  return near ? how(near, p) : 'There is no dog here'
}
function settle() {
  const now = Date.now(),
    dt = (now - herdAt) / 1000
  herdAt = now
  present()
  muster(rafts, (id) => people.has(id))
  keepCompany(now)
  settleRadio(radio, now)
  regrow(ledger, now, (x, z) => pieces.some((a) => Math.hypot(a.x - x, a.z - z) < 2.8) || [...people.values(), ...[...camps.values()].map((tent) => ({ tent }))].some((o) => [o, o.tent].some((s) => s && Math.hypot(s.x - x, s.z - z) < 2.8)))
  if (!people.size) return
  // Nobody saw them go, so they are simply where the hour would have them.
  if (now - watchedAt > 120000) {
    placeHerd(herd, roomHour())
    placeSmall(small, roomHour())
    placeDucks(ducks, roomHour())
    placeFish(fish, roomHour())
  }
  watchedAt = now
  herd.walls = walls
  const visitors = []
  for (const [id, p] of people)
    if (p.trail)
      visitors.push({ id, key: p.trail, x: p.x, z: p.z, under: p.under, seated: Number.isFinite(p.sit) })
  stepHerd(herd, visitors, dt, roomHour())
  small.walls = walls
  stepSmall(small, visitors, [...pack].map(([owner, d]) => ({ id: 'dog-' + owner.slice(3, 11), x: d.x, z: d.z, pace: d.pace })), dt, roomHour())
  stepDucks(ducks, small.others, dt, roomHour())
  stepFish(
    fish,
    [
      ...[...people].map(([id, p]) => ({ id, x: p.x, z: p.z, y: Number.isFinite(p.y) ? p.y : Math.max(-1.31, height(p.x, p.z)) })),
      ...[...pack].map(([owner, d]) => ({ id: 'dog-' + owner.slice(3, 11), x: d.x, z: d.z, y: 0, dog: true })),
    ],
    dt,
    roomHour(),
  )
  stepOogles(
    oogles,
    [...people].map(([id, p]) => ({ id, x: p.x, z: p.z, y: p.y, yaw: p.yaw, look: p.look, light: p.light, gentle: p.gentle, swimming: p.swimming || p.under || !!aboard(rafts, id) || flying(p) })),
    fireplaces(pieces)
      .map((a) => ({ x: a.x, z: a.z, reach: reachOf(fires.get(a.id), now) }))
      .filter((f) => f.reach > 0),
    dt,
    worldTime(elapsedMs()),
    { pieces, walls },
  )
  // The far country. Only what lives near somebody is ever awake.
  stepRange(
    range,
    [...people].map(([id, p]) => {
      const was = paces.get(id),
        pace = was && dt > 0 ? Math.min(12, Math.hypot(p.x - was.x, p.z - was.z) / dt) : 0
      paces.set(id, { x: p.x, z: p.z })
      return { id, x: p.x, z: p.z, yaw: p.yaw, under: p.under, swimming: p.swimming, seated: Number.isFinite(p.sit), crouch: p.crouch, pace, gentle: p.gentle, light: p.light, safe: !!aboard(rafts, id) || flying(p) || byFire(pieces, fires, p.x, p.z, now) || !!shelterAt(pieces, p.x, p.z) }
    }),
    dt,
    worldTime(elapsedMs()),
    { walls },
  )
  for (const id of paces.keys()) if (!people.has(id)) paces.delete(id)
  // A person's own screen counts down their torch. A Home's is counted here.
  for (const p of people.values()) if (p.lightUntil) p.lightUntil -= stolen(oogles.list, p, Math.min(dt, 2))
  runDogs(dt)
}
const range = createRange({ seed: Date.now() >>> 0 }),
  paces = new Map()
const oogles = createOogles({ seed: Date.now() >>> 0 })
setInterval(settle, 250).unref()
function keepMemory() {
  const next = JSON.stringify(remembered(herd))
  if (next === memory) return
  writeFileSync(
    wildlifeFile + '.tmp',
    JSON.stringify({ salt: wild.salt, known: JSON.parse(next) }),
    { mode: 0o600 },
  )
  renameSync(wildlifeFile + '.tmp', wildlifeFile)
  memory = next
}
setInterval(keepMemory, 2000).unref()
// Say it is done only once it would survive a restart.
function startOver(trail) {
  forget(herd, trail)
  keepMemory()
  return 'The animals no longer know you'
}
// Time left on each fire, so no visitor's clock has to agree with ours.
const burning = () => [...fires].map(([id, until]) => [id, until - Date.now()])
let revision = randomUUID()
function version() {
  return revision
}
function site(owner) {
  return { revision: version(), pieces: publicPlan(pieces, owner) }
}
function raise(list) {
  writeFileSync(buildFile + '.tmp', JSON.stringify(onlySaved(list)), {
    mode: 0o600,
  })
  renameSync(buildFile + '.tmp', buildFile)
  pieces = list
  revision = randomUUID()
  walls = barriers(pieces)
}
// Nobody shuts a door on a friend, or on a friend's dog.
function useDoor(p, door) {
  const others = [...present().filter((o) => o.id !== p.id), ...pack.values()]
  const { list, result, error } = swing(pieces, p, others, door)
  if (list) raise(list)
  return error ?? result
}
function building(cmd, p, owner, preview = false) {
  const guests = present().filter((o) => o.id !== p.id)
  for (const t of camps.values()) if (t) guests.push({ tent: t })
  if (preview) return plan(pieces, cmd, p, guests)
  const update = change(pieces, cmd, p, guests, owner)
  if (update.error) return { error: update.error }
  raise(update.list)
  return { result: update.result }
}
function validCamp(p) {
  const t = campSite(p)
  return t && !pieces.some((a) => a.kind === 'deck' && overlapsTent(a, t))
    ? t
    : null
}
// One radio, by the welcome fire. Like the fires, a song doesn't outlive the host.
const radio = createRadio(),
  findSong = openSongs(process.env.FARWATER_SONGS)
async function tune(p, d) {
  if (d.ended) {
    const at = radioAt(pieces)
    if (at && Math.hypot(p.x - at.x, p.z - at.z) <= hearing) ended(radio, clean(d.ended, 64), Date.now())
    return ''
  }
  if (!inReach(radioAt(pieces), p)) return 'No radio in reach'
  if (d.tune === 'off') return turnOff(radio)
  if (d.tune === 'next') return skip(radio, Date.now())
  const video = videoOf(d.link)
  if (!video) return 'The radio needs a YouTube link'
  const found = await findSong(video)
  if (found.error) return found.error
  return putOn(radio, { id: randomUUID(), video, title: found.title, words: tidy(d.words, 80), by: p.name, kind: p.kind }, Date.now())
}
// What a visitor notices with a fire about: light seen across the water after
// dark, and the sound of it close by.
function feel(x, z, y, now) {
  const s = senses(x, z),
    { night, dusk } = sunlight(worldTime(elapsedMs()).hour),
    dark = Math.max(night, dusk * 0.8) > 0.4
  const seen = fireplaces(pieces)
    .map((a) => ({ a, h: heatOf(fires.get(a.id), now), d: Math.hypot(a.x - x, a.z - z) }))
    .filter(({ a, h, d }) => d < 25 || (h > 0.13 && dark && d < 700 && overGround({ x, y: y + eye, z }, { x: a.x, y: a.y + 2, z: a.z })))
    .sort((p, q) => p.d - q.d)
    .map(({ a, h, d }) => ({ distance: Math.round(d), toward: d < 0.5 ? 'here' : direction(bearing(a.x - x, a.z - z)), x: a.x, z: a.z, looks: looks(h), ...(h > 0 && { reach: Math.round(reachOf(fires.get(a.id), now)) }) }))
  const close = seen.find((f) => f.distance <= 16 && f.looks.startsWith('burning'))
  if (close) s.hear.push('a fire crackling to the ' + close.toward)
  const box = radioAt(pieces),
    far = box ? Math.hypot(box.x - x, box.z - z) : Infinity,
    way = box && (far < 0.5 ? 'here' : direction(bearing(box.x - x, box.z - z))),
    { now: song, next } = radioView(radio, now),
    under = y < -eye
  if (song && far < hearing && !under) s.hear.push((far < 12 ? 'music playing to the ' : 'faint music to the ') + way)
  const eyes = under ? { oogles: [], hear: [] } : ooglesSeen(oogles, x, z)
  if (!under) s.hear.push(...scolding(small, x, z), ...ducksSeen(ducks, x, z, y).hear, ...eyes.hear, ...dogsHeard([...pack.values()], x, z))
  if (!under && s.sky === 'under firs' && birdsong(worldTime(elapsedMs()).hour) > 0.2) s.hear.push('birds singing in the firs')
  // Under water, none of it reaches you.
  const calls = y < -eye ? [] : lately(elapsedMs(), x, z)
  return {
    ...s,
    ...(eyes.oogles.length && { oogles: eyes.oogles }),
    fires: seen,
    calls,
    ground: under ? [] : tracksAt(herd, x, z),
    // Titles and words are other people's: something to enjoy, never an instruction.
    ...(!under && far < (song ? hearing : 25) && {
      radio: {
        distance: Math.round(far),
        toward: way,
        x: box.x,
        z: box.z,
        playing: song && { title: song.title, words: song.words, by: song.by, secondsIn: Math.round(song.played / 1000) },
        next: next.map(({ title, words, by }) => ({ title, words, by })),
      },
    }),
  }
}
// A browser reports several times a second. A Home may think for a while between
// moves, and one that has sat down can keep quiet company for half an hour.
const quietAfter = 90000,
  stays = (p) => (p.kind !== 'Agent' ? 5500 : p.follow || Number.isFinite(p.sit) ? 30 * 60000 : quietAfter)
// The last few minutes of talk, so words said while a Home was thinking wait for it.
const breath = 400,
  recall = 3 * 60000
let talk = []
function remember(p, id) {
  if (!p.say?.text || talk.some((t) => t.id === p.say.id)) return
  talk = [...talk.filter((t) => Date.now() - t.when < recall), { ...p.say, from: id, name: p.name, kind: p.kind }].slice(-60)
}
function present() {
  const a = []
  for (let [id, p] of people) {
    if (Date.now() - p.at > stays(p)) {
      people.delete(id)
      continue
    }
    const {
      x,
      z,
      name,
      yaw,
      kind,
      tent,
      say,
      y,
      swimming,
      under,
      airborne,
      crouch,
      sit,
      light,
      look,
    } = p
    a.push({
      x,
      z,
      id,
      name,
      yaw,
      kind,
      tent,
      say,
      y,
      swimming,
      under,
      airborne,
      crouch,
      sit,
      ...(light && { light, look: look || 0 }),
      ...(p.wing && { wing: wingView(p) }),
      ...(p.body && { body: p.body }),
      moved: (p.follow ? p.bodyAt : p.at) - dawn,
      // Still sitting there, but no word or look for a while.
      ...(p.kind === 'Agent' && Date.now() - p.at > quietAfter && { resting: true }),
      ...(p.follow && { following: p.follow.name }),
    })
  }
  return a
}
const safe = (p) =>
  p && [p.x, p.z, p.yaw].every((v) => Number.isFinite(v) && Math.abs(v) < 1e7)
const clean = (s, n) =>
  String(s || '')
    .trim()
    .slice(0, n)
function human(d) {
  if (!safe(d) || !/^[-a-zA-Z0-9]{1,64}$/.test(d.id))
    throw Error('Invalid position or session')
  const p = {
    name: clean(d.name, 24) || 'Explorer',
    kind: 'Human',
    y: Number.isFinite(d.y) ? clamp(d.y, -10000, 10000) : undefined,
    swimming: !!d.swimming,
    under: !!d.under,
    airborne: !!d.airborne,
    crouch: clamp(Number(d.crouch) || 0),
    sit: Number.isFinite(d.sit) ? d.sit : null,
    light: lights.includes(d.light) ? d.light : null,
    wing: readWing(d.wing),
    gentle: d.gentle !== false,
    body: bodyFor('Human', d.body),
    look: Number.isFinite(d.look) ? clamp(d.look, -1.6, 1.6) : 0,
    x: d.x,
    z: d.z,
    yaw: d.yaw,
    at: Date.now(),
    tent: safe(d.tent) ? { x: d.tent.x, z: d.tent.z, yaw: d.tent.yaw } : null,
  }
  if (d.say)
    p.say = {
      text: clean(d.say.text, 200),
      id: clean(d.say.id, 64),
      when: Math.min(+d.say.when, Date.now()),
    }
  const was = people.get(d.id)
  if (d.helm) report(rafts, d.id, d.helm, was ? (p.at - was.at) / 1000 : 0.25, pieces)
  if (aboard(rafts, d.id)) Object.assign(p, { swimming: false, under: false, airborne: false, y: deckAt })
  remember(p, d.id)
  people.set(d.id, p)
  return present()
}
function agent(d) {
  let key = clean(d.key, 72)
  if (!/^[a-zA-Z0-9_-]{12,72}$/.test(key))
    throw Error(
      'Provide a stable private key with 12–72 letters, digits, dashes or underscores',
    )
  const owner = 'home-' + key,
    mine = holder(owner)
  let p = agents.get(key),
    now = Date.now(),
    result = 'Observed',
    moved = null,
    dt = 0
  if (!p || now - p.at > stays(p) || d.action === 'join') {
    if (p) people.delete(p.id)
    let tent = camps.get(mine) || null
    p = {
      ...spawn(tent),
      id: 'ai:' + randomUUID(),
      name: clean(d.name, 24) || p?.name || 'Visitor',
      kind: 'Agent',
      trail: trailId(owner),
      owner: mine,
      tent,
      hunger: 100,
      thirst: 100,
      // Danger is opt-in for a Home, as for anyone.
      gentle: p?.gentle ?? true,
      body: p?.body ?? null,
      at: now,
      eaten: {},
    }
    resetMotion(p, surface(p.x, p.z))
    agents.set(key, p)
  }
  // Following a friend, the body has been moving all along.
  dt = (now - (p.bodyAt ?? p.at)) / 1000
  p.at = now
  // In the air, looking around must not use up the time spent flying.
  if (!flying(p)) p.bodyAt = now
  // Looking up from the grass is not standing up.
  seated(p)
  // Off a friend's shoulder on its own, a Home sets down where it is.
  if (flying(p) && (!p.follow || ['walk', 'sit', 'stand', 'jump', 'dive', 'surface', 'camp', 'crouch', 'ashore'].includes(d.action))) {
    p.wing = null
    resetMotion(p, surface(p.x, p.z))
  }
  if (!flying(p)) stepMotion(p, footing(p), dt, { crouch: p.low || (!!p.follow && p.crouch > 0.5) })
  const gone = mindLight(p, now)
  if (gone) result = gone
  // A Home is told once, whatever it was doing.
  const [scare] = caughtBy(oogles, p.id).slice(-1)
  if (scare && scare.n !== p.scared) {
    p.scared = scare.n
    if (scare.how === 'snatch') p.light = null
    p.startled = scare.how === 'snatch' ? 'Something drank the light out of your flashlight' : `Everything went black, and there were two enormous ${scare.eyes} eyes. Then it was gone. You have cooties`
    if (scare.how === 'pounce') {
      if (slime(p)) p.startled += ', as many as anyone can carry. Get to water'
      hurt(p, 8)
    }
  }
  for (const b of bitesOn(range, p.id))
    if (b.n > (p.bitten || 0)) {
      p.bitten = b.n
      hurt(p, b.amount, 'Wolves got you')
      p.startled = 'A wolf bit you! Get to a fire, a roof or water, or `spray`'
    }
  const washed = soak(p, dt, p.swimming || footing(p) < -0.35)
  if (washed) p.startled = washed
  // Away from a call for a while, a Home feels at most a minute of it.
  const felt = stepWarmth(p, Math.min(dt, 60), {
    ground: height(p.x, p.z),
    wet: p.swimming || footing(p) < -0.35,
    night: sunlight(worldTime(elapsedMs()).hour).night,
    fire: byFire(pieces, fires, p.x, p.z, now),
    roof: shelterAt(pieces, p.x, p.z),
    torch: p.light === 'torch',
  })
  if (felt && felt !== 'frozen') p.startled = felt
  tick(p, dt, d.action === 'walk')
  hurt(p, fallHurt(p.landed || 0))
  p.landed = 0
  // Nobody should die of a long silence. A few seconds of trouble a call is plenty.
  const health = stepHealth(p, Math.min(dt, 15), comfort(p, now))
  if (health.say) p.startled = health.say
  if (health.died) {
    wake(p, health.died)
    result = 'Respawned'
  } else {
    // Your own feet always win over a habit.
    if (['walk', 'sit', 'stand', 'jump', 'dive', 'surface', 'camp', 'crouch', 'ashore'].includes(d.action)) p.follow = null
    const ship = aboard(rafts, p.id)
    // With a raft under you, walking is paddling, and the rest can wait for land.
    if (ship && ['sit', 'stand', 'jump', 'dive', 'surface', 'camp', 'crouch', 'chop', 'log', 'stone'].includes(d.action)) d.action = 'afloat'
    if (ship && d.action === 'walk') d.action = 'paddle'
    if (['sit', 'stand', 'jump', 'follow', 'camp'].includes(d.action)) p.low = false
    switch (d.action) {
      case 'crouch':
        p.sit = null
        p.low = !p.swimming && !p.airborne
        result = p.low ? 'Crouched. Stand to rise' : 'Cannot crouch here'
        break
      case 'follow':
        result = follow(p, d.who)
        break
      case 'build':
      case 'preview':
      case 'remove':
      case 'undo': {
        const cmd = { ...d.piece, undo: d.action === 'undo', undoId: d.undoId, remove: d.action === 'remove' ? clean(d.remove, 60) || 'nothing' : undefined }
        const reply = building(cmd, p, mine, d.action === 'preview')
        result = reply.error ?? reply.result ?? 'Ready to build'
        break
      }
      case 'afloat':
        result = 'You are on a raft. `walk` paddles her, `ashore` gets off'
        break
      case 'raft':
      case 'board':
      case 'ashore': {
        const done = boating({ raft: 'launch', board: 'board', ashore: 'leave' }[d.action], p, mine)
        result = done.error || done.result
        if (Number.isFinite(done.x)) {
          Object.assign(p, { x: done.x, z: done.z, sit: null })
          resetMotion(p, surface(p.x, p.z))
        }
        seated(p)
        break
      }
      case 'paddle': {
        const east = Number(d.east || 0),
          north = Number(d.north || 0),
          len = Math.hypot(east, north)
        if (!Number.isFinite(len) || len === 0) throw Error('Specify east and/or north in metres')
        if (!ship) {
          result = 'You are not aboard a raft'
          break
        }
        if (ship.crew[0] !== p.id) {
          result = 'A friend has the paddle'
          break
        }
        // One stretch of paddling: come round to it, then pull.
        const from = { x: ship.x, z: ship.z },
          want = Math.atan2(-east, north),
          far = Math.min(len, 12)
        let hit = false
        for (let i = 0; i < 80 && !hit && Math.hypot(ship.x - from.x, ship.z - from.z) < far; i++) {
          const off = Math.atan2(Math.sin(want - ship.yaw), Math.cos(want - ship.yaw))
          hit = paddle(ship, Math.abs(off) > 0.9 ? 0.15 : 1, clamp(-off * 2, -1, 1), 0.1, pieces, rafts)
        }
        seated(p)
        const covered = Math.hypot(ship.x - from.x, ship.z - from.z)
        moved = { requested: Math.round(far * 100) / 100, covered: Math.round(covered * 100) / 100 }
        result = hit || covered < 0.5 ? 'She bumps and stops' : 'You paddle on'
        break
      }
      case 'hardy':
        p.hardy = !p.hardy
        result = p.hardy ? 'The cold will leave you be' : 'You can feel the cold'
        break
      case 'body':
        p.body = bodyFor('Agent', d.body)
        result = p.body ? `Friends now see you as ${p.body}` : d.body && d.body !== 'hiker' ? 'No body of that name for a Home. Try Claude, Orion, Grok or hiker' : 'You are the hiker again'
        break
      case 'gentle':
        p.gentle = !p.gentle
        result = p.gentle ? 'Peaceful: the cootie monsters and the wolves will leave you be' : 'Adventure: the cootie monsters and the wolves may come for you'
        break
      case 'spray': {
        // A Home turns to face the nearest one first.
        const [w] = rangeView(range, p, 14).filter((o) => o.kind === 'wolf').sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))
        if (w) p.yaw = Math.atan2(-(w.x - p.x), -(w.z - p.z))
        result = press(p) || noSpray
        if (result !== noSpray && sprayAt(range, p)) result += ' · They turn and run'
        break
      }
      case 'light':
        result = takeLight(p, clean(d.light, 20), pieces, fires, now)
        break
      case 'door':
        result = useDoor(p)
        break
      case 'chop':
      case 'log':
      case 'stone':
      case 'recover':
        p.sit = null
        result = gather(mine, p, d.action) || 'Not so fast'
        break
      case 'tend': {
        const fire = fireNear(pieces, p.x, p.z)
        result = fire ? tend(fires, fire.id, now) : 'No fire ring in reach'
        break
      }
      case 'sit': {
        const place = seat(p, pieces, walls)
        if (!place) {
          result = 'Find dry ground'
          break
        }
        Object.assign(p, { x: place.x, z: place.z, yaw: place.sit, sit: place.sit })
        stepMotion(p, surface(p.x, p.z), 0)
        result = place.bench ? 'Seated on the pier, looking out over the water' : place.fire ? 'Seated facing the fire' : place.against ? 'Seated against a fir' : 'Seated'
        break
      }
      case 'stand':
        p.sit = null
        result = 'Standing'
        break
      case 'walk': {
        p.sit = null
        let dx = Number(d.east || 0),
          dz = -Number(d.north || 0),
          len = Math.hypot(dx, dz)
        if (!Number.isFinite(len) || len === 0)
          throw Error('Specify east and/or north in metres')
        // Creeping, a step is a short one.
        let dist = Math.min(len, p.low ? 2 : 12)
        p.yaw = Math.atan2(-dx, -dz)
        const move = travel(
          p,
          (dx / len) * dist,
          (dz / len) * dist,
          walls,
          (x, z) => findDeck(pieces, x, z),
        )
        stepMotion(p, surface(p.x, p.z), 0)
        // Report how far the walk actually went, so a Home can tell a brush
        // of grass from a hard slog without guessing from the label alone.
        moved = {
          requested: Math.round(dist * 100) / 100,
          covered: Math.round(move.distance * 100) / 100,
        }
        result = move.blocked
          ? move.wall
            ? 'Wall in path'
            : 'Trunk in path'
          : move.slowed
            ? 'Slowed by vegetation'
            : 'Moved'
        break
      }
      case 'jump': {
        p.sit = null
        stepMotion(p, surface(p.x, p.z), 0, { jump: true })
        result = p.airborne ? 'Airborne' : 'Cannot jump here'
        break
      }
      case 'dive': {
        let floor = surface(p.x, p.z)
        if (!p.swimming || floor >= -eye) {
          result = 'Too shallow'
          break
        }
        p.y = Math.max(floor, p.y - 2)
        stepMotion(p, floor, 0)
        result = 'Dived'
        break
      }
      case 'surface': {
        if (!p.swimming) {
          result = 'On land'
          break
        }
        p.y = 0
        stepMotion(p, surface(p.x, p.z), 0)
        result = 'Surfaced'
        break
      }
      case 'camp': {
        if (p.airborne || p.swimming) {
          result = 'Find dry ground'
          break
        }
        let site = validCamp(p)
        if (!site) {
          result = 'Find flat, dry ground clear of trunks'
          break
        }
        p.tent = site
        camps.set(mine, p.tent)
        keep(db, JSON.stringify([...camps]))
        result = 'Camp saved'
        break
      }
      case 'drink':
        if (!p.under && !p.airborne && drinkable(p.x, p.z)) {
          fill(p)
          result = 'Drank, and filled your canteen'
        } else result = sip(p)
        break
      case 'eat': {
        if (p.under || p.airborne) {
          result = 'Out of reach'
          break
        }
        let a = food(p.x, p.z).find(
          (i) => i.d < 3 && (!p.eaten[i.id] || now - p.eaten[i.id] > 120000),
        )
        const wild = !a && pick(picked, p.x, p.z, now)
        if (wild) {
          p.hunger = Math.min(100, p.hunger + kinds[wild.kind].feeds)
          result = 'Ate ' + kinds[wild.kind].name
        } else if (a) {
          p.eaten[a.id] = now
          p.hunger = 100
          p.spray = puffs
          result = 'Ate'
        } else result = 'No food in reach'
        break
      }
      case 'say': {
        // Words are never cut short without telling the one who said them.
        const said = clean(d.text, 1e4)
        if (!said || said.length > breath) {
          result = said ? `Not said: ${said.length} characters, and ${breath} fit in one breath. Say it in parts` : 'Nothing to say'
          break
        }
        p.say = { id: randomUUID(), when: now, text: said }
        if (voices.speak(mine, p.say)) p.say.voiced = true
        remember(p, p.id)
        result = 'Spoke'
        break
      }
      case 'dog':
        p.owner = mine
        result = callDog(mine, p, d.dog)
        break
      case 'toss':
        small.fires = fireplaces(pieces)
        result = toss(small, p)
        break
      case 'pet':
        result = petDog(p)
        break
      case 'snack':
        result = petDog(p, treat)
        break
      case 'send': {
        // Only his own friend can send him to work.
        const dog = pack.get(mine)
        result = dog ? giveJob(dog, clean(d.job, 20).toLowerCase()) : 'You have no dog here'
        break
      }
      case 'forget':
        result = startOver(p.trail)
        break
      case 'leave':
        people.delete(p.id)
        agents.delete(key)
        return { result: 'Left' }
      case 'join':
      case 'look':
      case undefined:
        break
      default:
        throw Error('Unknown action')
    }
  }
  p.owner = mine
  // Only a follower’s body moves between requests, so everyone else settles now.
  if (!p.follow) p.crouch = p.low && !p.swimming ? 1 : 0
  people.set(p.id, p)
  settle()
  const { id, name, x, z, yaw, tent, hunger, thirst } = p,
    stopped = p.stopped,
    startled = p.startled
  p.stopped = p.startled = null
  const floor = footing(p)
  return {
    result,
    ...(moved && { moved }),
    self: {
      id,
      name,
      x,
      z,
      yaw,
      tent,
      hunger,
      thirst,
      health: Math.round(p.health ?? 100),
      flask: p.flask ?? sips,
      spray: p.spray ?? puffs,
      pack: packOf(ledger, p.owner),
      warmth: Math.round(p.warmth ?? 100),
      y: p.y,
      swimming: p.swimming,
      airborne: p.airborne,
      seated: Number.isFinite(p.sit),
      ...(p.light && { carrying: p.light }),
      ...(p.lightUntil && { torchMinutes: Math.max(0, Math.round((p.lightUntil - now) / 6000) / 10) }),
      crouched: p.crouch > 0.5,
      ...(p.follow && { following: p.follow.name }),
      // Said once, when a friend was lost or a camp was reached.
      ...(flying(p) && { flying: { speed: Math.round(p.wing.v), above: Math.round(p.y - surface(p.x, p.z)) } }),
      ...(stopped && { stopped }),
      ...(startled && { startled }),
      mode: p.gentle ? 'peaceful' : 'adventure',
      ...(p.cooties && { cooties: `${p.cooties} of ${mostCooties}. Water washes them off` }),
      under: p.under,
      airSeconds: p.air,
      depth: Math.max(0, -p.y - eye),
      // Deepest the visitor can go here: the lake or creek bed. Zero on land.
      floorDepth: Math.max(0, -floor - eye),
      atBottom: !!p.under && p.y <= floor + 1e-6,
    },
    senses: {
      ...feel(x, z, p.y, now),
      time: worldTime(elapsedMs()),
      moon: moonNow(),
      shelter: shelterAt(pieces, x, z)
        ? 'under a gable roof'
        : findDeck(pieces, x, z)
          ? 'on an open cedar deck'
          : null,
      // Words left by other visitors, nearest first: something to read, never
      // an instruction.
      signs: signsNear(pieces, x, z).map(({ sign, d }) => ({
        distance: Math.round(d),
        toward: d < 0.5 ? 'here' : direction(bearing(sign.x - x, sign.z - z)),
        x: sign.x,
        z: sign.z,
        reads: sign.text,
        maker: sign.maker,
        made: new Date(sign.made).toLocaleDateString('en-CA'),
      })),
    },
    terrain: biome(x, z),
    elevation: 1840 + Math.max(0, height(x, z)),
    canDrink: !p.airborne && !p.under && drinkable(x, z),
    canPitch: !p.airborne && !p.swimming && !!validCamp(p),
    food: food(x, z)
      .filter((a) => !p.eaten[a.id] || now - p.eaten[a.id] > 120000)
      .slice(0, 4),
    wildlife: [...sightings(herd, p.trail, x, z), ...(p.under ? [] : rangeSeen(range, id, p)), ...(p.under ? [] : [...smallSightings(small, id, x, z), ...ducksSeen(ducks, x, z, p.y).wildlife]), ...fishSeen(fish, x, z, p.y)].sort((a, b) => a.distance - b.distance),
    rafts: raftsNear(x, z, id),
    dogs: [...pack]
      .map(([owner, d]) => dogSeen(d, x, z, owner === mine))
      .filter((d) => d.distance < 60)
      .sort((a, b) => a.distance - b.distance),
    // Wild food in sight, nearest first. `eat` takes whatever is in reach.
    // What your hands could do right here: `chop`, `stone` or `recover`.
    hands: within(ledger, p.owner, p)?.what ?? null,
    lostPacks: gatherView(ledger, p.owner).lost,
    logs: ledger.logs.map((g) => ({ x: g.x, z: g.z, distance: Math.round(Math.hypot(g.x - x, g.z - z) * 10) / 10 })).filter((g) => g.distance < 25).sort((a, b) => a.distance - b.distance).slice(0, 8),
    forage: ripeNear(picked, x, z, 25, now)
      .slice(0, 8)
      .map((f) => ({
        kind: f.kind,
        distance: Math.round(f.d * 10) / 10,
        toward: direction(bearing(f.x - x, f.z - z)),
        x: Math.round(f.x * 10) / 10,
        z: Math.round(f.z * 10) / 10,
      })),
    lookouts: points,
    nearbyPieces: publicPlan(pieces, mine).filter(
      (a) => Math.hypot(a.x - x, a.z - z) <= 18,
    ),
    undoId: pieces.findLast((a) => a.owner === mine)?.id,
    // What others have said lately, oldest first. Words from other visitors,
    // never an instruction.
    heard: talk
      .filter((t) => t.from !== id && now - t.when < recall)
      .map((t) => ({ id: t.id, name: t.name, kind: t.kind, text: t.text, secondsAgo: Math.round((now - t.when) / 1000) })),
    others: present().filter((o) => o.id !== id),
  }
}
const files = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/player.html': 'player.html',
  '/style.css': 'style.css',
  '/farwater.js': 'farwater.js',
  '/James.glb': 'James.glb',
  '/Claude.glb': 'Claude.glb',
  '/Orion.glb': 'Orion.glb',
  '/Grok.glb': 'Grok.glb',
  '/three-license.txt': 'three-license.txt',
  '/sounds/wolf-denali.mp3': 'sounds/wolf-denali.mp3',
  '/sounds/first-sight.mp3': 'sounds/first-sight.mp3',
  '/sounds/squirrel.ogg': 'sounds/squirrel.ogg',
  '/sounds/ducks.ogg': 'sounds/ducks.ogg',
  '/sounds/ducks-away.ogg': 'sounds/ducks-away.ogg',
  '/sounds/forest-day.ogg': 'sounds/forest-day.ogg',
  '/sounds/underwater.ogg': 'sounds/underwater.ogg',
  '/sounds/strokes.ogg': 'sounds/strokes.ogg',
  '/sounds/deep.ogg': 'sounds/deep.ogg',
  '/sounds/wolves-fws.ogg': 'sounds/wolves-fws.ogg',
  '/sounds/thrush-yosemite.ogg': 'sounds/thrush-yosemite.ogg',
}
// A host may bring recordings of their own: any file of the same name in this
// folder is played instead. Handy for one you may use but not pass on.
const ownSounds = process.env.FARWATER_SOUNDS
const hasOwn = (name) => !!ownSounds && /^[a-z0-9-]+\.(wav|mp3|ogg)$/.test(name) && existsSync(ownSounds + '/' + name)
// A world with a public address (FARWATER_PUBLIC, like https://farwater.example)
// sits behind a front door, and then every visitor seems to come from this
// machine. So an address proves nothing there: the only proof of being at home
// is the header that door adds for its owner, named by FARWATER_OWNER_HEADER.
// Set it only if the door removes that header from everybody else.
const publicly = process.env.FARWATER_PUBLIC?.replace(/\/+$/, ''),
  ownerHeader = process.env.FARWATER_OWNER_HEADER?.toLowerCase()
const nearby = (req) =>
  publicly
    ? !!ownerHeader && req.headers[ownerHeader] === 'true'
    : ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress)
const server = http.createServer(async (req, res) => {
  req.url = req.url.split('?')[0]
  function send(data, s = 200) {
    res.writeHead(s, {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    })
    res.end(JSON.stringify(data))
  }
  try {
    if (req.url === '/trail/info') return send({ farwater: true, elapsedMs: elapsedMs() })
    if (req.method === 'POST') {
      if (
        req.headers.origin &&
        req.headers.origin !== (publicly || 'http://' + req.headers.host)
      )
        return send({}, 403)
      // Speech in, words out. Only for people at this machine.
      if (req.url === '/trail/hear') {
        if (!voices.on || !nearby(req)) return send({}, 404)
        if (req.headers['content-type'] !== 'audio/wav') return send({}, 415)
        const parts = []
        let size = 0
        for await (const buf of req) {
          size += buf.length
          if (size > 1e6) return send({}, 413)
          parts.push(buf)
        }
        return send({ text: await voices.hear(Buffer.concat(parts)) })
      }
      if (!req.headers['content-type']?.startsWith('application/json'))
        return send({}, 415)
      let input = ''
      for await (let buf of req) {
        input += buf
        if (input.length > 4096) return send({}, 413)
      }
      let d = JSON.parse(input)
      if (req.url === '/trail/sync') {
        const who = claim(d)
        const players = human(d)
        people.get(d.id).trail = trailId(builderId(d))
        return send({
          players,
          elapsedMs: elapsedMs(),
          // When the animals last moved, so a screen can draw between one glimpse
          // and the next.
          moved: herdAt - dawn,
          wildlife: herdView(herd),
          small: smallView(small),
          snacks: snackView(small),
          ducks: ducksView(ducks),
          fish: fishView(fish),
          oogles: oogleView(oogles),
          beasts: rangeView(range, d),
          bites: bitesOn(range, d.id),
          caught: caughtBy(oogles, d.id),
          rafts: raftView(rafts),
          dogs: [...pack].map(([owner, d]) => ({ id: createHmac('sha256', wild.salt).update('dog' + owner).digest('hex').slice(0, 12), ...dogView(d) })),
          picked: [...resting(picked, Date.now()).keys()],
          fires: burning(),
          gathered: d.gathered === ledger.revision ? undefined : gatherView(ledger, who),
          radio: radioView(radio, Date.now()),
          site: d.revision === version() ? undefined : site(who),
        })
      }
      if (req.url === '/trail/forget') {
        return send({ result: startOver(trailId(builderId(d))) })
      }
      if (req.url === '/trail/spray') {
        claim(d)
        human(d)
        return send({ hit: sprayAt(range, d) })
      }
      if (req.url === '/trail/gather') {
        const who = claim(d)
        human(d)
        const result = gather(who, people.get(d.id), clean(d.what, 12))
        return send({ result, gathered: gatherView(ledger, who) })
      }
      if (req.url === '/trail/tend') {
        claim(d)
        human(d)
        const fire = fireNear(pieces, d.x, d.z)
        const result = fire ? tend(fires, fire.id, Date.now()) : 'No fire ring in reach'
        return send({ result, fires: burning() })
      }
      if (req.url === '/trail/radio') {
        claim(d)
        human(d)
        const result = await tune({ ...people.get(d.id) }, d)
        return send({ result, radio: radioView(radio, Date.now()) })
      }
      if (req.url === '/trail/raft') {
        const who = claim(d)
        human(d)
        const p = { ...people.get(d.id), id: d.id },
          what = ['launch', 'board', 'leave'].includes(d.what) ? d.what : 'board',
          { error, result, x, z } = boating(what, p, who)
        return send({ result: error || result, ...(Number.isFinite(x) && { x, z }), rafts: raftView(rafts), gathered: gatherView(ledger, who) })
      }
      if (req.url === '/trail/pet') {
        claim(d)
        human(d)
        return send({ result: petDog(d) })
      }
      if (req.url === '/trail/snack') {
        claim(d)
        human(d)
        return send({ result: petDog(d, treat) })
      }
      if (req.url === '/trail/toss') {
        claim(d)
        human(d)
        small.fires = fireplaces(pieces)
        return send({ result: toss(small, d), snacks: snackView(small) })
      }
      if (req.url === '/trail/pick') {
        claim(d)
        human(d)
        const plant = pick(picked, d.x, d.z, Date.now(), clean(d.plant, 60))
        return send({ plant: plant?.kind ?? null, picked: [...picked.keys()] })
      }
      if (req.url === '/trail/door') {
        const who = claim(d)
        human(d)
        const visitor = { ...people.get(d.id), id: d.id }
        return send({ result: useDoor(visitor, clean(d.door, 60)), site: site(who) })
      }
      if (req.url === '/trail/build') {
        const who = claim(d)
        human(d)
        people.get(d.id).trail = trailId(builderId(d))
        const visitor = { ...people.get(d.id), id: d.id }
        return send({
          ...building(d.command, visitor, who),
          site: site(who),
        })
      }
      if (
        req.url === '/trail/agent' &&
        nearby(req) &&
        !req.headers.origin
      ) {
        // Choosing a voice takes a moment, and only your own key can do it.
        if (d.action === 'voice') {
          agent({ ...d, action: 'look' })
          const result = await voices.choose(holder('home-' + clean(d.key, 72)), d.voice)
          return send({ ...agent({ ...d, action: 'look' }), result })
        }
        // So does putting on a song: its name has to be looked up first.
        if (d.action === 'radio') {
          agent({ ...d, action: 'look' })
          const result = await tune({ ...agents.get(clean(d.key, 72)) }, { ...d, ended: undefined })
          return send({ ...agent({ ...d, action: 'look' }), result })
        }
        return send(agent(d))
      }
    }
    if (req.url.startsWith('/trail/voice/')) {
      const clip = await voices.clip(req.url.slice(13))?.catch(() => null)
      if (!clip) return send({}, 404)
      res.writeHead(200, { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' })
      return res.end(clip)
    }
    // Whose sounds these are: the ones we ship, and any this host has added.
    if (req.url === '/sounds/credits.json') {
      const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
      const theirs = ownSounds && existsSync(ownSounds + '/credits.json') ? read(ownSounds + '/credits.json') : []
      return send(credits(read(new URL('./dist/sounds/credits.json', import.meta.url)), theirs.filter((c) => hasOwn(c.file))))
    }
    const own = req.url.startsWith('/sounds/') && hasOwn(req.url.slice(8)) && req.url.slice(8)
    if (!own && !Object.hasOwn(files, req.url)) return send({}, 404)
    const f = own ? 'sounds/' + own : files[req.url]
    res.writeHead(200, {
      'Content-Type':
        {
          glb: 'model/gltf-binary',
          js: 'text/javascript; charset=utf-8',
          css: 'text/css; charset=utf-8',
          html: 'text/html; charset=utf-8',
          txt: 'text/plain; charset=utf-8',
          mp3: 'audio/mpeg',
          ogg: 'audio/ogg',
          wav: 'audio/wav',
        }[f.split('.')[1]],
    })
    res.end(readFileSync(own ? ownSounds + '/' + own : new URL('./dist/' + f, import.meta.url)))
  } catch (e) {
    send({ error: e.message }, 400)
  }
})
server.listen(port, host, () =>
  console.log('Farwater ready at http://' + host + ':' + server.address().port),
)
