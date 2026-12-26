// Draw the dogs, and let them be heard. The host decides what each of them does
// in a shared room. Exploring alone, Biscuit comes along, and this browser runs
// the very same rules for him.
import { clamp } from './land.js'
import { pup } from './pup.js'
import { createGlide } from './glide.js'
import { createDog, stepDog, noseFor, dogView, pet, treat } from './dog.js'
import { bark, growl, burst } from './bark.js'
import { toward } from './sound.js'
export function attachDogs(scene, me, floor, world) {
  const models = new Map(),
    said = new Map(),
    voices = new Map(),
    glide = createGlide()
  let list = [],
    stamp = 0,
    solo = null,
    alone = false,
    from = null,
    carried = () => null,
    smells = [],
    place = null,
    sniffed = 0,
    audio = null,
    loud = () => 0
  const near = () => list.find((d) => Math.hypot(d.x - me.x, d.z - me.z) < 2.2)
  // A few takes of each dog's voice, kept, so no two barks in a row are the same.
  function take(how, size) {
    const sound = how === 'growl' ? growl : bark,
      key = sound.name + size
    if (!voices.has(key))
      voices.set(key, Array.from({ length: 4 }, () => {
        const d = sound(audio.sampleRate, Math.random, size),
          b = audio.createBuffer(1, d.length, audio.sampleRate)
        b.copyToChannel(d, 0)
        return b
      }))
    return voices.get(key)[Math.floor(Math.random() * 4)]
  }
  function speak(d) {
    if (!audio || audio.state !== 'running' || !(loud() > 0)) return
    const p = toward(me, d),
      out = audio.createPanner(),
      gain = audio.createGain()
    out.panningModel = 'HRTF'
    out.distanceModel = 'inverse'
    out.refDistance = d.says.how === 'growl' ? 2 : 7
    out.rolloffFactor = 1.1
    out.positionX.value = p.x
    out.positionY.value = p.y
    out.positionZ.value = p.z
    gain.gain.value = loud() * (me.under ? 0.1 : 1) * (d.says.how === 'growl' ? 0.5 : 0.6)
    gain.connect(out).connect(audio.destination)
    let left = 0
    for (const at of burst(d.says.how, Math.random)) {
      const src = audio.createBufferSource()
      src.buffer = take(d.says.how, d.pitch || 1)
      src.connect(gain)
      left++
      src.onended = () => --left || out.disconnect()
      src.start(audio.currentTime + at)
    }
  }
  function draw(dt, t) {
    if (alone) {
      if (!solo) solo = createDog({ name: 'Biscuit', x: me.x + Math.sin(me.yaw) * 7, z: me.z + Math.cos(me.yaw) * 7, seed: 1 + Math.floor(Math.random() * 1e6) })
      const pace = from && dt > 0 ? Math.hypot(me.x - from.x, me.z - from.z) / dt : 0
      // He thinks four times a second, and there is no use sniffing faster.
      if (!place || (sniffed -= dt) < 0) {
        sniffed = 0.25
        const { nose, ...rest } = world()
        place = rest
        smells = noseFor(solo, nose)
      }
      from = { x: me.x, z: me.z }
      stepDog(solo, { x: me.x, z: me.z, yaw: me.yaw, seated: Number.isFinite(me.sit), pace }, smells, { ...place, raft: place.raft && { id: place.raft, ...carried(place.raft) }, floor }, dt)
      glide.feed([{ id: 'biscuit', ...dogView(solo) }], performance.now() - solo.left * 1000)
    }
    let close = false
    const here = new Set()
    list = glide.list()
    for (const d of list) {
      // Aboard, he is wherever the raft is drawn.
      const berth = d.aboard && carried(d.aboard)
      if (berth) Object.assign(d, berth)
      here.add(d.id)
      let m = models.get(d.id)
      if (!m) {
        m = pup()
        m.position.set(d.x, d.y, d.z)
        m.rotation.y = d.yaw
        models.set(d.id, m)
        scene.add(m)
      }
      m.position.x = d.x
      m.position.z = d.z
      m.position.y = berth ? d.y + 0.03 : d.swimming ? d.y + 0.03 * Math.sin(t * 5) : floor(m.position.x, m.position.z)
      const turn = Math.atan2(Math.sin(d.yaw - m.rotation.y), Math.cos(d.yaw - m.rotation.y))
      m.rotation.y += clamp(turn, -1.5, 1.5) * (1 - Math.exp(-dt * 8))
      const far = Math.hypot(m.position.x - me.x, m.position.z - me.z)
      m.visible = far < 160
      close ||= far < 80
      // Each thing he says is heard once. Whatever he was saying as you arrived, you missed.
      if (!said.has(d.id)) said.set(d.id, d.says?.n ?? 0)
      else if (d.says && d.says.n !== said.get(d.id)) {
        said.set(d.id, d.says.n)
        speak(d)
      }
      if (m.visible) m.pose(d, dt, t)
    }
    for (const [id, m] of models)
      if (!here.has(id)) {
        scene.remove(m)
        models.delete(id)
        said.delete(id)
      }
    // Software rendering skips identical frames. Keep a slow pulse near a dog.
    stamp = close ? Math.floor(t * 4) : 0
  }
  return {
    start(room) {
      alone = !room
    },
    listen(ctx, volume) {
      audio = ctx
      loud = volume
    },
    update: (next, stamp = performance.now()) => alone || glide.feed(next || [], stamp),
    draw,
    near,
    // Alone, the hand is held out right here. In a room, the host answers.
    hand: (what) => solo && (what === 'snack' ? treat : pet)(solo, me),
    // Where a raft would have him.
    carry: (how) => (carried = how),
    // As the small animals see him.
    about: () => (solo ? [{ id: 'dog-biscuit', x: solo.x, z: solo.z, pace: solo.pace }] : []),
    get stamp() { return stamp },
  }
}
