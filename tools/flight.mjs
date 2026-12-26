// The same flight, every time. Measures how the world draws, so two versions can
// be compared on one computer.
//   node tools/flight.mjs              then open the address it prints
//   node tools/flight.mjs ../other     the same flight over another checkout
// Add to the address:
//   ?run=flight   4.5 km over seven kinds of country, twice (the default)
//   ?run=shore    how many pixels jump when the camera moves 3 cm
//   ?run=leak     whether anything is left behind after flying
//   ?run=film     film the flight, for anyone who can watch it move
//   ?hour=17.25   the hour it starts at. Sunset runs from about 16.5 to 18.5
//   ?view=loch    hold still at one of `views`, for pictures
//   ?near=2       try another near plane
// Results show on the page and here. It builds in memory and adds its own camera,
// so nothing that ships can move you, and your saves at other addresses are safe.
import http from 'node:http'
import path from 'node:path'
import os from 'node:os'
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'
const root = path.resolve(process.argv[2] || '.')
const inject = {
  name: 'flight',
  setup(b) {
    b.onLoad({ filter: /[\\/]src[\\/]view\.js$/ }, async ({ path: p }) => {
      let text = (await readFile(p, 'utf8')).replaceAll('\r\n', '\n')
      const put = (at, code, after) => {
        if (text.split(at).length !== 2) throw Error('view.js has changed: look for ' + JSON.stringify(at) + ' in tools/flight.mjs')
        text = text.replace(at, () => (after ? at + code : code + at))
      }
      put('  const ready = move(dt)\n', '  window.__far.hook?.()\n', true)
      put("const dayKey = 'farwater.dawn.1'\n", "localStorage.setItem('farwater.preferences.1', JSON.stringify({ asked: true, gentle: true, high: true }))\nif (new URLSearchParams(location.search).get('hour')) localStorage.setItem(dayKey, String(Math.round(Date.now() - elapsedAt({ day: 5, hour: Number(new URLSearchParams(location.search).get('hour')) }))))\n", true)
      put('function draw(now) {\n', 'window.__far={me,cam,mirrorCam,renderer,scene,stream,player,U,height,gl};\n')
      put('  skip++\n', '  window.__far.after?.()\n')
      return { contents: text + '\n;(' + pilot + ')()', loader: 'js' }
    })
  },
}
function pilot() {
  const F = window.__far,
    ask = new URLSearchParams(location.search),
    near = Number(ask.get('near')) || null,
    g = F.gl
  const card = g.getExtension('WEBGL_debug_renderer_info')
  const out = document.createElement('pre')
  out.style.cssText = 'position:fixed;z-index:99;left:12px;top:12px;margin:0;padding:10px;background:#07151ee6;color:#ecf2dc;font:13px monospace;white-space:pre-wrap;max-width:60vw'
  const say = (o) => {
    out.textContent += (typeof o === 'string' ? o : JSON.stringify(o, null, 1)) + '\n'
    fetch('/result', { method: 'POST', body: typeof o === 'string' ? o : JSON.stringify(o) })
  }
  const pose = (x, y, z, yaw, pitch) => {
    // The body goes along beneath, well and dry, so the land loads around it.
    Object.assign(F.me, { x, z, y: Math.max(0, F.height(x, z)), vy: 0, landed: 0, airborne: false, health: 100, thirst: 100, hunger: 100 })
    F.U.under.value = 0
    F.player.visible = false
    F.cam.rotation.order = 'YXZ'
    F.cam.position.set(x, y, z)
    F.cam.rotation.set(pitch, yaw, 0)
    if (near && F.cam.near !== near)
      for (const c of [F.cam, F.mirrorCam]) {
        c.near = near
        c.updateProjectionMatrix()
      }
    F.cam.updateMatrixWorld()
  }
  const frames = (n) => new Promise((done) => {
    const next = () => (n-- ? requestAnimationFrame(next) : done())
    next()
  })
  const spread = (list) => {
    const a = [...list].sort((p, q) => p - q),
      at = (f) => (a.length ? +a[Math.floor((a.length - 1) * f)].toFixed(2) : null)
    return { typical: at(0.5), slowest5: at(0.95), slowest1: at(0.99), worst: at(1) }
  }
  const route = [[0, 60, 40], [-117, 90, 129], [-212, 140, -106], [-93, 330, -500], [336, 320, -318], [700, 300, -700], [1300, 300, -1500], [2100, 340, -3000]]
  function flight(seconds) {
    const legs = []
    let whole = 0
    for (let i = 1; i < route.length; i++) {
      const a = route[i - 1],
        b = route[i],
        far = Math.hypot(...a.map((v, k) => v - b[k]))
      legs.push({ from: whole, to: whole + far, a, b })
      whole += far
    }
    F.stream(route[0][0], route[0][2], true)
    const timer = g.getExtension('EXT_disjoint_timer_query_webgl2'),
      waiting = [],
      list = { frame: [], processor: [], graphics: [], draws: [], triangles: [] },
      info = F.renderer.info,
      began = performance.now(),
      auto = info.autoReset
    let last = 0,
      start = 0,
      query = null
    info.autoReset = false
    return new Promise((done) => {
      F.hook = () => {
        const now = performance.now(),
          s = Math.min(0.9999, (now - began) / 1000 / seconds) * whole,
          { from, to, a, b } = legs.find((l) => s < l.to),
          k = (s - from) / (to - from)
        pose(...a.map((v, i) => v + (b[i] - v) * k), Math.atan2(a[0] - b[0], a[2] - b[2]), -0.22)
        if (last) list.frame.push(now - last)
        start = last = now
        info.reset()
        if (timer && waiting.length < 6) g.beginQuery(timer.TIME_ELAPSED_EXT, (query = g.createQuery()))
      }
      F.after = () => {
        const now = performance.now()
        list.processor.push(now - start)
        list.draws.push(info.render.calls)
        list.triangles.push(info.render.triangles)
        if (query) {
          g.endQuery(timer.TIME_ELAPSED_EXT)
          waiting.push(query)
          query = null
        }
        while (waiting.length && g.getQueryParameter(waiting[0], g.QUERY_RESULT_AVAILABLE)) {
          const q = waiting.shift()
          if (!g.getParameter(timer.GPU_DISJOINT_EXT)) list.graphics.push(g.getQueryParameter(q, g.QUERY_RESULT) / 1e6)
          g.deleteQuery(q)
        }
        if (now - began < seconds * 1000) return
        F.hook = F.after = null
        info.autoReset = auto
        done({
          metres: Math.round(whole),
          frames: list.frame.length,
          'frame ms': spread(list.frame),
          'processor ms': spread(list.processor),
          'graphics ms': timer ? spread(list.graphics) : 'this browser cannot say',
          'draw calls': spread(list.draws),
          triangles: spread(list.triangles),
          'frames over 20 ms': list.frame.filter((v) => v > 20).length,
        })
      }
    })
  }
  const land = (x, y, z, yaw, pitch) => {
    F.stream(x, z, true)
    F.hook = () => pose(x, y, z, yaw, pitch)
  }
  // Far out there is no telling what is there, so stand on the first dry ground.
  const far = (x) => {
    for (let i = 0; i < 6000; i++) {
      const X = x + (i % 80) * 9,
        Z = (Math.floor(i / 80) - 25) * 9,
        h = F.height(X, Z)
      if (h > 4 && h < 60) return [X, h + 1.7, Z, 0.5, -0.12]
    }
  }
  const views = {
    high: [-60, 300, 60, 0.4, -0.35],
    shore: [60, 160, 60, 0.5, -0.5],
    loch: [-300, 260, 500, 0.5, -0.4],
    edge: [1500, 420, -1500, 0.6, -0.12],
    '7km': far(7000),
    '100km': far(1e5),
    '1000km': far(1e6),
    '9656km': far(9656000),
  }
  const pixels = () => new Promise((done) => {
    F.after = () => {
      const b = new Uint8Array(g.drawingBufferWidth * g.drawingBufferHeight * 4)
      g.readPixels(0, 0, g.drawingBufferWidth, g.drawingBufferHeight, g.RGBA, g.UNSIGNED_BYTE, b)
      F.after = null
      done(b)
    }
  })
  async function shimmer([x, y, z, yaw, pitch]) {
    F.stream(x, z, true)
    const counts = []
    let before
    for (let i = 0; i < 9; i++) {
      F.hook = () => {
        pose(x + i * 0.03, y, z, yaw, pitch)
        // Hold the ripples still, so only the land and shore can change.
        F.U.time.value = 5
      }
      await frames(2)
      const now = await pixels()
      if (before) {
        let n = 0
        for (let k = 0; k < now.length; k += 4)
          if (Math.abs(now[k] - before[k]) + Math.abs(now[k + 1] - before[k + 1]) + Math.abs(now[k + 2] - before[k + 2]) > 60) n++
        counts.push(n)
      }
      before = now
    }
    return counts
  }
  async function start() {
    while (document.querySelector('#load').style.display !== 'none') await frames(5)
    const hide = document.createElement('style')
    hide.textContent = '#ui,#choice{display:none!important}'
    document.head.append(hide)
    const view = views[ask.get('view')]
    if (view) return land(...view)
    document.body.append(out)
    say((card ? g.getParameter(card.UNMASKED_RENDERER_WEBGL) : 'Unknown graphics card') + ' at ' + g.drawingBufferWidth + ' x ' + g.drawingBufferHeight + (near ? ', near plane ' + near : ''))
    const run = ask.get('run') || 'flight',
      seconds = Number(ask.get('seconds')) || (run === 'leak' ? 10 : 40)
    if (run === 'shore') for (const n of ['high', 'shore', 'loch']) say(n + ': ' + (await shimmer(views[n])).join(' ') + ' pixels jumped')
    else if (run === 'film') {
      out.remove()
      const film = new MediaRecorder(F.renderer.domElement.captureStream(60), { mimeType: 'video/webm;codecs=vp9', videoBitsPerSecond: 16e6 }),
        parts = []
      film.ondataavailable = (e) => parts.push(e.data)
      const ended = new Promise((done) => (film.onstop = done))
      film.start(1000)
      const result = await flight(seconds)
      film.stop()
      await ended
      await fetch('/film', { method: 'POST', body: new Blob(parts) })
      say(result)
    } else
      for (let i = 0; i < (run === 'leak' ? 3 : 2); i++) {
        const result = await flight(seconds)
        if (run !== 'leak') say(result)
        else {
          await new Promise((r) => setTimeout(r, 2500))
          say('shapes held after flight ' + (i + 1) + ': ' + F.renderer.info.memory.geometries)
        }
      }
    say('Done')
    window.__flown = true
  }
  start()
}
const made = await build({ entryPoints: [path.join(root, 'src/view.js')], bundle: true, format: 'iife', minify: true, write: false, plugins: [inject] })
const kinds = { js: 'text/javascript; charset=utf-8', html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav' }
const server = http.createServer(async (req, res) => {
  const name = new URL(req.url, 'http://x').pathname
  if (name === '/result' && req.method === 'POST') {
    let text = ''
    for await (const part of req) text += part
    console.log(text)
    return res.end()
  }
  if (name === '/film' && req.method === 'POST') {
    const parts = []
    for await (const part of req) parts.push(part)
    const file = path.join(os.tmpdir(), 'farwater-flight-' + Date.now() + '.webm')
    await writeFile(file, Buffer.concat(parts))
    console.log('Film saved: ' + file)
    return res.end()
  }
  const type = { 'Content-Type': kinds[name.split('.').pop()] || kinds.html, 'Cache-Control': 'no-store' }
  if (name === '/farwater.js') return res.writeHead(200, type).end(made.outputFiles[0].contents)
  const where = name === '/' ? 'src/index.html' : /^\/(style\.css|player\.html)$/.test(name) ? 'src' + name : /^\/sounds\/[a-z0-9-]+\.[a-z0-9]+$/.test(name) ? 'src' + name : null
  try {
    if (!where) throw Error()
    const body = await readFile(path.join(root, where))
    res.writeHead(200, type).end(body)
  } catch {
    res.writeHead(404).end()
  }
})
server.listen(Number(process.env.PORT) || 0, '127.0.0.1', () => console.log('Open http://127.0.0.1:' + server.address().port + '/'))
