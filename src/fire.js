import * as T from 'three'
import { uniforms as U, common } from './light.js'
import { heatOf, fireplaces } from './hearth.js'
import { seep, halo } from './glow.js'
import { crackle, placeSound } from './sound.js'

const plane = new T.PlaneGeometry(1.6, 1.7).translate(0, 0.85, 0)
const upright = `
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`
function flames(heat, seed) {
  return new T.ShaderMaterial({
    uniforms: { ...U, heat, seed: { value: seed } },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float heat;varying vec2 v;void main(){v=uv;${upright}
 vec3 p=c+side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08;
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
  float f=smoothstep(0.,.3,body-abs(x)+(b-.45)*.55*y);
  f*=smoothstep(0.,.05,y);
  float core=smoothstep(.12,.6,body-abs(x)*1.25);
  vec3 c=mix(vec3(.95,.2,.03),vec3(1.,.55,.13),f)+core*vec3(.35,.45,.28);
  gl_FragColor=vec4(c*f*(.55+.5*heat),1.);
 }`,
  })
}
function sparks(heat) {
  const n = 34,
    g = new T.BufferGeometry(),
    s = new Float32Array(n * 3)
  for (let i = 0; i < s.length; i++) s[i] = (Math.sin(i * 127.1) * 43758.5453) % 1
  g.setAttribute('position', new T.BufferAttribute(s, 3))
  const m = new T.ShaderMaterial({
    uniforms: { time: U.time, heat },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float time,heat;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=.35+life*(1.3+2.2*s.z)*(.4+.6*heat);
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=sin(a)*(.1+.34*life);p.z+=cos(a*1.3)*(.1+.34*life);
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
  function make(a) {
    const heat = { value: 0 },
      group = new T.Group()
    group.position.set(a.x, a.y + 0.1, a.z)
    for (let i = 0; i < 2; i++) {
      const m = new T.Mesh(plane, flames(heat, 0.37 + i * 0.41))
      m.frustumCulled = false
      m.renderOrder = 3
      m.scale.setScalar(1)
      group.add(m)
    }
    group.add(sparks(heat))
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
    draw(pieces, fires, me, now, t) {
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
        f.flicker = f.heat.value * (0.86 + 0.09 * Math.sin(t * 9.1 + a.x) + 0.07 * Math.sin(t * 15.7 + a.z) + 0.05 * Math.sin(t * 27.3))
        const dark = Math.max(U.night.value, U.dusk.value * 0.8, 0.16)
        f.mat.opacity = 0.42 * f.flicker * dark
      }
      for (const id of [...lit.keys()]) if (!here.has(id)) drop(id)
      const near = [...lit.values()].sort((p, q) => p.far - q.far)
      const dark = Math.max(U.night.value, U.dusk.value * 0.8, 0.12)
      U.fires.value.forEach((v, i) => {
        const f = near[i]
        if (f) v.set(f.a.x, f.a.y + 0.55, f.a.z, f.flicker * dark)
        else v.set(0, -999, 0, 0)
      })
      lamps.forEach((l, i) => {
        const f = near[i]
        l.intensity = f ? 17 * f.flicker * dark : 0
        if (f) l.position.set(f.a.x, f.a.y + 0.85, f.a.z)
      })
      const n = near[0]
      if (voice) placeSound(voice, me, n && { x: n.a.x, y: n.a.y, z: n.a.z }, n ? Math.min(1, n.heat.value * 1.2) * loud() : 0)
      return near.length ? Math.floor(t * 12) : 0
    },
  }
}
