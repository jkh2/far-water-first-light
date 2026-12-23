import { travel } from './src/contact.js'
import { resetMotion, stepMotion, eye } from './src/motion.js'
// A small single-process, trusted local world. No external AI service is called.
import http from 'node:http'
import { readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { biome, height, food, clamp, points } from './src/land.js'
import { campSite, spawn, drinkable, tick } from './src/shared.js'
import { senses } from './src/senses.js'
const port = Number(process.env.PORT || 8787),
  host = process.env.FARWATER_HOST || '127.0.0.1'
const db = process.env.CAMP_FILE || './camps.json',
  camps = new Map(existsSync(db) ? JSON.parse(readFileSync(db, 'utf8')) : [])
const people = new Map(),
  agents = new Map()
function present() {
  const a = []
  for (let [id, p] of people) {
    if (Date.now() - p.at > (p.kind === 'Agent' ? 90000 : 5500)) {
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
  people.set(d.id, p)
  return present()
}
function agent(d) {
  let key = clean(d.key, 72)
  if (!/^[a-zA-Z0-9_-]{12,72}$/.test(key))
    throw Error(
      'Provide a stable private key with 12–72 letters, digits, dashes or underscores',
    )
  let p = agents.get(key),
    now = Date.now(),
    result = 'Observed',
    moved = null,
    dt = 0
  if (!p || now - p.at > 90000 || d.action === 'join') {
    if (p) people.delete(p.id)
    let tent = camps.get(key) || null
    p = {
      ...spawn(tent),
      id: 'ai:' + randomUUID(),
      name: clean(d.name, 24) || p?.name || 'Visitor',
      kind: 'Agent',
      tent,
      hunger: 100,
      thirst: 100,
      at: now,
      eaten: {},
    }
    resetMotion(p, height(p.x, p.z))
    agents.set(key, p)
  }
  dt = (now - p.at) / 1000
  p.at = now
  const airOut = stepMotion(p, height(p.x, p.z), dt)
  if (airOut) p.thirst = 0
  if (tick(p, dt, d.action === 'walk')) {
    resetMotion(p, height(p.x, p.z))
    result = 'Respawned'
  } else
    switch (d.action) {
      case 'walk': {
        let dx = Number(d.east || 0),
          dz = -Number(d.north || 0),
          len = Math.hypot(dx, dz)
        if (!Number.isFinite(len) || len === 0)
          throw Error('Specify east and/or north in metres')
        let dist = Math.min(len, 12)
        p.yaw = Math.atan2(-dx, -dz)
        const move = travel(p, (dx / len) * dist, (dz / len) * dist)
        stepMotion(p, height(p.x, p.z), 0)
        // Report how far the walk actually went, so a Home can tell a brush
        // of grass from a hard slog without guessing from the label alone.
        moved = {
          requested: Math.round(dist * 100) / 100,
          covered: Math.round(move.distance * 100) / 100,
        }
        result = move.blocked
          ? 'Trunk in path'
          : move.slowed
            ? 'Slowed by vegetation'
            : 'Moved'
        break
      }
      case 'jump': {
        stepMotion(p, height(p.x, p.z), 0, { jump: true })
        result = p.airborne ? 'Airborne' : 'Cannot jump here'
        break
      }
      case 'dive': {
        let floor = height(p.x, p.z)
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
        stepMotion(p, height(p.x, p.z), 0)
        result = 'Surfaced'
        break
      }
      case 'camp': {
        if (p.airborne || p.swimming) {
          result = 'Find dry ground'
          break
        }
        let site = campSite(p)
        if (!site) {
          result = 'Find flat, dry ground clear of trunks'
          break
        }
        p.tent = site
        camps.set(key, p.tent)
        writeFileSync(db + '.tmp', JSON.stringify([...camps]), { mode: 0o600 })
        renameSync(db + '.tmp', db)
        result = 'Camp saved'
        break
      }
      case 'drink':
        if (!p.under && !p.airborne && drinkable(p.x, p.z)) {
          p.thirst = 100
          result = 'Drank'
        } else result = 'Too far from water'
        break
      case 'eat': {
        if (p.under || p.airborne) {
          result = 'Out of reach'
          break
        }
        let a = food(p.x, p.z).find(
          (i) => i.d < 3 && (!p.eaten[i.id] || now - p.eaten[i.id] > 120000),
        )
        if (a) {
          p.eaten[a.id] = now
          p.hunger = 100
          result = 'Ate'
        } else result = 'No food in reach'
        break
      }
      case 'say':
        p.say = { id: randomUUID(), when: now, text: clean(d.text, 200) }
        result = 'Spoke'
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
  people.set(p.id, p)
  const { id, name, x, z, yaw, tent, hunger, thirst } = p
  const floor = height(x, z)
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
      y: p.y,
      swimming: p.swimming,
      airborne: p.airborne,
      under: p.under,
      airSeconds: p.air,
      depth: Math.max(0, -p.y - eye),
      // Deepest the visitor can go here: the lake or creek bed. Zero on land.
      floorDepth: Math.max(0, -floor - eye),
      atBottom: !!p.under && p.y <= floor + 1e-6,
    },
    senses: senses(x, z),
    terrain: biome(x, z),
    elevation: 1840 + Math.max(0, height(x, z)),
    canDrink: !p.airborne && !p.under && drinkable(x, z),
    canPitch: !p.airborne && !p.swimming && !!campSite(p),
    food: food(x, z)
      .filter((a) => !p.eaten[a.id] || now - p.eaten[a.id] > 120000)
      .slice(0, 4),
    lookouts: points,
    others: present().filter((o) => o.id !== id),
  }
}
const files = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/style.css': 'style.css',
  '/farwater.js': 'farwater.js',
  '/three-license.txt': 'three-license.txt',
}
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
    if (req.url === '/trail/info') return send({ farwater: true })
    if (req.method === 'POST') {
      if (
        req.headers.origin &&
        req.headers.origin !== 'http://' + req.headers.host
      )
        return send({}, 403)
      if (!req.headers['content-type']?.startsWith('application/json'))
        return send({}, 415)
      let input = ''
      for await (let buf of req) {
        input += buf
        if (input.length > 4096) return send({}, 413)
      }
      let d = JSON.parse(input)
      if (req.url === '/trail/sync') return send(human(d))
      if (
        req.url === '/trail/agent' &&
        ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(
          req.socket.remoteAddress,
        ) &&
        !req.headers.origin
      )
        return send(agent(d))
    }
    if (!Object.hasOwn(files, req.url)) return send({}, 404)
    const f = files[req.url]
    res.writeHead(200, {
      'Content-Type':
        {
          js: 'text/javascript',
          css: 'text/css',
          html: 'text/html',
          txt: 'text/plain',
        }[f.split('.')[1]] + '; charset=utf-8',
    })
    res.end(readFileSync(new URL('./dist/' + f, import.meta.url)))
  } catch (e) {
    send({ error: e.message }, 400)
  }
})
server.listen(port, host, () =>
  console.log('Farwater ready at http://' + host + ':' + server.address().port),
)
