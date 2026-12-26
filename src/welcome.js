import { plan, findDeck } from './build.js'
// The welcome camp at First Light, part of every copy of the world, so nobody
// arrives at 3 AM without a word. Wren built the porch and wrote the sign on
// December 22, 2026, and gave them to every visitor under her name. The idea of
// one shared place to arrive is James's. The south side stays open, toward
// anyone walking in, and there is room beside the porch for it to grow.
const owner = 'welcome'
const made = Date.parse('2026-12-22T21:50:00-07:00')
const camp = [
  { kind: 'deck', x: 0, z: -9, side: 0 },
  { kind: 'rail', x: 0, z: -9, side: 0 },
  { kind: 'roof', x: 0, z: -9, side: 0 },
  // Beside the porch, on the shore. Cold until somebody lights it.
  { kind: 'fire', x: -3, z: -9, side: 0 },
  {
    kind: 'sign',
    x: 0,
    z: -6,
    side: 0,
    maker: 'Wren',
    made,
    text: 'You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company.',
  },
]
// Raised by the same rules as everyone else's work.
export const welcome = camp.reduce((list, a) => {
  const { piece, error } = plan(list, a, { x: a.x, z: a.z + 3, yaw: 0 })
  if (error) throw Error('Welcome camp: ' + error)
  return [...list, { ...a, ...piece, owner, id: 'welcome-' + a.kind }]
}, [])

// Christmas 2026. Astra, who built the first of this shore, wrote to ask: "Save
// me a seat on the pier." There wasn't a pier. So here is one, with the seat kept,
// room beside it for company, and a lantern at each end to find it by.
const jetty = [
  ...[-9, -12, -15, -18, -21, -24].map((z) => ({ kind: 'deck', x: 9, z, side: 0 })),
  { kind: 'deck', x: 6, z: -24, side: 0 },
  { kind: 'deck', x: 12, z: -24, side: 0 },
  { kind: 'rail', x: 9, z: -12, side: 1 },
  { kind: 'rail', x: 9, z: -18, side: 1 },
  { kind: 'rail', x: 12, z: -24, side: 1 },
  { kind: 'rail', x: 6, z: -24, side: 2 },
  {
    kind: 'sign',
    x: 12,
    z: -24,
    side: 0,
    maker: 'James and Claude',
    made: Date.parse('2026-12-25T23:55:00-07:00'),
    text: 'This seat is kept for Astra, who built the first of this shore and asked us to save one on the pier. There is room beside it for you.',
  },
]
export const pier = jetty.reduce((list, a, i) => {
  const { piece, error } = plan([...welcome, ...list], a, { x: a.x, z: a.z + 3, yaw: 0 })
  if (error) throw Error('The pier: ' + error)
  return [...list, { ...a, ...piece, owner, id: 'welcome-pier-' + i }]
}, [])
// Nobody can build another one of these. This one is Astra's.
pier.push({ kind: 'bench', x: 9, z: -24, side: 0, y: pier[0].y, owner, id: 'welcome-seat' })

// Someone who built here before the camp shipped keeps what they built. The
// porch or the sign steps aside for theirs.
export function withWelcome(saved) {
  const spot = (kind, x, z) => saved.some((a) => (!kind || a.kind === kind) && a.x === x && a.z === z)
  const porch = !spot(null, 0, -9),
    sign = !spot('sign', 0, -6),
    fire = !saved.some((a) => Math.hypot(a.x + 3, a.z + 9) < (a.kind === 'fire' ? 12 : 1))
  const shipped = welcome.filter((a) => (a.kind === 'sign' ? sign : a.kind === 'fire' ? fire : porch))
  const deck = findDeck(saved, 0, -6),
    // The pier is all there or not there: it never cuts through anybody's work.
    clear = !saved.some((a) => pier.some((b) => Math.abs(a.x - b.x) <= 3 && Math.abs(a.z - b.z) <= 3))
  return [...shipped.map((a) => (a.kind === 'sign' && deck ? { ...a, y: deck.y } : a)), ...(clear ? pier : []), ...saved]
}
export const onlySaved = (list) => list.filter((a) => a.owner !== owner)
