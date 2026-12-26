import { ridgeLight } from './atmosphere.js'
import { localForest, fallingBranches } from './canopy.js'
import { layers, streamMeadow, span } from './meadow.js'
import * as T from 'three'
import { clamp, height } from './land.js'
import { relief } from './relief.js'
import { farHills } from './horizon.js'
import { ground, common, uniforms } from './light.js'
import { rand, forest, stand, crown, tileSize, grassDensity } from './forest.js'
import { felled } from './contact.js'
import { boulders, taken, showing } from './stones.js'
// Needle sprays are drawn once and shared by all firs.
function fir() {
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 768
  const c = canvas.getContext('2d', { willReadFrequently: true }),
    r = rand(14, 20)
  c.fillStyle = '#635046'
  c.beginPath()
  c.moveTo(186, 768)
  c.lineTo(192, 6)
  c.lineTo(199, 768)
  c.fill()
  function bough(x, y, len, angle, w, depth, hue) {
    const dx = Math.cos(angle) * len,
      dy = Math.sin(angle) * len
    c.lineWidth = w
    c.strokeStyle = 'rgb(' + hue * 0.65 + ',' + hue + ',' + hue * 0.77 + ')'
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x + dx, y + dy)
    c.stroke()
    if (!depth) return
    for (let i = 0; i < 11; i++) {
      let a = r() * 0.94
      bough(
        x + dx * a,
        y + dy * a,
        len * (0.12 + r() * 0.25) * (1.15 - a * 0.8),
        angle + (i % 2 ? 1 : -1) * (0.25 + r() * 0.81),
        w * 0.52,
        depth - 1,
        hue * (0.8 + r() * 0.5),
      )
    }
  }
  for (let i = 0; i < 210; i++) {
    let a = i / 210,
      y = 16 + 652 * a,
      dir = i % 2 ? -1 : 1,
      l = (9 + 145 * Math.pow(a, 0.79)) * (0.36 + 0.8 * r()),
      angle = r() * 0.55 + 0.3 * a - 0.25
    bough(
      192,
      y,
      l,
      dir < 0 ? Math.PI - angle : angle,
      3.25 + r() * 3,
      2,
      75 + 75 * r() + 40 * (1 - a),
    )
  }
  let map = new T.CanvasTexture(canvas)
  map.colorSpace = T.NoColorSpace
  return map
}
const pine = new T.ShaderMaterial({
  uniforms: { ...uniforms, tree: { value: fir() } },
  side: T.DoubleSide,
  vertexShader: ridgeLight + `varying vec2 v;varying vec3 wp;varying float k,shadow; attribute float shade;
 void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;k=shade;shadow=sunBehindRidge(wp);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
  fragmentShader:
    common +
    `varying vec2 v;varying vec3 wp;varying float k,shadow;uniform sampler2D tree;uniform float detailedFirs;
 void main(){vec4 a=texture2D(tree,v);float closeFir=cameraPosition.y<0.?0.:detailedFirs*(1.-smoothstep(10.,25.,distance(cameraPosition.xz,wp.xz)));
 float core=smoothstep(.07,.30,abs(v.x-.5));
 if(a.a<.32+(.38+.31*core)*closeFir||distance(cameraPosition,wp)<.55)discard;
 vec3 c=mix(vec3(.060,.155,.148),vec3(.225,.313,.132),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.12,.097,.039)*smoothstep(.52,1.,v.x)*v.y*k;
 c*=.76+.37*v.y+.12*cloud(wp.xz*.1+wp.y*.044);
 if(v.y<.12)c=vec3(.24,.17,.12);
 c*=mix(vec3(1.),vec3(.63,.76,.91),shadow);
 gl_FragColor=vec4(mist(c,wp),1.);}`,
})
// The needles can fade near the camera, but bark remains visible at arm’s length.
const bark = new T.ShaderMaterial({
  uniforms,
  vertexShader: `varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,
  fragmentShader:
    common +
    `
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.104);
    float ridges=cloud(p*vec2(3.,1.2)+.048*cloud(p*.72));
    float notch=1.-smoothstep(.016,.093,abs(ridges-.39));
    float fleck=cloud(p*vec2(6.,8.));
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.092,.066,.048),vec3(.375,.291,.21),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*(.81+.72*fleck-.51*notch)*grainLight*light,wp),1.);
  }`,
})
const object = new T.Object3D()
function instances(g, mat, rows) {
  // Batch the entire stand as one indexed mesh. Some software drivers emulate each instance with a separate draw.
  if (mat === pine) {
    const pos = [],
      tex = [],
      sh = [],
      idx = []
    for (let [x, y, z, w, h, d, a, k] of rows) {
      let dx = Math.cos(a) * w * 0.5,
        dz = -Math.sin(a) * w * 0.5,
        q = pos.length / 3
      pos.push(
        x - dx,
        y,
        z - dz,
        x + dx,
        y,
        z + dz,
        x + dx,
        y + h,
        z + dz,
        x - dx,
        y + h,
        z - dz,
      )
      tex.push(0, 0, 1, 0, 1, 1, 0, 1)
      sh.push(k, k, k, k)
      idx.push(q, q + 1, q + 2, q, q + 2, q + 3)
    }
    g.dispose()
    let b = new T.BufferGeometry()
    for (let [name, data, item] of [
      ['position', pos, 3],
      ['uv', tex, 2],
      ['shade', sh, 1],
    ])
      b.setAttribute(name, new T.Float32BufferAttribute(data, item))
    b.setIndex(idx)
    return new T.Mesh(b, mat)
  }

  const mesh = new T.InstancedMesh(g, mat, rows.length)
  if (mat === rock) mesh.layers.set(1)
  rows.forEach(([x, y, z, w, h, d, a, k], i) => {
    object.position.set(x, y, z)
    object.rotation.set(0, a, 0)
    object.scale.set(w, h, d)
    object.updateMatrix()
    mesh.setMatrixAt(i, object.matrix)
  })

  mesh.computeBoundingSphere()
  return mesh
}
// Shore stones must share the fog and light of the bank behind them.
const rock = new T.ShaderMaterial({
  uniforms,
  vertexShader: ridgeLight + `
  varying vec3 wp;
  varying float shadow;
  void main(){
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    shadow=sunBehindRidge(wp);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,
  fragmentShader: common + `
  varying vec3 wp;
  varying float shadow;
  void main(){
    vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
    vec2 uv=wp.xz+wp.y*vec2(.57,-.79);
    float l=max(0.,dot(n,mix(sun,moon,night)))*(1.-shadow);
    float fleck=cloud(uv*.52)+.22*grit(uv*.13);
    vec3 base=mix(vec3(.21,.20,.19),vec3(.51,.47,.42),fleck);
    base*=mix(.57,1.,smoothstep(.0,.36,wp.y));
    vec3 col=base*(vec3(.6,.67,.76)+vec3(1.08,.82,.55)*l);
    gl_FragColor=vec4(mist(col,wp),1.);
  }`,
})
const cutWood = new T.MeshLambertMaterial({ color: 0xc9a56b })
const shadow = new T.MeshBasicMaterial({
  color: 0x1a190f,
  transparent: true,
  opacity: 0.28,
  depthWrite: false,
})
// One whole fir on its own, standing at the origin, so that it can go over.
function silhouettes(t,x,y,z) {
  const {spread,skirt,turn}=crown(t)
  const h=t.size*(1-skirt)/.875
  return [0,1].map(i=>[x,y+t.size-h,z,t.size*spread*2.5,h,t.size,turn+i*Math.PI*.5,t.shade])
}
export function loneFir(tree) {
  const {size,angle,radius}=tree
  const g = new T.Group()
  g.add(
    instances(new T.CylinderGeometry(0.055, 1.05, 0.989, 10, 1, true).translate(0, 0.4945, 0), bark, [[0, 0, 0, radius, size, radius, angle]]),
    instances(new T.PlaneGeometry(1, 1).translate(0, 0.5, 0), pine, silhouettes(tree,0,0,0)),
  )
  if (!low) g.add(fallingBranches(tree))
  for (const m of g.children) m.frustumCulled = false
  return g
}
export function dispose(group) {
  group.traverse((o) => {
    o.geometry?.dispose()
    if (o.isInstancedMesh) o.dispose()
  })
  group.removeFromParent()
}
let low = false
function chunk(i, j, l) {
  let n = (low ? [32, 20, 12, 8, 4] : [64, 32, 20, 12, 6])[l],
    step = tileSize / n,
    x0 = i * tileSize,
    z0 = j * tileSize
  let group = new T.Group(),
    g = new T.BufferGeometry(),
    pos = [],
    indices = [],
    cover = []
  const { ys, normals } = relief(x0, z0, step, n)
  for (let b = 0; b <= n; b++)
    for (let a = 0; a <= n; a++) {
      let x = x0 + a * step,
        z = z0 + b * step,
        y = ys[b * (n + 1) + a]
      pos.push(x, y, z)
      cover.push(forest(x, z))
      if (a < n && b < n) {
        let m = b * (n + 1) + a
        indices.push(m, m + n + 1, m + 1, m + 1, m + n + 1, m + n + 2)
      }
    }
  // Skirts mask the edges between resolutions.
  for (let side of [
    (k) => k,
    (k) => n * (n + 1) + k,
    (k) => k * (n + 1),
    (k) => k * (n + 1) + n,
  ]) {
    for (let k = 0; k <= n; k++) {
      let p = side(k),
        q = pos.length / 3
      pos.push(
        pos[3 * p],
        pos[3 * p + 1] - [0.55, 1.8, 6, 21, 35][l],
        pos[3 * p + 2],
      )
      cover.push(cover[p])
      normals.push(normals[3 * p], normals[3 * p + 1], normals[3 * p + 2])
      if (k) indices.push(side(k - 1), q - 1, p, p, q - 1, q)
    }
  }
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('cover', new T.Float32BufferAttribute(cover, 1))
  g.setIndex(indices)
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  group.add(new T.Mesh(g, ground))
  if (l > 2) return group
  const trees = [],
    rocks = [],
    trunks = [],
    stumps = [],
    r = rand(i + 658, j)
  for (const tree of stand(
    i,
    j,
    r,
    l === 2 ? 250 : 395,
  )) {
    const { id, x, y, z, size, angle, radius } = tree
    if (felled.has(id)) {
      if (l < 2) stumps.push([x, y, z, radius * 1.15, 1, radius * 1.15, angle])
      continue
    }
    trees.push(...silhouettes(tree,x,y,z))
    if (l === 0) trunks.push([x, y, z, radius, size, radius, angle])
  }
  if (trunks.length)
    group.add(
      instances(
        new T.CylinderGeometry(0.055, 1.05, 0.989, 10, 1, true).translate(
          0,
          0.4945,
          0,
        ),
        bark,
        trunks,
      ),
    )
  if (stumps.length)
    group.add(
      instances(new T.CylinderGeometry(0.86, 1.12, 0.98, 10, 1, true).translate(0, 0.49, 0), bark, stumps),
      instances(new T.CylinderGeometry(0.86, 0.86, 0.02, 10).translate(0, 0.98, 0), cutWood, stumps),
    )
  if (trees.length)
    group.add(
      instances(new T.PlaneGeometry(1, 1).translate(0, 0.5, 0), pine, trees),
    )
  if (l < 2) {
    for (const s of boulders(i, j, r, low ? 36 : 140))
      if (!taken.has(s.id)) rocks.push([s.x, s.y, s.z, s.w, s.tall, s.deep, s.turn])
    if (rocks.length)
      group.add(instances(new T.DodecahedronGeometry(1, 0), rock, rocks))
  }
  return group
}
const grassMat = new T.ShaderMaterial({
  uniforms,
  side: T.DoubleSide,
  vertexShader: `attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
  fragmentShader:
    common +
    `varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint*underTrees(wp),wp),1.);}`,
})
function field({ i: cx, j: cz, layer }) {
  const x0 = cx * span,
    z0 = cz * span,
    opts = layers[layer]
  const roots = []
  let anchorX, anchorY, anchorZ, limit
  let p = [],
    c = [],
    u = [],
    r = rand(cx * 2 + layer, cz + 367),
    g = new T.BufferGeometry()
  function vertex(x, y, z, col, k) {
    p.push(x, y, z)
    c.push(...col)
    u.push(limit, k)
    roots.push(anchorX, anchorY, anchorZ)
  }
  for (let i = 0; i < (low ? opts.light : opts.count); i++) {
    let x = x0 + r() * span,
      z = z0 + r() * span,
      y = height(x, z),
      dens = grassDensity(x, z)
    if (y < 0.75 || y > 85 || dens < 0.19) continue
    anchorX = x
    anchorZ = z
    anchorY = y - 0.13
    limit = opts.radius * (0.8 + 0.2 * r())
    let f = forest(x, z),
      s = (0.23 + r() * 0.58) * (0.25 + dens),
      light = r() * 0.29 + 0.6,
      green = clamp(1.46 - f)
    let a = [0.27 * green, 0.29, 0.08],
      b = [
        (0.43 + 0.29 * dens) * green * light,
        (0.52 + 0.26 * dens) * light,
        0.16 + 0.15 * dens,
      ]
    let flower = r() < 0.15,
      shade = r(),
      col =
        shade < 0.4
          ? [0.86, 0.67, 1]
          : shade < 0.69
            ? [1, 0.78, 0.18]
            : [1, 0.98, 0.86]
    for (let k = 0; k < 6; k++) {
      let X = x + r() * 0.58 - 0.29,
        Z = z + r() * 0.58 - 0.29,
        H = s * (0.31 + r() * 0.83),
        ang = r() * 6.28,
        w = 0.012 + r() * 0.018,
        dx = Math.sin(ang) * w,
        dz = Math.cos(ang) * w
      vertex(X - dx, y - 0.12, Z - dz, a, 0)
      vertex(X + dx, y - 0.12, Z + dz, a, 0)
      vertex(X + dz * 6, y + H, Z - dx * 6, b, 1)
      if (flower && k === 1) {
        for (let t = 0; t < 5; t++) {
          let A = t * 1.256,
            B = A + 1.05,
            D = 0.06
          vertex(X + dz * 6, y + H, Z - dx * 6, [1, 0.68, 0.1], 1)
          vertex(
            X + dz * 6 + D * Math.cos(A),
            y + H + 0.044,
            Z - dx * 6 + D * Math.sin(A),
            col,
            1,
          )
          vertex(
            X + dz * 6 + D * Math.cos(B),
            y + H + 0.029,
            Z - dx * 6 + D * Math.sin(B),
            col,
            1,
          )
        }
      }
    }
  }
  for (let [name, data, size] of [
    ['position', p, 3],
    ['root', roots, 3],
    ['color', c, 3],
    ['uv', u, 2],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, size))
  let m = new T.Mesh(g, grassMat)
  m.layers.set(1)
  m.userData.patch = {
    x: x0 + span / 2,
    z: z0 + span / 2,
    radius: opts.radius + span * 0.71 + 5,
  }
  return m
}
export function world(scene, light = false) {
  low = light
  showing(low ? 36 : 140)
  const chunks = new Map()
  const overhead = localForest(scene,low)
  let dirty = true
  const patches = new Set()
  const hills = farHills(scene, (i, j) => chunks.has(i + ',' + j))
  const grass = streamMeadow((opts) => {
    let m = field(opts)
    scene.add(m)
    patches.add(m)
    return m
  }, m => { patches.delete(m); dispose(m) })
  let old = '',
    queue = []
  const stream = (x, z, init = false) => {
    overhead(x,z,dirty)
    dirty=false
    let a = Math.floor(x / 96),
      b = Math.floor(z / 96)
    if (old !== a + ',' + b) {
      old = a + ',' + b
      queue = []
      for (let i = -10; i <= 10; i++)
        for (let j = -10; j <= 10; j++) {
          let d = Math.hypot(i, j)
          if (d > 10.4) continue
          let l = d < 2 ? 0 : d < 3 ? 1 : d < 4.5 ? 2 : d < 8 ? 3 : 4,
            key = a + i + ',' + (b + j)
          if (chunks.get(key)?.l !== l)
            queue.push({ i: a + i, j: b + j, key, l, d })
        }
      queue.sort((x, y) => y.d - x.d)
      for (let [key, t] of chunks)
        if (Math.hypot(t.i - a, t.j - b) > 10.5) {
          dispose(t.obj)
          chunks.delete(key)
          hills.touch(t.i, t.j)
        }
    }
    let start = performance.now()
    while (queue.length && (init || performance.now() - start < 5)) {
      let t = queue.pop(),
        prev = chunks.get(t.key)
      if (prev) dispose(prev.obj)
      t.obj = chunk(t.i, t.j, t.l)
      scene.add(t.obj)
      chunks.set(t.key, t)
      if (!prev) hills.touch(t.i, t.j)
    }
    const settled = hills.draw(x, z, init)
    return grass(x, z, init) && settled && !queue.length
  }
  // Something was cut down or carried off: draw that tile again.
  stream.touch = (i, j) => {
    dirty=true
    const t = chunks.get(i + ',' + j)
    if (t && t.l < 3 && !queue.some((q) => q.key === t.key)) queue.push({ ...t })
  }
  stream.frame = camera => {
    overhead.frame(camera)
    for (const patch of patches) {
      const { x, z, radius } = patch.userData.patch
      patch.visible = (x-camera.position.x)**2 + (z-camera.position.z)**2 < radius*radius
    }
  }
  return stream
}
