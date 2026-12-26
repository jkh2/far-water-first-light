import { timber } from './timber.js'
import { withWelcome, onlySaved } from './welcome.js'
import {
  target,
  parts,
  names,
  plan,
  change,
  publicPlan,
  barriers,
  floorAt,
  findDeck,
  sides,
  overlapsTent,
  maxPieces,
  swing,
  doorNear,
  aim,
} from './build.js'
const $ = (id) => document.getElementById(id)
// The number row, left to right.
const keys = '1234567890-='
// Not a piece of a building: it goes on the water, and it costs wood.
const raft = parts.length,
  wares = [...names, 'Log raft']
const icons = [
  'M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6',
  'M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22',
  'M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16',
  'M4 27V5h24v22h-7V11H11v16Z M4 9h24',
  'M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7',
  'M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7',
  'M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10',
  'M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28',
  'M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2',
  'M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6',
  'M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26',
  'M4 12h24v4H4Z M4 16h24v4H4Z M4 20h24v4H4Z M9 10v16M23 10v16M20 4 26 10',
]
export function workshop(scene, me, profile, guests, toast, heard = () => {}, pitch = () => 0, rafts = null) {
  const key = 'farwater.structures.1'
  const authKey = 'farwater.builder.1:' + profile
  let builder = localStorage.getItem(authKey)
  if (!builder) {
    builder = crypto.getRandomValues(new Uint32Array(4)).join('-')
    localStorage.setItem(authKey, builder)
  }
  let pieces = [],
    walls = [],
    revision = null,
    mode = 'loading',
    busy = false,
    active = false,
    choice = 0,
    side = 0,
    here = false,
    taking = false,
    ghost,
    signature = '',
    stamp = 0
  const built = new Map()
  const local = () => withWelcome(JSON.parse(localStorage.getItem(key) || '[]'))
  function update(site) {
    if (!site) return
    revision = site.revision
    pieces = site.pieces
    walls = barriers(pieces)
    for (const [id, m] of built)
      if (!pieces.some((a) => a.id === id)) {
        scene.remove(m)
        m.dispose()
        built.delete(id)
      }
    for (const a of pieces)
      if (!built.has(a.id)) {
        const m = timber(a)
        scene.add(m)
        built.set(a.id, m)
      } else if (built.get(a.id).hang?.(a.open)) heard(a)
    stamp++
    signature = ''
  }
  function reload() {
    update({ pieces: publicPlan(local(), builder) })
  }
  window.addEventListener('storage', (e) => {
    if (mode === 'local' && e.key === key) reload()
  })
  function request() {
    const words = parts[choice] === 'sign' ? { text: $('words').value } : {}
    return { ...target(me, here), kind: parts[choice], side, ...words }
  }
  function clear() {
    rafts?.preview(false)
    if (ghost) {
      scene.remove(ghost)
      ghost.dispose()
      ghost = null
    }
    signature = ''
    stamp++
  }
  function drawRaft() {
    const sig = ['raft', Math.round(me.x * 4), Math.round(me.z * 4), Math.round(me.yaw * 20), busy].join(':')
    if (signature === sig) return
    clear()
    signature = sig
    const spot = rafts.preview(true)
    $('buildHint').textContent = spot ? `F builds her · ${rafts.cost} wood · You have ${rafts.wood()}` : 'Face the water, close to the edge'
    $('buildHint').classList.toggle('blocked', !spot || rafts.wood() < rafts.cost)
    $('buildInfo').textContent = 'Holds three, and a dog'
    $('words').hidden = true
    $('takeDown').setAttribute('aria-pressed', false)
    for (const [i, b] of Array.from($('cuts').children).entries()) b.setAttribute('aria-pressed', i === choice)
  }
  function draw() {
    if (!active) return
    if (choice === raft && !taking) return drawRaft()
    const mine = taking && aim(pieces, me, pitch())
    const { piece, error } = taking ? { piece: mine, error: 'x' } : plan(pieces, request(), me, guests())
    const sig = [
      piece?.x,
      piece?.z,
      side,
      choice,
      error,
      here,
      busy,
      mode,
      taking && (mine?.id ?? 'none'),
    ].join(':')
    if (signature === sig) return
    clear()
    signature = sig
    if (piece && !/already here|Edge occupied/.test(error || '')) {
      ghost = timber(piece, true, !error)
      scene.add(ghost)
    }
    $('buildHint').textContent = busy
      ? 'Saving…'
      : taking
        ? mine
          ? 'F takes down this ' + names[parts.indexOf(mine.kind)].toLowerCase()
          : 'Look at something you built'
        : error || 'Ready to place'
    $('buildHint').classList.toggle('blocked', !!error)
    $('buildInfo').textContent =
      (here ? 'At feet' : 'Ahead') +
      '   /   ' +
      sides[side] +
      '   /   ' +
      pieces.length +
      ' of ' +
      maxPieces
    $('words').hidden = taking || parts[choice] !== 'sign'
    $('takeDown').setAttribute('aria-pressed', taking)
    for (const [i, b] of Array.from($('cuts').children).entries())
      b.setAttribute('aria-pressed', !taking && i === choice)
  }
  function toggle(open = !active) {
    active = open
    $('ui').hidden = false
    $('ui').classList.toggle('building', active)
    $('workshop').hidden = !active
    taking = false
    if (!active) clear()
    else draw()
  }
  async function apply(undo = false) {
    if (!active || busy) return
    if (choice === raft && !taking && !undo) return rafts.build()
    if (mode === 'loading') return toast('Connecting to the world…', 2)
    const cmd = undo
      ? { undo: true, undoId: pieces.findLast((a) => a.mine)?.id }
      : taking
        ? { remove: aim(pieces, me, pitch())?.id }
        : request()
    if (taking && !undo && !cmd.remove) return
    busy = true
    try {
      let result
      if (mode === 'host') {
        const response = await fetch('/trail/build', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...me, builder, command: cmd }),
        })
        if (!response.ok) throw Error()
        result = await response.json()
        update(result.site)
      } else {
        const write = () => {
          const next = change(local(), cmd, me, guests(), builder)
          if (next.list) localStorage.setItem(key, JSON.stringify(onlySaved(next.list)))
          reload()
          return next
        }
        result = navigator.locks
          ? await navigator.locks.request(key, write)
          : write()
      }
      toast(result.error || result.result, 1.6)
      if (!undo && !taking && !result.error) $('words').value = ''
    } catch {
      toast(
        mode === 'host'
          ? 'Check the room connection before retrying'
          : 'Unable to save · Check browser storage',
      )
    } finally {
      busy = false
      draw()
    }
  }
  // Open or latch the door in front of you. The host has the last word.
  async function useDoor({ id }) {
    try {
      let result
      if (mode === 'host') {
        const response = await fetch('/trail/door', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...me, builder, door: id }),
        })
        if (!response.ok) throw Error()
        const reply = await response.json()
        update(reply.site)
        result = reply.result
      } else {
        const write = () => {
          const next = swing(local(), me, guests(), id)
          if (next.list) localStorage.setItem(key, JSON.stringify(onlySaved(next.list)))
          reload()
          return next.error ?? next.result
        }
        result = navigator.locks ? await navigator.locks.request(key, write) : write()
      }
      toast(result, 1.2)
    } catch {
      toast('Check the room connection and try again', 2)
    }
  }
  function keyDown(k) {
    if (k === 'b') {
      toggle()
      return true
    }
    if (!active) return false
    if (k === 'escape') {
      toggle(false)
      return false
    }
    if (k === 'x') taking = !taking
    else if (k === 'r') side = (side + 1) % 4
    else if (k === 'q') here = !here
    else if (k === 'f') {
      // A sign is written before it is raised.
      if (!taking && parts[choice] === 'sign' && !$('words').value?.trim()) $('words').focus?.()
      else apply()
    }
    else if (k === 'z') apply(true)
    else if (k.length === 1 && keys.includes(k) && (rafts || k !== '=')) {
      choice = keys.indexOf(k)
      taking = false
    } else return false
    draw()
    return true
  }
  $('buildButton').onclick = () => toggle()
  $('words').onkeydown = (e) => {
    e.stopPropagation()
    if (e.key !== 'Enter' && e.key !== 'Escape') return
    e.preventDefault()
    $('words').blur()
    if (e.key === 'Enter') apply()
  }
  wares.forEach((name, i) => {
    if (i === raft && !rafts) return
    const b = document.createElement('button')
    b.innerHTML =
      '<b>' +
      keys[i] +
      '</b><svg viewBox="0 0 32 32"><path d="' +
      icons[i] +
      '"/></svg>' +
      name
    b.onclick = () => keyDown(keys[i])
    $('cuts').append(b)
  })
  for (const b of $('workshop').querySelectorAll('[data-key]'))
    b.onclick = () => keyDown(b.dataset.key)
  return {
    draw,
    useDoor,
    door: () => doorNear(pieces, me, true),
    // Doors take a moment to swing.
    turn: (dt) => {
      for (const m of built.values()) m.turn?.(dt)
    },
    keyDown,
    close: () => toggle(false),
    builder,
    start(host) {
      mode = host ? 'host' : 'local'
      if (!host) reload()
    },
    update(site) {
      if (!busy) update(site)
    },
    get revision() {
      return revision
    },
    get stamp() {
      return stamp
    },
    get walls() {
      return walls
    },
    get pieces() {
      return pieces
    },
    floor: (x, z) => floorAt(pieces, x, z),
    onDeck: (x, z) => findDeck(pieces, x, z),
    fits: (t) => !pieces.some((a) => a.kind === 'deck' && overlapsTent(a, t)),
  }
}
