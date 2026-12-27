// Each Home should keep its own profile file. Nothing here starts a model.
import fs from 'node:fs'
import { randomUUID } from 'node:crypto'
const [name, action = 'look', ...values] = process.argv.slice(2)
if (!name)
  throw Error(
    'Usage: node explore.mjs NAME join|look|walk|sit|stand|crouch|jump|dive|surface|camp|preview|build|undo|remove|door|light|body|gentle|hardy|say|voice|follow|dog|pet|toss|snack|send|raft|board|paddle|ashore|drink|eat|tend|radio|forget|leave [arguments]',
  )
const file =
  process.env.FARWATER_PROFILE ||
  '.explorer-' + encodeURIComponent(name) + '.json'
if (!fs.existsSync(file))
  fs.writeFileSync(file, JSON.stringify({ key: randomUUID() }), {
    flag: 'wx',
    mode: 0o600,
  })
const { key } = JSON.parse(fs.readFileSync(file, 'utf8'))
const body = { key, name, action }
if (action === 'walk' || action === 'paddle') {
  body.east = Number(values[0])
  body.north = Number(values[1])
}
if (action === 'preview' || action === 'build') {
  const [kind, x, z, side = 'north'] = values
  body.piece = {
    kind,
    x: Number(x),
    z: Number(z),
    side: ['north', 'east', 'south', 'west'].indexOf(side),
    ...(kind === 'sign' && { text: values.slice(4).join(' ') }),
  }
}
if (action === 'undo') body.undoId = values[0]
if (action === 'body') body.body = values[0]
if (action === 'light') body.light = values[0] || 'flashlight'
if (action === 'remove') body.remove = values[0]
if (action === 'say') body.text = values.join(' ')
if (action === 'send') body.job = values.join(' ')
if (action === 'dog') body.dog = values.join(' ')
if (action === 'follow') body.who = values.join(' ')
if (action === 'radio') {
  if (['off', 'next'].includes(values[0])) body.tune = values[0]
  else Object.assign(body, { link: values[0], words: values.slice(1).join(' ') })
}
if (action === 'voice') body.voice = values.join(' ')
const result = await fetch(
  'http://127.0.0.1:' + (process.env.PORT || 8787) + '/trail/agent',
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  },
)
console.log(JSON.stringify(await result.json(), null, 2))
if (!result.ok) process.exitCode = 1
