// Include only in vertex shaders. Sample the same hills that support the
// player. The sunward search grows coarser as the ridge recedes. Soften the
// shadow at the horizon and fade before reaching the edge of the height map.
export const ridgeLight = `
uniform sampler2D ridges;
uniform vec3 sun;
uniform float ridgeStrength;
float sunBehindRidge(vec3 p){
 if(ridgeStrength==0.)return 0.;
 float blocked=0.;
 float reach=26.;
 for(int i=0;i<13;i++){
   vec3 ray=p+sun*reach;
   vec2 delta=abs(ray.xz-cameraPosition.xz);
   float inside=1.-smoothstep(810.,972.,max(delta.x,delta.y));
   float hill=textureLod(ridges,(ray.xz+8.)/2048.,0.).r*510.;
   float edge=4.+reach*.016;
   blocked=max(blocked,inside*smoothstep(-edge,edge,hill-ray.y-5.));
   reach*=1.31;
 }
 return blocked*ridgeStrength;
}
`

// Integrate just the section of the sight line inside the valley layer.
// Starting at the lower boundary also works for a camera mirrored below
// the lake. The reflected ray and the surface each supply their own leg.
export const valleyAir = `
uniform vec2 weather;
vec3 valleyMist(vec3 c,vec3 p){
 if(weather.x<=.001 || under>.5)return c;
 vec3 ray=p-cameraPosition;
 float len=max(length(ray),.001);
 vec3 dir=ray/len;
 float top=16.+21.*weather.x;
 float dy=abs(dir.y)<.00001 ? (dir.y<0. ? -.00001 : .00001) : dir.y;
 float a=-cameraPosition.y/dy, b=(top-cameraPosition.y)/dy;
 float start=max(0.,min(a,b)), end=min(len,max(a,b));
 float path=end-start;
 if(path<=0.)return c;
 vec3 entry=cameraPosition+dir*start;
 float depth=0.;
 vec2 wind=weather.y*vec2(-1.,1.);
 for(int i=0;i<4;i++){
   vec3 at=entry+dir*(min(420.,path)*(.125+.25*float(i)));
   vec2 uv=at.xz+vec2(.76,-.43)*at.y;
   float bank=textureLod(grain,uv*.00285+wind,0.).r;
   vec2 curl=mat2(.82,.57,-.57,.82)*uv;
   float wisp=textureLod(grain,curl*vec2(.007,.014)+vec2(2.,-3.)*weather.y,0.).r;
   float cloudiness=smoothstep(.36,.74,.67*bank+.33*wisp);
   float ceiling=top*(.16+.84*cloudiness);
   float h=max(0.,at.y)/ceiling;
   float veil=1.-smoothstep(.18,1.,h);
   float ribbon=exp(-abs(at.y-1.4-3.*bank)*.53);
   depth+=veil*(.09+1.41*cloudiness)+ribbon*(.19+1.04*cloudiness);
 }
 float fog=1.-exp(-depth*(.00235+.0022*smoothstep(.12,.85,abs(dir.y)))*weather.x*min(path,400.)*smoothstep(2.,24.,len));
 float glow=pow(max(0.,dot(dir,sun)),5.);
 vec3 haze=mix(vec3(.83,.873,.88),vec3(.58,.52,.61),dusk);
 haze+=glow*mix(vec3(.19,.12,.045),vec3(.65,.28,.045),dusk);
 vec3 fogLight=mix(haze,vec3(.225,.313,.434)*(.13+.87*moonlight),night);
 return mix(c,fogLight,fog*.81);
}
`
