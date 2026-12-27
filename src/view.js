import { canSeePlane, frameMeter, closeNear, flightNear, reflectCamera } from './render-budget.js'
import { detectRoom } from './room.js'
import { openAir } from './air.js'
import { attachVoice } from './voice.js'
import { attachDogs } from './dogs.js'
import { attachRafts } from './float.js'
import { raftWood, landing } from './raft.js'
import { unfold, catchAir, glide as soar, flying } from './wing.js'
import { wear, rushing } from './sail.js'
import { drawTracks } from './tracks.js'
import { attachSmall } from './critters.js'
import { attachDucks } from './flock.js'
import { attachFish } from './shoal.js'
import { attachRadio } from './boombox.js'
import { nameOf } from './radio.js'
import { createClock, createTrack } from './glide.js'
import { creditLine } from './credits.js'
import { skyClock, clockLabel, skyView, elapsedAt } from './clock.js'
import { shelterAt, passing, edge as edgeOf } from './build.js'
import { knock } from './latch.js'
import { takeLight, mindLight } from './carry.js'
import { flashlights } from './beam.js'
import { attachOogles } from './goo.js'
import { byFire } from './cold.js'
import { survive } from './survival.js'
import { attachBeasts } from './beasts.js'
import { press, puffs, empty as noSpray } from './spray.js'
import { contents, layOut } from './satchel.js'
import { attachWoods } from './woods.js'
import { attachScore } from './score.js'
import { photoName, develop } from './photo.js'
import { fill, sip, sips } from './flask.js'
import { hurt, fallHurt, mended } from './health.js'
import { sunlight } from './clock.js'
import { slime, mostCooties } from './oogles.js'
import { workshop } from './workshop.js'
import { attachHerd } from './herd.js'
import { thicket, basket } from './thicket.js'
import { kinds, ripeNear, pick, reach as arm } from './forage.js'
import { hearths } from './fire.js'
import { lately } from './wild.js'
import { smallView } from './smallgame.js'
import { fireNear, heatOf, tend, fireplaces, reachOf } from './hearth.js'
import { travel, cameraLimit } from './contact.js'
import { settingsKey, preferences, lookDelta, renderRatio, sounds, loudOf } from './settings.js'
import { resetMotion, stepMotion, breathSeconds, eye } from './motion.js'
import { attachLook } from './look.js'
import { spawn, campSite, seat, drinkable, tick } from './shared.js'
import * as T from 'three'
import { height, noise, clamp, biome, points, food, ramp, onLoch } from './land.js'
import { sky, water, uniforms as U, updateValley } from './light.js'
import { world } from './flora.js'
import { attachAvatar, wardrobe } from './avatar.js'
import { bodyFor } from './bodies.js'
import { hiker, shelter, parcel } from './gear.js'
import { lightLanterns } from './glow.js'
import { attachTalk } from './talk.js'
import { readMarks, readFall, setMark, renameMark, pointers, onMap, fromMap, farOff, arrived } from './marks.js'
const $ = (s) => document.getElementById(s),
  show = (s, txt) => ($(s).textContent = txt)
const profile = (new URLSearchParams(location.search).get('profile') || '')
  .trim()
  .slice(0, 24)
const saveKey = 'farwater.1' + (profile ? '.' + profile : ''),
  storage = window.localStorage
const dayKey = 'farwater.dawn.1'
let started = Number(storage.getItem(dayKey))
if (!Number.isSafeInteger(started) || started <= 0) {
  // A new world of your own opens on the morning of day five: one quiet evening
  // first, and then the night with no moon.
  started = Math.round(Date.now() - elapsedAt({ day: 5, hour: 7.25 }))
  storage.setItem(dayKey, String(started))
}
const clock = skyClock(started)
let saved = JSON.parse(storage.getItem(saveKey) || '{}')
let me = {
  name: saved.name || profile || 'Explorer',
  x: 0,
  z: 0,
  yaw: 0,
  tent: saved.tent || null,
  kind: 'Human',
  id:
    crypto.randomUUID?.() ||
    Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),
}
// Yours alone. Everything on `me` goes to the room, so these stay off it.
let marks = readMarks(saved.marks),
  fall = readFall(saved.fall)
let eaten = saved.eaten || {},
  pitch = 0.07,
  first = false,
  walking = 0,
  t = 0,
  last = 0,
  timer = 0,
  sound = false,
  skip = 0
me.thirst = 100
me.hunger = 100
me.health = 100
me.flask = sips
me.spray = puffs
me.sit = null
let lowered = 0,
  boom = 4.35
function save() {
  storage.setItem(
    saveKey,
    JSON.stringify({ name: me.name, tent: me.tent, eaten, marks, fall }),
  )
}
const scene = new T.Scene(),
  cam = new T.PerspectiveCamera(62, 1, closeNear, 2400),
  mirrorCam = cam.clone()
// WebGL fixes sample count at context creation. Use the saved quality at
// startup, with a per-load switch for comparing the same route on a GPU.
let savedPrefs
try {
  savedPrefs = JSON.parse(storage.getItem(settingsKey))
} catch {}
const aa = new URLSearchParams(location.search).get('aa')
function makeRenderer() {
  try {
    return new T.WebGLRenderer({
      antialias: aa === '1' || (aa !== '0' && preferences(savedPrefs, innerWidth > 750).high),
      powerPreference: 'high-performance',
    })
  } catch (e) {
    show(
      'progress',
      'WebGL 2 required · Enable hardware acceleration and reload',
    )
    throw e
  }
}
// Approximate the low layer on stock materials (animals, people and props).
scene.fog = new T.FogExp2(0xffffff, 0)
const renderer = makeRenderer()
const meter = frameMeter(renderer), mirrorDirection = new T.Vector3()
renderer.domElement.id = 'view'
// One plane, always there and usually out of the way, so nothing is recompiled.
const surfaceOnly = new T.Plane(new T.Vector3(0, 1, 0), 1e6)
renderer.clippingPlanes = [surfaceOnly]
document.body.prepend(renderer.domElement)
const view = $('view'),
  target = new T.WebGLRenderTarget(800, 450)
const gl = renderer.getContext(),
  debug = gl.getExtension('WEBGL_debug_renderer_info')
let soft =
  !debug ||
  /swiftshader|llvmpipe|software/i.test(
    gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
  )
const defaultHigh = innerWidth > 750 && !soft
let prefs = preferences(savedPrefs, defaultHigh)
let high = prefs.high
for (const k in sounds) {
  const label = document.createElement('label'),
    out = document.createElement('output'),
    knob = document.createElement('input')
  out.id = 'vol-' + k + '-value'
  Object.assign(knob, { id: 'vol-' + k, type: 'range', min: 0, max: 150, step: 5 })
  label.htmlFor = knob.id
  label.append(sounds[k] + ' ', out)
  knob.oninput = () => applyPreferences({ ...prefs, sound: { ...prefs.sound, [k]: Number(knob.value) } })
  $('volumes').append(label, knob)
}
function reflectPreferences() {
  for (let key of ['fov', 'sensitivity', 'resolution']) {
    $(key).value = prefs[key]
    $(key + 'Value').textContent = prefs[key] + (key === 'fov' ? '°' : '%')
  }
  for (const k in sounds) {
    $('vol-' + k).value = prefs.sound[k]
    $('vol-' + k + '-value').textContent = prefs.sound[k] ? prefs.sound[k] + '%' : 'Off'
  }
  $('invert').checked = prefs.invert
  $('gentle').checked = prefs.gentle
  me.gentle = prefs.gentle
  $('hardy').checked = prefs.hardy
  me.hardy = prefs.hardy
  $('quality').textContent = 'Graphics · ' + (high ? 'High' : 'Light')
}
function applyPreferences(next) {
  const measure =
    prefs.high !== next.high || prefs.resolution !== next.resolution
  prefs = next
  high = prefs.high
  reflectPreferences()
  if (measure) resize()
  else if (cam.fov !== prefs.fov) {
    cam.fov = prefs.fov
    cam.updateProjectionMatrix()
    mirrorCam.fov = cam.fov
    mirrorCam.updateProjectionMatrix()
  }
  try {
    storage.setItem(settingsKey, JSON.stringify(prefs))
  } catch {
    toast('Settings apply for this visit only')
  }
}
for (const key of ['fov', 'sensitivity', 'resolution']) {
  $(key).oninput = (e) =>
    applyPreferences({ ...prefs, [key]: Number(e.target.value) })
}
$('gentle').onchange = (e) =>
  applyPreferences({ ...prefs, gentle: e.target.checked })
$('hardy').onchange = (e) =>
  applyPreferences({ ...prefs, hardy: e.target.checked })
$('invert').onchange = (e) =>
  applyPreferences({ ...prefs, invert: e.target.checked })
$('forget').onclick = async () => {
  const done = await herd.forget(bench.builder)
  dial.close()
  toast(
    done
      ? 'The animals no longer know you'
      : 'That did not go through · Try again',
    3,
  )
}
$('defaults').onclick = () => applyPreferences(preferences({ asked: true }, defaultHigh))
reflectPreferences()
function resize() {
  let w = innerWidth,
    h = innerHeight
  cam.fov = prefs.fov
  cam.aspect = w / h
  cam.updateProjectionMatrix()
  mirrorCam.copy(cam)
  mirrorCam.layers.set(0)
  renderer.setPixelRatio(renderRatio(w, h, devicePixelRatio, soft, prefs))
  renderer.setSize(w, h)
  renderer.getDrawingBufferSize(U.size.value)
  target.setSize(
    Math.round(U.size.value.x * 0.58),
    Math.round(U.size.value.y * 0.58),
  )
  show('quality', 'Graphics · ' + (high ? 'High' : 'Light'))
}
window.onresize = resize
resize()
const dome = new T.Mesh(new T.SphereGeometry(1200, 32, 20), sky)
dome.frustumCulled = false
// Shade only sky pixels left over after opaque terrain and trees.
dome.renderOrder = 10
scene.add(dome)
const lake = new T.Mesh(
  new T.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2),
  water,
)
lake.frustumCulled = false
lake.renderOrder = 1
scene.add(lake)
U.mirror.value = target.texture
const light = new T.DirectionalLight(0xffdfaa, 2.1)
light.position.copy(U.sun.value)
const ambient = new T.HemisphereLight(0xfff8f2, 0xb7bfde, 1.62)
const moon = new T.DirectionalLight(0xb3ceff, 0)
scene.add(ambient, light, moon)
cam.layers.enable(1)
const stream = world(scene, soft || innerWidth < 750),
  player = hiker(),
  tent = shelter()
scene.add(player, tent)
const dress = attachAvatar(player, $('avatarChoice'), storage, profile, toast)
let avatarStamp = 0
let jumpPending = false,
  cameraReach = 1
let crates = new Map(),
  near = [],
  box,
  canDrink,
  origin = '',
  pressed = {},
  stick = [0, 0]
function toast(v, secs = 4) {
  timer = performance.now() + secs * 1000
  show('notice', v)
}
function campModel(o, b) {
  o.visible = !!b
  if (!b) return
  o.position.set(b.x, height(b.x, b.z), b.z)
  o.rotation.y = b.yaw
}
function go(x, z, yaw = 0) {
  me.wing = null
  if (me.afloat) rafts.act('leave').then(() => Object.assign(me, { x, z, sit: null }))
  Object.assign(me, { x, z, yaw, sit: null })
  resetMotion(me, height(x, z))
  jumpPending = false
  pitch = 0.07
  cameraReach = 1
  stream(x, z, true)
  skip = 0
  origin = ''
}
function home(renew = false) {
  let b = me.tent
  if (renew) {
    Object.assign(me, mended())
  }
  const p = spawn(b)
  go(p.x, p.z, p.yaw)
}
// You died here. Only you will see the skull.
function died(why) {
  fall = { x: me.x, z: me.z }
  save()
  const left = woods.laden
  if (left) woods.act('drop', me)
  home(true)
  toast(why + ' · You woke at ' + (me.tent ? 'your tent' : 'First Light') + (left ? ' · Your pack is where you fell' : ''), 6)
}
const bench = workshop(
  scene,
  me,
  profile,
  () => Array.from(peers.values(), (item) => item.data),
  toast,
  // Someone opened or latched a door. It carries about as far as a knock would.
  (door) => {
    if (!sound || !audio) return
    const [x, z] = edgeOf(door),
      d = Math.hypot(x - me.x, z - me.z)
    if (d > 45) return
    const across = ((x - me.x) * Math.cos(me.yaw) - (z - me.z) * Math.sin(me.yaw)) / Math.max(1.5, d)
    knock(audio, door.open, { gain: (0.6 * (prefs.sound.all / 100) ** 1.6) / (1 + (d / 4) ** 2), side: 0.7 * across })
  },
  () => pitch,
  { cost: raftWood, wood: () => woods.pack.wood, build: () => rafts.act('launch'), preview: (on) => rafts.preview(on) },
)
const herd = attachHerd(scene, me, profile, () => bench.walls, () => clock.read().hour)
drawTracks(scene)
const small = attachSmall(scene, me, () => bench.walls, () => clock.read().hour)
const ducks = attachDucks(scene, me, () => clock.read().hour)
const fish = attachFish(scene, me, () => clock.read().hour)
const dogs = attachDogs(scene, me, (x, z) => bench.floor(x, z), () => {
  const rings = fireplaces(bench.pieces),
    now = elapsedAt(clock.read())
  return {
    raft: rafts.riding ? rafts.riding.id : flying(me) ? 'wing:me' : null,
    walls: bench.walls,
    fires: rings,
    nose: {
      deer: herd.deer(),
      small: small.solo ? smallView(small.solo) : [],
      ducks: ducks.flock(),
      howls: lately(now, me.x, me.z, 12000).filter((c) => /wol/.test(c.heard)),
      oogles: oogles.lurking(),
      wolves: beasts.wolves(),
    },
  }
})
small.mind(dogs.about)
dogs.carry((id) => {
  if (!String(id).startsWith('wing:')) return rafts.place(id, 'bow')
  // Slung beneath whoever is flying him.
  const who = id === 'wing:me' || id === 'wing:' + me.id ? me : peers.get(id.slice(5))?.shown
  return who?.wing && { x: who.x + Math.sin(who.wing.head) * 0.2, y: who.y + 0.05, z: who.z + Math.cos(who.wing.head) * 0.2, yaw: who.wing.head }
})
const oogles = attachOogles(scene, me, (x, z) => bench.floor(x, z), {
  world: () => ({
    time: clock.read(),
    pieces: bench.pieces,
    walls: bench.walls,
    busy: dial.open,
    flames: fireplaces(bench.pieces)
      .map((a) => ({ x: a.x, z: a.z, reach: reachOf(fires.get(a.id), Date.now()) }))
      .filter((f) => f.reach > 0),
  }),
  caught: gotYou,
})
const beasts = attachBeasts(scene, me, {
  walls: () => bench.walls,
  time: () => clock.read(),
  safe: () => !!me.afloat || flying(me) || byFire(bench.pieces, fires, me.x, me.z, Date.now()) || !!shelterAt(bench.pieces, me.x, me.z),
})
const score = attachScore({ storage, key: 'farwater.moments.1:' + profile, loud: () => 0.9 * loudOf(prefs, 'music') })
const radio = attachRadio(scene, me, {
  pieces: () => bench.pieces,
  box: $('player'),
  tube: $('tube'),
  label: $('songLine'),
  finished: (id) => tuneRadio({ ended: id }),
  toast,
  loud: () => loudOf(prefs, 'radio'),
})
const woods = attachWoods(scene, profile, {
  stream,
  near: { floor: (x, z) => bench.floor(x, z), built: (x, z) => bench.pieces.some((a) => Math.hypot(a.x - x, a.z - z) < 2.8) || (me.tent && Math.hypot(me.tent.x - x, me.tent.z - z) < 2.8) },
  post: async (body) => {
    const res = await fetch('/trail/gather', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, builder: bench.builder }) })
    if (!res.ok) throw Error()
    return res.json()
  },
  say: (what, words) => {
    if (words && what !== 'drop') toast(words, 2)
    if (words && what === 'chop' && sound && audio) knock(audio, false, { gain: 0.8 * (prefs.sound.all / 100) ** 1.6 })
  },
})
const rafts = attachRafts(scene, me, {
  profile,
  pieces: () => bench.pieces,
  pay: (n) => woods.pay(n),
  toast,
  post: async (body) => {
    const res = await fetch('/trail/raft', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...me, ...body, builder: bench.builder }) })
    if (!res.ok) throw Error()
    const done = await res.json()
    woods.update(done.gathered)
    return done
  },
})
window.addEventListener('pagehide', () => rafts.keep())
const greens = thicket(scene, high ? 85 : 45),
  wild = basket(profile)
let job = null,
  gate = null,
  plant = null,
  craft = null,
  ring = null,
  flicker = 0
const fires = new Map(),
  blaze = hearths(scene),
  lamps = flashlights(scene),
  fireKey = 'farwater.fires.1'
try {
  for (const [id, until] of JSON.parse(storage.getItem(fireKey)) || []) fires.set(id, until)
} catch {}
function setFires(list) {
  if (!list) return
  fires.clear()
  for (const [id, left] of list) fires.set(id, Date.now() + left)
}
campModel(tent, me.tent)
home()
function camp() {
  if (me.airborne || me.swimming || me.afloat)
    return toast('Stand on dry ground to pitch your tent')
  let site = campSite(me)
  if (!site) return toast('Find flat, dry ground clear of trunks')
  if (!bench.fits(site)) return toast('Leave room for the deck')
  me.tent = site
  campModel(tent, me.tent)
  save()
  hud()
  toast('Camp saved · You’ll return here next time')
}
function resources() {
  let key = Math.round(me.x / 68) + ':' + Math.round(me.z / 68)
  if (key !== origin || Date.now() - (resources.time || 0) > 5000) {
    resources.time = Date.now()
    origin = key
    near = food(me.x, me.z).filter(
      (it) => !eaten[it.id] || Date.now() - eaten[it.id] > 120000,
    )
    for (let [id, m] of crates)
      if (!near.find((it) => it.id === id)) {
        scene.remove(m)
        crates.delete(id)
      }
    for (let it of near)
      if (!crates.has(it.id)) {
        let m = parcel()
        m.position.set(it.x, it.y, it.z)
        scene.add(m)
        crates.set(it.id, m)
      }
  }
  box = null
  for (let it of near) if (Math.hypot(it.x - me.x, it.z - me.z) < 3) box = it
  plant = me.under || me.airborne ? null : ripeNear(wild.picked, me.x, me.z, arm, Date.now())[0]
  ring = me.under || me.airborne ? null : fireNear(bench.pieces, me.x, me.z)
  if (me.afloat || me.wing) box = plant = null
  gate = me.under || me.airborne || me.afloat ? null : bench.door()
  canDrink = !me.under && !me.airborne && drinkable(me.x, me.z)
  job = me.afloat ? null : woods.within(me)
  craft = me.under || me.airborne ? null : rafts.near()
  if (performance.now() > timer)
    show(
      'notice',
      me.under
        ? ''
        : flying(me)
          ? `${Math.max(0, Math.round(me.y - bench.floor(me.x, me.z)))} m up  ·  ${Math.round(me.wing.v * 2.237)} mph`
        : rafts.riding
          ? (rafts.riding.seat ? '' : 'W A S D  ·  Paddle   ·   ') + 'E  ·  ' + (ashore() ? 'Step ashore' : 'Over the side')
        : craft && !box
          ? rafts.full(craft) ? 'The raft is full' : 'E  ·  Climb aboard'
        : job?.what === 'recover'
          ? 'E  ·  Pick up your pack'
        : gate
          ? 'E  ·  ' + (gate.open ? 'Close the door' : 'Open the door')
        : box
          ? 'E  ·  Eat provisions'
          : plant
            ? 'E  ·  Eat ' + kinds[plant.kind].name
            : tuning()
              ? 'E  ·  Radio' + (radio.song ? ' · ' + nameOf(radio.song) : '')
            : ring
              ? 'E  ·  ' + (fires.get(ring.id) > Date.now() ? 'Add wood' + (me.light === 'torch' ? '' : '   ·   L  ·  Light a torch') : 'Light the fire')
              : canDrink
            ? 'E  ·  Drink, and fill your canteen'
            : dogs.near()
              ? 'E  ·  Pet ' + (dogs.near().name || 'the dog')
            : job
              ? 'E  ·  ' + ({ stone: 'Pick up a stone', log: 'Pick up a log' }[job.what] ?? 'Chop this fir')
            : signText(),
    )
}
const hailed = new Map()
function signText() {
  const sign = passing(hailed, bench.pieces, me.x, me.z, performance.now())
  if (!sign) return ''
  const { text, maker, made } = sign
  return `“${text}”  — ${maker}, ${new Date(made).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}`
}
// L: a torch if you stand at a burning fire, otherwise the flashlight.
let blown = 0,
  slimed = 0
function carry() {
  if (Date.now() < blown) return toast('Click. Click. Nothing', 1.2)
  const now = Date.now(),
    atFire = ring && heatOf(fires.get(ring.id), now) > 0.13
  toast(takeLight(me, me.light === 'torch' ? (atFire ? 'torch' : 'off') : atFire ? 'torch' : 'flashlight', bench.pieces, fires, now), 2)
}
function gotYou(caught) {
  const how = oogles.got(caught)
  if (how === 'snatch') {
    me.light = me.lightUntil = null
    blown = Date.now() + 4000
    toast('Something drank your light', 3)
  } else if (how) {
    const covered = slime(me)
    hurt(me, 8)
    toast(covered ? 'Covered in cooties! Run for the water!' : `Cooties! ${me.cooties} of ${mostCooties} · Wash them off in the lake`, 4)
  }
}
async function kindle({ id }) {
  if (wild.solo) {
    toast(tend(fires, id, Date.now()), 2)
    storage.setItem(fireKey, JSON.stringify([...fires]))
    return
  }
  try {
    const reply = await fetch('/trail/tend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...me, builder: bench.builder }),
    })
    if (!reply.ok) throw Error()
    const { result, fires: list } = await reply.json()
    setFires(list)
    toast(result, 2)
  } catch {
    toast('Check the room connection and try again', 2)
  }
}
async function gather({ id, kind }) {
  let got = kind
  if (wild.solo) got = pick(wild.picked, me.x, me.z, Date.now(), id)?.kind
  else
    try {
      const reply = await fetch('/trail/pick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...me, builder: bench.builder, plant: id }),
      })
      if (!reply.ok) throw Error()
      const { plant: taken, picked } = await reply.json()
      wild.update(picked)
      got = taken
    } catch {
      return toast('Check the room connection and try again', 2)
    }
  if (!got) return toast('Someone picked it first', 2)
  me.hunger = Math.min(100, me.hunger + kinds[got].feeds)
  wild.save()
  toast('You ate ' + kinds[got].name, 2)
}
const ashore = () => {
  const r = rafts.riding && rafts.place(rafts.riding.id, 'middle')
  return r && landing(r, bench.pieces)
}
function interact() {
  if (me.under || me.airborne) return
  resources()
  if (rafts.riding) return rafts.act('leave')
  if (craft && !box) return rafts.act('board')
  if (job?.what === 'recover') {
    woods.act('recover', me)
  } else if (gate) {
    bench.useDoor(gate)
  } else if (box) {
    me.hunger = 100
    me.spray = puffs
    eaten[box.id] = Date.now()
    save()
    origin = ''
    toast('Provisions collected · Food, and a full can of bear spray', 2)
  } else if (plant) {
    gather(plant)
  } else if (tuning()) {
    openRadio()
  } else if (ring) {
    kindle(ring)
  } else if (canDrink) {
    fill(me)
    toast('Fresh water · Your canteen is full', 2)
  } else if (dogs.near()) {
    offerHand()
  } else if (job) {
    woods.act(job.what, me)
  } else toast('Look for berries, an orange flag or the water’s edge', 3)
}
$('thanks').ontoggle = async () => {
  if (!$('thanks').open || $('creditList').children.length) return
  try {
    const list = await (await fetch('sounds/credits.json')).json()
    $('creditList').append(
      ...[...list.map(creditLine), 'Radio: whoever each song is by, through YouTube’s own player', 'Wind, water, owls and the fire: made in code for Farwater'].map((t) => Object.assign(document.createElement('li'), { textContent: t })),
    )
  } catch {
    $('thanks').open = false
  }
}
async function share() {
  // Looking right at a dog beside you, there is only one person it could be for.
  const dog = dogs.near(),
    ahead = dog && Math.cos(Math.atan2(me.x - dog.x, me.z - dog.z) - me.yaw)
  if (dog && ahead > 0.6) return offerHand('snack')
  if (small.solo) return toast(small.toss(), 3)
  try {
    const res = await fetch('/trail/toss', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...me, builder: bench.builder }) })
    const { result, snacks } = await res.json()
    small.update(null, snacks)
    toast(result, 3)
  } catch {}
}
async function offerHand(what = 'pet') {
  const here = dogs.hand(what)
  if (here) return toast(here, 3)
  try {
    const res = await fetch('/trail/' + what, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...me, builder: bench.builder }) })
    toast((await res.json()).result, 3)
  } catch {}
}
// The nearer of the two, when both the fire and the radio are in reach.
function tuning() {
  const d = radio.near()
  return d !== false && !wild.solo && (!ring || d < Math.hypot(ring.x - me.x, ring.z - me.z))
}
function showRadio(note = '') {
  const { song, next, away } = radio
  show('playing', song ? `${nameOf(song)}, from ${song.by}${song.words ? ': “' + song.words + '”' : ''}` : 'The radio is quiet.')
  show('waiting', next.length ? 'Next: ' + next.map((s) => `${nameOf(s)} (${s.by})`).join(' · ') : '')
  show('radioNote', note || (song && !sound ? 'Your sound is off. Close this and click the speaker at the top right to listen.' : ''))
  show('tuneOut', away ? 'Listen again' : 'Not for me')
  $('skipSong').hidden = $('radioOff').hidden = $('tuneOut').hidden = !song
}
function openRadio() {
  panel('radio', 'Radio by the fire')
  showRadio()
  $('song').focus()
}
async function tuneRadio(more) {
  try {
    const res = await fetch('/trail/radio', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...me, builder: bench.builder, ...more }) })
    if (!res.ok) throw Error()
    const { result, radio: now } = await res.json()
    radio.update(now)
    if (!more.ended) showRadio(result)
    return result
  } catch {
    if (!more.ended) showRadio('Check the room connection and try again')
  }
}
$('tuneForm').onsubmit = async (e) => {
  e.preventDefault()
  const link = $('song').value.trim()
  if (!link) return
  $('putOn').disabled = true
  const result = await tuneRadio({ link: link.slice(0, 300), words: $('why').value })
  $('putOn').disabled = false
  if (!/^You put on| is (next|number)/.test(result || '')) return
  $('song').value = $('why').value = ''
  radio.tune(true)
  // Whoever puts on a song wants to hear it.
  if (!sound) $('sound').click()
  dial.close()
  toast(result, 4)
}
$('skipSong').onclick = () => tuneRadio({ tune: 'next' })
$('radioOff').onclick = () => tuneRadio({ tune: 'off' })
$('tuneOut').onclick = () => {
  radio.tune(radio.away)
  showRadio()
}
function rest() {
  if (me.afloat) return
  if (Number.isFinite(me.sit)) {
    me.sit = null
    return
  }
  const place = seat(me, bench.pieces, bench.walls)
  if (!place) return toast('Find dry ground to sit')
  Object.assign(me, { x: place.x, z: place.z, yaw: place.sit, sit: place.sit })
  toast(
    place.bench
      ? 'Settled on the pier · Move to stand'
      : place.fire
      ? 'Settled by the fire · Move to stand'
      : place.against
      ? 'Settled against the fir · Move to stand'
      : 'Seated · Move to stand',
    3,
  )
}
$('rest').onclick = rest
function camera() {
  first = !first
}
$('camera').onclick = camera
$('camp').onclick = camp
$('act').onclick = interact
// Harmless, and nobody stays for it.
async function mace() {
  if (me.under) return
  const words = press(me)
  if (!words) return toast(noSpray, 3)
  toast(words, 3)
  let hit = beasts.spray()
  try {
    if (online) {
      const res = await fetch('/trail/spray', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...me, builder: bench.builder }) })
      hit = (await res.json()).hit
    }
  } catch {}
  if (hit) toast('They turn and run! · ' + words, 4)
}
let shutter = false
let glass = 0
const glassFov = 8
$('photo').onclick = () => (shutter = true)
$('sip').onclick = () => toast(sip(me), 3)
const dial = $('sheet')
const look = attachLook(
  view,
  (dx, dy) => {
    // Steadier hands through the glass.
    const steady = cam.fov / prefs.fov,
      [turn, lift] = lookDelta(dx * steady, dy * steady, prefs)
    me.yaw += turn
    pitch = clamp(pitch + lift, -1.13, 1.18)
  },
  (message) => toast(message, 2),
)
$('another').onclick = () => {
  let n = $('newname').value.trim()
  if (!n) return
  const url = new URL(location.href)
  url.searchParams.set('profile', n)
  window.open(url, '_blank', 'noopener')
}
function panel(id, title) {
  talk.close()
  bench.close()
  look.release()
  jumpPending = false
  pressed = {}
  stick = [0, 0]
  dial.classList.toggle('adjust', id === 'options')
  for (let s of ['social', 'map', 'guide', 'options', 'radio', 'pack', 'choice'])
    $(s + 'Page').hidden = s !== id
  show('title', title)
  if (!dial.open) dial.showModal()
  dial.scrollTop = 0
  if (id === 'options') show('playSong', score.playing ? 'Stop the music' : 'Play the music')
  if (id === 'pack') layOut($('slots'), contents(woods.pack, me, sips, puffs))
  if (id === 'map') {
    drawMap()
    listMarks()
  }
}
$('help').onclick = $('guide').onclick = () => panel('guide', 'Field guide')
$('mapBtn').onclick = () => panel('map', 'Basin map')
$('people').onclick = () => panel('social', 'Explorers')
$('close').onclick = () => dial.close()
// Everyone is asked once, and closing it without an answer means peaceful.
$('peaceful').onclick = () => dial.close()
$('adventure').onclick = () => {
  applyPreferences({ ...prefs, asked: true, gentle: false })
  dial.close()
}
dial.addEventListener('close', () => {
  if (!prefs.asked) applyPreferences({ ...prefs, asked: true })
})
$('back').onclick = () => {
  home()
  dial.close()
}
$('playSong').onclick = () => {
  if (!sound) return toast('Turn your sound on first, top right', 3)
  if (loudOf(prefs, 'music') === 0) return toast('Music is turned down to nothing', 3)
  show('playSong', score.toggle() ? 'Stop the music' : 'Play the music')
}
$('quality').onclick = () => applyPreferences({ ...prefs, high: !high })
$('options').onclick = () => panel('options', 'Settings')
$('done').onclick = () => dial.close()
// Local lighting previews never change anyone's clock, including our own.
let preview = 0, lastLabel = ''
const warm = new T.Color(0xffdfaa), gold = new T.Color(0xffa568),
  daySky = new T.Color(0xfff8f2), nightSky = new T.Color(0x98baff)
function updateSky() {
  const time = clock.read()
  const { x, y, z, night, dusk, drift, moon: high } = skyView(time, preview)
  U.cloudDrift.value = drift
  U.sun.value.set(x, y, z).normalize()
  U.night.value = night
  U.dusk.value = dusk
  updateValley(time, preview, prefs.high, cam.position)
  const low = 1 - ramp(4, 44, cam.position.y)
  scene.fog.density = me.under ? 0 : low * U.weather.value.x * .006
  scene.fog.color.setRGB(.81-.21*dusk, .86-.34*dusk, .88-.27*dusk, T.SRGBColorSpace)
  scene.fog.color.lerp(nightSky, night).multiplyScalar(1-night*(.98-.12*high.light))
  light.position.copy(U.sun.value)
  light.color.copy(warm).lerp(gold, dusk)
  light.intensity = (2.1 - 1.15 * dusk) * (1 - night)
  U.moon.value.set(high.x, high.y, high.z).normalize()
  U.moonAge.value = high.age
  U.moonlight.value = high.light
  moon.position.copy(U.moon.value)
  moon.intensity = .52 * night * high.light
  ambient.color.copy(daySky).lerp(nightSky, night)
  ambient.intensity = 1.62 - (1.18 + .37 * (1 - high.light)) * night - .23 * dusk
  lightLanterns({ night, dusk })
  const label = clockLabel(time) + ['', ' · Evening preview', ' · Morning preview'][preview]
  if (label !== lastLabel) {
    show('worldTime', label)
    lastLabel = label
  }
  return preview + '/' + Math.floor(time.hour * 600)
}
$('light').onclick = () => {
  preview = (preview + 1) % 3
  show('light', ['Evening light', 'Morning light', 'Live sky'][preview])
  toast(['Live sky', 'Evening preview · Only you', 'Morning preview · Only you'][preview], 3)
  dial.close()
}
let audio, outside, rush
const own = {}
let roll = 0
$('sound').onclick = () => {
  if (!audio) {
    audio = new AudioContext()
    blaze.listen(audio, () => loudOf(prefs, 'hearth'))
    small.listen(audio, () => loudOf(prefs, 'animals'))
    ducks.listen(audio, () => loudOf(prefs, 'animals'))
    oogles.listen(audio, () => loudOf(prefs, 'animals'))
    beasts.listen(audio, () => loudOf(prefs, 'animals'))
    dogs.listen(audio, () => loudOf(prefs, 'animals'))
    outside = openAir(audio, (k) => loudOf(prefs, k))
    rush = rushing(audio)
    voice.listen(audio)
    score.listen(audio)
  }
  sound = !sound
  if (sound) audio.resume().then(score.welcome)
  else audio.suspend()
  $('audioIcon').setAttribute(
    'd',
    'M3 9H7L13 4V20L7 15H3Z' +
      (sound ? 'M17 8Q21 12 17 16M20 5Q26 12 20 19' : 'M17 9L22 14M17 14L22 9'),
  )
}
window.addEventListener('keydown', (e) => {
  // I closes the pack as well as opening it.
  if (dial.open && !$('packPage').hidden && e.key.toLowerCase() === 'i') return dial.close()
  if (dial.open || e.metaKey || e.altKey) return
  if (e.ctrlKey && e.key !== 'Control') return
  let k = e.key.toLowerCase()
  if (k === ' ') {
    e.preventDefault()
    if (!e.repeat) jumpPending = true
  }
  if (k === 'h') $('ui').hidden = !$('ui').hidden
  if (k === 'escape') $('ui').hidden = false
  if (!e.repeat) {
    look.key(k)
    if (bench.keyDown(k)) {
      e.preventDefault()
      return
    }
    if (k === 'k') camera()
    if (k === 'v') voice.press()
    if (k === 't' || k === 'enter') {
      e.preventDefault()
      talk.open()
      return
    }
    if (k === 'p') camp()
    if (k === 'x') rest()
    if (k === 'e') interact()
    if (k === 'j') shutter = true
    if (k === 'r') mace()
    if (k === 'f') toast(sip(me), 3)
    if (k === 'g') share()
    if (k === 'l') carry()
    if (k === 'u') toast(unfold(me), 4)
    if (k === 'm') $('mapBtn').click()
    if (k === 'i') panel('pack', 'What you carry')
    if (k === 'o') $('options').click()
    if (k === '?') $('help').click()
  }
  pressed[k] = true
})
// Many games crouch with Ctrl, and Ctrl+W closes a browser tab. If someone is
// crouching when the page is told to close, let the browser ask them first.
window.addEventListener('beforeunload', (e) => {
  if (!pressed.control) return
  e.preventDefault()
  e.returnValue = ''
})
window.onkeyup = (e) => {
  delete pressed[e.key.toLowerCase()]
  if (e.key.toLowerCase() === 'v') voice.release()
}
window.onblur = () => {
  voice.release()
  look.release()
  jumpPending = false
  pressed = {}
  stick = [0, 0]
}
for (const [id, key] of [
  ['lift', ' '],
  ['dive', 'c'],
]) {
  const b = $(id)
  b.onpointerdown = (e) => {
    e.preventDefault()
    b.setPointerCapture(e.pointerId)
    pressed[key] = true
    if (key === ' ') jumpPending = true
  }
  b.onlostpointercapture = () => delete pressed[key]
  b.oncontextmenu = (e) => e.preventDefault()
}
const pad = $('pad')
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId)
  pad.onpointermove(e)
}
pad.onpointermove = (e) => {
  if (!pad.hasPointerCapture(e.pointerId)) return
  let a = pad.getBoundingClientRect(),
    x = e.clientX - a.left - 51,
    y = e.clientY - a.top - 51,
    s = Math.max(35, Math.hypot(x, y))
  stick = [x / s, -y / s]
  pad.firstChild.style.transform =
    'translate(' + 35 * stick[0] + 'px,' + -35 * stick[1] + 'px)'
}
pad.onlostpointercapture = () => {
  stick = [0, 0]
  pad.firstChild.style.transform = ''
}
for (let [name, x, z, yaw] of points) {
  let b = document.createElement('button')
  b.textContent = name
  b.onclick = () => {
    go(x, z, yaw)
    dial.close()
    toast(name, 2)
  }
  $('places').append(b)
}
function drawMap() {
  let c = $('atlas').getContext('2d'),
    px = me.x / 2,
    pz = me.z / 2,
    img = c.createImageData(520, 420)
  for (let j = 0; j < 420; j++)
    for (let i = 0; i < 520; i++) {
      let x = (i - 260 + px) * 2,
        z = (j - 210 + pz) * 2,
        h = height(x, z),
        l = clamp((height(x + 3, z) - h) * 0.11 + 0.9, 0.58, 1.26)
      let col =
        h <= 0
          ? [55, 121, 144]
          : h > 152
            ? [226, 232, 221]
            : h > 74
              ? [159, 147, 126]
              : noise(x * 0.008 + 31, z * 0.008) > 0.54
                ? [76, 110, 75]
                : [155, 162, 98]
      if (h > 0 && h % 20 < 1.1) l *= 0.8
      let k = (j * 520 + i) * 4
      for (let a = 0; a < 3; a++) img.data[k + a] = col[a] * l
      img.data[k + 3] = 255
    }
  c.putImageData(img, 0, 0)
  c.shadowColor = 'black'
  c.shadowBlur = 4
  c.font = 'bold 14px system-ui'
  function mark(x, z, s, color = '#fff') {
    c.fillStyle = color
    c.fillText(s, x / 2 - px + 255, z / 2 - pz + 215)
  }
  // The loch's name sits on its water; every other name sits by its lookout.
  for (let [n, x, z] of points)
    n === 'Loch Sentinel' ? mark(-400, 190, n) : mark(x + 15, z - 25, n)
  for (let it of near) mark(it.x, it.z, '◆', '#ff9a38')
  for (let { data } of peers.values())
    mark(data.x, data.z, data.name, '#abfbff')
  c.font = '22px sans-serif'
  for (const a of bench.pieces)
    if (a.kind === 'deck') mark(a.x, a.z, '▪', '#acedda')
  if (me.tent) mark(me.tent.x, me.tent.z, '▲', '#ffda72')
  // These wait at the edge of the page when they are farther than it shows.
  const pin = (p, sign, color) => {
    const s = onMap(me, p, 520, 420)
    c.textAlign = 'center'
    c.fillStyle = color
    c.font = 'bold 20px system-ui'
    c.fillText(sign, s.x, s.y + 7)
    c.font = 'bold 13px system-ui'
    if (p.name) c.fillText(p.name, Math.max(60, Math.min(460, s.x)), s.y > 380 ? s.y - 14 : s.y + 24)
    c.textAlign = 'left'
    c.font = '22px sans-serif'
  }
  marks.forEach((m, n) => m && pin(m, '①②③'[n], '#ffe27a'))
  if (fall) pin(fall, '☠', '#fff')
  mark(me.x, me.z, '●')
  c.fillStyle = 'white'
  c.fillText('↑ N', 15, 31)
}
const same = (box, n, make) => {
  while (box.children.length < n) box.append(make())
  while (box.children.length > n) box.lastChild.remove()
  return [...box.children]
}
function listMarks() {
  const box = $('marks')
  box.replaceChildren()
  marks.forEach((m, n) => {
    if (!m) return
    const row = document.createElement('div'),
      name = document.createElement('input'),
      off = document.createElement('button')
    name.value = m.name
    name.maxLength = 24
    name.setAttribute('aria-label', 'Name of waypoint ' + (n + 1))
    name.onchange = () => {
      renameMark(marks, n, name.value)
      save()
      drawMap()
      listMarks()
    }
    off.textContent = 'Remove'
    off.onclick = () => {
      marks[n] = null
      save()
      drawMap()
      listMarks()
    }
    row.append('①②③'[n] + ' ', name, ' ' + farOff(Math.hypot(m.x - me.x, m.z - me.z)) + ' ', off)
    box.append(row)
  })
  const left = marks.filter((m) => !m).length
  show('markHint', left ? 'Click the map to save a place. ' + left + ' of 3 left.' : 'All three are in use. Remove one to save another.')
  $('markHere').disabled = !left
}
function addMark(x, z) {
  if (setMark(marks, x, z) < 0) return
  save()
  drawMap()
  listMarks()
}
$('atlas').onclick = (e) => {
  const a = $('atlas').getBoundingClientRect(),
    p = fromMap(me, ((e.clientX - a.left) * 520) / a.width, ((e.clientY - a.top) * 420) / a.height, 520, 420)
  addMark(p.x, p.z)
}
$('markHere').onclick = () => addMark(me.x, me.z)
function drawPointers() {
  const list = pointers(me, marks, fall),
    tags = same($('pointers'), list.length, () => document.createElement('span'))
  list.forEach((p, n) => {
    const tag = tags[n]
    tag.style.left = 50 + p.at * 46 + '%'
    tag.style.top = p.row * 40 + 'px'
    tag.className = (p.id === '☠' ? 'skull' : '') + (p.beyond ? ' beyond' : '')
    const words = (p.beyond && p.off < 0 ? '‹ ' : '') + (p.id === '☠' ? '☠' : '①②③'[p.id - 1]) + (p.beyond && p.off > 0 ? ' ›' : '')
    if (!tag.firstChild) tag.append(document.createElement('b'), document.createElement('i'))
    const [sign, far] = tag.children
    if (sign.textContent !== words) sign.textContent = words
    if (far.textContent !== farOff(p.distance)) far.textContent = farOff(p.distance)
    tag.title = p.name
  })
}
function hud() {
  // Back where it happened, the skull has done its job.
  if (fall && Math.hypot(fall.x - me.x, fall.z - me.z) < arrived) {
    fall = null
    save()
    toast('This is where you died', 3)
  }
  let { x, z, yaw } = me,
    h = height(x, z),
    deg = ((Math.round((-yaw * 180) / Math.PI) % 360) + 360) % 360
  let closest = points
    .slice()
    .sort(
      (a, b) => Math.hypot(x - a[1], z - a[2]) - Math.hypot(x - b[1], z - b[2]),
    )[0]
  show(
    'region',
    onLoch(x, z)
      ? 'Loch Sentinel'
      : Math.hypot(x - closest[1], z - closest[2]) > 300
      ? 'Backcountry'
      : closest[0],
  )
  show(
    'bio',
    biome(x, z) +
      '  ·  ' +
      Math.round(1840 + Math.max(h, 0)).toLocaleString() +
      ' m',
  )
  show(
    'bearing',
    ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8] +
      '   ' +
      String(deg).padStart(3, '0') +
      '°',
  )
  show(
    'status',
    (woods.laden ? 'Wood ' + woods.pack.wood + '   Stone ' + woods.pack.stone + '\n' : '') + (me.tent
      ? '△  Camp   ' +
          Math.round(Math.hypot(me.tent.x - x, me.tent.z - z)) +
          ' m'
      : 'No camp yet'),
  )
  $('health').value = me.health
  $('water').value = me.thirst
  const drops = '●'.repeat(me.flask) + '○'.repeat(sips - me.flask)
  if ($('flask').textContent !== drops) show('flask', drops)
  $('food').value = me.hunger
  // Only worth showing when there's something to worry about.
  $('warm').hidden = !(me.warmth < 99)
  $('warmth').value = me.warmth
  $('frost').style.opacity = Math.max(0, Math.min(1, (35 - me.warmth) / 35))
  resources()
}
// Local tabs share a trail. The optional host also shares it with connected clients.
const roomClock = createClock()
const peers = new Map(),
  bus = new BroadcastChannel('farwater1')
let online = false,
  seen = new Set()
function receive(data) {
  if (data.id === me.id) return
  let item = peers.get(data.id)
  if (!item) {
    let avatar = hiker(data.kind === 'Agent' ? 0x206f72 : 0x54599a),
      s = shelter(),
      tag = document.createElement('span')
    tag.append(document.createElement('b'), document.createElement('q'))
    $('labels').append(tag)
    scene.add(avatar, s)
    // People move as they please. A Home takes long steps, so show the walking.
    item = { avatar, closet: wardrobe(avatar), s, tag, clock: data.moved === undefined ? createClock() : roomClock, track: createTrack(32, data.kind === 'Agent' ? 5.6 : 32), walked: 0 }
    peers.set(data.id, item)
    avatar.position.set(data.x, 0, data.z)
  }
  item.data = data
  const moved = data.moved ?? performance.now()
  // In a room the host's own beat sets the clock. Someone sitting still says
  // nothing new for minutes, and must not be mistaken for a slow connection.
  if (data.moved === undefined) item.clock.hear(moved, performance.now())
  item.track.push(moved, data)
  item.at = performance.now()
  const [title, speech] = item.tag.children
  title.textContent = data.name + (data.kind === 'Agent' ? ' · AI' : '') + (data.resting ? (data.following ? ' · lost in thought' : ' · resting') : '')
  if (speech.textContent && performance.now() > item.quiet) speech.textContent = ''
  campModel(item.s, data.tent)
  if (
    data.say &&
    Date.now() - data.say.when < 15000 &&
    !seen.has(data.say.id)
  ) {
    seen.add(data.say.id)
    talk.add(data.name, data.say.text, data.kind)
    speech.textContent = data.say.text
    if (data.say.voiced) voice.heard({ id: data.id, at: () => item.data }, data.say.id)
    item.quiet = performance.now() + 9000
  }
}
bus.onmessage = (e) => receive(e.data)
$('nickname').value = me.name
$('nickname').onchange = () => {
  me.name = $('nickname').value.trim() || 'Explorer'
  save()
}
const talk = attachTalk({
  box: $('talk'),
  log: $('log'),
  form: $('chat'),
  line: $('line'),
  view,
  hold() {
    // A hidden line can't take the keys, so talking brings the screen back.
    $('ui').hidden = false
    // Stop where you are. Sitting stays sitting.
    jumpPending = false
    pressed = {}
    stick = [0, 0]
  },
  say: speak,
})
$('speak').onclick = () => talk.open()
const voice = attachVoice({ say: speak, toast, mark: (v) => show('mic', v), loud: () => loudOf(prefs, 'voices') })
function speak(text) {
  me.say = {
    text,
    when: Date.now(),
    id:
      crypto.randomUUID?.() ||
      Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),
  }
  talk.add(me.name, text, 'self')
  bus.postMessage(me)
}
async function host() {
  try {
    const sent = performance.now()
    let res = await fetch('/trail/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...me,
        helm: rafts.helm,
        builder: bench.builder,
        revision: bench.revision,
        gathered: woods.revision,
      }),
    })
    if (!res.ok) throw Error()
    const { players, site, picked, fires: list, gathered, wildlife, dogs: pack, moved, small: little, snacks, ducks: flock, fish: shoal, oogles: eyes, caught, beasts: roaming, bites, radio: tuned, rafts: floating, elapsedMs } = await res.json()
    clock.sample(elapsedMs, sent)
    roomClock.hear(moved, performance.now())
    players.forEach(receive)
    bench.update(site)
    herd.update(wildlife, moved)
    dogs.update(pack, moved)
    rafts.update(floating, moved)
    small.update(little, snacks, moved)
    ducks.update(flock, moved)
    fish.update(shoal, moved)
    oogles.update(eyes, moved)
    beasts.update(roaming, bites, moved)
    gotYou(caught)
    wild.update(picked)
    woods.update(gathered)
    setFires(list)
    radio.update(tuned)
    online = true
  } catch {
    online = false
  }
  setTimeout(host, online ? 260 : 4500)
}
async function connect() {
  const room = await detectRoom(location.protocol, clock)
  bench.start(room)
  herd.start(room)
  small.start(room)
  ducks.start(room)
  dogs.start(room)
  rafts.start(room)
  fish.start(room)
  beasts.start(room)
  oogles.start(room)
  wild.start(room)
  woods.start(room)
  if (room) host()
}
connect()
setInterval(() => {
  bus.postMessage(me)
  for (let [k, p] of peers)
    if (performance.now() - p.at > 5500) {
      scene.remove(p.s, p.avatar)
      wear(scene, p, null)
      p.tag.remove()
      peers.delete(k)
    }
  let list = [...peers.values()].map(
    (p) => p.data.name + ' (' + p.data.kind + ')',
  )
  show('count', list.length + 1)
  show('roster', [me.name + ' (you)', ...list].join(' · '))
  show(
    'mode',
    online
      ? 'Connected to the shared trail host'
      : 'Local trail · Open another tab here to meet. Separate devices need the shared host.',
  )
}, 220)
// Back on your feet, or in the lake, with the breath you had.
function resetMotionKeep(p) {
  const { air, airborne } = p
  if (!airborne) resetMotion(p, bench.floor(p.x, p.z))
  p.air = air
}
function move(dt) {
  const key = (k) => (pressed[k] ? 1 : 0)
  me.yaw += (key('arrowleft') - key('arrowright')) * dt * 1.55
  let f = key('w') - key('s') + key('arrowup') - key('arrowdown') + stick[1],
    a = key('d') - key('a') + stick[0],
    v = Math.hypot(f, a)
  // Aboard, your keys are the paddle and the raft is your floor.
  const planks = rafts.ride(dt, dial.open ? {} : { f: clamp(f, -1, 1), a: clamp(a, -1, 1) })
  if (planks !== null) {
    v = 0
    jumpPending = false
  }
  // Aloft, they are the bar: forward to dive, back to slow, left and right to lean.
  if (me.wing && (me.swimming || me.afloat || Number.isFinite(me.sit))) me.wing = null
  const aloft = flying(me)
  if (aloft) {
    v = 0
    jumpPending = false
  }
  const sx = Math.sin(me.yaw),
    cz = Math.cos(me.yaw)
  let h = planks ?? bench.floor(me.x, me.z),
    stride = 0,
    step0 = 0
  const down = planks === null && (key('c') || key('control'))
  if ((v > 0.01 || jumpPending) && !dial.open) me.sit = null
  if (v > 0.01 && !dial.open) {
    let dx = (a * cz - f * sx) / v,
      dz = (-a * sx - f * cz) / v
    let slope = height(me.x + dx, me.z + dz) - h
    let step =
      (dt *
        (h < -0.75
          ? 3.9
          : down
            ? 1.85
            : key('shift') || Math.hypot(...stick) > 0.94
              ? 9
              : 4.2) *
        Math.min(1, v)) /
      Math.hypot(1, me.swimming || me.airborne ? 0 : slope)
    const { distance } = travel(
      me,
      step * dx,
      step * dz,
      bench.walls,
      bench.onDeck,
    )
    step0 = step
    stride = step > 0 ? (Math.min(1, v) * distance) / step : 0
    walking += distance * 2.56
    h = bench.floor(me.x, me.z)
  }
  if (!dial.open) {
    const headed = me.wing?.head
    if (aloft) {
      const down = soar(me, { nose: clamp(f, -1, 1), lean: clamp(a, -1, 1) }, dt, bench.floor, (p, x, z) => {
        // Down among the branches, a trunk is as solid as ever.
        if (p.y - height(x, z) > 9) return false
        const try1 = { x: p.x, z: p.z, airborne: true }
        return travel(try1, x - p.x, z - p.z, bench.walls, bench.onDeck).blocked
      })
      if (down) {
        toast(down.says, 4)
        hurt(me, down.pain, 'You flew into the ground')
        resetMotionKeep(me)
      } else me.yaw += me.wing.head - headed
      me.air = Math.min(breathSeconds, me.air + dt * 8)
      tick(me, dt, 0)
    } else if (catchAir(me, h, (stride * step0) / Math.max(dt, 1e-3))) toast('You’re flying! · W dive · S slow · A D lean · U let go', 5)
    else stepMotion(me, h, dt, {
      jump: jumpPending,
      up: key(' '),
      down,
      crouch: down,
    })
    jumpPending = false
    if (!aloft) tick(me, dt, stride)
    if (me.landed) {
      const pain = fallHurt(me.landed)
      if (pain) toast('That was a long way down', 3)
      hurt(me, pain)
      me.landed = 0
    }
  }
  rafts.draw(dt, t)
  bench.draw()
  drawPointers()
  for (const p of woods.draw()) {
    const d = Math.hypot(p.x - me.x, p.z - me.z)
    if (sound && audio && d < 160) for (const late of [0, 90, 210]) setTimeout(() => knock(audio, false, { gain: (1.6 * (prefs.sound.all / 100) ** 1.6) / (1 + (d / 14) ** 2) }), late)
  }
  bench.turn(dt)
  herd.draw(dt, t)
  small.draw(dt, t)
  ducks.draw(dt, t, small.others)
  fish.draw(dt, t, dogs.about())
  dogs.draw(dt, t)
  oogles.draw(dt, t, pitch)
  beasts.draw(dt, t)
  const bite = beasts.bitten()
  if (bite && !dial.open) {
    hurt(me, bite, 'Wolves got you')
    toast('A wolf bit you! · Fire, a roof, water, or R for your spray', 3)
  }
  greens.draw(me.x, me.z, wild.picked, Date.now())
  const out = mindLight(me, Date.now())
  if (out) toast(out, 3)
  const { says, died: cause } = survive(
    me,
    dt,
    {
      ground: height(me.x, me.z),
      wet: !me.afloat && (me.swimming || bench.floor(me.x, me.z) < -0.35),
      night: sunlight(clock.read().hour).night,
      fire: byFire(bench.pieces, fires, me.x, me.z, Date.now()),
      roof: shelterAt(bench.pieces, me.x, me.z),
      thieves: oogles.list,
    },
    dial.open,
  )
  for (const [words, seconds] of says) toast(words, seconds)
  if (me.cooties !== slimed) {
    slimed = me.cooties
    $('goo').style.opacity = (slimed || 0) * 0.2
  }
  if (cause) died(cause)
  $('pain').style.opacity = Math.max(me.sore > 7.4 ? 0.7 : 0, Math.min(1, (40 - me.health) / 40))
  me.look = pitch
  const carrying = [
    { id: 'me', x: me.x, y: me.y, z: me.z, yaw: me.yaw, sit: me.sit, crouch: me.crouch, look: pitch, light: me.light, lightUntil: me.lightUntil },
    ...[...peers].map(([id, p]) => ({ id, x: p.avatar.position.x, y: p.avatar.position.y, z: p.avatar.position.z, yaw: p.avatar.rotation.y, sit: null, crouch: p.data.crouch, look: p.data.look, light: p.data.light })),
  ]
  flicker = blaze.draw(bench.pieces, fires, me, Date.now(), t, carrying)
  lamps.draw(carrying, me, oogles.hunger(), t)
  outside?.draw(me, clock.read())
  radio.draw(dt, t, sound)
  score.draw(me, clock.read(), t, { hush: beasts.hunting || oogles.list.length > 0 || !!radio.song, away: dial.open || me.under })
  voice.draw(me)
  const ready = stream(me.x, me.z)
  const depth = Math.max(0, -me.y - eye)
  const air = $('airPanel')
  air.hidden = !(me.swimming || me.air < breathSeconds)
  if (!air.hidden) {
    $('oxygen').value = me.air
    const urgent = me.air < 9 && me.under
    air.classList.toggle('urgent', urgent)
    const txt = me.under
      ? (urgent ? 'Low air · ' : '') +
        'Air ' +
        Math.ceil(me.air) +
        ' s · ' +
        depth.toFixed(1) +
        ' m · Hold Space / Rise'
      : me.air < breathSeconds
        ? 'Breathing · ' + Math.ceil(me.air) + ' s'
        : 'Swimming · C to dive · Space to rise'
    if ($('airText').textContent !== txt) show('airText', txt)
  }
  if ($('lift').textContent !== (me.swimming ? 'Rise' : 'Jump')) {
    show('lift', me.swimming ? 'Rise' : 'Jump')
    show('dive', me.swimming ? 'Dive' : 'Duck')
  }
  U.under.value = me.under ? 1 : 0
  let y = me.y
  player.position.set(me.x, y, me.z)
  const seated = Number.isFinite(me.sit)
  player.rotation.y = seated ? me.sit : flying(me) ? me.wing.head : me.yaw
  roll += ((flying(me) ? me.wing.bank : 0) - roll) * (1 - Math.exp(-dt * 6))
  wear(scene, own, me.wing, me)
  player.rotation.order = 'YXZ'
  player.rotation.z = -roll
  if (own.sail) own.sail.visible = !(first && !flying(me))
  rush?.(flying(me) ? me.wing.v : me.airborne ? Math.min(24, Math.abs(me.vy || 0)) : 0, sound ? loudOf(prefs, 'wind') : 0)
  lowered += ((seated ? 0.72 : 0) - lowered) * (1 - Math.exp(-dt * 5))
  player.stride(walking, stride, me, t)
  me.body = $('avatarChoice').value || null
  avatarStamp = dress(me, dt > 0 ? (stride * step0) / dt : 0, dt, t)
  // James: "we should add binoculars!" Hold Z.
  const raised = key('z') && !dial.open && !me.under
  glass += ((raised ? 1 : 0) - glass) * (1 - Math.exp(-dt * 11))
  if (glass < 0.004) glass = 0
  const seen = prefs.fov * (glassFov / prefs.fov) ** glass
  if (Math.abs(cam.fov - seen) > 0.01) {
    cam.fov = mirrorCam.fov = seen
    cam.updateProjectionMatrix()
    mirrorCam.updateProjectionMatrix()
  }
  $('glasses').style.opacity = glass
  // Nothing but the view, with these up.
  $('ui').style.opacity = glass ? 1 - glass : ''
  const eyes = first || glass > 0.03 || me.under || shelterAt(bench.pieces, me.x, me.z)
  // Pull in before the boom hits bark, ease back out after passing the tree.
  // Stand back far enough to see the whole wing.
  boom += ((me.wing ? 8.5 : 4.35) - boom) * (1 - Math.exp(-dt * 3))
  const reach = boom * Math.cos(pitch)
  const limit = eyes
    ? 1
    : flying(me) && me.y - height(me.x, me.z) > 9
      ? 1
      : cameraLimit(me.x, me.z, reach * sx, reach * cz, bench.walls)
  cameraReach = Math.min(
    limit,
    cameraReach + (1 - cameraReach) * (1 - Math.exp(-dt * 7)),
  )
  const dist = eyes ? 0 : boom * cameraReach
  const close = 1 - ramp(0.65, 2.6, dist)
  player.visible = !eyes && dist > 0.85
  y -= Math.max(me.crouch * 0.54, lowered)
  cam.position.set(
    me.x + dist * sx * Math.cos(pitch),
    me.under
      ? Math.min(-0.07, y + eye)
      : Math.max(0.09, y + (eyes ? eye : 2.08) - dist * Math.sin(pitch)),
    me.z + dist * cz * Math.cos(pitch),
  )

  if (!eyes) {
    // Back the camera away only as far as the hillside permits.
    for (let i = 1; i <= 9; i++) {
      const d = (dist * i) / 9
      let x = me.x + d * sx * Math.cos(pitch),
        z = me.z + d * cz * Math.cos(pitch)
      let extra = height(x, z) + 0.42 - (y + 2.08 - d * Math.sin(pitch))
      if (extra > 0.36 && i > 2) {
        cam.position.x = x
        cam.position.z = z
        break
      }
    }
    const actual = Math.hypot(cam.position.x - me.x, cam.position.z - me.z)
    cam.position.y = Math.max(
      0.44,
      bench.floor(cam.position.x, cam.position.z) + 0.44,
      y + 2.08 - close * (2.08 - eye) - actual * Math.tan(pitch),
    )
  }
  cam.rotation.order = 'YXZ'
  const actualRange = Math.hypot(cam.position.x - me.x, cam.position.z - me.z)
  let tilt = eyes
    ? pitch
    : Math.atan2(y + 1.25 - cam.position.y, actualRange) +
      Math.atan2(0.83, dist)
  if (!eyes) {
    tilt -= 0.15 * (1 - ramp(2.8, 3.4, actualRange))
    tilt += (pitch - tilt) * close
  }
  let clip = closeNear
  if (flying(me)) {
    const pilotGap = me.y - Math.max(0, bench.floor(me.x, me.z))
    const cameraGap = cam.position.y - Math.max(0, bench.floor(cam.position.x, cam.position.z))
    clip = flightNear(Math.min(pilotGap, cameraGap), cam.position.distanceTo(own.sail.position), eyes)
  }
  if (cam.near !== clip) {
    cam.near = mirrorCam.near = clip
    cam.updateProjectionMatrix()
    mirrorCam.updateProjectionMatrix()
  }
  cam.rotation.set(tilt, me.yaw, -roll * 0.4)
  cam.updateMatrixWorld()
  for (let p of peers.values()) {
    const { avatar: o, tag } = p,
      d = p.track.read(p.clock.then(performance.now())),
      k = 1 - Math.exp(-dt * 14)
    // A friend aboard is wherever the raft is drawn, not where they last said.
    const berthed = rafts.seatOf(p.data.id),
      on = berthed && rafts.place(berthed.id, berthed.seat)
    if (on) Object.assign(d, on, { sit: on.yaw, pace: 0 })
    p.shown = d
    o.position.x = d.x
    o.position.z = d.z
    const floor = height(o.position.x, o.position.z)
    const targetY = Number.isFinite(p.data.y)
      ? Math.max(floor, d.y)
      : Math.max(-1.31, floor)
    o.position.y += (targetY - o.position.y) * k
    const facing = Number.isFinite(d.sit) ? d.sit : d.wing?.up ? d.wing.head : d.yaw
    o.rotation.y += Math.atan2(Math.sin(facing - o.rotation.y), Math.cos(facing - o.rotation.y)) * k
    // Feet that keep time with the ground, as your own do.
    p.walked += d.pace * dt * 2.56
    o.stride(p.walked, Math.min(1, d.pace / 2.2), { ...d, light: p.data.light }, t)
    p.stamp = p.closet.wear(bodyFor(p.data.kind, p.data.body), { ...d, light: p.data.light }, d.pace, dt, t)
    o.rotation.order = 'YXZ'
    o.rotation.z = d.wing?.up ? -d.wing.bank : 0
    wear(scene, p, on ? null : d.wing, { x: d.x, y: o.position.y, z: d.z, yaw: d.yaw })
    const pt = o.position.clone()
    pt.y += 2.13
    pt.project(cam)
    tag.hidden = Math.abs(pt.z) > 1 || o.position.distanceTo(cam.position) > 80
    tag.style.left = (pt.x + 1) * 50 + '%'
    tag.style.top = (1 - pt.y) * 50 + '%'
  }
  return ready
}
function draw(now) {
  let dt = last ? Math.min(0.1, (now - last) * 0.001) : 0
  last = now
  t += dt
  U.time.value = t
  const ready = move(dt)
  let signature = [
    me.x,
    me.z,
    me.yaw,
    Math.round(cameraReach * 1000),
    me.y,
    Math.round(me.crouch * 100),
    Math.round(lowered * 50),
    ready,
    pitch,
    first,
    me.tent?.x,
    me.tent?.z,
    updateSky(),
    innerWidth,
    innerHeight,
    high,
    prefs.resolution,
    cam.fov,
    cam.near,
    peers.size,
    crates.size,
    bench.stamp,
    herd.stamp,
    small.stamp,
    ducks.stamp,
    fish.stamp,
    dogs.stamp,
    rafts.stamp,
    radio.stamp,
    greens.stamp,
    lamps.stamp,
    oogles.stamp,
    beasts.stamp,
    woods.stamp,
    avatarStamp,
    [...peers.values()].map((p) => p.stamp).join(),
    flicker,
  ].join('|')

  if (
    soft &&
    !shutter &&
    signature === draw.sig &&
    skip >= 1 &&
    (!peers.size || now - draw.at < 460)
  ) {
    if (now - (draw.lastHud || 0) > 300) {
      hud()
      draw.lastHud = now
    }
    requestAnimationFrame(draw)
    return
  }
  draw.at = now
  draw.sig = signature
  meter?.begin()
  let reflected = false
  cam.updateMatrixWorld()
  stream.frame(cam)
  const axes = cam.matrixWorld.elements
  if (skip % 6 === 0 || soft) hud()
  if (
    !me.under &&
    canSeePlane(-axes[9], axes[5], axes[1], 1 / cam.projectionMatrix.elements[5], cam.aspect) &&
    (high ||
      flying(me) ||
      soft ||
      dial.open ||
      skip % 2 === 0 ||
      Math.abs(me.yaw - (draw.lastYaw || 0)) > 0.05)
  ) {
    draw.lastYaw = me.yaw
    reflected = true
    reflectCamera(cam, mirrorCam, mirrorDirection)
    lake.visible = false
    renderer.setRenderTarget(target)
    // A mirror shows what stands above it, never the feet of the posts below.
    surfaceOnly.constant = 0
    renderer.render(scene, mirrorCam)
    surfaceOnly.constant = 1e6
    renderer.setRenderTarget(null)
    lake.visible = true
  }
  renderer.render(scene, cam)
  meter?.end(now, reflected, cam.near)
  if (shutter) {
    shutter = false
    // The nearest waypoint you named is a better title than "Backcountry".
    const [mine] = marks.filter((m) => m && Math.hypot(m.x - me.x, m.z - me.z) < 60)
    develop(renderer.domElement, photoName(mine?.name ?? $('region').textContent, me), (ok) => {
      toast(ok ? 'Photo saved to your Downloads' : 'That photo didn’t come out', 3)
      $('flash').classList.remove('on')
      void $('flash').offsetWidth
      if (ok) $('flash').classList.add('on')
    })
  }
  skip++
  if (skip === 1) {
    $('load').style.display = 'none'
    if (!prefs.asked) panel('choice', 'How would you like to explore?')
  }
  requestAnimationFrame(draw)
}
requestAnimationFrame(draw)
