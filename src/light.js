import * as T from 'three'
import { ridgeLight, valleyAir } from './atmosphere.js'
import { valleyWeather, reliefWindow } from './valley.js'
import { noise, hash } from './land.js'
const N = 512,
  raw = new Uint8Array(N * N * 4)
for (let j = 0; j < N; j++)
  for (let i = 0; i < N; i++) {
    const k = (j * N + i) * 4
    let v = 0
    for (let f = 4; f < 512; f *= 2) {
      const u = (i * f) / N,
        w = (j * f) / N
      const a = u | 0,
        b = w | 0,
        c = (a + 1) % f,
        d = (b + 1) % f
      const tx = u - a,
        ty = w - b
      v +=
        ((hash(a, b) * (1 - tx) + hash(c, b) * tx) * (1 - ty) +
          (hash(a, d) * (1 - tx) + hash(c, d) * tx) * ty) *
        Math.pow(4 / f, 0.72)
    }
    raw[k] = Math.min(255, v * 123)
    raw[k + 1] = hash(i, j) * 255
    raw[k + 2] = hash(i + 122, j + 56) * 255
    raw[k + 3] = 255
  }
const tex = new T.DataTexture(raw, N, N)
tex.wrapS = tex.wrapT = T.RepeatWrapping
tex.magFilter = T.LinearFilter
tex.minFilter = T.LinearMipMapLinearFilter
tex.generateMipmaps = true
tex.needsUpdate = true
const windowHeights = reliefWindow()
const ridges = new T.DataTexture(windowHeights.data, 128, 128, T.RedFormat)
ridges.wrapS = ridges.wrapT = T.RepeatWrapping
ridges.magFilter = ridges.minFilter = T.LinearFilter
export function updateValley(time, preview, high, camera) {
  const { density, wind } = valleyWeather(time, preview)
  uniforms.weather.value.set(density, wind)
  const strength = high ? 1 - uniforms.night.value : 0
  uniforms.ridgeStrength.value = strength
  if (high && windowHeights.move(camera.x, camera.z)) ridges.needsUpdate = true
}
export const uniforms = {
  weather: { value: new T.Vector2() },
  ridges: { value: ridges },
  ridgeStrength: { value: 0 },
  grain: { value: tex },
  detailedFirs: { value: 0 },
  canopyMap: { value: null },
  canopyCenter: { value: new T.Vector2() },
  time: { value: 0 },
  sun: { value: new T.Vector3(0.55, 0.287, -0.79).normalize() },
  mirror: { value: null },
  size: { value: new T.Vector2() },
  cloudDrift: { value: 0 },
  night: { value: 0 },
  moon: { value: new T.Vector3(0, 1, 0) },
  // Where it is in its month (0 is full), and how much it lights the ground.
  moonAge: { value: 0 },
  moonlight: { value: 1 },
  dusk: { value: 0 },
  under: { value: 0 },
  // The nearest flames, fires and torches alike: where, how brightly each burns
  // right now, and how far its light carries.
  fires: { value: [0, 1, 2, 3, 4].map(() => new T.Vector4(0, -999, 0, 0)) },
  reaches: { value: [1, 1, 1, 1, 1] },
  // The two nearest flashlights, and which way each points.
  beams: { value: [0, 1].map(() => new T.Vector4(0, -999, 0, 0)) },
  beamsTo: { value: [0, 1].map(() => new T.Vector3(0, 0, -1)) },
}
export const common = `
uniform sampler2D grain;
uniform float time,dusk,night,under,moonAge,moonlight;
uniform vec3 sun,moon;
uniform vec4 fires[5],beams[2];
uniform vec3 beamsTo[2];
uniform float reaches[5];
vec3 firelight(vec3 c,vec3 p){
 vec3 s=vec3(0.);
 for(int i=0;i<5;i++){
  float d=distance(p,fires[i].xyz);
  s+=fires[i].w*(3.6/(1.+.24*d*d)+.42)*smoothstep(reaches[i],reaches[i]*.1,d);
 }
 s*=vec3(1.55,.72,.27);
 for(int i=0;i<2;i++){
  vec3 v=p-beams[i].xyz; float d=length(v);
  float edge=smoothstep(.945,.982,dot(v/max(d,.001),beamsTo[i]));
  s+=vec3(1.,.95,.84)*beams[i].w*edge*(2.1/(1.+.011*d*d))*smoothstep(46.,8.,d);
 }
 return c*s;
}
float cloud(vec2 p){return texture2D(grain,p).r;}
float grit(vec2 p){return texture2D(grain,p).g;}
uniform sampler2D canopyMap;
uniform vec2 canopyCenter;
float underTrees(vec3 p){
 vec2 at=p.xz-canopyCenter;
 float fade=1.-smoothstep(38.,54.,length(p.xz-cameraPosition.xz));
 if(fade<=.0)return 1.;
 vec2 uv=at/128.+.5;
 vec2 beam=sun.xz*.043/(.65+max(0.,sun.y));
 float contact=texture2D(canopyMap,uv).a;
 float shadowDensity=.35*texture2D(canopyMap,uv+beam*.46).a+.65*texture2D(canopyMap,uv+beam).a;
 float dapples=smoothstep(.21,.78,cloud(p.xz*.064)+.12*grit(p.xz*.014));
 return 1.-fade*min(.69,.47*contact+.5*shadowDensity*(.53+.62*dapples)*(1.-night));
}
vec3 amber=vec3(1.,.77,.48);
vec3 horizon(vec3 d){
 float t=pow(max(0.,dot(d,sun)),4.);
 vec3 day=mix(vec3(.78,.867,.914),vec3(1.08,.914,.69),t);
 vec3 edge=mix(vec3(.64,.44,.58),vec3(1.27,.55,.215),sqrt(t));
 return mix(mix(day,edge,dusk),vec3(.127,.228,.383)*(.13+.87*moonlight),night);
}
// Under a full moon you can walk by it. With none there are only stars.
vec3 moonlit(vec3 c){
 vec3 lit=c*vec3(.3,.41,.62)+vec3(.018,.035,.065);
 vec3 dark=c*vec3(.055,.08,.13)+vec3(.004,.008,.017);
 return mix(c,mix(dark,lit,moonlight),night);
}
${valleyAir}
vec3 mist(vec3 c,vec3 p){
 vec3 d=p-cameraPosition; float t=length(d);
 if(under>.5){
    float pattern=cloud(p.xz*.061+time*.012)+cloud(p.zx*.087-time*.009);
    float rays=pow(max(0.,1.-abs(pattern-1.)*4.),5.);
    float falloff=exp(.062*min(0.,p.y));
    vec3 hue=vec3(.025,.235,.27)*(.66+.34*falloff);
    return moonlit(mix(hue,(c*vec3(.52,.9,1.)+rays*.17)*falloff,exp(-.072*t)));
 }
 float k=1.-exp(-max(t-16.,0.)*.00127*exp(-max(p.y,0.)*.0031));
 // Warm low-angle light and a cool veil between the valley and distant ridges.
 float back=pow(max(0.,dot(normalize(d),sun)),6.);
 k+=dusk*(.085+.24*back)*smoothstep(35.,430.,t)*exp(-max(0.,p.y)*.012);
 c*=mix(vec3(1.),vec3(1.32,.94,.80),dusk);
 
 return firelight(c,p)+valleyMist(mix(moonlit(c*(1.-dusk*.34)+dusk*vec3(.012,.006,.043)),horizon(normalize(d))*vec3(.93,.966,1.),min(1.,k)),p);
}
`
const vertexShader = `
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`
function shader(fragment, vert = vertexShader) {
  return new T.ShaderMaterial({
    uniforms,
    vertexShader: vert,
    fragmentShader: common + 'varying vec3 wp;\n' + fragment,
    side: T.DoubleSide,
  })
}
export const sky = shader(
  `
uniform float cloudDrift;
// Stereographic coordinates keep the stars fixed when a camera moves or turns.
// Each cell has a margin. Filtering tracks pixel footprint, even in binoculars.
vec3 starlight(vec2 sky, float scale, float cutoff){
 vec2 cell=sky*scale;
 vec3 seed=texelFetch(grain,ivec2(mod(floor(cell),512.)),0).gbr;
 vec2 off=fract(cell)-(.2+.60*vec2(seed.x,fract(seed.z*17.23)));
 float px=clamp(length(fwidth(cell))*.67,.025,.44);
 float l=length(off);
 float power=smoothstep(cutoff,1.,seed.y);
 float core=exp(-l*l/(px*px*.56));
 float halo=exp(-l*l/(px*px*3.4));
 vec3 hue=mix(vec3(.63,.8,1.),vec3(1.,.88,.69),seed.x);
 return hue*(core+.08*halo)*power*min(1.,.28/px);
}
float vapor(vec2 u){
 vec2 swirl=vec2(cloud(u+.26),cloud(u.yx-.31))-.5;
 u+=swirl*.125;
 return cloud(u)+.23*cloud(mat2(3.,2.2,-2.2,3.)*u)+.052*cloud(u*10.);
}
void main(){
 vec3 d=normalize(wp-cameraPosition);
 if(under>.5){gl_FragColor=vec4(moonlit(vec3(.018,.19,.236)),1.);return;}
 float mu=clamp(dot(d,sun),0.,1.),h=max(d.y,0.);
 vec3 zenith=mix(mix(vec3(.034,.25,.505),vec3(.096,.124,.29),dusk),vec3(.008,.016,.057)*(.48+.52*moonlight),night);
 vec3 c=mix(horizon(d),zenith,1.-exp(-h*3.25));
 c+=vec3(.06,.109,.133)*sin(3.14*h)*(1.-dusk)*(1.-night);
 float m=clamp(dot(d,moon),-1.,1.);
 if(night>.001){
   vec2 plane=d.xz/(1.+h);
   // A faint irregular ribbon with dusty dark lanes. It stays put behind clouds.
   float dust=cloud(plane*.81+.37)+.32*cloud(plane*3.)+.13*grit(plane*.34);
   float latitude=dot(d,normalize(vec3(.85,-.53,-.12)))+.07*(dust-.7);
   float belt=exp(-latitude*latitude*32.);
   float lane=1.-.68*exp(-pow(abs(latitude*41.+(dust-.75)*6.),2.));
   vec3 nebula=mix(vec3(.09,.18,.31),vec3(.39,.24,.25),smoothstep(.5,1.1,dust));
   vec3 stars=starlight(plane,77.,.934)*1.34+starlight(plane+.31,193.,.884)*(.47+.63*belt);
   vec3 dustLight=nebula*belt*lane*smoothstep(.36,1.16,dust)+vec3(.02,.047,.073)*belt;
   c+=night*smoothstep(.018,.28,h)*(stars+dustLight*(1.-.5*moonlight))*(1.-.92*pow(max(0.,m),58.)*moonlight);
 }
 // Broad, cool undersides and a thin sunward edge. All drift ratios repeat
 // cleanly after ten wraps of the room clock's cloud offset.
 vec2 uv=d.xz/(h+.095)*vec2(.086,.101)+cloudDrift;
 float n=vapor(uv);
 float side=vapor(uv+sun.xz*.013);
 float q=smoothstep(.675,.91,n)*smoothstep(.012,.18,h);
 float rim=clamp((n-side)*3.7+.39,0.,1.);
 float glow=pow(mu,7.);
 vec3 shade=mix(vec3(.755,.811,.874),vec3(.29,.25,.42),dusk);
 vec3 edge=mix(vec3(1.,.99,.955),vec3(1.,.48,.225),dusk);
 vec3 tint=mix(shade,edge,clamp(.32+.39*rim+.31*glow+.43*(n-.77),0.,1.));
 tint+=dusk*vec3(.48,.17,.045)*glow;
 float wisps=smoothstep(.59,.84,cloud(vec2(uv.x*1.7,uv.y*5.1))+.12*cloud(uv*9.))*smoothstep(.05,.29,h);
 c=mix(c,edge,wisps*.11*(1.-night));
 c=mix(c,mix(tint,vec3(.12,.18,.295)*(.15+.85*moonlight)*(.68+.45*rim),night),q*mix(.96,.77,night));
 if(m>.83 && moon.y>-.12){
   float phase=moonAge*6.283185;
   float lit=.5+.5*cos(phase),veil=1.-.58*q;
   vec3 ice=mix(vec3(1.,.69,.38),vec3(.87,.925,1.),smoothstep(.045,.43,moon.y));
   c+=night*lit*ice*(veil*(.116*pow(m,30.)+.22*pow(m,210.)+.38*pow(m,830.))+q*.19*pow(m,45.));
   vec3 r=normalize(cross(vec3(0.,1.,0.),moon)),u=cross(moon,r);
   vec2 at=vec2(dot(d,r),dot(d,u))/.041;
   float l=length(at);
   float aa=clamp(fwidth(l),.002,.12);
   if(l<1.+aa){
     vec3 normal=vec3(at,sqrt(max(0.,1.-l*l)));
     vec2 st=at/(normal.z+.95);
     float sea=cloud(st*.264+.52)+.27*cloud(st*.68)+.12*grit(st*.21);
     float highland=smoothstep(.47,.81,sea);
     float pits=0.;
     for(int i=0;i<3;i++){
       vec2 v=st*(4.+float(i*i)*5.);
       vec3 f=texelFetch(grain,ivec2(mod(floor(v)+93.,512.)),0).gbr;
       float radius=.07+.17*f.y;
       float rr=length(fract(v)-.27-.45*f.xz)/radius;
       pits+=(smoothstep(.66,.99,rr)-smoothstep(1.,1.4,rr)-.58*(1.-smoothstep(.55,.94,rr)))*.115;
     }
     float diffuse=dot(normal,vec3(sin(phase),0.,cos(phase)));
     float day=smoothstep(-.018,.057,diffuse+.15*pits);
     vec3 face=ice*(.61+.44*highland+pits+.105*(sea-.5))*(.88+.12*normal.z);
     vec3 shadow=mix(c,vec3(.034,.052,.084),night*.85);
     c=mix(c,mix(shadow,mix(c+face*.28,face,night),day),(1.-smoothstep(1.-aa,1.+aa,l))*veil);
   }
 }
 vec3 gold=mix(vec3(1.,.91,.68),vec3(1.,.49,.16),dusk);
 c+=(1.-night)*gold*(.14*pow(mu,5.)+.36*pow(mu,55.)+.51*pow(mu,690.)+1.8*smoothstep(.99974,.99988,mu))*(1.-q*.67);
 gl_FragColor=vec4(valleyMist(c,wp),1.);
}
`,
  `varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}`,
)
sky.depthWrite = false
export const ground = shader(
  `
varying vec3 norm;
varying float forest,shadow;
void main(){
 vec3 p=wp;
 if(under<.5 && cameraPosition.y<0. && p.y<0.)discard;
 vec3 n=normalize(norm);
 vec3 tri=pow(abs(n),vec3(4.));tri/=tri.x+tri.y+tri.z;
 vec2 uv=p.xz;
 // Warp in world metres, independent of the tile and camera. Different
 // scales and headings break up the repeated squares of the grain texture.
 mat2 turn=mat2(.819,.574,-.574,.819);
 vec2 basin=turn*uv;
 vec2 drift=vec2(cloud(basin*.0023),cloud(uv*.0037+vec2(.37,.68)))-.5;
 vec2 soilUV=basin+drift*29.;
 float r=.65*cloud(soilUV*.0107)+.37*cloud(turn*soilUV*.0321)+.38*cloud(uv*.137)+.12*cloud(basin*.68);
 // Fold the beds gently along the ridge. Project the fracture pattern
 // onto all three faces so rock holds its detail on near-vertical walls.
 vec3 rock=p+vec3(drift.x*14.,drift.y*11.,drift.y*16.);
 float k=tri.x*cloud(turn*rock.zy*.027)+tri.y*cloud(soilUV*.031)+tri.z*cloud(turn*rock.xy*.029);
 float fine=grit(uv*.077)*.17+.34*cloud(uv*.32)+.49*k;
 float slope=1.-n.y;
 vec2 faceUV=vec2(dot(rock.xz,vec2(.73,.46)),rock.y+dot(p.xz,vec2(.13,-.07)));
 float cracks=cloud(turn*faceUV*vec2(.061,.023)+.14*k)+.24*cloud(vec2(p.x-.62*p.z,p.y)*vec2(.31,.083));
 float strata=cloud(faceUV*vec2(.014,.071)+vec2(.21*k,.18*cracks));
 float beds=1.-smoothstep(48.,280.,distance(cameraPosition,p));
 k+=.61*(cracks-.61)+.28*beds*(strata-.49);
 float s=smoothstep(.07,.34,slope+(r-.72)*.35);
 vec3 meadow=mix(vec3(.19,.297,.133),vec3(.595,.54,.251),smoothstep(.41,.97,r+smoothstep(125.,300.,p.x)*.3));
 meadow=mix(meadow,vec3(.112,.176,.098),smoothstep(.27,.75,forest)*.83);
 vec3 gravel=mix(vec3(.15,.167,.2),vec3(.59,.536,.47),smoothstep(.21,.85,k+.26*(r-.65)));
 vec3 albedo=mix(meadow,gravel,max(s,smoothstep(66.,136.,p.y+24.*r)));
 float snow=smoothstep(98.,157.,p.y+67.*(k-.48)+32.*(r-.7)-slope*126.);
 albedo=mix(albedo,vec3(.94,.956,1.),snow);
 albedo=mix(vec3(.72,.606,.423),albedo,smoothstep(.35,1.85,p.y+.8*(k-.5)));
 float l=mix(dot(sun,n),dot(moon,n),night)+.23*(fine-.45);
 vec3 shade=vec3(.41,.545,.735)+max(0.,l)*vec3(1.12,.851,.551)+.18*smoothstep(-.09,.14,l)*vec3(1.,.84,.6);
 // Fine grit, moss, exposed mineral and veins in the cliff follow global
 // position, so they continue across tile edges and levels of detail.
 float closeUp=1.-smoothstep(3.,42.,distance(cameraPosition,p));
 float chips=cloud(uv*.37+vec2(.24,.7))+.26*grit(uv*.15);
 float seam=1.-smoothstep(.009,.067,abs(chips-.64));
 float soil=smoothstep(.54,.83,chips+.16*(k-.5))*(1.-snow);
 vec3 duff=mix(vec3(.127,.089,.048),vec3(.455,.357,.204),smoothstep(.28,.84,fine));
 albedo=mix(albedo,duff,soil*closeUp*(.41+.38*forest));
 float shards=cloud(vec2(p.x+.73*p.z,faceUV.y*1.8)*.112+.18*cracks);
 float face=smoothstep(.08,.47,slope)*(1.-snow);
 albedo*=1.+face*(.73*(shards-.5)-.16*beds*(1.-smoothstep(.014,.086,abs(strata-.49))));
 albedo*=1.+closeUp*(.62*(chips-.63)-.13*seam+.19*(grit(uv*.24)-.5));
 vec3 c=albedo*shade*(.65+.68*fine)*underTrees(p);
 c*=1.-.19*smoothstep(65.,190.,p.y)*max(0.,l);
 // The ground shader writes display colours directly. Roll off the brightest
 // sunlit facets before the lake haze, preserving texture on snow at noon.
 float highSun=smoothstep(.42,.93,sun.y)*smoothstep(50.,125.,p.y);
 vec3 noon=c*vec3(.704,.693,.724);
 vec3 excess=max(noon-.82,vec3(0.));
 vec3 shoulder=min(noon,vec3(.82))+.18*excess/(.18+excess);
 c=mix(c,shoulder,highSun);
 // Snow still catches the last sunlight after the valley goes blue.
 c*=mix(vec3(1.),vec3(.60,.73,.89),shadow*(.76+.24*dusk));
  // Shore transitions follow signed elevation, even on remote procedural lakes.
 float dry=smoothstep(-.025,.36,p.y+.12*(fine-.5));
 c*=mix(vec3(.51,.59,.63),vec3(1.),dry);
 if(p.y<0. && under<.5){
   float path=-p.y/max(.19,normalize(cameraPosition-p).y);
   vec3 transmission=exp(-path*vec3(.89,.49,.43));
   vec3 bottom=mix(vec3(.13,.25,.23),vec3(.87,.81,.64),smoothstep(.24,.84,fine));
   float caustic=cloud(p.xz*.037+time*.004)+cloud(p.zx*.059-time*.006);
   float lace=1.-smoothstep(.0,.055,abs(caustic-1.02));
   bottom*=vec3(.81,.97,.98)*(.94+lace*.34);
   c=mix(vec3(.012,.172,.212),bottom,transmission);
   c+=vec3(.008,.13,.10)*exp(-.35*path);
 }

 gl_FragColor=vec4(mist(c,p),1.);
}`,
  ridgeLight + `attribute float cover;varying vec3 wp,norm;varying float forest,shadow;
  void main(){
    wp=position;norm=normal;forest=cover;shadow=sunBehindRidge(wp);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,
)
export const water = shader(
  `
uniform sampler2D mirror;
uniform vec2 size;
void main(){
 vec3 p=wp;
 vec3 d=normalize(p-cameraPosition);
 float dist=distance(cameraPosition,p);
 vec2 uv=gl_FragCoord.xy/size;
 float t=time*.027;
 // Crossed wave trains travel in world metres. Preserve broad swells in the distance.
 vec2 a=p.xz;
 vec2 b=mat2(.84,.543,-.543,.84)*a;
 vec2 swell=texture2D(grain,a*vec2(.021,.087)+vec2(.31,-1.)*t).rg-.5;
 vec2 riff=texture2D(grain,b*vec2(.046,.19)+vec2(.42,1.1)*t).rg-.5;
 vec2 detail=texture2D(grain,a*vec2(.108,.42)+vec2(-.65,1.45)*t).rg-.5;
 float billow=sin(dot(a,vec2(.47,2.14))+time*1.87+4.*swell.x);
 float crossing=sin(dot(a,vec2(-2.39,3.08))-time*2.4+6.*riff.x);
 float nearWave=1.-smoothstep(3.,76.,dist);
 vec2 slope=vec2(.074*riff.x+.045*swell.x,.16*swell.x-.11*riff.x);
 slope+=nearWave*(vec2(.039,.09)*detail.x+.012*vec2(crossing,1.7*billow+crossing));
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 if(under>.5){
   float windowLight=smoothstep(.60,.72,dot(n,d));
   vec3 surface=mix(vec3(.028,.23,.265),vec3(.6,.875,.91),windowLight);
   surface+=vec3(.82,.9,.76)*pow(max(0.,dot(d,normalize(vec3(sun.x,.93,sun.z)))),64.)+slope.y;
   gl_FragColor=vec4(moonlit(mix(vec3(.018,.19,.236),surface,exp(-dist*.049))),1.);return;
 }
 vec2 q=vec2(1.-uv.x,uv.y);
 vec2 shift=vec2(slope.x*.19,slope.y*.58)*(.52+.48*nearWave);
 vec3 ref=texture2D(mirror,clamp(q+shift,.002,.998)).rgb;
 vec3 ray=reflect(d,n);
 float grazing=clamp(1.+dot(d,n),0.,1.);
 float f=.048+.895*pow(grazing,4.);
 // The real ground beneath the lake supplies depth colour. Let it through
 // between glints, then hide it towards the horizon.
 vec3 tint=moonlit(vec3(.018,.255,.292))*(.94+slope.y);
 vec3 c=mix(tint,ref*vec3(.86,.982,1.),f);
 float solar=max(0.,dot(ray,sun)),lunar=max(0.,dot(ray,moon));
 vec3 spark=mix(vec3(1.,.94,.77),vec3(1.,.605,.278),dusk)*(1.-night)
   *(.34*pow(solar,220.)+2.15*pow(solar,3100.));
 spark+=night*moonlight*vec3(.72,.84,1.)*(.23*pow(lunar,220.)+.94*pow(lunar,2400.));
 float haze=smoothstep(220.,1300.,dist);
 float alpha=clamp(.14+.86*f+.36*smoothstep(8.,64.,dist)+spark.g+haze,0.,1.);
 c=mix(c,horizon(d),haze);
 gl_FragColor=vec4(valleyMist(c+spark/max(.28,alpha),p),alpha);
}
`,
  vertexShader.replace(
    'wp=position',
    'wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)',
  ),
)
// Keep the lake in front of the bottom but behind the duck and fish rings.
water.transparent = true
water.forceSinglePass = true
// Fish, and the log they lie under. Bent along its length by its own swimming.
export const fishSkin = shader(
  `
varying vec3 norm,tint;
void main(){
 vec3 n=normalize(norm);if(!gl_FrontFacing)n=-n;
 vec3 l=normalize(vec3(sun.x*.6,.93,sun.z*.6)),v=normalize(cameraPosition-wp);
 float lit=.5+.5*dot(n,l);
 float sheen=pow(max(0.,dot(reflect(-l,n),v)),14.);
 vec3 c=tint*(vec3(.5,.58,.62)+vec3(1.,.95,.82)*lit*lit)+sheen*.28;
 gl_FragColor=vec4(mist(c,wp),1.);
}`,
  `attribute vec3 tone;attribute vec2 swim;varying vec3 wp,norm,tint;void main(){
 vec3 p=position,n=normal;mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 float back=clamp(p.z+.5,0.,1.);
 float bend=swim.y*(.12+back*back*1.5);
 float wave=swim.x-p.z*4.6;
 p.x+=sin(wave)*bend;
 n.z+=n.x*cos(wave)*4.6*bend;
 m=modelMatrix*instanceMatrix;
 #endif
 tint=tone;norm=mat3(m)*n;
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
)
export const pondweed = shader(
  `
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,
  `uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
)
