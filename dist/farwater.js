(()=>{async function v0(e,t,n=fetch){if(e!=="http:"&&e!=="https:")return!1;try{let i=performance.now(),r=await n("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var Et=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ge=(e,t,n)=>e+(t-e)*n,$u=e=>e*e*(3-2*e),ve=(e,t,n)=>$u(Et((n-e)/(t-e)));function St(e,t){let n=Math.imul(e,1597334677)^Math.imul(t,3812015801)^947;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function Ge(e,t){let n=Math.floor(e),i=Math.floor(t),r=$u(e-n),s=$u(t-i);return ge(ge(St(n,i),St(n+1,i),r),ge(St(n,i+1),St(n+1,i+1),r),s)}var Ei=e=>46+Math.sin(e*.049)*11+Math.sin(e*.017)*28;function Qr(e,t){return 1-Math.abs(Ge(e,t)*2-1)}function q(e,t){let n=e+Ge(t*.005,e*.005)*80-40,i=t+Ge(e*.006,t*.006)*60-30,r=Math.sqrt(e*e*.68+(t+155)**2),s=r-142+26*(Ge(e*.012,t*.012)-.5)+6*(Ge(e*.04,t*.04)-.5),o=Ge(e*.009,t*.009),a=Ge(t*.028,e*.028),l=Ge(e*.106,t*.106),c=s*.218+(o-.5)*ve(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),u=6+(Ge(n*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),d=Qr(n*.0027+1,i*.0027),f=Qr(n*.0067,i*.0067),p=Qr(n*.017,i*.017),x=Math.max(0,1-Math.hypot(n+114,(i+633)*1.05)/278,.82-Math.hypot(n+232,i+588)/235,.73-Math.hypot(n-25,i+575)/206,.69-Math.hypot(n-132,i+685)/211,.91-Math.hypot(n-387,i+479)/300,.88-Math.hypot(n+496,i+324)/295,.76-Math.hypot(n-403,i-168)/300),g=Math.max(x,ve(.48,.9,Ge(i*.0015,n*.0015))*ve(330,780,r)*.84),m=g*(138+150*d+87*f+53*p+28*Qr(n*.052,i*.052)+5*Qr(e*.12,t*.12)),M=ge(c,u,ve(186,330,r))+m*.91,v=ve(160,258,r)*(1-ve(254,370,r));if(M+=v*(20+19*o+14*a+4*l)*(1-ve(-120,0,t)),M+=g*23*(Qr((e+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(M+=ve(-245,-332,t)*(1-ve(-330,-500,t))*(10+32*Qr(n*.007,i*.004))),t>-90&&t<450){let y=Math.abs(e-Ei(t))+(a-.5)*3;M=ge(M,Math.min(M,-1.12+.3*y+.008*y*y+.4*(l-.5)),(1-ve(310,450,t))*ve(-90,-26,t)*(1-ve(14,42,y)))}return M}var M0=(e,t)=>q(e,t)<.68;function Ju(e,t){let n=q(e,t);return n>150?"High snowfields":n>82?"Alpine ridge":n<0?"Open water":n<2?"Water\u2019s edge":Ge(e*.008+31,t*.008)>.54?"Fir forest":e>180?"Golden steppe":"Wildflower meadow"}var vr=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],Xl=(e,t)=>e>-1480&&e<-100&&t>-290&&t<760&&Math.sqrt(e*e*.68+(t+155)**2)>250&&q(e,t)<0;function Mr(e,t){let n=Math.round(e/68),i=Math.round(t/68),r=[];for(let s=n-2;s<=n+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*St(s,o)-18,l=o*68+36*St(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=q(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-e,l-t)})}return r.sort((s,o)=>s.d-o.d)}var ze=96,ql=(e,t)=>Ge(e*.25,t*.25),Ci=(e,t)=>{let n=St(e,t)*2147483647|0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296},nn=(e,t)=>Ge(e*.008+31,t*.008);function qs(e,t,n=Ci(e+658,t),i=395){let r=[],s=e*ze,o=t*ze;function a(l,c,h,u,d,f,p=!1){r.push({id:Math.round(l*100)+","+Math.round(h*100),x:l,y:c,z:h,size:u,angle:d,shade:f,planted:p,radius:.045+u*.013})}for(let l=0;l<i;l++){let c=s+n()*ze,h=o+n()*ze,u=n(),d=n(),f=n()*Math.PI,p=n(),x=nn(c,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let g=q(c,h);if(g<1.3||g>108+p*23||Math.hypot(c-63,h-70)<6)continue;let m=5+d*10+3*x;a(c,g-.59,h,m,f,p)}if(e===0&&t===-1||e===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/ze)===e&&a(l,q(l,c)-.32,c,h,0,.55,!0);return r}var hM=["north","northeast","east","southeast","south","southwest","west","northwest"];function Ri(e,t){return(Math.atan2(e,-t)*180/Math.PI+360)%360}var Ii=e=>hM[Math.round(e/45)%8];function _0(e,t){return t>-26&&t<310&&Math.abs(e-Ei(t))<14}var w0=(e,t)=>Xl(e,t)?{name:"Loch Sentinel"}:{};function b0(e,t,n=40){if(q(e,t)<0)return{distance:0,bearing:null,toward:"here",flowing:_0(e,t),...w0(e,t)};for(let i=2;i<=n;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(q(e+l,t+c)<0){let h=Ri(l,c);s||(s={distance:i,bearing:Math.round(h),toward:Ii(h),flowing:_0(e+l,t+c),...w0(e+l,t+c)})}}if(s)return s}return null}function Qu(e){let t=7.25+Math.max(0,e)*24/18e6,n=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:n,hour:i,phase:r}}var oa=({day:e,hour:t})=>((e-1)*24+t-7.25)*18e6/24;function S0({day:e,hour:t,phase:n}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=tf({day:e,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${e} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${n}${a}`}function T0(e,t=Date.now,n=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=n(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return Qu(i===void 0?t()-e:n()-i)}}}var ju=8,A0=10,uM=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],Ku=(e,t)=>(e%t+t)%t,tf=({day:e,hour:t})=>uM[Ku((t<5?e-1:e)-A0,ju)];function fM({day:e,hour:t}){let n=Ku(e-1+t/24-A0,ju)/ju,i=Yl(Ku(t-24*n,24)),r=(1+Math.cos(2*Math.PI*n))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:n,lit:r,light:r*s*s*(3-2*s)}}function Yl(e){let t=(e-6)*Math.PI/12,n=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*n,z:1.1*n-.88,dusk:1-i(Math.abs(n)/.44),night:1-i((n+.26)/.33)}}function dM({day:e,hour:t}){return((e-1)*24+t-7.25)*18e6/24e3*95e-5%10}function E0(e,t=0){let n=t===1?17.5:t===2?7.25:e.hour;return{...Yl(n),drift:dM(e),moon:fM({day:e.day,hour:n})}}var ts=1e3,es={wolf:{name:"a wolf howling",slot:480*ts,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*ts,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*ts,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},aa=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],pM=(e,t)=>{for(let n=0;n<e.length;n+=2){let[i,r]=[e[n],e[n+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},ef=["wolf","owl","thrush"],Tn=(e,t,n,i)=>St(t*31+i,ef.indexOf(e)*7919+n);function mM(e,t,n){let{cell:i,share:r}=es[e],s=ef.indexOf(e)*101;if(St(t+s,n-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*St(t*13+o,n+57))*i,l=(n+.1+.8*St(t+91,n*13+o+s))*i,c=q(a,l);if(c>1.3&&c<105&&nn(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|n&1023}}return null}var Ys=new Map;function gM(e,t,n){let{cell:i,reach:r}=es[e],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((n-r)/i);a<=Math.floor((n+r)/i);a++){let l=e+o+","+a;Ys.has(l)||(Ys.size>4e3&&Ys.clear(),Ys.set(l,mM(e,o,a))),Ys.get(l)&&s.push(Ys.get(l))}return s}function*xM(e){let{slot:t,chance:n}=es.wolf;if(Tn("wolf",e,0,0)>n)return;let i=e*t+Tn("wolf",e,0,1)*t*.75,r=Math.floor(Tn("wolf",e,0,2)*aa.length),s=1+Math.floor(Tn("wolf",e,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=aa[r],c=(Tn("wolf",e,o,4)-.5)*90,h=(Tn("wolf",e,o,5)-.5)*90;yield{at:i,x:a+c,y:q(a+c,l+h)+1,z:l+h,id:`wolf:${e}:${o}`},i+=(10+9*Tn("wolf",e,o,6))*ts,Tn("wolf",e,o,7)<.45&&(r=(r+1+Math.floor(Tn("wolf",e,o,8)*(aa.length-1)))%aa.length)}if(Tn("wolf",e,0,10)<.3){let[o,a]=aa[r];yield{at:i+4*ts,x:o,y:q(o,a)+1,z:a,id:`wolf:${e}:pack`,kind:"pack"}}}function yM(e,t){let{reach:n,shy:i}=es[e];return t>=n||t<i?0:(1-t/n)**1.4}function nf(e,t,n,i){let r=[];function s(o,a,l){if(a.at<=e||a.at>t||a.at<0||!pM(es[o].hours,Qu(a.at).hour))return;let c=Math.hypot(a.x-n,a.z-i),h=yM(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of ef){let{slot:a,chance:l}=es[o];for(let c=Math.max(0,Math.floor(e/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of xM(c))s(h.kind||o,h,Tn("wolf",c,1,9));else for(let h of gM(o,n,i))Tn(o,c,h.who,0)>l||s(o,{at:(c+.85*Tn(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},Tn(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function C0(e,t,n,i=90*ts){return nf(e-i,e,t,n).reverse().map(r=>({heard:es[r.kind].name,toward:Ii(Ri(r.x-t,r.z-n)),from:r.d<40?"close by":r.d<400?"some way off":"far away",secondsAgo:Math.round((e-r.at)/ts)}))}function rf(e,t,n){let i=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate);return n(i.getChannelData(0),e.sampleRate),i}function _r(e,t){let n=t.x-e.x,i=t.z-e.z,r=Math.cos(e.yaw),s=Math.sin(e.yaw);return{x:n*r-i*s,y:(t.y??0)-(e.y??0),z:n*s+i*r}}function R0(e){let t=e.createPanner(),n=e.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,n.gain.value=0;let i=rf(e,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[l+u]+=(Math.random()*2-1)*c*Math.exp(-u/h)}}),r=rf(e,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=e.createBufferSource(),l=e.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(n),a.start()}return n.connect(t).connect(e.destination),{out:t,gain:n,audio:e}}function $l(e,t="sounds/squirrel.ogg",n=2.5){let i=e.createPanner(),r=e.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=n,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(e.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>e.decodeAudioData(s)).then(s=>{let o=e.createBufferSource();o.buffer=rf(e,MM(s.duration),a=>_M(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:e}}var vM=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],I0=e=>e>8?[{rate:1,rest:.8}]:vM,MM=e=>I0(e).reduce((t,{rate:n,rest:i})=>t+e/n+i,0);function _M(e,t){let n=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of I0(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&n+c<e.length;c++){let h=c*s,u=Math.floor(h),d=Math.min(1,c/l,(a-c)/l);e[n+c]=(i[u]+(i[u+1]-i[u])*(h-u))*d}n+=a+Math.floor(o*r)}}var qi={count:12,long:1.4,reach:1.9,beat:.85};function P0(e=Math.random){let t=null,n=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(n=qi.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(n=Math.min(n+a,qi.reach),!a||n<qi.reach||o-i<qi.beat)?null:(n=0,i=o,r=(r+1+Math.floor(e()*(qi.count-1)))%qi.count,r)}}function z0(e){if(!(e>0))return{shallow:0,deep:0};let t=ve(2.5,13,e);return{shallow:1-.65*t,deep:t}}var Zl=new Map;async function D0(e,t,n,i,r,s=6){try{Zl.has(t)||Zl.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>e.decodeAudioData(h)));let o=e.createBufferSource(),a=e.createGain(),l=e.createPanner(),c=_r(n,i);o.buffer=await Zl.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(e.destination),o.onended=()=>l.disconnect(),o.start()}catch{Zl.delete(t)}}function Zs({out:e,gain:t,audio:n},i,r,s){let o=n.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=_r(i,r);e.positionX.setTargetAtTime(a.x,o,.06),e.positionY.setTargetAtTime(a.y,o,.06),e.positionZ.setTargetAtTime(a.z,o,.06)}var L0=e=>ve(4.8,6,e)*(1-ve(18,19.4,e))*(1-.5*ve(8,11,e));var la=30,ns=-1.31,Pi=1.62;function sf(e,t){Object.assign(e,{y:Math.max(t,ns),vy:0,air:la,swimming:t<ns,under:!1,airborne:!1,crouch:0})}function k0(e,t,n,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-ns,c=Math.max(t,ns);if(Number.isFinite(e.y)||sf(e,t),i&&!e.airborne&&!e.swimming&&!l&&t>-.65&&(e.vy=5.35,e.airborne=!0),e.airborne&&(e.y+=e.vy*n-5.6*n*n,e.vy-=11.2*n,e.y<=c&&e.vy<=0&&(e.y=c,l||(e.landed=-e.vy),e.vy=0,e.airborne=!1)),e.swimming=l&&!e.airborne,!e.airborne)if(e.swimming){let h=r?3.6:s?-2.65:0;e.y=Et(Math.min(e.y,ns)+h*n,t,ns),!r&&!s&&e.y>-Pi&&(e.y=Math.min(ns,e.y+n*1.2))}else e.y=t;return e.crouch+=((o&&t>-.48&&!e.airborne?1:0)-e.crouch)*(1-Math.exp(-n*15)),e.under=e.swimming&&e.y+Pi<0,e.air=Et(e.air+n*(e.under?-1:8),0,la),e.air<=0}var Jl=Math.PI*2,N0=e=>e*e*(3-2*e);function U0(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*N0((t-i)/(s-i))}return e.at(-1)[1]}function ca(e,t,n,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:u=0,wander:d=6e-4},f){let p=Math.floor(i*t),x=Math.floor(n*t),g=f()*Jl,m=o.slice(),M=0,v=0,y=0,T=0,S=0;for(let w=0;w<p&&x+w<e.length;w++){let C=w/t;v+=(f()-.5)*d-v*4e-4,S+=(f()*2-1-S)*.004;let b=U0(r,C)*(1+l*Math.sin(Jl*c*C+g)+v+S*u*.12);if(M+=Jl*b/t,a&&w%64===0)for(let A=0;A<o.length;A++){m[A]=0;for(let[R,z,L]of a)m[A]+=o[A]*L*Math.exp(-(((b*(A+1)-R)/z)**2))}let _=0;for(let A=0;A<o.length;A++)b*(A+1)<t*.46&&(_+=m[A]*Math.sin(M*(A+1)+S*u*(A+1)*4));y+=(f()*2-1-y)*.25,T+=(y-T)*.2,e[x+w]+=(_*(1+S*u*5)+(y-T*.5)*h)*U0(s,C)}}var jl=(e,t)=>new Float32Array(Math.floor(e*t));function wr(e,t=.9){let n=0;for(let i of e)n=Math.max(n,Math.abs(i));if(n)for(let i=0;i<e.length;i++)e[i]*=t/n;return e}function F0(e,t){let n=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,n*.5],[i,n]],l=jl(o+.1,e);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,n*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,n*.93],[o,n*.45]),ca(l,e,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),wr(l)}function O0(e,t){let n=300+60*t(),i=jl(4,e);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])ca(i,e,r,{seconds:s,pitch:[[0,n*o*.93],[s*.3,n*o],[s,n*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return wr(i)}function B0(e,t){let n=jl(10,e),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();ca(n,e,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let u=s*l[Math.floor(t()*6)],d=u*(t()<.5?1.16:.84),f=.07+.13*t(),p=(.35+.5*t())*(1-h/(c+2));ca(n,e,a,{seconds:f,pitch:[[0,u],[f*.45,d],[f,u*1.02]],loud:[[0,0],[f*.35,p],[f,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&ca(n,e,a+.015,{seconds:f,pitch:[[0,d*1.26],[f,u*1.31]],loud:[[0,0],[f*.5,p*.4],[f,0]],tones:[1]},t),a+=f*(.75+.5*t())}i+=2.7+.8*t()}return wr(n)}function V0(e,t,n){let i=Math.floor(t*.8),r=Math.floor(e*t),s=new Float32Array(r+i);n(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return wr(s.slice(0,r),.8)}var G0=(e,t)=>V0(11,e,n=>{let i=0,r=0;for(let s=0;s<n.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,n[s]=(i-r)*(.34+.07*Math.sin(s/e*1.9)+.05*Math.sin(s/e*5.3));for(let s=0;s<n.length/e*46;s++){let o=Math.floor(t()*(n.length-e*.12)),a=320+1250*t()**1.8,l=e*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),u=0;for(let d=0;d<l*5;d++)u+=Jl*a*(1+h*d)/e,n[o+d]+=Math.sin(u)*c*Math.min(1,d/(e*.0015))*Math.exp(-d/l)}}),H0=(e,t)=>V0(17,e,n=>{let i=0;for(;i<n.length/e-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*e;l++){let c=Math.floor(i*e)+l;if(c>=n.length)break;let h=l/(s*e),u=h<.3?N0(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,n[c]+=(o-a)*u*r}i+=1.5+1.7*t()}});function of(e,t,n=3.2){let i=jl(n,e),r=0;for(let o=0;o<i.length;o++){let a=o/e;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/e),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*e),l=1.1*Math.exp(-a/e);for(let c=0;c<e*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(e*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var Kl=22050,W0={wolf:F0,owl:O0,thrush:B0},X0=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],wM={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function q0(e,t=()=>1){let n=e.createBiquadFilter(),i=e.createGain(),r=e.createConvolver(),s=Math.random;n.type="lowpass",n.frequency.value=2e4,i.connect(n).connect(e.destination);let o=(I,U=Kl)=>{let O=e.createBuffer(I.length,I[0].length,U);return I.forEach((B,Z)=>O.copyToChannel(B,Z)),O},a=Object.fromEntries(["wind","streams","animals"].map(I=>[I,e.createGain()]));for(let I in a)a[I].connect(i);r.normalize=!1;let l=e.sampleRate;r.buffer=o([of(l,s),of(l,s)],l),r.connect(a.animals);let c=()=>{let I=e.createPanner();return I.panningModel="HRTF",I.rolloffFactor=0,I};function h(I,U,O,B=.06){let Z=_r(U,O),H=Math.hypot(Z.x,Z.y,Z.z)||1,j=e.currentTime;I.positionX.setTargetAtTime(Z.x/H,j,B),I.positionY.setTargetAtTime(Z.y/H,j,B),I.positionZ.setTargetAtTime(Z.z/H,j,B)}function u(I,U){let O=e.createBufferSource(),B=e.createGain();return O.buffer=o([I]),O.loop=!0,B.gain.value=0,O.connect(B).connect(U),O.start(0,s()*O.buffer.duration),B}let d=new Float32Array(Kl*9);for(let I=0;I<d.length;I++)d[I]=s()-.5;let f=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:I,hz:U,sway:O,every:B})=>{let Z=e.createBiquadFilter(),H=e.createOscillator(),j=e.createGain();return Z.type=I,Z.frequency.value=U,Z.Q.value=.5,H.frequency.value=1/B,j.gain.value=U*O,H.connect(j).connect(Z.frequency),H.start(),Z.connect(a.wind),u(d,Z)}),p=[{flowing:!0,make:G0,reach:38,gain:.5},{flowing:!1,make:H0,reach:16,gain:.3}].map(I=>{let U=c();return U.connect(a.streams),{...I,p:U,level:u(I.make(Kl,s),U)}}),x=(I,U)=>fetch("sounds/"+I).then(O=>O.ok?O.arrayBuffer():Promise.reject(O.status)).then(O=>e.decodeAudioData(O)).then(O=>{let B=e.createBufferSource(),Z=e.createGain();return Z.gain.value=0,B.buffer=O,B.loop=!0,B.connect(Z).connect(U),B.start(0,s()*O.duration),Z}).catch(()=>null),g=null,m=null,M=null;x("forest-day.ogg",a.animals).then(I=>g=I),x("underwater.ogg",e.destination).then(I=>m=I),x("deep.ogg",e.destination).then(I=>M=I);let v={wolf:[],owl:[],thrush:[],pack:[]},y=[1,2,3].flatMap(()=>Object.keys(W0));function T(){let I=y.shift();I&&(v[I].push(o([W0[I](Kl,s)])),setTimeout(T,120))}T();function S(I,U,O){let B=I.sampleRate,Z=Math.floor(U*B),H=Math.min(I.length-Z,Math.floor(O*B)),j=new Float32Array(H),rt=B*.12;for(let ft=0;ft<I.numberOfChannels;ft++){let Ut=I.getChannelData(ft);for(let Lt=0;Lt<H;Lt++)j[Lt]+=Ut[Z+Lt]}wr(j);for(let ft=0;ft<H;ft++)j[ft]*=Math.min(1,ft/rt,(H-1-ft)/(rt*3));return o([j],B)}let w={wolf:[],thrush:[],pack:[]};for(let I of new Set(X0.map(U=>U[1])))fetch("sounds/"+I).then(U=>U.ok?U.arrayBuffer():Promise.reject(U.status)).then(U=>e.decodeAudioData(U)).then(U=>{for(let[O,B,Z,H]of X0)B===I&&w[O].push(S(U,Z,H))}).catch(()=>{});let C=new Set;function b(I,U){let O=w[I.kind]?.length?w[I.kind]:v[I.kind].length?v[I.kind]:I.kind==="pack"?v.wolf:[];if(!O.length)return;let{gain:B,echo:Z,dulls:H}=wM[I.kind],j=e.createBufferSource(),rt=e.createBiquadFilter(),ft=e.createGain(),Ut=e.createGain(),Lt=c();j.buffer=O[Math.floor(I.at%1009/1009*O.length)],j.playbackRate.value=.94+.12*((I.seed*7+I.at%977/977)%1),rt.type="lowpass",rt.frequency.value=Math.max(900,9e3/(1+I.d/H)),ft.gain.value=B*I.loud,Ut.gain.value=B*I.loud*Z*(.5+Math.min(1,I.d/900)),j.connect(rt),rt.connect(ft).connect(Lt).connect(a.animals),rt.connect(Ut).connect(r);let J={p:Lt,at:I};C.add(J),h(Lt,U,I,.001),j.onended=()=>{C.delete(J),Lt.disconnect(),Ut.disconnect()},j.start()}let _=null,A=P0(s);fetch("sounds/strokes.ogg").then(I=>I.ok?I.arrayBuffer():Promise.reject(I.status)).then(I=>e.decodeAudioData(I)).then(I=>_=I).catch(()=>{});function R(I){let U=e.createBufferSource(),O=e.createGain();U.buffer=_,U.playbackRate.value=.94+.12*s(),O.gain.value=1.5*t("streams")*(.7+.3*s()),U.connect(O).connect(e.destination),U.onended=()=>O.disconnect(),U.start(0,I*qi.long,qi.long-.02)}let z=null,L=0;return{calling:C,real:w,draw(I,U){for(let{p:J,at:nt}of C)h(J,I,nt);let O=e.currentTime,B=A(I,O);B!==null&&_&&e.state==="running"&&R(B);for(let J in a)a[J].gain.setTargetAtTime(t(J),O,.08);if(O<L||e.state!=="running")return;L=O+.25,n.frequency.setTargetAtTime(I.under?420:2e4,O,.12),i.gain.setTargetAtTime(I.under?.5:1,O,.12);let Z=z0(I.under?-(I.y+Pi):0),H=I.under?.4:.12;m?.gain.setTargetAtTime(1.4*Z.shallow*t("streams"),O,H),M?.gain.setTargetAtTime(1.6*Z.deep*t("streams"),O,H);let j=q(I.x,I.z),rt=j>1?ve(.42,.62,nn(I.x,I.z)):0,ft=ve(30,130,j);f[0].gain.setTargetAtTime(.12+.2*ft,O,1.5),f[1].gain.setTargetAtTime(.012+.075*rt+.06*ft,O,1.5),g?.gain.setTargetAtTime(.75*L0(U.hour)*(.12+.88*rt)*(1-ft),O,2);let Ut=b0(I.x,I.z);for(let J of p){let nt=Ut&&Ut.flowing===J.flowing?Math.max(0,1-Ut.distance/J.reach):0;if(J.level.gain.setTargetAtTime(J.gain*nt**1.7,O,.4),nt){let xt=(Ut.bearing??0)*Math.PI/180,Vt=Math.max(Ut.distance,.01);h(J.p,I,{x:I.x+Math.sin(xt)*Vt,y:(I.y??0)-1,z:I.z-Math.cos(xt)*Vt},.3)}}let Lt=oa(U);if((z===null||Lt<z-1e3||Lt-z>4e3)&&(z=Lt-250),Lt>z){for(let J of nf(z,Lt,I.x,I.z))b(J,I);z=Lt}}}}var bM=60,SM=e=>Math.max(0,Math.min(1,3.2/Math.max(e,3.2)))*Math.max(0,Math.min(1,(bM-e)/15)),ha=16e3;function TM(e,t=ha){let n=new DataView(new ArrayBuffer(44+e.length*2)),i=(r,s)=>[...s].forEach((o,a)=>n.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),n.setUint32(4,36+e.length*2,!0),i(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,e.length*2,!0),e.forEach((r,s)=>n.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),n.buffer}function AM(e,t=ha){if(e.length<t*.3)return!1;let n=Math.floor(t/20),i=0;for(let r=0;r+n<=e.length;r+=n){let s=0;for(let o=r;o<r+n;o++)s+=e[o]**2;Math.sqrt(s/n)>.008&&i++}return i>=4}function Y0(e,t=ha){let n=0,i=0;for(let r of e)n=Math.max(n,Math.abs(r)),i+=r*r;return{seconds:e.length/t,loud:Math.sqrt(i/(e.length||1)),peak:n}}function EM(e){let{peak:t}=Y0(e),n=t>.001?Math.min(20,.85/t):1;return n>1.05?e.map(i=>i*n):e}async function CM(e,{limit:t=4e3,every:n=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=n){if(s=e().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(n)}return!1}function Z0({say:e,toast:t,mark:n,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(y,T){if(!o)return;let S=(s.get(y.id)||Promise.resolve()).then(()=>c(y,T)).catch(()=>{});s.set(y.id,S)}async function c(y,T){let S=await fetch("/trail/voice/"+encodeURIComponent(T));if(!S.ok)return;let w=await o.decodeAudioData(await S.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),b=o.createGain(),_=o.createPanner();_.panningModel="HRTF",_.rolloffFactor=0,b.gain.value=0,C.buffer=w,C.connect(b).connect(_).connect(o.destination);let A={speaker:y,gain:b,side:_};r.set(T,A),h(A,.001),await new Promise(R=>{C.onended=R,C.start()}),r.delete(T),_.disconnect()}function h({speaker:y,gain:T,side:S},w=.08){if(!a)return;let C=y.at(),b=_r(a,C),_=Math.hypot(b.x,b.y,b.z)||1,A=o.currentTime;T.gain.setTargetAtTime(1.1*i()*SM(_)*(a.under?.25:1),A,w),S.positionX.setTargetAtTime(b.x/_,A,w),S.positionY.setTargetAtTime(b.y/_,A,w),S.positionZ.setTargetAtTime(b.z/_,A,w)}let u;function d(y,T){let S=o?.state==="running"?o:u||=new AudioContext,w=S.createOscillator(),C=S.createGain(),b=S.currentTime;w.frequency.setValueAtTime(y,b),w.frequency.linearRampToValueAtTime(T,b+.07),C.gain.setValueAtTime(0,b),C.gain.linearRampToValueAtTime(.09,b+.008),C.gain.linearRampToValueAtTime(0,b+.08),w.connect(C).connect(S.destination),w.start(b),w.stop(b+.09)}let f=!1,p=!1,x="",g=null;async function m(){if(f||p)return;f=!0;let y;try{y=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return f=!1,t("The browser needs your OK to use the microphone")}let T=()=>y.getTracks().forEach(z=>z.stop());if(x=y.getAudioTracks()[0]?.label||"unnamed",!f)return T();n("One moment\u2026");let S=o||(u||=new AudioContext),w=S.createAnalyser(),C=S.createMediaStreamSource(y),b=new Float32Array(w.fftSize);await S.resume(),C.connect(w);let _=await CM(()=>f?(w.getFloatTimeDomainData(b),b):[1]);if(C.disconnect(),!f||!_){T(),n(""),f=!1,_||t("No sound from the microphone. Is it muted?");return}let A=new MediaRecorder(y),R=[];A.ondataavailable=z=>R.push(z.data),A.onstop=async()=>{T(),d(660,440),n(""),p=!0;try{await v(new Blob(R,{type:A.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}p=!1,n("")},A.onstart=()=>{d(620,930),n("Listening \xB7 let go of V when you\u2019re done")},A.start(),g=A,setTimeout(()=>g===A&&M(),28e3)}function M(){f=!1;let y=g;g=null,y?.state==="recording"&&setTimeout(()=>y.state==="recording"&&y.stop(),400)}async function v(y){let T=o||new AudioContext,S=await T.decodeAudioData(await y.arrayBuffer());o||T.close();let w=new OfflineAudioContext(1,Math.max(1,Math.ceil(S.duration*ha)),ha),C=w.createBufferSource();C.buffer=S,C.connect(w.destination),C.start();let b=(await w.startRendering()).getChannelData(0),_=Y0(b);if(console.info("Microphone:",x,_.seconds.toFixed(1)+" s, loudness "+_.loud.toFixed(3)+", peak "+_.peak.toFixed(2)),!AM(b))return t("I didn\u2019t hear anything. Hold V while you talk");n("\u2026");let A=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:TM(EM(b))});if(A.status===404)return t("This shore has no ears yet. Press T to type");if(!A.ok)throw Error();let{text:R}=await A.json();for(;R;){let z=R.length<=200?R:R.slice(0,R.lastIndexOf(" ",200)+1||200);e(z.trim()),R=R.slice(z.length),R&&await new Promise(L=>setTimeout(L,700))}}return{press:m,release:M,heard:l,listen:y=>o=y,draw(y){a=y;for(let T of r.values())h(T)}}}var _m=0,Gf=1,wm=2;var Hf=1,bm=2,Ni=3,tr=0,wn=1,Ne=2,rr=0,ls=1,kr=2,Wf=3,Xf=4,Sm=5,Pr=100,Tm=101,Am=102,Em=103,Cm=104,Rm=200,Im=201,Pm=202,zm=203,Sc=204,Tc=205,Dm=206,Lm=207,km=208,Um=209,Nm=210,Fm=211,Om=212,Bm=213,Vm=214,Yc=0,Zc=1,$c=2,cs=3,Jc=4,jc=5,Kc=6,Qc=7,th=0,Gm=1,Hm=2,sr=0,Wm=1,Xm=2,qm=3,Ym=4,Zm=5,$m=6,Jm=7;var qf=300,ms=301,gs=302,eh=303,nh=304,Ya=306,po=1e3,Rr=1001,Ac=1002,An=1003,jm=1004;var Za=1005;var rn=1006,ih=1007;var Ur=1008,$a=1008,gi=1009,Yf=1010,Zf=1011,So=1012,rh=1013,Nr=1014,xi=1015,To=1016,sh=1017,oh=1018,Ao=1020,$f=35902,Jf=35899,jf=1021,Kf=1022,ti=1023,mo=1026,Eo=1027,ah=1028,lh=1029,Qf=1030,ch=1031;var hh=1033,Ja=33776,ja=33777,Ka=33778,Qa=33779,uh=35840,fh=35841,dh=35842,ph=35843,mh=36196,gh=37492,xh=37496,yh=37808,vh=37809,Mh=37810,_h=37811,wh=37812,bh=37813,Sh=37814,Th=37815,Ah=37816,Eh=37817,Ch=37818,Rh=37819,Ih=37820,Ph=37821,zh=36492,Dh=36494,Lh=36495,kh=36283,Uh=36284,Nh=36285,Fh=36286;var _a=2300,Ec=2301,bc=2302,Df=2400,Lf=2401,kf=2402;var Km=3200,Qm=3201;var Oh=0,tg=1,yi="",Mn="srgb",hs="srgb-linear",wa="linear",xe="srgb";var as=7680;var Uf=519,eg=512,ng=513,ig=514,td=515,rg=516,sg=517,og=518,ag=519,Cc=35044,Bh=35048;var ed="300 es",di=2e3,ba=2001;var er=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var af=Math.PI/180,Sa=180/Math.PI;function Ir(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function RM(e,t){return(e%t+t)%t}function lf(e,t,n){return(1-n)*e+n*t}function Di(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Me(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Bt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=p,t[n+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,m*M);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let y=a*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[n]=a*p+h*u+l*f-c*d,t[n+1]=l*p+h*d+c*u-a*f,t[n+2]=c*p+h*f+a*d-l*u,t[n+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion($0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion($0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cf.copy(this).projectOnVector(t),this.sub(cf)}reflect(t){return this.sub(cf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cf=new F,$0=new Fn,$t=class e{constructor(t,n,i,r,s,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],g=r[3],m=r[6],M=r[1],v=r[4],y=r[7],T=r[2],S=r[5],w=r[8];return s[0]=o*x+a*M+l*T,s[3]=o*g+a*v+l*S,s[6]=o*m+a*y+l*w,s[1]=c*x+h*M+u*T,s[4]=c*g+h*v+u*S,s[7]=c*m+h*y+u*w,s[2]=d*x+f*M+p*T,s[5]=d*g+f*v+p*S,s[8]=d*m+f*y+p*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=f*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(hf.makeScale(t,n)),this}rotate(t){return this.premultiply(hf.makeRotation(-t)),this}translate(t,n){return this.premultiply(hf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hf=new $t;function nd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ta(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function lg(){let e=Ta("canvas");return e.style.display="block",e}var J0={};function go(e){e in J0||(J0[e]=!0,console.warn(e))}function cg(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var j0=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function IM(){let e={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xe&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(r.r=fo(r.r),r.g=fo(r.g),r.b=fo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[hs]:{primaries:t,whitePoint:i,transfer:wa,toXYZ:j0,fromXYZ:K0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:j0,fromXYZ:K0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),e}var ae=IM();function Qi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function fo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var $s,Rc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$s===void 0&&($s=Ta("canvas")),$s.width=t.width,$s.height=t.height;let r=$s.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=$s}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ta("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Qi(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Qi(n[i]/255)*255):n[i]=Qi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},PM=0,xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:PM++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(uf(r[o].image)):s.push(uf(r[o]))}else s=uf(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function uf(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Rc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zM=0,ff=new F,_n=class e extends er{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Rr,r=Rr,s=rn,o=Ur,a=ti,l=gi,c=e.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=Ir(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ff).x}get height(){return this.source.getSize(ff).y}get depth(){return this.source.getSize(ff).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case po:t.x=t.x-Math.floor(t.x);break;case Rr:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case po:t.y=t.y-Math.floor(t.y);break;case Rr:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=qf;_n.DEFAULT_ANISOTROPY=1;var ce=class e{constructor(t=0,n=0,i=0,r=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,y=(f+1)/2,T=(m+1)/2,S=(h+d)/4,w=(u+x)/4,C=(p+g)/4;return v>y&&v>T?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=w/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=w/s,r=C/s),this.set(i,r,s,n),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends er{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ce(0,0,t,n),this.scissorTest=!1,this.viewport=new ce(0,0,t,n);let r={width:t,height:n,depth:i.depth},s=new _n(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new xo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ic{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Aa=class extends _n{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends _n{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(hi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(hi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=hi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ql.copy(i.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),tc.subVectors(this.max,ua),Js.subVectors(t.a,ua),js.subVectors(t.b,ua),Ks.subVectors(t.c,ua),br.subVectors(js,Js),Sr.subVectors(Ks,js),is.subVectors(Js,Ks);let n=[0,-br.z,br.y,0,-Sr.z,Sr.y,0,-is.z,is.y,br.z,0,-br.x,Sr.z,0,-Sr.x,is.z,0,-is.x,-br.y,br.x,0,-Sr.y,Sr.x,0,-is.y,is.x,0];return!df(n,Js,js,Ks,tc)||(n=[1,0,0,0,1,0,0,0,1],!df(n,Js,js,Ks,tc))?!1:(ec.crossVectors(br,Sr),n=[ec.x,ec.y,ec.z],df(n,Js,js,Ks,tc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new F,new F,new F,new F,new F,new F,new F,new F],hi=new F,Ql=new Li,Js=new F,js=new F,Ks=new F,br=new F,Sr=new F,is=new F,ua=new F,tc=new F,ec=new F,rs=new F;function df(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){rs.fromArray(e,s);let a=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=t.dot(rs),c=n.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var DM=new Li,fa=new F,pf=new F,nr=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):DM.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let n=fa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(fa,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(pf)),this.expandByPoint(fa.copy(t.center).sub(pf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zi=new F,mf=new F,nc=new F,Tr=new F,gf=new F,ic=new F,xf=new F,Ea=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Zi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,n),Zi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){mf.copy(t).add(n).multiplyScalar(.5),nc.copy(n).sub(t).normalize(),Tr.copy(this.origin).sub(mf);let s=t.distanceTo(n)*.5,o=-this.direction.dot(nc),a=Tr.dot(this.direction),l=-Tr.dot(nc),c=Tr.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mf).addScaledVector(nc,d),f}intersectSphere(t,n){Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,n,i,r,s){gf.subVectors(n,t),ic.subVectors(i,t),xf.crossVectors(gf,ic);let o=this.direction.dot(xf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,t);let l=a*this.direction.dot(ic.crossVectors(Tr,ic));if(l<0)return null;let c=a*this.direction.dot(gf.cross(Tr));if(c<0||l+c>o)return null;let h=-a*Tr.dot(xf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class e{constructor(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g)}set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/Qs.setFromMatrixColumn(t,0).length(),s=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=p+f*c,n[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d+x*a,n[4]=p*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-p,n[6]=x+d*a,n[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d-x*a,n[4]=-o*u,n[8]=p+f*a,n[1]=f+p*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+x,n[1]=l*u,n[5]=x*c+d,n[9]=f*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=x-d*u,n[8]=p*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+x,n[5]=o*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=a*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(LM,t,kM)}lookAt(t,n,i){let r=this.elements;return Un.subVectors(t,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ar.crossVectors(i,Un),Ar.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ar.crossVectors(i,Un)),Ar.normalize(),rc.crossVectors(Un,Ar),r[0]=Ar.x,r[4]=rc.x,r[8]=Un.x,r[1]=Ar.y,r[5]=rc.y,r[9]=Un.y,r[2]=Ar.z,r[6]=rc.z,r[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],v=i[7],y=i[11],T=i[15],S=r[0],w=r[4],C=r[8],b=r[12],_=r[1],A=r[5],R=r[9],z=r[13],L=r[2],I=r[6],U=r[10],O=r[14],B=r[3],Z=r[7],H=r[11],j=r[15];return s[0]=o*S+a*_+l*L+c*B,s[4]=o*w+a*A+l*I+c*Z,s[8]=o*C+a*R+l*U+c*H,s[12]=o*b+a*z+l*O+c*j,s[1]=h*S+u*_+d*L+f*B,s[5]=h*w+u*A+d*I+f*Z,s[9]=h*C+u*R+d*U+f*H,s[13]=h*b+u*z+d*O+f*j,s[2]=p*S+x*_+g*L+m*B,s[6]=p*w+x*A+g*I+m*Z,s[10]=p*C+x*R+g*U+m*H,s[14]=p*b+x*z+g*O+m*j,s[3]=M*S+v*_+y*L+T*B,s[7]=M*w+v*A+y*I+T*Z,s[11]=M*C+v*R+y*U+T*H,s[15]=M*b+v*z+y*O+T*j,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+n*l*f-n*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+g*(+n*c*u-n*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+m*(-r*a*h-n*l*u+n*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,v=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,y=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,T=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,S=n*M+i*v+r*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=M*w,t[1]=(x*d*s-u*g*s-x*r*f+i*g*f+u*r*m-i*d*m)*w,t[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*m+i*l*m)*w,t[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*f-i*l*f)*w,t[4]=v*w,t[5]=(h*g*s-p*d*s+p*r*f-n*g*f-h*r*m+n*d*m)*w,t[6]=(p*l*s-o*g*s-p*r*c+n*g*c+o*r*m-n*l*m)*w,t[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*f+n*l*f)*w,t[8]=y*w,t[9]=(p*u*s-h*x*s-p*i*f+n*x*f+h*i*m-n*u*m)*w,t[10]=(o*x*s-p*a*s+p*i*c-n*x*c-o*i*m+n*a*m)*w,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*f-n*a*f)*w,t[12]=T*w,t[13]=(h*x*r-p*u*r+p*i*d-n*x*d-h*i*g+n*u*g)*w,t[14]=(p*a*r-o*x*r-p*i*l+n*x*l+o*i*g-n*a*g)*w,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*d+n*a*d)*w,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,g=o*u,m=a*u,M=l*c,v=l*h,y=l*u,T=i.x,S=i.y,w=i.z;return r[0]=(1-(x+m))*T,r[1]=(f+y)*T,r[2]=(p-v)*T,r[3]=0,r[4]=(f-y)*S,r[5]=(1-(d+m))*S,r[6]=(g+M)*S,r[7]=0,r[8]=(p+v)*w,r[9]=(g-M)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=Qs.set(r[0],r[1],r[2]).length(),o=Qs.set(r[4],r[5],r[6]).length(),a=Qs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ui.copy(this);let c=1/s,h=1/o,u=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,n.setFromRotationMatrix(ui),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=di,l=!1){let c=this.elements,h=2*s/(n-t),u=2*s/(i-r),d=(n+t)/(n-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===di)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ba)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=di,l=!1){let c=this.elements,h=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===di)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===ba)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Qs=new F,ui=new we,LM=new F(0,0,0),kM=new F(1,1,1),Ar=new F,rc=new F,Un=new F,Q0=new we,tm=new Fn,Kn=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Q0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Q0,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return tm.setFromEuler(this),this.setFromQuaternion(tm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},UM=0,em=new F,to=new Fn,$i=new we,sc=new F,da=new F,NM=new F,FM=new Fn,nm=new F(1,0,0),im=new F(0,1,0),rm=new F(0,0,1),sm={type:"added"},OM={type:"removed"},eo={type:"childadded",child:null},yf={type:"childremoved",child:null},fe=class e extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new Kn,i=new Fn,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new $t}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(nm,t)}rotateY(t){return this.rotateOnAxis(im,t)}rotateZ(t){return this.rotateOnAxis(rm,t)}translateOnAxis(t,n){return em.copy(t).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(nm,t)}translateY(t){return this.translateOnAxis(im,t)}translateZ(t){return this.translateOnAxis(rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?sc.copy(t):sc.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(da,sc,this.up):$i.lookAt(sc,da,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),to.setFromRotationMatrix($i),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sm),eo.child=t,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(OM),yf.child=t,this.dispatchEvent(yf),yf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sm),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,NM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,FM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};fe.DEFAULT_UP=new F(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new F,Ji=new F,vf=new F,ji=new F,no=new F,io=new F,om=new F,Mf=new F,_f=new F,wf=new F,bf=new ce,Sf=new ce,Tf=new ce,Ki=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),fi.subVectors(t,n),r.cross(fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){fi.subVectors(r,n),Ji.subVectors(i,n),vf.subVectors(t,n);let o=fi.dot(fi),a=fi.dot(Ji),l=fi.dot(vf),c=Ji.dot(Ji),h=Ji.dot(vf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return bf.setScalar(0),Sf.setScalar(0),Tf.setScalar(0),bf.fromBufferAttribute(t,n),Sf.fromBufferAttribute(t,i),Tf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(bf,s.x),o.addScaledVector(Sf,s.y),o.addScaledVector(Tf,s.z),o}static isFrontFacing(t,n,i,r){return fi.subVectors(i,n),Ji.subVectors(t,n),fi.cross(Ji).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),fi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,o,a;no.subVectors(r,i),io.subVectors(s,i),Mf.subVectors(t,i);let l=no.dot(Mf),c=io.dot(Mf);if(l<=0&&c<=0)return n.copy(i);_f.subVectors(t,r);let h=no.dot(_f),u=io.dot(_f);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(no,o);wf.subVectors(t,s);let f=no.dot(wf),p=io.dot(wf);if(p>=0&&f<=p)return n.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(io,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return om.subVectors(s,r),a=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(om,a);let m=1/(g+x+d);return o=x*m,a=d*m,n.copy(i).addScaledVector(no,o).addScaledVector(io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Af(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var _t=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ae.workingColorSpace){if(t=RM(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Af(o,s,t+1/3),this.g=Af(o,s,t),this.b=Af(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,n=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Mn){let i=hg[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=fo(t.r),this.g=fo(t.g),this.b=fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ae.workingToColorSpace(un.copy(this),t),Math.round(re(un.r*255,0,255))*65536+Math.round(re(un.g*255,0,255))*256+Math.round(re(un.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(un.copy(this),n);let i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(un.copy(this),n),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Mn){ae.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b;return t!==Mn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Er),this.setHSL(Er.h+t,Er.s+n,Er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Er),t.getHSL(oc);let i=lf(Er.h,oc.h,n),r=lf(Er.s,oc.s,n),s=lf(Er.l,oc.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new _t;_t.NAMES=hg;var BM=0,pi=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=ls,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Tc,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==Pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},De=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new F,ac=new Bt,VM=0,ue=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VM++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Cc,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ac.fromBufferAttribute(this,n),ac.applyMatrix3(t),this.setXY(n,ac.x,ac.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix3(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(t),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.transformDirection(t),this.setXYZ(n,He.x,He.y,He.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Di(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Di(n,this.array)),n}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Di(n,this.array)),n}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Di(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Di(n,this.array)),n}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}};var Ra=class extends ue{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ia=class extends ue{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ht=class extends ue{constructor(t,n,i){super(new Float32Array(t),n,i)}},GM=0,Jn=new we,Ef=new fe,ro=new F,Nn=new Li,pa=new Li,je=new F,he=class e extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?Ia:Ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,n,i){return Jn.makeTranslation(t,n,i),this.applyMatrix4(Jn),this}scale(t,n,i){return Jn.makeScale(t,n,i),this.applyMatrix4(Jn),this}lookAt(t){return Ef.lookAt(t),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];pa.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Nn.min,pa.min),Nn.expandByPoint(je),je.addVectors(Nn.max,pa.max),Nn.expandByPoint(je)):(Nn.expandByPoint(pa.min),Nn.expandByPoint(pa.max))}Nn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)je.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(je));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(ro.fromBufferAttribute(t,c),je.add(ro)),r=Math.max(r,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;let c=new F,h=new F,u=new F,d=new Bt,f=new Bt,p=new Bt,x=new F,g=new F;function m(C,b,_){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[C].add(x),a[b].add(x),a[_].add(x),l[C].add(g),l[b].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){let _=M[C],A=_.start,R=_.count;for(let z=A,L=A+R;z<L;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new F,y=new F,T=new F,S=new F;function w(C){T.fromBufferAttribute(r,C),S.copy(T);let b=a[C];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(S,b);let A=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,b=M.length;C<b;++C){let _=M[C],A=_.start,R=_.count;for(let z=A,L=A+R;z<L;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ue(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)je.fromBufferAttribute(t,n),je.normalize(),t.setXYZ(n,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new ue(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},am=new we,ss=new Ea,lc=new nr,lm=new F,cc=new F,hc=new F,uc=new F,Cf=new F,fc=new F,cm=new F,dc=new F,yt=class extends fe{constructor(t=new he,n=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){fc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Cf.fromBufferAttribute(u,t),o?fc.addScaledVector(Cf,h):fc.addScaledVector(Cf.sub(n),h))}n.add(fc)}return n}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(s),ss.copy(t.ray).recast(t.near),!(lc.containsPoint(ss.origin)===!1&&(ss.intersectSphere(lc,lm)===null||ss.origin.distanceToSquared(lm)>(t.far-t.near)**2))&&(am.copy(s).invert(),ss.copy(t.ray).applyMatrix4(am),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ss)))}_computeIntersections(t,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);r=pc(this,m,t,i,c,h,u,S,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);r=pc(this,o,t,i,c,h,u,M,v,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=y,w=y+1,C=y+2;r=pc(this,m,t,i,c,h,u,S,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,v=g+1,y=g+2;r=pc(this,o,t,i,c,h,u,M,v,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function HM(e,t,n,i,r,s,o,a){let l;if(t.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===tr,a),l===null)return null;dc.copy(a),dc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(dc);return c<n.near||c>n.far?null:{distance:c,point:dc.clone(),object:e}}function pc(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,cc),e.getVertexPosition(l,hc),e.getVertexPosition(c,uc);let h=HM(e,t,n,i,cc,hc,uc,cm);if(h){let u=new F;Ki.getBarycoord(cm,cc,hc,uc,u),r&&(h.uv=Ki.getInterpolatedAttribute(r,a,l,c,u,new Bt)),s&&(h.uv1=Ki.getInterpolatedAttribute(s,a,l,c,u,new Bt)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Ki.getNormal(cc,hc,uc,d.normal),h.face=d,h.barycoord=u}return h}var Ve=class e extends he{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,t,o,s,0),p("z","y","x",1,-1,i,n,-t,o,s,1),p("x","z","y",1,1,t,i,n,r,o,2),p("x","z","y",1,-1,t,i,-n,r,o,3),p("x","y","z",1,-1,t,n,i,r,s,4),p("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function p(x,g,m,M,v,y,T,S,w,C,b){let _=y/w,A=T/C,R=y/2,z=T/2,L=S/2,I=w+1,U=C+1,O=0,B=0,Z=new F;for(let H=0;H<U;H++){let j=H*A-z;for(let rt=0;rt<I;rt++){let ft=rt*_-R;Z[x]=ft*M,Z[g]=j*v,Z[m]=L,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(rt/w),u.push(1-H/C),O+=1}}for(let H=0;H<C;H++)for(let j=0;j<w;j++){let rt=d+j+I*H,ft=d+j+I*(H+1),Ut=d+(j+1)+I*(H+1),Lt=d+(j+1)+I*H;l.push(rt,ft,Lt),l.push(ft,Ut,Lt),B+=6}a.addGroup(f,B,b),f+=B,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function fn(e){let t={};for(let n=0;n<e.length;n++){let i=xs(e[n]);for(let r in i)t[r]=i[r]}return t}function WM(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function id(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var ug={clone:xs,merge:fn},XM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XM,this.fragmentShader=qM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=WM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Pa=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new F,hm=new Bt,um=new Bt,Ke=class extends Pa{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(af*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-t/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-t/Cr.z)}getViewSize(t,n){return this.getViewBounds(t,hm,um),n.subVectors(um,hm)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(af*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},so=-90,oo=1,zc=class extends fe{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ke(so,oo,t,n);r.layers=this.layers,this.add(r);let s=new Ke(so,oo,t,n);s.layers=this.layers,this.add(s);let o=new Ke(so,oo,t,n);o.layers=this.layers,this.add(o);let a=new Ke(so,oo,t,n);a.layers=this.layers,this.add(a);let l=new Ke(so,oo,t,n);l.layers=this.layers,this.add(l);let c=new Ke(so,oo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},za=class extends _n{constructor(t=[],n=ms,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dc=class extends jn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new za(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ve(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:rr});s.uniforms.tEquirect.value=n;let o=new yt(r,s),a=n.minFilter;return n.minFilter===Ur&&(n.minFilter=rn),new zc(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}},Mt=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},YM={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Da=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},La=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=Ir()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ir()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ir()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new F,vo=class e{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix4(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyNormalMatrix(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.transformDirection(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Di(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Di(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Di(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Di(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Di(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ue(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ki=class extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ao,ma=new F,lo=new F,co=new F,ho=new Bt,ga=new Bt,fg=new we,mc=new F,xa=new F,gc=new F,fm=new Bt,Rf=new Bt,dm=new Bt,En=class extends fe{constructor(t=new ki){if(super(),this.isSprite=!0,this.type="Sprite",ao===void 0){ao=new he;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new La(n,5);ao.setIndex([0,1,2,0,2,3]),ao.setAttribute("position",new vo(i,3,0,!1)),ao.setAttribute("uv",new vo(i,2,3,!1))}this.geometry=ao,this.material=t,this.center=new Bt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lo.setFromMatrixScale(this.matrixWorld),fg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lo.multiplyScalar(-co.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;xc(mc.set(-.5,-.5,0),co,o,lo,r,s),xc(xa.set(.5,-.5,0),co,o,lo,r,s),xc(gc.set(.5,.5,0),co,o,lo,r,s),fm.set(0,0),Rf.set(1,0),dm.set(1,1);let a=t.ray.intersectTriangle(mc,xa,gc,!1,ma);if(a===null&&(xc(xa.set(-.5,.5,0),co,o,lo,r,s),Rf.set(0,1),a=t.ray.intersectTriangle(mc,gc,xa,!1,ma),a===null))return;let l=t.ray.origin.distanceTo(ma);l<t.near||l>t.far||n.push({distance:l,point:ma.clone(),uv:Ki.getInterpolation(ma,mc,xa,gc,fm,Rf,dm,new Bt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xc(e,t,n,i,r,s){ho.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(ga.x=s*ho.x-r*ho.y,ga.y=r*ho.x+s*ho.y):ga.copy(ho),e.copy(t),e.x+=ga.x,e.y+=ga.y,e.applyMatrix4(fg)}var Ui=class extends _n{constructor(t=null,n=1,i=1,r,s,o,a,l,c=An,h=An,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends ue{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},uo=new we,pm=new we,yc=[],mm=new Li,ZM=new we,ya=new yt,va=new nr,Qn=class extends yt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ZM)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,uo),mm.copy(t.boundingBox).applyMatrix4(uo),this.boundingBox.union(mm)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,uo),va.copy(t.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(va)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),t.ray.intersectsSphere(va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,uo),pm.multiplyMatrices(i,uo),ya.matrixWorld=pm,ya.raycast(t,yc);for(let o=0,a=yc.length;o<a;o++){let l=yc[o];l.instanceId=s,l.object=this,n.push(l)}yc.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(r*this.count),r,this.count,ah,xi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},If=new F,$M=new F,JM=new $t,zi=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=If.subVectors(i,n).cross($M.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(If),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||JM.getNormalMatrix(t),r=this.coplanarPoint(If).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new nr,jM=new Bt(.5,.5),vc=new F,Mo=class{constructor(t=new zi,n=new zi,i=new zi,r=new zi,s=new zi,o=new zi){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=di,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],M=s[12],v=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-o,f-h,m-p,T-M).normalize(),r[1].setComponents(c+o,f+h,m+p,T+M).normalize(),r[2].setComponents(c+a,f+u,m+x,T+v).normalize(),r[3].setComponents(c-a,f-u,m-x,T-v).normalize(),i)r[4].setComponents(l,d,g,y).normalize(),r[5].setComponents(c-l,f-d,m-g,T-y).normalize();else if(r[4].setComponents(c-l,f-d,m-g,T-y).normalize(),n===di)r[5].setComponents(c+l,f+d,m+g,T+y).normalize();else if(n===ba)r[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let n=jM.distanceTo(t.center);return os.radius=.7071067811865476+n,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(vc.x=r.normal.x>0?t.max.x:t.min.x,vc.y=r.normal.y>0?t.max.y:t.min.y,vc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Lc=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gm=new we,Nf=new Ea,Mc=new nr,_c=new F,ka=class extends fe{constructor(t=new he,n=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(r),Mc.radius+=s,t.ray.intersectsSphere(Mc)===!1)return;gm.copy(r).invert(),Nf.copy(t.ray).applyMatrix4(gm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);_c.fromBufferAttribute(u,g),xm(_c,g,l,r,t,n,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)_c.fromBufferAttribute(u,p),xm(_c,p,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xm(e,t,n,i,r,s,o){let a=Nf.distanceSqToPoint(e);if(a<n){let l=new F;Nf.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mi=class extends _n{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ua=class extends _n{constructor(t,n,i=Nr,r,s,o,a=An,l=An,c,h=mo,u=1){if(h!==mo&&h!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Na=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ir=class e extends he{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new F,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class e extends he{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;M(),o===!1&&(t>0&&v(!0),n>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function M(){let y=new F,T=new F,S=0,w=(n-t)/i;for(let C=0;C<=s;C++){let b=[],_=C/s,A=_*(n-t)+t;for(let R=0;R<=r;R++){let z=R/r,L=z*l+a,I=Math.sin(L),U=Math.cos(L);T.x=A*I,T.y=-_*i+g,T.z=A*U,u.push(T.x,T.y,T.z),y.set(I,w,U).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-_),b.push(p++)}x.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){let _=x[b][C],A=x[b+1][C],R=x[b+1][C+1],z=x[b][C+1];(t>0||b!==0)&&(h.push(_,A,z),S+=3),(n>0||b!==s-1)&&(h.push(A,R,z),S+=3)}c.addGroup(m,S,0),m+=S}function v(y){let T=p,S=new Bt,w=new F,C=0,b=y===!0?t:n,_=y===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),p++;let A=p;for(let R=0;R<=r;R++){let L=R/r*l+a,I=Math.cos(L),U=Math.sin(L);w.x=b*U,w.y=g*_,w.z=b*I,u.push(w.x,w.y,w.z),d.push(0,_,0),S.x=I*.5+.5,S.y=U*.5*_+.5,f.push(S.x,S.y),p++}for(let R=0;R<r;R++){let z=T+R,L=A+R;y===!0?h.push(L,L+1,z):h.push(L+1,L,z),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class e extends ee{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class e extends he{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(s.slice(),3)),this.setAttribute("uv",new Ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new F,y=new F,T=new F;for(let S=0;S<n.length;S+=3)f(n[S+0],v),f(n[S+1],y),f(n[S+2],T),l(v,y,T,M)}function l(M,v,y,T){let S=T+1,w=[];for(let C=0;C<=S;C++){w[C]=[];let b=M.clone().lerp(y,C/S),_=v.clone().lerp(y,C/S),A=S-C;for(let R=0;R<=A;R++)R===0&&C===S?w[C][R]=b:w[C][R]=b.clone().lerp(_,R/A)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let _=Math.floor(b/2);b%2===0?(d(w[C][_+1]),d(w[C+1][_]),d(w[C][_])):(d(w[C][_+1]),d(w[C+1][_+1]),d(w[C+1][_]))}}function c(M){let v=new F;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let M=new F;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let y=g(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;o.push(y,1-T)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],T=o[M+4],S=Math.max(v,y,T),w=Math.min(v,y,T);S>.9&&w<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let M=new F,v=new F,y=new F,T=new F,S=new Bt,w=new Bt,C=new Bt;for(let b=0,_=0;b<s.length;b+=9,_+=6){M.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),S.set(o[_+0],o[_+1]),w.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),T.copy(M).add(v).add(y).divideScalar(3);let A=g(T);x(S,_+0,M,A),x(w,_+2,v,A),x(C,_+4,y,A)}}function x(M,v,y,T){T<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Oa=class e extends Fa{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var us=class e extends Fa{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var Cn=class e extends he{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=n/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let v=0;v<c;v++){let y=v*u-s;p.push(y,-M,0),x.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,y=M+c*(m+1),T=M+1+c*(m+1),S=M+1+c*m;f.push(v,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ba=class e extends he{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,d=(n-t)/r,f=new F,p=new Bt;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let m=s+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/n+1)/2,p.y=(f.y/n+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let m=0;m<i;m++){let M=m+g,v=M,y=M+i+1,T=M+i+2,S=M+1;a.push(v,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xe=class e extends he{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],v=m/i,y=0;m===0&&o===0?y=.5/n:m===i&&l===Math.PI&&(y=-.5/n);for(let T=0;T<=n;T++){let S=T/n;u.x=-t*Math.cos(r+S*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(r+S*s)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+y,1-v),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let v=h[m][M+1],y=h[m][M],T=h[m+1][M],S=h[m+1][M+1];(m!==0||o>0)&&f.push(v,y,S),(m!==i-1||l<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wo=class e extends he{constructor(t=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let p=0;p<=r;p++){let x=p/r*s,g=f/i*Math.PI*2;u.x=(t+n*Math.cos(g))*Math.cos(x),u.y=(t+n*Math.cos(g))*Math.sin(x),u.z=n*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=r;p++){let x=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,m=(r+1)*(f-1)+p,M=(r+1)*f+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jt=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Va=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kc=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function KM(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var fs=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],t<r)break t}o=n.length;break e}if(!(t>=s)){let a=n[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends fs{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lf:s=t,a=2*n-i;break;case kf:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:o=t,l=2*i-n;break;case kf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+M*o[c+T]+v*o[l+T]+y*o[u+T];return s}},Fc=class extends fs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Oc=class extends fs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wc(n,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:wc(t.times,Array),values:wc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case _a:n=this.InterpolantFactoryMethodDiscrete;break;case Ec:n=this.InterpolantFactoryMethodLinear;break;case bc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&KM(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=n[u+p];if(x!==n[d+p]||x!==n[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ec;var Dr=class extends On{constructor(t,n,i){super(t,n,i)}};Dr.prototype.ValueTypeName="bool";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=_a;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends On{constructor(t,n,i,r){super(t,n,i,r)}};Bc.prototype.ValueTypeName="color";var Vc=class extends On{constructor(t,n,i,r){super(t,n,i,r)}};Vc.prototype.ValueTypeName="number";var Gc=class extends fs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=t*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ga=class extends On{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}};Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends On{constructor(t,n,i){super(t,n,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=_a;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends On{constructor(t,n,i,r){super(t,n,i,r)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dg=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=class extends fe{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Ha=class extends ds{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},Pf=new we,ym=new F,vm=new F,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;ym.setFromMatrixPosition(t.matrixWorld),n.position.copy(ym),vm.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(vm),n.updateMatrixWorld(),Pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ff=class extends Wa{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=Sa*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Xa=class extends ds{constructor(t,n,i=0,r=Math.PI/3,s=0,o=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ff}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Mm=new we,Ma=new F,zf=new F,Of=class extends Wa{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ma.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ma),zf.copy(i.position),zf.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(zf),i.updateMatrixWorld(),r.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Mm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mm,i.coordinateSystem,i.reversedDepth)}},ps=class extends ds{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qa=class extends Pa{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Bf=class extends Wa{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends ds{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rd="\\[\\]\\.:\\/",QM=new RegExp("["+rd+"]","g"),sd="[^"+rd+"]",t_="[^"+rd.replace("\\.","")+"]",e_=/((?:WC+[\/:])*)/.source.replace("WC",sd),n_=/(WCOD+)?/.source.replace("WCOD",t_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),s_=new RegExp("^"+e_+n_+i_+r_+"$"),o_=["material","materials","bones","map"],Vf=class{constructor(t,n,i){let r=i||Ce.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ce=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(QM,"")}static parseTrackName(t){let n=s_.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);o_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Vf;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oC=new Float32Array(1);function od(e,t,n,i){let r=a_(i);switch(n){case jf:return e*t;case ah:return e*t/r.components*r.byteLength;case lh:return e*t/r.components*r.byteLength;case Qf:return e*t*2/r.components*r.byteLength;case ch:return e*t*2/r.components*r.byteLength;case Kf:return e*t*3/r.components*r.byteLength;case ti:return e*t*4/r.components*r.byteLength;case hh:return e*t*4/r.components*r.byteLength;case Ja:case ja:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Qa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fh:case ph:return Math.max(e,16)*Math.max(t,8)/4;case uh:case dh:return Math.max(e,8)*Math.max(t,8)/2;case mh:case gh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case zh:case Dh:case Lh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case kh:case Uh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Nh:case Fh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function a_(e){switch(e){case gi:case Yf:return{byteLength:1,components:1};case So:case Zf:case To:return{byteLength:2,components:1};case sh:case oh:return{byteLength:2,components:4};case Nr:case rh:case xi:return{byteLength:4,components:1};case $f:case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ng(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function f_(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,M_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,__=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,A_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,E_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,F_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,J_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ew=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ow=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,uw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_w=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ww=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Aw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ew=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Uw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ow=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ww=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$w=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ab=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_b=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ab=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Eb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ib=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Db=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ub=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ob=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:d_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:x_,alphatest_pars_fragment:y_,aomap_fragment:v_,aomap_pars_fragment:M_,batching_pars_vertex:__,batching_vertex:w_,begin_vertex:b_,beginnormal_vertex:S_,bsdfs:T_,iridescence_fragment:A_,bumpmap_pars_fragment:E_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:I_,clipping_planes_vertex:P_,color_fragment:z_,color_pars_fragment:D_,color_pars_vertex:L_,color_vertex:k_,common:U_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:F_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:V_,emissivemap_pars_fragment:G_,colorspace_fragment:H_,colorspace_pars_fragment:W_,envmap_fragment:X_,envmap_common_pars_fragment:q_,envmap_pars_fragment:Y_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:sw,envmap_vertex:$_,fog_vertex:J_,fog_pars_vertex:j_,fog_fragment:K_,fog_pars_fragment:Q_,gradientmap_pars_fragment:tw,lightmap_pars_fragment:ew,lights_lambert_fragment:nw,lights_lambert_pars_fragment:iw,lights_pars_begin:rw,lights_toon_fragment:ow,lights_toon_pars_fragment:aw,lights_phong_fragment:lw,lights_phong_pars_fragment:cw,lights_physical_fragment:hw,lights_physical_pars_fragment:uw,lights_fragment_begin:fw,lights_fragment_maps:dw,lights_fragment_end:pw,logdepthbuf_fragment:mw,logdepthbuf_pars_fragment:gw,logdepthbuf_pars_vertex:xw,logdepthbuf_vertex:yw,map_fragment:vw,map_pars_fragment:Mw,map_particle_fragment:_w,map_particle_pars_fragment:ww,metalnessmap_fragment:bw,metalnessmap_pars_fragment:Sw,morphinstance_vertex:Tw,morphcolor_vertex:Aw,morphnormal_vertex:Ew,morphtarget_pars_vertex:Cw,morphtarget_vertex:Rw,normal_fragment_begin:Iw,normal_fragment_maps:Pw,normal_pars_fragment:zw,normal_pars_vertex:Dw,normal_vertex:Lw,normalmap_pars_fragment:kw,clearcoat_normal_fragment_begin:Uw,clearcoat_normal_fragment_maps:Nw,clearcoat_pars_fragment:Fw,iridescence_pars_fragment:Ow,opaque_fragment:Bw,packing:Vw,premultiplied_alpha_fragment:Gw,project_vertex:Hw,dithering_fragment:Ww,dithering_pars_fragment:Xw,roughnessmap_fragment:qw,roughnessmap_pars_fragment:Yw,shadowmap_pars_fragment:Zw,shadowmap_pars_vertex:$w,shadowmap_vertex:Jw,shadowmask_pars_fragment:jw,skinbase_vertex:Kw,skinning_pars_vertex:Qw,skinning_vertex:tb,skinnormal_vertex:eb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:rb,tonemapping_pars_fragment:sb,transmission_fragment:ob,transmission_pars_fragment:ab,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:hb,worldpos_vertex:ub,background_vert:fb,background_frag:db,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:xb,depth_vert:yb,depth_frag:vb,distanceRGBA_vert:Mb,distanceRGBA_frag:_b,equirect_vert:wb,equirect_frag:bb,linedashed_vert:Sb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Eb,meshlambert_vert:Cb,meshlambert_frag:Rb,meshmatcap_vert:Ib,meshmatcap_frag:Pb,meshnormal_vert:zb,meshnormal_frag:Db,meshphong_vert:Lb,meshphong_frag:kb,meshphysical_vert:Ub,meshphysical_frag:Nb,meshtoon_vert:Fb,meshtoon_frag:Ob,points_vert:Bb,points_frag:Vb,shadow_vert:Gb,shadow_frag:Hb,sprite_vert:Wb,sprite_frag:Xb},ut={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Fi={basic:{uniforms:fn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:fn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new _t(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:fn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:fn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:fn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new _t(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:fn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:fn([ut.points,ut.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:fn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:fn([ut.common,ut.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:fn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:fn([ut.sprite,ut.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:fn([ut.common,ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:fn([ut.lights,ut.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Fi.physical={uniforms:fn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Vh={r:0,b:0,g:0},ys=new Kn,qb=new we;function Yb(e,t,n,i,r,s,o){let a=new _t(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?n:t).get(y)),y}function x(v){let y=!1,T=p(v);T===null?m(a,l):T&&T.isColor&&(m(T,1),y=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(v,y){let T=p(y);T&&(T.isCubeTexture||T.mapping===Ya)?(h===void 0&&(h=new yt(new Ve(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:xs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(ys)),h.material.toneMapped=ae.getTransfer(T.colorSpace)!==xe,(u!==T||d!==T.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=e.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new yt(new Cn(2,2),new We({name:"BackgroundMaterial",uniforms:xs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ae.getTransfer(T.colorSpace)!==xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(Vh,id(e)),i.buffers.color.setClear(Vh.r,Vh.g,Vh.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:g,dispose:M}}function Zb(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,A,R,z,L){let I=!1,U=u(z,R,A);s!==U&&(s=U,c(s.object)),I=f(_,z,R,L),I&&p(_,z,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(_,A,R,z),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(_){return e.bindVertexArray(_)}function h(_){return e.deleteVertexArray(_)}function u(_,A,R){let z=R.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let I=L[A.id];I===void 0&&(I={},L[A.id]=I);let U=I[z];return U===void 0&&(U=d(l()),I[z]=U),U}function d(_){let A=[],R=[],z=[];for(let L=0;L<n;L++)A[L]=0,R[L]=0,z[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,A,R,z){let L=s.attributes,I=A.attributes,U=0,O=R.getAttributes();for(let B in O)if(O[B].location>=0){let H=L[B],j=I[B];if(j===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),H===void 0||H.attribute!==j||j&&H.data!==j.data)return!0;U++}return s.attributesNum!==U||s.index!==z}function p(_,A,R,z){let L={},I=A.attributes,U=0,O=R.getAttributes();for(let B in O)if(O[B].location>=0){let H=I[B];H===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let j={};j.attribute=H,H&&H.data&&(j.data=H.data),L[B]=j,U++}s.attributes=L,s.attributesNum=U,s.index=z}function x(){let _=s.newAttributes;for(let A=0,R=_.length;A<R;A++)_[A]=0}function g(_){m(_,0)}function m(_,A){let R=s.newAttributes,z=s.enabledAttributes,L=s.attributeDivisors;R[_]=1,z[_]===0&&(e.enableVertexAttribArray(_),z[_]=1),L[_]!==A&&(e.vertexAttribDivisor(_,A),L[_]=A)}function M(){let _=s.newAttributes,A=s.enabledAttributes;for(let R=0,z=A.length;R<z;R++)A[R]!==_[R]&&(e.disableVertexAttribArray(R),A[R]=0)}function v(_,A,R,z,L,I,U){U===!0?e.vertexAttribIPointer(_,A,R,L,I):e.vertexAttribPointer(_,A,R,z,L,I)}function y(_,A,R,z){x();let L=z.attributes,I=R.getAttributes(),U=A.defaultAttributeValues;for(let O in I){let B=I[O];if(B.location>=0){let Z=L[O];if(Z===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){let H=Z.normalized,j=Z.itemSize,rt=t.get(Z);if(rt===void 0)continue;let ft=rt.buffer,Ut=rt.type,Lt=rt.bytesPerElement,J=Ut===e.INT||Ut===e.UNSIGNED_INT||Z.gpuType===rh;if(Z.isInterleavedBufferAttribute){let nt=Z.data,xt=nt.stride,Vt=Z.offset;if(nt.isInstancedInterleavedBuffer){for(let zt=0;zt<B.locationSize;zt++)m(B.location+zt,nt.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let zt=0;zt<B.locationSize;zt++)g(B.location+zt);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let zt=0;zt<B.locationSize;zt++)v(B.location+zt,j/B.locationSize,Ut,H,xt*Lt,(Vt+j/B.locationSize*zt)*Lt,J)}else{if(Z.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)m(B.location+nt,Z.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let nt=0;nt<B.locationSize;nt++)v(B.location+nt,j/B.locationSize,Ut,H,j*Lt,j/B.locationSize*nt*Lt,J)}}else if(U!==void 0){let H=U[O];if(H!==void 0)switch(H.length){case 2:e.vertexAttrib2fv(B.location,H);break;case 3:e.vertexAttrib3fv(B.location,H);break;case 4:e.vertexAttrib4fv(B.location,H);break;default:e.vertexAttrib1fv(B.location,H)}}}}M()}function T(){C();for(let _ in i){let A=i[_];for(let R in A){let z=A[R];for(let L in z)h(z[L].object),delete z[L];delete A[R]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let R in A){let z=A[R];for(let L in z)h(z[L].object),delete z[L];delete A[R]}delete i[_.id]}function w(_){for(let A in i){let R=i[A];if(R[_.id]===void 0)continue;let z=R[_.id];for(let L in z)h(z[L].object),delete z[L];delete R[_.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function $b(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];n.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jb(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==ti&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==gi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==xi&&!C)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function jb(e){let t=this,n=null,i=0,r=!1,s=!1,o=new zi,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=e.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let M=s?0:i,v=M*4,y=m.clippingState||null;l.value=y,y=h(p,d,v,f);for(let T=0;T!==v;++T)y[T]=n[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Kb(e){let t=new WeakMap;function n(o,a){return a===eh?o.mapping=ms:a===nh&&(o.mapping=gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===eh||a===nh)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dc(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Ro=4,pg=[.125,.215,.35,.446,.526,.582],_s=20,ad=new qa,mg=new _t,ld=null,cd=0,hd=0,ud=!1,Ms=(1+Math.sqrt(5))/2,Co=1/Ms,gg=[new F(-Ms,Co,0),new F(Ms,Co,0),new F(-Co,0,Ms),new F(Co,0,Ms),new F(0,Ms,-Co),new F(0,Ms,Co),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Qb=new F,Wh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=Qb}=s;ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ld,cd,hd),this._renderer.xr.enabled=ud,t.scissorTest=!1,Gh(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:To,format:ti,colorSpace:hs,depthBuffer:!1},r=xg(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xg(t,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tS(s)),this._blurMaterial=eS(s,t,n)}return r}_compileMaterial(t){let n=new yt(this._lodPlanes[0],t);this._renderer.compile(n,ad)}_sceneToCubeUV(t,n,i,r,s){let l=new Ke(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(mg),u.toneMapping=sr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new De({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new yt(new Ve,x),m=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(mg),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let T=this._cubeSize;Gh(r,y*T,v>2?T:0,T,T),u.setRenderTarget(r),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===ms||t.mapping===gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Gh(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,ad)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gg[(r-s-1)%gg.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new yt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_s-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):_s;g>_s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_s}`);let m=[],M=0;for(let w=0;w<_s;++w){let C=w/x,b=Math.exp(-C*C/2);m.push(b),w===0?M+=b:w<g&&(M+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let y=this._sizeLods[r],T=3*y*(r>v-Ro?r-v+Ro:0),S=4*(this._cubeSize-y);Gh(n,T,S,3*y,2*y),l.setRenderTarget(n),l.render(u,ad)}};function tS(e){let t=[],n=[],i=[],r=e,s=e-Ro+1+pg.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>e-Ro?l=pg[o-e+Ro-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),v=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,C=S>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(b,x*p*S),v.set(d,g*p*S);let _=[S,S,S,S,S,S];y.set(_,m*p*S)}let T=new he;T.setAttribute("position",new ue(M,x)),T.setAttribute("uv",new ue(v,g)),T.setAttribute("faceIndex",new ue(y,m)),t.push(T),r>Ro&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function xg(e,t,n){let i=new jn(e,t,n);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gh(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function eS(e,t,n){let i=new Float32Array(_s),r=new F(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function yg(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function vg(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_d(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function _d(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nS(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===eh||l===nh,h=l===ms||l===gs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Wh(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(n===null&&(n=new Wh(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function iS(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&go("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function rS(e,t,n,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],e.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let T=M[v+0],S=M[v+1],w=M[v+2];d.push(T,S,S,w,w,T)}}else if(p!==void 0){let M=p.array;x=p.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let T=v+0,S=v+1,w=v+2;d.push(T,S,S,w,w,T)}}else return;let g=new(nd(d)?Ia:Ra)(d,1);g.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sS(e,t,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,s,d*o),n.update(f,i,1)}function c(d,f,p){p!==0&&(e.drawElementsInstanced(i,f,s,d*o,p),n.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];n.update(g,i,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];n.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function oS(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function aS(e,t,n){let i=new WeakMap,r=new ce;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*u),w=new Aa(S,y,T,u);w.type=xi,w.needsUpdate=!0;let C=v*4;for(let _=0;_<u;_++){let A=g[_],R=m[_],z=M[_],L=y*T*4*_;for(let I=0;I<A.count;I++){let U=I*C;f===!0&&(r.fromBufferAttribute(A,I),S[L+U+0]=r.x,S[L+U+1]=r.y,S[L+U+2]=r.z,S[L+U+3]=0),p===!0&&(r.fromBufferAttribute(R,I),S[L+U+4]=r.x,S[L+U+5]=r.y,S[L+U+6]=r.z,S[L+U+7]=0),x===!0&&(r.fromBufferAttribute(z,I),S[L+U+8]=r.x,S[L+U+9]=r.y,S[L+U+10]=r.z,S[L+U+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:w,size:new Bt(y,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function lS(e,t,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Fg=new _n,Mg=new Ua(1,1),Og=new Aa,Bg=new Pc,Vg=new za,_g=[],wg=[],bg=new Float32Array(16),Sg=new Float32Array(9),Tg=new Float32Array(4);function Po(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=_g[r];if(s===void 0&&(s=new Float32Array(r),_g[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function qe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ye(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function qh(e,t){let n=wg[t];n===void 0&&(n=new Int32Array(t),wg[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function cS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qe(n,t))return;e.uniform2fv(this.addr,t),Ye(n,t)}}function uS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(qe(n,t))return;e.uniform3fv(this.addr,t),Ye(n,t)}}function fS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qe(n,t))return;e.uniform4fv(this.addr,t),Ye(n,t)}}function dS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ye(n,t)}else{if(qe(n,i))return;Tg.set(i),e.uniformMatrix2fv(this.addr,!1,Tg),Ye(n,i)}}function pS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ye(n,t)}else{if(qe(n,i))return;Sg.set(i),e.uniformMatrix3fv(this.addr,!1,Sg),Ye(n,i)}}function mS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ye(n,t)}else{if(qe(n,i))return;bg.set(i),e.uniformMatrix4fv(this.addr,!1,bg),Ye(n,i)}}function gS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qe(n,t))return;e.uniform2iv(this.addr,t),Ye(n,t)}}function yS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qe(n,t))return;e.uniform3iv(this.addr,t),Ye(n,t)}}function vS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qe(n,t))return;e.uniform4iv(this.addr,t),Ye(n,t)}}function MS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _S(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qe(n,t))return;e.uniform2uiv(this.addr,t),Ye(n,t)}}function wS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qe(n,t))return;e.uniform3uiv(this.addr,t),Ye(n,t)}}function bS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qe(n,t))return;e.uniform4uiv(this.addr,t),Ye(n,t)}}function SS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(Mg.compareFunction=td,s=Mg):s=Fg,n.setTexture2D(t||s,r)}function TS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Bg,r)}function AS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Vg,r)}function ES(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Og,r)}function CS(e){switch(e){case 5126:return cS;case 35664:return hS;case 35665:return uS;case 35666:return fS;case 35674:return dS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return xS;case 35668:case 35672:return yS;case 35669:case 35673:return vS;case 5125:return MS;case 36294:return _S;case 36295:return wS;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return SS;case 35679:case 36299:case 36307:return TS;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return ES}}function RS(e,t){e.uniform1fv(this.addr,t)}function IS(e,t){let n=Po(t,this.size,2);e.uniform2fv(this.addr,n)}function PS(e,t){let n=Po(t,this.size,3);e.uniform3fv(this.addr,n)}function zS(e,t){let n=Po(t,this.size,4);e.uniform4fv(this.addr,n)}function DS(e,t){let n=Po(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function LS(e,t){let n=Po(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function kS(e,t){let n=Po(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function US(e,t){e.uniform1iv(this.addr,t)}function NS(e,t){e.uniform2iv(this.addr,t)}function FS(e,t){e.uniform3iv(this.addr,t)}function OS(e,t){e.uniform4iv(this.addr,t)}function BS(e,t){e.uniform1uiv(this.addr,t)}function VS(e,t){e.uniform2uiv(this.addr,t)}function GS(e,t){e.uniform3uiv(this.addr,t)}function HS(e,t){e.uniform4uiv(this.addr,t)}function WS(e,t,n){let i=this.cache,r=t.length,s=qh(n,r);qe(i,s)||(e.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||Fg,s[o])}function XS(e,t,n){let i=this.cache,r=t.length,s=qh(n,r);qe(i,s)||(e.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||Bg,s[o])}function qS(e,t,n){let i=this.cache,r=t.length,s=qh(n,r);qe(i,s)||(e.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||Vg,s[o])}function YS(e,t,n){let i=this.cache,r=t.length,s=qh(n,r);qe(i,s)||(e.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||Og,s[o])}function ZS(e){switch(e){case 5126:return RS;case 35664:return IS;case 35665:return PS;case 35666:return zS;case 35674:return DS;case 35675:return LS;case 35676:return kS;case 5124:case 35670:return US;case 35667:case 35671:return NS;case 35668:case 35672:return FS;case 35669:case 35673:return OS;case 5125:return BS;case 36294:return VS;case 36295:return GS;case 36296:return HS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return XS;case 35680:case 36300:case 36308:case 36293:return qS;case 36289:case 36303:case 36311:case 36292:return YS}}var dd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=CS(n.type)}},pd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ZS(n.type)}},md=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,n[a.id],i)}}},fd=/(\w+)(\])?(\[|\.)?/g;function Ag(e,t){e.seq.push(t),e.map[t.id]=t}function $S(e,t,n){let i=e.name,r=i.length;for(fd.lastIndex=0;;){let s=fd.exec(i),o=fd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ag(n,c===void 0?new dd(a,e,t):new pd(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new md(a),Ag(n,u)),n=u}}}var Io=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);$S(s,o,this)}}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in n&&i.push(o)}return i}};function Eg(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var JS=37297,jS=0;function KS(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Cg=new $t;function QS(e){ae._getMatrix(Cg,ae.workingColorSpace,e);let t=`mat3( ${Cg.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case wa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Rg(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+KS(e.getShaderSource(t),a)}else return s}function t2(e,t){let n=QS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function e2(e,t){let n;switch(t){case Wm:n="Linear";break;case Xm:n="Reinhard";break;case qm:n="Cineon";break;case Ym:n="ACESFilmic";break;case $m:n="AgX";break;case Jm:n="Neutral";break;case Zm:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Hh=new F;function n2(){ae.getLuminanceCoefficients(Hh);let e=Hh.x.toFixed(4),t=Hh.y.toFixed(4),n=Hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function r2(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function s2(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function tl(e){return e!==""}function Ig(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(e){return e.replace(o2,l2)}var a2=new Map;function l2(e,t){let n=te[t];if(n===void 0){let i=a2.get(t);if(i!==void 0)n=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gd(n)}var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(e){return e.replace(c2,h2)}function h2(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Dg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u2(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===bm?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function f2(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d2(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===gs&&(t="ENVMAP_MODE_REFRACTION"),t}function p2(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case Gm:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function m2(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function g2(e,t,n,i){let r=e.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=u2(n),c=f2(n),h=d2(n),u=p2(n),d=m2(n),f=i2(n),p=r2(s),x=r.createProgram(),g,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(tl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(tl).join(`
`),m.length>0&&(m+=`
`)):(g=[Dg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),m=[Dg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==sr?"#define TONE_MAPPING":"",n.toneMapping!==sr?te.tonemapping_pars_fragment:"",n.toneMapping!==sr?e2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,t2("linearToOutputTexel",n.outputColorSpace),n2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(tl).join(`
`)),o=gd(o),o=Ig(o,n),o=Pg(o,n),a=gd(a),a=Ig(a,n),a=Pg(a,n),o=zg(o),a=zg(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+g+o,y=M+m+a,T=Eg(r,r.VERTEX_SHADER,v),S=Eg(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,S),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(A){if(e.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(T)||"",L=r.getShaderInfoLog(S)||"",I=R.trim(),U=z.trim(),O=L.trim(),B=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,T,S);else{let H=Rg(r,T,"vertex"),j=Rg(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+H+`
`+j)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||O==="")&&(Z=!1);Z&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:U,prefix:g},fragmentShader:{log:O,prefix:m}})}r.deleteShader(T),r.deleteShader(S),C=new Io(r,x),b=s2(r,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,JS)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var x2=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new yd(t),n.set(t,i)),i}},yd=class{constructor(t){this.id=x2++,this.code=t,this.usedTimes=0}};function y2(e,t,n,i,r,s,o){let a=new Ca,l=new xd,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,A,R,z){let L=R.fog,I=z.geometry,U=b.isMeshStandardMaterial?R.environment:null,O=(b.isMeshStandardMaterial?n:t).get(b.envMap||U),B=O&&O.mapping===Ya?O.image.height:null,Z=p[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let H=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=H!==void 0?H.length:0,rt=0;I.morphAttributes.position!==void 0&&(rt=1),I.morphAttributes.normal!==void 0&&(rt=2),I.morphAttributes.color!==void 0&&(rt=3);let ft,Ut,Lt,J;if(Z){let pe=Fi[Z];ft=pe.vertexShader,Ut=pe.fragmentShader}else ft=b.vertexShader,Ut=b.fragmentShader,l.update(b),Lt=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let nt=e.getRenderTarget(),xt=e.state.buffers.depth.getReversed(),Vt=z.isInstancedMesh===!0,zt=z.isBatchedMesh===!0,se=!!b.map,cn=!!b.matcap,N=!!O,Ie=!!b.aoMap,Zt=!!b.lightMap,Xt=!!b.bumpMap,Tt=!!b.normalMap,Pe=!!b.displacementMap,At=!!b.emissiveMap,Qt=!!b.metalnessMap,Je=!!b.roughnessMap,Be=b.anisotropy>0,k=b.clearcoat>0,E=b.dispersion>0,X=b.iridescence>0,Q=b.sheen>0,it=b.transmission>0,K=Be&&!!b.anisotropyMap,Pt=k&&!!b.clearcoatMap,ct=k&&!!b.clearcoatNormalMap,Ct=k&&!!b.clearcoatRoughnessMap,Rt=X&&!!b.iridescenceMap,at=X&&!!b.iridescenceThicknessMap,mt=Q&&!!b.sheenColorMap,Gt=Q&&!!b.sheenRoughnessMap,It=!!b.specularMap,dt=!!b.specularColorMap,Jt=!!b.specularIntensityMap,V=it&&!!b.transmissionMap,lt=it&&!!b.thicknessMap,ht=!!b.gradientMap,vt=!!b.alphaMap,st=b.alphaTest>0,et=!!b.alphaHash,bt=!!b.extensions,Yt=sr;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Yt=e.toneMapping);let Se={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:Ut,defines:b.defines,customVertexShaderID:Lt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:zt,batchingColor:zt&&z._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&z.instanceColor!==null,instancingMorph:Vt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:hs,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:cn,envMap:N,envMapMode:N&&O.mapping,envMapCubeUVHeight:B,aoMap:Ie,lightMap:Zt,bumpMap:Xt,normalMap:Tt,displacementMap:d&&Pe,emissiveMap:At,normalMapObjectSpace:Tt&&b.normalMapType===tg,normalMapTangentSpace:Tt&&b.normalMapType===Oh,metalnessMap:Qt,roughnessMap:Je,anisotropy:Be,anisotropyMap:K,clearcoat:k,clearcoatMap:Pt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Ct,dispersion:E,iridescence:X,iridescenceMap:Rt,iridescenceThicknessMap:at,sheen:Q,sheenColorMap:mt,sheenRoughnessMap:Gt,specularMap:It,specularColorMap:dt,specularIntensityMap:Jt,transmission:it,transmissionMap:V,thicknessMap:lt,gradientMap:ht,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:st,alphaHash:et,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:Ie&&x(b.aoMap.channel),lightMapUv:Zt&&x(b.lightMap.channel),bumpMapUv:Xt&&x(b.bumpMap.channel),normalMapUv:Tt&&x(b.normalMap.channel),displacementMapUv:Pe&&x(b.displacementMap.channel),emissiveMapUv:At&&x(b.emissiveMap.channel),metalnessMapUv:Qt&&x(b.metalnessMap.channel),roughnessMapUv:Je&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Pt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(b.sheenRoughnessMap.channel),specularMapUv:It&&x(b.specularMap.channel),specularColorMapUv:dt&&x(b.specularColorMap.channel),specularIntensityMapUv:Jt&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:lt&&x(b.thicknessMap.channel),alphaMapUv:vt&&x(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Tt||Be),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!I.attributes.uv&&(se||vt),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:z.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Yt,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ne,flipSided:b.side===wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)_.push(A),_.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(M(_,b),v(_,b),_.push(e.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=p[b.type],A;if(_){let R=Fi[_];A=ug.clone(R.uniforms)}else A=b.uniforms;return A}function T(b,_){let A;for(let R=0,z=h.length;R<z;R++){let L=h[R];if(L.cacheKey===_){A=L,++A.usedTimes;break}}return A===void 0&&(A=new g2(e,_,b,s),h.push(A)),A}function S(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:C}}function v2(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function M2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Lg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function kg(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,d,f,p,x,g){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):n.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):n.unshift(m)}function c(u,d){n.length>1&&n.sort(u||M2),i.length>1&&i.sort(d||Lg),r.length>1&&r.sort(d||Lg)}function h(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function _2(){let e=new WeakMap;function t(i,r){let s=e.get(i),o;return s===void 0?(o=new kg,e.set(i,[o])):r>=s.length?(o=new kg,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function w2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new _t};break;case"SpotLight":n={position:new F,direction:new F,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new _t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":n={color:new _t,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function b2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var S2=0;function T2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function A2(e){let t=new w2,n=b2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new we,o=new we;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,v=0,y=0,T=0,S=0,w=0;c.sort(T2);for(let b=0,_=c.length;b<_;b++){let A=c[b],R=A.color,z=A.intensity,L=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*z,u+=R.g*z,d+=R.b*z;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],z);w++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,B=n.get(A);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=A.shadow.matrix,M++}i.directional[f]=U,f++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(R).multiplyScalar(z),U.distance=L,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[x]=U;let O=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,O.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=O.matrix,A.castShadow){let B=n.get(A);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=I,y++}x++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(R).multiplyScalar(z),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=U,g++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let O=A.shadow,B=n.get(A);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=I,i.pointShadowMatrix[p]=A.shadow.matrix,v++}i.point[p]=U,p++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(z),U.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[m]=U,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=w,i.version=S2++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ug(e){let t=new A2(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function E2(e){let t=new WeakMap;function n(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Ug(e),t.set(r,[a])):s>=o.length?(a=new Ug(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var C2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I2(e,t,n){let i=new Mo,r=new Bt,s=new Bt,o=new ce,a=new kc({depthPacking:Qm}),l=new Uc,c={},h=n.maxTextureSize,u={[tr]:wn,[wn]:tr,[Ne]:Ne},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:C2,fragmentShader:R2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new he;p.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let m=this.type;this.render=function(S,w,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=e.getRenderTarget(),_=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),R=e.state;R.setBlending(rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=m!==Ni&&this.type===Ni,L=m===Ni&&this.type!==Ni;for(let I=0,U=S.length;I<U;I++){let O=S[I],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let Z=B.getFrameExtents();if(r.multiply(Z),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,B.mapSize.y=s.y)),B.map===null||z===!0||L===!0){let j=this.type!==Ni?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new jn(r.x,r.y,j),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}e.setRenderTarget(B.map),e.clear();let H=B.getViewportCount();for(let j=0;j<H;j++){let rt=B.getViewport(j);o.set(s.x*rt.x,s.y*rt.y,s.x*rt.z,s.y*rt.w),R.viewport(o),B.updateMatrices(O,j),i=B.getFrustum(),y(w,C,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Ni&&M(B,C),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(b,_,A)};function M(S,w){let C=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new jn(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(w,null,C,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(w,null,C,f,x,null)}function v(S,w,C,b){let _=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?l:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=_.uuid,z=w.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let I=L[z];I===void 0&&(I=_.clone(),L[z]=I,w.addEventListener("dispose",T)),_=I}if(_.visible=w.visible,_.wireframe=w.wireframe,b===Ni?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=e.properties.get(_);R.light=C}return _}function y(S,w,C,b,_){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Ni)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let z=t.update(S),L=S.material;if(Array.isArray(L)){let I=z.groups;for(let U=0,O=I.length;U<O;U++){let B=I[U],Z=L[B.materialIndex];if(Z&&Z.visible){let H=v(S,Z,b,_);S.onBeforeShadow(e,S,w,C,z,H,B),e.renderBufferDirect(C,null,z,H,S,B),S.onAfterShadow(e,S,w,C,z,H,B)}}}else if(L.visible){let I=v(S,L,b,_);S.onBeforeShadow(e,S,w,C,z,I,null),e.renderBufferDirect(C,null,z,I,S,null),S.onAfterShadow(e,S,w,C,z,I,null)}}let R=S.children;for(let z=0,L=R.length;z<L;z++)y(R[z],w,C,b,_)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let b=c[C],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var P2={[Yc]:Zc,[$c]:Kc,[Jc]:Qc,[cs]:jc,[Zc]:Yc,[Kc]:$c,[Qc]:Jc,[jc]:cs};function z2(e,t){function n(){let V=!1,lt=new ce,ht=null,vt=new ce(0,0,0,0);return{setMask:function(st){ht!==st&&!V&&(e.colorMask(st,st,st,st),ht=st)},setLocked:function(st){V=st},setClear:function(st,et,bt,Yt,Se){Se===!0&&(st*=Yt,et*=Yt,bt*=Yt),lt.set(st,et,bt,Yt),vt.equals(lt)===!1&&(e.clearColor(st,et,bt,Yt),vt.copy(lt))},reset:function(){V=!1,ht=null,vt.set(-1,0,0,0)}}}function i(){let V=!1,lt=!1,ht=null,vt=null,st=null;return{setReversed:function(et){if(lt!==et){let bt=t.get("EXT_clip_control");et?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),lt=et;let Yt=st;st=null,this.setClear(Yt)}},getReversed:function(){return lt},setTest:function(et){et?nt(e.DEPTH_TEST):xt(e.DEPTH_TEST)},setMask:function(et){ht!==et&&!V&&(e.depthMask(et),ht=et)},setFunc:function(et){if(lt&&(et=P2[et]),vt!==et){switch(et){case Yc:e.depthFunc(e.NEVER);break;case Zc:e.depthFunc(e.ALWAYS);break;case $c:e.depthFunc(e.LESS);break;case cs:e.depthFunc(e.LEQUAL);break;case Jc:e.depthFunc(e.EQUAL);break;case jc:e.depthFunc(e.GEQUAL);break;case Kc:e.depthFunc(e.GREATER);break;case Qc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}vt=et}},setLocked:function(et){V=et},setClear:function(et){st!==et&&(lt&&(et=1-et),e.clearDepth(et),st=et)},reset:function(){V=!1,ht=null,vt=null,st=null,lt=!1}}}function r(){let V=!1,lt=null,ht=null,vt=null,st=null,et=null,bt=null,Yt=null,Se=null;return{setTest:function(pe){V||(pe?nt(e.STENCIL_TEST):xt(e.STENCIL_TEST))},setMask:function(pe){lt!==pe&&!V&&(e.stencilMask(pe),lt=pe)},setFunc:function(pe,Xi,Ai){(ht!==pe||vt!==Xi||st!==Ai)&&(e.stencilFunc(pe,Xi,Ai),ht=pe,vt=Xi,st=Ai)},setOp:function(pe,Xi,Ai){(et!==pe||bt!==Xi||Yt!==Ai)&&(e.stencilOp(pe,Xi,Ai),et=pe,bt=Xi,Yt=Ai)},setLocked:function(pe){V=pe},setClear:function(pe){Se!==pe&&(e.clearStencil(pe),Se=pe)},reset:function(){V=!1,lt=null,ht=null,vt=null,st=null,et=null,bt=null,Yt=null,Se=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,v=null,y=null,T=null,S=null,w=new _t(0,0,0),C=0,b=!1,_=null,A=null,R=null,z=null,L=null,I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,B=e.getParameter(e.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=O>=2);let Z=null,H={},j=e.getParameter(e.SCISSOR_BOX),rt=e.getParameter(e.VIEWPORT),ft=new ce().fromArray(j),Ut=new ce().fromArray(rt);function Lt(V,lt,ht,vt){let st=new Uint8Array(4),et=e.createTexture();e.bindTexture(V,et),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let bt=0;bt<ht;bt++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(lt,0,e.RGBA,1,1,vt,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(lt+bt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return et}let J={};J[e.TEXTURE_2D]=Lt(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=Lt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=Lt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=Lt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(e.DEPTH_TEST),o.setFunc(cs),Xt(!1),Tt(Gf),nt(e.CULL_FACE),Ie(rr);function nt(V){h[V]!==!0&&(e.enable(V),h[V]=!0)}function xt(V){h[V]!==!1&&(e.disable(V),h[V]=!1)}function Vt(V,lt){return u[V]!==lt?(e.bindFramebuffer(V,lt),u[V]=lt,V===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=lt),V===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=lt),!0):!1}function zt(V,lt){let ht=f,vt=!1;if(V){ht=d.get(lt),ht===void 0&&(ht=[],d.set(lt,ht));let st=V.textures;if(ht.length!==st.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let et=0,bt=st.length;et<bt;et++)ht[et]=e.COLOR_ATTACHMENT0+et;ht.length=st.length,vt=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,vt=!0);vt&&e.drawBuffers(ht)}function se(V){return p!==V?(e.useProgram(V),p=V,!0):!1}let cn={[Pr]:e.FUNC_ADD,[Tm]:e.FUNC_SUBTRACT,[Am]:e.FUNC_REVERSE_SUBTRACT};cn[Em]=e.MIN,cn[Cm]=e.MAX;let N={[Rm]:e.ZERO,[Im]:e.ONE,[Pm]:e.SRC_COLOR,[Sc]:e.SRC_ALPHA,[Nm]:e.SRC_ALPHA_SATURATE,[km]:e.DST_COLOR,[Dm]:e.DST_ALPHA,[zm]:e.ONE_MINUS_SRC_COLOR,[Tc]:e.ONE_MINUS_SRC_ALPHA,[Um]:e.ONE_MINUS_DST_COLOR,[Lm]:e.ONE_MINUS_DST_ALPHA,[Fm]:e.CONSTANT_COLOR,[Om]:e.ONE_MINUS_CONSTANT_COLOR,[Bm]:e.CONSTANT_ALPHA,[Vm]:e.ONE_MINUS_CONSTANT_ALPHA};function Ie(V,lt,ht,vt,st,et,bt,Yt,Se,pe){if(V===rr){x===!0&&(xt(e.BLEND),x=!1);return}if(x===!1&&(nt(e.BLEND),x=!0),V!==Sm){if(V!==g||pe!==b){if((m!==Pr||y!==Pr)&&(e.blendEquation(e.FUNC_ADD),m=Pr,y=Pr),pe)switch(V){case ls:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kr:e.blendFunc(e.ONE,e.ONE);break;case Wf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ls:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,v=null,T=null,S=null,w.set(0,0,0),C=0,g=V,b=pe}return}st=st||lt,et=et||ht,bt=bt||vt,(lt!==m||st!==y)&&(e.blendEquationSeparate(cn[lt],cn[st]),m=lt,y=st),(ht!==M||vt!==v||et!==T||bt!==S)&&(e.blendFuncSeparate(N[ht],N[vt],N[et],N[bt]),M=ht,v=vt,T=et,S=bt),(Yt.equals(w)===!1||Se!==C)&&(e.blendColor(Yt.r,Yt.g,Yt.b,Se),w.copy(Yt),C=Se),g=V,b=!1}function Zt(V,lt){V.side===Ne?xt(e.CULL_FACE):nt(e.CULL_FACE);let ht=V.side===wn;lt&&(ht=!ht),Xt(ht),V.blending===ls&&V.transparent===!1?Ie(rr):Ie(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let vt=V.stencilWrite;a.setTest(vt),vt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),At(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?nt(e.SAMPLE_ALPHA_TO_COVERAGE):xt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(V){_!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),_=V)}function Tt(V){V!==_m?(nt(e.CULL_FACE),V!==A&&(V===Gf?e.cullFace(e.BACK):V===wm?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xt(e.CULL_FACE),A=V}function Pe(V){V!==R&&(U&&e.lineWidth(V),R=V)}function At(V,lt,ht){V?(nt(e.POLYGON_OFFSET_FILL),(z!==lt||L!==ht)&&(e.polygonOffset(lt,ht),z=lt,L=ht)):xt(e.POLYGON_OFFSET_FILL)}function Qt(V){V?nt(e.SCISSOR_TEST):xt(e.SCISSOR_TEST)}function Je(V){V===void 0&&(V=e.TEXTURE0+I-1),Z!==V&&(e.activeTexture(V),Z=V)}function Be(V,lt,ht){ht===void 0&&(Z===null?ht=e.TEXTURE0+I-1:ht=Z);let vt=H[ht];vt===void 0&&(vt={type:void 0,texture:void 0},H[ht]=vt),(vt.type!==V||vt.texture!==lt)&&(Z!==ht&&(e.activeTexture(ht),Z=ht),e.bindTexture(V,lt||J[V]),vt.type=V,vt.texture=lt)}function k(){let V=H[Z];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{e.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{e.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{e.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{e.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{e.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{e.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{e.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(V){ft.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),ft.copy(V))}function Gt(V){Ut.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),Ut.copy(V))}function It(V,lt){let ht=c.get(lt);ht===void 0&&(ht=new WeakMap,c.set(lt,ht));let vt=ht.get(V);vt===void 0&&(vt=e.getUniformBlockIndex(lt,V.name),ht.set(V,vt))}function dt(V,lt){let vt=c.get(lt).get(V);l.get(lt)!==vt&&(e.uniformBlockBinding(lt,vt,V.__bindingPointIndex),l.set(lt,vt))}function Jt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Z=null,H={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,v=null,y=null,T=null,S=null,w=new _t(0,0,0),C=0,b=!1,_=null,A=null,R=null,z=null,L=null,ft.set(0,0,e.canvas.width,e.canvas.height),Ut.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:xt,bindFramebuffer:Vt,drawBuffers:zt,useProgram:se,setBlending:Ie,setMaterial:Zt,setFlipSided:Xt,setCullFace:Tt,setLineWidth:Pe,setPolygonOffset:At,setScissorTest:Qt,activeTexture:Je,bindTexture:Be,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:X,texImage2D:Rt,texImage3D:at,updateUBOMapping:It,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Ct,texSubImage2D:Q,texSubImage3D:it,compressedTexSubImage2D:K,compressedTexSubImage3D:Pt,scissor:mt,viewport:Gt,reset:Jt}}function D2(e,t,n,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,E){return f?new OffscreenCanvas(k,E):Ta("canvas")}function x(k,E,X){let Q=1,it=Be(k);if((it.width>X||it.height>X)&&(Q=X/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let K=Math.floor(Q*it.width),Pt=Math.floor(Q*it.height);u===void 0&&(u=p(K,Pt));let ct=E?p(K,Pt):u;return ct.width=K,ct.height=Pt,ct.getContext("2d").drawImage(k,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Pt+")."),ct}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),k;return k}function g(k){return k.generateMipmaps}function m(k){e.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?e.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(k,E,X,Q,it=!1){if(k!==null){if(e[k]!==void 0)return e[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let K=E;if(E===e.RED&&(X===e.FLOAT&&(K=e.R32F),X===e.HALF_FLOAT&&(K=e.R16F),X===e.UNSIGNED_BYTE&&(K=e.R8)),E===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.R8UI),X===e.UNSIGNED_SHORT&&(K=e.R16UI),X===e.UNSIGNED_INT&&(K=e.R32UI),X===e.BYTE&&(K=e.R8I),X===e.SHORT&&(K=e.R16I),X===e.INT&&(K=e.R32I)),E===e.RG&&(X===e.FLOAT&&(K=e.RG32F),X===e.HALF_FLOAT&&(K=e.RG16F),X===e.UNSIGNED_BYTE&&(K=e.RG8)),E===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.RG8UI),X===e.UNSIGNED_SHORT&&(K=e.RG16UI),X===e.UNSIGNED_INT&&(K=e.RG32UI),X===e.BYTE&&(K=e.RG8I),X===e.SHORT&&(K=e.RG16I),X===e.INT&&(K=e.RG32I)),E===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.RGB8UI),X===e.UNSIGNED_SHORT&&(K=e.RGB16UI),X===e.UNSIGNED_INT&&(K=e.RGB32UI),X===e.BYTE&&(K=e.RGB8I),X===e.SHORT&&(K=e.RGB16I),X===e.INT&&(K=e.RGB32I)),E===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),X===e.UNSIGNED_INT&&(K=e.RGBA32UI),X===e.BYTE&&(K=e.RGBA8I),X===e.SHORT&&(K=e.RGBA16I),X===e.INT&&(K=e.RGBA32I)),E===e.RGB&&(X===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),E===e.RGBA){let Pt=it?wa:ae.getTransfer(Q);X===e.FLOAT&&(K=e.RGBA32F),X===e.HALF_FLOAT&&(K=e.RGBA16F),X===e.UNSIGNED_BYTE&&(K=Pt===xe?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(k,E){let X;return k?E===null||E===Nr||E===Ao?X=e.DEPTH24_STENCIL8:E===xi?X=e.DEPTH32F_STENCIL8:E===So&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Nr||E===Ao?X=e.DEPTH_COMPONENT24:E===xi?X=e.DEPTH_COMPONENT32F:E===So&&(X=e.DEPTH_COMPONENT16),X}function T(k,E){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==An&&k.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function S(k){let E=k.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function w(k){let E=k.target;E.removeEventListener("dispose",w),_(E)}function C(k){let E=i.get(k);if(E.__webglInit===void 0)return;let X=k.source,Q=d.get(X);if(Q){let it=Q[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(k),Object.keys(Q).length===0&&d.delete(X)}i.remove(k)}function b(k){let E=i.get(k);e.deleteTexture(E.__webglTexture);let X=k.source,Q=d.get(X);delete Q[E.__cacheKey],o.memory.textures--}function _(k){let E=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let it=0;it<E.__webglFramebuffer[Q].length;it++)e.deleteFramebuffer(E.__webglFramebuffer[Q][it]);else e.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)e.deleteFramebuffer(E.__webglFramebuffer[Q]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=k.textures;for(let Q=0,it=X.length;Q<it;Q++){let K=i.get(X[Q]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(k)}let A=0;function R(){A=0}function z(){let k=A;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),A+=1,k}function L(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function I(k,E){let X=i.get(k);if(k.isVideoTexture&&Qt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&X.__version!==k.version){let Q=k.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,k,E);return}}else k.isExternalTexture&&(X.__webglTexture=k.sourceTexture?k.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+E)}function U(k,E){let X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){J(X,k,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+E)}function O(k,E){let X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){J(X,k,E);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+E)}function B(k,E){let X=i.get(k);if(k.version>0&&X.__version!==k.version){nt(X,k,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+E)}let Z={[po]:e.REPEAT,[Rr]:e.CLAMP_TO_EDGE,[Ac]:e.MIRRORED_REPEAT},H={[An]:e.NEAREST,[jm]:e.NEAREST_MIPMAP_NEAREST,[Za]:e.NEAREST_MIPMAP_LINEAR,[rn]:e.LINEAR,[ih]:e.LINEAR_MIPMAP_NEAREST,[Ur]:e.LINEAR_MIPMAP_LINEAR},j={[eg]:e.NEVER,[ag]:e.ALWAYS,[ng]:e.LESS,[td]:e.LEQUAL,[ig]:e.EQUAL,[og]:e.GEQUAL,[rg]:e.GREATER,[sg]:e.NOTEQUAL};function rt(k,E){if(E.type===xi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===ih||E.magFilter===Za||E.magFilter===Ur||E.minFilter===rn||E.minFilter===ih||E.minFilter===Za||E.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(k,e.TEXTURE_WRAP_S,Z[E.wrapS]),e.texParameteri(k,e.TEXTURE_WRAP_T,Z[E.wrapT]),(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)&&e.texParameteri(k,e.TEXTURE_WRAP_R,Z[E.wrapR]),e.texParameteri(k,e.TEXTURE_MAG_FILTER,H[E.magFilter]),e.texParameteri(k,e.TEXTURE_MIN_FILTER,H[E.minFilter]),E.compareFunction&&(e.texParameteri(k,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(k,e.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===An||E.minFilter!==Za&&E.minFilter!==Ur||E.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(k,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ft(k,E){let X=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",S));let Q=E.source,it=d.get(Q);it===void 0&&(it={},d.set(Q,it));let K=L(E);if(K!==k.__cacheKey){it[K]===void 0&&(it[K]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[K].usedTimes++;let Pt=it[k.__cacheKey];Pt!==void 0&&(it[k.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(E)),k.__cacheKey=K,k.__webglTexture=it[K].texture}return X}function Ut(k,E,X){return Math.floor(Math.floor(k/X)/E)}function Lt(k,E,X,Q){let K=k.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,X,Q,E.data);else{K.sort((at,mt)=>at.start-mt.start);let Pt=0;for(let at=1;at<K.length;at++){let mt=K[Pt],Gt=K[at],It=mt.start+mt.count,dt=Ut(Gt.start,E.width,4),Jt=Ut(mt.start,E.width,4);Gt.start<=It+1&&dt===Jt&&Ut(Gt.start+Gt.count-1,E.width,4)===dt?mt.count=Math.max(mt.count,Gt.start+Gt.count-mt.start):(++Pt,K[Pt]=Gt)}K.length=Pt+1;let ct=e.getParameter(e.UNPACK_ROW_LENGTH),Ct=e.getParameter(e.UNPACK_SKIP_PIXELS),Rt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let at=0,mt=K.length;at<mt;at++){let Gt=K[at],It=Math.floor(Gt.start/4),dt=Math.ceil(Gt.count/4),Jt=It%E.width,V=Math.floor(It/E.width),lt=dt,ht=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(e.UNPACK_SKIP_ROWS,V),n.texSubImage2D(e.TEXTURE_2D,0,Jt,V,lt,ht,X,Q,E.data)}k.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ct),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(e.UNPACK_SKIP_ROWS,Rt)}}function J(k,E,X){let Q=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=e.TEXTURE_3D);let it=ft(k,E),K=E.source;n.bindTexture(Q,k.__webglTexture,e.TEXTURE0+X);let Pt=i.get(K);if(K.version!==Pt.__version||it===!0){n.activeTexture(e.TEXTURE0+X);let ct=ae.getPrimaries(ae.workingColorSpace),Ct=E.colorSpace===yi?null:ae.getPrimaries(E.colorSpace),Rt=E.colorSpace===yi||ct===Ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let at=x(E.image,!1,r.maxTextureSize);at=Je(E,at);let mt=s.convert(E.format,E.colorSpace),Gt=s.convert(E.type),It=v(E.internalFormat,mt,Gt,E.colorSpace,E.isVideoTexture);rt(Q,E);let dt,Jt=E.mipmaps,V=E.isVideoTexture!==!0,lt=Pt.__version===void 0||it===!0,ht=K.dataReady,vt=T(E,at);if(E.isDepthTexture)It=y(E.format===Eo,E.type),lt&&(V?n.texStorage2D(e.TEXTURE_2D,1,It,at.width,at.height):n.texImage2D(e.TEXTURE_2D,0,It,at.width,at.height,0,mt,Gt,null));else if(E.isDataTexture)if(Jt.length>0){V&&lt&&n.texStorage2D(e.TEXTURE_2D,vt,It,Jt[0].width,Jt[0].height);for(let st=0,et=Jt.length;st<et;st++)dt=Jt[st],V?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Gt,dt.data):n.texImage2D(e.TEXTURE_2D,st,It,dt.width,dt.height,0,mt,Gt,dt.data);E.generateMipmaps=!1}else V?(lt&&n.texStorage2D(e.TEXTURE_2D,vt,It,at.width,at.height),ht&&Lt(E,at,mt,Gt)):n.texImage2D(e.TEXTURE_2D,0,It,at.width,at.height,0,mt,Gt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,vt,It,Jt[0].width,Jt[0].height,at.depth);for(let st=0,et=Jt.length;st<et;st++)if(dt=Jt[st],E.format!==ti)if(mt!==null)if(V){if(ht)if(E.layerUpdates.size>0){let bt=od(dt.width,dt.height,E.format,E.type);for(let Yt of E.layerUpdates){let Se=dt.data.subarray(Yt*bt/dt.data.BYTES_PER_ELEMENT,(Yt+1)*bt/dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,Yt,dt.width,dt.height,1,mt,Se)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,dt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,It,dt.width,dt.height,at.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ht&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,Gt,dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,It,dt.width,dt.height,at.depth,0,mt,Gt,dt.data)}else{V&&lt&&n.texStorage2D(e.TEXTURE_2D,vt,It,Jt[0].width,Jt[0].height);for(let st=0,et=Jt.length;st<et;st++)dt=Jt[st],E.format!==ti?mt!==null?V?ht&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,dt.data):n.compressedTexImage2D(e.TEXTURE_2D,st,It,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Gt,dt.data):n.texImage2D(e.TEXTURE_2D,st,It,dt.width,dt.height,0,mt,Gt,dt.data)}else if(E.isDataArrayTexture)if(V){if(lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,vt,It,at.width,at.height,at.depth),ht)if(E.layerUpdates.size>0){let st=od(at.width,at.height,E.format,E.type);for(let et of E.layerUpdates){let bt=at.data.subarray(et*st/at.data.BYTES_PER_ELEMENT,(et+1)*st/at.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,mt,Gt,bt)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,mt,Gt,at.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,It,at.width,at.height,at.depth,0,mt,Gt,at.data);else if(E.isData3DTexture)V?(lt&&n.texStorage3D(e.TEXTURE_3D,vt,It,at.width,at.height,at.depth),ht&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,mt,Gt,at.data)):n.texImage3D(e.TEXTURE_3D,0,It,at.width,at.height,at.depth,0,mt,Gt,at.data);else if(E.isFramebufferTexture){if(lt)if(V)n.texStorage2D(e.TEXTURE_2D,vt,It,at.width,at.height);else{let st=at.width,et=at.height;for(let bt=0;bt<vt;bt++)n.texImage2D(e.TEXTURE_2D,bt,It,st,et,0,mt,Gt,null),st>>=1,et>>=1}}else if(Jt.length>0){if(V&&lt){let st=Be(Jt[0]);n.texStorage2D(e.TEXTURE_2D,vt,It,st.width,st.height)}for(let st=0,et=Jt.length;st<et;st++)dt=Jt[st],V?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,mt,Gt,dt):n.texImage2D(e.TEXTURE_2D,st,It,mt,Gt,dt);E.generateMipmaps=!1}else if(V){if(lt){let st=Be(at);n.texStorage2D(e.TEXTURE_2D,vt,It,st.width,st.height)}ht&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,Gt,at)}else n.texImage2D(e.TEXTURE_2D,0,It,mt,Gt,at);g(E)&&m(Q),Pt.__version=K.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function nt(k,E,X){if(E.image.length!==6)return;let Q=ft(k,E),it=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+X);let K=i.get(it);if(it.version!==K.__version||Q===!0){n.activeTexture(e.TEXTURE0+X);let Pt=ae.getPrimaries(ae.workingColorSpace),ct=E.colorSpace===yi?null:ae.getPrimaries(E.colorSpace),Ct=E.colorSpace===yi||Pt===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Rt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!Rt&&!at?mt[et]=x(E.image[et],!0,r.maxCubemapSize):mt[et]=at?E.image[et].image:E.image[et],mt[et]=Je(E,mt[et]);let Gt=mt[0],It=s.convert(E.format,E.colorSpace),dt=s.convert(E.type),Jt=v(E.internalFormat,It,dt,E.colorSpace),V=E.isVideoTexture!==!0,lt=K.__version===void 0||Q===!0,ht=it.dataReady,vt=T(E,Gt);rt(e.TEXTURE_CUBE_MAP,E);let st;if(Rt){V&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,Jt,Gt.width,Gt.height);for(let et=0;et<6;et++){st=mt[et].mipmaps;for(let bt=0;bt<st.length;bt++){let Yt=st[bt];E.format!==ti?It!==null?V?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,Yt.width,Yt.height,It,Yt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,Jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,Yt.width,Yt.height,It,dt,Yt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,Jt,Yt.width,Yt.height,0,It,dt,Yt.data)}}}else{if(st=E.mipmaps,V&&lt){st.length>0&&vt++;let et=Be(mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,vt,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(at){V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,It,dt,mt[et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,mt[et].width,mt[et].height,0,It,dt,mt[et].data);for(let bt=0;bt<st.length;bt++){let Se=st[bt].image[et].image;V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Se.width,Se.height,It,dt,Se.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,Jt,Se.width,Se.height,0,It,dt,Se.data)}}else{V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,It,dt,mt[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,It,dt,mt[et]);for(let bt=0;bt<st.length;bt++){let Yt=st[bt];V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,It,dt,Yt.image[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,Jt,It,dt,Yt.image[et])}}}g(E)&&m(e.TEXTURE_CUBE_MAP),K.__version=it.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function xt(k,E,X,Q,it,K){let Pt=s.convert(X.format,X.colorSpace),ct=s.convert(X.type),Ct=v(X.internalFormat,Pt,ct,X.colorSpace),Rt=i.get(E),at=i.get(X);if(at.__renderTarget=E,!Rt.__hasExternalTextures){let mt=Math.max(1,E.width>>K),Gt=Math.max(1,E.height>>K);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,K,Ct,mt,Gt,E.depth,0,Pt,ct,null):n.texImage2D(it,K,Ct,mt,Gt,0,Pt,ct,null)}n.bindFramebuffer(e.FRAMEBUFFER,k),At(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,it,at.__webglTexture,0,Pe(E)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,it,at.__webglTexture,K),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Vt(k,E,X){if(e.bindRenderbuffer(e.RENDERBUFFER,k),E.depthBuffer){let Q=E.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,K=y(E.stencilBuffer,it),Pt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=Pe(E);At(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,K,E.width,E.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,K,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,K,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pt,e.RENDERBUFFER,k)}else{let Q=E.textures;for(let it=0;it<Q.length;it++){let K=Q[it],Pt=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),Ct=v(K.internalFormat,Pt,ct,K.colorSpace),Rt=Pe(E);X&&At(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Rt,Ct,E.width,E.height):At(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Rt,Ct,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Ct,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function zt(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),I(E.depthTexture,0);let it=Q.__webglTexture,K=Pe(E);if(E.depthTexture.format===mo)At(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,it,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,it,0);else if(E.depthTexture.format===Eo)At(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,it,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function se(k){let E=i.get(k),X=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let Q=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=Q}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=k.texture.mipmaps;Q&&Q.length>0?zt(E.__webglFramebuffer[0],k):zt(E.__webglFramebuffer,k)}else if(X){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=e.createRenderbuffer(),Vt(E.__webglDepthbuffer[Q],k,!1);else{let it=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,K)}}else{let Q=k.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Vt(E.__webglDepthbuffer,k,!1);else{let it=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function cn(k,E,X){let Q=i.get(k);E!==void 0&&xt(Q.__webglFramebuffer,k,k.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&se(k)}function N(k){let E=k.texture,X=i.get(k),Q=i.get(E);k.addEventListener("dispose",w);let it=k.textures,K=k.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=E.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[ct]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)X.__webglFramebuffer[ct][Ct]=e.createFramebuffer()}else X.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)X.__webglFramebuffer[ct]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(Pt)for(let ct=0,Ct=it.length;ct<Ct;ct++){let Rt=i.get(it[ct]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=e.createTexture(),o.memory.textures++)}if(k.samples>0&&At(k)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ct=0;ct<it.length;ct++){let Ct=it[ct];X.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[ct]);let Rt=s.convert(Ct.format,Ct.colorSpace),at=s.convert(Ct.type),mt=v(Ct.internalFormat,Rt,at,Ct.colorSpace,k.isXRRenderTarget===!0),Gt=Pe(k);e.renderbufferStorageMultisample(e.RENDERBUFFER,Gt,mt,k.width,k.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,X.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),k.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),Vt(X.__webglDepthRenderbuffer,k,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),rt(e.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)xt(X.__webglFramebuffer[ct][Ct],k,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ct);else xt(X.__webglFramebuffer[ct],k,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(E)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pt){for(let ct=0,Ct=it.length;ct<Ct;ct++){let Rt=it[ct],at=i.get(Rt),mt=e.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(mt=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,at.__webglTexture),rt(mt,Rt),xt(X.__webglFramebuffer,k,Rt,e.COLOR_ATTACHMENT0+ct,mt,0),g(Rt)&&m(mt)}n.unbindTexture()}else{let ct=e.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ct=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ct,Q.__webglTexture),rt(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)xt(X.__webglFramebuffer[Ct],k,E,e.COLOR_ATTACHMENT0,ct,Ct);else xt(X.__webglFramebuffer,k,E,e.COLOR_ATTACHMENT0,ct,0);g(E)&&m(ct),n.unbindTexture()}k.depthBuffer&&se(k)}function Ie(k){let E=k.textures;for(let X=0,Q=E.length;X<Q;X++){let it=E[X];if(g(it)){let K=M(k),Pt=i.get(it).__webglTexture;n.bindTexture(K,Pt),m(K),n.unbindTexture()}}}let Zt=[],Xt=[];function Tt(k){if(k.samples>0){if(At(k)===!1){let E=k.textures,X=k.width,Q=k.height,it=e.COLOR_BUFFER_BIT,K=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pt=i.get(k),ct=E.length>1;if(ct)for(let Rt=0;Rt<E.length;Rt++)n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Ct=k.texture.mipmaps;Ct&&Ct.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<E.length;Rt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let at=i.get(E[Rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,at,0)}e.blitFramebuffer(0,0,X,Q,0,0,X,Q,it,e.NEAREST),l===!0&&(Zt.length=0,Xt.length=0,Zt.push(e.COLOR_ATTACHMENT0+Rt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Zt.push(K),Xt.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Xt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Zt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let Rt=0;Rt<E.length;Rt++){n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let at=i.get(E[Rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Rt,e.TEXTURE_2D,at,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let E=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Pe(k){return Math.min(r.maxSamples,k.samples)}function At(k){let E=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(k){let E=o.render.frame;h.get(k)!==E&&(h.set(k,E),k.update())}function Je(k,E){let X=k.colorSpace,Q=k.format,it=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||X!==hs&&X!==yi&&(ae.getTransfer(X)===xe?(Q!==ti||it!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Be(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=cn,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=At}function L2(e,t){function n(i,r=yi){let s,o=ae.getTransfer(r);if(i===gi)return e.UNSIGNED_BYTE;if(i===sh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===oh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===$f)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Jf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yf)return e.BYTE;if(i===Zf)return e.SHORT;if(i===So)return e.UNSIGNED_SHORT;if(i===rh)return e.INT;if(i===Nr)return e.UNSIGNED_INT;if(i===xi)return e.FLOAT;if(i===To)return e.HALF_FLOAT;if(i===jf)return e.ALPHA;if(i===Kf)return e.RGB;if(i===ti)return e.RGBA;if(i===mo)return e.DEPTH_COMPONENT;if(i===Eo)return e.DEPTH_STENCIL;if(i===ah)return e.RED;if(i===lh)return e.RED_INTEGER;if(i===Qf)return e.RG;if(i===ch)return e.RG_INTEGER;if(i===hh)return e.RGBA_INTEGER;if(i===Ja||i===ja||i===Ka||i===Qa)if(o===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===uh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===xh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mh||i===gh)return o===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yh||i===vh||i===Mh||i===_h||i===wh||i===bh||i===Sh||i===Th||i===Ah||i===Eh||i===Ch||i===Rh||i===Ih||i===Ph)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ch)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zh||i===Dh||i===Lh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===zh)return o===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kh||i===Uh||i===Nh||i===Fh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===kh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var k2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Na(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new We({vertexShader:k2,fragmentShader:U2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yt(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends er{constructor(t,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new vd,m={},M=n.getContextAttributes(),v=null,y=null,T=[],S=[],w=new Bt,C=null,b=new Ke;b.viewport=new ce;let _=new Ke;_.viewport=new ce;let A=[b,_],R=new qc,z=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=T[J];return nt===void 0&&(nt=new yo,T[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=T[J];return nt===void 0&&(nt=new yo,T[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=T[J];return nt===void 0&&(nt=new yo,T[J]=nt),nt.getHandSpace()};function I(J){let nt=S.indexOf(J.inputSource);if(nt===-1)return;let xt=T[nt];xt!==void 0&&(xt.update(J.inputSource,J.frame,c||o),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let J=0;J<T.length;J++){let nt=S[J];nt!==null&&(S[J]=null,T[J].disconnect(nt))}z=null,L=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Vt=null,zt=null;M.depth&&(zt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=M.stencil?Eo:mo,Vt=M.stencil?Ao:Nr);let se={colorFormat:n.RGBA8,depthFormat:zt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(se),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new jn(d.textureWidth,d.textureHeight,{format:ti,type:gi,depthTexture:new Ua(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,xt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new jn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Lt.setContext(r),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(J){for(let nt=0;nt<J.removed.length;nt++){let xt=J.removed[nt],Vt=S.indexOf(xt);Vt>=0&&(S[Vt]=null,T[Vt].disconnect(xt))}for(let nt=0;nt<J.added.length;nt++){let xt=J.added[nt],Vt=S.indexOf(xt);if(Vt===-1){for(let se=0;se<T.length;se++)if(se>=S.length){S.push(xt),Vt=se;break}else if(S[se]===null){S[se]=xt,Vt=se;break}if(Vt===-1)break}let zt=T[Vt];zt&&zt.connect(xt)}}let B=new F,Z=new F;function H(J,nt,xt){B.setFromMatrixPosition(nt.matrixWorld),Z.setFromMatrixPosition(xt.matrixWorld);let Vt=B.distanceTo(Z),zt=nt.projectionMatrix.elements,se=xt.projectionMatrix.elements,cn=zt[14]/(zt[10]-1),N=zt[14]/(zt[10]+1),Ie=(zt[9]+1)/zt[5],Zt=(zt[9]-1)/zt[5],Xt=(zt[8]-1)/zt[0],Tt=(se[8]+1)/se[0],Pe=cn*Xt,At=cn*Tt,Qt=Vt/(-Xt+Tt),Je=Qt*-Xt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Je),J.translateZ(Qt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),zt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Be=cn+Qt,k=N+Qt,E=Pe-Je,X=At+(Vt-Je),Q=Ie*N/k*Be,it=Zt*N/k*Be;J.projectionMatrix.makePerspective(E,X,Q,it,Be,k),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let nt=J.near,xt=J.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),R.near=_.near=b.near=nt,R.far=_.far=b.far=xt,(z!==R.near||L!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,L=R.far),R.layers.mask=J.layers.mask|6,b.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let Vt=J.parent,zt=R.cameras;j(R,Vt);for(let se=0;se<zt.length;se++)j(zt[se],Vt);zt.length===2?H(R,b,_):R.projectionMatrix.copy(b.projectionMatrix),rt(J,R,Vt)};function rt(J,nt,xt){xt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let ft=null;function Ut(J,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Vt=!1;xt.length!==R.cameras.length&&(R.cameras.length=0,Vt=!0);for(let N=0;N<xt.length;N++){let Ie=xt[N],Zt=null;if(f!==null)Zt=f.getViewport(Ie);else{let Tt=u.getViewSubImage(d,Ie);Zt=Tt.viewport,N===0&&(t.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(y))}let Xt=A[N];Xt===void 0&&(Xt=new Ke,Xt.layers.enable(N),Xt.viewport=new ce,A[N]=Xt),Xt.matrix.fromArray(Ie.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Ie.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),N===0&&(R.matrix.copy(Xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Vt===!0&&R.cameras.push(Xt)}let zt=r.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let N=u.getDepthInformation(xt[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(zt&&zt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<xt.length;N++){let Ie=xt[N].camera;if(Ie){let Zt=m[Ie];Zt||(Zt=new Na,m[Ie]=Zt);let Xt=u.getCameraImage(Ie);Zt.sourceTexture=Xt}}}}for(let xt=0;xt<T.length;xt++){let Vt=S[xt],zt=T[xt];Vt!==null&&zt!==void 0&&zt.update(Vt,nt,c||o)}ft&&ft(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Lt=new Ng;Lt.setAnimationLoop(Ut),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},vs=new Kn,N2=new we;function F2(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,id(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,y=M.envMapRotation;v&&(g.envMap.value=v,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(vs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=v*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function O2(e,t,n,i){let r={},s={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=r[M.id];y===void 0&&(p(M),y=h(M),r[M.id]=y,M.addEventListener("dispose",g));let T=v.program;i.updateUBOMapping(M,T);let S=t.render.frame;s[M.id]!==S&&(d(M),s[M.id]=S)}function h(M){let v=u();M.__bindingPointIndex=v;let y=e.createBuffer(),T=M.__size,S=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,T,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=r[M.id],y=M.uniforms,T=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let S=0,w=y.length;S<w;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,_=C.length;b<_;b++){let A=C[b];if(f(A,S,b,T)===!0){let R=A.__offset,z=Array.isArray(A.value)?A.value:[A.value],L=0;for(let I=0;I<z.length;I++){let U=z[I],O=x(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,e.bufferSubData(e.UNIFORM_BUFFER,R+L,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,v,y,T){let S=M.value,w=v+"_"+y;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let C=T[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[w]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(M){let v=M.uniforms,y=0,T=16;for(let w=0,C=v.length;w<C;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,A=b.length;_<A;_++){let R=b[_],z=Array.isArray(R.value)?R.value:[R.value];for(let L=0,I=z.length;L<I;L++){let U=z[L],O=x(U),B=y%T,Z=B%O.boundary,H=B+Z;y+=Z,H!==0&&T-H<O.storage&&(y+=T-H),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=O.storage}}}let S=y%T;return S>0&&(y+=T-S),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(let M in r)e.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Xh=class{constructor(t={}){let{canvas:n=lg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Mn;let S=0,w=0,C=null,b=-1,_=null,A=new ce,R=new ce,z=null,L=new _t(0),I=0,U=n.width,O=n.height,B=1,Z=null,H=null,j=new ce(0,0,U,O),rt=new ce(0,0,U,O),ft=!1,Ut=new Mo,Lt=!1,J=!1,nt=new we,xt=new F,Vt=new ce,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function cn(){return C===null?B:1}let N=i;function Ie(P,G){return n.getContext(P,G)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ht,!1),n.addEventListener("webglcontextrestored",vt,!1),n.addEventListener("webglcontextcreationerror",st,!1),N===null){let G="webgl2";if(N=Ie(G,P),N===null)throw Ie(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Zt,Xt,Tt,Pe,At,Qt,Je,Be,k,E,X,Q,it,K,Pt,ct,Ct,Rt,at,mt,Gt,It,dt,Jt;function V(){Zt=new iS(N),Zt.init(),It=new L2(N,Zt),Xt=new Jb(N,Zt,t,It),Tt=new z2(N,Zt),Xt.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),Pe=new oS(N),At=new v2,Qt=new D2(N,Zt,Tt,At,Xt,It,Pe),Je=new Kb(y),Be=new nS(y),k=new f_(N),dt=new Zb(N,k),E=new rS(N,k,Pe,dt),X=new lS(N,E,k,Pe),at=new aS(N,Xt,Qt),ct=new jb(At),Q=new y2(y,Je,Be,Zt,Xt,dt,ct),it=new F2(y,At),K=new _2,Pt=new E2(Zt),Rt=new Yb(y,Je,Be,Tt,X,f,l),Ct=new I2(y,X,Xt),Jt=new O2(N,Pe,Xt,Tt),mt=new $b(N,Zt,Pe),Gt=new sS(N,Zt,Pe),Pe.programs=Q.programs,y.capabilities=Xt,y.extensions=Zt,y.properties=At,y.renderLists=K,y.shadowMap=Ct,y.state=Tt,y.info=Pe}V();let lt=new Md(y,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Zt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Zt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(U,O,!1))},this.getSize=function(P){return P.set(U,O)},this.setSize=function(P,G,Y=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,O=G,n.width=Math.floor(P*B),n.height=Math.floor(G*B),Y===!0&&(n.style.width=P+"px",n.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(U*B,O*B).floor()},this.setDrawingBufferSize=function(P,G,Y){U=P,O=G,B=Y,n.width=Math.floor(P*Y),n.height=Math.floor(G*Y),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,G,Y,$){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,G,Y,$),Tt.viewport(A.copy(j).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(rt)},this.setScissor=function(P,G,Y,$){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,G,Y,$),Tt.scissor(R.copy(rt).multiplyScalar(B).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(P){Tt.setScissorTest(ft=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,Y=!0){let $=0;if(P){let W=!1;if(C!==null){let ot=C.texture.format;W=ot===hh||ot===ch||ot===lh}if(W){let ot=C.texture.type,pt=ot===gi||ot===Nr||ot===So||ot===Ao||ot===sh||ot===oh,wt=Rt.getClearColor(),gt=Rt.getClearAlpha(),Ot=wt.r,qt=wt.g,kt=wt.b;pt?(p[0]=Ot,p[1]=qt,p[2]=kt,p[3]=gt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Ot,x[1]=qt,x[2]=kt,x[3]=gt,N.clearBufferiv(N.COLOR,0,x))}else $|=N.COLOR_BUFFER_BIT}G&&($|=N.DEPTH_BUFFER_BIT),Y&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",vt,!1),n.removeEventListener("webglcontextcreationerror",st,!1),Rt.dispose(),K.dispose(),Pt.dispose(),At.dispose(),Je.dispose(),Be.dispose(),X.dispose(),dt.dispose(),Jt.dispose(),Q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ai),lt.removeEventListener("sessionend",d0),jr.stop()};function ht(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=Pe.autoReset,G=Ct.enabled,Y=Ct.autoUpdate,$=Ct.needsUpdate,W=Ct.type;V(),Pe.autoReset=P,Ct.enabled=G,Ct.autoUpdate=Y,Ct.needsUpdate=$,Ct.type=W}function st(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function et(P){let G=P.target;G.removeEventListener("dispose",et),bt(G)}function bt(P){Yt(P),At.remove(P)}function Yt(P){let G=At.get(P).programs;G!==void 0&&(G.forEach(function(Y){Q.releaseProgram(Y)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Y,$,W,ot){G===null&&(G=zt);let pt=W.isMesh&&W.matrixWorld.determinant()<0,wt=rM(P,G,Y,$,W);Tt.setMaterial($,pt);let gt=Y.index,Ot=1;if($.wireframe===!0){if(gt=E.getWireframeAttribute(Y),gt===void 0)return;Ot=2}let qt=Y.drawRange,kt=Y.attributes.position,ie=qt.start*Ot,ye=(qt.start+qt.count)*Ot;ot!==null&&(ie=Math.max(ie,ot.start*Ot),ye=Math.min(ye,(ot.start+ot.count)*Ot)),gt!==null?(ie=Math.max(ie,0),ye=Math.min(ye,gt.count)):kt!=null&&(ie=Math.max(ie,0),ye=Math.min(ye,kt.count));let Fe=ye-ie;if(Fe<0||Fe===1/0)return;dt.setup(W,$,wt,Y,gt);let Ee,_e=mt;if(gt!==null&&(Ee=k.get(gt),_e=Gt,_e.setIndex(Ee)),W.isMesh)$.wireframe===!0?(Tt.setLineWidth($.wireframeLinewidth*cn()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(W.isLine){let Nt=$.linewidth;Nt===void 0&&(Nt=1),Tt.setLineWidth(Nt*cn()),W.isLineSegments?_e.setMode(N.LINES):W.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else W.isPoints?_e.setMode(N.POINTS):W.isSprite&&_e.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))_e.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Nt=W._multiDrawStarts,ke=W._multiDrawCounts,le=W._multiDrawCount,Ln=gt?k.get(gt).bytesPerElement:1,Xs=At.get($).currentProgram.getUniforms();for(let kn=0;kn<le;kn++)Xs.setValue(N,"_gl_DrawID",kn),_e.render(Nt[kn]/Ln,ke[kn])}else if(W.isInstancedMesh)_e.renderInstances(ie,Fe,W.count);else if(Y.isInstancedBufferGeometry){let Nt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,Nt);_e.renderInstances(ie,Fe,ke)}else _e.render(ie,Fe)};function Se(P,G,Y){P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=wn,P.needsUpdate=!0,Wl(P,G,Y),P.side=tr,P.needsUpdate=!0,Wl(P,G,Y),P.side=Ne):Wl(P,G,Y)}this.compile=function(P,G,Y=null){Y===null&&(Y=P),m=Pt.get(Y),m.init(G),v.push(m),Y.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),P!==Y&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let $=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ot=W.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let wt=ot[pt];Se(wt,Y,W),$.add(wt)}else Se(ot,Y,W),$.add(ot)}),m=v.pop(),$},this.compileAsync=function(P,G,Y=null){let $=this.compile(P,G,Y);return new Promise(W=>{function ot(){if($.forEach(function(pt){At.get(pt).currentProgram.isReady()&&$.delete(pt)}),$.size===0){W(P);return}setTimeout(ot,10)}Zt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let pe=null;function Xi(P){pe&&pe(P)}function Ai(){jr.stop()}function d0(){jr.start()}let jr=new Ng;jr.setAnimationLoop(Xi),typeof self<"u"&&jr.setContext(self),this.setAnimationLoop=function(P){pe=P,lt.setAnimationLoop(P),P===null?jr.stop():jr.start()},lt.addEventListener("sessionstart",Ai),lt.addEventListener("sessionend",d0),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(G),G=lt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,G,C),m=Pt.get(P,v.length),m.init(G),v.push(m),nt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ut.setFromProjectionMatrix(nt,di,G.reversedDepth),J=this.localClippingEnabled,Lt=ct.init(this.clippingPlanes,J),g=K.get(P,M.length),g.init(),M.push(g),lt.enabled===!0&&lt.isPresenting===!0){let ot=y.xr.getDepthSensingMesh();ot!==null&&Yu(ot,G,-1/0,y.sortObjects)}Yu(P,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,H),se=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,se&&Rt.addToRenderList(g,P),this.info.render.frame++,Lt===!0&&ct.beginShadows();let Y=m.state.shadowsArray;Ct.render(Y,P,G),Lt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,W=g.transmissive;if(m.setupLights(),G.isArrayCamera){let ot=G.cameras;if(W.length>0)for(let pt=0,wt=ot.length;pt<wt;pt++){let gt=ot[pt];m0($,W,P,gt)}se&&Rt.render(P);for(let pt=0,wt=ot.length;pt<wt;pt++){let gt=ot[pt];p0(g,P,gt,gt.viewport)}}else W.length>0&&m0($,W,P,G),se&&Rt.render(P),p0(g,P,G);C!==null&&w===0&&(Qt.updateMultisampleRenderTarget(C),Qt.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,G),dt.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(m=v[v.length-1],Lt===!0&&ct.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Yu(P,G,Y,$){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Ut.intersectsSprite(P)){$&&Vt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(nt);let pt=X.update(P),wt=P.material;wt.visible&&g.push(P,pt,wt,Y,Vt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Ut.intersectsObject(P))){let pt=X.update(P),wt=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Vt.copy(P.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Vt.copy(pt.boundingSphere.center)),Vt.applyMatrix4(P.matrixWorld).applyMatrix4(nt)),Array.isArray(wt)){let gt=pt.groups;for(let Ot=0,qt=gt.length;Ot<qt;Ot++){let kt=gt[Ot],ie=wt[kt.materialIndex];ie&&ie.visible&&g.push(P,pt,ie,Y,Vt.z,kt)}}else wt.visible&&g.push(P,pt,wt,Y,Vt.z,null)}}let ot=P.children;for(let pt=0,wt=ot.length;pt<wt;pt++)Yu(ot[pt],G,Y,$)}function p0(P,G,Y,$){let W=P.opaque,ot=P.transmissive,pt=P.transparent;m.setupLightsView(Y),Lt===!0&&ct.setGlobalState(y.clippingPlanes,Y),$&&Tt.viewport(A.copy($)),W.length>0&&Hl(W,G,Y),ot.length>0&&Hl(ot,G,Y),pt.length>0&&Hl(pt,G,Y),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function m0(P,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new jn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?To:gi,minFilter:Ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ot=m.state.transmissionRenderTarget[$.id],pt=$.viewport||A;ot.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let wt=y.getRenderTarget(),gt=y.getActiveCubeFace(),Ot=y.getActiveMipmapLevel();y.setRenderTarget(ot),y.getClearColor(L),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),se&&Rt.render(Y);let qt=y.toneMapping;y.toneMapping=sr;let kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),Lt===!0&&ct.setGlobalState(y.clippingPlanes,$),Hl(P,Y,$),Qt.updateMultisampleRenderTarget(ot),Qt.updateRenderTargetMipmap(ot),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ye=0,Fe=G.length;ye<Fe;ye++){let Ee=G[ye],_e=Ee.object,Nt=Ee.geometry,ke=Ee.material,le=Ee.group;if(ke.side===Ne&&_e.layers.test($.layers)){let Ln=ke.side;ke.side=wn,ke.needsUpdate=!0,g0(_e,Y,$,Nt,ke,le),ke.side=Ln,ke.needsUpdate=!0,ie=!0}}ie===!0&&(Qt.updateMultisampleRenderTarget(ot),Qt.updateRenderTargetMipmap(ot))}y.setRenderTarget(wt,gt,Ot),y.setClearColor(L,I),kt!==void 0&&($.viewport=kt),y.toneMapping=qt}function Hl(P,G,Y){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ot=P.length;W<ot;W++){let pt=P[W],wt=pt.object,gt=pt.geometry,Ot=pt.group,qt=pt.material;qt.allowOverride===!0&&$!==null&&(qt=$),wt.layers.test(Y.layers)&&g0(wt,G,Y,gt,qt,Ot)}}function g0(P,G,Y,$,W,ot){P.onBeforeRender(y,G,Y,$,W,ot),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(y,G,Y,$,P,ot),W.transparent===!0&&W.side===Ne&&W.forceSinglePass===!1?(W.side=wn,W.needsUpdate=!0,y.renderBufferDirect(Y,G,$,W,P,ot),W.side=tr,W.needsUpdate=!0,y.renderBufferDirect(Y,G,$,W,P,ot),W.side=Ne):y.renderBufferDirect(Y,G,$,W,P,ot),P.onAfterRender(y,G,Y,$,W,ot)}function Wl(P,G,Y){G.isScene!==!0&&(G=zt);let $=At.get(P),W=m.state.lights,ot=m.state.shadowsArray,pt=W.state.version,wt=Q.getParameters(P,W.state,ot,G,Y),gt=Q.getProgramCacheKey(wt),Ot=$.programs;$.environment=P.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(P.isMeshStandardMaterial?Be:Je).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Ot===void 0&&(P.addEventListener("dispose",et),Ot=new Map,$.programs=Ot);let qt=Ot.get(gt);if(qt!==void 0){if($.currentProgram===qt&&$.lightsStateVersion===pt)return y0(P,wt),qt}else wt.uniforms=Q.getUniforms(P),P.onBeforeCompile(wt,y),qt=Q.acquireProgram(wt,gt),Ot.set(gt,qt),$.uniforms=wt.uniforms;let kt=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=ct.uniform),y0(P,wt),$.needsLights=oM(P),$.lightsStateVersion=pt,$.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.lightProbe.value=W.state.probe,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.directionalShadowMap.value=W.state.directionalShadowMap,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotShadowMap.value=W.state.spotShadowMap,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMap.value=W.state.pointShadowMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=qt,$.uniformsList=null,qt}function x0(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=Io.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function y0(P,G){let Y=At.get(P);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function rM(P,G,Y,$,W){G.isScene!==!0&&(G=zt),Qt.resetTextureUnits();let ot=G.fog,pt=$.isMeshStandardMaterial?G.environment:null,wt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hs,gt=($.isMeshStandardMaterial?Be:Je).get($.envMap||pt),Ot=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,ye=!!Y.morphAttributes.color,Fe=sr;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Fe=y.toneMapping);let Ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_e=Ee!==void 0?Ee.length:0,Nt=At.get($),ke=m.state.lights;if(Lt===!0&&(J===!0||P!==_)){let yn=P===_&&$.id===b;ct.setState($,P,yn)}let le=!1;$.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ke.state.version||Nt.outputColorSpace!==wt||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==gt||$.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ct.numPlanes||Nt.numIntersection!==ct.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==qt||Nt.morphTargets!==kt||Nt.morphNormals!==ie||Nt.morphColors!==ye||Nt.toneMapping!==Fe||Nt.morphTargetsCount!==_e)&&(le=!0):(le=!0,Nt.__version=$.version);let Ln=Nt.currentProgram;le===!0&&(Ln=Wl($,G,W));let Xs=!1,kn=!1,sa=!1,Ue=Ln.getUniforms(),Zn=Nt.uniforms;if(Tt.useProgram(Ln.program)&&(Xs=!0,kn=!0,sa=!0),$.id!==b&&(b=$.id,kn=!0),Xs||_!==P){Tt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ue.setValue(N,"projectionMatrix",P.projectionMatrix),Ue.setValue(N,"viewMatrix",P.matrixWorldInverse);let Sn=Ue.map.cameraPosition;Sn!==void 0&&Sn.setValue(N,xt.setFromMatrixPosition(P.matrixWorld)),Xt.logarithmicDepthBuffer&&Ue.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ue.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,kn=!0,sa=!0)}if(W.isSkinnedMesh){Ue.setOptional(N,W,"bindMatrix"),Ue.setOptional(N,W,"bindMatrixInverse");let yn=W.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ue.setValue(N,"boneTexture",yn.boneTexture,Qt))}W.isBatchedMesh&&(Ue.setOptional(N,W,"batchingTexture"),Ue.setValue(N,"batchingTexture",W._matricesTexture,Qt),Ue.setOptional(N,W,"batchingIdTexture"),Ue.setValue(N,"batchingIdTexture",W._indirectTexture,Qt),Ue.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Ue.setValue(N,"batchingColorTexture",W._colorsTexture,Qt));let $n=Y.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&at.update(W,Y,Ln),(kn||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,Ue.setValue(N,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Zn.envMap.value=gt,Zn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(Zn.envMapIntensity.value=G.environmentIntensity),kn&&(Ue.setValue(N,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&sM(Zn,sa),ot&&$.fog===!0&&it.refreshFogUniforms(Zn,ot),it.refreshMaterialUniforms(Zn,$,B,O,m.state.transmissionRenderTarget[P.id]),Io.upload(N,x0(Nt),Zn,Qt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Io.upload(N,x0(Nt),Zn,Qt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ue.setValue(N,"center",W.center),Ue.setValue(N,"modelViewMatrix",W.modelViewMatrix),Ue.setValue(N,"normalMatrix",W.normalMatrix),Ue.setValue(N,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let yn=$.uniformsGroups;for(let Sn=0,Zu=yn.length;Sn<Zu;Sn++){let Kr=yn[Sn];Jt.update(Kr,Ln),Jt.bind(Kr,Ln)}}return Ln}function sM(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function oM(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,G,Y){let $=At.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),At.get(P.texture).__webglTexture=G,At.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){let Y=At.get(P);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let aM=N.createFramebuffer();this.setRenderTarget=function(P,G=0,Y=0){C=P,S=G,w=Y;let $=!0,W=null,ot=!1,pt=!1;if(P){let gt=At.get(P);if(gt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(gt.__webglFramebuffer===void 0)Qt.setupRenderTarget(P);else if(gt.__hasExternalTextures)Qt.rebindTextures(P,At.get(P.texture).__webglTexture,At.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let kt=P.depthTexture;if(gt.__boundDepthTexture!==kt){if(kt!==null&&At.has(kt)&&(P.width!==kt.image.width||P.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(P)}}let Ot=P.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(pt=!0);let qt=At.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?W=qt[G][Y]:W=qt[G],ot=!0):P.samples>0&&Qt.useMultisampledRTT(P)===!1?W=At.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[Y]:W=qt,A.copy(P.viewport),R.copy(P.scissor),z=P.scissorTest}else A.copy(j).multiplyScalar(B).floor(),R.copy(rt).multiplyScalar(B).floor(),z=ft;if(Y!==0&&(W=aM),Tt.bindFramebuffer(N.FRAMEBUFFER,W)&&$&&Tt.drawBuffers(P,W),Tt.viewport(A),Tt.scissor(R),Tt.setScissorTest(z),ot){let gt=At.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,gt.__webglTexture,Y)}else if(pt){let gt=G;for(let Ot=0;Ot<P.textures.length;Ot++){let qt=At.get(P.textures[Ot]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ot,qt.__webglTexture,Y,gt)}}else if(P!==null&&Y!==0){let gt=At.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(P,G,Y,$,W,ot,pt,wt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=At.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pt!==void 0&&(gt=gt[pt]),gt){Tt.bindFramebuffer(N.FRAMEBUFFER,gt);try{let Ot=P.textures[wt],qt=Ot.format,kt=Ot.type;if(!Xt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-$&&Y>=0&&Y<=P.height-W&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+wt),N.readPixels(G,Y,$,W,It.convert(qt),It.convert(kt),ot))}finally{let Ot=C!==null?At.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(P,G,Y,$,W,ot,pt,wt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=At.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&pt!==void 0&&(gt=gt[pt]),gt)if(G>=0&&G<=P.width-$&&Y>=0&&Y<=P.height-W){Tt.bindFramebuffer(N.FRAMEBUFFER,gt);let Ot=P.textures[wt],qt=Ot.format,kt=Ot.type;if(!Xt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ie),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+wt),N.readPixels(G,Y,$,W,It.convert(qt),It.convert(kt),0);let ye=C!==null?At.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,ye);let Fe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cg(N,Fe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.deleteBuffer(ie),N.deleteSync(Fe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,Y=0){let $=Math.pow(2,-Y),W=Math.floor(P.image.width*$),ot=Math.floor(P.image.height*$),pt=G!==null?G.x:0,wt=G!==null?G.y:0;Qt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,pt,wt,W,ot),Tt.unbindTexture()};let lM=N.createFramebuffer(),cM=N.createFramebuffer();this.copyTextureToTexture=function(P,G,Y=null,$=null,W=0,ot=null){ot===null&&(W!==0?(go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=W,W=0):ot=0);let pt,wt,gt,Ot,qt,kt,ie,ye,Fe,Ee=P.isCompressedTexture?P.mipmaps[ot]:P.image;if(Y!==null)pt=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,gt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,qt=Y.min.y,kt=Y.isBox3?Y.min.z:0;else{let $n=Math.pow(2,-W);pt=Math.floor(Ee.width*$n),wt=Math.floor(Ee.height*$n),P.isDataArrayTexture?gt=Ee.depth:P.isData3DTexture?gt=Math.floor(Ee.depth*$n):gt=1,Ot=0,qt=0,kt=0}$!==null?(ie=$.x,ye=$.y,Fe=$.z):(ie=0,ye=0,Fe=0);let _e=It.convert(G.format),Nt=It.convert(G.type),ke;G.isData3DTexture?(Qt.setTexture3D(G,0),ke=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Qt.setTexture2DArray(G,0),ke=N.TEXTURE_2D_ARRAY):(Qt.setTexture2D(G,0),ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let le=N.getParameter(N.UNPACK_ROW_LENGTH),Ln=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xs=N.getParameter(N.UNPACK_SKIP_PIXELS),kn=N.getParameter(N.UNPACK_SKIP_ROWS),sa=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);let Ue=P.isDataArrayTexture||P.isData3DTexture,Zn=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){let $n=At.get(P),yn=At.get(G),Sn=At.get($n.__renderTarget),Zu=At.get(yn.__renderTarget);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zu.__webglFramebuffer);for(let Kr=0;Kr<gt;Kr++)Ue&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(P).__webglTexture,W,kt+Kr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.get(G).__webglTexture,ot,Fe+Kr)),N.blitFramebuffer(Ot,qt,pt,wt,ie,ye,pt,wt,N.DEPTH_BUFFER_BIT,N.NEAREST);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||At.has(P)){let $n=At.get(P),yn=At.get(G);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,lM),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,cM);for(let Sn=0;Sn<gt;Sn++)Ue?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$n.__webglTexture,W,kt+Sn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$n.__webglTexture,W),Zn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yn.__webglTexture,ot,Fe+Sn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yn.__webglTexture,ot),W!==0?N.blitFramebuffer(Ot,qt,pt,wt,ie,ye,pt,wt,N.COLOR_BUFFER_BIT,N.NEAREST):Zn?N.copyTexSubImage3D(ke,ot,ie,ye,Fe+Sn,Ot,qt,pt,wt):N.copyTexSubImage2D(ke,ot,ie,ye,Ot,qt,pt,wt);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Zn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(ke,ot,ie,ye,Fe,pt,wt,gt,_e,Nt,Ee.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,ot,ie,ye,Fe,pt,wt,gt,_e,Ee.data):N.texSubImage3D(ke,ot,ie,ye,Fe,pt,wt,gt,_e,Nt,Ee):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ot,ie,ye,pt,wt,_e,Nt,Ee.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ot,ie,ye,Ee.width,Ee.height,_e,Ee.data):N.texSubImage2D(N.TEXTURE_2D,ot,ie,ye,pt,wt,_e,Nt,Ee);N.pixelStorei(N.UNPACK_ROW_LENGTH,le),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ln),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xs),N.pixelStorei(N.UNPACK_SKIP_ROWS,kn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,sa),ot===0&&G.generateMipmaps&&N.generateMipmap(ke),Tt.unbindTexture()},this.initRenderTarget=function(P){At.get(P).__webglFramebuffer===void 0&&Qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Qt.setTextureCube(P,0):P.isData3DTexture?Qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Qt.setTexture2DArray(P,0):Qt.setTexture2D(P,0),Tt.unbindTexture()},this.resetState=function(){S=0,w=0,C=null,Tt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}};function bn(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},a=e[0].morphTargetsRelative,l=new he,c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Gg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Gg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Gg(e){let t,n,i,r=-1,s=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let o=new t(s),a=new ue(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<n;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*n}return r!==void 0&&(a.gpuType=r),a}var B2={coat:13081186,cream:15721160,toast:9067059},Hg=[{coat:7828332,cream:12169893,toast:4867907},{coat:9208435,cream:13287337,toast:5984582},{coat:4999754,cream:9143936,toast:2960429}],Wg=2760474,V2=new jt({vertexColors:!0,roughness:.95});function Yh(e,t){let n=new _t(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ue(i,3)),e}var ei=(e,t,n,i,r,s,o)=>Yh(new Xe(1,12,9),e).scale(r,s,o).translate(t,n,i);function wd(e,t,n,i,r=i){let s=new F(...t),o=new F(...n),a=o.clone().sub(s),l=Yh(new ee(r,i,a.length(),7),e);return l.applyQuaternion(new Fn().setFromUnitVectors(new F(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function el(e,t,n,i,r,s){return Yh(new _o(.02,r,5),e).rotateX(s).rotateZ(-t*5).translate(t,n,i)}function nl(e,t){let n=new yt(bn(t),V2);return n.layers.set(1),e.add(n),n}function Zh(e=null){let{coat:t,cream:n,toast:i}=e===null?B2:Hg[e%Hg.length],r=new Mt,s=new Mt;r.add(s);let o=[ei(t,0,.27,.01,.092,.095,.2),ei(t,0,.285,-.13,.088,.1,.09),ei(n,0,.245,-.165,.066,.08,.062),ei(i,0,.325,.04,.065,.048,.13)];for(let M=0;M<16;M++)o.push(el(M%3?t:i,.07*Math.sin(M*2.4),.35-.018*(M%3),-.14+.022*M,.065,.95));for(let M=0;M<7;M++)o.push(el(n,.05*Math.sin(M*1.9),.2,-.19+.012*M,.06,Math.PI-.3));nl(s,o);let a=new Mt;a.position.set(0,.32,.18),s.add(a),nl(a,[wd(t,[0,0,0],[0,.12,.055],.024,.017),ei(n,0,.145,.055,.026,.045,.026)]);let l=new Mt;l.position.set(0,.35,-.17),s.add(l);let c=[wd(t,[0,-.06,.03],[0,.05,-.02],.066,.056),ei(t,0,.09,-.045,.076,.07,.078),ei(n,0,.064,-.125,.04,.034,.055),ei(Wg,0,.082,e===null?-.18:-.212,.017,.013,.012)];e!==null&&c.push(ei(t,0,.075,-.155,.033,.03,.062));for(let M of[-1,1])c.push(ei(e===null?Wg:14263866,M*.034,.108,-.108,.012,e===null?.013:.008,.009),ei(16777215,M*.031,.113,-.116,.003,.003,.002)),e===null&&c.push(el(n,M*.035,.138,-.105,.045,-.9),el(n,M*.026,.035,-.135,.06,Math.PI+.35),el(i,M*.06,.14,-.03,.05,.3));nl(l,c);let h=[-1,1].map(M=>{let v=new Mt;return v.position.set(M*.055,.142,-.03),l.add(v),nl(v,[Yh(new _o(.032,.085,6),i).scale(1,1,.45).translate(0,.036,0)]),v}),u=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([M,v])=>{let y=new Mt;return y.position.set(M,.22,v),s.add(y),nl(y,[wd(t,[0,.02,0],[0,-.17,0],.03,.02),ei(n,0,-.2,-.012,.025,.02,.034)]),y}),d=0,f=0,p=0,x=0,g=0,m=0;return r.pose=(M,v,y)=>{let T=1-Math.exp(-v*8),S=M.mood==="alert"||M.mood==="uneasy",w=M.mood==="working",C=M.mood==="lying down",b=M.swimming?2.4:M.pace||0;M.says&&M.says.n!==g&&(m=M.says.how==="bark"?1.1:M.says.how==="yap"?.3:0),g=M.says?.n??g,m=Math.max(0,m-v);let _=m>0?Math.max(0,Math.sin(m*Math.PI*2/.35)):0;d+=v*(b?5+b*3.1:0),f+=((C?1:0)-f)*(1-Math.exp(-v*3)),p+=((S?1:0)-p)*T,x+=((M.mood==="here"&&Math.sin(y*.6)>.75?.42:0)-x)*T,s.position.y=-.135*f+Math.abs(Math.sin(d))*Math.min(.045,b*.008)+.004*Math.sin(y*2.2)+.035*_,u.forEach((R,z)=>{R.rotation.x=Math.min(.75,b*.17)*Math.sin(d+(z===0||z===3?0:Math.PI))+f*(z<2?1.45:-1.45)}),l.rotation.set(M.mood==="uneasy"?-.25:M.mood==="reporting"?.45:w?-.6+.12*Math.sin(y*6):-.42*f+.1*p+.05*Math.sin(y*.9)+.6*_,0,x),l.position.y=.35-.05*f,h[0].rotation.set(.1-.15*p,0,.35-.3*p),e!==null?h[1].rotation.set(.1-.15*p,0,-.35+.3*p):h[1].rotation.set(-1.5+1.15*p+.12*Math.sin(d),0,-.5+.2*p);let A=M.mood==="happy"?17:S?0:C?3:9;e!==null?a.rotation.set(M.mood==="uneasy"?1.25:2.1,0,.12*Math.sin(d*.5)):a.rotation.set(M.mood==="uneasy"?1.7:f*.9,0,S?0:(M.mood==="happy"?.85:.42)*Math.sin(y*A)),s.rotation.z=M.mood==="happy"?.09*Math.sin(y*17):0},r}function Jh(){let e=null;return{hear(t,n){let i=n-t;e===null||Math.abs(i-e)>5e3?e=i:e=i<e?e+(i-e)*.25:e+Math.min(1,(i-e)*.005)},then:t=>t-(e??0)-800}}function $h(e=14,t=e){let n=[],i=-1/0,r=-1/0;return{get last(){return n.at(-1)},push(s,o){if(s<=i)return;i=s;let a=n.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(n=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(n=[l]);let h=s-a.t>1200;(h||r>a.t)&&n.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,n.at(-1).t+1,n.at(-1).t+c/(h?t:e)*1e3)),l.t<=n.at(-1).t&&(l.t=n.at(-1).t+1),n.push(l),n.length>24&&n.shift()},read(s){if(!n.length)return null;for(r=s;n.length>3&&n[2].t<s;)n.shift();let o=n.findIndex(x=>x.t>s);if(o<=0){let x=o===0?n[0]:n.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=n[o-1],l=n[o],c=l.t-a.t,h=(s-a.t)/c,u=(x,g,m,M)=>{let v=g&&(m[x]-g[x])/(m.t-g.t),y=M&&(M[x]-m[x])/(M.t-m.t);return g===void 0?y:M===void 0?v:v*y<=0?0:2*v*y/(v+y)},d={...a.d},f=0,p=0;for(let x of["x","y","z"]){let g=u(x,n[o-2],a,l)*c,m=u(x,a,l,n[o+1])*c,M=l[x]-a[x];d[x]=a[x]+g*h+(3*M-2*g-m)*h*h+(g+m-2*M)*h*h*h;let v=(g+2*(3*M-2*g-m)*h+3*(g+m-2*M)*h*h)/c*1e3;x==="x"&&(f=v),x==="z"&&(p=v)}return d.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,d.pace=Math.hypot(f,p),d}}}function dn(e){let t=Jh(),n=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)n.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),n.has(l.id)||n.set(l.id,{track:$h(e)});let c=n.get(l.id);c.gone&&Object.assign(c,{track:$h(e),gone:null}),c.track.push(s,l)}for(let[l,c]of n)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of n)l.gone&&s>l.gone?n.delete(a):o.push(l.track.read(s));return o}}}var Fr=.32,il=new Map,Qe=new Map;function ws(e,t,n,i=!1){let r=[],s=Math.floor((e-n)/ze),o=Math.floor((t-n)/ze),a=Math.floor((e+n)/ze),l=Math.floor((t+n)/ze);for(let c=s;c<=a;c++)for(let h=o;h<=l;h++){let u=c+","+h,d=il.get(u);d||(d=qs(c,h),il.size>=32&&il.delete(il.keys().next().value),il.set(u,d));for(let f of d)Math.abs(f.x-e)<=n&&Math.abs(f.z-t)<=n&&(i||!Qe.has(f.id))&&r.push(f)}return r}function jh(e,t,n,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of e){let h=c.x-t,u=c.z-n,d=h*i+u*r;if(d<=0)continue;let f=c.radius+s,p=h*r-u*i,x=f*f*o-p*p;if(x<=0)continue;let g=(d-Math.sqrt(x))/o;g<a&&(a=Math.max(0,g),l=c)}return{fraction:a,tree:l}}function Xg(e,t,n,i,r,s,o){for(let a of e){let l=a.w+s,c=a.d+s,h=a.x-t,u=a.z-n,d=(h-Math.sign(i)*l)/i,f=(u-Math.sign(r)*c)/r;i&&d>=0&&d<o&&Math.abs(u-r*d)<=c&&(o=d),r&&f>=0&&f<o&&Math.abs(h-i*f)<=l&&(o=f)}return o}function qg(e,t,n,i,r){let s=ws(e,t,Math.hypot(n,i)+1);return jh(s,e,t,n,i,Fr).fraction===1&&Xg(r,e,t,n,i,Fr,1)===1}function Yg(e,t,n,i,r=[]){let s=jh(ws(e,t,Math.hypot(n,i)+.6),e,t,n,i,.19).fraction;return Xg(r,e,t,n,i,.19,s)}function G2(e,t,n,i){let r=e.x,s=e.z,o=t,a=n;for(let l of i){let c=l.w+Fr,h=l.d+Fr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function H2(e,t){let n=0;if(!t.airborne&&!t.swimming){let i=ql(t.x,t.z);if(i>.74){let r=q(t.x,t.z);r>.75&&r<85&&(n=.16*ve(.74,.96,i))}}for(let i of e){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:q(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=ve(a-.35,a+.35,o);n=Math.max(n,.41*l*(1-ve(i.radius+Fr,s,r)))}return n}function Rn(e,t,n,i=[],r=()=>!1){let s=Math.hypot(t,n),o=ws(e.x,e.z,s+3.6),a=Math.ceil(s/.2),l=e.x,c=e.z,h=!1,u=0,d=!1,f=!1;for(let p=0;p<a;p++){let x=r(e.x,e.z)?0:H2(o,e);f||=x>0;let g=t*(1-x)/a,m=n*(1-x)/a;for(let M=0;M<3;M++){let{fraction:v,tree:y}=jh(o,e.x,e.z,g,m,Fr),T=y?Math.max(0,v-1e-6):1,[S,w]=G2(e,g*T,m*T,i);if(S!==g*T||w!==m*T){h=!0,d=!0,jh(o,e.x,e.z,S,w,Fr).tree||(e.x+=S,e.z+=w,u+=Math.hypot(S,w));break}if(e.x+=g*T,e.z+=m*T,u+=Math.hypot(g,m)*T,!y)break;d=!0;let C=e.x-y.x,b=e.z-y.z,_=(m*C-g*b)*(1-T)/(C*C+b*b);if(g=-b*_,m=C*_,g*g+m*m<1e-14)break}}return!d&&!f&&(e.x=l+t,e.z=c+n,u=s),{distance:u,blocked:d,slowed:f,wall:h}}var Kh=ws;function sn(e,t,n=1.8,i=!1){let r=null,s=n;for(let o of ws(e,t,n+.5,i)){let a=Math.hypot(o.x-e,o.z-t)-o.radius;a<s&&(s=a,r=o)}return r}function Zg(e){let t=ws(e.x,e.z,4),n=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+Fr);if(n(e.x,e.z))return e;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+e.yaw,o=e.x+i*Math.sin(s),a=e.z+i*Math.cos(s);if(n(o,a)&&q(o,a)>.4)return{...e,x:o,z:a}}return e}function zo(e,t,n,i=1.31,r=1.43){let s=Math.cos(n),o=Math.sin(n);return ws(e,t,2.4).every(a=>{let l=a.x-e,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),u=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,u)>a.radius})}var ni=5,bs=(e,t)=>{let n=q(e,t);return n>.7&&n<82};function bd(e,t){let n=M=>[Math.round(M.x/ni),Math.round(M.z/ni)],[i,r]=n(e),[s,o]=n(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,d=(M,v)=>M+","+v,f=new Map([[d(i,r),0]]),p=new Map,x=[[0,i,r]],g=new Set;for(;x.length;){let M=0;for(let S=1;S<x.length;S++)x[S][0]<x[M][0]&&(M=S);let[,v,y]=x.splice(M,1)[0],T=d(v,y);if(!g.has(T)){if(g.add(T),v===s&&y===o)break;for(let S=-1;S<=1;S++)for(let w=-1;w<=1;w++){let C=v+S,b=y+w,_=d(C,b);if(!S&&!w||C<l||C>c||b<h||b>u||g.has(_)||!bs(C*ni,b*ni))continue;let A=Math.hypot(S,w)*ni,R=Math.abs(q(C*ni,b*ni)-q(v*ni,y*ni))/A,z=f.get(T)+A*(1+9*R*R);z<(f.get(_)??1/0)&&(f.set(_,z),p.set(_,[v,y]),x.push([z+Math.hypot(C-s,b-o)*ni,C,b]))}}}let m=[{x:t.x,z:t.z}];for(let M=p.get(d(s,o));M;M=p.get(d(...M)))m.unshift({x:M[0]*ni,z:M[1]*ni});return m[0]=m.length>1?{x:e.x,z:e.z}:m[0],W2(m)}function W2(e){for(let t=0;t<3;t++)e=e.map((n,i)=>i&&i<e.length-1?{x:(e[i-1].x+2*n.x+e[i+1].x)/4,z:(e[i-1].z+2*n.z+e[i+1].z)/4}:n);return e.map((t,n)=>{let i=n&&n<e.length-1&&sn(t.x,t.z,.8,!0);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var Jg={x:-8,z:100},Do=[{x:-8,z:206},{x:-38,z:238}],jg=e=>e===void 0?"feed":e<4.5||e>=22?"night":e<10||e>=16?"feed":"bed",X2,Qh=()=>X2||=Do.map(e=>bd(Jg,e)),Kg=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],Sd=.25,Qg=90,Ad=-.4;function tx(e,t,n=1){let i=e<0?ge(38,60,e/Ad):ge(38,10,e);return n*i*Et(.55+.107*t,.55,1.8)}function Lo(e,t,n,i){let r=Math.hypot(n-e,i-t);if(r>Qg||r>45&&nn((e+n)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,q(e,t))+1.4,o=Math.max(0,q(n,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(q(ge(e,n,c),ge(t,i,c))>ge(s,o,c))return!1}return!0}var q2=(e,t)=>e<8+3*Math.min(t,9);function Y2(e,t){let n=e.x;for(;n<e.x+160&&q(n+.5,t)>0;)n+=.5;for(;q(n+.02,t)>0;)n+=.02;return{x:n,z:t}}function ex({home:e=Jg,seed:t=947,known:n=[],hour:i}={}){let r={home:e,at:e,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(n.map(([s,o])=>[s,Et(Number(o)||0,Ad,1)])),seen:new Map};return r.thirst=150+200*rl(r),r.interest=30+60*rl(r),r.deer=Kg.map((s,o)=>{let a=e.x+Math.sin(o*2.4)*(4+2*o),l=e.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:q(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),Z2(r,i)}function Z2(e,t){let n=jg(t);if(e.alarm=0,e.startled=!1,n===e.part&&n==="feed")return e;e.part=n,e.at=n==="bed"?Do[e.bed]:e.home;for(let i of e.deer){let r=n==="feed"?{x:e.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:e.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:sl(e.at,i);Object.assign(i,r,{y:q(r.x,r.z),goal:null,errand:null,file:null,lying:n!=="feed",mood:"grazing",rest:on(e,120,900),up:0})}return e}function sl(e,t){let n=Kg.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=sl(e,{id:n,kind:"doe"});return $g(i.x,i.z,1.7)}return $g(e.x,e.z,3.5+1.6*t.id,t.id*1.9)}function $g(e,t,n,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:e+Math.sin(s)*n,z:t+Math.cos(s)*n};if(bs(o.x,o.z)&&!sn(o.x,o.z,1))return o}return{x:e,z:t}}var $2=[1,4,0,3,2];function Td(e,t,n){e.at=t,n||=bd(e.deer[1],t);for(let i of e.deer){let r=0;n.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(n[r].x-i.x,n[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:n,n:r,delay:$2.indexOf(i.id)*5+on(e,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function J2(e,t){if(t===e.part)return;let n=e.part;e.part=t,t==="bed"?Td(e,Do[e.bed],Qh()[e.bed]):n==="bed"&&(Td(e,e.home,Qh()[e.bed].toReversed()),e.thirst=20)}function rl(e){return e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296}var on=(e,t,n)=>t+(n-t)*rl(e),j2=.1;function Ss(e,t,n,i,r,s,o=!1){let a=Math.atan2(t,n),l=q(e.x,e.z),c=o?0:Math.min(4,i),h=(u,d)=>bs(u,d)||o&&q(u,d)>-.05||q(u,d)>l&&l<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+u,f=Math.sin(d),p=Math.cos(d);if(!(!h(e.x+f*c,e.z+p*c)&&c)&&h(e.x+f*i*r,e.z+p*i*r)){Rn(e,f*i*r,p*i*r,s),e.y=q(e.x,e.z),e.yaw=Math.atan2(-f,-p),e.pace=i;return}}}function K2(e,t,n){let i=new Set,r=new Map,s=null;for(let o of e.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=e.seen.get(a);l||e.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/n-l.pace)*(1-Math.exp(-n/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+n:0;let h=ge(1,.65,Et(l.rest/600));if(o.under)continue;let u=e.known.get(o.key)||0,d=1/0,f=1/0;for(let p of e.deer){let x=Math.hypot(o.x-p.x,o.z-p.z);x>Qg||!q2(x,l.pace)&&!Lo(p.x,p.z,o.x,o.z)||(x<60&&(!p.sensed||x<p.sensed.d)&&(p.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:u}),d=Math.min(d,x),f=Math.min(f,x-tx(u,l.pace,p.room)*h*(p.lying?.8:1)))}d!==1/0&&(f<0?((!s||f<s.margin)&&(s={...o,margin:f}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,n/480))}if(e.alarm<=0)for(let[o,a]of r)e.known.set(o,Et((e.known.get(o)||0)+a,Ad,1));for(let o of e.seen.keys())i.has(o)||e.seen.delete(o);return s}function Q2(e,t,n){if(t.mood="grazing",t.lying){if((t.rest-=n)>0)return;t.lying=!1,t.up=on(e,50,110),t.wait=on(e,8,20)}let i=sl(e.at,t);if((t.up-=n)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=n)<0?t.goal=null:Ss(t,a,l,.6,n,e.walls)}else if((t.wait-=n)<0){let a=rl(e)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=on(e,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Ss(t,r,s,Math.min(.9,o/n),n,e.walls);t.goal=null,t.lying=!0,t.rest=e.part==="night"?on(e,240,600):on(e,480,1e3)}function tT(e,t){let n=rl(e)*Math.PI*2,i=t.kind==="fawn"&&e.deer.find(c=>c.mother),r=e.at.x-t.x,s=e.at.z-t.z,o=Math.hypot(r,s);t.wait=on(e,6,18);let a,l;if(i)a=i.x+Math.sin(n)*2.5,l=i.z+Math.cos(n)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(n)*3,l=t.z+s*c+Math.cos(n)*3,t.wait*=.3}else{let c=on(e,3,14);a=e.at.x+Math.sin(n)*c,l=e.at.z+Math.cos(n)*c}bs(a,l)&&(t.goal={x:a,z:l,time:30})}function eT(e,t,n,i){e.alarm<=0&&J2(e,jg(i));let r=K2(e,t,n);r?(e.alarm=on(e,3.5,5),e.from={x:r.x,z:r.z},e.thirst=Math.max(e.thirst,90),e.startled=!0):e.alarm=Math.max(0,e.alarm-n),e.startled&&e.alarm<=0&&(e.startled=!1,e.part==="bed"&&Td(e,Do[e.bed=1-e.bed]));let s=e.deer.some(a=>a.file);if(e.alarm<=0&&e.part==="feed"&&!s&&(e.thirst-=n)<0){e.thirst=on(e,420,780);for(let a of e.deer){let l=Y2(e.home,e.home.z+(a.id-2)*3.2);a.errand={...l,delay:on(e,0,9),drink:on(e,20,45),time:240},a.goal=null}}e.interest-=n,e.interest<-45&&(e.interest=on(e,120,360));let o=e.deer.find(a=>a.sensed&&a.heed>0);for(let a of e.deer){if(a.pace=0,a.facing=null,e.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=on(e,40,120),a.wait=on(e,2,6),Ss(a,a.x-e.from.x,a.z-e.from.z,a.kind==="fawn"?9.8:10.4,n,e.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-n*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+n,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=on(e,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=n)>0)continue;let d=u.x-a.x,f=u.z-a.z;Math.hypot(d,f)<1.6||(h.time-=n)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Ss(a,d,f,a.kind==="fawn"?1.25:1.15,n,e.walls);continue}if(e.part!=="feed"){Q2(e,a,n);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=n)>0)continue;(h.time-=n)<0?a.errand=null:Math.hypot(u,d)>j2?Ss(a,u,d,Math.min(1.2,Math.hypot(u,d)/n),n,e.walls,Math.hypot(u,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=n)<0&&(a.errand=null));continue}if(a.bold&&e.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,u=l.z-a.z;a.facing=l.key,l.d>tx(l.familiar,0,1.4)+2?(a.mood="approaching",Ss(a,h,u,.7,n,e.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=n)<0?a.goal=null:Ss(a,h,u,.8,n,e.walls)}else(a.wait-=n)<0&&tT(e,a)}}function nx(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Sd;)eT(e,t,Sd,i),e.left-=Sd}var ix=(e,t)=>e.known.delete(t);var rx=e=>[...e.known].map(([t,n])=>[t,Math.round(n*1e3)/1e3]),sx=e=>e.deer.map(({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var Ed=.25,ol=-.28;function ox({name:e,x:t=0,z:n=0,seed:i=1}){return{name:e,x:t,z:n,y:q(t,n),yaw:0,pace:0,mood:"here",ears:0,wag:0,seed:i,n:0,left:0,side:1,watch:null,hush:6,sniff:0,happy:0,stuck:0,known:new Map,squirrel:60+120*St(i,3)}}var Id=e=>St(e.seed*17+e.n++,911),tu=(e,t,n,i=6)=>{let r=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan2(Math.sin(r-e.yaw),Math.cos(r-e.yaw));e.yaw+=s*(1-Math.exp(-n*i))};function Cd(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return;let l=Math.min(a,n*i),c=e.x,h=e.z;tu(e,t,i,9),Rn(e,s/a*l,o/a*l,r),Math.hypot(e.x-c,e.z-h)<l*.4?(++e.stuck%6===0&&(e.side=-e.side),Rn(e,-o/a*l*e.side,s/a*l*e.side,r)):e.stuck=0,e.pace=Math.hypot(e.x-c,e.z-h)/i}function nT(e,t,n,i){if(e.hush-=i,e.watch){e.watch.for-=i,(e.watch.for<0||t.pace>6)&&(e.watch.for<0&&["ahead","behind","roam"].includes(e.job)&&e.watch.kind!=="wolf"&&(e.report={x:e.watch.x,z:e.watch.z,for:9}),e.watch=null);return}if(!(e.hush>0)){for(let r of n)if(!e.known.has(r.id)){e.known.set(r.id,0),e.watch={x:r.x,z:r.z,kind:r.kind,for:7},e.hush=18;return}if((e.squirrel-=i)<0){e.squirrel=240+300*Id(e);let r=Id(e)*Math.PI*2;e.watch={x:e.x+Math.sin(r)*9,z:e.z+Math.cos(r)*9,kind:"squirrel",for:6},e.hush=18}}}var Or={hunting:5,leaping:4,lurking:3,about:2,resting:1},iT={hunting:"bark",leaping:"yap",lurking:"yap",about:"growl",resting:"growl"},rT={hunting:2.6,leaping:2.5,lurking:40,about:13,resting:180},sT=2.5;function oT(e,t,n,i,r){e.told??=new Map;for(let[a,l]of e.told)l.ago>180?e.told.delete(a):l.ago+=r;e.voice&&(e.voice.ago+=r);let[s]=n.filter(a=>Or[a.threat]).sort((a,l)=>Or[l.threat]-Or[a.threat]);if(!s||i.floor(e.x,e.z)<ol)return;let o=e.told.get(s.id);Or[s.threat]>3&&!(t.pace>6)&&(e.watch={x:s.x,z:s.z,kind:"wolf",for:2}),!(o&&Or[s.threat]<=o.alarm&&o.ago<rT[s.threat]*o.even)&&(e.told.set(s.id,{alarm:Or[s.threat],ago:0,even:.8+.5*Id(e)}),e.voice={n:(e.voice?.n??0)+1,how:iT[s.threat],ago:0},t.pace>6||(e.watch={x:s.x,z:s.z,kind:"wolf",for:Math.max(4,e.watch?.for??0)}))}function ax(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:8,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} takes it very gently, then swallows it whole`,`${e.name} has never been fed before in his life, he says`,`${e.name} carries it three steps away to eat in private`][e.n++%3])}function aT(e,t,n,i){let r=-Math.sin(e.head),s=-Math.cos(e.head),o,a;if(e.beat=(e.beat||0)+i,e.job==="ahead"){let l=5*Math.sin(e.beat*.7);o=t.x+r*17-s*l,a=t.z+s*17+r*l}else if(e.job==="behind")o=t.x-r*11,a=t.z-s*11;else{let l=e.beat*.32;o=t.x+15*Math.sin(l),a=t.z+15*Math.cos(l)}if(n.floor(t.x,t.z)>=ol)for(let l=0;l<6&&n.floor(o,a)<ol;l++)o+=(t.x-o)*.3,a+=(t.z-a)*.3;return{x:o,z:a}}function lT(e,t,n,i,r){let s=Math.hypot(t.x-e.x,t.z-e.z);e.pace=0,e.happy=Math.max(0,e.happy-r);for(let[f,p]of e.known)p>300?e.known.delete(f):e.known.set(f,p+r);s>70&&e.job!=="stay"&&(Object.assign(e,{x:t.x+Math.sin(t.yaw+.5)*3,z:t.z+Math.cos(t.yaw+.5)*3,watch:null}),Rn(e,0,0,i.walls)),nT(e,t,n,r),oT(e,t,n,i,r);let o=t.seated?1.25:1.9,a=t.yaw+(t.seated?1.15:.95),l={x:t.x+Math.cos(a)*o,z:t.z-Math.sin(a)*o};for(let f of i.fires||[]){let p=l.x-f.x,x=l.z-f.z,g=Math.hypot(p,x);g<1.7&&Object.assign(l,g>.01?{x:f.x+p/g*1.7,z:f.z+x/g*1.7}:{x:f.x+1.7,z:f.z})}e.report&&(e.report.for-=r)<0&&(e.report=null);let c=e.job&&e.job!=="close"&&!e.report&&e.watch?.kind!=="wolf",h=c&&e.job==="stay";h?Object.assign(l,e.post):c&&!t.seated&&Object.assign(l,aT(e,t,i,r));let u=Math.hypot(l.x-e.x,l.z-e.z);s>6&&!h&&(e.happy=0),e.happy>0&&e.hand?(e.mood="happy",Math.hypot(e.hand.x-e.x,e.hand.z-e.z)>1.1?Cd(e,e.hand,3,r,i.walls):tu(e,e.hand,r)):e.watch&&(s<14||c&&s<40)?(e.mood=e.watch.kind==="wolf"?"uneasy":"alert",e.watch.kind==="wolf"&&u>.6?Cd(e,l,u>4?8:3.4,r,i.walls):tu(e,e.watch,r)):u>(t.seated||h?.35:t.pace>.3||e.report?.6:2.2)?(e.mood=e.report?"reporting":c&&!t.seated&&!h?"working":"with you",Cd(e,l,u>8?13:u>4?8:Math.max(1.4,Math.min(5,u*1.6)),r,i.walls)):e.report?(e.mood="reporting",tu(e,e.report,r)):t.seated||h?e.mood="lying down":e.mood="here";let d=i.floor(e.x,e.z);e.swimming=d<ol,e.y=Math.max(d,ol),e.swimming&&e.mood!=="happy"&&(e.mood="swimming")}function lx(e,t,n,i,r){if(i.raft){let{id:a,x:l,z:c,y:h,yaw:u}=i.raft;for(let d of n)e.known.set(d.id,0);return e.happy=Math.max(0,e.happy-r),void Object.assign(e,{x:l,z:c,y:h,yaw:u,aboard:a,pace:0,swimming:!1,watch:null,report:null,voice:null,fx:t.x,fz:t.z,mood:e.happy>0?"happy":"here"})}e.aboard=null;let s=t.x-(e.fx??t.x),o=t.z-(e.fz??t.z);for(Math.hypot(s,o)>.15?e.head=Math.atan2(-s,-o):e.head??=t.yaw,e.fx=t.x,e.fz=t.z,e.left=Math.min(5,e.left+Math.max(0,r));e.left>=Ed;)lT(e,t,n,i,Ed),e.left-=Ed}function cx(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:6,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} leans his whole weight against you`,`${e.name}\u2019s tail is going so hard he can hardly stand`,`${e.name} puts his chin in your hand`][e.n++%3])}var cT=e=>/^biscuit$/i.test(e.name)?1:Math.round((.62+.5*St([...e.name.toLowerCase()].reduce((t,n)=>(t*31+n.codePointAt(0))%99991,7),41))*100)/100,hx=e=>({name:e.name,x:e.x,z:e.z,y:e.y,yaw:e.yaw,pace:e.pace,mood:e.mood,swimming:!!e.swimming,pitch:cT(e),...e.aboard&&{aboard:e.aboard},...e.voice?.ago<sT&&{says:{n:e.voice.n,how:e.voice.how}}});function ux(e,{deer:t=[],small:n=[],ducks:i=[],howls:r=[],oogles:s=[],wolves:o=[]}){let a=p=>({...p,far:Math.hypot(p.x-e.x,p.z-e.z)}),l=(p,x)=>p.map(a).filter(g=>g.far<x).sort((g,m)=>g.far-m.far),c=[],[h]=l(o,70).sort((p,x)=>(Or[x.threat]??0)-(Or[p.threat]??0)||p.far-x.far);h&&c.push({id:"wolves",kind:"wolf",x:h.x,z:h.z,threat:h.threat});let[u]=l(s,14).sort((p,x)=>Rd(x)-Rd(p)||p.far-x.far);u&&c.push({id:"oogles",kind:"wolf",x:u.x,z:u.z,threat:Rd(u)?"leaping":"lurking"});for(let p of r){let x=hT.indexOf(p.toward)*Math.PI/4;c.push({id:"wolf",kind:"wolf",x:e.x+Math.sin(x)*50,z:e.z-Math.cos(x)*50})}c.push(...l(n,13).map(({id:p,kind:x,x:g,z:m})=>({id:p,kind:x,x:g,z:m})));let[d]=l(t,60).filter(p=>Lo(e.x,e.z,p.x,p.z));d&&c.push({id:"deer",kind:"deer",x:d.x,z:d.z});let[f]=l(i.slice(0,1),45);return f&&c.push({id:"ducks",kind:"duck",x:f.x,z:f.z}),c}var hT=["north","northeast","east","southeast","south","southwest","west","northwest"],Rd=e=>["crouching","running","pouncing"].includes(e.mood)?1:0;var fx=Math.PI*2,Pd=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*(t-i)/(s-i||1)}return e.at(-1)[1]};function dx(e,t,{seconds:n,pitch:i,loud:r,mouth:s,breath:o,rough:a,flutter:l=0,bite:c}){let h=Math.floor(n*e),u=new Float32Array(h),d=s.map(()=>[0,0]),f=0,p=0,x=0;for(let g=0;g<h;g++){let m=g/h;p+=(t()*2-1-p)*.02;let M=Pd(i,m)*(1+p*a);f+=M/e;let v=f%1,y=v<.55?Math.sin(Math.PI*v/.55)**2:0,T=Math.floor(f)%2?1-a*.8:1;x=t()*2-1;let S=(y*T-.28)*(1-o)+x*o*(.35+y),w=l?.35+.65*Math.max(0,Math.sin(fx*l*(g/e)+p*9))**2:1,C=0;s.forEach(({hz:b,wide:_,strong:A},R)=>{let z=fx*Pd(b,m)/e,L=Math.exp(-Math.PI*_/e),[I,U]=d[R],O=S*(1-L)+2*L*Math.cos(z)*I-L*L*U;d[R]=[O,I],C+=(O-U)*A}),u[g]=Math.tanh(C*c)*Pd(r,m)*w}return wr(u)}function px(e,t,n=1){let i=430*n*(.92+.16*t()),r=.95+.1*t();return dx(e,t,{seconds:(.16+.04*t())/n**.5,pitch:[[0,i*.72],[.2,i*1.55],[.45,i*1.3],[1,i*.55]],loud:[[0,0],[.05,1],[.4,.85],[.7,.35],[1,0]],mouth:[{hz:[[0,560*n],[.3,1050*r*n],[1,620*n]],wide:420,strong:1},{hz:[[0,1600*n],[.3,2150*r*n],[1,1700*n]],wide:700,strong:1.1},{hz:[[0,3500*n],[1,3700*n]],wide:1300,strong:1.1}],breath:.34,rough:.75,bite:3.2})}function mx(e,t,n=1){let i=92*n*(.93+.14*t());return dx(e,t,{seconds:1.5+.7*t(),pitch:[[0,i*.9],[.4,i*1.14],[1,i*.86]],loud:[[0,0],[.18,.7],[.5,1],[.8,.6],[1,0]],mouth:[{hz:[[0,300*n],[.5,380*n],[1,310*n]],wide:200,strong:1},{hz:[[0,900*n],[1,950*n]],wide:150,strong:1.3},{hz:[[0,2500*n],[1,2400*n]],wide:700,strong:.2}],breath:.3,rough:.4,flutter:27,bite:4})}function gx(e,t){if(e!=="bark")return[0];let n=[0];for(let i=1+Math.floor(t()*3);i>0;i--)n.push(n.at(-1)+.27+.16*t());return n}function xx(e,t,n,i){let r=new Map,s=new Map,o=new Map,a=dn(),l=[],c=0,h=null,u=!1,d=null,f=()=>null,p=[],x=null,g=0,m=null,M=()=>0,v=()=>l.find(w=>Math.hypot(w.x-t.x,w.z-t.z)<2.2);function y(w,C){let b=w==="growl"?mx:px,_=b.name+C;return o.has(_)||o.set(_,Array.from({length:4},()=>{let A=b(m.sampleRate,Math.random,C),R=m.createBuffer(1,A.length,m.sampleRate);return R.copyToChannel(A,0),R})),o.get(_)[Math.floor(Math.random()*4)]}function T(w){if(!m||m.state!=="running"||!(M()>0))return;let C=_r(t,w),b=m.createPanner(),_=m.createGain();b.panningModel="HRTF",b.distanceModel="inverse",b.refDistance=w.says.how==="growl"?2:7,b.rolloffFactor=1.1,b.positionX.value=C.x,b.positionY.value=C.y,b.positionZ.value=C.z,_.gain.value=M()*(t.under?.1:1)*(w.says.how==="growl"?.5:.6),_.connect(b).connect(m.destination);let A=0;for(let R of gx(w.says.how,Math.random)){let z=m.createBufferSource();z.buffer=y(w.says.how,w.pitch||1),z.connect(_),A++,z.onended=()=>--A||b.disconnect(),z.start(m.currentTime+R)}}function S(w,C){if(u){h||(h=ox({name:"Biscuit",x:t.x+Math.sin(t.yaw)*7,z:t.z+Math.cos(t.yaw)*7,seed:1+Math.floor(Math.random()*1e6)}));let A=d&&w>0?Math.hypot(t.x-d.x,t.z-d.z)/w:0;if(!x||(g-=w)<0){g=.25;let{nose:R,...z}=i();x=z,p=ux(h,R)}d={x:t.x,z:t.z},lx(h,{x:t.x,z:t.z,yaw:t.yaw,seated:Number.isFinite(t.sit),pace:A},p,{...x,raft:x.raft&&{id:x.raft,...f(x.raft)},floor:n},w),a.feed([{id:"biscuit",...hx(h)}],performance.now()-h.left*1e3)}let b=!1,_=new Set;l=a.list();for(let A of l){let R=A.aboard&&f(A.aboard);R&&Object.assign(A,R),_.add(A.id);let z=r.get(A.id);z||(z=Zh(),z.position.set(A.x,A.y,A.z),z.rotation.y=A.yaw,r.set(A.id,z),e.add(z)),z.position.x=A.x,z.position.z=A.z,z.position.y=R?A.y+.03:A.swimming?A.y+.03*Math.sin(C*5):n(z.position.x,z.position.z);let L=Math.atan2(Math.sin(A.yaw-z.rotation.y),Math.cos(A.yaw-z.rotation.y));z.rotation.y+=Et(L,-1.5,1.5)*(1-Math.exp(-w*8));let I=Math.hypot(z.position.x-t.x,z.position.z-t.z);z.visible=I<160,b||=I<80,s.has(A.id)?A.says&&A.says.n!==s.get(A.id)&&(s.set(A.id,A.says.n),T(A)):s.set(A.id,A.says?.n??0),z.visible&&z.pose(A,w,C)}for(let[A,R]of r)_.has(A)||(e.remove(R),r.delete(A),s.delete(A));c=b?Math.floor(C*4):0}return{start(w){u=!w},listen(w,C){m=w,M=C},update:(w,C=performance.now())=>u||a.feed(w||[],C),draw:S,near:v,hand:w=>h&&(w==="snack"?ax:cx)(h,t),carry:w=>f=w,about:()=>h?[{id:"dog-biscuit",x:h.x,z:h.z,pace:h.pace}]:[],get stamp(){return c}}}var uT=new Ba(.85,1,40).rotateX(-Math.PI/2);function ko(e){let t=[];return{add(n,i,r,s){let o=new yt(uT,new De({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(n,.03,i),o.renderOrder=2,o.layers.set(1),e.add(o),t.push({m:o,age:0,size:r,life:s})},draw(n){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=n)/r.life;s>=1?(e.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var fT=1.9,zd=45;var X5=6*36e5,al={x:-5.8,z:-9.6};function ll(e){return!e.some(t=>t.id==="welcome-fire")||e.some(t=>Dd(t))?null:{...al,y:q(al.x,al.z)}}var Dd=e=>e.id!=="welcome-fire"&&["deck","fire","sign"].includes(e.kind)&&Math.abs(e.x-al.x)<1.8&&Math.abs(e.z-al.z)<1.8,yx=(e,t)=>!!e&&!t.under&&!t.airborne&&Math.hypot(t.x-e.x,t.z-e.z)<=fT,vx=e=>Math.max(0,Math.min(1,1-(e-1.5)/(zd-1.5)))**2;var Uo=e=>e.title?`\u201C${e.title}\u201D`:"a song";var or=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],nu=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],wx=["North","East","South","West"],hl=[[0,-1],[1,0],[0,1],[-1,0]],Ld=192,Mx=240,_x=e=>String(e??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function bx(e,t,n,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=dT(t,n,i,s+4);for(let c of e.keys())l.some(h=>h.sign.id===c)||e.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(e.has(c.id)||e.set(c.id,r),h<=o||r-e.get(c.id)<a)return c}return null}var dT=(e,t,n,i=12)=>e.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-n)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),No=e=>Math.round(e/3)*3,vi=(e,t,n)=>e.x===t&&e.z===n;function Sx(e,t=!1){let n=t?0:3;return{x:No(e.x-n*Math.sin(e.yaw)),z:No(e.z-n*Math.cos(e.yaw))}}var In=(e,t,n)=>e.find(i=>i.kind==="deck"&&vi(i,No(t),No(n)));function Ts(e,t,n){return e.some(i=>i.kind==="roof"&&vi(i,No(t),No(n)))}function Tx(e,t,n){return Math.max(q(t,n),In(e,t,n)?.y??-1/0)}function cl(e,t){if(!t)return!1;let n=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(e.x-t.x)<1.54+1.31*n+1.43*i&&Math.abs(e.z-t.z)<1.54+1.43*n+1.31*i}function Bn(e){let[t,n]=hl[e.side];return[e.x+t*1.5,e.z+n*1.5]}var iu={door:"doorway",glass:"window"},Ax=e=>!["deck","roof","sign","fire","door","glass","gable"].includes(e.kind),kd=(e,t)=>{let[n,i]=Bn(e),[r,s]=Bn(t);return n===r&&i===s},Ex=(e,t)=>e.find(n=>iu[n.kind]===t.kind&&kd(n,t));function pT(e){let t=e.filter(n=>n.kind==="roof");return t.flatMap(n=>[n.side,(n.side+2)%4].map(i=>({kind:"end",x:n.x,z:n.z,y:n.y,side:i}))).filter(n=>{let[i,r]=hl[n.side];return!e.some(s=>s.kind==="gable"&&kd(s,n))&&!t.some(s=>vi(s,n.x+3*i,n.z+3*r)&&s.y===n.y&&(s.side-n.side)%2===0)})}function mT(e,t,n){let i=t.kind==="gable"?pT(e):e.filter(l=>l.kind===iu[t.kind]&&!Ex(e,l)),r=i.find(l=>kd(t,l));if(r)return r;let s=n.x-1.2*Math.sin(n.yaw||0),o=n.z-1.2*Math.cos(n.yaw||0),a=l=>Math.hypot(Bn(l)[0]-s,Bn(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var Cx=2.4;function Ud(e,t,n=!1){let i=null,r=Cx;for(let s of e){if(s.kind!=="door")continue;let[o,a]=Bn(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||n&&c<.55||(i=s,r=l)}return i}var gT={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function Nd(e,t,n=0){let i=null,r=.9;for(let s of e){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Bn(s),l=o-t.x,c=s.y+gT[s.kind]-((t.y??q(t.x,t.z))+1.62),h=a-t.z,u=Math.hypot(l,c,h);if(u>7||u<.01)continue;let d=(-l*Math.sin(t.yaw)*Math.cos(n)+c*Math.sin(n)-h*Math.cos(t.yaw)*Math.cos(n))/u;d<=r||(r=d,i=s)}return i}function Rx(e,t,n=[],i){let r=i?e.find(d=>d.kind==="door"&&d.id===i):Ud(e,t);if(!r)return{error:"No door in reach"};let[s,o]=Bn(r),[a,l]=hl[r.side];if(Math.hypot(s-t.x,o-t.z)>Cx+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(eu(c,t))return{error:"Step clear of the door first"};let d=n.find(f=>eu(c,f));if(d)return{error:`${d.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,u=r.open?c:{...r,open:h?1:-1};return{list:e.map(d=>d===r?u:d),result:u.open?"Door open":"Door latched"}}function Fd(e){let t=[],n=ll(e);n&&t.push({x:n.x,z:n.z,w:.27,d:.27,bottom:n.y,top:n.y+.75});for(let i of e){if(!Ax(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Bn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function eu(e,t){return Fd([e]).some(n=>Math.abs(n.x-t.x)<n.w+.35&&Math.abs(n.z-t.z)<n.d+.35)}function ul(e,t,n,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!or.includes(o)||!Number.isInteger(a)||!hl[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-n.x,s-n.z)>5.2)return{error:"Choose a nearby grid square"};let l=In(e,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??q(r,s)+.24},h=u=>({piece:c,error:u});if(e.length>=Ld)return h("Building limit reached");if(n.swimming||n.airborne)return h("Stand on land or a deck");if(ll(e)&&Dd(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(e.some(x=>x.kind==="sign"&&vi(x,r,s)))return h("A signpost stands here");if(e.some(x=>x.kind==="fire"&&vi(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)u.push(q(r+1.5*x,s+1.5*g));let d=Math.max(...u),f=Math.min(...u),p=hl.map(([x,g])=>In(e,r+3*x,s+3*g)).filter(Boolean);if(c.y=p[0]?.y??d+.24,p.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!p.length&&f<.05)return h("Start on land, then extend over water");if(d>c.y-.04)return h("Ground rises above the deck");if(c.y-f>5)return h("Too high for the support posts");if(!zo(r,s,0,1.5,1.5))return h("A tree is in the way");if([n,...i].some(x=>cl(c,x.tent)))return h("Leave room for the tent");if(vr.some(([,x,g])=>Math.abs(x-r)<1.85&&Math.abs(g-s)<1.85))return h("Keep the trailhead clear");if(Mr(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=q(r,s),l)return h("Not on a wooden deck");if(e.some(u=>vi(u,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!zo(r,s,0,1.3,1.3))return h("Too close to a tree");if(e.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([n,...i].some(u=>cl(c,u.tent)))return h("Too close to a tent");if(Mr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(e.some(u=>u.kind==="fire"&&vi(u,r,s)))return h("There is a fire ring here");if(e.some(u=>u.kind==="sign"&&vi(u,r,s)))return h("A signpost stands here");if(!l){if(c.y=q(r,s),c.y<.35)return h("Find dry ground or a deck");if(!zo(r,s,0,.8,.35))return h("A tree is in the way");if([n,...i].some(u=>cl(c,u.tent)))return h("Leave room for the tent");if(Mr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else if(iu[o]||o==="gable"){let u=mT(e,c,n);if(!u)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:u.x,z:u.z,side:u.side,y:u.y}),o==="door"&&(c.open=0,[n,...i].some(d=>eu(c,d))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(e.some(u=>u.kind==="roof"&&vi(u,r,s)))return h("Roof already here")}else{let[u,d]=Bn(c);if(e.some(f=>Ax(f)&&Bn(f)[0]===u&&Bn(f)[1]===d))return h("Edge occupied \xB7 R to rotate");if([n,...i].some(f=>eu(c,f)))return h("Move away from this edge")}}return{piece:c}}function Ix(e,t,n,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?e.find(c=>c.id===t.remove&&c.owner===r):e.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-n.x,a.z-n.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&e.some(c=>c.kind==="gable"&&vi(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&e.some(c=>c!==a&&vi(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(iu).includes(a.kind)&&Ex(e,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:e.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=ul(e,t,n,i);if(o)return{error:o};if(s.kind==="sign"){let a=_x(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>Mx)return{error:`That is ${l} characters. A sign holds ${Mx}`};Object.assign(s,{text:a,maker:_x(n.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...e,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:nu[or.indexOf(s.kind)]+" placed"}}function Px(e,t){return e.map(({owner:n,...i})=>({...i,mine:n===t}))}var ou=12,au=.2,xT=5.6,As=1.15,ru=1.75,yT=-.13,vT=5.6,MT=1.8,Od=[[0,-1.15],[-.55,.1],[.55,.1]],zx=[0,1.3],Fo=(e,[t,n])=>{let i=Math.sin(e.yaw),r=Math.cos(e.yaw);return{x:e.x+t*r-n*i,z:e.z-t*i-n*r}};function Bd(e={}){return{next:e.next||1,list:(e.list||[]).map(t=>({...t,v:0,crew:[null,null,null]}))}}var Dx=e=>({next:e.next,list:e.list.map(({id:t,who:n,x:i,z:r,yaw:s})=>({id:t,who:n,x:i,z:r,yaw:s}))});var _T=[[0,0],[As,ru],[-As,ru],[As,-ru],[-As,-ru],[As,0],[-As,0]],su=(e,t)=>_T.some(n=>{let i=Fo(e,n);return q(i.x,i.z)>yT||!!In(t,i.x,i.z)}),Lx=(e,t)=>e.list.some(n=>n.id!==t.id&&Math.hypot(n.x-t.x,n.z-t.z)<3.1);function Vd(e,t,n){for(let i=2.4;i<10;i+=.3){let r={x:t.x-Math.sin(t.yaw)*i,z:t.z-Math.cos(t.yaw)*i,yaw:t.yaw};if(!su(r,n)&&!Lx(e,r))return r}return null}var kx=(e,t)=>e.list.find(n=>n.crew.includes(t))||null;function Ux(e,t,n,i,r){if(n.swimming||n.under||n.airborne)return{error:"Stand at the water\u2019s edge to build a raft"};let s=Vd(e,n,i);if(!s)return{error:"Face the water, close to the edge"};let o=e.list.find(l=>l.who===t);if(o?.crew.some(Boolean))return{error:"Someone is aboard your other raft"};if(!r(ou))return{error:`A raft takes ${ou} wood \xB7 Chop a fir or two`};e.list=e.list.filter(l=>l!==o);let a={id:"raft-"+e.next++,who:t,...s,v:0,crew:[null,null,null]};return e.list.push(a),{raft:a,result:"You lash the logs together and push her in \xB7 "+(o?"Your old raft is broken up":"Wade out and climb aboard")}}function Gd(e,t){return e.list.map(n=>({r:n,d:Math.hypot(n.x-t.x,n.z-t.z)})).filter(({d:n})=>n<xT).sort((n,i)=>n.d-i.d)[0]?.r}function Nx(e,t,n){if(kx(e,t))return{error:"You are already aboard"};let i=Gd(e,n);if(!i)return{error:"No raft in reach"};if(n.under||n.airborne)return{error:"Find your feet first"};let r=i.crew.indexOf(null);return r<0?{error:"All three places are taken"}:(i.crew[r]=t,{raft:i,seat:r,result:r?"You climb aboard and sit back":"You take the paddle"})}function Hd(e,t){for(let n=1.9;n<6;n+=.4)for(let i=0;i<16;i++){let r=e.yaw+(i%2?1:-1)*Math.ceil(i/2)*(Math.PI/8),s=e.x-Math.sin(r)*n,o=e.z-Math.cos(r)*n;if(q(s,o)>-.3||In(t,s,o))return{x:s,z:o}}return null}function Fx(e,t,n){let i=kx(e,t);if(!i)return{error:"You are not aboard a raft"};let r=i.crew.indexOf(t);if(i.crew[r]=null,!r){let a=i.crew.findIndex(Boolean);a>0&&([i.crew[0],i.crew[a]]=[i.crew[a],null])}let s=Hd(i,n),o=!i.crew.some(Boolean);return o&&(i.v=0),{...s??Fo(i,[As+1,0]),raft:i,result:s?o?"You drop the anchor and step ashore":"You step ashore":"You slip over the side"}}function Ox(e,t,n,i,r,s=null){let o=!1;for(let a=Math.min(i,1);a>1e-6;a-=.05){let l=Math.min(.05,a),c=t>0?vT*t:MT*t,h=su(e,r);e.v+=(c-e.v)*(1-Math.exp(-l*(t?.8:.45)));let u=e.yaw-n*l*(.55+.12*Math.abs(e.v)),d={...e,yaw:u};(h||!su(d,r))&&(e.yaw=u);let f={...e,x:e.x-Math.sin(e.yaw)*e.v*l,z:e.z-Math.cos(e.yaw)*e.v*l};!h&&su(f,r)||s&&Lx(s,f)?(o||=Math.abs(e.v)>.8,e.v=0):Object.assign(e,{x:f.x,z:f.z})}return Math.abs(e.v)<.02&&(e.v=0),o}var Vx=new jt({vertexColors:!0,roughness:.95}),wT=[!0,!1].map(e=>new De({color:e?8519641:16744549,transparent:!0,opacity:.5,depthWrite:!1})),Oo=(e,t)=>{let n=new _t(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ue(i,3)),e},Wd=(e,t,n)=>Oo(new ee(e,e*1.06,t,9),n);function bT(){let e=[];for(let t=0;t<7;t++){let n=.15+.012*(t*5%3),i=3.6+.16*Math.sin(t*2.3);e.push(Wd(n,i,[8017723,7162931,8610111][t%3]).rotateX(Math.PI/2).translate((t-3)*.325,.07,.05*Math.sin(t*1.7)));for(let r of[-1,1])e.push(Oo(new ee(n*.96,n*.96,.02,9),13215083).rotateX(Math.PI/2).translate((t-3)*.325,.07,.05*Math.sin(t*1.7)+r*i/2))}for(let t of[-1.35,.55,1.45]){e.push(Wd(.055,2.35,9268040).rotateZ(Math.PI/2).translate(0,.27,t));for(let n=0;n<7;n++)e.push(Oo(new wo(.085,.018,5,9),14272410).rotateY(Math.PI/2).translate((n-3)*.325,.25,t))}for(let t=0;t<3;t++)e.push(Oo(new wo(.17-.015*t,.026,6,14),14272410).rotateX(Math.PI/2).translate(.82,.27+.045*t,1.05));return e.push(Oo(new us(.15,0),7829103).scale(1.1,.8,1).translate(-.85,.32,1.08)),bn(e.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function ST(){let e=bn([Wd(.026,1.75,11897432),Oo(new Ve(.17,.5,.03),13081186).translate(0,-1.05,0)].map(t=>t.toNonIndexed()).map(t=>(t.deleteAttribute("uv"),t)));return new yt(e,Vx)}var TT=null;function Bx(e=null){let t=new Mt,n=new yt(TT??=bT(),e===null?Vx:wT[e?0:1]);return n.layers.set(1),t.add(n),e!==null||(t.oar=ST(),t.oar.layers.set(1),t.add(t.oar)),t}function Gx(e,t,{profile:n,pieces:i,post:r,pay:s,toast:o,splash:a=()=>{}}){let l="farwater.rafts.1:"+n,c=dn(9),h=ko(e),u=new Map,d=()=>p?"me":t.id,f=Bd(),p=!1,x=[],g=null,m=null,M=null,v=0,y=0,T=!1,S=0,w=null,C=()=>{try{localStorage.setItem(l,JSON.stringify(Dx(f)))}catch{}},b=z=>g?.id===z?g:x.find(L=>L.id===z);function _(){let z=f.list.find(I=>I.crew.includes(d())),L=z?z.crew.indexOf(d()):-1;if(!z)return m=null,g=null,void(t.afloat=null);m?.id!==z.id&&(w=null),m={id:z.id,seat:L},t.afloat=z.id,L?g=null:g?.id!==z.id?g={...b(z.id)||z,crew:z.crew}:g.crew=z.crew}function A(z,L){t.sit=null,Object.assign(t,{x:z,z:L})}async function R(z){if(!T){if(p){g&&Object.assign(f.list.find(I=>I.id===g.id),{x:g.x,z:g.z,yaw:g.yaw,v:g.v});let L=z==="launch"?Ux(f,"me",t,i(),s):z==="board"?Nx(f,"me",t):Fx(f,"me",i());return z==="leave"&&!L.error&&A(L.x,L.z),_(),L.error||C(),o(L.error||L.result,3)}T=!0;try{let L=await r({what:z,raft:g&&{id:g.id,x:g.x,z:g.z,yaw:g.yaw,v:g.v}});f.list=L.rafts,z==="leave"&&Number.isFinite(L.x)&&A(L.x,L.z),_(),o(L.result,3)}catch{o("Check the room connection and try again",2)}finally{T=!1}}}return{start(z){if(p=!z,!!p)try{f=Bd(JSON.parse(localStorage.getItem(l))||{})}catch{}},update(z,L=performance.now()){p||!z||(T||(f.list=z,_()),c.feed(z.map(I=>({...I,y:0})),L))},act:R,get helm(){return g&&!p?{id:g.id,x:g.x,z:g.z,yaw:g.yaw,v:g.v}:void 0},get riding(){return m},near:()=>m?null:Gd({list:x},t),full:z=>z.crew.every(Boolean),ride(z,{f:L=0,a:I=0}={}){if(!m)return null;if(g){let B=g.yaw;Ox(g,L,I,z,i(),{list:f.list})&&a("bump"),t.yaw+=g.yaw-B,v=L||I?v+z*4.4:0,p&&Object.assign(f.list.find(Z=>Z.id===g.id),{x:g.x,z:g.z,yaw:g.yaw,v:g.v})}let U=b(m.id);if(!U)return au;!g&&w!==null&&(t.yaw+=Math.atan2(Math.sin(U.yaw-w),Math.cos(U.yaw-w))),w=U.yaw;let O=Fo(U,Od[m.seat]);return Object.assign(t,{x:O.x,z:O.z,sit:U.yaw}),au},place(z,L){let I=b(z);return I&&{...Fo(I,L==="bow"?zx:Od[L]??[0,0]),y:au,yaw:I.yaw}},seatOf(z){for(let L of x){let I=L.crew.indexOf(z);if(I>=0)return{id:L.id,seat:I}}return null},preview(z){if(M&&(e.remove(M),M=null),!z)return null;let L=Vd(f,t,i());return L&&(M=Bx(!0),M.position.set(L.x,.02,L.z),M.rotation.y=L.yaw,e.add(M)),L},draw(z,L){x=p?f.list:c.list(),g&&(x=[...x.filter(O=>O.id!==g.id),g]);let I=new Set,U=!1;for(let O of x){I.add(O.id);let B=u.get(O.id);B||(B=Bx(),e.add(B),u.set(O.id,B));let Z=Math.hypot(O.x-t.x,O.z-t.z);B.visible=Z<420,U||=Z<120,B.position.set(O.x,-.02+.022*Math.sin(L*1.3+O.x),O.z),B.rotation.set(.012*Math.sin(L*.9+O.z),O.yaw,.016*Math.sin(L*1.1+O.x));let H=O===g?v:Math.abs(O.v)>.5&&O.crew[0]?L*4.4:0,j=Math.floor(H/(Math.PI*2))%2?-1:1;O.crew[0]&&H?(B.oar.position.set(j*.75,.95+.12*Math.cos(H),.75-.35*Math.sin(H)),B.oar.rotation.set(.55*Math.sin(H),0,j*.42)):(B.oar.position.set(.95,.3,0),B.oar.rotation.set(Math.PI/2,0,0))}for(let[O,B]of u)I.has(O)||(e.remove(B),B.oar.geometry.dispose(),u.delete(O));if((y-=z)<0){y=.55;for(let O of x)if(Math.abs(O.v)>1.2&&Math.hypot(O.x-t.x,O.z-t.z)<90)for(let B of[-.9,.9])h.add(...Object.values(Fo(O,[B,-1.7])),1.5,2.2)}h.draw(z),S=U?Math.floor(L*(x.some(O=>O.v)?12:3))+":"+x.length:x.length},keep:()=>p&&C(),get stamp(){return S}}}var AT=[.24,.17,.1];function ET(e){let t=[],n=[],i=[],r=0;for(let s=1;s<e.length;s++){let o=e[s-1],a=e[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),u=-(a.x-o.x)/(l||1);for(let d=s===1?0:1;d<=c;d++){let f=o.x+(a.x-o.x)*d/c,p=o.z+(a.z-o.z)*d/c,x=Math.min(1,Math.min(r,400)/14),g=(.6+.35*Ge(f*.21,p*.21))*x,m=.22+.1*Ge(f*.6+9,p*.6);r+=l/c;for(let[v,y]of[[-m*2.1,0],[0,g],[m*2.1,0]]){let T=f+h*v,S=p+u*v;t.push(T,q(T,S)+.06,S),n.push(...AT,y)}let M=t.length/3/3-1;if(M){let v=(M-1)*3;for(let y of[0,1])i.push(v+y,v+y+1,v+y+3,v+y+1,v+y+4,v+y+3)}}}return[t,n,i]}function CT({x:e,z:t},n){let i=[e,q(e,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=n*(.85+.25*Ge(e+Math.cos(l)*2,t+Math.sin(l)*2)),h=e+Math.cos(l)*c*1.35,u=t+Math.sin(l)*c;i.push(h,q(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function Hx(e){let t=new jt({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Ne}),n=([i,r,s])=>{let o=new he;o.setAttribute("position",new Ht(i,3)),o.setAttribute("color",new Ht(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new yt(o,t);a.layers.set(1),e.add(a)};for(let i of Qh())n(ET(i));for(let i of Do)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())n(CT(sl(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var Es=.25,qd=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],RT=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],IT,PT=()=>IT||=RT.map(([e,t])=>sn(e,t,1.5)).filter(Boolean);function Wx(e,t,n){return e==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:n%2===0}var Xx=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,tn=(e,t,n)=>t+(n-t)*Xx(e);function qx({hour:e=12,seed:t=412}={}){let n={seed:t,left:0,walls:[],seen:new Map,hour:e,snacks:[],tossed:0,fires:[],others:[]};return n.animals=[...qd.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...PT().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],zT(n,e)}function zT(e,t){e.hour=t;for(let n of e.animals)Object.assign(n,{...Zx(e,n)||n.home,yaw:tn(e,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:tn(e,0,8),heed:0,fear:null,after:null,treat:0}),n.hidden=!Wx(n.kind,t,n.n),n.hidden&&Yx(n),n.y=q(n.x,n.z);return e}var Yx=e=>Object.assign(e,{x:e.home.x,z:e.home.z,pace:0,up:0,goal:null});function Zx(e,t){let[n,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=tn(e,0,Math.PI*2),o=tn(e,n,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(bs(a,l)&&!sn(a,l,.5))return{x:a,z:l}}return null}var DT=300,LT=12;function $x(e,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(e.snacks.length>=LT)return"There are plenty on the ground already";let n=tn(e,2.2,3),i=tn(e,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*n,a=t.z-Math.cos(s)*n;if(!(q(o,a)<.3||sn(o,a,.35)||e.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return e.snacks.push({id:"snack-"+ ++e.tossed,x:o,z:a,left:DT}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function kT(e,t,n){let i=null;for(let r of e.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||n.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||e.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function UT(e,t){let n=null;for(let i of t){let r=Math.hypot(i.x-e.x,i.z-e.z);if(r>26)continue;let s=e.kind==="rabbit",o=e.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!n||a<n.margin)&&(n={...i,d:r,margin:a})}return n}function Xd(e,t,n,i,r){let s=n.x-t.x,o=n.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return Rn(t,s/a*l,o/a*l,e.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(n.x-t.x,n.z-t.z)}function NT(e,t,n){for(let i of e.animals){i.pace=0;let r=Wx(i.kind,e.hour,i.n),s=UT(i,t);if(i.hidden){if((i.wait-=n)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=tn(e,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=q(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){OT(e,i,s,n);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?FT(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+n*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),p=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(f||1),g=(i.den.z-i.z)/(f||1),m=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,M=Math.sign((s?.x-i.x)*g-(s?.z-i.z)*x)||1,v=m&&(s.x-i.x)*x+(s.z-i.z)*g>0?m:0,y={x:i.den.x+g*p,z:i.den.z-x*p};v&&Object.assign(y,{x:i.x+x*1.5-g*M*v,z:i.z+g*1.5+x*M*v}),Xd(e,i,y,u,n);let T=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=q(i.x,i.z),i.long=(i.long||0)+n,T-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let S=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(S)*(d+.05),i.z=i.den.z+Math.cos(S)*(d+.05),i.yaw=S,i.up=.1,i.top=i.fear||i.treat>0?tn(e,1.9,2.8):6,i.wait=tn(e,12,26),i.mood="climbing"}else Yx(i),i.hidden=!0,i.wait=i.fear?tn(e,45,110):tn(e,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=kT(e,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-n,u<.3){if(e.snacks=e.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=tn(e,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",Xd(e,i,o,1.7,n),i.y=q(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-tn(e,.5,s&&s.d<4?3:1.6)&&(i.nerve=tn(e,.4,.9));continue}}if(i.treat>0){i.treat-=n,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=n,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+n));if(i.goal){i.mood="feeding";let u=Xd(e,i,i.goal,i.kind==="rabbit"?1.5:2.2,n);i.y=q(i.x,i.z),(u<.2||(i.goal.time-=n)<0)&&(i.goal=null);continue}if((i.wait-=n)>0||(i.wait=tn(e,2.5,9),i.mood=Xx(e)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Zx(e,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,tn(e,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function FT(e,t){let n=e.home,i=1/0;for(let r of Kh(e.x,e.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-e.x,r.z-e.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-e.home.x,r.z-e.home.z)<.01?2:0);a<i&&(i=a,n=r)}return n}function OT(e,t,n,i){let r=q(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:tn(e,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(n&&n.margin<2)?t.mood="coming down":n&&(t.fear=n.id);else if(n&&n.margin<0)t.mood="climbing",t.wait=tn(e,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=ge(q(t.x,t.z),r,Et(t.up))+t.up}function Jx(e,t,n,i,r=e.hour){for(e.hour=r,e.left=Math.min(10,e.left+Math.max(0,i));e.left>=Es;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=e.seen.get(a.id);l||e.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/Es-l.pace)*(1-Math.exp(-Es/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+Es:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:ge(1,.4,Et(l.rest/300))})}for(let a of e.seen.keys())s.has(a)||e.seen.delete(a);for(let a of n)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});e.others=o,e.snacks=e.snacks.filter(a=>(a.left-=Es)>0),NT(e,o,Es),e.left-=Es}}var lu=e=>e.animals.filter(t=>!t.hidden).map(({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),jx=e=>e.snacks.map(({id:t,x:n,z:i})=>({id:t,x:n,z:i}));var BT=new jt({vertexColors:!0,roughness:.95});function VT(e,t){let n=new _t(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ue(i,3)),e}var de=(e,t,n,i,r,s,o)=>VT(new Xe(1,12,9),e).scale(r,s,o).translate(t,n,i);function Cs(e,t){let n=new yt(bn(t),BT);n.layers.set(1),e.add(n)}var Rs=(e,t,n,i)=>{let r=new Mt;return r.position.set(t,n,i),e.add(r),r},Br=9206370,GT=7168594,Yd=15854816,Bo=1906452,Vr=10112806,cu=15325629;function HT(){let e=new Mt,t=Rs(e,0,.05,.07);Cs(t,[de(Br,0,.06,0,.075,.08,.095),de(Br,0,.055,-.1,.06,.064,.085),de(Yd,0,.02,-.06,.05,.036,.1),de(GT,0,.105,-.02,.05,.036,.1),de(Yd,0,.075,.1,.034,.034,.03),de(Br,-.05,-.028,-.03,.022,.02,.07),de(Br,.05,-.028,-.03,.022,.02,.07)]);let n=Rs(t,0,0,-.15);Cs(n,[de(Br,-.027,-.02,0,.014,.036,.016),de(Br,.027,-.02,0,.014,.036,.016)]);let i=Rs(t,0,.1,-.17);i.name="head",Cs(i,[de(Br,0,.012,-.01,.044,.046,.058),de(Yd,0,-.012,-.045,.026,.02,.024),de(Bo,0,.002,-.069,.007,.006,.005),de(Bo,-.038,.022,-.022,.009,.011,.011),de(Bo,.038,.022,-.022,.009,.011,.011)]);let r=Rs(i,0,.045,.015);Cs(r,[-1,1].flatMap(l=>[de(Br,l*.02,.055,0,.014,.062,.009),de(13213836,l*.02,.055,-.006,.008,.046,.006)])),e.scale.setScalar(1.25);let s=0,o=0,a=0;return e.pose=(l,c,h)=>{let u=l.mood==="bolting",d=1-Math.exp(-c*9);s+=c*(l.pace>.2?u?17:11:0);let f=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*d,a+=((u?1.25:l.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+f*(u?.15:.07),t.rotation.x=o+(f?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),n.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},e}function WT(){let e=new Mt,t=Rs(e,0,.035,.04);Cs(t,[de(Vr,0,.035,0,.042,.046,.065),de(Vr,0,.035,-.07,.034,.036,.055),de(cu,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[de(Vr,a*.034,0,.01,.014,.022,.03),de(Vr,a*.026,-.008,-.09,.009,.024,.011)])]);let n=Rs(t,0,.066,-.115);n.name="head",Cs(n,[de(Vr,0,0,-.005,.028,.027,.036),de(cu,0,-.012,-.026,.015,.012,.015),de(Bo,0,-.004,-.041,.005,.004,.004),de(cu,-.022,.008,-.016,.009,.011,.011),de(cu,.022,.008,-.016,.009,.011,.011),de(Bo,-.026,.008,-.018,.007,.008,.008),de(Bo,.026,.008,-.018,.007,.008,.008),de(Vr,-.017,.032,.008,.007,.015,.006),de(Vr,.017,.032,.008,.007,.015,.006)]);let i=Rs(t,0,.04,.06);Cs(i,Array.from({length:18},(a,l)=>{let c=l/17;return de(c>.8?12085306:c>.5?10902062:Vr,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),e.scale.setScalar(1.45);let r=0,s=0,o=0;return e.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),u=a.up>0;r+=l*(a.pace>.2?19:0);let d=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,e.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),n.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),n.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let f=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*f+.04*Math.sin(c*2)},e}function XT({x:e,z:t}){let n=new Mt,i=new yt(new ir(.15,18),new De({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new jt({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new yt(new Xe(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),n.add(h)}return n.add(i),n.position.set(e,q(e,t),t),n.traverse(s=>s.layers.set(1)),n}var qT=new ee(.026,.028,.042,12),YT=new jt({color:16774894,roughness:1});function Kx(){let e=new yt(qT,YT);return e.layers.set(1),e}function Qx(e,t,n,i){let r=new Map,s=new Map,o=dn(),a=[],l=null,c=[],h=()=>[],u=0,d=null,f=()=>1;for(let p of qd)e.add(XT(p));return{start(p){p||(l=qx({hour:i()}))},update(p,x,g=performance.now()){p&&o.feed(p,g),x&&(a=x)},get solo(){return l},others:()=>l?.others??[],mind:p=>h=p,toss:()=>$x(l,t),listen(p,x){d??=$l(p),f=x},get stamp(){return u},draw(p,x){l&&(l.walls=n(),Jx(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],h(),p,i()),o.feed(lu(l),performance.now()-l.left*1e3),a=jx(l));let g=new Set;c=o.list();let m=!1;for(let v of c){g.add(v.id);let y=r.get(v.id);y||(y=v.kind==="rabbit"?HT():WT(),y.position.set(v.x,v.y,v.z),y.rotation.y=v.yaw,r.set(v.id,y),e.add(y)),y.position.set(v.x,v.up>0?v.y:q(v.x,v.z),v.z);let T=Math.atan2(Math.sin(v.yaw-y.rotation.y),Math.cos(v.yaw-y.rotation.y));y.rotation.y+=Et(T,-1.5,1.5)*(1-Math.exp(-p*10));let S=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=S<75,m||=S<40,y.visible&&y.pose(v,p,x),y.held||(y.held=Kx(),y.held.scale.setScalar(.7),y.held.rotation.z=Math.PI/2,y.held.position.set(0,v.kind==="rabbit"?-.035:-.03,v.kind==="rabbit"?-.075:-.05),y.children[0].children.find(w=>w.name==="head").add(y.held)),y.held.visible=!!v.treat}let M=new Set(a.map(v=>v.id));for(let v of a){let y=s.get(v.id);y||(s.set(v.id,y=Kx()),y.rotation.y=v.x*7,y.rotation.z=v.z%2>1?Math.PI/2:0,y.fall=1,e.add(y)),y.fall=Math.max(0,y.fall-p*2.4);let T=1-y.fall;y.position.set(v.x,q(v.x,v.z)+.03+(T<.6?1.1*(1-(T/.6)**2):.12*Math.sin((T-.6)/.4*Math.PI)),v.z)}for(let[v,y]of s)M.has(v)||(e.remove(y),s.delete(v));for(let[v,y]of r)g.has(v)||(e.remove(y),y.traverse(T=>T.geometry?.dispose()),r.delete(v));if(d){let[v]=c.filter(T=>T.mood==="scolding").sort((T,S)=>Math.hypot(T.x-t.x,T.z-t.z)-Math.hypot(S.x-t.x,S.z-t.z)),y=v&&Math.hypot(v.x-t.x,v.z-t.z)<45;Zs(d,t,y?v:null,.5*f())}u=m?Math.floor(x*8):0}}}function Zd(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/3);for(let i=1;i<n;i++){let r=i/n;if(q(ge(e.x,t.x,r),ge(e.z,t.z,r))>ge(e.y,t.y,r))return!1}return!0}var Vn={x:6,z:-36},ZT=[[5.4,9.2],[16.4,19.2]],jd=e=>ZT.some(([t,n])=>e>=t&&e<n),$d=.25,$T=26,JT=22,iy=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Gr=(e,t,n)=>t+(n-t)*iy(e),ry=(e,t)=>q(e,t)<-.5;function sy({hour:e=12,seed:t=88}={}){let n={seed:t,left:0,mode:"away",t:0,wait:0};return n.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),jT(n,e)}function jT(e,t){e.wait=0,e.t=0,e.mode=jd(t)?"here":"away";for(let n of e.ducks)Object.assign(n,hu(e),{y:0,yaw:Gr(e,0,6),pace:0,mood:"paddling",wait:Gr(e,0,6),goal:null});return e}function hu(e,t=Vn,n=13){for(let i=0;i<10;i++){let r=Gr(e,0,Math.PI*2),s=Gr(e,2,n),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(ry(o,a)&&Math.hypot(o-Vn.x,a-Vn.z)<24)return{x:o,z:a}}return{x:Vn.x,z:Vn.z}}var Jd=(e,t,n,i)=>(1-i)*(1-i)*e+2*i*(1-i)*t+i*i*n;function ty(e,t){let n=(e.n%2?-1:1)*Math.ceil(e.n/2)*1.9*(1-t);return{x:Jd(Vn.x+190,Vn.x-70,e.land.x,t)+n,y:Math.max(0,Jd(52,24,0,t)),z:Jd(Vn.z-270,Vn.z-170,e.land.z,t)+n*.6}}var oy=e=>{let t=q(e.x,e.z);return t>0?{...e,y:Math.max(e.y,t+Math.min(9,1+t*.6))}:e};function ey(e,t,n){t=oy(t);let i=t.x-e.x,r=t.z-e.z;Math.hypot(i,r)>.01&&(e.yaw=Math.atan2(-i,-r)),e.pace=Math.hypot(i,r)/n,Object.assign(e,t)}function ny(e,t){e.mode="going",e.t=0,e.heading=Gr(e,-.7,.7),e.rush=!!t;let n=e.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...e.ducks].sort((s,o)=>i(s)-i(o));e.heading=Et(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),n=e.ducks.map(s=>r.indexOf(s)*.4)}e.ducks.forEach((i,r)=>i.turn=n[r]*.3),e.wait=t?Gr(e,240,420):0;for(let i of e.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function KT(e,t,n,i){if(e.t+=n,e.mode==="away"){if(e.wait-=n,jd(i)&&e.wait<=0){e.mode="coming",e.t=0;for(let r of e.ducks)r.land=hu(e,Vn,8),Object.assign(r,oy(ty(r,0)),{mood:"flying"})}return}if(e.mode==="coming"){let r=0;for(let s of e.ducks){let o=Et((e.t-s.n*.45)/$T);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):ey(s,ty(s,o),n)}r===e.ducks.length&&(e.mode="here");return}if(e.mode==="going"){let r=0;for(let s of e.ducks){let o=Math.max(0,e.t-s.turn),a=(e.rush?6:3)*o+.42*o*o,l=e.heading+(s.n-2)*.03;o>=JT?r++:o>0&&ey(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},n)}r===e.ducks.length&&(e.mode="away");return}if(!jd(i))return ny(e,!1);for(let r of e.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return ny(e,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,u=r.z+l/c*4;r.goal=ry(h,u)?{x:h,z:u}:hu(e),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*n);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/n;continue}}if((r.wait-=n)>0)continue;let o=iy(e);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?Gr(e,3,7):Gr(e,5,14),r.mood==="paddling"&&(r.goal=hu(e,e.ducks[0]===r?Vn:{x:ge(e.ducks[0].x,Vn.x,.3),z:ge(e.ducks[0].z,Vn.z,.3)},9))}}function ay(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=$d;)KT(e,t,$d,i),e.left-=$d}var Kd=e=>e.mode==="away"?[]:e.ducks.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var QT=new jt({vertexColors:!0,roughness:.8});function tA(e,t){let n=new _t(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ue(i,3)),e}var Pn=(e,t,n,i,r,s,o)=>tA(new Xe(1,14,10),e).scale(r,s,o).translate(t,n,i),Qd=(e,t)=>{let n=new yt(bn(t),QT);return e.add(n),n},tp=(e,t,n,i)=>{let r=new Mt;return r.position.set(t,n,i),e.add(r),r};function eA(e){let t=new Mt,n=tp(t,0,.03,0),i=e==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;Qd(n,[Pn(r,0,.045,.02,.105,.085,.2),Pn(s,0,.055,-.13,.088,.08,.085),Pn(i?7168597:6243881,0,.1,.04,.085,.045,.17),Pn(i?1645084:7032624,0,.075,.2,.05,.045,.06),Pn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=tp(n,0,.1,-.17);Qd(a,[Pn(o,0,.07,-.005,.034,.085,.036),...i?[Pn(16052712,0,.012,0,.041,.012,.043)]:[],Pn(o,0,.155,-.02,.043,.042,.055),Pn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),Pn(986380,-.036,.166,-.04,.008,.009,.009),Pn(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(f=>{let p=tp(n,f*.07,.1,-.03);return Qd(p,[Pn(r,f*.15,0,.02,.16,.012,.085),Pn(i?7827551:6572588,f*.34,0,.045,.13,.009,.058),Pn(3100584,f*.17,.004,.085,.07,.01,.02)]),p});t.scale.setScalar(1.2);let c=0,h=0,u=0,d=0;return t.pose=(f,p,x)=>{let g=Number(f.id.slice(-1)),m=1-Math.exp(-p*6),M=f.mood==="flying",v=M&&f.y<9&&f.falling;c+=p*(v?9:34),h+=((M||f.mood==="landing"?1:0)-h)*m,l.forEach((y,T)=>{let S=T?1:-1;y.visible=h>.03,y.scale.x=Math.max(.05,h),y.rotation.z=S*(v||f.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+g))*h}),u+=((f.mood==="dabbling"?1:0)-u)*m*.6,d+=((f.mood==="preening"?1:0)-d)*m,n.rotation.x=-1.35*u+(f.mood==="landing"?.45:v?.3:0)+.05*u*Math.sin(x*4+g),n.position.y=.03+(M?0:.012*Math.sin(x*1.7+g*1.3))-.02*u,a.rotation.x=M?-.95*h:f.pace>.2?-.1+.07*Math.sin(x*6+g):f.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function ly(e,t,n){let i=new Map,r=dn(40),s=ko(e),o=null,a=[],l=0,c=null,h=null,u=()=>1,d=!1,f=s.add;return{start(p){p||(o=sy({hour:n()}))},update(p,x=performance.now()){p&&r.feed(p,x)},listen(p,x){c??=$l(p,"sounds/ducks.ogg",11),h=p,u=x},get stamp(){return l},flock:()=>o?Kd(o):[],draw(p,x,g){o&&(ay(o,g(),p,n()),r.feed(Kd(o),performance.now()-o.left*1e3));let m=new Set;a=r.list();let M=1/0,v={x:0,y:0,z:0};for(let S of a){m.add(S.id);let w=i.get(S.id);w||(w=eA(S.kind),w.position.set(S.x,S.y,S.z),w.rotation.y=S.yaw,i.set(S.id,w),e.add(w));let C=w.position.y;w.position.set(S.x,S.y,S.z);let b=Math.atan2(Math.sin(S.yaw-w.rotation.y),Math.cos(S.yaw-w.rotation.y));if(w.rotation.y+=Et(b,-1.2,1.2)*(1-Math.exp(-p*5)),w.pose({...S,falling:w.position.y<C-.002},p,x),S.mood==="landing"&&w.last!=="landing")for(let _ of[1.1,2,3])f(S.x,S.z,_,1.4+_*.5);else S.mood!=="flying"&&S.pace>.3&&x-(w.wake||0)>.9&&(w.wake=x,f(w.position.x,w.position.z,.7,1.8));w.last=S.mood,M=Math.min(M,Math.hypot(w.position.x-t.x,w.position.z-t.z));for(let _ of["x","y","z"])v[_]+=w.position[_]/a.length}for(let[S,w]of i)m.has(S)||(e.remove(w),w.traverse(C=>C.geometry?.dispose()),i.delete(S));s.draw(p);let y=a.filter(S=>S.mood==="flying").length>2&&v.y<3&&a.some(S=>S.mood!=="landing"&&S.y<1.5&&S.pace>2);y&&!d&&i.size&&h?.state==="running"&&a.every(S=>S.mood==="flying")&&D0(h,"sounds/ducks-away.ogg",t,v,.9*u(),14),d=a.length?y||d&&a.every(S=>S.mood==="flying"):!1;let T=a.length&&a.every(S=>S.mood!=="flying");c&&Zs(c,t,T&&M<160?v:null,.55*u()),l=M<200?Math.floor(x*8):0}}}var an={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},hy={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},Hr=.25,ip=-.3,rp=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Ze=(e,t,n)=>t+(n-t)*rp(e),nA=e=>e>=5&&e<8.5||e>=16.5&&e<20.5,uy=e=>e>=21||e<5,uu=(e,t)=>q(e,t)<-1.5;function fy({hour:e=12,seed:t=61}={}){let n={seed:t,left:0,hour:e,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return n.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],iA(n,e)}var np=e=>e.kind==="minnows"?an.minnows[e.n]:e.kind==="bass"?an.weeds:e.kind==="catfish"?an.log:an[e.kind],Vo=(e,t)=>q(e,t),Go=(e,t,n,i=hy[e.kind].lift)=>Math.min(ip,Vo(t,n)+i);function Xr(e,t,n){for(let i=0;i<12;i++){let r=Ze(e,0,Math.PI*2),s=n*Math.sqrt(rp(e)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(uu(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var dy=e=>{let t=e.n?1:-1,{x:n,z:i,yaw:r}=an.log;return{x:n+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function iA(e,t){e.hour=t,e.school={...Xr(e,an.bluegill,3),goal:null,wait:Ze(e,4,12),mood:"feeding"},e.rises=[];for(let n of e.fish){let i=np(n),r=n.kind==="bluegill"?Xr(e,e.school,1.4):n.kind==="catfish"&&!uy(t)?dy(n):Xr(e,i,n.kind==="minnows"?3:i.reach||4);Object.assign(n,r,{y:Go(n,r.x,r.z),vx:0,vy:0,vz:0,yaw:Ze(e,0,6),pace:0,goal:null,wait:Ze(e,2,14),scare:0,burst:0,kiss:0,hunt:Ze(e,20,80),turn:Ze(e,0,6),out:Ze(e,.5,1.5),mood:"drifting"})}return e}function Gn(e,t,n,i,r=1.6){let s=t.x-e.x,o=t.y-e.y,a=t.z-e.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(n,l/.7)/l,h=1-Math.exp(-i*r);e.vx+=(s*c-e.vx)*h,e.vy+=(o*c-e.vy)*h,e.vz+=(a*c-e.vz)*h;let u=e.x+e.vx*i,d=e.z+e.vz*i;uu(u,d)||(e.vx*=-.3,e.vz*=-.3,u=e.x,d=e.z,e.goal=null);let f={x:e.x,y:e.y,z:e.z};return e.x=u,e.z=d,e.y=Et(e.y+e.vy*i,Vo(u,d)+.12,e.kiss?-.06:ip),e.pace=Math.hypot(e.x-f.x,e.y-f.y,e.z-f.z)/i,Math.hypot(e.vx,e.vz)>.06&&(e.yaw=Math.atan2(-e.vx,-e.vz)),l}function ep(e,t,n){let i=t.x-n.x,r=t.z-n.z,s=(n.vx||0)*r-(n.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*Et(((n.pace||0)-1)/2)+Ze(e,-.35,.35),a=Ze(e,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(uu(c,h)){t.goal={x:c,z:h,y:ge(t.y,Go(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=Ze(e,7,16)}var cy=4;function rA(e,t,n,i){e.clock+=n,e.rises=e.rises.filter(c=>e.clock-c.at<20);let r=nA(i),s=uy(i),o=e.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>cy&&Math.hypot(c.x-e.school.x,c.z-e.school.z)<14),l=e.school;if(l.wait-=n,a&&!s){let c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h)||1;l.goal={x:a.x+c/u*2.3,z:a.z+h/u*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:Xr(e,an.bluegill,an.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,u=Math.hypot(c,h);if(u<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:Ze(e,8,26),mood:"feeding"});else{let d=Math.min(u,(l.mood==="curious"?.85:.32)*n),f=l.x+c/u*d,p=l.z+h/u*d;uu(f,p)?Object.assign(l,{x:f,z:p}):l.goal=null}}for(let c of e.fish){let h=hy[c.kind];c.burst=Math.max(0,(c.burst||0)-n);let u=null;for(let d of t){let f=Math.hypot(d.x-c.x,d.y-c.y,d.z-c.z),p=(d.rest>cy?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,d.pace)+.13*Math.min(8,d.pace)**2+(c.kind==="minnows"?.8:0);f<p&&(!u||f-p<u.margin)&&(u={...d,margin:f-p})}if(u&&c.mood!=="darting"&&(ep(e,c,u),c.kind==="bluegill"))for(let d of e.fish)d.kind==="bluegill"&&d.mood!=="darting"&&Math.hypot(d.x-c.x,d.z-c.z)<1.6&&ep(e,d,u);if(c.mood==="darting"){(!c.goal||Gn(c,c.goal,h.dash,n,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){Gn(c,{x:c.x,z:c.z,y:Go(c,c.x,c.z)},h.cruise,n),(c.scare-=n)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=n,c.kind==="bluegill"){if(c.turn+=n*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(Gn(c,{x:c.x,z:c.z,y:0},.9,n,3)<.12||(c.kiss-=n)<=0)&&(c.y>-.2&&e.rises.push({id:++e.rose,x:c.x,z:c.z,at:e.clock}),Object.assign(c,{kiss:0,wait:Ze(e,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&rp(e)<.005){c.kiss=9;continue}let d=c.out*(s?.7:1),f=l.x+Math.sin(c.turn)*d,p=l.z+Math.cos(c.turn)*d,x=l.y===null?Go(c,f,p,s?.5:h.lift+.35*Math.sin(c.n*2.4)):Et(l.y+.4*Math.sin(c.n*2.4),Vo(f,p)+.3,ip),g=Gn(c,{x:f,z:p,y:x},l.mood==="curious"?1.3:h.cruise,n);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&g<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let d=Xr(e,np(c),np(c).reach);c.goal={...d,y:Go(c,d.x,d.z,Ze(e,.6,1.9))}}c.goal&&Gn(c,c.goal,h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:Ze(e,2,9)}),c.goal||Gn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=n*(r?1:s?0:.35);let d=o.map(f=>({m:f,far:Math.hypot(f.x-c.x,f.z-c.z)})).sort((f,p)=>f.far-p.far)[0];if(c.mood==="stalking"){let f=Gn(c,d.m,.6,n);f<2.6?c.mood="lunging":f>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:Ze(e,60,120)})}else if(c.mood==="lunging")Gn(c,d.m,h.dash,n,8)<1.1&&(ep(e,d.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:Ze(e,90,200)}));else if(c.hunt<=0&&d.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let f=Xr(e,an.weeds,an.weeds.reach);c.goal={...f,y:Go(c,f.x,f.z)}}c.goal&&Gn(c,c.goal,h.cruise,n)<.4&&Object.assign(c,{goal:null,wait:Ze(e,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||Gn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n)}}else if(c.kind==="catfish"&&!s){let f=dy(c),p=Gn(c,{...f,y:Vo(f.x,f.z)+.2},h.cruise*1.4,n);c.mood=p<.5?"resting":"going home",p<.5&&(c.yaw=an.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let f=c.kind==="carp"?Xr(e,an.carp,an.carp.reach):Xr(e,{x:0,z:-37},13);c.goal=f}c.goal?Gn(c,{...c.goal,y:Vo(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?Ze(e,8,22):Ze(e,2,7)}):Gn(c,{x:c.x,z:c.z,y:Vo(c.x,c.z)+h.lift},h.cruise,n),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function py(e,t,n,i=e.hour){for(e.hour=i,e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Hr;){let r=[],s=new Set;for(let o of t){if(q(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=e.seen.get(o.id);l||e.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/Hr-l.pace)*(1-Math.exp(-Hr/.25)),l.rest=l.pace<.35?l.rest+Hr:0,Object.assign(l,{vx:(o.x-l.x)/Hr,vz:(o.z-l.z)/Hr,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of e.seen.keys())s.has(o)||e.seen.delete(o);rA(e,r,Hr,i),e.left-=Hr}}var Wr=e=>Math.round(e*100)/100,my=e=>({fish:e.fish.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:n,x:Wr(i),y:Wr(r),z:Wr(s),yaw:Wr(o),pace:Wr(a),mood:l,...c>0&&{burst:Wr(c)}})),rises:e.rises.map(({id:t,x:n,z:i})=>({id:t,x:Wr(n),z:Wr(i)}))});var ar=512,fl=new Uint8Array(ar*ar*4);for(let e=0;e<ar;e++)for(let t=0;t<ar;t++){let n=(e*ar+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/ar,o=e*r/ar,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,u=s-a,d=o-l;i+=((St(a,l)*(1-u)+St(c,l)*u)*(1-d)+(St(a,h)*(1-u)+St(c,h)*u)*d)*Math.pow(4/r,.72)}fl[n]=Math.min(255,i*123),fl[n+1]=St(t,e)*255,fl[n+2]=St(t+122,e+56)*255,fl[n+3]=255}var Is=new Ui(fl,ar,ar);Is.wrapS=Is.wrapT=po;Is.magFilter=rn;Is.minFilter=$a;Is.generateMipmaps=!0;Is.needsUpdate=!0;var Kt={grain:{value:Is},time:{value:0},sun:{value:new F(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Bt},cloudDrift:{value:0},night:{value:0},moon:{value:new F(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new ce(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new ce(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new F(0,0,-1))}},Ps=`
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
vec3 amber=vec3(1.,.77,.48);
vec3 horizon(vec3 d){
 float t=pow(max(0.,dot(d,sun)),4.);
 vec3 day=mix(vec3(.78,.865,.9),vec3(1.02,.86,.66),t);
 vec3 edge=mix(vec3(.55,.48,.63),vec3(1.,.55,.32),sqrt(t));
 return mix(mix(day,edge,dusk),vec3(.14,.21,.33)*(.13+.87*moonlight),night);
}
// Under a full moon you can walk by it. With none there are only stars.
vec3 moonlit(vec3 c){
 vec3 lit=c*vec3(.3,.41,.62)+vec3(.018,.035,.065);
 vec3 dark=c*vec3(.055,.08,.13)+vec3(.004,.008,.017);
 return mix(c,mix(dark,lit,moonlight),night);
}
vec3 mist(vec3 c,vec3 p){
 vec3 d=p-cameraPosition; float t=length(d);
 if(under>.5){
    float pattern=cloud(p.xz*.061+time*.012)+cloud(p.zx*.087-time*.009);
    float rays=pow(max(0.,1.-abs(pattern-1.)*4.),5.);
    float falloff=exp(.062*min(0.,p.y));
    vec3 hue=vec3(.025,.235,.27)*(.66+.34*falloff);
    return moonlit(mix(hue,(c*vec3(.52,.9,1.)+rays*.17)*falloff,exp(-.072*t)));
 }
 float k=1.-exp(-max(t-16.,0.)*.00155*exp(-max(p.y,0.)*.0025));
 return firelight(c,p)+mix(moonlit(c*(1.-dusk*.34)+dusk*vec3(.005,.008,.061)),horizon(normalize(d))*vec3(.89,.955,1.),k);
}
`,gy=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function dl(e,t=gy){return new We({uniforms:Kt,vertexShader:t,fragmentShader:Ps+`varying vec3 wp;
`+e,side:Ne})}var sp=dl(`
uniform float cloudDrift;
void main(){
 vec3 d=normalize(wp-cameraPosition);
 if(under>.5){gl_FragColor=vec4(moonlit(vec3(.018,.19,.236)),1.);return;}
 float mu=max(dot(d,sun),0.);
 float h=max(d.y,0.);
 vec3 zenith=mix(mix(vec3(.085,.392,.637),vec3(.135,.16,.35),dusk),vec3(.009,.017,.071)*(.45+.55*moonlight),night);
 vec3 c=mix(horizon(d),zenith,1.-exp(-h*3.55));
 // Pin stars to directions in the sky, behind the drifting cloud layer.
 if(night>.001){
   vec2 grid=d.xz/(1.+h)*155.;
   vec2 id=floor(grid);
   vec3 seed=texelFetch(grain,ivec2(mod(id,512.)),0).rgb;
   vec2 offset=fract(grid)-(.22+.56*vec2(seed.b,fract(seed.r*13.)));
   float star=1.-smoothstep(.015,.17,length(offset));
   c+=vec3(.78,.86,1.)*night*smoothstep(.06,.32,h)*star*smoothstep(.90,1.,seed.g);
 }
 vec2 uv=d.xz/(h+.055)*vec2(.072,.115)+cloudDrift;
 float n=cloud(uv)+.23*cloud(uv*3.7)+.09*cloud(uv*13.);
 float q=smoothstep(.67,.9,n)*smoothstep(.025,.22,h);
 vec3 cloudTint=mix(vec3(.85,.85,.86),vec3(1.,.97,.89),smoothstep(.72,1.,n))-dusk*vec3(.13,.29,.29);
 c=mix(c,mix(cloudTint,vec3(.115,.16,.25)*(.16+.84*moonlight),night),q*.9);
 // The moon itself: a small sphere, lit from the side its month says.
 float m=dot(d,moon);
 // Bright enough to burn through a thin cloud, dimmed by a thick one.
 float veil=1.-.38*q;
 if(m>.9 && moon.y>-.12){
   float full=.5+.5*cos(moonAge*6.28318);
   vec3 tint=mix(vec3(1.,.7,.38),vec3(.8,.89,1.),smoothstep(.06,.46,moon.y));
   c+=night*full*tint*(veil*(.2*pow(m,90.)+.34*pow(m,900.))+q*(.13*pow(m,30.)+.2*pow(m,220.)));
   vec3 r=normalize(cross(vec3(0.,1.,0.),moon)),u=cross(moon,r);
   vec2 at=vec2(dot(d,r),dot(d,u))/.031;
   float l=dot(at,at);
   if(l<1.){
     vec3 n=vec3(at,sqrt(1.-l));
     float t=moonAge*6.28318;
     float day=smoothstep(-.05,.16,dot(n,vec3(sin(t),0.,cos(t))));
     float seas=smoothstep(.42,.75,cloud(at*.052+.31)+.2*cloud(at*.19+.7));
     float rim=1.-smoothstep(.86,1.,l);
     vec3 face=tint*(1.16-.4*seas)*(.82+.18*n.z);
     c=mix(c,mix(c*.35+vec3(.012,.016,.026)*night,mix(c+face*.3,face,night),day),rim*veil);
   }
 }
 c+=(1.-night)*vec3(1.,.7,.34)*(.19*pow(mu,6.)+.35*pow(mu,64.)+.48*pow(mu,620.)+1.1*smoothstep(.99981,.9999,mu));
 gl_FragColor=vec4(c,1.);
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");sp.depthWrite=!1;var xy=dl(`
varying vec3 norm;
varying float forest;
void main(){
 vec3 p=wp;
 if(under<.5 && cameraPosition.y<0. && p.y<0.)discard;
 vec3 n=normalize(norm);
 vec3 tri=pow(abs(n),vec3(4.));tri/=tri.x+tri.y+tri.z;
 vec2 uv=p.xz;
 float r=cloud(uv*.014)+.42*cloud(uv*.14)+.1*cloud(uv*.68);
 float k=tri.x*cloud(p.zy*.029)+tri.y*cloud(uv*.031)+tri.z*cloud(p.xy*.031);
 float fine=grit(uv*.077)*.17+.34*cloud(uv*.32)+.49*k;
 float slope=1.-n.y;
 float cracks=cloud(vec2(p.x*.064+.12*k,p.y*.009+p.z*.031))+.24*cloud(vec2(p.x*.31,p.y*.083));
 float strata=cloud(vec2(p.x*.008,p.y*.113+p.x*.024+p.z*.014));
 k+=.52*(cracks-.61)+.34*(strata-.49);
 float s=smoothstep(.07,.34,slope+(r-.72)*.35);
 vec3 meadow=mix(vec3(.266,.365,.146),vec3(.75,.635,.296),smoothstep(.41,.97,r+smoothstep(125.,300.,p.x)*.3));
 meadow=mix(meadow,vec3(.098,.206,.119),smoothstep(.27,.75,forest)*.83);
 vec3 gravel=mix(vec3(.196,.2,.225),vec3(.67,.594,.5),smoothstep(.21,.85,k+.26*(r-.65)));
 vec3 albedo=mix(meadow,gravel,max(s,smoothstep(66.,136.,p.y+24.*r)));
 float snow=smoothstep(98.,157.,p.y+67.*(k-.48)+32.*(r-.7)-slope*126.);
 albedo=mix(albedo,vec3(.94,.956,1.),snow);
 albedo=mix(vec3(.72,.606,.423),albedo,smoothstep(.35,1.85,p.y+.8*(k-.5)));
 float l=mix(dot(sun,n),dot(moon,n),night)+.23*(fine-.45);
 vec3 shade=vec3(.41,.545,.735)+max(0.,l)*vec3(1.12,.851,.551)+.18*smoothstep(-.09,.14,l)*vec3(1.,.84,.6);
 vec3 c=albedo*shade*(.65+.68*fine);
 // The ground shader writes display colours directly. Roll off the brightest
 // sunlit facets before the lake haze, preserving texture on snow at noon.
 float highSun=smoothstep(.42,.93,sun.y)*smoothstep(50.,125.,p.y);
 vec3 noon=c*vec3(.61,.65,.71);
 vec3 excess=max(noon-.82,vec3(0.));
 vec3 shoulder=min(noon,vec3(.82))+.18*excess/(.18+excess);
 c=mix(c,shoulder,highSun);
 c*=mix(.67,1.,smoothstep(-.02,.29,p.y));
 gl_FragColor=vec4(mist(c,p),1.);
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),yy=dl(`
uniform sampler2D mirror;uniform vec2 size;
void main(){
 vec3 p=wp;vec3 d=normalize(p-cameraPosition);
 vec2 uv=gl_FragCoord.xy/size;
 float t=time*.024;
 float s=cloud(p.xz*vec2(.063,.31)+t)+.6*cloud(p.zx*vec2(.22,.12)-t)+.38*cloud(p.xz*vec2(.18,.8)-t);
 float rip=s-.94;
 if(under>.5){
   float windowLight=smoothstep(.59,.71,d.y+rip*.14);
   vec3 surface=mix(vec3(.035,.25,.28),vec3(.62,.89,.88),windowLight);
   surface+=vec3(.82,.9,.76)*pow(max(0.,dot(d,normalize(vec3(sun.x,.93,sun.z)))),64.)+rip*.18;
   gl_FragColor=vec4(moonlit(mix(vec3(.018,.19,.236),surface,exp(-distance(p,cameraPosition)*.049))),1.);return;
 }
 vec2 q=clamp(vec2(1.-uv.x,uv.y)+vec2(.015,.042)*rip,0.002,.998);
 vec3 ref=texture2D(mirror,q).rgb;
 float f=pow(1.-abs(d.y),4.);
 vec3 seabed=mix(vec3(.074,.462,.428),vec3(.03,.28,.36),smoothstep(3.,53.,distance(cameraPosition,p)));
 vec3 c=mix(moonlit(seabed)*(1.+rip*.35),ref*vec3(.79,.997,1.),.17+.79*f);
 vec3 ray=reflect(d,normalize(vec3(.085*rip,1.,.21*rip)));
 c+=(1.-night)*vec3(1.,.845,.544)*pow(max(0.,dot(ray,sun)),480.)*2.;
 c+=night*moonlight*vec3(.35,.46,.65)*pow(max(0.,dot(ray,moon)),350.);
 gl_FragColor=vec4(mix(c,horizon(d),smoothstep(300.,1700.,distance(p,cameraPosition))),1.);
}`,gy.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),op=dl(`
varying vec3 norm,tint;
void main(){
 vec3 n=normalize(norm);if(!gl_FrontFacing)n=-n;
 vec3 l=normalize(vec3(sun.x*.6,.93,sun.z*.6)),v=normalize(cameraPosition-wp);
 float lit=.5+.5*dot(n,l);
 float sheen=pow(max(0.,dot(reflect(-l,n),v)),14.);
 vec3 c=tint*(vec3(.5,.58,.62)+vec3(1.,.95,.82)*lit*lit)+sheen*.28;
 gl_FragColor=vec4(mist(c,wp),1.);
}`,`attribute vec3 tone;attribute vec2 swim;varying vec3 wp,norm,tint;void main(){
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),vy=dl(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var ne=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],pn=(e,t,n)=>e.map((i,r)=>ge(i,t[r],Et(n)));function zs(){let e=[],t=[],n=[],i=(r,s)=>(e.push(...r),t.push(...s),e.length/3-1);return{point:i,index:n,loft(r,s,o=30,a=18){let l=d=>{let f=1;for(;f<r.length-1&&r[f][0]<d;)f++;let p=r[Math.max(0,f-2)],x=r[f-1],g=r[f],m=r[Math.min(r.length-1,f+1)],M=(d-x[0])/(g[0]-x[0]);return[1,2,3].map(v=>Math.max(.002,.5*(2*x[v]+(g[v]-p[v])*M+(2*p[v]-5*x[v]+4*g[v]-m[v])*M*M+(3*x[v]-p[v]-3*g[v]+m[v])*M*M*M)))},c=r[0][0],h=r.at(-1)[0],u=e.length/3;for(let d=0;d<=o;d++){let f=ge(c,h,d/o),[p,x,g]=l(f);for(let m=0;m<a;m++){let M=m/a*Math.PI*2,v=Math.sin(M);i([Math.cos(M)*p,v*(v>0?x:g),f],s(v,f))}}for(let d=0;d<o;d++)for(let f=0;f<a;f++){let p=u+d*a+f,x=u+d*a+(f+1)%a;n.push(p,p+a,x,x,p+a,x+a)}for(let[d,f]of[[0,1],[o,0]]){let p=d?h:c,x=i([0,0,p],s(0,p)),g=u+d*a;for(let m=0;m<a;m++)n.push(x,g+(f?m:(m+1)%a),g+(f?(m+1)%a:m))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)n.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,u,d]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let f=Array.from({length:10},(p,x)=>i([c*(r+u),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],d));for(let p=1;p<9;p++)n.push(f[0],f[p],f[p+1])}return this},done(){let r=new he;return r.setAttribute("position",new Ht(e,3)),r.setAttribute("tone",new Ht(t,3)),r.setIndex(n),r.computeVertexNormals(),r}}}var Mi=(e,t,n,i)=>{for(let r of[-1,1])e.fin(t.map(([s,o,a])=>[r*s,o,a]),n,i)},My={bluegill(){let e=ne(4148528),t=ne(8227410),n=ne(14719548),i=ne(12171658),r=ne(5003834),s=ne(1054780),o=ne(5211816),a=ne(6056517),l=ne(3753262),c=zs().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,u)=>{let d=h>0?pn(t,e,h*1.5):pn(t,u<-.05?n:i,-h*2.2);return u>-.18&&h>-.55&&(d=pn(d,r,.75*Et(Math.sin(u*58)*2-.6))),u<-.26&&h<.05&&(d=pn(d,o,.55*Et(1-Math.abs(h+.35)*3))),d},44,22);return Mi(c,Array.from({length:12},(h,u)=>[.089,.035+.036*Math.sin(u/12*Math.PI*2),-.2+.028*Math.cos(u/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),Mi(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),Mi(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],n,a),c.eye(.052,.035,-.385,.03,ne(13212234)).done()},bass(){let e=ne(3360043),t=ne(8360281),n=ne(15132367),i=ne(1845016),r=ne(5596735),s=ne(3556652),o=zs().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?pn(t,e,a*1.7):pn(t,n,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return pn(c,i,Et((h-Math.abs(a-.08))*9)*.85)},48,22);return Mi(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),Mi(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),Mi(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,n),o.eye(.056,.025,-.4,.017,ne(12160314)).done()},carp(){let e=ne(5917222),t=ne(11569726),n=ne(14862468),i=ne(8150826),r=ne(9067056),s=ne(5913122),o=zs().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?pn(t,e,a*1.3):pn(t,n,-a*1.8);return l>-.27?pn(c,i,.5*Et(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),Mi(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),Mi(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),Mi(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],n,e),o.eye(.058,.03,-.4,.013,ne(14070876)).done()},catfish(){let e=ne(3093304),t=ne(6054495),n=ne(13617851),i=ne(4080454),r=zs().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>pn(s>-.1?pn(t,e,s*1.6+.2):pn(t,n,(-s-.1)*2.2),e,.35*Et(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),Mi(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])Mi(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],e);return r.eye(.085,.045,-.41,.009,ne(9210486)).done()},minnows(){let e=ne(4872780),t=ne(14871526),n=ne(4608604),i=zs().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?e:Math.abs(r-.2)<.16?n:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],e,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],e),i.eye(.036,.018,-.41,.019,t).done()}},_y={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},ap={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},zn=(e,t)=>St(e*7.13+t*31.7,e*1.91-t*11.3);function sA(){let e=zs(),t=ne(2375722),n=ne(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*zn(o,1),h=.02+.008*(o%2),u=null;for(let d=0;d<=7;d++){let f=d/7,p=Math.sin(a)*(.05+l*f*f*2),x=Math.cos(a)*(.05+l*f*f*2),g=h*Math.sin(Math.PI*(.18+.8*f)),m=pn(t,n,f),M=[-1,1].map(v=>e.point([p+v*g*Math.cos(a),f*c,x-v*g*Math.sin(a)],m));u&&e.index.push(u[0],u[1],M[0],M[0],u[1],M[1]),u=M}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=zn(o,2)*Math.PI*2,c=Math.sqrt(zn(o,3)),h=a?an.weeds.x+Math.sin(l)*c*7:ge(-34,32,zn(o,4)),u=a?an.weeds.z+Math.cos(l)*c*6:ge(-44,-19,zn(o,5)),d=-q(h,u);d<1.6||!a&&zn(Math.floor(h/4),Math.floor(u/4))<.62||i.push({x:h,z:u,y:-d-.04,tall:Math.min(d-.5,.7+2.1*zn(o,6)),turn:l*3})}let r=new Qn(e.done(),vy,i.length),s=new fe;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function oA(){let{x:e,z:t,yaw:n,length:i}=an.log,r=zs(),s=ne(3813158),o=ne(9074780),a=ne(5465658),l=(u,d)=>pn(pn(s,o,.5+.5*Math.sin(d*9+Math.round(u*6)*2.1)),a,u*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(u,d)=>l(u,d*7),36,16);for(let[u,d,f,p]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let g=x*2.1;r.fin([[d*p,f,u+.03],[.012*Math.cos(g),.03+.012*Math.sin(g),u],[.012*Math.cos(g+2.1),.03+.012*Math.sin(g+2.1),u+.012]],o,s)}let c=new yt(r.done(),op),h=u=>q(e+Math.sin(n)*u*i*.5,t+Math.cos(n)*u*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),n,0),c.position.set(e,(h(1)+h(-1))/2+.42,t),c}function wy(e,t,n){let i=dn(8),r=ko(e),s=new Mt,o=new Set,a=new Map,l=new fe,c={},h=null,u=[],d=!0,f=0;s.visible=!1,e.add(s);function p(){for(let v of Object.keys(My)){let y=My[v](),T=new Qn(y,op,ap[v]);T.instanceMatrix.setUsage(Bh),y.setAttribute("swim",new zr(new Float32Array(ap[v]*2),2).setUsage(Bh)),T.frustumCulled=!1,c[v]=T,s.add(T)}let M=sA();M.frustumCulled=!1,s.add(M,oA()),s.traverse(v=>v.layers.set(1))}let x=Array.from({length:ap.minnows},(M,v)=>({school:"minnows-"+v%2,a:zn(v,1)*Math.PI*2,r:.25+1.15*Math.sqrt(zn(v,2)),h:zn(v,3)*2-1,k:1.6+1.8*zn(v,4),phase:zn(v,5)*9,x:null,y:0,z:0,yaw:0}));function g(M,v,y,T,S,w,C,b,_,A){l.position.set(y,T,S),l.rotation.set(C,w,0,"YXZ"),l.scale.setScalar(b),l.updateMatrix(),c[M].setMatrixAt(v,l.matrix),c[M].geometry.attributes.swim.setXY(v,_,A)}let m=(M,v)=>Math.atan2(Math.sin(v-M),Math.cos(v-M));return{start(M){M||(h=fy({hour:n()}))},update(M,v=performance.now()){M&&(i.feed(M.fish,v),u=M.rises)},get stamp(){return f},draw(M,v,y=[]){if(h){py(h,[{id:"you",x:t.x,y:t.y,z:t.z},...y.map(C=>({...C,y:0,dog:!0}))],M,n());let w=my(h);i.feed(w.fish,performance.now()-h.left*1e3),u=w.rises}for(let w of u)if(!o.has(w.id)&&(o.add(w.id),!d&&!t.under))for(let C of[.6,1.3])r.add(w.x,w.z,C,1.6+C);if((u.length||h)&&(d=!1),r.draw(M),s.visible=!!t.under,f=t.under?Math.floor(v*20):0,!t.under)return;c.bass||p();let T=i.list(),S={};for(let w of T){if(w.kind==="minnows"){S[w.id]=w;continue}let C=Number(w.id.split("-")[1]),b=a.get(w.id);b||a.set(w.id,b={yaw:w.yaw,pitch:0,phase:C*1.7,y:w.y,amp:0});let _=1-Math.exp(-M*5),A=M?(w.y-b.y)/M:0;b.y=w.y,b.yaw+=m(b.yaw,w.yaw)*_;let R=w.mood==="rooting"?-.5+.12*Math.sin(v*1.3+C*2):w.mood==="rising"?.8:Et(Math.atan2(A,Math.max(.3,w.pace)),-.6,.6);b.pitch+=(R-b.pitch)*_*.6;let z=_y[w.kind]*(.9+.2*zn(C,8));b.phase+=M*(1.6+w.pace*4.2/Math.sqrt(z)),b.amp+=(.022+.075*Et(w.pace/1.6)-b.amp)*_,g(w.kind,C,w.x,w.y+.015*Math.sin(v*1.1+C),w.z,b.yaw,b.pitch,z,b.phase,b.amp)}x.forEach((w,C)=>{let b=S[w.school];if(!b)return;let _=b.burst>0?1+1.3*Et(b.burst/2.5):1,A=w.a+v*.16,R=w.r*_,z=b.x+Math.sin(A)*R+.12*Math.sin(v*.9+w.phase),L=b.z+Math.cos(A)*R+.12*Math.cos(v*.8+w.phase),I=Et(b.y+w.h*.42*_+.06*Math.sin(v+w.phase),q(z,L)+.12,-.1);(w.x===null||Math.hypot(w.x-z,w.z-L)>12)&&Object.assign(w,{x:z,y:I,z:L,yaw:b.yaw});let U=1-Math.exp(-M*w.k*(b.burst>0?2.4:1)),O=(z-w.x)*U,B=(L-w.z)*U;w.x+=O,w.y+=(I-w.y)*U,w.z+=B;let Z=M?Math.hypot(O,B)/M:0,H=Z>.55?Math.atan2(-O,-B):b.yaw+.35*Math.sin(w.phase+v*.3);w.yaw+=m(w.yaw,H)*(1-Math.exp(-M*6)),w.phase+=M*2*Et(Z,0,3),g("minnows",C,w.x,w.y,w.z,w.yaw,0,_y.minnows*(.8+.4*zn(C,7)),v*9+w.phase*5,.05+.05*Et(Z))});for(let w of Object.values(c))w.instanceMatrix.needsUpdate=!0,w.geometry.attributes.swim.needsUpdate=!0}}}var aA=({song:e,sound:t,away:n,far:i})=>!!e&&t&&!n&&i<zd;function lA(){let e=new Mt,t=[],n=(o,a,l,c,h,u={})=>{let d=new jt({color:a,roughness:.75,...u}),f=new yt(o,d);return t.push(d),f.position.set(l,c,h),e.add(f),f};n(new ee(.29,.34,.52,14),4863526,0,.2,0),n(new ee(.285,.285,.012,14),11898206,0,.466,0),n(new ee(.15,.15,.014,14),10516296,0,.467,0);let i=.6;n(new Ve(.5,.25,.13),10238762,0,i,0),n(new Ve(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=n(new ee(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=n(new ee(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=n(new Ve(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])n(new Ve(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])n(new Ve(.018,.075,.03),2763308,o,i+.155,0);n(new Ve(.418,.02,.034),2763308,0,i+.195,0);let s=n(new ee(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:e,dial:r}}function cA(e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle="#ffdca6",n.font="bold 50px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u266A",32,34);let i=new mi(t);return[0,1,2].map(()=>{let r=new En(new ki({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,e.add(r),r})}var hA=({protocol:e,hostname:t,host:n,port:i})=>e+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):n);function by(e,t,{pieces:n,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=lA(),u=cA(c);c.visible=!1,e.add(c);let d=null,f={now:null,next:[]},p=0,x=null,g=!1,m=-1,M=null,v=!1,y=0,T=0,S=()=>f.now,w=hA(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},b=R=>g&&x.contentWindow.postMessage(R,w);function _({id:R}){M=R;let z=()=>M&&S()?.id===M&&b({play:{id:M,video:S().video,since:p},volume:0});if(x)return z();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=w+"/player.html",window.addEventListener("message",({source:L,origin:I,data:U})=>{if(!(L!==x.contentWindow||I!==w||!U?.radio))if(U.open)g=!0,z();else{if(!M||U.id!==M)return;U.state===0?o(M):U.error&&a(C[U.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function A(){M=null,b({stop:!0})}return{near:()=>yx(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return S()},get next(){return f.next},get stamp(){return T},get away(){return v},tune(R){v=!R},update(R){R&&(R.now?.id!==f.now?.id&&(p=Date.now()-(R.now?.played||0)),f=R)},draw(R,z,L){d=ll(n()),c.visible=!!d;let I=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,U=!!d&&!!S();if(d&&(c.position.set(d.x,d.y,d.z),c.rotation.y=.85),h.material.emissiveIntensity+=((U?1.5+.3*Math.sin(z*5):0)-h.material.emissiveIntensity)*Math.min(1,R*5),u.forEach((H,j)=>{let rt=(z*.24+j/3)%1;H.visible=U,H.position.set(.16*Math.sin(rt*5+j*2),.95+rt*.75,.1),H.material.opacity=.8*Math.sin(rt*Math.PI)}),T=U&&I<60?Math.floor(z*10):0,Date.now()-y<200)return;y=Date.now();let O=aA({song:S(),sound:L,away:v,far:I});O&&M!==S().id?_(S()):!O&&M&&A();let B=O?Math.min(100,Math.round(75*l()*vx(I)*(t.under?.15:1))):-1;O&&B!==m&&b({volume:B}),m=g?B:-1,i.hidden=!O;let Z=U?`${Uo(S())} \xB7 from ${S().by}${S().words?" \xB7 \u201C"+S().words+"\u201D":""}`:"";s.textContent!==Z&&(s.textContent=Z)}}}var Sy=({what:e,title:t,by:n,from:i,note:r})=>`${e}: \u201C${t}\u201D by ${n} (${i})${r?", "+r:""}`;function fu(e,t,{gain:n=1,side:i=0}={}){if(!(n>.001)||e.state!=="running")return;let r=e.currentTime,s=e.createGain(),o=e.createStereoPanner();s.gain.value=n,o.pan.value=i,s.connect(o).connect(e.destination);let a=(x,g,m,M)=>{let v=e.createOscillator(),y=e.createGain();v.type="triangle",v.frequency.setValueAtTime(g,x),v.frequency.exponentialRampToValueAtTime(g*.55,x+m),y.gain.setValueAtTime(M,x),y.gain.exponentialRampToValueAtTime(1e-4,x+m),v.connect(y).connect(s),v.start(x),v.stop(x+m)},l=t?.55:.3,c=Math.ceil(e.sampleRate*l),h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let x=0,g=0;x<c;x++)x<g||(u[x]=.5+Math.random()*.5,g=x+e.sampleRate/(42+50*(x/c)+Math.random()*22));let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain();d.buffer=h,f.type="bandpass",f.frequency.value=720,f.Q.value=5,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(.9,r+.05),p.gain.linearRampToValueAtTime(0,r+l),d.connect(f).connect(p).connect(s),d.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function qr(e,t){if(!e)return 0;let n=e-t;return n>=6*6e4?1:n>0?.3+.7*n/(6*6e4):n>-72e4?.12*(1+n/72e4):0}function Ho(e,t){let n=qr(e,t);if(n<=0)return 0;let i=e-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*n}var Yr=e=>e.filter(t=>t.kind==="fire");function Wo(e,t,n,i=2.4){let r=null,s=i;for(let o of Yr(e)){let a=Math.hypot(o.x-t,o.z-n);a<=s&&(s=a,r=o)}return r}function Ty(e,t,n){let i=e.get(t)||0;return i<=n?(e.set(t,n+27e5),qr(i,n)>0?"You blow on the embers and the fire catches":"You light the fire"):i-n>72e5-5*6e4?"The fire has all the wood it needs":(e.set(t,Math.min(n+72e5,i+18e5)),"You add wood to the fire")}var uA=10*6e4;var lp=(e,t)=>{let n=(e||0)-t;return n<=0?0:n>6e4?1:.35+.65*(n/6e4)};function Ay(e,t,n,i,r){if(t==="off"||t&&t===e.light&&t==="flashlight"){let s=e.light;return e.light=e.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(e.swimming||e.under)return"Not in the water";let s=Wo(n,e.x,e.z);return!s||qr(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(e.light="torch",e.lightUntil=r+uA,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(e.light="flashlight",e.lightUntil=null,"Flashlight on")}function Ey(e,t){if(e.light!=="torch")return"";let n=e.swimming||e.under;return!n&&lp(e.lightUntil,t)>0?"":(e.light=e.lightUntil=null,n?"The water put your torch out":"Your torch burned out")}var du=({x:e,y:t,z:n,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,l=Number.isFinite(r)?.7:.45*s;return{x:e-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-l,z:n-.5*Math.cos(a)-.4*Math.sin(a)}};var fA=new jt({color:2304043,roughness:.5,metalness:.4}),dA=new De({color:16774098}),pA=new ee(.024,.032,.2,10),mA=new ir(.03,12);function Cy(e){let t=new Map,n=new Xa(16773590,0,48,.34,.55,1.1),i=new F;e.add(n,n.target);let r="";return{get stamp(){return r},draw(s,o,a=0,l=0){let c=s.filter(d=>d.light==="flashlight");for(let[d,f]of t)c.some(p=>p.id===d)||(e.remove(f),t.delete(d));let h=Math.max(Kt.night.value,Kt.dusk.value*.8,.08);c.sort((d,f)=>Math.hypot(d.x-o.x,d.z-o.z)-Math.hypot(f.x-o.x,f.z-o.z)),c.forEach(d=>{if(!t.has(d.id)){let x=new Mt,g=new yt(pA,fA),m=new yt(mA,dA);g.rotation.x=Math.PI/2,m.position.z=-.101,m.rotation.y=Math.PI,x.add(g,m),x.rotation.order="YXZ",e.add(x),t.set(d.id,x)}let f=t.get(d.id),p=du(d,1.3);f.position.set(p.x,p.y,p.z),f.rotation.set(d.look||0,Number.isFinite(d.sit)?d.sit:d.yaw,0)});let u=1;for(let d of[0,1]){let f=c[d];if(!f){Kt.beams.value[d].set(0,-999,0,0);continue}let p=t.get(f.id);i.set(0,0,-1).applyEuler(p.rotation);let x=f.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(l*23)*Math.sin(l*7.3)>.25?1:Math.sin(l*3.1))):1;d||(u=x),Kt.beams.value[d].set(p.position.x,p.position.y,p.position.z,h*x),Kt.beamsTo.value[d].copy(i),d||(n.position.copy(p.position),n.target.position.copy(p.position).addScaledVector(i,5))}n.intensity=c.length?22*h*u:0,r=(a>0&&c.length?Math.floor(l*30):"")+c.map(d=>[d.id,d.x.toFixed(2),d.z.toFixed(2),d.yaw.toFixed(3),(d.look||0).toFixed(3)].join()).join(";")}}}var Oi=64,Ry=new Uint8Array(Oi*Oi*4);for(let e=0;e<Oi;e++)for(let t=0;t<Oi;t++){let n=Math.min(1,Math.hypot(t-(Oi-1)/2,e-(Oi-1)/2)/(Oi/2)),i=(1-n)**2*.75+(1-n)**9*.25;Ry.set([255,255,255,255*i],4*(t+Oi*e))}var hp=new Ui(Ry,Oi,Oi);hp.magFilter=rn;hp.needsUpdate=!0;var pl=new ki({map:hp,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:kr});function ml(e){let t=pl.clone();return t.color.set(e),t.visible=!0,t}var Iy=new Set,gA=({night:e,dusk:t})=>Math.min(1,Math.max(e,(t-.35)*.9,0));function gl(e,t,n,i,r){let s=new En(pl);return s.position.set(t,n,i),s.scale.setScalar(r),s.renderOrder=3,e.add(s),s}var xA=e=>Et((e-7)/9)*(1-Et((e-45)/45)),cp=7,Py=0;function Xo(e,t,n,i,r,s=()=>Py,o=1){let a=pl.clone(),l=new En(a),c=new F;a.visible=!0;let h=-1e9,u=!1;return l.position.set(t,n,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(d,f,p)=>{c.setFromMatrixPosition(l.matrixWorld);let x=p.position.distanceTo(c),g=s()*xA(x/o);if(g<=0||p.position.y<=0){a.opacity=0;return}let m=performance.now();m-h>250&&(h=m,u=Zd(p.position,c)),a.opacity=u?.5*g:0,c.sub(p.position).multiplyScalar(cp/x).add(p.position),l.matrixWorld.makeScale(r*cp/x,r*cp/x,1).setPosition(c)},e.add(l),l}var zy=e=>Iy.add(e);function Dy(e){let t=gA(e);Py=t,pl.opacity=.85*t,pl.visible=t>.01;for(let n of Iy)n.emissiveIntensity=.5*t}var yA=5,vA=e=>e*.6,MA=e=>tf(e)==="new moon"&&(e.hour>=20||e.hour<4.7),_A=4,wA=14,bA=4.6,up=5.4,SA=3.2,TA=8.2,AA=3.4,Ly=1.3,EA=25,CA=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Hn=(e,t,n)=>t+(n-t)*CA(e),Fy=({seed:e=31}={})=>({seed:e,left:0,list:[],next:0,wait:8,caught:[],times:0,sparing:new Map});function fp(e,t){if(e.light!=="flashlight")return!1;let n=t.x-e.x,i=t.z-e.z,r=Math.hypot(n,i);return r>36?!1:r<.6?!0:(-n*Math.sin(e.yaw)-i*Math.cos(e.yaw))/r>.955&&Math.abs((e.look||0)-Math.atan2((t.y??0)+.6-(e.y??0)-1.3,r))<.42}var ky=(e,t)=>e.some(n=>{let i=t.x-n.x,r=t.z-n.z,s=Math.hypot(i,r)||1;return s<40&&(-i*Math.sin(n.yaw)-r*Math.cos(n.yaw))/s>.35});function dp(e,t){if(t.gentle)return 0;let n=9;for(let i of e)i.eyes==="yellow"&&(n=Math.min(n,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-n)/3))}var Oy=(e,t,n)=>t.light==="torch"?3e3*n*dp(e,t):0,qo=5,RA=2.5;function By(e){return e.cooties=Math.min(qo,(e.cooties||0)+1),e.washed=0,e.cooties>=qo}function Vy(e,t,n){return e.cooties?n?(e.washed=(e.washed||0)+t,e.washed<RA?"":(e.cooties=e.washed=0,"All clean. No more cooties")):(e.washed=0,e.thirst=Math.max(0,e.thirst-.07*e.cooties*t),e.hunger=Math.max(0,e.hunger-.07*e.cooties*t),""):""}var Yo=(e,t,n=0)=>e.find(i=>Math.hypot(t.x-i.x,t.z-i.z)<i.r+n),pp=(e,t,n)=>q(t,n)>.8&&!Ts(e.pieces,t,n);function IA(e,t,n){for(let i=0;i<12;i++){let r=Hn(e,0,Math.PI*2),s=Hn(e,21,33),o={x:t.x+Math.sin(r)*s,z:t.z+Math.cos(r)*s};if(!pp(e,o.x,o.z)||Yo(n,o,2))continue;let a=e.next++;e.list.push({id:"oogle-"+a,n:a,...o,yaw:0,pace:0,held:0,mood:"creeping",after:t.id,turn:r,size:Hn(e,.75,1.35),eyes:a%3===1?"red":"yellow",goal:null,stay:0,seen:0,fuse:null,rest:Hn(e,4,9)});return}}function PA(e,t,n,i){let[r,s]=t.eyes==="yellow"&&n.light==="flashlight"?[5,9]:[6.5,13],o=null;for(let a=0;a<8;a++){let l=Math.atan2(t.x-n.x,t.z-n.z)+Hn(e,-1.5,1.5),c=Hn(e,r,s),h={x:n.x+Math.sin(l)*c,z:n.z+Math.cos(l)*c,tree:!1},u=Yo(i,h,.9);if(u){let f=h.x-u.x,p=h.z-u.z,x=Math.hypot(f,p)||1,g=u.r+Hn(e,.9,3);h={x:u.x+f/x*g,z:u.z+p/x*g,tree:!1}}let[d]=Kh(h.x,h.z,3).sort((f,p)=>Math.hypot(f.x-h.x,f.z-h.z)-Math.hypot(p.x-h.x,p.z-h.z));if(d){let f=Math.atan2(d.x-n.x,d.z-n.z),p=d.radius+.55;h={x:d.x+Math.sin(f)*p,z:d.z+Math.cos(f)*p,tree:!0}}if(!(!pp(e,h.x,h.z)||Yo(i,h,.5))&&(o=h,h.tree))break}return o}var zA=(e,t,n)=>!t.light&&!t.gentle&&q(t.x,t.z)>.1&&!Yo(n,t)&&!Ts(e.pieces,t.x,t.z);function Uy(e,t,n,i){e.caught.push({n:++e.times,who:n.id,how:i,eyes:t.eyes,at:e.clock}),e.sparing.set(n.id,e.clock+EA);for(let r of e.list)if(Math.hypot(r.x-n.x,r.z-n.z)<14){let s=Math.atan2(r.x-n.x,r.z-n.z)+Hn(e,-.5,.5);Object.assign(r,{goal:{x:r.x+Math.sin(s)*14,z:r.z+Math.cos(s)*14},mood:"fleeing",stay:3.2,fuse:null,rest:Hn(e,6,16)})}}function DA(e,t,n,i){if(e.wait-=i,e.clock=(e.clock||0)+i,e.caught=e.caught.filter(r=>e.clock-r.at<6),e.list=e.list.filter(r=>{let s=t.find(o=>o.id===r.after);return s&&Math.hypot(s.x-r.x,s.z-r.z)<60}),e.wait<=0&&e.list.length<wA){e.wait=Hn(e,9,22);let[r]=t.map(s=>({p:s,n:e.list.filter(o=>Math.hypot(o.x-s.x,o.z-s.z)<40).length})).filter(s=>s.n<_A).sort((s,o)=>s.n-o.n);r&&IA(e,r.p,n)}for(let r of e.list){let s=t.filter(p=>!p.gentle&&Math.hypot(p.x-r.x,p.z-r.z)<30),o=(s.length?s:t).reduce((p,x)=>Math.hypot(x.x-r.x,x.z-r.z)<Math.hypot(p.x-r.x,p.z-r.z)?x:p),a=Math.hypot(o.x-r.x,o.z-r.z);r.after=o.id,r.pace=0,r.rest-=i,r.yaw=Math.atan2(r.x-o.x,r.z-o.z);let l=Yo(n,r,.4);if(l){let p=r.x-l.x,x=r.z-l.z,g=Math.hypot(p,x)||1;xl(e,r,{x:l.x+(p||1)/g*(l.r+2),z:l.z+x/g*(l.r+2)},AA,i),Object.assign(r,{mood:"shrinking",goal:null,fuse:null});continue}if(t.some(p=>fp(p,{...r,y:q(r.x,r.z)}))&&(r.held=.5),r.held>0){r.held-=i,Object.assign(r,{mood:"frozen",goal:null,stay:0,fuse:null});continue}if(r.mood==="fleeing"){if(r.stay-=i,r.stay>0&&Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.5){xl(e,r,r.goal,up,i,n);continue}Object.assign(r,{mood:"creeping",goal:null})}let c=ky(t,r),h=r.rest<=0&&!o.gentle&&!((e.sparing.get(o.id)||0)>e.clock),u=h&&zA(e,o,n),d=h&&!u&&r.eyes==="yellow"&&o.light==="flashlight"&&!ky([o],r);if(u||d){if(a<Ly){Uy(e,r,o,u?"pounce":"snatch");continue}if(a>7.5&&r.fuse===null){xl(e,r,o,up,i,n),r.mood="running";continue}if(r.fuse??=Hn(e,1,2.4),r.fuse-=i,r.fuse>0){r.mood="crouching";continue}if(xl(e,r,o,TA,i,n),r.mood="pouncing",Math.hypot(o.x-r.x,o.z-r.z)<Ly){Uy(e,r,o,u?"pounce":"snatch");continue}r.fuse<-3&&Object.assign(r,{fuse:null,rest:Hn(e,4,8),goal:null});continue}if(r.fuse=null,r.seen=c?r.seen+i:0,r.goal||Object.assign(r,{goal:PA(e,r,o,n),stay:Hn(e,2,6)}),!r.goal){r.mood="staring";continue}if(Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.4){let p=r.x,x=r.z;xl(e,r,r.goal,a>24?SA:r.eyes==="red"&&!c?up:bA,i,n),r.mood="darting",Math.hypot(r.x-p,r.z-x)<.1&&(r.stay-=i)<0&&(r.goal=null);continue}r.stay-=i,r.mood=r.seen>1.1?"hiding":"staring",(r.stay<=0||r.seen>4.5)&&(r.goal=null)}}function xl(e,t,n,i,r,s=[]){let o=n.x-t.x,a=n.z-t.z,l=Math.hypot(o,a);if(l<.01)return;let c=Math.min(l,i*r),h=t.x,u=t.z;Rn(t,o/l*c,a/l*c,e.walls),(!pp(e,t.x,t.z)||Yo(s,t,.4))&&Object.assign(t,{x:h,z:u});let d=Math.hypot(t.x-h,t.z-u);t.pace=d/r}function LA(e,t,n,i,r,{pieces:s=[],walls:o=[]}={}){if(!MA(r)){e.list=[],e.caught=[],e.wait=8;return}e.pieces=s,e.walls=o;let a=t.filter(c=>!c.swimming),l=[...n.map(c=>({x:c.x,z:c.z,r:vA(c.reach)})),...t.filter(c=>c.light==="torch").map(c=>({x:c.x,z:c.z,r:yA}))];if(!a.length)return void(e.list=[]);for(e.left+=Math.min(i,2);e.left>=.25;)e.left-=.25,DA(e,a,l,.25)}var Ny="me";function Gy(e,t,n,i,r,{busy:s=!1,...o}={}){return LA(e,[{id:Ny,x:t.x,z:t.z,y:t.y,yaw:t.yaw,look:t.look,light:t.light,gentle:t.gentle||s,swimming:t.swimming||t.under||!!t.afloat}],n,i,r,o),kA(e,Ny)}var pu=e=>Math.round(e*100)/100,kA=(e,t)=>e.caught.filter(n=>n.who===t).map(({n,how:i,eyes:r})=>({n,how:i,eyes:r})),Hy=e=>e.list.map(t=>({id:t.id,n:t.n,x:pu(t.x),z:pu(t.z),yaw:pu(t.yaw),size:pu(t.size),eyes:t.eyes,mood:t.mood}));var UA=new jt({color:461066,roughness:.16,metalness:.25}),NA=new De({color:16769597}),FA=new De({color:16722450}),OA=new De({color:329220}),mp=new Xe(1,18,14),mu={yellow:ml(16765498),red:ml(16726556)};mu.yellow.opacity=.2;mu.red.opacity=.26;function BA({n:e,size:t,eyes:n}){let i=new Mt,r=new Mt,s=[];i.add(r);let o=(h,u,d,f,p,x)=>{let g=new yt(mp,UA);return g.position.set(h,u,d),g.scale.set(f,p,x),r.add(g),g};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],l=n==="red",c=(h,u,d)=>{let f=new Mt,p=new yt(mp,l?FA:NA),x=new yt(mp,OA),g=new En(mu[n]||mu.yellow);p.scale.set(d*(l?1.12:.86),d*(l?.66:1.22),d*.5),x.position.z=-d*.4,f.rotation.z=l?h<0?-.42:.42:0,f.r=d,g.scale.setScalar(d*5),g.renderOrder=3,f.add(p,x,g),f.position.set(h,u,-.27),r.add(f),s.push(f),f.pupil=x};return c(-.135,.8,.125),c(.135,.82,.112),e%6===2&&c(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,u,d)=>{let f=u*1.7+e*2.1,p=d||h.mood==="frozen",x=p?1:{hiding:.3,crouching:.55+.05*Math.sin(u*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!p){let g=1/Math.sqrt(i.tall);r.scale.set(g*(1+.05*Math.sin(f)),i.tall*(1+.07*Math.sin(f*1.3+1)),g*(1+.05*Math.cos(f))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(f*.7),a.forEach((m,M)=>m.position.y=.42-.3*((u*.13+M*.5+e*.37)%1))}s.forEach((g,m)=>{let M=(u*.23+e*.31+m*.013)%1;g.scale.y=p?1.25:M<.03?.08:1;let v=g.r*(p?.4:1);g.pupil.scale.set(v*(l?.17:.4),v*(l?.62:.5),g.r*.3)})},i}function Wy(e,t,n,{world:i,caught:r}){let s=dn(10),o=new Map,a=null,l=0,c=[],h=null,u=()=>1,d=0;function f(m){let M=h.currentTime,v=h.createOscillator(),y=h.createGain(),T=h.createStereoPanner(),S=Math.hypot(m.x-t.x,m.z-t.z),w=70+60*Math.random(),C=.3*u()/(1+(S/4)**2);C<.002||(T.pan.value=.8*((m.x-t.x)*Math.cos(t.yaw)-(m.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,S),v.frequency.setValueAtTime(w,M),v.frequency.exponentialRampToValueAtTime(w*2.6,M+.13),y.gain.setValueAtTime(0,M),y.gain.linearRampToValueAtTime(C,M+.02),y.gain.exponentialRampToValueAtTime(1e-4,M+.17),v.connect(y).connect(T).connect(h.destination),v.start(M),v.stop(M+.2))}let p=document.createElement("div");p.id="got",p.innerHTML="<i></i><i></i>",document.body.append(p);function x(){if(h?.state!=="running")return;let m=h.currentTime,M=h.createOscillator(),v=h.createGain();M.frequency.setValueAtTime(52,m),M.frequency.exponentialRampToValueAtTime(210,m+.16),M.frequency.exponentialRampToValueAtTime(45,m+.5),v.gain.setValueAtTime(0,m),v.gain.linearRampToValueAtTime(.75*u(),m+.03),v.gain.exponentialRampToValueAtTime(1e-4,m+.62),M.connect(v).connect(h.destination),M.start(m),M.stop(m+.65)}let g=null;return{start(m){m||(a=Fy({seed:Date.now()>>>0}))},listen(m,M){h=m,u=M},got(m=[]){let M=m.at(-1)?.n??0,v=g!==null&&M>g?m.at(-1):null;return g=Math.max(g??0,M),v?(x(),v.how==="pounce"&&(p.className="",p.offsetWidth,p.className=v.eyes),v.how):null},update(m,M=performance.now()){s.feed(m||[],M)},get stamp(){return l},get list(){return c},lurking:()=>a?.list??[],hunger:()=>dp(c,t),draw(m,M,v=0){if(a){let{flames:T,time:S,...w}=i();r(Gy(a,{...t,look:v},T,m,S,w)),s.feed(Hy(a),performance.now()-a.left*1e3)}let y=new Set;c=s.list();for(let T of c){y.add(T.id);let S=o.get(T.id),w=!S;w&&(S=BA(T),o.set(T.id,S),e.add(S));let C=!w&&fp({...t,look:v},S.position);(w||!C||Math.hypot(T.x-S.position.x,T.z-S.position.z)>1.5)&&S.position.set(T.x,n(T.x,T.z),T.z),S.rotation.y=T.yaw,S.pose(T,M,C)}for(let[T,S]of o)y.has(T)||(e.remove(S),o.delete(T));if(h?.state==="running"&&o.size&&M>d){d=M+1.2+4*Math.random();let T=[...o.values()];f(T[Math.floor(Math.random()*T.length)].position)}l=o.size?Math.floor(M*12):0}}}var VA=150,GA=82,gp=(e,t,n,i,r)=>Yr(e).some(s=>{let o=Ho(t.get(s.id),r);return o>0&&Math.hypot(s.x-n,s.z-i)<Math.max(3,o*.6)});function HA({ground:e,wet:t,night:n=0,fire:i,roof:r,torch:s}){let o=(l,c)=>l+(c-l)*n;if(t)return-o(.28,.5);if(i)return 2.2;let a=e>VA?o(.12,.3):e>GA?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function Xy(e,t,n){let i=e.warmth??100;return e.hardy?(e.warmth=100,""):(e.warmth=Math.max(0,Math.min(100,i+HA(n)*t)),e.warmth<=0?"frozen":i>20&&e.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&e.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}var gu=100,qy=8;function WA(e){return[[e.air<=0,12,"You ran out of air","You need air!"],[!e.hardy&&e.warmth<=0,3,"You got too cold","The cold is hurting you \xB7 Find a fire"],[e.cooties>=qo,3,"Too many cooties","The cooties are hurting you \xB7 Run for the water"],[e.thirst<=0,2,"You had nothing to drink","You\u2019re parched, and it hurts \xB7 Find water"],[e.hunger<=0,1.2,"You had nothing to eat","You\u2019re starving, and it hurts \xB7 Find food"]].filter(([t])=>t)}function xu(e,t,n){return t>0?(e.health=Math.max(0,(e.health??gu)-t),e.sore=qy,e.hurtBy=n,e.health<=0):!1}var Yy=e=>Math.max(0,(e-15)*7);function Zy(e,t,{fire:n=!1,roof:i=!1}={}){let r=e.health??gu,s=WA(e);if(e.health=r,e.sore=Math.max(0,(e.sore||0)-t),s.length?(e.health=Math.max(0,r-s.reduce((a,[,l])=>a+l,0)*t),e.sore=qy):!e.sore&&e.thirst>20&&e.hunger>20&&(e.health=Math.min(gu,r+(n?2:i?1.2:.6)*t)),e.health<=0)return{died:s[0]?.[2]??e.hurtBy??"You were badly hurt"};if(r>25&&e.health<=25)return{say:"You\u2019re badly hurt \xB7 Get somewhere safe"};let o=e.trouble;return e.trouble=s[0]?.[2]??"",s.length&&e.trouble!==o?{say:s[0][3]}:{}}var $y=()=>({health:gu,thirst:100,hunger:100,warmth:100,cooties:0,washed:0,sore:0,trouble:"",flask:0,sit:null});function Jy(e,t,n,i=!1){let r=[];if(i)return{says:r,died:""};e.light==="torch"&&(e.lightUntil-=Oy(n.thieves,e,t));let s=Vy(e,t,n.wet);s&&r.push([s,3]);let o=Xy(e,t,{...n,torch:e.light==="torch"});o&&o!=="frozen"&&r.push([o,4]);let{say:a,died:l}=Zy(e,t,n);return a&&r.push([a,4]),{says:r,died:l||""}}var jy=18e6/24e3,qA=460,YA=600,xp=520,yp=1500,ZA=.1,$A=.3,me=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),vu=(e,t)=>Math.atan2(-e,-t),Ky=(e,t=3e3)=>{let n=new Map;return(i,r)=>{let s=i+","+r;return n.has(s)||(n.size>=t&&n.clear(),n.set(s,e(i,r))),n.get(s)}},Qy=(e,t)=>Math.hypot(q(e+3,t)-q(e-3,t),q(e,t+3)-q(e,t-3))/6;function Mu(e,t,n,i,r,s){let o=null,a=0;for(let l=0;l<r;l++){let c=St(l+i,17)*Math.PI*2,h=Math.sqrt(St(l+i,29))*n,u={x:e+Math.sin(c)*h,z:t+Math.cos(c)*h},d=s(u.x,u.z);d>a&&([o,a]=[u,d])}return o}var JA=(e,t)=>{let n=q(e,t);return n>1.5&&n<125&&Qy(e,t)<.35?1.6-nn(e,t):-1},t1=(e,t)=>{let n=q(e,t);return n>2&&n<112&&Qy(e,t)<.5&&nn(e,t)>.52?nn(e,t):-1},e1=(e,t)=>{let n=Math.ceil(me(e,t)/12);for(let i=0;i<=n;i++)if(q(e.x+(t.x-e.x)*i/n,e.z+(t.z-e.z)*i/n)<.05)return!1;return!0};function jA(e,t,n){for(let i=10;i<=n;i+=10)for(let r=0,s=Math.ceil(i/2.5);r<s;r++){let o=r/s*Math.PI*2,a={x:e+Math.sin(o)*i,z:t+Math.cos(o)*i},l=q(a.x,a.z);if(l>.05&&l<.7&&e1({x:e,z:t},a))return a}return null}var KA=Ky((e,t)=>{if(St(e*73+5,t*131+9)>$A)return null;let n=(e+.25+.5*St(e,t*7+1))*xp,i=(t+.25+.5*St(e*7+1,t))*xp,r=e*7349+t*9151|0;if(Math.hypot(n,i)<520)return null;let s=Mu(n,i,170,r,26,JA);if(!s)return null;let o=Mu(s.x,s.z,230,r+400,30,(l,c)=>e1(s,{x:l,z:c})?t1(l,c):-1),a=o&&jA(s.x,s.z,340);return a?{key:`elk:${e},${t}`,kind:"elk",salt:r,graze:s,bed:o,drink:a,early:(St(r,41)-.5)*4,gut:.8+.5*St(r,43),count:6+Math.floor(St(r,3)*8)}:null}),QA=Ky((e,t)=>{if(St(e*211+3,t*97+21)>.8)return null;let n=(e+.3+.4*St(e,t*5+2))*yp,i=(t+.3+.4*St(e*5+2,t))*yp,r=e*6131+t*3571+77|0;if(Math.hypot(n,i)<1e3)return null;let s=Mu(n,i,260,r,30,t1);if(!s)return null;let o=[];for(let a=0;a<6;a++){let l=a/6*Math.PI*2+St(r,a),c=330+260*St(r,a+9),h=Mu(s.x+Math.sin(l)*c,s.z+Math.cos(l)*c,90,r+50*a,14,(u,d)=>q(u,d)>1.5&&q(u,d)<170?1+St(u|0,d|0):-1);h&&o.push(h)}return o.length>2?{key:`wolf:${e},${t}`,kind:"wolf",salt:r,den:s,round:o,early:(St(r,41)-.5)*3,gut:.8+.5*St(r,43),count:3+Math.floor(St(r,3)*3)}:null}),Zr=(e,t,n)=>t<n?e>=t&&e<n:e>=t||e<n;function tE(e,t){let n=(t+e.home.early+24)%24;if(e.home.kind==="wolf")return e.hunger<28||e.tired>30&&Zr(n,9,17)&&e.hunger<80||e.tired>92?"rest":"roam";let i={graze:e.hunger+(Zr(n,4.5,9)||Zr(n,16,20)?24:0),drink:e.thirst*1.15+(Zr(n,18,20.5)||Zr(n,5,6.5)?12:0),rest:e.tired+(Zr(n,10.5,15)?26:0)+(Zr(n,21,4)?34:0)};return e.doing&&(i[e.doing]+=16),Object.entries(i).sort((r,s)=>s[1]-r[1])[0][0]}var eE=e=>e.home.kind==="wolf"?e.doing==="rest"?e.home.den:e.home.round[e.leg%e.home.round.length]:{graze:e.home.graze,drink:e.home.drink,rest:e.home.bed}[e.doing],nE=e=>e.home.kind==="wolf"?1.9:1.15;function vp(e,t,n){let i=tE(e,n);i!==e.doing&&(e.doing=i);let r=eE(e),s=me(e,r),o=Math.min(s,nE(e)*t*jy);s>.01&&(e.x+=(r.x-e.x)/s*o,e.z+=(r.z-e.z)/s*o),e.there=s-o<4;let a=e.home.kind==="wolf",l=e.there?e.doing:"walk";a?(e.there&&e.doing==="roam"&&e.leg++,e.hunger+=3*e.home.gut*t,e.tired+=(l==="rest"?-13:4.5)*t,e.asleep&&e.hunger>62&&St(e.home.salt+Math.floor(e.total*10),5)<.02&&(e.hunger=4)):(e.hunger+=(l==="graze"?-15:6.5*e.home.gut)*t,e.thirst+=(l==="drink"?-260:l==="walk"?8:5.5)*t,e.tired+=(l==="rest"?-14:6)*t);for(let c of["hunger","thirst","tired"])e[c]=Et(e[c],0,100);e.total+=t}var n1=({day:e,hour:t})=>e*24+t;function iE(e,t){let n=n1(t),i=(Math.floor(n/24)-1)*24,r=e.salt+i,s=e.graze??e.den,o={home:e,asleep:!0,x:s.x,z:s.z,total:i,leg:Math.floor(St(r,1)*6),hunger:St(r,2)*60,thirst:St(r,3)*50,tired:St(r,4)*50,doing:null,there:!1};return i1(o,n),o}function i1(e,t){for(;e.total<t-1e-6;)vp(e,Math.min(ZA,t-e.total),e.total%24)}var r1=({seed:e=1}={})=>({seed:e,groups:new Map,next:1,left:0,bites:[],times:0,scent:0,resting:new Map}),Ls=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296);function rE(e,t){if(t.asleep=!1,t.members){for(let n of t.members)Object.assign(n,_u(t,n),{pace:0,mood:"calm",stamina:100,yaw:Ls(e)*6.28});return}t.members=Array.from({length:t.home.count},(n,i)=>{let r=t.home.kind==="wolf",s=r?"wolf":i===0?"bull":i>t.home.count-3?"calf":"cow",o={id:1e5+e.next++,kind:s,n:i,a:i*2.4+St(t.home.salt,i),r:(r?2.2:3.4)*Math.sqrt(i+.6),hp:100,stamina:100,old:!r&&i===1,pace:0,mood:"calm",yaw:Ls(e)*6.28,size:.92+.16*St(t.home.salt+i,8),rest:0};return Object.assign(o,_u(t,o))})}var _u=(e,t)=>({x:e.x+Math.sin(t.a)*t.r,z:e.z+Math.cos(t.a)*t.r});function sE(e,t){for(let[n,i,r]of[[xp,KA,520],[yp,QA,1100]])for(let s=Math.floor((e.x-r)/n);s<=Math.floor((e.x+r)/n);s++)for(let o=Math.floor((e.z-r)/n);o<=Math.floor((e.z+r)/n);o++){let a=i(s,o);a&&t.set(a.key,a)}}function Ds(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return void(e.pace=0);let l=Math.min(a,n*i),c=e.snag>0?e.lean:0;e.snag=Math.max(0,(e.snag||0)-i);for(let h of[c,0,.7,-.7,1.4,-1.4,2.2,-2.2]){let u=Math.atan2(s,o)+h*(e.n%2?1:-1),d=Math.sin(u)*l,f=Math.cos(u)*l;if(q(e.x+d,e.z+f)<(e.mood==="leaving"?-.8:.02))continue;let p={x:e.x,z:e.z};Rn(e,d,f,r);let x=me(e,p);if(x<l*.35&&h!==-2.2){Object.assign(e,p);continue}h&&h!==c&&Object.assign(e,{snag:.8,lean:h}),e.pace=x/i,x>.02&&(e.yaw=vu(e.x-p.x,e.z-p.z));return}e.pace=0}var vl=e=>({x:e.reduce((t,n)=>t+n.x,0)/e.length,z:e.reduce((t,n)=>t+n.z,0)/e.length}),oE=e=>e.under?0:e.seated?13:e.crouch>.5?17:e.pace>5?62:e.pace>.3?40:30;function aE(e,t,n,i,r,s,o,a){let l=vl(t.members),c=null,h=1/0,u=null,d=(f,p)=>{let x=1/0;for(let g of t.members)x=Math.min(x,me(g,f));x<p&&x<h?[c,h]=[f,x]:x<p*1.8&&Lo(l.x,l.z,f.x,f.z)&&(u=f)};t.ran=t.flee?(t.ran||0)+r:Math.max(0,(t.ran||0)-r*.5);for(let f of n)d(f,oE(f)*(t.ran>14&&!(f.pace>.3)?.3:1));for(let f of i)d(f,f.hunting?62:20);if(c&&(t.flee={from:{x:c.x,z:c.z},left:5}),t.flee){t.flee.left-=r;let f=Math.atan2(l.x-t.flee.from.x,l.z-t.flee.from.z);for(let p of t.members){let x=Math.atan2(p.x-t.flee.from.x,p.z-t.flee.from.z),g=me(p,t.flee.from)<48,m=g?x:f+.45*Math.sin(x-f),M=g?0:.5,v=(p.stamina>20?11:p.stamina>2?8:5)*(p.kind==="calf"?.94:p.old?.93:1)*(.7+.3*(p.hp/100));p.stamina=Math.max(0,p.stamina-3.4*r),p.mood="leaving",p.lying=!1,Ds(p,{x:p.x+Math.sin(m)*30+(l.x-p.x)*M,z:p.z+Math.cos(m)*30+(l.z-p.z)*M},v,r,a)}Object.assign(t,vl(t.members)),t.tired=Math.min(100,t.tired+.4*r),t.thirst=Math.min(100,t.thirst+.3*r),t.flee.left<=0&&(t.flee=null),t.total+=s;return}u?t.total+=s:vp(t,s,o);for(let f of t.members){f.stamina=Math.min(100,f.stamina+3*r),f.hp=Math.min(100,f.hp+.05*r);let p=_u(t,f),x=me(f,p);if(u){f.pace=0,f.mood="watching",f.yaw=vu(u.x-f.x,u.z-f.z);continue}t.there&&t.doing==="graze"&&(f.rest-=r)<0&&(f.rest=6+Ls(e)*16,f.a+=(Ls(e)-.5)*.9,f.r=Et(f.r+(Ls(e)-.5)*4,1.5,17)),x>(t.there?1.2:3)?(Ds(f,p,t.there?1:Math.min(3.2,1.25+x*.12),r,a),f.lying=!1,f.mood="walking"):(f.pace=0,f.lying=t.there&&t.doing==="rest"&&f.n%6!==5,f.mood=t.there?t.doing==="drink"?"drinking":t.doing==="graze"||f.lying?"grazing":"alert":"walking")}}var yu=e=>!e.gentle&&!e.safe&&!e.under&&!e.swimming;function lE(e,t,n,i,r,s,o,a){let l=vl(t.members),c=Zr(o,19.5,5);t.weary=Math.max(0,(t.weary||0)-r);for(let f of t.members)f.hp=Math.min(100,f.hp+.1*r);if(t.spooked>0){t.spooked-=r,t.hunt=null;let f=Math.atan2(l.x-t.fled.x,l.z-t.fled.z);for(let p of t.members)p.mood="uneasy",p.lying=!1,me(p,t.fled)<150?Ds(p,{x:p.x+Math.sin(f+(p.n-1)*.2)*30,z:p.z+Math.cos(f+(p.n-1)*.2)*30},10,r,a):p.pace=0;Object.assign(t,vl(t.members)),t.total+=s;return}let h=n.filter(f=>!f.under&&me(f,l)<130).sort((f,p)=>me(f,l)-me(p,l)),u=h.find(f=>yu(f)&&me(f,l)<85);if(t.hunt?.who&&!n.some(f=>f.id===t.hunt.who&&me(f,l)<140&&yu(f))&&(t.hunt=null),t.hunt?.elk&&(t.hunt.elk.hp<=0||me(t.hunt.elk,l)>190||n.some(f=>me(f,t.hunt.elk)<55))&&(t.hunt=null),t.hunt&&(t.hunt.left-=r)<0&&(t.hunt=null,t.weary=100),!t.hunt&&!t.weary){let f=c?52:74;if(u&&t.hunger>f)t.hunt={who:u.id,left:80,lunge:9};else if(t.hunger>48){let p=null,x=150;for(let g of i)for(let m of g.members){let M=me(m,l)+m.hp*.25+m.stamina*.2-(m.kind==="calf"||m.old?12:0);M<x&&!n.some(v=>me(v,m)<70)&&([p,x]=[m,M])}p&&(t.hunt={elk:p,left:48})}}if(t.hunt){let f=t.hunt.who&&n.find(x=>x.id===t.hunt.who),p=f||t.hunt.elk;if(f){let x=n.filter(m=>m!==f&&me(m,f)<14).length,g=f.light==="torch"?9:6.5;if(t.hunt.lunge-=r/(1+x*.8),t.hunt.lunge<=0&&f.light!=="torch"&&!t.members.some(m=>m.lunging)){let m=t.members.reduce((M,v)=>me(M,f)<me(v,f)?M:v);me(m,f)<14&&(m.lunging=2.4),t.hunt.lunge=3.6+Ls(e)*2.6}for(let m of t.members){if(m.mood="uneasy",m.lying=!1,m.lunging>0){m.lunging-=r,Ds(m,f,12,r,a),me(m,f)<1.5&&(e.bites.push({n:++e.times,who:f.id,amount:13,left:8}),m.lunging=0),m.lunging<=0&&(m.lunging=0);continue}let M=m.a+(t.hunt.turn=(t.hunt.turn||0)+r*.02),v={x:f.x+Math.sin(M)*g,z:f.z+Math.cos(M)*g},y=me(m,v);y>.8?Ds(m,v,y>12?11:y>4?8:3,r,a):(m.pace=0,m.yaw=vu(f.x-m.x,f.z-m.z))}}else for(let x of t.members){x.lying=!1,x.mood="alert",x.stamina=Math.max(0,x.stamina-2*r);let g={x:p.x+Math.sin(x.a)*1.2,z:p.z+Math.cos(x.a)*1.2};if(Ds(x,g,x.stamina>5?9.15:5,r,a),(x.rest-=r)<0&&me(x,p)<2){if(x.rest=1.2,p.kind==="calf"&&i.flatMap(M=>M.members).find(M=>M.kind==="cow"&&me(M,p)<10)&&Ls(e)<.62){x.rest=5,x.stamina=Math.max(0,x.stamina-35);continue}p.hp-=24,p.stamina=Math.max(0,p.stamina-15),p.hp<=0&&(t.hunger=3,t.fed={x:p.x,z:p.z,left:90})}}Object.assign(t,vl(t.members)),t.total+=s,t.hunger=Math.min(100,t.hunger+3*s);return}for(let f of t.members)f.lunging=0,f.stamina=Math.min(100,f.stamina+4*r);if(t.fed&&(t.fed.left-=r)>0)t.total+=s;else if(h.some(yu)&&t.hunger>34&&!t.weary){let f=h.find(yu),p=me(t,f),x=38;if(t.fed=null,t.following=f.id,Math.abs(p-x)>5){let g=Math.min(Math.abs(p-x),(p>60?6:3)*r)*Math.sign(x-p);t.x+=(t.x-f.x)/(p||1)*g,t.z+=(t.z-f.z)/(p||1)*g}t.there=!1,t.total+=s,t.hunger=Math.min(100,t.hunger+3*s)}else t.fed=t.following=null,vp(t,s,o);let d=t.fed||t.there&&t.doing==="rest";for(let f of t.members){let p=_u(t,f),x=me(f,p);if(x>1.5)Ds(f,p,Math.min(9,2+x*.35),r,a),f.lying=!1,f.mood="calm";else{f.pace=0,f.lying=!!d,f.mood=d?"lying down":t.following?"alert":"calm";let g=t.following&&h.find(m=>m.id===t.following);g&&(f.yaw=vu(g.x-f.x,g.z-f.z))}}}function s1(e,t,n,i,{walls:r=[]}={}){e.left+=Math.min(n,2);for(let s of e.bites)s.left-=n;if(e.bites=e.bites.filter(s=>s.left>0),e.scent-=n,e.scent<=0){e.scent=1.5;let s=n1(i),o=new Map;for(let a of t)sE(a,o);for(let[a,l]of o){let c=e.groups.get(a);c&&!c.asleep||(!c||s-c.total>24||s<c.total?c={...iE(l,i),members:c?.members}:i1(c,s),t.some(h=>me(h,c)<qA)?(e.groups.set(a,c),rE(e,c)):c.members&&e.groups.set(a,c))}for(let a of e.groups.values())!a.asleep&&!t.some(l=>me(l,a)<YA)&&Object.assign(a,{asleep:!0,hunt:null,flee:null,spooked:0,fed:null,total:s});if(e.groups.size>300)for(let[a,l]of e.groups)l.asleep&&e.groups.delete(a)}for(;e.left>=.25;){e.left-=.25;let s=.25/jy,o=[...e.groups.values()].filter(h=>!h.asleep&&h.members.length),a=o.filter(h=>h.home.kind==="wolf"),l=o.filter(h=>h.home.kind==="elk"),c=a.flatMap(h=>h.members.map(u=>({x:u.x,z:u.z,hunting:!!h.hunt?.elk})));for(let h of l)aE(e,h,t,c,.25,s,i.hour,r);for(let h of a)lE(e,h,t,l,.25,s,i.hour,r);for(let h of l)h.members=h.members.filter(u=>u.hp>0)}}var cE=11;function o1(e,t){let n=0;for(let i of e.groups.values()){if(i.asleep||i.home.kind!=="wolf")continue;let r=i.members.filter(s=>{let o=me(s,t),a=Math.atan2(-(s.x-t.x),-(s.z-t.z))-t.yaw;return o<cE&&(o<1.5||Math.cos(a)>.75)});r.length&&(n+=r.length,Object.assign(i,{spooked:110,fled:{x:t.x,z:t.z},hunt:null,weary:330}))}return n}var yl=e=>Math.round(e*100)/100,a1=(e,t)=>e.bites.filter(n=>n.who===t).map(({n,amount:i})=>({n,amount:i})),l1=e=>[...e.groups.values()].filter(t=>!t.asleep).flatMap(t=>t.members.map(n=>({g:t,m:n}))),c1=(e,t,n=520)=>l1(e).filter(({m:i})=>me(i,t)<n).map(({m:i})=>({id:i.id,kind:i.kind,x:yl(i.x),z:yl(i.z),y:0,yaw:yl(i.yaw),pace:yl(i.pace),mood:i.mood,size:yl(i.size),...i.lying&&{lying:!0}})),h1=e=>l1(e).filter(({m:t})=>t.kind==="wolf").map(({g:t,m:n})=>({x:n.x,z:n.z,threat:t.spooked>0?"leaving":t.hunt?.who?"hunting":n.lying?"resting":"about"}));var u1=9398855,Mp=13481361,wu=3877408,bu=15327179,lr=13218959,hE=new jt({vertexColors:!0,roughness:.92});function _p(e,t){let n=new _t(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)n.toArray(r,s*3);return e.setAttribute("color",new ue(r,3)),e}var Wn=(e,t,n,i,r,s,o)=>_p(new Xe(1,14,10),e).scale(r,s,o).translate(t,n,i),f1=(e,t,n,i,r,s)=>_p(new Xe(1,10,8),e).scale(n,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Xn(e,t,n,i,r=i){let s=new F(...t),o=new F(...n),a=o.clone().sub(s),l=_p(new ee(r,i,a.length(),7),e);return l.applyQuaternion(new Fn().setFromUnitVectors(new F(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function Su(e,t){let n=new yt(bn(t),hE);n.layers.set(1),e.add(n)}function Tu({kind:e,mark:t,elk:n}){let i=n?11111011:u1,r=n?4928292:u1,s=new Mt,o=new Mt;s.add(o);let a=[Wn(i,0,.88,.02,.2,.225,.5),Wn(r,0,.92,-.32,.175,.23,.24),Wn(i,0,.91,.36,.195,.23,.23),Wn(Mp,0,.77,.02,.15,.13,.4),Wn(bu,0,.93,.51,.115,.15,.09)];if(t&&a.push(Wn(bu,.158,.99,-.3,.03,.055,.045)),e==="fawn")for(let g=0;g<14;g++)a.push(Wn(bu,(g%2?1:-1)*.183,.92+.05*Math.sin(g*2.1),-.28+.045*g,.022,.022,.024));Su(o,a);let l=new Mt;l.position.set(0,1.02,.55),o.add(l),Su(l,[Xn(bu,[0,0,0],[0,-.13,.03],.022),Wn(wu,0,-.17,.035,.024,.045,.024)]);let c=new Mt;c.position.set(0,1,-.42),o.add(c);let h=[Xn(r,[0,-.08,.06],[0,.42,-.2],n?.15:.125,n?.09:.075),Wn(r,0,.48,-.26,.082,.092,.125),Wn(Mp,0,.44,-.39,.052,.054,.1),Wn(wu,0,.45,-.482,.033,.028,.022)];for(let g of[-1,1])h.push(Wn(wu,g*.073,.5,-.31,.014,.018,.02),f1(i,g,.046,.125,.02,-.19),f1(Mp,g,.03,.095,.014,-.203)),e==="buck"&&h.push(Xn(lr,[g*.045,.55,-.22],[g*.2,.78,-.17],.017,.014),Xn(lr,[g*.2,.78,-.17],[g*.18,.99,-.26],.014,.006),Xn(lr,[g*.2,.78,-.17],[g*.33,.95,-.1],.014,.01),Xn(lr,[g*.33,.95,-.1],[g*.32,1.08,-.2],.01,.005),Xn(lr,[g*.33,.95,-.1],[g*.42,1.06,-.02],.01,.005)),e==="buck"&&n&&h.push(Xn(lr,[g*.33,.95,-.1],[g*.4,1.2,.14],.016,.01),Xn(lr,[g*.4,1.2,.14],[g*.34,1.42,.12],.01,.004),Xn(lr,[g*.4,1.2,.14],[g*.46,1.34,.34],.01,.004),Xn(lr,[g*.12,.66,-.2],[g*.15,.8,-.42],.012,.004));Su(c,h);let u=new fe;u.name="nose",u.position.set(0,.45,-.482),c.add(u);let d=[];for(let[g,m]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let M=new Mt,v=m>0?1:0;M.position.set(g,.82,m),o.add(M),Su(M,[Xn(n?r:i,[0,.06,0],[0,-.38,v*.07],v?.085:.062,.032),Xn(i,[0,-.38,v*.07],[0,-.76,v*.02],.03,.02),Wn(wu,0,-.785,v*.02-.012,.029,.035,.042)]),d.push(M)}s.scale.setScalar((e==="fawn"?.58:e==="buck"?1.12:1)*(n?1.42:1));let f=0,p=0,x=null;return s.pose=(g,m,M)=>{let v=g.pace||0,y=g.mood==="leaving"&&v>3;p+=m*(y?9:v*5.2),x=x===null?g.lying?1:0:x+((g.lying?1:0)-x)*(1-Math.exp(-m*1.6));let T=!g.lying&&(g.mood==="drinking"||g.mood==="grazing"&&v<.1),S=T&&Math.sin(M*.37+g.id*2.3)>.86,w=T&&!S?-2.05+.05*Math.sin(M*5+g.id):y?-.12:g.mood==="watching"||g.mood==="alert"?.12:-.35;f+=(w-f)*(1-Math.exp(-m*3.2)),c.rotation.x=f;let C=Math.max(0,Math.min(1,(-f-.5)/1.5)),b=g.mood==="drinking"?.33:.27;if(c.position.set(0,1-b*C,-.42-.07*C),g.lying&&g.mood==="grazing"&&(c.rotation.x+=.02*Math.sin(M*7+g.id)*(Math.sin(M*.5+g.id)>-.7?1:0)),l.rotation.x=y?-1.5:.18*Math.max(0,Math.sin(M*2.7+g.id*4))**12,y){let _=Math.abs(Math.sin(p/2));x=0,d.forEach(A=>A.scale.y=1),o.position.y=.52*_,o.rotation.x=.13*Math.cos(p),d.forEach((A,R)=>A.rotation.x=(R<2?1:-1)*.32*_)}else{o.position.y=0,o.rotation.x=0;let _=Math.min(1,v)*.34;if(d.forEach((A,R)=>A.rotation.x=_*Math.sin(p+[0,Math.PI,Math.PI*1.5,Math.PI/2][R])),x>.001){let A=Math.min(1,x*1.5),R=Math.max(0,x*1.5-.5);o.position.y=-.31*(A+R),o.rotation.x=-.35*(A-R),d.forEach((z,L)=>{let I=L<2?A:R;z.rotation.x+=(L<2?-1.35:1.35)*I,z.scale.y=1-.55*I})}else d.forEach(A=>A.scale.y=1)}},s}var uE={bull:"buck",cow:"doe",calf:"fawn"};function d1(e,t,{walls:n,time:i,safe:r}){let s=dn(16),o=new Map,a=[],l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),h=c.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"#ffffffff"),h.addColorStop(.45,"#ffffff66"),h.addColorStop(1,"#ffffff00"),c.fillStyle=h,c.fillRect(0,0,64,64);let u=new mi(l),d=null,f=[],p=null,x=null,g=()=>0,m=0,M=null,v=0,y=!1;function T(w){let C=g()/(1+(w/6)**2);if(!x||x.state!=="running"||C<.002)return;let b=x.currentTime,_=x.createOscillator(),A=x.createOscillator(),R=x.createGain(),z=x.createBiquadFilter(),L=x.createGain(),I=1.3+Math.random()*.9;_.type="sawtooth",_.frequency.setValueAtTime(62+Math.random()*14,b),_.frequency.linearRampToValueAtTime(48,b+I),A.frequency.value=23+Math.random()*6,R.gain.value=26,A.connect(R).connect(_.frequency),z.type="lowpass",z.frequency.value=420,L.gain.setValueAtTime(1e-4,b),L.gain.exponentialRampToValueAtTime(.5*C,b+.25),L.gain.exponentialRampToValueAtTime(1e-4,b+I),_.connect(z).connect(L).connect(x.destination);for(let U of[_,A])U.start(b),U.stop(b+I)}let S=w=>{let C=w.kind==="wolf"?Zh(w.id):Tu({kind:uE[w.kind],elk:!0});return C.scale.multiplyScalar((w.kind==="wolf"?2.3:1)*(w.size||1)),w.kind==="wolf"&&C.scale.multiply(new F(.82,1.1,1.08)),C.position.set(w.x,q(w.x,w.z),w.z),C.rotation.y=w.yaw,e.add(C),C};return{get hunting(){return y},get stamp(){return v},wolves:()=>d?h1(d):[],start(w){w||(d=r1({seed:Date.now()>>>0}))},listen(w,C){x=w,g=C},update(w,C,b){d||(s.feed(w||[],b),f=C||[])},bitten(){let w=f.at(-1)?.n??0,C=p===null?[]:f.filter(b=>b.n>p);return p=Math.max(p??0,w),C.reduce((b,_)=>b+_.amount,0)},spray(){let w=new Mt;for(let C=0;C<34;C++){let b=new En(new ki({map:u,color:C%3?14256718:15773818,transparent:!0,opacity:.4,depthWrite:!1}));b.userData={out:1.2+C*.28,side:(Math.random()-.5)*(.3+C*.17),up:(Math.random()-.35)*(.3+C*.05),big:.5+C*.06},w.add(b)}return w.position.set(t.x,(t.y??q(t.x,t.z))+1.2,t.z),w.rotation.y=t.yaw,w.userData.age=0,e.add(w),a.push(w),d?o1(d,t):0},draw(w,C){if(d){let R=M&&w>0?Math.hypot(t.x-M.x,t.z-M.z)/w:0;M={x:t.x,z:t.z},s1(d,[{id:"me",x:t.x,z:t.z,under:t.under,swimming:t.swimming,seated:Number.isFinite(t.sit),crouch:t.crouch,pace:R,gentle:t.gentle,light:t.light,safe:r()}],w,i(),{walls:n()}),s.feed(c1(d,t),performance.now()-d.left*1e3),f=a1(d,"me")}let b=new Set,_=1/0,A=!1;for(let R of s.list()){b.add(R.id);let z=o.get(R.id);z||o.set(R.id,z=S(R)),z.position.set(R.x,q(R.x,R.z),R.z);let L=Math.atan2(Math.sin(R.yaw-z.rotation.y),Math.cos(R.yaw-z.rotation.y));z.rotation.y+=Et(L,-1.4,1.4)*(1-Math.exp(-w*6));let I=Math.hypot(R.x-t.x,R.z-t.z);z.visible=I<480,A||=z.visible,R.kind==="wolf"&&R.mood==="uneasy"&&(_=Math.min(_,I)),z.visible&&z.pose({...R,id:R.id%97},w,C)}for(let[R,z]of o)b.has(R)||(e.remove(z),z.traverse(L=>L.geometry?.dispose()),o.delete(R));v=a.length?"puff"+Math.floor(C*12):A?Math.floor(C*4):0,y=_<60,_<22&&C>m&&(m=C+1.6+Math.random()*2,T(_));for(let R of[...a]){let z=R.userData.age+=w,L=Math.min(1,z/.5);for(let I of R.children){let U=I.userData;I.position.set(U.side*L,U.up*L,-U.out*L),I.scale.setScalar(U.big*(.4+L+z*.5)),I.material.opacity=.4*Math.max(0,1-z/2.6)}if(!(z<2.6)){e.remove(R);for(let I of R.children)I.material.dispose();a.splice(a.indexOf(R),1)}}}}}function p1(e){let t=e.spray??5;return e.under||t<1?"":(e.spray=t-1,t-1?`Bear spray \xB7 ${t-1} left`:"That was the last of your spray \xB7 Orange supply boxes have more")}var m1="Your spray is empty \xB7 Orange supply boxes have more";var fE={wood:'<path d="M6 22 34 10a7 7 0 0 1 6 13L13 36a7 7 0 0 1-7-14Z" fill="#8a5a34"/><ellipse cx="10" cy="29" rx="5.5" ry="7.2" transform="rotate(-24 10 29)" fill="#d9b27a"/><ellipse cx="10" cy="29" rx="2.6" ry="3.6" transform="rotate(-24 10 29)" fill="none" stroke="#a87c48"/>',stone:'<path d="M6 30 11 17 22 10 35 15 41 28 34 37 14 38Z" fill="#8f938f"/><path d="M11 17 22 10 35 15 24 21Z" fill="#b4b8b2"/><path d="M24 21 35 15 41 28 34 37Z" fill="#767b78"/>',flask:'<path d="M19 6h10v6c6 2 9 7 9 14v11a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V26c0-7 3-12 9-14Z" fill="#4f7f86"/><path d="M18 5h12v5H18Z" fill="#2c4146"/><path d="M14 27h20v9H14Z" fill="#a6e4ff"/>',spray:'<path d="M16 16h16v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#d9542b"/><path d="M18 10h12v6H18Z" fill="#2b2b2b"/><path d="M30 6v6H20V8Z" fill="#444"/><path d="M16 25h16v8H16Z" fill="#ffe5af"/>',glass:'<path d="M8 40 13 12h9l2 28ZM40 40 35 12h-9l-2 28Z" fill="#3b4247"/><path d="M20 18h8v8h-8Z" fill="#22282b"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#8fc7d8"/><ellipse cx="32" cy="40" rx="8" ry="4" fill="#8fc7d8"/>',flashlight:'<path d="M6 18h20l8-6v24l-8-6H6Z" fill="#53585c"/><path d="M34 12h5v24h-5Z" fill="#ffe59a"/><path d="M13 16h7v3h-7Z" fill="#c5413a"/>',torch:'<path d="m21 20 6 0-1 24h-4Z" fill="#7a5232"/><path d="M24 3c2 6 9 8 8 15a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-3 2-7 1-11Z" fill="#ff9a38"/>'};function g1(e,t,n,i){return[{kind:"flask",name:"Canteen",count:`${t.flask}/${n}`,note:"F to drink"},i&&{kind:"spray",name:"Bear spray",count:`${t.spray}/${i}`,note:"R to spray"},{kind:"flashlight",name:"Flashlight",count:"",note:"L to switch on"},t.light==="torch"&&{kind:"torch",name:"Torch",count:"",note:"Burning"},{kind:"glass",name:"Binoculars",count:"",note:"Hold Z"},e.wood>0&&{kind:"wood",name:"Wood",count:e.wood,note:"From firs"},e.stone>0&&{kind:"stone",name:"Stone",count:e.stone,note:"From the ground"}].filter(Boolean)}function x1(e,t){e.replaceChildren(...Array.from({length:18},(n,i)=>{let r=document.createElement("div"),s=t[i];if(!s)return r;r.className="held",r.title=s.name+" \xB7 "+s.note,r.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${fE[s.kind]}</svg>`;let o=document.createElement("small"),a=document.createElement("b");return o.textContent=s.name,a.textContent=s.count,r.append(o,a),r}))}var mn=new Set,dE=(e,t)=>Math.round(e*100)+","+Math.round(t*100);function wp(e,t,n,i=140){let r=[],s=e*ze,o=t*ze;for(let a=0;a<i;a++){let l=s+n()*96,c=o+n()*96,h=.1+Math.pow(n(),5)*1.7,u=q(l,c);if(u<-1||Math.hypot(l,c)<4||u>2&&u<58&&a%3)continue;let d={id:dE(l,c),x:l,y:u-.1*h,z:c,w:h,tall:h*(.45+n()*.59),deep:h*(.52+n()*.5),turn:n()*6};(h<.3||Math.hypot(l+3,c+8)>5)&&r.push(d)}return r}var pE=e=>e.w<=.42,Zo=new Map,y1=140,v1=e=>{y1=e,Zo.clear()};function mE(e,t){let n=e+","+t,i=Zo.get(n);if(!i){let r=Ci(e+658,t);qs(e,t,r),i=wp(e,t,r,y1).filter(pE),Zo.size>=16&&Zo.delete(Zo.keys().next().value),Zo.set(n,i)}return i}function bp(e,t,n){let i=[];for(let r=Math.floor((e-n)/ze);r<=Math.floor((e+n)/ze);r++)for(let s=Math.floor((t-n)/ze);s<=Math.floor((t+n)/ze);s++)for(let o of mE(r,s)){let a=Math.hypot(o.x-e,o.z-t);a<=n&&!mn.has(o.id)&&o.y>-.3&&i.push({...o,d:a,yields:o.w<.16?1:o.w<.28?2:3})}return i.sort((r,s)=>r.d-s.d)}var gE=10*3600*1e3,Au=200,w1=1.3,M1=2*3600*1e3,b1=1.7,xE=350,Sp=()=>({wood:0,stone:0}),Eu=e=>!!e&&e.wood+e.stone>0,_1=e=>Math.max(2,Math.min(5,Math.ceil(e.size/3.6))),yE=e=>Math.round(e.size*.6),vE=e=>Math.max(2,Math.min(4,Math.round(e.size/4)));function ME(e,t,n){let i=Math.atan2(e.x-t.x,e.z-t.z),r=vE(e),s=[];for(let o=0;o<r;o++){let a=1.7+o*2.1,l=e.x+Math.sin(i)*a,c=e.z+Math.cos(i)*a,h=q(l,c)<.2;s.push({id:e.id+"/"+o,tree:e.id,x:h?e.x+.9*Math.cos(o*2):l,z:h?e.z+.9*Math.sin(o*2):c,turn:i+(St(o,Math.round(e.x*10))-.5)*.35,r:.11+e.radius*.45*(1-o/(r+2)),wood:Math.ceil(yE(e)/r),at:n})}return s}var S1=e=>!!e.planted||Math.hypot(e.x,e.z)<45||Math.hypot(e.x+11,e.z-136)<14;function Tp(e={}){let t={packs:new Map(e.packs||[]),lost:e.lost||[],logs:e.logs||[],swung:new Map,next:e.next||1,revision:1};Qe.clear(),mn.clear();for(let[n,i]of e.felled||[])Qe.set(n,i);for(let n of e.taken||[])mn.add(n);return t}var Ap=e=>({packs:[...e.packs].filter(([,t])=>Eu(t)),lost:e.lost,logs:e.logs,next:e.next,felled:[...Qe],taken:[...mn]}),cr=(e,t)=>e.packs.get(t)||Sp(),_E=e=>e.split(",").map(t=>t/100);function T1(e,t,n=()=>!1){for(let[i,r]of Qe)t-r>=gE&&!n(..._E(i))&&(Qe.delete(i),e.revision++);e.logs.some(i=>t-i.at>M1)&&(e.logs=e.logs.filter(i=>t-i.at<=M1),e.revision++)}function Ml(e,t,n,i){let r={...cr(e,t)},s=Math.min(i,Au-r[n]);return r[n]+=s,e.packs.set(t,r),s}function A1(e,t,n,i){let r=cr(e,t);return r[n]<i?!1:(e.packs.set(t,{...r,[n]:r[n]-i}),e.revision++,!0)}var E1=(e,t,n)=>e.lost.find(i=>i.who===t&&Math.hypot(i.x-n.x,i.z-n.z)<2.4),C1=(e,t)=>{let n=null,i=1.6;for(let r of e.logs){let s=Math.hypot(r.x-t.x,r.z-t.z);s<i&&([n,i]=[r,s])}return n};function R1(e,t,n){if(n.under||n.swimming||n.airborne)return null;let i=E1(e,t,n);if(i)return{what:"recover",pack:i};let r=C1(e,n);if(r)return{what:"log",log:r};let[s]=bp(n.x,n.z,1.5);if(s)return{what:"stone",stone:s};let o=sn(n.x,n.z,w1);return o&&!S1(o)?{what:"chop",tree:o}:null}function I1(e,t,n,i,r){if(i==="drop"){let s=cr(e,t);return Eu(s)?(e.lost.push({id:"pack-"+e.next++,who:t,x:n.x,z:n.z,...s}),e.packs.delete(t),e.revision++,"Your pack is where you fell"):""}if(n.under||n.swimming||n.airborne)return"Find your feet first";if(i==="recover"){let s=E1(e,t,n);return s?(e.lost=e.lost.filter(o=>o!==s),Ml(e,t,"wood",s.wood),Ml(e,t,"stone",s.stone),e.revision++,`You have your pack back \xB7 ${s.wood} wood, ${s.stone} stone`):"Your pack isn\u2019t here"}if(i==="log"){let s=C1(e,n);return s?cr(e,t).wood>=Au?"You can\u2019t carry any more wood":(e.logs=e.logs.filter(o=>o!==s),e.revision++,`You shoulder a log \xB7 ${Ml(e,t,"wood",s.wood)} wood`):"No log in reach"}if(i==="stone"){let[s]=bp(n.x,n.z,1.5);return s?cr(e,t).stone>=Au?"You can\u2019t carry any more stone":(mn.add(s.id),e.revision++,`You pick up a stone \xB7 ${Ml(e,t,"stone",s.yields)} stone`):"No loose stone in reach"}if(i==="chop"){let s=sn(n.x,n.z,w1);if(!s)return"Stand beside a fir";if(S1(s))return"These firs shelter everyone at First Light \xB7 Cut farther out";if(cr(e,t).wood>=Au)return"You can\u2019t carry any more wood";let o=e.swung.get(s.id)||{n:0,by:new Map};return r-(o.by.get(t)??-1e9)<xE?"":(o.by.set(t,r),o.n++,e.swung.size>500&&e.swung.clear(),e.swung.set(s.id,o),Ml(e,t,"wood",1),e.revision++,o.n<_1(s)?`${o.n+1===_1(s)?"It\u2019s starting to lean":"Chop"} \xB7 1 wood`:(e.swung.delete(s.id),Qe.set(s.id,r),e.logs=[...e.logs,...ME(s,n,r)].slice(-600),"Timber!"))}return"Gather what?"}var Ep=(e,t,n=Date.now())=>({logs:e.logs.map(({at:i,wood:r,...s})=>({...s,age:n-i})),revision:e.revision,felled:[...Qe.keys()],taken:[...mn],pack:cr(e,t),lost:e.lost.filter(i=>i.who===t).map(({who:i,...r})=>r)});var Cp=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function wE(e,t){let n=new Map,i=Math.floor(e/12),r=Math.floor(t/12);for(let[s,o]of Cp.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let d=i+c,f=r+h;n.set([d,f,s].join(","),{i:d,j:f,layer:s,margin:u-o.radius})}}return n}function P1(e,t){let n=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=wE(s,o);for(let[u,d]of n)h.has(u)||(t(d),n.delete(u));r=[...h].filter(([u])=>!n.has(u)).sort((u,d)=>d[1].margin-u[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,u]=r.pop();n.set(h,e(u))}for(let h of n.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function z1(e,t,n,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=q(e+(c-1)*n,t+(l-1)*n);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,u=s[h-1]-s[h+1],d=s[h-r]-s[h+r],f=Math.hypot(u,2*n,d);o.push(s[h]),a.push(u/f,2*n/f,d/f)}return{ys:o,normals:a}}function bE(){let e=document.createElement("canvas");e.width=384,e.height=768;let t=e.getContext("2d",{willReadFrequently:!0}),n=Ci(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,u){let d=Math.cos(l)*a,f=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+f),t.stroke(),!!h)for(let p=0;p<11;p++){let x=n()*.94;i(s+d*x,o+f*x,a*(.12+n()*.25)*(1.15-x*.8),l+(p%2?1:-1)*(.25+n()*.81),c*.52,h-1,u*(.8+n()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*n()),h=n()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+n()*3,2,75+75*n()+40*(1-o))}let r=new mi(e);return r.colorSpace=yi,r}var Ip=new We({uniforms:{...Kt,tree:{value:bE()}},side:Ne,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ps+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),Rp=new We({uniforms:Kt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Ps+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),_l=new fe;function Us(e,t,n){if(t===Ip){let r=[],s=[],o=[],a=[];for(let[c,h,u,d,f,p,x,g]of n){let m=Math.cos(x)*d*.5,M=-Math.sin(x)*d*.5,v=r.length/3;r.push(c-m,h,u-M,c+m,h,u+M,c+m,h+f,u+M,c-m,h+f,u-M),s.push(0,0,1,0,1,1,0,1),o.push(g,g,g,g),a.push(v,v+1,v+2,v,v+2,v+3)}e.dispose();let l=new he;for(let[c,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Ht(h,u));return l.setIndex(a),new yt(l,t)}let i=new Qn(e,t,n.length);return t===D1&&i.layers.set(1),n.forEach(([r,s,o,a,l,c,h,u],d)=>{_l.position.set(r,s,o),_l.rotation.set(0,h,0),_l.scale.set(a,l,c),_l.updateMatrix(),i.setMatrixAt(d,_l.matrix)}),i.computeBoundingSphere(),i}var D1=new jt({color:8550507,flatShading:!0,roughness:1}),SE=new Va({color:13215083}),a4=new De({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function L1({size:e,angle:t,shade:n,radius:i}){let r=new Mt;r.add(Us(new ee(.12,1.05,.88,10,1,!0).translate(0,.44,0),Rp,[[0,0,0,i,e,i,t]]),Us(new Cn(1,1).translate(0,.5,0),Ip,[0,1].map(s=>[0,0,0,e*.54,e,e,t+s*1.57,n])));for(let s of r.children)s.frustumCulled=!1;return r}function wl(e){e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),e.removeFromParent()}var bl=!1;function TE(e,t,n){let i=(bl?[32,20,12,8,4]:[64,32,20,12,6])[n],r=ze/i,s=e*ze,o=t*ze,a=new Mt,l=new he,c=[],h=[],u=[],{ys:d,normals:f}=z1(s,o,r,i);for(let v=0;v<=i;v++)for(let y=0;y<=i;y++){let T=s+y*r,S=o+v*r,w=d[v*(i+1)+y];if(c.push(T,w,S),u.push(nn(T,S)),y<i&&v<i){let C=v*(i+1)+y;h.push(C,C+i+1,C+1,C+1,C+i+1,C+i+2)}}for(let v of[y=>y,y=>i*(i+1)+y,y=>y*(i+1),y=>y*(i+1)+i])for(let y=0;y<=i;y++){let T=v(y),S=c.length/3;c.push(c[3*T],c[3*T+1]-[.55,1.8,6,21,35][n],c[3*T+2]),u.push(u[T]),f.push(f[3*T],f[3*T+1],f[3*T+2]),y&&h.push(v(y-1),S-1,T,T,S-1,S)}if(l.setAttribute("position",new Ht(c,3)),l.setAttribute("cover",new Ht(u,1)),l.setIndex(h),l.setAttribute("normal",new Ht(f,3)),a.add(new yt(l,xy)),n>2)return a;let p=[],x=[],g=[],m=[],M=Ci(e+658,t);for(let{id:v,x:y,y:T,z:S,size:w,angle:C,shade:b,planted:_,radius:A}of qs(e,t,M,n===2?250:395)){if(Qe.has(v)){n<2&&m.push([y,T,S,A*1.15,1,A*1.15,C]);continue}for(let R=0;R<2;R++)p.push([y,T,S,w*(_?.53:.54),w,w,C+R*(_?1.5:1.57),b]);n===0&&g.push([y,T,S,A,w,A,C])}if(g.length&&a.add(Us(new ee(.12,1.05,.88,10,1,!0).translate(0,.44,0),Rp,g)),m.length&&a.add(Us(new ee(.86,1.12,.98,10,1,!0).translate(0,.49,0),Rp,m),Us(new ee(.86,.86,.02,10).translate(0,.98,0),SE,m)),p.length&&a.add(Us(new Cn(1,1).translate(0,.5,0),Ip,p)),n<2){for(let v of wp(e,t,M,bl?36:140))mn.has(v.id)||x.push([v.x,v.y,v.z,v.w,v.tall,v.deep,v.turn]);x.length&&a.add(Us(new Oa(1,0),D1,x))}return a}var AE=new We({uniforms:Kt,side:Ne,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ps+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function EE({i:e,j:t,layer:n}){let i=e*12,r=t*12,s=Cp[n],o=[],a,l,c,h,u=[],d=[],f=[],p=Ci(e*2+n,t+367),x=new he;function g(M,v,y,T,S){u.push(M,v,y),d.push(...T),f.push(h,S),o.push(a,l,c)}for(let M=0;M<(bl?s.light:s.count);M++){let v=i+p()*12,y=r+p()*12,T=q(v,y),S=ql(v,y);if(T<.75||T>85||S<.19)continue;a=v,c=y,l=T-.13,h=s.radius*(.8+.2*p());let w=nn(v,y),C=(.23+p()*.58)*(.25+S),b=p()*.29+.6,_=Et(1.46-w),A=[.27*_,.29,.08],R=[(.46+.32*S)*_*b,(.53+.32*S)*b,.16+.15*S],z=p()<.15,L=p(),I=L<.4?[.86,.67,1]:L<.69?[1,.78,.18]:[1,.98,.86];for(let U=0;U<6;U++){let O=v+p()*.37-.18,B=y+p()*.37-.18,Z=C*(.35+p()*.86),H=p()*6.28,j=.018+p()*.033,rt=Math.sin(H)*j,ft=Math.cos(H)*j;if(g(O-rt,T-.12,B-ft,A,0),g(O+rt,T-.12,B+ft,A,0),g(O+ft*3,T+Z,B-rt*3,R,1),z&&U===1)for(let Ut=0;Ut<5;Ut++){let Lt=Ut*1.256,J=Lt+1.05,nt=.06;g(O+ft*3,T+Z,B-rt*3,[1,.68,.1],1),g(O+ft*3+nt*Math.cos(Lt),T+Z+.044,B-rt*3+nt*Math.sin(Lt),I,1),g(O+ft*3+nt*Math.cos(J),T+Z+.029,B-rt*3+nt*Math.sin(J),I,1)}}}for(let[M,v,y]of[["position",u,3],["root",o,3],["color",d,3],["uv",f,2]])x.setAttribute(M,new Ht(v,y));let m=new yt(x,AE);return m.layers.set(1),m.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},m}function k1(e,t=!1){bl=t,v1(bl?36:140);let n=new Map,i=P1(a=>{let l=EE(a);return e.add(l),l},wl),r="",s=[],o=(a,l,c=!1)=>{let h=Math.floor(a/96),u=Math.floor(l/96);if(r!==h+","+u){r=h+","+u,s=[];for(let f=-10;f<=10;f++)for(let p=-10;p<=10;p++){let x=Math.hypot(f,p);if(x>10.4)continue;let g=x<2?0:x<3?1:x<4.5?2:x<8?3:4,m=h+f+","+(u+p);n.get(m)?.l!==g&&s.push({i:h+f,j:u+p,key:m,l:g,d:x})}s.sort((f,p)=>p.d-f.d);for(let[f,p]of n)Math.hypot(p.i-h,p.j-u)>10.5&&(wl(p.obj),n.delete(f))}let d=performance.now();for(;s.length&&(c||performance.now()-d<5);){let f=s.pop(),p=n.get(f.key);p&&wl(p.obj),f.obj=TE(f.i,f.j,f.l),e.add(f.obj),n.set(f.key,f)}return i(a,l,c)&&!s.length};return o.touch=(a,l)=>{let c=n.get(a+","+l);c&&c.l<3&&!s.some(h=>h.key===c.key)&&s.push({...c})},o}var Ns="me",Pp=1700,CE=e=>Math.min(1,e/Pp)**2.6*Math.PI/2;function U1(e,t,{stream:n,near:i,post:r,say:s}){let o="farwater.gathered.1:"+t,a=new Map,l=new Map,c=new Map,h=new jt({color:5915185,roughness:1}),u=new jt({color:13215083,roughness:.9}),d=new jt({color:8016434,roughness:.9}),f=new jt({color:14203274,roughness:.9}),p=Tp(),x=!1,g=Sp(),m=0,M=!1;function v(){let _=new Mt,A=(R,z,L,I,U,O,B)=>{let Z=new yt(new Ve(z,L,I),R);Z.position.set(U,O,B),_.add(Z)};return A(d,.46,.56,.3,0,.28,0),A(d,.5,.16,.34,0,.58,0),A(d,.34,.24,.1,0,.2,.19),A(f,.05,.5,.36,-.13,.32,0),A(f,.05,.5,.36,.13,.32,0),_.rotation.x=-.25,e.add(_),_}function y({x:_,z:A,turn:R,r:z}){let L=new yt(new ee(z*.9,z,b1,9).rotateX(Math.PI/2),[h,u,u]),I=U=>q(_+Math.sin(R)*U,A+Math.cos(R)*U);return L.position.set(_,(I(.7)+I(-.7))/2+z*.8,A),L.rotation.order="YXZ",L.rotation.set(-Math.atan2(I(.7)-I(-.7),1.4),R,0),e.add(L),L}function T(_){p.logs=_.map(({age:R,...z})=>({...z,at:Date.now()-R}));let A=new Set(_.map(R=>R.id));for(let[R,z]of l)A.has(R)||(e.remove(z),z.geometry.dispose(),l.delete(R));for(let R of p.logs){if(l.has(R.id))continue;let z=y(R);if(l.set(R.id,z),Pp-(Date.now()-R.at)<=0||(z.visible=!1,c.has(R.tree)))continue;let[I,U]=R.tree.split(",").map(j=>j/100),O=sn(I,U,.5,!0);if(!O)continue;let B=L1(O),Z=new Mt;Z.add(B),Z.position.set(O.x,O.y+.5,O.z),B.position.y=-.5;let H=Math.atan2(R.x-O.x,R.z-O.z);c.set(R.tree,{pivot:Z,at:R.at,axis:new F(Math.cos(H),0,-Math.sin(H))}),e.add(Z)}}let S=_=>{let[A,R]=_.split(",").map(z=>z/100);n.touch(Math.floor(A/ze),Math.floor(R/ze))};function w(_,A,R,z){let L=new Set(A);for(let I of[..._.keys()])L.has(I)||(z(I),S(I));for(let I of L)_.has(I)||(R(I),S(I))}function C(_){if(!_)return;m=_.revision,g=_.pack,w(Qe,_.felled,R=>Qe.set(R,Date.now()),R=>Qe.delete(R)),w(mn,_.taken,R=>mn.add(R),R=>mn.delete(R)),p.lost=_.lost.map(R=>({...R,who:Ns})),T(_.logs);let A=new Set(p.lost.map(R=>R.id));for(let[R,z]of a)A.has(R)||(e.remove(z),z.traverse(L=>L.geometry?.dispose()),a.delete(R));for(let R of p.lost)if(!a.has(R.id)){let z=v();z.position.set(R.x,Math.max(i.floor(R.x,R.z),q(R.x,R.z)),R.z),a.set(R.id,z)}}function b(_,A){let R=[new Map(Qe),new Set(mn)],z=I1(p,Ns,A,_,Date.now());for(let I of Qe.keys())R[0].has(I)||S(I);for(let I of mn)R[1].has(I)||S(I);let L=new Map(p.logs.map(I=>[I.id,I.wood]));C(Ep(p,Ns));for(let I of p.logs)I.wood=L.get(I.id);try{localStorage.setItem(o,JSON.stringify(Ap(p)))}catch{}return z}return{start(_){if(x=!_,!x)return;try{p=Tp(JSON.parse(localStorage.getItem(o))||{}),T1(p,Date.now(),i.built)}catch{}for(let R of[...Qe.keys(),...mn])S(R);let A=new Map(p.logs.map(R=>[R.id,R.wood]));C(Ep(p,Ns));for(let R of p.logs)R.wood=A.get(R.id)},update:_=>x||C(_),async act(_,A){if(M&&_!=="drop")return;if(x)return s(_,b(_,A));let R={...A,what:_};M=!0;try{let{result:z,gathered:L}=await r(R);C(L),s(_,z)}catch{s("","Check the room connection and try again")}finally{M=!1}},within(_){let A=R1(p,Ns,_);return A?.log&&!l.get(A.log.id)?.visible?null:A},draw(_=Date.now()){let A=[];for(let[R,z]of c)if(z.pivot.quaternion.setFromAxisAngle(z.axis,CE(_-z.at)),!(_-z.at<Pp)){e.remove(z.pivot),wl(z.pivot),c.delete(R);for(let L of p.logs)L.tree===R&&(l.get(L.id).visible=!0);A.push(z.pivot.position)}return A},get pack(){return g},pay(_){if(!x||!A1(p,Ns,"wood",_))return!1;g=cr(p,Ns);try{localStorage.setItem(o,JSON.stringify(Ap(p)))}catch{}return!0},get stamp(){return c.size?"fall"+Math.floor(Date.now()/80):m},get laden(){return Eu(g)},get revision(){return m}}}var F1=2400*1e3,RE={lake:600,summit:300},O1=400,IE="sounds/first-sight.mp3",N1=e=>(Array.isArray(e)?e:[]).filter(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)).slice(-O1),PE=e=>({lake:N1(e?.lake),summit:N1(e?.summit),welcomed:e?.welcomed===!0,last:null,since:null,quiet:0}),zE=({lake:e,summit:t,welcomed:n})=>({lake:e,summit:t,welcomed:n}),DE=(e,t)=>{let n=q(e,t);if(n>1.6||n<-.4)return!1;let i=0;for(let r of[15,30,45])for(let s=0;s<8;s++)q(e+r*Math.sin(s*Math.PI/4),t+r*Math.cos(s*Math.PI/4))<-.5&&i++;return i>=7},LE=(e,t)=>{let n=q(e,t);if(n<110)return!1;for(let i of[18,45])for(let r=0;r<8;r++)if(q(e+i*Math.sin(r*Math.PI/4),t+i*Math.cos(r*Math.PI/4))>n+.5)return!1;return!0},kE=(e,t,n)=>Math.min(1/0,...e.map(i=>Math.hypot(i[0]-t,i[1]-n)));function UE(e,{x:t,z:n},{day:i,hour:r},s,o=!1){let a=e.last&&Math.hypot(t-e.last.x,n-e.last.z)<60,l="";for(let[h,u]of[["lake",DE],["summit",LE]]){if(!u(t,n))continue;let d=kE(e[h],t,n);a&&d>RE[h]&&(l||=h),d>100&&(e[h]=[...e[h],[Math.round(t),Math.round(n)]].slice(-O1))}let c=i*24+r;return a||(e.since=c),e.since??=c,e.last&&e.last.total<i*24+6&&c>=i*24+6&&c-e.last.total<1&&e.since<i*24+4&&(l||="sunrise"),e.last={x:t,z:n,total:c},!l||o||s<e.quiet?"":(e.quiet=s+F1,l)}function B1({storage:e,key:t,loud:n}){let i=null;try{i=JSON.parse(e.getItem(t))}catch{}let r=PE(i),s=null,o=null,a=0;function l(u){if(!o)return;let{gain:d,source:f}=o,p=s.currentTime;o=null,d.gain.cancelScheduledValues(p),d.gain.setTargetAtTime(0,p,u/4),f.stop(p+u)}async function c(){let u=o={};try{let d=await fetch(IE);if(!d.ok)throw Error();let f=await s.decodeAudioData(await d.arrayBuffer());if(o!==u)return;let p=s.createBufferSource(),x=s.createGain();p.buffer=f,x.gain.value=n(),p.connect(x).connect(s.destination),p.onended=()=>o?.source===p&&(o=null),p.start(),Object.assign(u,{source:p,gain:x})}catch{o===u&&(o=null)}}let h=()=>{try{e.setItem(t,JSON.stringify(zE(r)))}catch{}};return{listen:u=>s=u,welcome(){r.welcomed||!n()||(r.welcomed=!0,r.quiet=Date.now()+F1,h(),c())},toggle(){return o?(o.source?l(1.5):o=null,!1):s?.state!=="running"?!1:(c(),!0)},get playing(){return!!o?.source},draw(u,d,f,{hush:p=!1,away:x=!1}={}){if(o?.source?p?l(3):o.gain.gain.setTargetAtTime(n(),s.currentTime,.2):o&&p&&(o=null),f<a||x)return;a=f+1;let g=r.lake.length+r.summit.length,m=s?.state==="running"&&n()>0;UE(r,u,d,Date.now(),p||!m||!!o)&&c(),r.lake.length+r.summit.length!==g&&h()}}}var Sl=e=>String(e).padStart(2,"0");function V1(e,t,n=new Date){let i=String(e||"Farwater").replace(/[^\p{L}\p{N} '-]/gu," ").replace(/\s+/g," ").trim().slice(0,40)||"Farwater";return`${`${n.getFullYear()}-${Sl(n.getMonth()+1)}-${Sl(n.getDate())} ${Sl(n.getHours())}.${Sl(n.getMinutes())}.${Sl(n.getSeconds())}`} ${i} (${Math.round(t.x)}, ${Math.round(t.z)}).png`}function G1(e,t,n){e.toBlob(i=>{if(!i)return n(!1);let r=document.createElement("a"),s=URL.createObjectURL(i);r.href=s,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e4),n(!0)},"image/png")}var H1=e=>Object.assign(e,{thirst:100,flask:4});function zp(e){let t=e.flask??4;return e.under?"Not down here":t<1?"Your canteen is empty \xB7 Fill it at any water":e.thirst>92?"You\u2019re not thirsty yet":(e.flask=t-1,e.thirst=Math.min(100,e.thirst+30),e.flask?`You drink from your canteen \xB7 ${e.flask} left`:"You drink the last of your canteen")}function W1({text:e,maker:t,made:n}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let p=6;p<448;p+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(p*1.7))})`,o.fillRect(0,p,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let p of e.split(" ")){let x=(a.at(-1)+" "+p).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(p)}if(a.length*l*1.18<338&&a.every(p=>o.measureText(p).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((p,x)=>o.fillText(p,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(n).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new mi(s);h.colorSpace=Mn,h.anisotropy=8;let u=new jt({map:h,roughness:.9}),d=new Cn(1.5,.875),f=new Mt;for(let p of[0,1]){let x=new yt(d,u);x.position.set(0,1.42,p?-.056:.056),x.rotation.y=p*Math.PI,f.add(x)}return f.dispose=()=>{h.dispose(),u.dispose(),d.dispose()},f}var Dp=new Ve,NE=Ci(49,22),X1=new Uint8Array(16384*4);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=213+14*Math.sin(e*2.4+1.3*Math.sin(t*Math.PI/64+e*.09))+NE()*27;X1.set([n,n,n,255],4*(t+128*e))}var Al=new Ui(X1,128,128);Al.magFilter=rn;Al.minFilter=$a;Al.generateMipmaps=!0;Al.needsUpdate=!0;var FE=new jt({map:Al,roughness:.86}),q1=e=>new De({color:e?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),Y1=q1(!0),Z1=q1(!1),ii=6632735,gn=10048557,_i=3421233,Fs=12879691,Tl=new fe,OE=new jt({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Ne,depthWrite:!1}),Lp=(e,t)=>(e.position.set(t.x,t.y,t.z),e.rotation.y=-t.side*Math.PI/2,e);function BE(e,t,n){let i=new yt(Dp,t?n?Y1:Z1:OE),r=Lp(new Mt,e);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function kp(e,t=!1,n=!0){if(e.kind==="glass")return BE(e,t,n);let i=[],r=Ci(e.x+11,e.z+13);function s(l,c,h,u,d,f,p=gn,x=0){i.push({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x})}let o=()=>new _t([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(e.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,ii),s(l*1.39,-.23,0,.19,.24,2.59,ii);for(let c of[-1,1]){let h=l*1.21,u=c*1.21,d=-e.side*Math.PI/2,f=Math.cos(d),p=Math.sin(d),x=Math.max(.37,e.y-q(e.x+h*f+u*p,e.z+u*f-h*p)+.4);s(h,-.1-x/2,u,.235,x,.235,gn),s(h,-.39,u,.258,.088,.258,_i),s(h,-.004,u,.075,.014,.075,_i),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,ii,-l*.8)}}}else if(e.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,ii,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?ii:gn,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(e.kind==="sign")s(0,.82,0,.13,2.2,.075,ii),s(0,1.42,0,1.62,.98,.1,gn),s(0,1.95,0,1.78,.075,.2,Fs),s(0,.06,0,.2,.16,.16,_i);else if(e.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,ii),s(1.16*l,2.47,1.39*c,.79,.105,.118,gn,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,Fs,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,ii),s(0,3.18,l*1.39,.12,.8,.12,gn),s(l*1.39,2.8,0,.17,.2,2.96,ii),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,Fs)}s(0,3.698,0,.18,.12,3,_i)}else if(e.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,gn),s(0,3.2,-1.5,.12,.62,.12,gn);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,Fs,-.5*l);s(0,3.6,-1.56,.2,.24,.08,ii)}else if(e.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,gn),s(.69,1.93,l*.045,1.3,.15,.035,gn),s(.69,1.115,l*.043,1.86,.13,.03,gn,.88),s(.27,.3,l*.067,.56,.05,.014,_i),s(.27,1.93,l*.067,.56,.05,.014,_i),s(1.26,1.06,l*.062,.07,.24,.03,_i),s(1.26,1.06,l*.1,.04,.15,.05,Fs)}else{let c=e.kind==="rail",h=e.kind==="doorway",u=e.kind==="window",d=c?1:2.82;for(let f of[-1,1])s(f*1.416,d*.5,-1.5,.17,d,.17,ii),s(f*1.416,.145,-1.5,.185,.23,.185,_i);if(s(0,d-.065,-1.5,3,.13,.205,Fs),c){s(0,.21,-1.5,2.83,.115,.105,gn);for(let f of[-1,1])s(0,.57,-1.5+f*.035,2.76,.081,.065,gn,.245*f);s(1.416,1.06,-1.5,.29,.12,.29,_i),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,_i);for(let f of[-1,1])for(let p of[-1,1])s(1.416+f*.1,1.255,-1.5+p*.1,.022,.28,.022,_i)}else{for(let f=0;f<12;f++){let p=.1125+f*.225;if(h&&f<10||u&&f>=4&&f<10){let x=h?.7:.99;for(let g of[-1,1])s(g*(1.335+x)/2,p,-1.5,1.335-x,.217,.1,o())}else s(0,p,-1.5,2.67,.217,.1,o())}if(u||h){let f=h?0:.9,p=h?.7:.99;for(let x of[-1,1])s(x*(p+.035),(2.25+f)/2,-1.5,.1,2.25-f,.185,ii);s(0,2.29,-1.5,2*p+.25,.14,.2,gn),u&&(s(0,.9,-1.5,2.31,.12,.3,Fs),s(0,1.55,-1.5,.058,1.32,.07,gn),s(0,1.92,-1.5,2,.052,.068,gn))}}}let a=new Qn(Dp,t?n?Y1:Z1:FE,i.length);if(i.forEach(({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x},g)=>{Tl.position.set(l,c,h),Tl.rotation.set(0,0,x),Tl.scale.set(u,d,f),Tl.updateMatrix(),a.setMatrixAt(g,Tl.matrix),t||a.setColorAt(g,new _t(p))}),!t&&e.kind==="rail"){let l=new yt(Dp,GE);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),gl(a,1.416,1.255,-1.5,2.6),Xo(a,1.416,1.6,-1.5,3.5)}if(!t&&e.kind==="sign"){let l=W1(e);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),e.kind==="door"?VE(a,e):Lp(a,e)}function VE(e,t){let n=Lp(new Mt,t),i=s=>-(s||0)*1.75,r=i(t.open);return e.position.set(-.69,0,-1.5),e.rotation.y=r,n.add(e),n.hang=s=>{let o=r!==i(s);return r=i(s),o},n.turn=s=>{let o=r-e.rotation.y;e.rotation.y=Math.abs(o)<.004?r:e.rotation.y+o*(1-Math.exp(-s*7))},n.dispose=()=>e.dispose(),n}var GE=new De({color:16766846});var $1="welcome",HE=Date.parse("2026-12-22T21:50:00-07:00"),WE=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:HE,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],XE=WE.reduce((e,t)=>{let{piece:n,error:i}=ul(e,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...e,{...t,...n,owner:$1,id:"welcome-"+t.kind}]},[]);function J1(e){let t=(a,l,c)=>e.some(h=>(!a||h.kind===a)&&h.x===l&&h.z===c),n=!t(null,0,-9),i=!t("sign",0,-6),r=!e.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=XE.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:n),o=In(e,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...e]}var Up=e=>e.filter(t=>t.owner!==$1);var Le=e=>document.getElementById(e),Cu="1234567890-=",Np=or.length,qE=[...nu,"Log raft"],YE=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26","M4 12h24v4H4Z M4 16h24v4H4Z M4 20h24v4H4Z M9 10v16M23 10v16M20 4 26 10"];function j1(e,t,n,i,r,s=()=>{},o=()=>0,a=null){let l="farwater.structures.1",c="farwater.builder.1:"+n,h=localStorage.getItem(c);h||(h=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(c,h));let u=[],d=[],f=null,p="loading",x=!1,g=!1,m=0,M=0,v=!1,y=!1,T,S="",w=0,C=new Map,b=()=>J1(JSON.parse(localStorage.getItem(l)||"[]"));function _(H){if(H){f=H.revision,u=H.pieces,d=Fd(u);for(let[j,rt]of C)u.some(ft=>ft.id===j)||(e.remove(rt),rt.dispose(),C.delete(j));for(let j of u)if(C.has(j.id))C.get(j.id).hang?.(j.open)&&s(j);else{let rt=kp(j);e.add(rt),C.set(j.id,rt)}w++,S=""}}function A(){_({pieces:Px(b(),h)})}window.addEventListener("storage",H=>{p==="local"&&H.key===l&&A()});function R(){let H=or[m]==="sign"?{text:Le("words").value}:{};return{...Sx(t,v),kind:or[m],side:M,...H}}function z(){a?.preview(!1),T&&(e.remove(T),T.dispose(),T=null),S="",w++}function L(){let H=["raft",Math.round(t.x*4),Math.round(t.z*4),Math.round(t.yaw*20),x].join(":");if(S===H)return;z(),S=H;let j=a.preview(!0);Le("buildHint").textContent=j?`F builds her \xB7 ${a.cost} wood \xB7 You have ${a.wood()}`:"Face the water, close to the edge",Le("buildHint").classList.toggle("blocked",!j||a.wood()<a.cost),Le("buildInfo").textContent="Holds three, and a dog",Le("words").hidden=!0,Le("takeDown").setAttribute("aria-pressed",!1);for(let[rt,ft]of Array.from(Le("cuts").children).entries())ft.setAttribute("aria-pressed",rt===m)}function I(){if(!g)return;if(m===Np&&!y)return L();let H=y&&Nd(u,t,o()),{piece:j,error:rt}=y?{piece:H,error:"x"}:ul(u,R(),t,i()),ft=[j?.x,j?.z,M,m,rt,v,x,p,y&&(H?.id??"none")].join(":");if(S!==ft){z(),S=ft,j&&!/already here|Edge occupied/.test(rt||"")&&(T=kp(j,!0,!rt),e.add(T)),Le("buildHint").textContent=x?"Saving\u2026":y?H?"F takes down this "+nu[or.indexOf(H.kind)].toLowerCase():"Look at something you built":rt||"Ready to place",Le("buildHint").classList.toggle("blocked",!!rt),Le("buildInfo").textContent=(v?"At feet":"Ahead")+"   /   "+wx[M]+"   /   "+u.length+" of "+Ld,Le("words").hidden=y||or[m]!=="sign",Le("takeDown").setAttribute("aria-pressed",y);for(let[Ut,Lt]of Array.from(Le("cuts").children).entries())Lt.setAttribute("aria-pressed",!y&&Ut===m)}}function U(H=!g){g=H,Le("ui").hidden=!1,Le("ui").classList.toggle("building",g),Le("workshop").hidden=!g,y=!1,g?I():z()}async function O(H=!1){if(!g||x)return;if(m===Np&&!y&&!H)return a.build();if(p==="loading")return r("Connecting to the world\u2026",2);let j=H?{undo:!0,undoId:u.findLast(rt=>rt.mine)?.id}:y?{remove:Nd(u,t,o())?.id}:R();if(!(y&&!H&&!j.remove)){x=!0;try{let rt;if(p==="host"){let ft=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:h,command:j})});if(!ft.ok)throw Error();rt=await ft.json(),_(rt.site)}else{let ft=()=>{let Ut=Ix(b(),j,t,i(),h);return Ut.list&&localStorage.setItem(l,JSON.stringify(Up(Ut.list))),A(),Ut};rt=navigator.locks?await navigator.locks.request(l,ft):ft()}r(rt.error||rt.result,1.6),!H&&!y&&!rt.error&&(Le("words").value="")}catch{r(p==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{x=!1,I()}}}async function B({id:H}){try{let j;if(p==="host"){let rt=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:h,door:H})});if(!rt.ok)throw Error();let ft=await rt.json();_(ft.site),j=ft.result}else{let rt=()=>{let ft=Rx(b(),t,i(),H);return ft.list&&localStorage.setItem(l,JSON.stringify(Up(ft.list))),A(),ft.error??ft.result};j=navigator.locks?await navigator.locks.request(l,rt):rt()}r(j,1.2)}catch{r("Check the room connection and try again",2)}}function Z(H){if(H==="b")return U(),!0;if(!g)return!1;if(H==="escape")return U(!1),!1;if(H==="x")y=!y;else if(H==="r")M=(M+1)%4;else if(H==="q")v=!v;else if(H==="f")!y&&or[m]==="sign"&&!Le("words").value?.trim()?Le("words").focus?.():O();else if(H==="z")O(!0);else if(H.length===1&&Cu.includes(H)&&(a||H!=="="))m=Cu.indexOf(H),y=!1;else return!1;return I(),!0}Le("buildButton").onclick=()=>U(),Le("words").onkeydown=H=>{H.stopPropagation(),!(H.key!=="Enter"&&H.key!=="Escape")&&(H.preventDefault(),Le("words").blur(),H.key==="Enter"&&O())},qE.forEach((H,j)=>{if(j===Np&&!a)return;let rt=document.createElement("button");rt.innerHTML="<b>"+Cu[j]+'</b><svg viewBox="0 0 32 32"><path d="'+YE[j]+'"/></svg>'+H,rt.onclick=()=>Z(Cu[j]),Le("cuts").append(rt)});for(let H of Le("workshop").querySelectorAll("[data-key]"))H.onclick=()=>Z(H.dataset.key);return{draw:I,useDoor:B,door:()=>Ud(u,t,!0),turn:H=>{for(let j of C.values())j.turn?.(H)},keyDown:Z,close:()=>U(!1),builder:h,start(H){p=H?"host":"local",H||A()},update(H){x||_(H)},get revision(){return f},get stamp(){return w},get walls(){return d},get pieces(){return u},floor:(H,j)=>Tx(u,H,j),onDeck:(H,j)=>In(u,H,j),fits:H=>!u.some(j=>j.kind==="deck"&&cl(j,H))}}function K1(e,t,n,i,r){let s="farwater.wildlife.1:"+n,o=new Map,a=null,l=[],c=0,h=0,u=dn();function d(g,m=performance.now()){g&&u.feed(g,m)}function f(g){if(g)return;let m=[];try{m=JSON.parse(localStorage.getItem(s))||[]}catch{}a=ex({known:m,hour:r()})}async function p(g){if(a)return ix(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:g})})).ok}catch{return!1}}function x(g,m){if(a&&(a.walls=i(),nx(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],g,r()),u.feed(sx(a),performance.now()-a.left*1e3),m-c>5)){c=m;try{localStorage.setItem(s,JSON.stringify(rx(a)))}catch{}}let M=!1;l=u.list();for(let v of l){let y=o.get(v.id);y||(y=Tu(v),y.position.set(v.x,v.y,v.z),y.rotation.y=v.yaw,o.set(v.id,y),e.add(y)),y.position.x=v.x,y.position.z=v.z,y.position.y=q(y.position.x,y.position.z);let T=Math.atan2(Math.sin(v.yaw-y.rotation.y),Math.cos(v.yaw-y.rotation.y));y.rotation.y+=Et(T,-1,1)*(1-Math.exp(-g*5));let S=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=S<280,M||=S<120,y.visible&&y.pose(v,g,m)}h=M?Math.floor(m*4):0}return{deer:()=>a?.deer??[],update:d,start:f,draw:x,forget:p,get stamp(){return h}}}var Ru={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},Fp=2400*1e3,Op=1.9,Jo=56,ZE=(()=>{let e=[];for(let t=-20;t<300;t++){let n=Ei(t)-Ei(t-1),i=Ei(t+1)-Ei(t);n*i<0&&e.push({z:t,side:n>0?-1:1})}return e})(),$E=(e,t)=>{let n=q(e,t);return n>.75&&n<80&&!sn(e,t,.55,!0)&&vr.every(i=>Math.hypot(i[1]-e,i[2]-t)>4)&&Mr(e,t).every(i=>Math.hypot(i.x-e,i.z-t)>2.5)};function El(e,t,n,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=St(e*31+a,71)*Math.PI*2,c=Math.sqrt(St(e*17+a,137))*s,h=n+Math.sin(l)*c,u=i+Math.cos(l)*c;!$E(h,u)||o.some(d=>Math.hypot(d.x-h,d.z-u)<.9)||o.push({id:`${t}:${e}:${a}`,kind:t,x:h,z:u,y:q(h,u),turn:l,size:.8+.45*St(a,e)})}return o}var JE=ZE.map(({z:e,side:t},n)=>{let i=Ei(e);for(;Math.abs(i-Ei(e))<40&&q(i,e)<1.3;)i+=t*.5;return El(9e5+n,"berries",i+t*2.5,e,9,4.5)}),$o=new Map;function jE(e,t){let n=e+","+t;if($o.has(n))return $o.get(n);let i=(e&1023)<<10|t&1023,r=(e+.2+.6*St(e,t+4001))*Jo,s=(t+.2+.6*St(e+4001,t))*Jo,o=St(e+77,t+991),a=nn(r,s),l=q(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=El(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=El(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=El(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=El(i,o<.15?"root":"berries",r,s,5,4.5))),$o.size>400&&$o.delete($o.keys().next().value),$o.set(n,c),c}function Bp(e,t,n){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-e,o.z-t);a<=n&&i.push({...o,d:a})}};for(let s of JE)r(s);for(let s=Math.floor((e-n-6)/Jo);s<=Math.floor((e+n+6)/Jo);s++)for(let o=Math.floor((t-n-6)/Jo);o<=Math.floor((t+n+6)/Jo);o++)r(jE(s,o));return i.sort((s,o)=>s.d-o.d)}function Iu(e,t){for(let[n,i]of e)t-i>=Fp&&e.delete(n);return e}var Vp=(e,t,n,i,r)=>(Iu(e,r),Bp(t,n,i).filter(s=>!e.has(s.id)));function Q1(e,t,n,i,r){let s=Vp(e,t,n,Op,i).find(o=>!r||o.id===r);return s?(e.set(s.id,i),s):null}var KE=new jt({vertexColors:!0,roughness:.9,side:Ne});function iv(e,t){let n=new _t(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ue(i,3)),e}var Pu=(e,t,n,i,r,s=r,o=r)=>iv(new us(1,r>.03?1:0),e).scale(r,s,o).translate(t,n,i),zu=(e,t,n,i,r,s=0)=>iv(new ee(r*.7,r,i,6),e).toNonIndexed().rotateZ(s).translate(t,i/2,n),jo=e=>[Math.sin(e*2.4),Math.cos(e*2.4)];function rv(e,t,n,i,r,s){let o=[],a=[],l=[],c=new _t(r),h=new _t(s),u=new _t,d=new F,f=new F,p=new F,x=new F;for(let m=0;m<e;m++){let M=(m+.5)/e,[v,y]=jo(m),T=Math.sqrt(1-(1-M)**2)*t*(.72+.4*Math.abs(Math.sin(m*7.3))),S=n*(1-M*.86)*(.8+.3*Math.abs(Math.sin(m*3.7)));x.set(v*T,S,y*T),f.set(v+.5*Math.sin(m*5.1),.35+.6*Math.sin(m*1.9),y+.5*Math.cos(m*4.3)).normalize(),p.set(-f.z,.25*Math.sin(m),f.x).normalize(),d.crossVectors(p,f).normalize();let w=i*(.8+.45*Math.abs(Math.sin(m*2.9))),C=w*.36,b=x.clone().addScaledVector(f,w),_=x.clone().addScaledVector(f,w*.45).addScaledVector(p,C).addScaledVector(d,C*.35),A=x.clone().addScaledVector(f,w*.45).addScaledVector(p,-C).addScaledVector(d,C*.35);u.copy(c).lerp(h,Math.min(1,S/n*.75+.35*Math.abs(Math.sin(m*11.7))));let R=new F(v*.55,1,y*.55).normalize();for(let z of[x,A,b,x,b,_])o.push(z.x,z.y,z.z),a.push(R.x,R.y,R.z),l.push(u.r,u.g,u.b)}let g=new he;return g.setAttribute("position",new Ht(o,3)),g.setAttribute("normal",new Ht(a,3)),g.setAttribute("uv",new Ht(new Float32Array(o.length/3*2),2)),g.setAttribute("color",new Ht(l,3)),g}function tv(e){let t=[rv(150,.42,.46,.115,3099170,8822858)];for(let n=0;n<7;n++){let[i,r]=jo(n);t.push(zu(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(e)for(let n=0;n<26;n++){let[i,r]=jo(n*1.7+.3),s=(n+.5)/26,o=.14+.31*Math.sqrt(s);t.push(Pu([3811939,4930173,2892624,8007509][n%4],i*o,.43-.27*s,r*o,.021))}return bn(t)}function ev(e){let t=[];for(let[n,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(zu(15326400,n,i,e?r:.03,.026)),e&&t.push(Pu(14260789,n,r,i,.075,.042),Pu(15779960,n,r-.012,i,.06,.03));return bn(t)}function nv(e){let t=[];for(let n=0;n<6;n++){let[i,r]=jo(n);e&&t.push(zu(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(rv(e?46:14,.24,e?.2:.07,.12,5074485,10139752)),e)for(let n=0;n<4;n++){let[i,r]=jo(n);t.push(zu(8362583,i*.06,r*.06,.34+.05*n,.012));for(let s=0;s<5;s++){let[o,a]=jo(s);t.push(Pu(15851658,i*.06+o*.05,.35+.05*n,r*.06+a*.05,.026,.016))}}return bn(t)}var QE={berries:[tv(!1),tv(!0)],mushroom:[ev(!1),ev(!0)],root:[nv(!1),nv(!0)]},Cl=new fe;function sv(e,t=85){let n=new Map,i="",r=0;for(let[s,o]of Object.entries(QE))o.forEach((a,l)=>{let c=new Qn(a,KE,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),e.add(c),n.set(s+l,c)});return{draw(s,o,a,l){Iu(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of n.values())h.count=0;for(let h of Bp(s,o,t)){let u=n.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(Cl.position.set(h.x,h.y-.02,h.z),Cl.rotation.set(0,h.turn,0),Cl.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),Cl.updateMatrix(),u.setMatrixAt(u.count++,Cl.matrix))}for(let h of n.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function ov(e){let t="farwater.picked.1:"+e,n=new Map,i=!1;return{picked:n,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<Fp&&n.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Iu(n,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of n.keys())r.includes(s)||n.delete(s);for(let s of r)n.has(s)||n.set(s,Date.now())}},get solo(){return i}}}var av=new Cn(1.6,1.7).translate(0,.85,0),t3=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function e3(e,t,n=1){return new We({uniforms:{...Kt,heat:e,seed:{value:t},size:{value:n}},transparent:!0,depthWrite:!1,blending:kr,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${t3}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Ps+`uniform float heat,seed;varying vec2 v;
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
 }`})}function n3(e,t=1){let n=t<1?9:34,i=new he,r=new Float32Array(n*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new ue(r,3));let s=new We({uniforms:{time:Kt.time,heat:e,size:{value:t}},transparent:!0,depthWrite:!1,blending:kr,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new ka(i,s);return o.frustumCulled=!1,o}function lv(e){let t=new Map,n=[0,1].map(()=>{let l=new ps(16747325,0,20,1.6);return e.add(l),l}),i=null,r=()=>1;function s(l,c=1){let h={value:0},u=new Mt;u.position.set(l.x,l.y+.1,l.z);for(let p=0;p<2;p++){let x=new yt(av,e3(h,.37+p*.41,c));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),u.add(x)}u.add(n3(h,c));let d=ml(16747066),f=new En(d);return f.position.y=.6,f.scale.setScalar(6.5),f.renderOrder=3,u.add(f),Xo(u,0,1.4,0,10,()=>h.value*Math.max(Kt.night.value,Kt.dusk.value*.8),2.6),e.add(u),{group:u,heat:h,mat:d,a:l}}function o(l){let c=s({id:l,x:0,y:0,z:0},.27),h=new yt(new ee(.02,.026,.62,7),new jt({color:5977633,roughness:.9}));return c.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,c.group.add(h),Object.assign(c,{torch:!0})}function a(l){let c=t.get(l);e.remove(c.group),c.group.traverse(h=>{h.geometry!==av&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(l)}return{listen(l,c=()=>1){i??=R0(l),r=c},draw(l,c,h,u,d,f=[]){let p=new Set;for(let M of Yr(l)){let v=qr(c.get(M.id),u);if(v<=0)continue;p.add(M.id),t.has(M.id)||t.set(M.id,s(M));let y=t.get(M.id);y.heat.value+=(v-y.heat.value)*.04,y.far=Math.hypot(M.x-h.x,M.z-h.z),y.reach=Ho(c.get(M.id),u),y.flicker=y.heat.value*(.86+.09*Math.sin(d*9.1+M.x)+.07*Math.sin(d*15.7+M.z)+.05*Math.sin(d*27.3));let T=Math.max(Kt.night.value,Kt.dusk.value*.8,.16);y.mat.opacity=.42*y.flicker*T}for(let M of f){if(M.light!=="torch")continue;let v="torch:"+M.id,y=du(M,1.5);p.add(v),t.has(v)||t.set(v,o(v));let T=t.get(v),S=M.lightUntil?lp(M.lightUntil,u):1;T.heat.value=S,Object.assign(T.a,{x:y.x,y:y.y-.45,z:y.z}),T.group.position.set(y.x,y.y,y.z),T.far=Math.hypot(y.x-h.x,y.z-h.z),T.reach=6+7*S,T.flicker=.62*S*(.84+.1*Math.sin(d*11.3+y.x*.1)+.09*Math.sin(d*19.1)+.06*Math.sin(d*31.7)),T.mat.opacity=.3*T.flicker*Math.max(Kt.night.value,Kt.dusk.value*.8,.16)}for(let M of[...t.keys()])p.has(M)||a(M);let x=[...t.values()].sort((M,v)=>M.far-v.far),g=Math.max(Kt.night.value,Kt.dusk.value*.8,.12);Kt.fires.value.forEach((M,v)=>{let y=x[v];y?(M.set(y.a.x,y.a.y+.55,y.a.z,y.flicker*g),Kt.reaches.value[v]=y.reach):M.set(0,-999,0,0)}),n.forEach((M,v)=>{let y=x[v];M.intensity=y?17*y.flicker*g:0,y&&(M.position.set(y.a.x,y.a.y+.85,y.a.z),M.distance=y.reach+1)});let m=x[0];return i&&Zs(i,h,m&&{x:m.a.x,y:m.a.y,z:m.a.z},m?Math.min(1,m.heat.value*1.2)*r():0),x.length?Math.floor(d*12):0}}}var Gp="farwater.preferences.1",Rl={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",music:"Music",voices:"Friends\u2019 voices"},i3={wind:25,streams:25,hearth:25,music:60},ri=(e,t)=>(e.sound.all*e.sound[t]/1e4)**1.6;function Du(e={},t=!0){let n=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:n(e?.fov,45,100,62),sensitivity:n(e?.sensitivity,20,250,100),resolution:n(e?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(Rl).map(i=>[i,n(e?.sound?.[i],0,150,i3[i]??100)])),invert:e?.invert===!0,asked:e?.asked===!0,gentle:!(e?.asked===!0&&e?.gentle===!1),hardy:e?.hardy===!0,high:typeof e?.high=="boolean"?e.high:t}}function cv(e,t,n){let i=n.sensitivity/100;return[-e*.005*i,t*.004*i*(n.invert?1:-1)]}function hv(e,t,n,i,r){let s=r.high&&!i?Math.min(2560/e,Math.sqrt(3686400/(e*t))):(r.high?1640:i?808:980)/e;return Math.min(n,s,r.high?2:1)*(r.resolution/100)}function uv(e,t,n){let i=e.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===e&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{e.requestPointerLock?.()?.catch(()=>{})}catch{}n("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==e?(s&&n("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===e||c.target===e)&&t(c.movementX,c.movementY)}),e.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(e.setPointerCapture(c.pointerId),o=c)}),e.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),e.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function fv(e){let t=e.x-2.5*Math.sin(e.yaw),n=e.z-2.5*Math.cos(e.yaw),i=q(t,n),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(q(t+1.6*Math.cos(s*.785),n+1.6*Math.sin(s*.785))-i));return i<.67||q(e.x,e.z)<.4||r>.58?null:zo(t,n,e.yaw)?{x:t,z:n,yaw:e.yaw}:null}function dv(e){return e?Zg({x:e.x+Math.sin(e.yaw)*2.5,z:e.z+Math.cos(e.yaw)*2.5,yaw:e.yaw}):{x:0,z:0,yaw:0}}function pv(e,t){if(M0(e,t))return!0;for(let n=0;n<6;n++)if(q(e+Math.sin(n*1.047)*2,t+Math.cos(n*1.047)*2)<.08)return!0;return!1}function mv(e,t=[],n=[]){if(e.swimming||e.airborne)return null;let i={x:e.x,z:e.z,sit:e.yaw,against:!1},r=Wo(t,e.x,e.z,3.4);if(r){let d=e.x-r.x,f=e.z-r.z||(e.x===r.x?1:0),p=Math.hypot(d,f),x=Et(p,1.55,2.2),g=r.x+d/p*x,m=r.z+f/p*x;if(In(t,g,m)||q(g,m)>.1)return{x:g,z:m,sit:Math.atan2(d,f),against:!1,fire:!0}}if(In(t,e.x,e.z))return i;if(q(e.x,e.z)<.1)return null;let s=sn(e.x,e.z);if(!s)return i;let o=e.x-s.x,a=e.z-s.z,l=Math.hypot(o,a)||1,c=s.radius+.46,h=s.x+o/l*c,u=s.z+a/l*c;return q(h,u)<.1||In(t,h,u)||!qg(e.x,e.z,h-e.x,u-e.z,n)?i:{x:h,z:u,sit:Math.atan2(-o,-a),against:!0}}var r3=.05;function gv(e,t,n){return Number.isFinite(e.sit)&&(t*=r3),e.thirst-=t*(n?.094:.04),e.hunger-=t*(n?.069:.032),e.thirst=Math.max(0,e.thirst),e.hunger=Math.max(0,e.hunger),e.thirst<=0||e.hunger<=0}var Hp=new Map;function Bs(e,t,n,i,r,s){Hp.has(n)||Hp.set(n,new jt({color:n,roughness:.87}));let o=new yt(t,Hp.get(n));return o.position.set(i,r,s),e.add(o),o}function Dn(e,t,n,i,r,s,o,a){let l=Bs(e,new Xe(1,16,12),t,n,i,r);return l.scale.set(s,o,a),l}function si(e,t,n,i,r,s,o,a){return Bs(e,new Ve(s,o,a),t,n,i,r)}function Lu(e,t,n,i,r){let s=new F(...n),o=new F(...i),a=Bs(e,new ee(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new F(0,1,0),o.sub(s).normalize()),a}function Wp(e,t){let n=new yt(new ir(t,30),new De({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.038,e.add(n),n}var Os=4795425,Il=1911346,s3=15054711;function Xp(e=13065509){let t=new Mt,n=new Mt,i=[],r=[];t.add(n);let s=Wp(t,.36);Dn(n,e,0,1.13,0,.278,.42,.19),Dn(n,e,0,1.39,.06,.26,.134,.204),Dn(n,11630933,0,1.59,-.035,.15,.195,.145),Dn(n,Os,0,1.61,.007,.16,.183,.151),Dn(n,Il,0,1.71,0,.178,.149,.169),Bs(n,new ee(.18,.18,.073,22),2900041,0,1.676,0),Dn(n,9322537,0,1.428,0,.191,.075,.174);for(let l of[-1,1]){let c=new Mt,h=new Mt;c.position.set(.122*l,.88,0),h.position.set(.261*l,1.34,0),n.add(h,c),i.push(c),r.push(h),Dn(c,Il,0,-.192,0,.122,.299,.133),Dn(c,Il,0,-.568,0,.094,.263,.103),Dn(c,Os,0,-.759,0,.104,.128,.122),Dn(c,3745566,0,-.797,-.054,.107,.081,.17),si(c,1383200,0,-.85,-.045,.19,.038,.275),Dn(h,e,.043*l,-.247,0,.105,.334,.117),Dn(h,Il,.046*l,-.573,-.012,.071,.121,.081),Dn(n,Os,.17*l,1.34,0,.05,.118,.205)}si(n,5065012,0,1.16,.218,.397,.473,.22),Dn(n,7827792,0,1.353,.24,.222,.104,.149),si(n,7496770,0,1.096,.335,.32,.207,.084);let o=Bs(n,new ee(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let l of[-1,1]){si(n,Os,l*.115,1.205,.38,.036,.316,.019),si(n,s3,l*.115,1.226,.393,.05,.042,.014);let c=Bs(n,new ee(.078,.078,.034,16),Os,l*.141,.938,.239);c.rotation.z=Math.PI/2}t.stride=(l,c,h={},u=0)=>{a(l,c,h,u),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(l,c,h,u)=>{let d=h.swimming,f=h.crouch||0;if(s.visible=!d&&!h.airborne,Number.isFinite(h.sit)){n.scale.y=1,n.rotation.set(.1,0,0),n.position.y=-.71+.006*Math.sin(u*1.6),i.forEach((p,x)=>{p.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(n.scale.y=1-.31*f,n.rotation.x=d?-.78*c:h.airborne?-.15:-.21*f,d){let p=u*4.8;n.position.y=(1-Math.cos(n.rotation.x))*1.54+.03*Math.sin(p),n.rotation.z=.11*Math.cos(p),i.forEach((x,g)=>{let m=p+g*Math.PI;x.rotation.x=.32*Math.sin(m*1.5),r[g].rotation.x=1.5+1.28*Math.sin(m),r[g].rotation.z=(g?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(p=>p.rotation.z=0),h.airborne){n.position.y=.04,n.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((p,x)=>{p.rotation.x=c*(x?1:-1)*.51*Math.sin(l),r[x].rotation.x=-p.rotation.x*.8}),n.position.y=.042*c*Math.abs(Math.sin(l)),n.rotation.z=.021*Math.sin(l*.58)};return t}function qp(){let e=new Mt;Wp(e,1.22);let t=13926950,n=16243360;for(let r of[-1,1]){let s=si(e,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),zy(s.material);for(let o of[-1,1])Lu(e,Os,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Lu(e,n,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Lu(e,Il,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new he;s.setAttribute("position",new Ht([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=Bs(e,s,r===1?4666409:9785383,0,0,0);o.material.side=Ne}si(e,16767875,1.39,.21,1.49,.157,.29,.157);let i=new ps(16751160,2,3);return i.position.set(1.4,.46,1.5),e.add(i),gl(e,1.39,.3,1.49,1.5),gl(e,0,.9,0,5),Xo(e,0,2.2,0,7),e}function xv(){let e=new Mt;Wp(e,.49),si(e,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])si(e,16044692,.24*t,.278,0,.072,.55,.64);return Lu(e,Os,[.25,0,0],[.25,1.62,0],.018),si(e,16741947,.46,1.47,0,.42,.24,.02),si(e,16773327,.465,1.47,0,.135,.038,.024),si(e,16773327,.465,1.47,0,.038,.135,.024),e}function yv({box:e,log:t,form:n,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),e.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),e.classList.remove("open"),t.scrollTop=t.scrollHeight)}n.onsubmit=d=>{d.preventDefault();let f=i.value.trim();f&&s(f),c()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function u(d,f,p="Human"){let x=h.createElement("p"),g=h.createElement("b");for(g.className=p.toLowerCase(),g.textContent=d+(p==="Agent"?" \xB7 AI":""),x.append(g," "+f),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:u,get active(){return a}}}var Yp=e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<1e7?e:null,Zp=(e,t)=>typeof e=="string"&&e.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,24)||"Waypoint "+(t+1);function Mv(e){return Array.from({length:3},(t,n)=>{let i=Yp(Array.isArray(e)?e[n]:null);return i&&{x:i.x,z:i.z,name:Zp(i.name,n)}})}function _v(e){let t=Yp(e);return t&&{x:t.x,z:t.z}}function wv(e,t,n,i){let r=e.findIndex(s=>!s);return r>=0&&Yp({x:t,z:n})&&(e[r]={x:t,z:n,name:Zp(i,r)}),r}var bv=(e,t,n)=>{e[t]&&(e[t].name=Zp(n,t))},ku=e=>e<1e3?Math.round(e)+" m":(e/1e3).toFixed(1)+" km";function vv(e,t){let n=t.x-e.x,i=e.z-t.z,r=Math.hypot(n,i),s=(Math.atan2(n,i)+e.yaw)*(180/Math.PI),o=((s+180)%360+360)%360-180;return{distance:r,off:o,at:Math.max(-1,Math.min(1,o/60)),beyond:Math.abs(o)>60}}function Sv(e,t,n){let i=[...t.map((r,s)=>r&&{id:String(s+1),name:r.name,...vv(e,r)}),n&&{id:"\u2620",name:"Where you died",...vv(e,n)}].filter(Boolean);for(let r of i)for(r.row=0;i.some(s=>s!==r&&s.row===r.row&&Math.abs(s.at-r.at)<.24);)r.row++;return i}function Tv(e,t,n,i,r=2,s=16){let o=n/2+(t.x-e.x)/r,a=i/2+(t.z-e.z)/r,l=Math.max(s,Math.min(n-s,o)),c=Math.max(s,Math.min(i-s,a));return{x:l,y:c,off:l!==o||c!==a}}var Av=(e,t,n,i,r,s=2)=>({x:e.x+(t-i/2)*s,z:e.z+(n-r/2)*s});var tt=e=>document.getElementById(e),Te=(e,t)=>tt(e).textContent=t,mr=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),Pv="farwater.1"+(mr?"."+mr:""),xr=window.localStorage,zv="farwater.dawn.1",Pl=Number(xr.getItem(zv));(!Number.isSafeInteger(Pl)||Pl<=0)&&(Pl=Math.round(Date.now()-oa({day:5,hour:7.25})),xr.setItem(zv,String(Pl)));var qn=T0(Pl),Ol=JSON.parse(xr.getItem(Pv)||"{}"),D={name:Ol.name||mr||"Explorer",x:0,z:0,yaw:0,tent:Ol.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},ur=Mv(Ol.marks),fr=_v(Ol.fall),Fu=Ol.eaten||{},en=.07,Ou=!1,Ev=0,xn=0,$p=0,Dv=0,Si=!1,Ko=0;D.thirst=100;D.hunger=100;D.health=100;D.flask=4;D.spray=5;D.sit=null;var Uu=0;function Jr(){xr.setItem(Pv,JSON.stringify({name:D.name,tent:D.tent,eaten:Fu,marks:ur,fall:fr}))}var Ae=new Da,oe=new Ke(62,1,.055,2400),oi=oe.clone();function a3(){try{return new Xh({antialias:!1,powerPreference:"high-performance"})}catch(e){throw Te("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),e}}var bi=a3();bi.domElement.id="view";document.body.prepend(bi.domElement);var Lv=tt("view"),i0=new jn(800,450),kv=bi.getContext(),Cv=kv.getExtension("WEBGL_debug_renderer_info"),ea=!Cv||/swiftshader|llvmpipe|software/i.test(kv.getParameter(Cv.UNMASKED_RENDERER_WEBGL)),r0=innerWidth>750&&!ea,Ft=Du({},r0);try{Ft=Du(JSON.parse(xr.getItem(Gp)),r0)}catch{}var Hs=Ft.high;for(let e in Rl){let t=document.createElement("label"),n=document.createElement("output"),i=document.createElement("input");n.id="vol-"+e+"-value",Object.assign(i,{id:"vol-"+e,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(Rl[e]+" ",n),i.oninput=()=>yr({...Ft,sound:{...Ft.sound,[e]:Number(i.value)}}),tt("volumes").append(t,i)}function Uv(){for(let e of["fov","sensitivity","resolution"])tt(e).value=Ft[e],tt(e+"Value").textContent=Ft[e]+(e==="fov"?"\xB0":"%");for(let e in Rl)tt("vol-"+e).value=Ft.sound[e],tt("vol-"+e+"-value").textContent=Ft.sound[e]?Ft.sound[e]+"%":"Off";tt("invert").checked=Ft.invert,tt("gentle").checked=Ft.gentle,D.gentle=Ft.gentle,tt("hardy").checked=Ft.hardy,D.hardy=Ft.hardy,tt("quality").textContent="Graphics \xB7 "+(Hs?"High":"Light")}function yr(e){let t=Ft.high!==e.high||Ft.resolution!==e.resolution;Ft=e,Hs=Ft.high,Uv(),t?s0():oe.fov!==Ft.fov&&(oe.fov=Ft.fov,oe.updateProjectionMatrix(),oi.fov=oe.fov,oi.updateProjectionMatrix());try{xr.setItem(Gp,JSON.stringify(Ft))}catch{Wt("Settings apply for this visit only")}}for(let e of["fov","sensitivity","resolution"])tt(e).oninput=t=>yr({...Ft,[e]:Number(t.target.value)});tt("gentle").onchange=e=>yr({...Ft,gentle:e.target.checked});tt("hardy").onchange=e=>yr({...Ft,hardy:e.target.checked});tt("invert").onchange=e=>yr({...Ft,invert:e.target.checked});tt("forget").onclick=async()=>{let e=await na.forget(Dt.builder);be.close(),Wt(e?"The animals no longer know you":"That did not go through \xB7 Try again",3)};tt("defaults").onclick=()=>yr(Du({asked:!0},r0));Uv();function s0(){let e=innerWidth,t=innerHeight;oe.fov=Ft.fov,oe.aspect=e/t,oe.updateProjectionMatrix(),oi.copy(oe),oi.layers.set(0),bi.setPixelRatio(hv(e,t,devicePixelRatio,ea,Ft)),bi.setSize(e,t),bi.getDrawingBufferSize(Kt.size.value),i0.setSize(Math.round(Kt.size.value.x*.58),Math.round(Kt.size.value.y*.58)),Te("quality","Graphics \xB7 "+(Hs?"High":"Light"))}window.onresize=s0;s0();var o0=new yt(new Xe(1200,32,20),sp);o0.frustumCulled=!1;o0.renderOrder=-10;Ae.add(o0);var Bl=new yt(new Cn(3800,3800).rotateX(-Math.PI/2),yy);Bl.frustumCulled=!1;Bl.renderOrder=2;Ae.add(Bl);Kt.mirror.value=i0.texture;var kl=new bo(16768938,2.1);kl.position.copy(Kt.sun.value);var jp=new Ha(16775410,12042206,1.62),Kp=new bo(11783935,0);Ae.add(jp,kl,Kp);oe.layers.enable(1);var a0=k1(Ae,ea||innerWidth<750),zl=Xp(),l0=qp();Ae.add(zl,l0);var Bi=!1,Qo=1,Dl=new Map,Ll=[],$r,Qp,Bu="",gr={},Hi=[0,0];function Wt(e,t=4){Dv=performance.now()+t*1e3,Te("notice",e)}function c0(e,t){e.visible=!!t,t&&(e.position.set(t.x,q(t.x,t.z),t.z),e.rotation.y=t.yaw)}function Nv(e,t,n=0){D.afloat&&Re.act("leave").then(()=>Object.assign(D,{x:e,z:t,sit:null})),Object.assign(D,{x:e,z:t,yaw:n,sit:null}),sf(D,q(e,t)),Bi=!1,en=.07,Qo=1,a0(e,t,!0),Ko=0,Bu=""}function h0(e=!1){let t=D.tent;e&&Object.assign(D,$y());let n=dv(t);Nv(n.x,n.z,n.yaw)}function l3(e){fr={x:D.x,z:D.z},Jr();let t=ln.laden;t&&ln.act("drop",D),h0(!0),Wt(e+" \xB7 You woke at "+(D.tent?"your tent":"First Light")+(t?" \xB7 Your pack is where you fell":""),6)}var Dt=j1(Ae,D,mr,()=>Array.from(Ti.values(),e=>e.data),Wt,e=>{if(!Si||!$e)return;let[t,n]=Bn(e),i=Math.hypot(t-D.x,n-D.z);if(i>45)return;let r=((t-D.x)*Math.cos(D.yaw)-(n-D.z)*Math.sin(D.yaw))/Math.max(1.5,i);fu($e,e.open,{gain:.6*(Ft.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>en,{cost:ou,wood:()=>ln.pack.wood,build:()=>Re.act("launch"),preview:e=>Re.preview(e)}),na=K1(Ae,D,mr,()=>Dt.walls,()=>qn.read().hour);Hx(Ae);var ai=Qx(Ae,D,()=>Dt.walls,()=>qn.read().hour),ia=ly(Ae,D,()=>qn.read().hour),Xu=wy(Ae,D,()=>qn.read().hour),Yn=xx(Ae,D,(e,t)=>Dt.floor(e,t),()=>{let e=Yr(Dt.pieces),t=oa(qn.read());return{raft:Re.riding&&Re.riding.id,walls:Dt.walls,fires:e,nose:{deer:na.deer(),small:ai.solo?lu(ai.solo):[],ducks:ia.flock(),howls:C0(t,D.x,D.z,12e3).filter(n=>/wol/.test(n.heard)),oogles:Vi.lurking(),wolves:pr.wolves()}}});ai.mind(Yn.about);Yn.carry(e=>Re.place(e,"bow"));var Vi=Wy(Ae,D,(e,t)=>Dt.floor(e,t),{world:()=>({time:qn.read(),pieces:Dt.pieces,walls:Dt.walls,busy:be.open,flames:Yr(Dt.pieces).map(e=>({x:e.x,z:e.z,reach:Ho(ci.get(e.id),Date.now())})).filter(e=>e.reach>0)}),caught:qv}),pr=d1(Ae,D,{walls:()=>Dt.walls,time:()=>qn.read(),safe:()=>!!D.afloat||gp(Dt.pieces,ci,D.x,D.z,Date.now())||!!Ts(Dt.pieces,D.x,D.z)}),Vl=B1({storage:xr,key:"farwater.moments.1:"+mr,loud:()=>.9*ri(Ft,"music")}),li=by(Ae,D,{pieces:()=>Dt.pieces,box:tt("player"),tube:tt("tube"),label:tt("songLine"),finished:e=>qu({ended:e}),toast:Wt,loud:()=>ri(Ft,"radio")}),ln=U1(Ae,mr,{stream:a0,near:{floor:(e,t)=>Dt.floor(e,t),built:(e,t)=>Dt.pieces.some(n=>Math.hypot(n.x-e,n.z-t)<2.8)||D.tent&&Math.hypot(D.tent.x-e,D.tent.z-t)<2.8},post:async e=>{let t=await fetch("/trail/gather",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,builder:Dt.builder})});if(!t.ok)throw Error();return t.json()},say:(e,t)=>{t&&e!=="drop"&&Wt(t,2),t&&e==="chop"&&Si&&$e&&fu($e,!1,{gain:.8*(Ft.sound.all/100)**1.6})}}),Re=Gx(Ae,D,{profile:mr,pieces:()=>Dt.pieces,pay:e=>ln.pay(e),toast:Wt,post:async e=>{let t=await fetch("/trail/raft",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,...e,builder:Dt.builder})});if(!t.ok)throw Error();let n=await t.json();return ln.update(n.gathered),n}});window.addEventListener("pagehide",()=>Re.keep());var Fv=sv(Ae,Hs?85:45),Gi=ov(mr),Vs=null,Ul=null,ta=null,Nu=null,Wi=null,Ov=0,ci=new Map,Bv=lv(Ae),Vv=Cy(Ae),Gv="farwater.fires.1";try{for(let[e,t]of JSON.parse(xr.getItem(Gv))||[])ci.set(e,t)}catch{}function Hv(e){if(e){ci.clear();for(let[t,n]of e)ci.set(t,Date.now()+n)}}c0(l0,D.tent);h0();function Wv(){if(D.airborne||D.swimming||D.afloat)return Wt("Stand on dry ground to pitch your tent");let e=fv(D);if(!e)return Wt("Find flat, dry ground clear of trunks");if(!Dt.fits(e))return Wt("Leave room for the deck");D.tent=e,c0(l0,D.tent),Jr(),t0(),Wt("Camp saved \xB7 You\u2019ll return here next time")}function Vu(){let e=Math.round(D.x/68)+":"+Math.round(D.z/68);if(e!==Bu||Date.now()-(Vu.time||0)>5e3){Vu.time=Date.now(),Bu=e,Ll=Mr(D.x,D.z).filter(t=>!Fu[t.id]||Date.now()-Fu[t.id]>12e4);for(let[t,n]of Dl)Ll.find(i=>i.id===t)||(Ae.remove(n),Dl.delete(t));for(let t of Ll)if(!Dl.has(t.id)){let n=xv();n.position.set(t.x,t.y,t.z),Ae.add(n),Dl.set(t.id,n)}}$r=null;for(let t of Ll)Math.hypot(t.x-D.x,t.z-D.z)<3&&($r=t);ta=D.under||D.airborne?null:Vp(Gi.picked,D.x,D.z,Op,Date.now())[0],Wi=D.under||D.airborne?null:Wo(Dt.pieces,D.x,D.z),D.afloat&&($r=ta=null),Ul=D.under||D.airborne||D.afloat?null:Dt.door(),Qp=!D.under&&!D.airborne&&pv(D.x,D.z),Vs=D.afloat?null:ln.within(D),Nu=D.under||D.airborne?null:Re.near(),performance.now()>Dv&&Te("notice",D.under?"":Re.riding?(Re.riding.seat?"":"W A S D  \xB7  Paddle   \xB7   ")+"E  \xB7  "+(p3()?"Step ashore":"Over the side"):Nu&&!$r?Re.full(Nu)?"The raft is full":"E  \xB7  Climb aboard":Vs?.what==="recover"?"E  \xB7  Pick up your pack":Ul?"E  \xB7  "+(Ul.open?"Close the door":"Open the door"):$r?"E  \xB7  Eat provisions":ta?"E  \xB7  Eat "+Ru[ta.kind].name:$v()?"E  \xB7  Radio"+(li.song?" \xB7 "+Uo(li.song):""):Wi?"E  \xB7  "+(ci.get(Wi.id)>Date.now()?"Add wood"+(D.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):Qp?"E  \xB7  Drink, and fill your canteen":Yn.near()?"E  \xB7  Pet "+(Yn.near().name||"the dog"):Vs?"E  \xB7  "+({stone:"Pick up a stone",log:"Pick up a log"}[Vs.what]??"Chop this fir"):h3())}var c3=new Map;function h3(){let e=bx(c3,Dt.pieces,D.x,D.z,performance.now());if(!e)return"";let{text:t,maker:n,made:i}=e;return`\u201C${t}\u201D  \u2014 ${n}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var Xv=0,Jp=0;function u3(){if(Date.now()<Xv)return Wt("Click. Click. Nothing",1.2);let e=Date.now(),t=Wi&&qr(ci.get(Wi.id),e)>.13;Wt(Ay(D,D.light==="torch"?t?"torch":"off":t?"torch":"flashlight",Dt.pieces,ci,e),2)}function qv(e){let t=Vi.got(e);if(t==="snatch")D.light=D.lightUntil=null,Xv=Date.now()+4e3,Wt("Something drank your light",3);else if(t){let n=By(D);xu(D,8),Wt(n?"Covered in cooties! Run for the water!":`Cooties! ${D.cooties} of ${qo} \xB7 Wash them off in the lake`,4)}}async function f3({id:e}){if(Gi.solo){Wt(Ty(ci,e,Date.now()),2),xr.setItem(Gv,JSON.stringify([...ci]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,builder:Dt.builder})});if(!t.ok)throw Error();let{result:n,fires:i}=await t.json();Hv(i),Wt(n,2)}catch{Wt("Check the room connection and try again",2)}}async function d3({id:e,kind:t}){let n=t;if(Gi.solo)n=Q1(Gi.picked,D.x,D.z,Date.now(),e)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,builder:Dt.builder,plant:e})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();Gi.update(s),n=r}catch{return Wt("Check the room connection and try again",2)}if(!n)return Wt("Someone picked it first",2);D.hunger=Math.min(100,D.hunger+Ru[n].feeds),Gi.save(),Wt("You ate "+Ru[n].name,2)}var p3=()=>{let e=Re.riding&&Re.place(Re.riding.id,"middle");return e&&Hd(e,Dt.pieces)};function Yv(){if(!(D.under||D.airborne)){if(Vu(),Re.riding)return Re.act("leave");if(Nu&&!$r)return Re.act("board");Vs?.what==="recover"?ln.act("recover",D):Ul?Dt.useDoor(Ul):$r?(D.hunger=100,D.spray=5,Fu[$r.id]=Date.now(),Jr(),Bu="",Wt("Provisions collected \xB7 Food, and a full can of bear spray",2)):ta?d3(ta):$v()?g3():Wi?f3(Wi):Qp?(H1(D),Wt("Fresh water \xB7 Your canteen is full",2)):Yn.near()?Zv():Vs?ln.act(Vs.what,D):Wt("Look for berries, an orange flag or the water\u2019s edge",3)}}tt("thanks").ontoggle=async()=>{if(!(!tt("thanks").open||tt("creditList").children.length))try{let e=await(await fetch("sounds/credits.json")).json();tt("creditList").append(...[...e.map(Sy),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{tt("thanks").open=!1}};async function m3(){let e=Yn.near(),t=e&&Math.cos(Math.atan2(D.x-e.x,D.z-e.z)-D.yaw);if(e&&t>.6)return Zv("snack");if(ai.solo)return Wt(ai.toss(),3);try{let n=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,builder:Dt.builder})}),{result:i,snacks:r}=await n.json();ai.update(null,r),Wt(i,3)}catch{}}async function Zv(e="pet"){let t=Yn.hand(e);if(t)return Wt(t,3);try{let n=await fetch("/trail/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,builder:Dt.builder})});Wt((await n.json()).result,3)}catch{}}function $v(){let e=li.near();return e!==!1&&!Gi.solo&&(!Wi||e<Math.hypot(Wi.x-D.x,Wi.z-D.z))}function Gu(e=""){let{song:t,next:n,away:i}=li;Te("playing",t?`${Uo(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Te("waiting",n.length?"Next: "+n.map(r=>`${Uo(r)} (${r.by})`).join(" \xB7 "):""),Te("radioNote",e||(t&&!Si?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Te("tuneOut",i?"Listen again":"Not for me"),tt("skipSong").hidden=tt("radioOff").hidden=tt("tuneOut").hidden=!t}function g3(){Ws("radio","Radio by the fire"),Gu(),tt("song").focus()}async function qu(e){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,builder:Dt.builder,...e})});if(!t.ok)throw Error();let{result:n,radio:i}=await t.json();return li.update(i),e.ended||Gu(n),n}catch{e.ended||Gu("Check the room connection and try again")}}tt("tuneForm").onsubmit=async e=>{e.preventDefault();let t=tt("song").value.trim();if(!t)return;tt("putOn").disabled=!0;let n=await qu({link:t.slice(0,300),words:tt("why").value});tt("putOn").disabled=!1,/^You put on| is (next|number)/.test(n||"")&&(tt("song").value=tt("why").value="",li.tune(!0),Si||tt("sound").click(),be.close(),Wt(n,4))};tt("skipSong").onclick=()=>qu({tune:"next"});tt("radioOff").onclick=()=>qu({tune:"off"});tt("tuneOut").onclick=()=>{li.tune(li.away),Gu()};function Jv(){if(D.afloat)return;if(Number.isFinite(D.sit)){D.sit=null;return}let e=mv(D,Dt.pieces,Dt.walls);if(!e)return Wt("Find dry ground to sit");Object.assign(D,{x:e.x,z:e.z,yaw:e.sit,sit:e.sit}),Wt(e.fire?"Settled by the fire \xB7 Move to stand":e.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}tt("rest").onclick=Jv;function jv(){Ou=!Ou}tt("camera").onclick=jv;tt("camp").onclick=Wv;tt("act").onclick=Yv;async function x3(){if(D.under)return;let e=p1(D);if(!e)return Wt(m1,3);Wt(e,3);let t=pr.spray();try{Fl&&(t=(await(await fetch("/trail/spray",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,builder:Dt.builder})})).json()).hit)}catch{}t&&Wt("They turn and run! \xB7 "+e,4)}var Nl=!1,hr=0,y3=8;tt("photo").onclick=()=>Nl=!0;tt("sip").onclick=()=>Wt(zp(D),3);var be=tt("sheet"),u0=uv(Lv,(e,t)=>{let n=oe.fov/Ft.fov,[i,r]=cv(e*n,t*n,Ft);D.yaw+=i,en=Et(en+r,-1.13,1.18)},e=>Wt(e,2));tt("another").onclick=()=>{let e=tt("newname").value.trim();if(!e)return;let t=new URL(location.href);t.searchParams.set("profile",e),window.open(t,"_blank","noopener")};function Ws(e,t){Gl.close(),Dt.close(),u0.release(),Bi=!1,gr={},Hi=[0,0],be.classList.toggle("adjust",e==="options");for(let n of["social","map","guide","options","radio","pack","choice"])tt(n+"Page").hidden=n!==e;Te("title",t),be.open||be.showModal(),be.scrollTop=0,e==="options"&&Te("playSong",Vl.playing?"Stop the music":"Play the music"),e==="pack"&&x1(tt("slots"),g1(ln.pack,D,4,5)),e==="map"&&(Hu(),Wu())}tt("help").onclick=tt("guide").onclick=()=>Ws("guide","Field guide");tt("mapBtn").onclick=()=>Ws("map","Basin map");tt("people").onclick=()=>Ws("social","Explorers");tt("close").onclick=()=>be.close();tt("peaceful").onclick=()=>be.close();tt("adventure").onclick=()=>{yr({...Ft,asked:!0,gentle:!1}),be.close()};be.addEventListener("close",()=>{Ft.asked||yr({...Ft,asked:!0})});tt("back").onclick=()=>{h0(),be.close()};tt("playSong").onclick=()=>{if(!Si)return Wt("Turn your sound on first, top right",3);if(ri(Ft,"music")===0)return Wt("Music is turned down to nothing",3);Te("playSong",Vl.toggle()?"Stop the music":"Play the music")};tt("quality").onclick=()=>yr({...Ft,high:!Hs});tt("options").onclick=()=>Ws("options","Settings");tt("done").onclick=()=>be.close();var Gs=0,Rv="",v3=new _t(16768938),M3=new _t(16754024),_3=new _t(16775410),w3=new _t(10009343);function b3(){let e=qn.read(),{x:t,y:n,z:i,night:r,dusk:s,drift:o,moon:a}=E0(e,Gs);Kt.cloudDrift.value=o,Kt.sun.value.set(t,n,i).normalize(),Kt.night.value=r,Kt.dusk.value=s,kl.position.copy(Kt.sun.value),kl.color.copy(v3).lerp(M3,s),kl.intensity=(2.1-1.15*s)*(1-r),Kt.moon.value.set(a.x,a.y,a.z).normalize(),Kt.moonAge.value=a.age,Kt.moonlight.value=a.light,Kp.position.copy(Kt.moon.value),Kp.intensity=.52*r*a.light,jp.color.copy(_3).lerp(w3,r),jp.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,Dy({night:r,dusk:s});let l=S0(e)+[""," \xB7 Evening preview"," \xB7 Morning preview"][Gs];return l!==Rv&&(Te("worldTime",l),Rv=l),Gs+"/"+Math.floor(e.hour*600)}tt("light").onclick=()=>{Gs=(Gs+1)%3,Te("light",["Evening light","Morning light","Live sky"][Gs]),Wt(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][Gs],3),be.close()};var $e,Kv;tt("sound").onclick=()=>{$e||($e=new AudioContext,Bv.listen($e,()=>ri(Ft,"hearth")),ai.listen($e,()=>ri(Ft,"animals")),ia.listen($e,()=>ri(Ft,"animals")),Vi.listen($e,()=>ri(Ft,"animals")),pr.listen($e,()=>ri(Ft,"animals")),Yn.listen($e,()=>ri(Ft,"animals")),Kv=q0($e,e=>ri(Ft,e)),ra.listen($e),Vl.listen($e)),Si=!Si,Si?$e.resume().then(Vl.welcome):$e.suspend(),tt("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(Si?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",e=>{if(be.open&&!tt("packPage").hidden&&e.key.toLowerCase()==="i")return be.close();if(be.open||e.metaKey||e.altKey||e.ctrlKey&&e.key!=="Control")return;let t=e.key.toLowerCase();if(t===" "&&(e.preventDefault(),e.repeat||(Bi=!0)),t==="h"&&(tt("ui").hidden=!tt("ui").hidden),t==="escape"&&(tt("ui").hidden=!1),!e.repeat){if(u0.key(t),Dt.keyDown(t)){e.preventDefault();return}if(t==="k"&&jv(),t==="v"&&ra.press(),t==="t"||t==="enter"){e.preventDefault(),Gl.open();return}t==="p"&&Wv(),t==="x"&&Jv(),t==="e"&&Yv(),t==="j"&&(Nl=!0),t==="r"&&x3(),t==="f"&&Wt(zp(D),3),t==="g"&&m3(),t==="l"&&u3(),t==="m"&&tt("mapBtn").click(),t==="i"&&Ws("pack","What you carry"),t==="o"&&tt("options").click(),t==="?"&&tt("help").click()}gr[t]=!0});window.addEventListener("beforeunload",e=>{gr.control&&(e.preventDefault(),e.returnValue="")});window.onkeyup=e=>{delete gr[e.key.toLowerCase()],e.key.toLowerCase()==="v"&&ra.release()};window.onblur=()=>{ra.release(),u0.release(),Bi=!1,gr={},Hi=[0,0]};for(let[e,t]of[["lift"," "],["dive","c"]]){let n=tt(e);n.onpointerdown=i=>{i.preventDefault(),n.setPointerCapture(i.pointerId),gr[t]=!0,t===" "&&(Bi=!0)},n.onlostpointercapture=()=>delete gr[t],n.oncontextmenu=i=>i.preventDefault()}var dr=tt("pad");dr.onpointerdown=e=>{dr.setPointerCapture(e.pointerId),dr.onpointermove(e)};dr.onpointermove=e=>{if(!dr.hasPointerCapture(e.pointerId))return;let t=dr.getBoundingClientRect(),n=e.clientX-t.left-51,i=e.clientY-t.top-51,r=Math.max(35,Math.hypot(n,i));Hi=[n/r,-i/r],dr.firstChild.style.transform="translate("+35*Hi[0]+"px,"+-35*Hi[1]+"px)"};dr.onlostpointercapture=()=>{Hi=[0,0],dr.firstChild.style.transform=""};for(let[e,t,n,i]of vr){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{Nv(t,n,i),be.close(),Wt(e,2)},tt("places").append(r)}function Hu(){let e=tt("atlas").getContext("2d"),t=D.x/2,n=D.z/2,i=e.createImageData(520,420);for(let o=0;o<420;o++)for(let a=0;a<520;a++){let l=(a-260+t)*2,c=(o-210+n)*2,h=q(l,c),u=Et((q(l+3,c)-h)*.11+.9,.58,1.26),d=h<=0?[55,121,144]:h>152?[226,232,221]:h>74?[159,147,126]:Ge(l*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];h>0&&h%20<1.1&&(u*=.8);let f=(o*520+a)*4;for(let p=0;p<3;p++)i.data[f+p]=d[p]*u;i.data[f+3]=255}e.putImageData(i,0,0),e.shadowColor="black",e.shadowBlur=4,e.font="bold 14px system-ui";function r(o,a,l,c="#fff"){e.fillStyle=c,e.fillText(l,o/2-t+255,a/2-n+215)}for(let[o,a,l]of vr)o==="Loch Sentinel"?r(-400,190,o):r(a+15,l-25,o);for(let o of Ll)r(o.x,o.z,"\u25C6","#ff9a38");for(let{data:o}of Ti.values())r(o.x,o.z,o.name,"#abfbff");e.font="22px sans-serif";for(let o of Dt.pieces)o.kind==="deck"&&r(o.x,o.z,"\u25AA","#acedda");D.tent&&r(D.tent.x,D.tent.z,"\u25B2","#ffda72");let s=(o,a,l)=>{let c=Tv(D,o,520,420);e.textAlign="center",e.fillStyle=l,e.font="bold 20px system-ui",e.fillText(a,c.x,c.y+7),e.font="bold 13px system-ui",o.name&&e.fillText(o.name,Math.max(60,Math.min(460,c.x)),c.y>380?c.y-14:c.y+24),e.textAlign="left",e.font="22px sans-serif"};ur.forEach((o,a)=>o&&s(o,"\u2460\u2461\u2462"[a],"#ffe27a")),fr&&s(fr,"\u2620","#fff"),r(D.x,D.z,"\u25CF"),e.fillStyle="white",e.fillText("\u2191 N",15,31)}var S3=(e,t,n)=>{for(;e.children.length<t;)e.append(n());for(;e.children.length>t;)e.lastChild.remove();return[...e.children]};function Wu(){let e=tt("marks");e.replaceChildren(),ur.forEach((n,i)=>{if(!n)return;let r=document.createElement("div"),s=document.createElement("input"),o=document.createElement("button");s.value=n.name,s.maxLength=24,s.setAttribute("aria-label","Name of waypoint "+(i+1)),s.onchange=()=>{bv(ur,i,s.value),Jr(),Hu(),Wu()},o.textContent="Remove",o.onclick=()=>{ur[i]=null,Jr(),Hu(),Wu()},r.append("\u2460\u2461\u2462"[i]+" ",s," "+ku(Math.hypot(n.x-D.x,n.z-D.z))+" ",o),e.append(r)});let t=ur.filter(n=>!n).length;Te("markHint",t?"Click the map to save a place. "+t+" of 3 left.":"All three are in use. Remove one to save another."),tt("markHere").disabled=!t}function Qv(e,t){wv(ur,e,t)<0||(Jr(),Hu(),Wu())}tt("atlas").onclick=e=>{let t=tt("atlas").getBoundingClientRect(),n=Av(D,(e.clientX-t.left)*520/t.width,(e.clientY-t.top)*420/t.height,520,420);Qv(n.x,n.z)};tt("markHere").onclick=()=>Qv(D.x,D.z);function T3(){let e=Sv(D,ur,fr),t=S3(tt("pointers"),e.length,()=>document.createElement("span"));e.forEach((n,i)=>{let r=t[i];r.style.left=50+n.at*46+"%",r.style.top=n.row*40+"px",r.className=(n.id==="\u2620"?"skull":"")+(n.beyond?" beyond":"");let s=(n.beyond&&n.off<0?"\u2039 ":"")+(n.id==="\u2620"?"\u2620":"\u2460\u2461\u2462"[n.id-1])+(n.beyond&&n.off>0?" \u203A":"");r.firstChild||r.append(document.createElement("b"),document.createElement("i"));let[o,a]=r.children;o.textContent!==s&&(o.textContent=s),a.textContent!==ku(n.distance)&&(a.textContent=ku(n.distance)),r.title=n.name})}function t0(){fr&&Math.hypot(fr.x-D.x,fr.z-D.z)<4&&(fr=null,Jr(),Wt("This is where you died",3));let{x:e,z:t,yaw:n}=D,i=q(e,t),r=(Math.round(-n*180/Math.PI)%360+360)%360,s=vr.slice().sort((a,l)=>Math.hypot(e-a[1],t-a[2])-Math.hypot(e-l[1],t-l[2]))[0];Te("region",Xl(e,t)?"Loch Sentinel":Math.hypot(e-s[1],t-s[2])>300?"Backcountry":s[0]),Te("bio",Ju(e,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Te("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Te("status",(ln.laden?"Wood "+ln.pack.wood+"   Stone "+ln.pack.stone+`
`:"")+(D.tent?"\u25B3  Camp   "+Math.round(Math.hypot(D.tent.x-e,D.tent.z-t))+" m":"No camp yet")),tt("health").value=D.health,tt("water").value=D.thirst;let o="\u25CF".repeat(D.flask)+"\u25CB".repeat(4-D.flask);tt("flask").textContent!==o&&Te("flask",o),tt("food").value=D.hunger,tt("warm").hidden=!(D.warmth<99),tt("warmth").value=D.warmth,tt("frost").style.opacity=Math.max(0,Math.min(1,(35-D.warmth)/35)),Vu()}var tM=Jh(),Ti=new Map,f0=new BroadcastChannel("farwater1"),Fl=!1,Iv=new Set;function eM(e){if(e.id===D.id)return;let t=Ti.get(e.id);if(!t){let s=Xp(e.kind==="Agent"?2125682:5527962),o=qp(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),tt("labels").append(a),Ae.add(s,o),t={avatar:s,s:o,tag:a,clock:e.moved===void 0?Jh():tM,track:$h(14,e.kind==="Agent"?5.6:14),walked:0},Ti.set(e.id,t),s.position.set(e.x,0,e.z)}t.data=e;let n=e.moved??performance.now();e.moved===void 0&&t.clock.hear(n,performance.now()),t.track.push(n,e),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=e.name+(e.kind==="Agent"?" \xB7 AI":"")+(e.resting?e.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),c0(t.s,e.tent),e.say&&Date.now()-e.say.when<15e3&&!Iv.has(e.say.id)&&(Iv.add(e.say.id),Gl.add(e.name,e.say.text,e.kind),r.textContent=e.say.text,e.say.voiced&&ra.heard({id:e.id,at:()=>t.data},e.say.id),t.quiet=performance.now()+9e3)}f0.onmessage=e=>eM(e.data);tt("nickname").value=D.name;tt("nickname").onchange=()=>{D.name=tt("nickname").value.trim()||"Explorer",Jr()};var Gl=yv({box:tt("talk"),log:tt("log"),form:tt("chat"),line:tt("line"),view:Lv,hold(){tt("ui").hidden=!1,Bi=!1,gr={},Hi=[0,0]},say:nM});tt("speak").onclick=()=>Gl.open();var ra=Z0({say:nM,toast:Wt,mark:e=>Te("mic",e),loud:()=>ri(Ft,"voices")});function nM(e){D.say={text:e,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Gl.add(D.name,e,"self"),f0.postMessage(D)}async function iM(){try{let e=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...D,helm:Re.helm,builder:Dt.builder,revision:Dt.revision,gathered:ln.revision})});if(!t.ok)throw Error();let{players:n,site:i,picked:r,fires:s,gathered:o,wildlife:a,dogs:l,moved:c,small:h,snacks:u,ducks:d,fish:f,oogles:p,caught:x,beasts:g,bites:m,radio:M,rafts:v,elapsedMs:y}=await t.json();qn.sample(y,e),tM.hear(c,performance.now()),n.forEach(eM),Dt.update(i),na.update(a,c),Yn.update(l,c),Re.update(v,c),ai.update(h,u,c),ia.update(d,c),Xu.update(f,c),Vi.update(p,c),pr.update(g,m,c),qv(x),Gi.update(r),ln.update(o),Hv(s),li.update(M),Fl=!0}catch{Fl=!1}setTimeout(iM,Fl?260:4500)}async function A3(){let e=await v0(location.protocol,qn);Dt.start(e),na.start(e),ai.start(e),ia.start(e),Yn.start(e),Re.start(e),Xu.start(e),pr.start(e),Vi.start(e),Gi.start(e),ln.start(e),e&&iM()}A3();setInterval(()=>{f0.postMessage(D);for(let[t,n]of Ti)performance.now()-n.at>5500&&(Ae.remove(n.s,n.avatar),n.tag.remove(),Ti.delete(t));let e=[...Ti.values()].map(t=>t.data.name+" ("+t.data.kind+")");Te("count",e.length+1),Te("roster",[D.name+" (you)",...e].join(" \xB7 ")),Te("mode",Fl?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function E3(e){let t=L=>gr[L]?1:0;D.yaw+=(t("arrowleft")-t("arrowright"))*e*1.55;let n=t("w")-t("s")+t("arrowup")-t("arrowdown")+Hi[1],i=t("d")-t("a")+Hi[0],r=Math.hypot(n,i),s=Re.ride(e,be.open?{}:{f:Et(n,-1,1),a:Et(i,-1,1)});s!==null&&(r=0,Bi=!1);let o=Math.sin(D.yaw),a=Math.cos(D.yaw),l=s??Dt.floor(D.x,D.z),c=0,h=s===null&&(t("c")||t("control"));if((r>.01||Bi)&&!be.open&&(D.sit=null),r>.01&&!be.open){let L=(i*a-n*o)/r,I=(-i*o-n*a)/r,U=q(D.x+L,D.z+I)-l,O=e*(l<-.75?3.9:h?1.85:t("shift")||Math.hypot(...Hi)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,D.swimming||D.airborne?0:U),{distance:B}=Rn(D,O*L,O*I,Dt.walls,Dt.onDeck);c=O>0?Math.min(1,r)*B/O:0,Ev+=B*2.56,l=Dt.floor(D.x,D.z)}if(!be.open&&(k0(D,l,e,{jump:Bi,up:t(" "),down:h,crouch:h}),Bi=!1,gv(D,e,c),D.landed)){let L=Yy(D.landed);L&&Wt("That was a long way down",3),xu(D,L),D.landed=0}Re.draw(e,xn),Dt.draw(),T3();for(let L of ln.draw()){let I=Math.hypot(L.x-D.x,L.z-D.z);if(Si&&$e&&I<160)for(let U of[0,90,210])setTimeout(()=>fu($e,!1,{gain:1.6*(Ft.sound.all/100)**1.6/(1+(I/14)**2)}),U)}Dt.turn(e),na.draw(e,xn),ai.draw(e,xn),ia.draw(e,xn,ai.others),Xu.draw(e,xn,Yn.about()),Yn.draw(e,xn),Vi.draw(e,xn,en),pr.draw(e,xn);let u=pr.bitten();u&&!be.open&&(xu(D,u,"Wolves got you"),Wt("A wolf bit you! \xB7 Fire, a roof, water, or R for your spray",3)),Fv.draw(D.x,D.z,Gi.picked,Date.now());let d=Ey(D,Date.now());d&&Wt(d,3);let{says:f,died:p}=Jy(D,e,{ground:q(D.x,D.z),wet:!D.afloat&&(D.swimming||Dt.floor(D.x,D.z)<-.35),night:Yl(qn.read().hour).night,fire:gp(Dt.pieces,ci,D.x,D.z,Date.now()),roof:Ts(Dt.pieces,D.x,D.z),thieves:Vi.list},be.open);for(let[L,I]of f)Wt(L,I);D.cooties!==Jp&&(Jp=D.cooties,tt("goo").style.opacity=(Jp||0)*.2),p&&l3(p),tt("pain").style.opacity=Math.max(D.sore>7.4?.7:0,Math.min(1,(40-D.health)/40)),D.look=en;let x=[{id:"me",x:D.x,y:D.y,z:D.z,yaw:D.yaw,sit:D.sit,crouch:D.crouch,look:en,light:D.light,lightUntil:D.lightUntil},...[...Ti].map(([L,I])=>({id:L,x:I.avatar.position.x,y:I.avatar.position.y,z:I.avatar.position.z,yaw:I.avatar.rotation.y,sit:null,crouch:I.data.crouch,look:I.data.look,light:I.data.light}))];Ov=Bv.draw(Dt.pieces,ci,D,Date.now(),xn,x),Vv.draw(x,D,Vi.hunger(),xn),Kv?.draw(D,qn.read()),li.draw(e,xn,Si),Vl.draw(D,qn.read(),xn,{hush:pr.hunting||Vi.list.length>0||!!li.song,away:be.open||D.under}),ra.draw(D);let g=a0(D.x,D.z),m=Math.max(0,-D.y-Pi),M=tt("airPanel");if(M.hidden=!(D.swimming||D.air<la),!M.hidden){tt("oxygen").value=D.air;let L=D.air<9&&D.under;M.classList.toggle("urgent",L);let I=D.under?(L?"Low air \xB7 ":"")+"Air "+Math.ceil(D.air)+" s \xB7 "+m.toFixed(1)+" m \xB7 Hold Space / Rise":D.air<la?"Breathing \xB7 "+Math.ceil(D.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";tt("airText").textContent!==I&&Te("airText",I)}tt("lift").textContent!==(D.swimming?"Rise":"Jump")&&(Te("lift",D.swimming?"Rise":"Jump"),Te("dive",D.swimming?"Dive":"Duck")),Kt.under.value=D.under?1:0;let v=D.y;zl.position.set(D.x,v,D.z);let y=Number.isFinite(D.sit);zl.rotation.y=y?D.sit:D.yaw,Uu+=((y?.72:0)-Uu)*(1-Math.exp(-e*5)),zl.stride(Ev,c,D,xn);let T=t("z")&&!be.open&&!D.under;hr+=((T?1:0)-hr)*(1-Math.exp(-e*11)),hr<.004&&(hr=0);let S=Ft.fov*(y3/Ft.fov)**hr;Math.abs(oe.fov-S)>.01&&(oe.fov=oi.fov=S,oe.updateProjectionMatrix(),oi.updateProjectionMatrix()),tt("glasses").style.opacity=hr,tt("ui").style.opacity=hr?1-hr:"";let w=Ou||hr>.03||D.under||Ts(Dt.pieces,D.x,D.z),C=4.35*Math.cos(en),b=w?1:Yg(D.x,D.z,C*o,C*a,Dt.walls);Qo=Math.min(b,Qo+(1-Qo)*(1-Math.exp(-e*7)));let _=w?0:4.35*Qo,A=1-ve(.65,2.6,_);if(zl.visible=!w&&_>.85,v-=Math.max(D.crouch*.54,Uu),oe.position.set(D.x+_*o*Math.cos(en),D.under?Math.min(-.07,v+Pi):Math.max(.09,v+(w?Pi:2.08)-_*Math.sin(en)),D.z+_*a*Math.cos(en)),!w){for(let I=1;I<=9;I++){let U=_*I/9,O=D.x+U*o*Math.cos(en),B=D.z+U*a*Math.cos(en);if(q(O,B)+.42-(v+2.08-U*Math.sin(en))>.36&&I>2){oe.position.x=O,oe.position.z=B;break}}let L=Math.hypot(oe.position.x-D.x,oe.position.z-D.z);oe.position.y=Math.max(.44,Dt.floor(oe.position.x,oe.position.z)+.44,v+2.08-A*(2.08-Pi)-L*Math.tan(en))}oe.rotation.order="YXZ";let R=Math.hypot(oe.position.x-D.x,oe.position.z-D.z),z=w?en:Math.atan2(v+1.25-oe.position.y,R)+Math.atan2(.83,_);w||(z-=.15*(1-ve(2.8,3.4,R)),z+=(en-z)*A),oe.rotation.set(z,D.yaw,0),oe.updateMatrixWorld();for(let L of Ti.values()){let{avatar:I,tag:U}=L,O=L.track.read(L.clock.then(performance.now())),B=1-Math.exp(-e*14),Z=Re.seatOf(L.data.id),H=Z&&Re.place(Z.id,Z.seat);H&&Object.assign(O,H,{sit:H.yaw,pace:0}),I.position.x=O.x,I.position.z=O.z;let j=q(I.position.x,I.position.z),rt=Number.isFinite(L.data.y)?Math.max(j,O.y):Math.max(-1.31,j);I.position.y+=(rt-I.position.y)*B;let ft=Number.isFinite(O.sit)?O.sit:O.yaw;I.rotation.y+=Math.atan2(Math.sin(ft-I.rotation.y),Math.cos(ft-I.rotation.y))*B,L.walked+=O.pace*e*2.56,I.stride(L.walked,Math.min(1,O.pace/2.2),{...O,light:L.data.light},xn);let Ut=I.position.clone();Ut.y+=2.13,Ut.project(oe),U.hidden=Math.abs(Ut.z)>1||I.position.distanceTo(oe.position)>80,U.style.left=(Ut.x+1)*50+"%",U.style.top=(1-Ut.y)*50+"%"}return g}function wi(e){let t=$p?Math.min(.1,(e-$p)*.001):0;$p=e,xn+=t,Kt.time.value=xn;let n=E3(t),i=[D.x,D.z,D.yaw,Math.round(Qo*1e3),D.y,Math.round(D.crouch*100),Math.round(Uu*50),n,en,Ou,D.tent?.x,D.tent?.z,b3(),innerWidth,innerHeight,Hs,Ft.resolution,oe.fov,Ti.size,Dl.size,Dt.stamp,na.stamp,ai.stamp,ia.stamp,Xu.stamp,Yn.stamp,Re.stamp,li.stamp,Fv.stamp,Vv.stamp,Vi.stamp,pr.stamp,ln.stamp,Ov].join("|");if(ea&&!Nl&&i===wi.sig&&Ko>=1&&(!Ti.size||e-wi.at<460)){e-(wi.lastHud||0)>300&&(t0(),wi.lastHud=e),requestAnimationFrame(wi);return}if(wi.at=e,wi.sig=i,(Ko%6===0||ea)&&t0(),!D.under&&(Hs||ea||be.open||Ko%2===0||Math.abs(D.yaw-(wi.lastYaw||0))>.05)){wi.lastYaw=D.yaw;let r=oe.getWorldDirection(new F);r.y*=-1,oi.position.copy(oe.position),oi.position.y*=-1,oi.up.set(0,-1,0),oi.lookAt(r.add(oi.position)),Bl.visible=!1,bi.setRenderTarget(i0),bi.render(Ae,oi),bi.setRenderTarget(null),Bl.visible=!0}if(bi.render(Ae,oe),Nl){Nl=!1;let[r]=ur.filter(s=>s&&Math.hypot(s.x-D.x,s.z-D.z)<60);G1(bi.domElement,V1(r?.name??tt("region").textContent,D),s=>{Wt(s?"Photo saved to your Downloads":"That photo didn\u2019t come out",3),tt("flash").classList.remove("on"),tt("flash").offsetWidth,s&&tt("flash").classList.add("on")})}Ko++,Ko===1&&(tt("load").style.display="none",Ft.asked||Ws("choice","How would you like to explore?")),requestAnimationFrame(wi)}requestAnimationFrame(wi);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
