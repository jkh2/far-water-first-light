import * as T from 'three'
import { uniforms as U, common } from './light.js'
import { torchHeat, hand } from './carry.js'
import { heatOf, fireplaces, reachOf } from './hearth.js'
import { seep, halo } from './glow.js'
import { crackle, placeSound } from './sound.js'

const plane = new T.PlaneGeometry(1.6, 1.7).translate(0, 0.85, 0)
const upright = `
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`
function flames(heat, seed, size = 1) {
  return new T.ShaderMaterial({
    uniforms: { ...U, heat, seed: { value: seed }, size: { value: size } },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float heat,size;varying vec2 v;void main(){v=uv;${upright}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:
      common +
      `uniform float heat,seed;varying vec2 v;
 void main(){
  float y=v.y,x=(v.x-.5)*2.;
  // Two layers of noise rising at different speeds tear the edges into tongues.
  float a=cloud(vec2(x*.05+seed,y*.055-time*.085)),b=cloud(vec2(x*.13-seed,y*.12-time*.21));
  x+=(a-.5)*1.5*y+(b-.5)*.5*y;
  float body=(1.-pow(y,.72))*.74*(1.-.35*pow(1.-y,6.));
  // The tongues die away before the top, or the picture's edge cuts them square.
  float f=smoothstep(0.,.3,body-abs(x)+(b-.45)*.55*y*(1.-y*y*y));
  f*=smoothstep(0.,.05,y)*(1.-smoothstep(.8,.98,y))*(1.-smoothstep(.8,1.,abs(v.x-.5)*2.));
  float core=smoothstep(.12,.6,body-abs(x)*1.25);
  vec3 c=mix(vec3(.95,.2,.03),vec3(1.,.55,.13),f)+core*vec3(.35,.45,.28);
  gl_FragColor=vec4(c*f*(.55+.5*heat),1.);
 }`,
  })
}
function sparks(heat, size = 1) {
  const n = size < 1 ? 9 : 34,
    g = new T.BufferGeometry(),
    s = new Float32Array(n * 3)
  for (let i = 0; i < s.length; i++) s[i] = (Math.sin(i * 127.1) * 43758.5453) % 1
  g.setAttribute('position', new T.BufferAttribute(s, 3))
  const m = new T.ShaderMaterial({
    uniforms: { time: U.time, heat, size: { value: size } },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,
    fragmentShader: `varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}`,
  })
  const points = new T.Points(g, m)
  points.frustumCulled = false
  return points
}

// Everything lit in view: flames, the light they throw, and the sound of them.
export function hearths(scene) {
  const lit = new Map(),
    lamps = [0, 1].map(() => {
      const l = new T.PointLight(0xff8b3d, 0, 20, 1.6)
      scene.add(l)
      return l
    })
  let voice = null,
    loud = () => 1
  function make(a, size = 1) {
    const heat = { value: 0 },
      group = new T.Group()
    group.position.set(a.x, a.y + 0.1, a.z)
    for (let i = 0; i < 2; i++) {
      const m = new T.Mesh(plane, flames(heat, 0.37 + i * 0.41, size))
      m.frustumCulled = false
      m.renderOrder = 3
      m.scale.setScalar(1)
      group.add(m)
    }
    group.add(sparks(heat, size))
    const mat = halo(0xff8a3a),
      aura = new T.Sprite(mat)
    aura.position.y = 0.6
    aura.scale.setScalar(6.5)
    aura.renderOrder = 3
    group.add(aura)
    // A fire is meant to be found, so its light carries farther than a lamp's.
    seep(group, 0, 1.4, 0, 10, () => heat.value * Math.max(U.night.value, U.dusk.value * 0.8), 2.6)
    scene.add(group)
    return { group, heat, mat, a }
  }
  // A torch is a small fire on a stick, and goes where its bearer goes.
  function brand(id) {
    const f = make({ id, x: 0, y: 0, z: 0 }, 0.27),
      stick = new T.Mesh(new T.CylinderGeometry(0.02, 0.026, 0.62, 7), new T.MeshStandardMaterial({ color: 0x5b3621, roughness: 0.9 }))
    f.group.scale.setScalar(0.34)
    stick.scale.setScalar(1 / 0.34)
    stick.position.y = -0.8
    f.group.add(stick)
    return Object.assign(f, { torch: true })
  }
  function drop(id) {
    const f = lit.get(id)
    scene.remove(f.group)
    f.group.traverse((o) => {
      if (o.geometry !== plane) o.geometry?.dispose?.()
      o.material?.dispose?.()
    })
    lit.delete(id)
  }
  return {
    listen(audio, how = () => 1) {
      voice ??= crackle(audio)
      loud = how
    },
    draw(pieces, fires, me, now, t, people = []) {
      const here = new Set()
      for (const a of fireplaces(pieces)) {
        const h = heatOf(fires.get(a.id), now)
        if (h <= 0) continue
        here.add(a.id)
        if (!lit.has(a.id)) lit.set(a.id, make(a))
        const f = lit.get(a.id)
        // Grow and sink gently, and never hold quite still.
        f.heat.value += (h - f.heat.value) * 0.04
        f.far = Math.hypot(a.x - me.x, a.z - me.z)
        f.reach = reachOf(fires.get(a.id), now)
        f.flicker = f.heat.value * (0.86 + 0.09 * Math.sin(t * 9.1 + a.x) + 0.07 * Math.sin(t * 15.7 + a.z) + 0.05 * Math.sin(t * 27.3))
        const dark = Math.max(U.night.value, U.dusk.value * 0.8, 0.16)
        f.mat.opacity = 0.42 * f.flicker * dark
      }
      for (const p of people) {
        if (p.light !== 'torch') continue
        const id = 'torch:' + p.id,
          at = hand(p, 1.5)
        here.add(id)
        if (!lit.has(id)) lit.set(id, brand(id))
        const f = lit.get(id),
          h = p.lightUntil ? torchHeat(p.lightUntil, now) : 1
        f.heat.value = h
        Object.assign(f.a, { x: at.x, y: at.y - 0.45, z: at.z })
        f.group.position.set(at.x, at.y, at.z)
        f.far = Math.hypot(at.x - me.x, at.z - me.z)
        f.reach = 6 + 7 * h
        f.flicker = 0.62 * h * (0.84 + 0.1 * Math.sin(t * 11.3 + at.x * 0.1) + 0.09 * Math.sin(t * 19.1) + 0.06 * Math.sin(t * 31.7))
        f.mat.opacity = 0.3 * f.flicker * Math.max(U.night.value, U.dusk.value * 0.8, 0.16)
      }
      for (const id of [...lit.keys()]) if (!here.has(id)) drop(id)
      const near = [...lit.values()].sort((p, q) => p.far - q.far)
      const dark = Math.max(U.night.value, U.dusk.value * 0.8, 0.12)
      U.fires.value.forEach((v, i) => {
        const f = near[i]
        if (f) {
          v.set(f.a.x, f.a.y + 0.55, f.a.z, f.flicker * dark)
          U.reaches.value[i] = f.reach
        }
        else v.set(0, -999, 0, 0)
      })
      lamps.forEach((l, i) => {
        const f = near[i]
        l.intensity = f ? 17 * f.flicker * dark : 0
        if (f) {
          l.position.set(f.a.x, f.a.y + 0.85, f.a.z)
          l.distance = f.reach + 1
        }
      })
      const n = near[0]
      if (voice) placeSound(voice, me, n && { x: n.a.x, y: n.a.y, z: n.a.z }, n ? Math.min(1, n.heat.value * 1.2) * loud() : 0)
      return near.length ? Math.floor(t * 12) : 0
    },
  }
}
