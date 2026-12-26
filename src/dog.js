// A dog who keeps you company. He trots at your side, lies down when you sit,
// comes to anyone who offers a hand, and notices things before you do. He can
// show you where to look. He can't tell you what is there, and now and then he
// is completely certain about a squirrel.
//
// He is never lost, hungry, scored or sold, and he doesn't chase the deer.
import { travel } from './contact.js'
import { height, hash } from './land.js'
import { bearing, direction } from './senses.js'
import { inView } from './wildlife.js'

const step = 0.25,
  swim = -0.28
export const nameOf = (s) =>
  String(s || '').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 20)

export function createDog({ name, x = 0, z = 0, seed = 1 }) {
  return { name, x, z, y: height(x, z), yaw: 0, pace: 0, mood: 'here', ears: 0, wag: 0, seed, n: 0, left: 0, side: 1, watch: null, hush: 6, sniff: 0, happy: 0, stuck: 0, known: new Map(), squirrel: 60 + 120 * hash(seed, 3) }
}
const chance = (d) => hash(d.seed * 17 + d.n++, 911)
const face = (d, at, dt, quick = 6) => {
  const want = Math.atan2(d.x - at.x, d.z - at.z),
    turn = Math.atan2(Math.sin(want - d.yaw), Math.cos(want - d.yaw))
  d.yaw += turn * (1 - Math.exp(-dt * quick))
}
function trot(d, to, speed, dt, walls) {
  const dx = to.x - d.x,
    dz = to.z - d.z,
    far = Math.hypot(dx, dz)
  if (far < 0.05) return
  const s = Math.min(far, speed * dt),
    x = d.x,
    z = d.z
  face(d, to, dt, 9)
  travel(d, (dx / far) * s, (dz / far) * s, walls)
  const went = Math.hypot(d.x - x, d.z - z)
  // A trunk in the way: slip round it, trying the other side if that fails too.
  if (went < s * 0.4) {
    if (++d.stuck % 6 === 0) d.side = -d.side
    travel(d, (-dz / far) * s * d.side, (dx / far) * s * d.side, walls)
  } else d.stuck = 0
  d.pace = Math.hypot(d.x - x, d.z - z) / dt
}
// What might make his ears go up: { id, x, z, kind } with the nearest first.
function noticing(d, friend, around, dt) {
  d.hush -= dt
  if (d.watch) {
    d.watch.for -= dt
    if (d.watch.for < 0 || friend.pace > 6) {
      // A scout who found something comes back to tell you.
      if (d.watch.for < 0 && ['ahead', 'behind', 'roam'].includes(d.job) && d.watch.kind !== 'wolf') d.report = { x: d.watch.x, z: d.watch.z, for: 9 }
      d.watch = null
    }
    return
  }
  if (d.hush > 0) return
  for (const a of around) {
    if (d.known.has(a.id)) continue
    d.known.set(a.id, 0)
    d.watch = { x: a.x, z: a.z, kind: a.kind, for: 7 }
    d.hush = 18
    return
  }
  // He is wrong about this every single time.
  if ((d.squirrel -= dt) < 0) {
    d.squirrel = 240 + 300 * chance(d)
    const a = chance(d) * Math.PI * 2
    d.watch = { x: d.x + Math.sin(a) * 9, z: d.z + Math.cos(a) * 9, kind: 'squirrel', for: 6 }
    d.hush = 18
  }
}
// What he says about it. Real danger is worth a voice; a deer or a squirrel
// never is, so he won't cost you a quiet hour with the elk. `threat` is what the
// thing is up to: 'about', 'resting', 'leaving', 'hunting', 'lurking' or 'leaping'.
const alarm = { hunting: 5, leaping: 4, lurking: 3, about: 2, resting: 1 },
  voice = { hunting: 'bark', leaping: 'yap', lurking: 'yap', about: 'growl', resting: 'growl' },
  // Seconds before he says the same thing again. Sleeping wolves get one growl.
  again = { hunting: 2.6, leaping: 2.5, lurking: 40, about: 13, resting: 180 }
export const spoken = 2.5
function warning(d, friend, around, world, dt) {
  d.told ??= new Map()
  for (const [id, t] of d.told) t.ago > 180 ? d.told.delete(id) : (t.ago += dt)
  if (d.voice) d.voice.ago += dt
  const [worst] = around.filter((a) => alarm[a.threat]).sort((a, b) => alarm[b.threat] - alarm[a.threat])
  // Nobody barks with a mouthful of lake.
  if (!worst || world.floor(d.x, d.z) < swim) return
  const last = d.told.get(worst.id)
  // Keep his eyes on what is coming, so you can look where he looks.
  if (alarm[worst.threat] > 3 && !(friend.pace > 6)) d.watch = { x: worst.x, z: worst.z, kind: 'wolf', for: 2 }
  if (last && alarm[worst.threat] <= last.alarm && last.ago < again[worst.threat] * last.even) return
  d.told.set(worst.id, { alarm: alarm[worst.threat], ago: 0, even: 0.8 + 0.5 * chance(d) })
  d.voice = { n: (d.voice?.n ?? 0) + 1, how: voice[worst.threat], ago: 0 }
  if (!(friend.pace > 6)) d.watch = { x: worst.x, z: worst.z, kind: 'wolf', for: Math.max(4, d.watch?.for ?? 0) }
}
// Where he goes when you ask him to work: out in front, watching your back,
// circling wide, staying put, or simply close. James's idea.
export const jobs = {
  close: 'stays close',
  ahead: 'trots out ahead to scout',
  behind: 'drops back to watch behind you',
  roam: 'goes off to circle wide around you',
  stay: 'sits down to wait here',
}
export function giveJob(d, job) {
  if (!Object.hasOwn(jobs, job)) return `${d.name} knows: ${Object.keys(jobs).join(', ')}`
  Object.assign(d, { job, watch: null, report: null, post: { x: d.x, z: d.z } })
  return `${d.name} ${jobs[job]}`
}
export function treat(d, hand) {
  if (Math.hypot(hand.x - d.x, hand.z - d.z) > 3) return `${d.name} is too far to reach`
  Object.assign(d, { happy: 8, hand: { x: hand.x, z: hand.z }, watch: null })
  return [`${d.name} takes it very gently, then swallows it whole`, `${d.name} has never been fed before in his life, he says`, `${d.name} carries it three steps away to eat in private`][d.n++ % 3]
}
// The place his job puts him, on ground he can stand on.
function posting(d, friend, world, dt) {
  const ax = -Math.sin(d.head),
    az = -Math.cos(d.head)
  let x, z
  d.beat = (d.beat || 0) + dt
  if (d.job === 'ahead') {
    const side = 5 * Math.sin(d.beat * 0.7)
    x = friend.x + ax * 17 - az * side
    z = friend.z + az * 17 + ax * side
  } else if (d.job === 'behind') {
    x = friend.x - ax * 11
    z = friend.z - az * 11
  } else {
    const a = d.beat * 0.32
    x = friend.x + 15 * Math.sin(a)
    z = friend.z + 15 * Math.cos(a)
  }
  // On land with you, he won't be sent out into deep water.
  if (world.floor(friend.x, friend.z) >= swim)
    for (let i = 0; i < 6 && world.floor(x, z) < swim; i++) {
      x += (friend.x - x) * 0.3
      z += (friend.z - z) * 0.3
    }
  return { x, z }
}
function tick(d, friend, around, world, dt) {
  const far = Math.hypot(friend.x - d.x, friend.z - d.z)
  d.pace = 0
  d.happy = Math.max(0, d.happy - dt)
  for (const [id, t] of d.known) t > 300 ? d.known.delete(id) : d.known.set(id, t + dt)
  // You travelled further than any dog could follow. He finds his own way.
  if (far > 70 && d.job !== 'stay') {
    Object.assign(d, { x: friend.x + Math.sin(friend.yaw + 0.5) * 3, z: friend.z + Math.cos(friend.yaw + 0.5) * 3, watch: null })
    travel(d, 0, 0, world.walls)
  }
  noticing(d, friend, around, dt)
  warning(d, friend, around, world, dt)
  const heel = friend.seated ? 1.25 : 1.9,
    // At your side and a little behind, whichever way you face.
    a = friend.yaw + (friend.seated ? 1.15 : 0.95),
    spot = { x: friend.x + Math.cos(a) * heel, z: friend.z - Math.sin(a) * heel }
  // Not in the fire, however good it smells.
  for (const f of world.fires || []) {
    const fx = spot.x - f.x,
      fz = spot.z - f.z,
      near = Math.hypot(fx, fz)
    if (near < 1.7) Object.assign(spot, near > 0.01 ? { x: f.x + (fx / near) * 1.7, z: f.z + (fz / near) * 1.7 } : { x: f.x + 1.7, z: f.z })
  }
  if (d.report && (d.report.for -= dt) < 0) d.report = null
  const working = d.job && d.job !== 'close' && !d.report && d.watch?.kind !== 'wolf',
    waiting = working && d.job === 'stay'
  if (waiting) Object.assign(spot, d.post)
  else if (working && !friend.seated) Object.assign(spot, posting(d, friend, world, dt))
  const gap = Math.hypot(spot.x - d.x, spot.z - d.z)
  // A hand is lovely, but he won't be left behind for one.
  if (far > 6 && !waiting) d.happy = 0
  if (d.happy > 0 && d.hand) {
    d.mood = 'happy'
    const near = Math.hypot(d.hand.x - d.x, d.hand.z - d.z)
    if (near > 1.1) trot(d, d.hand, 3, dt, world.walls)
    else face(d, d.hand, dt)
  } else if (d.watch && (far < 14 || (working && far < 40))) {
    d.mood = d.watch.kind === 'wolf' ? 'uneasy' : 'alert'
    // Wolves send him in close. Everything else holds him still.
    if (d.watch.kind === 'wolf' && gap > 0.6) trot(d, spot, gap > 4 ? 8 : 3.4, dt, world.walls)
    else face(d, d.watch, dt)
  } else if (gap > (friend.seated || waiting ? 0.35 : friend.pace > 0.3 || d.report ? 0.6 : 2.2)) {
    d.mood = d.report ? 'reporting' : working && !friend.seated && !waiting ? 'working' : 'with you'
    trot(d, spot, gap > 8 ? 13 : gap > 4 ? 8 : Math.max(1.4, Math.min(5, gap * 1.6)), dt, world.walls)
  } else if (d.report) {
    d.mood = 'reporting'
    face(d, d.report, dt)
  } else if (friend.seated || waiting) {
    d.mood = 'lying down'
  } else d.mood = 'here'
  const floor = world.floor(d.x, d.z)
  d.swimming = floor < swim
  d.y = Math.max(floor, swim)
  if (d.swimming && d.mood !== 'happy') d.mood = 'swimming'
}
export function stepDog(d, friend, around, world, dt) {
  // On a raft the bow is his, and nobody has ever taken a job more seriously.
  if (world.raft) {
    const { id, x, z, y, yaw } = world.raft
    for (const a of around) d.known.set(a.id, 0)
    d.happy = Math.max(0, d.happy - dt)
    return void Object.assign(d, { x, z, y, yaw, aboard: id, pace: 0, swimming: false, watch: null, report: null, voice: null, fx: friend.x, fz: friend.z, mood: d.happy > 0 ? 'happy' : 'here' })
  }
  d.aboard = null
  // The way you are going, or the way you face when you stop.
  const mx = friend.x - (d.fx ?? friend.x),
    mz = friend.z - (d.fz ?? friend.z)
  if (Math.hypot(mx, mz) > 0.15) d.head = Math.atan2(-mx, -mz)
  else d.head ??= friend.yaw
  d.fx = friend.x
  d.fz = friend.z
  d.left = Math.min(5, d.left + Math.max(0, dt))
  while (d.left >= step) {
    tick(d, friend, around, world, step)
    d.left -= step
  }
}
export function pet(d, hand) {
  if (Math.hypot(hand.x - d.x, hand.z - d.z) > 3) return `${d.name} is too far to reach`
  Object.assign(d, { happy: 6, hand: { x: hand.x, z: hand.z }, watch: null })
  return [`${d.name} leans his whole weight against you`, `${d.name}’s tail is going so hard he can hardly stand`, `${d.name} puts his chin in your hand`][d.n++ % 3]
}
// Every dog has a voice of his own, the same one always. 1 is Biscuit's.
export const pitchOf = (d) => (/^biscuit$/i.test(d.name) ? 1 : Math.round((0.62 + 0.5 * hash([...d.name.toLowerCase()].reduce((n, c) => (n * 31 + c.codePointAt(0)) % 99991, 7), 41)) * 100) / 100)
export const dogView = (d) => ({ name: d.name, x: d.x, z: d.z, y: d.y, yaw: d.yaw, pace: d.pace, mood: d.mood, swimming: !!d.swimming, pitch: pitchOf(d), ...(d.aboard && { aboard: d.aboard }), ...(d.voice?.ago < spoken && { says: { n: d.voice.n, how: d.voice.how } }) })
// In words, for a Home standing at (x, z). Where he looks, never what he saw.
export function dogSeen(d, x, z, mine) {
  const work = { ahead: 'scouting ahead, nose down', behind: 'padding along behind, looking back', roam: 'circling wide' }[d.job],
    looks = d.watch && (d.mood === 'alert' || d.mood === 'uneasy'),
    far = Math.hypot(d.x - x, d.z - z)
  return {
    name: d.name,
    ...(mine && { yours: true }),
    distance: Math.round(far * 10) / 10,
    toward: far < 0.5 ? 'here' : direction(bearing(d.x - x, d.z - z)),
    doing: d.aboard ? (d.aboard.startsWith('wing:') ? 'slung in his harness, ears streaming, having the time of his life' : 'standing in the bow, nose in the wind') : looks
      ? (d.mood === 'uneasy' ? (d.voice?.ago < 4 && d.voice.how !== 'growl' ? 'barking, hackles up, staring ' : 'pressed close, growling low, staring ') : 'standing dead still, ears up, staring ') + direction(bearing(d.watch.x - d.x, d.watch.z - d.z))
      : { happy: 'wagging all over', working: work, reporting: d.report && 'back at your side, looking up at you, then ' + direction(bearing(d.report.x - d.x, d.report.z - d.z)), 'with you': 'trotting along', 'lying down': 'lying down, chin on paws', swimming: 'paddling hard, nose up' }[d.mood] || 'standing by',
  }
}
// What anyone at (x, z) would have heard of them in the last few seconds.
export const dogsHeard = (dogs, x, z) =>
  dogs
    .map((d) => ({ d, far: Math.hypot(d.x - x, d.z - z) }))
    .filter(({ d, far }) => d.voice?.ago < 8 && far < (d.voice.how === 'growl' ? 14 : 160))
    .map(({ d, far }) => `${d.name} ${{ bark: 'barking hard', yap: 'giving one sharp bark', growl: 'growling low' }[d.voice.how]}${far < 2.5 ? ' beside you' : ' to the ' + direction(bearing(d.x - x, d.z - z))}`)
// Everything about that might make a dog's ears go up, worst first. A host and a
// lone browser both ask this, so he is the same dog in either.
export function noseFor(d, { deer = [], small = [], ducks = [], howls = [], oogles = [], wolves = [] }) {
  const by = (a) => ({ ...a, far: Math.hypot(a.x - d.x, a.z - d.z) }),
    near = (list, reach) => list.map(by).filter((a) => a.far < reach).sort((a, b) => a.far - b.far),
    around = []
  const [grey] = near(wolves, 70).sort((a, b) => (alarm[b.threat] ?? 0) - (alarm[a.threat] ?? 0) || a.far - b.far)
  if (grey) around.push({ id: 'wolves', kind: 'wolf', x: grey.x, z: grey.z, threat: grey.threat })
  // He hates them. He won't leave your side while one is close.
  const [goo] = near(oogles, 14).sort((a, b) => leaping(b) - leaping(a) || a.far - b.far)
  if (goo) around.push({ id: 'oogles', kind: 'wolf', x: goo.x, z: goo.z, threat: leaping(goo) ? 'leaping' : 'lurking' })
  for (const c of howls) {
    const a = (compass.indexOf(c.toward) * Math.PI) / 4
    around.push({ id: 'wolf', kind: 'wolf', x: d.x + Math.sin(a) * 50, z: d.z - Math.cos(a) * 50 })
  }
  // Something small and close matters more to him than any number of deer.
  around.push(...near(small, 13).map(({ id, kind, x, z }) => ({ id, kind, x, z })))
  const [doe] = near(deer, 60).filter((a) => inView(d.x, d.z, a.x, a.z))
  if (doe) around.push({ id: 'deer', kind: 'deer', x: doe.x, z: doe.z })
  // Ducks he can see out on the water are worth a long look.
  const [duck] = near(ducks.slice(0, 1), 45)
  if (duck) around.push({ id: 'ducks', kind: 'duck', x: duck.x, z: duck.z })
  return around
}
const compass = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'],
  leaping = (o) => (['crouching', 'running', 'pouncing'].includes(o.mood) ? 1 : 0)
