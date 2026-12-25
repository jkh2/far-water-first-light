import * as T from 'three'
import { radioAt, inReach, loudness, hearing, nameOf } from './radio.js'
// The radio you can see, and YouTube's own small player for hearing it. The
// player is only fetched once a song is playing, your sound is on and you are
// near enough to hear. Walk away and it lets go.
export const wanted = ({ song, sound, away, far }) => !!song && sound && !away && far < hearing

function model() {
  const g = new T.Group(),
    mats = []
  const add = (geometry, color, x, y, z, more = {}) => {
    const m = new T.MeshStandardMaterial({ color, roughness: 0.75, ...more }),
      mesh = new T.Mesh(geometry, m)
    mats.push(m)
    mesh.position.set(x, y, z)
    g.add(mesh)
    return mesh
  }
  // A stump somebody left at a good height.
  add(new T.CylinderGeometry(0.29, 0.34, 0.52, 14), 0x4a3626, 0, 0.2, 0)
  add(new T.CylinderGeometry(0.285, 0.285, 0.012, 14), 0xb58d5e, 0, 0.466, 0)
  add(new T.CylinderGeometry(0.15, 0.15, 0.014, 14), 0xa07748, 0, 0.467, 0)
  const y = 0.6
  add(new T.BoxGeometry(0.5, 0.25, 0.13), 0x9c3b2a, 0, y, 0)
  add(new T.BoxGeometry(0.51, 0.03, 0.135), 0xd9c7a0, 0, y + 0.075, 0)
  for (const x of [-0.155, 0.155]) {
    const ring = add(new T.CylinderGeometry(0.083, 0.083, 0.012, 20), 0xc9c4b8, x, y - 0.03, 0.066, { metalness: 0.5, roughness: 0.4 })
    const cone = add(new T.CylinderGeometry(0.07, 0.07, 0.014, 20), 0x1c1c1e, x, y - 0.03, 0.068)
    ring.rotation.x = cone.rotation.x = Math.PI / 2
  }
  const dial = add(new T.BoxGeometry(0.12, 0.04, 0.012), 0x3a3022, 0, y - 0.005, 0.064, { emissive: 0xffb35c, emissiveIntensity: 0 })
  for (const x of [-0.035, 0, 0.035]) add(new T.BoxGeometry(0.022, 0.016, 0.014), 0xd9c7a0, x, y - 0.075, 0.066)
  for (const x of [-0.2, 0.2]) add(new T.BoxGeometry(0.018, 0.075, 0.03), 0x2a2a2c, x, y + 0.155, 0)
  add(new T.BoxGeometry(0.418, 0.02, 0.034), 0x2a2a2c, 0, y + 0.195, 0)
  const mast = add(new T.CylinderGeometry(0.004, 0.005, 0.42, 6), 0xd8d8d8, 0.27, y + 0.3, -0.03, { metalness: 0.7, roughness: 0.3 })
  mast.rotation.z = -0.35
  return { g, dial }
}
function notes(parent) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const x = c.getContext('2d')
  x.fillStyle = '#ffdca6'
  x.font = 'bold 50px Georgia, serif'
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.fillText('♪', 32, 34)
  const map = new T.CanvasTexture(c)
  return [0, 1, 2].map(() => {
    const s = new T.Sprite(new T.SpriteMaterial({ map, transparent: true, depthWrite: false, opacity: 0 }))
    s.scale.setScalar(0.17)
    s.renderOrder = 3
    parent.add(s)
    return s
  })
}

// Some songs won't play on a page whose address is only numbers, and the player's
// code has no business next to an explorer's saved keys. A page at the machine's
// other name, localhost, settles both.
export const playerAt = ({ protocol, hostname, host, port }) =>
  protocol + '//' + (hostname === '127.0.0.1' ? 'localhost' + (port && ':' + port) : host)

export function attachRadio(scene, me, { pieces, box, tube, label, finished, toast, loud = () => 1 }) {
  const { g, dial } = model(),
    air = notes(g)
  g.visible = false
  scene.add(g)
  let at = null,
    view = { now: null, next: [] },
    since = 0,
    frame = null,
    opened = false,
    volume = -1,
    loaded = null,
    away = false,
    checked = 0,
    stamp = 0
  const song = () => view.now
  const home = playerAt(location)
  const why = {
    offline: 'YouTube can’t be reached just now',
    2: 'The radio can’t read that link',
    5: 'That song can’t play in this browser',
    100: 'That video is private or gone. Press E at the radio for the next song',
    101: 'Its owner doesn’t let that one play here. Press E at the radio for the next song',
    150: 'Its owner doesn’t let that one play here. Press E at the radio for the next song',
  }
  const send = (m) => opened && frame.contentWindow.postMessage(m, home)
  function load({ id }) {
    loaded = id
    const play = () => loaded && song()?.id === loaded && send({ play: { id: loaded, video: song().video, since }, volume: 0 })
    if (frame) return play()
    frame = document.createElement('iframe')
    frame.title = 'YouTube player'
    frame.allow = 'autoplay; encrypted-media'
    frame.referrerPolicy = 'strict-origin-when-cross-origin'
    frame.src = home + '/player.html'
    window.addEventListener('message', ({ source, origin, data }) => {
      if (source !== frame.contentWindow || origin !== home || !data?.radio) return
      if (data.open) {
        opened = true
        play()
      } else if (!loaded || data.id !== loaded) return
      // YouTube's own word for the end of a video.
      else if (data.state === 0) finished(loaded)
      else if (data.error) toast(why[data.error] || 'That song couldn’t play', 6)
    })
    tube.append(frame)
  }
  function quiet() {
    loaded = null
    send({ stop: true })
  }
  return {
    near: () => inReach(at, me) && Math.hypot(me.x - at.x, me.z - at.z),
    get song() { return song() },
    get next() { return view.next },
    get stamp() { return stamp },
    get away() { return away },
    // Your own ears only. The song goes on for everyone else.
    tune(on) { away = !on },
    update(next) {
      if (!next) return
      if (next.now?.id !== view.now?.id) since = Date.now() - (next.now?.played || 0)
      view = next
    },
    draw(dt, t, sound) {
      at = radioAt(pieces())
      g.visible = !!at
      const far = at ? Math.hypot(at.x - me.x, at.z - me.z) : Infinity,
        playing = !!at && !!song()
      if (at) {
        g.position.set(at.x, at.y, at.z)
        // Turned toward the fire, and toward whoever walks in from the trees.
        g.rotation.y = 0.85
      }
      dial.material.emissiveIntensity += ((playing ? 1.5 + 0.3 * Math.sin(t * 5) : 0) - dial.material.emissiveIntensity) * Math.min(1, dt * 5)
      air.forEach((n, i) => {
        const k = (t * 0.24 + i / 3) % 1
        n.visible = playing
        n.position.set(0.16 * Math.sin(k * 5 + i * 2), 0.95 + k * 0.75, 0.1)
        n.material.opacity = 0.8 * Math.sin(k * Math.PI)
      })
      stamp = playing && far < 60 ? Math.floor(t * 10) : 0
      if (Date.now() - checked < 200) return
      checked = Date.now()
      const listen = wanted({ song: song(), sound, away, far })
      if (listen && loaded !== song().id) load(song())
      else if (!listen && loaded) quiet()
      const level = listen ? Math.min(100, Math.round(75 * loud() * loudness(far) * (me.under ? 0.15 : 1))) : -1
      if (listen && level !== volume) send({ volume: level })
      volume = opened ? level : -1
      box.hidden = !listen
      const line = playing ? `${nameOf(song())} · from ${song().by}${song().words ? ' · “' + song().words + '”' : ''}` : ''
      if (label.textContent !== line) label.textContent = line
    },
  }
}
