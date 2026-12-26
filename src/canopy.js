// Close firs use one shared set of radial branches, batched into a single
// draw. The same shape can be carried by a moving hinge when the fir falls.
import * as T from 'three'
import { common, uniforms } from './light.js'
import { crown, rand } from './forest.js'
import { trunksNear } from './contact.js'

function needles() {
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 512
  const ctx = canvas.getContext('2d'), next = rand(88, 17)
  ctx.lineCap = 'round'
  function sprig(x, y, len, angle, depth, brightness) {
    const dx = Math.sin(angle) * len, dy = -Math.cos(angle) * len
    const g = Math.round(brightness)
    ctx.strokeStyle = depth === 3 ? '#63513b' : 'rgb('+ Math.round(g*.66) +','+g+','+Math.round(g*.64)+')'
    ctx.lineWidth = [1.04,1.85,3.1,6][depth]
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x+dx, y+dy)
    ctx.stroke()
    if (!depth) return
    const count = [0,14,17,44][depth]
    for (let i = 0; i < count; i++) {
      const a = .055 + .94 * (i + next()) / count
      const phi = angle + (i%2 ? -1 : 1) * (.54 + .71*next())
      const reach = Math.max(7, len*(.24+.19*next())*(1-.85*a))
      sprig(x+dx*a, y+dy*a, reach, phi, depth-1, 64+next()*78+52*a)
    }
  }
  sprig(192,511,449,0,3,100)
  return new T.CanvasTexture(canvas)
}

function branches() {
  const next=rand(109,13), points=[], uv=[], indices=[]
  // Inclined, folded sprays, with a central rib that catches low sun.
  for (let i=0; i<67; i++) {
    const h=(i+next()*.68)/67
    const azimuth=i*2.39996+next()*.42, x=Math.cos(azimuth), z=Math.sin(azimuth)
    const len=(.68+.41*next())*Math.pow(1-h,.74)
    const droop=(.15+next()*.37-.63*h)*len
    const start=points.length/3
    for (let j=0;j<2;j++) for(let k=-1;k<=1;k++) {
      const cross=k*len*(.39-.078*j)
      points.push(x*len*j-z*cross,h-(droop*j+.245*Math.abs(cross))*.25,z*len*j+x*cross)
      uv.push(.5+.5*k,j)
    }
    for(let k=start;k<start+2;k++) indices.push(k,k+1,k+3,k+3,k+1,k+4)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  return g
}
const material = new T.ShaderMaterial({
  uniforms:{...uniforms, sprayMap:{value:needles()}},
  side:T.DoubleSide,
  vertexShader:`
  varying vec2 v;varying vec3 wp;varying vec3 tint;varying float reach;
  uniform vec3 sun; uniform float time;
  void main(){
    mat4 m=modelMatrix*instanceMatrix;
    vec3 center=m[3].xyz;
    v=uv;
    wp=(m*vec4(position,1.)).xyz;
    vec3 outward=normalize(mat3(m)*vec3(position.x,.022,position.z));
    float facing=max(0.,dot(outward,sun));
    float hue=instanceColor.r;
    float top=clamp(position.y,0.,1.);
    float lit=.64+.62*facing+.38*top;
    tint=mix(vec3(.091,.198,.154),vec3(.254,.369,.137),hue)*lit;
    reach=distance(center.xz,cameraPosition.xz);
    wp.x+=.048*v.y*top*sin(.94*time+center.z*.21+wp.y*.7);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,
  fragmentShader: common+`
  varying vec2 v;varying vec3 wp,tint;varying float reach;
  uniform sampler2D sprayMap;
  void main(){
    vec4 a=texture2D(sprayMap,v);
    float fade=smoothstep(19.,30.,reach);
    float close=1.-smoothstep(.24,.78,distance(wp,cameraPosition));
    if(a.a<.24+max(fade,close)*.77)discard;
    vec3 col=mix(vec3(.085,.061,.043),tint*(.51+a.g*.98)*(.66+.60*v.y),smoothstep(.0,.39,v.y+abs(v.x-.5)));
    gl_FragColor=vec4(mist(col,wp),1.);
  }`,
})
const dummy=new T.Object3D(), tint=new T.Color()
function setFir(mesh, i, tree, local=false) {
  const {x,y,z,size,shade}=tree, {skirt,spread,turn}=crown(tree)
  dummy.position.set(local ? 0 : x,(local ? 0 : y)+skirt*size,local ? 0 : z)
  dummy.rotation.y=turn
  dummy.scale.set(size*spread,size*(1-skirt),size*spread)
  dummy.updateMatrix()
  mesh.setMatrixAt(i,dummy.matrix)
  mesh.setColorAt(i,tint.setRGB(shade,0,0))
}
export function fallingBranches(tree) {
  const one=new T.InstancedMesh(branches(),material,1)
  setFir(one,0,tree,true)
  one.frustumCulled=false
  one.layers.set(1)
  return one
}

export function localForest(scene,low) {
  const near = low ? null : new T.InstancedMesh(branches(),material,512)
  if(near){
    near.frustumCulled=false
    near.layers.set(1)
    scene.add(near)
  }
  // A local overhead density map supplies soft contact shadows. It only
  // changes when we walk into the next cell or a tree falls / regrows.
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const ctx=canvas.getContext('2d')
  const map=new T.CanvasTexture(canvas)
  uniforms.canopyMap.value=map
  uniforms.detailedFirs.value=near ? 1 : 0
  let last=''
  const candidates = []
  const planes = new T.Frustum(), matrix = new T.Matrix4(), bound = new T.Sphere()
  function refreshTrees(x,z,refresh=false) {
    const ex=Math.round(x/6)*6,ez=Math.round(z/6)*6,key=ex+','+ez
    if(!refresh && key===last)return
    last=key
    const trees=trunksNear(ex,ez,68)
    ctx.clearRect(0,0,512,512)
    uniforms.canopyCenter.value.set(ex,ez)
    candidates.length=0
    for(const tree of trees) {
      const dx=tree.x-ex,dz=tree.z-ez
      if(near && dx*dx+dz*dz<36*36) candidates.push(tree)
      const cx=256+4*dx,cy=256-4*dz,r=4*tree.size*crown(tree).spread*1.24
      const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r)
      g.addColorStop(0,'rgba(0,0,0,.97)')
      g.addColorStop(.36,'rgba(0,0,0,.73)')
      g.addColorStop(1,'rgba(0,0,0,0)')
      ctx.fillStyle=g
      ctx.fillRect(cx-r,cy-r,r*2,r*2)
    }
    map.needsUpdate=true
  }
  // Reuse the same buffers. No second set of branches in the reflection.
  refreshTrees.frame = camera => {
    if(!near) return
    planes.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    let n=0
    for(const tree of candidates) {
      bound.center.set(tree.x,tree.y+tree.size*.5,tree.z)
      bound.radius=tree.size*.68
      if(planes.intersectsSphere(bound) && n<near.instanceMatrix.count) setFir(near,n++,tree)
    }
    near.count=n
    near.visible=n>0
    if(n) {
      near.instanceMatrix.needsUpdate=true
      near.instanceColor.needsUpdate=true
    }
  }
  return refreshTrees
}
