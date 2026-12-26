(()=>{async function e0(e,t,n=fetch){if(e!=="http:"&&e!=="https:")return!1;try{let i=performance.now(),r=await n("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var It=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),me=(e,t,n)=>e+(t-e)*n,Ou=e=>e*e*(3-2*e),ve=(e,t,n)=>Ou(It((n-e)/(t-e)));function _t(e,t){let n=Math.imul(e,1597334677)^Math.imul(t,3812015801)^947;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function Oe(e,t){let n=Math.floor(e),i=Math.floor(t),r=Ou(e-n),s=Ou(t-i);return me(me(_t(n,i),_t(n+1,i),r),me(_t(n,i+1),_t(n+1,i+1),r),s)}var Ai=e=>46+Math.sin(e*.049)*11+Math.sin(e*.017)*28;function Jr(e,t){return 1-Math.abs(Oe(e,t)*2-1)}function Y(e,t){let n=e+Oe(t*.005,e*.005)*80-40,i=t+Oe(e*.006,t*.006)*60-30,r=Math.sqrt(e*e*.68+(t+155)**2),s=r-142+26*(Oe(e*.012,t*.012)-.5)+6*(Oe(e*.04,t*.04)-.5),o=Oe(e*.009,t*.009),a=Oe(t*.028,e*.028),l=Oe(e*.106,t*.106),c=s*.218+(o-.5)*ve(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),u=6+(Oe(n*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),d=Jr(n*.0027+1,i*.0027),f=Jr(n*.0067,i*.0067),p=Jr(n*.017,i*.017),x=Math.max(0,1-Math.hypot(n+114,(i+633)*1.05)/278,.82-Math.hypot(n+232,i+588)/235,.73-Math.hypot(n-25,i+575)/206,.69-Math.hypot(n-132,i+685)/211,.91-Math.hypot(n-387,i+479)/300,.88-Math.hypot(n+496,i+324)/295,.76-Math.hypot(n-403,i-168)/300),g=Math.max(x,ve(.48,.9,Oe(i*.0015,n*.0015))*ve(330,780,r)*.84),m=g*(138+150*d+87*f+53*p+28*Jr(n*.052,i*.052)+5*Jr(e*.12,t*.12)),M=me(c,u,ve(186,330,r))+m*.91,y=ve(160,258,r)*(1-ve(254,370,r));if(M+=y*(20+19*o+14*a+4*l)*(1-ve(-120,0,t)),M+=g*23*(Jr((e+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(M+=ve(-245,-332,t)*(1-ve(-330,-500,t))*(10+32*Jr(n*.007,i*.004))),t>-90&&t<450){let v=Math.abs(e-Ai(t))+(a-.5)*3;M=me(M,Math.min(M,-1.12+.3*v+.008*v*v+.4*(l-.5)),(1-ve(310,450,t))*ve(-90,-26,t)*(1-ve(14,42,v)))}return M}var n0=(e,t)=>Y(e,t)<.68;function Bu(e,t){let n=Y(e,t);return n>150?"High snowfields":n>82?"Alpine ridge":n<0?"Open water":n<2?"Water\u2019s edge":Oe(e*.008+31,t*.008)>.54?"Fir forest":e>180?"Golden steppe":"Wildflower meadow"}var mr=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],Ol=(e,t)=>e>-1480&&e<-100&&t>-290&&t<760&&Math.sqrt(e*e*.68+(t+155)**2)>250&&Y(e,t)<0;function gr(e,t){let n=Math.round(e/68),i=Math.round(t/68),r=[];for(let s=n-2;s<=n+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*_t(s,o)-18,l=o*68+36*_t(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=Y(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-e,l-t)})}return r.sort((s,o)=>s.d-o.d)}var Pe=96,Bl=(e,t)=>Oe(e*.25,t*.25),Ei=(e,t)=>{let n=_t(e,t)*2147483647|0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296},en=(e,t)=>Oe(e*.008+31,t*.008);function Bs(e,t,n=Ei(e+658,t),i=395){let r=[],s=e*Pe,o=t*Pe;function a(l,c,h,u,d,f,p=!1){r.push({id:Math.round(l*100)+","+Math.round(h*100),x:l,y:c,z:h,size:u,angle:d,shade:f,planted:p,radius:.045+u*.013})}for(let l=0;l<i;l++){let c=s+n()*Pe,h=o+n()*Pe,u=n(),d=n(),f=n()*Math.PI,p=n(),x=en(c,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let g=Y(c,h);if(g<1.3||g>108+p*23||Math.hypot(c-63,h-70)<6)continue;let m=5+d*10+3*x;a(c,g-.59,h,m,f,p)}if(e===0&&t===-1||e===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/Pe)===e&&a(l,Y(l,c)-.32,c,h,0,.55,!0);return r}var kv=["north","northeast","east","southeast","south","southwest","west","northwest"];function Ci(e,t){return(Math.atan2(e,-t)*180/Math.PI+360)%360}var Ri=e=>kv[Math.round(e/45)%8];function i0(e,t){return t>-26&&t<310&&Math.abs(e-Ai(t))<14}var r0=(e,t)=>Ol(e,t)?{name:"Loch Sentinel"}:{};function s0(e,t,n=40){if(Y(e,t)<0)return{distance:0,bearing:null,toward:"here",flowing:i0(e,t),...r0(e,t)};for(let i=2;i<=n;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(Y(e+l,t+c)<0){let h=Ci(l,c);s||(s={distance:i,bearing:Math.round(h),toward:Ri(h),flowing:i0(e+l,t+c),...r0(e+l,t+c)})}}if(s)return s}return null}function Hu(e){let t=7.25+Math.max(0,e)*24/18e6,n=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:n,hour:i,phase:r}}var Jo=({day:e,hour:t})=>((e-1)*24+t-7.25)*18e6/24;function o0({day:e,hour:t,phase:n}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=Wu({day:e,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${e} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${n}${a}`}function a0(e,t=Date.now,n=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=n(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return Hu(i===void 0?t()-e:n()-i)}}}var Vu=8,l0=10,Uv=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],Gu=(e,t)=>(e%t+t)%t,Wu=({day:e,hour:t})=>Uv[Gu((t<5?e-1:e)-l0,Vu)];function Nv({day:e,hour:t}){let n=Gu(e-1+t/24-l0,Vu)/Vu,i=Vl(Gu(t-24*n,24)),r=(1+Math.cos(2*Math.PI*n))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:n,lit:r,light:r*s*s*(3-2*s)}}function Vl(e){let t=(e-6)*Math.PI/12,n=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*n,z:1.1*n-.88,dusk:1-i(Math.abs(n)/.44),night:1-i((n+.26)/.33)}}function Fv({day:e,hour:t}){return((e-1)*24+t-7.25)*18e6/24e3*95e-5%10}function c0(e,t=0){let n=t===1?17.5:t===2?7.25:e.hour;return{...Vl(n),drift:Fv(e),moon:Nv({day:e.day,hour:n})}}var jr=1e3,Kr={wolf:{name:"a wolf howling",slot:480*jr,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*jr,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*jr,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},jo=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],Ov=(e,t)=>{for(let n=0;n<e.length;n+=2){let[i,r]=[e[n],e[n+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},Xu=["wolf","owl","thrush"],_n=(e,t,n,i)=>_t(t*31+i,Xu.indexOf(e)*7919+n);function Bv(e,t,n){let{cell:i,share:r}=Kr[e],s=Xu.indexOf(e)*101;if(_t(t+s,n-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*_t(t*13+o,n+57))*i,l=(n+.1+.8*_t(t+91,n*13+o+s))*i,c=Y(a,l);if(c>1.3&&c<105&&en(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|n&1023}}return null}var Vs=new Map;function Vv(e,t,n){let{cell:i,reach:r}=Kr[e],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((n-r)/i);a<=Math.floor((n+r)/i);a++){let l=e+o+","+a;Vs.has(l)||(Vs.size>4e3&&Vs.clear(),Vs.set(l,Bv(e,o,a))),Vs.get(l)&&s.push(Vs.get(l))}return s}function*Gv(e){let{slot:t,chance:n}=Kr.wolf;if(_n("wolf",e,0,0)>n)return;let i=e*t+_n("wolf",e,0,1)*t*.75,r=Math.floor(_n("wolf",e,0,2)*jo.length),s=1+Math.floor(_n("wolf",e,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=jo[r],c=(_n("wolf",e,o,4)-.5)*90,h=(_n("wolf",e,o,5)-.5)*90;yield{at:i,x:a+c,y:Y(a+c,l+h)+1,z:l+h,id:`wolf:${e}:${o}`},i+=(10+9*_n("wolf",e,o,6))*jr,_n("wolf",e,o,7)<.45&&(r=(r+1+Math.floor(_n("wolf",e,o,8)*(jo.length-1)))%jo.length)}if(_n("wolf",e,0,10)<.3){let[o,a]=jo[r];yield{at:i+4*jr,x:o,y:Y(o,a)+1,z:a,id:`wolf:${e}:pack`,kind:"pack"}}}function Hv(e,t){let{reach:n,shy:i}=Kr[e];return t>=n||t<i?0:(1-t/n)**1.4}function qu(e,t,n,i){let r=[];function s(o,a,l){if(a.at<=e||a.at>t||a.at<0||!Ov(Kr[o].hours,Hu(a.at).hour))return;let c=Math.hypot(a.x-n,a.z-i),h=Hv(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of Xu){let{slot:a,chance:l}=Kr[o];for(let c=Math.max(0,Math.floor(e/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of Gv(c))s(h.kind||o,h,_n("wolf",c,1,9));else for(let h of Vv(o,n,i))_n(o,c,h.who,0)>l||s(o,{at:(c+.85*_n(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},_n(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function h0(e,t,n,i=90*jr){return qu(e-i,e,t,n).reverse().map(r=>({heard:Kr[r.kind].name,toward:Ri(Ci(r.x-t,r.z-n)),from:r.d<40?"close by":r.d<400?"some way off":"far away",secondsAgo:Math.round((e-r.at)/jr)}))}function Yu(e,t,n){let i=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate);return n(i.getChannelData(0),e.sampleRate),i}function xr(e,t){let n=t.x-e.x,i=t.z-e.z,r=Math.cos(e.yaw),s=Math.sin(e.yaw);return{x:n*r-i*s,y:(t.y??0)-(e.y??0),z:n*s+i*r}}function u0(e){let t=e.createPanner(),n=e.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,n.gain.value=0;let i=Yu(e,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[l+u]+=(Math.random()*2-1)*c*Math.exp(-u/h)}}),r=Yu(e,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=e.createBufferSource(),l=e.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(n),a.start()}return n.connect(t).connect(e.destination),{out:t,gain:n,audio:e}}function Hl(e,t="sounds/squirrel.ogg",n=2.5){let i=e.createPanner(),r=e.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=n,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(e.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>e.decodeAudioData(s)).then(s=>{let o=e.createBufferSource();o.buffer=Yu(e,Xv(s.duration),a=>qv(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:e}}var Wv=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],f0=e=>e>8?[{rate:1,rest:.8}]:Wv,Xv=e=>f0(e).reduce((t,{rate:n,rest:i})=>t+e/n+i,0);function qv(e,t){let n=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of f0(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&n+c<e.length;c++){let h=c*s,u=Math.floor(h),d=Math.min(1,c/l,(a-c)/l);e[n+c]=(i[u]+(i[u+1]-i[u])*(h-u))*d}n+=a+Math.floor(o*r)}}var Wi={count:12,long:1.4,reach:1.9,beat:.85};function d0(e=Math.random){let t=null,n=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(n=Wi.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(n=Math.min(n+a,Wi.reach),!a||n<Wi.reach||o-i<Wi.beat)?null:(n=0,i=o,r=(r+1+Math.floor(e()*(Wi.count-1)))%Wi.count,r)}}function p0(e){if(!(e>0))return{shallow:0,deep:0};let t=ve(2.5,13,e);return{shallow:1-.65*t,deep:t}}var Gl=new Map;async function m0(e,t,n,i,r,s=6){try{Gl.has(t)||Gl.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>e.decodeAudioData(h)));let o=e.createBufferSource(),a=e.createGain(),l=e.createPanner(),c=xr(n,i);o.buffer=await Gl.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(e.destination),o.onended=()=>l.disconnect(),o.start()}catch{Gl.delete(t)}}function Gs({out:e,gain:t,audio:n},i,r,s){let o=n.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=xr(i,r);e.positionX.setTargetAtTime(a.x,o,.06),e.positionY.setTargetAtTime(a.y,o,.06),e.positionZ.setTargetAtTime(a.z,o,.06)}var g0=e=>ve(4.8,6,e)*(1-ve(18,19.4,e))*(1-.5*ve(8,11,e));var Ko=30,Qr=-1.31,Ii=1.62;function Zu(e,t){Object.assign(e,{y:Math.max(t,Qr),vy:0,air:Ko,swimming:t<Qr,under:!1,airborne:!1,crouch:0})}function x0(e,t,n,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-Qr,c=Math.max(t,Qr);if(Number.isFinite(e.y)||Zu(e,t),i&&!e.airborne&&!e.swimming&&!l&&t>-.65&&(e.vy=5.35,e.airborne=!0),e.airborne&&(e.y+=e.vy*n-5.6*n*n,e.vy-=11.2*n,e.y<=c&&e.vy<=0&&(e.y=c,l||(e.landed=-e.vy),e.vy=0,e.airborne=!1)),e.swimming=l&&!e.airborne,!e.airborne)if(e.swimming){let h=r?3.6:s?-2.65:0;e.y=It(Math.min(e.y,Qr)+h*n,t,Qr),!r&&!s&&e.y>-Ii&&(e.y=Math.min(Qr,e.y+n*1.2))}else e.y=t;return e.crouch+=((o&&t>-.48&&!e.airborne?1:0)-e.crouch)*(1-Math.exp(-n*15)),e.under=e.swimming&&e.y+Ii<0,e.air=It(e.air+n*(e.under?-1:8),0,Ko),e.air<=0}var Wl=Math.PI*2,v0=e=>e*e*(3-2*e);function y0(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*v0((t-i)/(s-i))}return e.at(-1)[1]}function Qo(e,t,n,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:u=0,wander:d=6e-4},f){let p=Math.floor(i*t),x=Math.floor(n*t),g=f()*Wl,m=o.slice(),M=0,y=0,v=0,T=0,w=0;for(let S=0;S<p&&x+S<e.length;S++){let C=S/t;y+=(f()-.5)*d-y*4e-4,w+=(f()*2-1-w)*.004;let b=y0(r,C)*(1+l*Math.sin(Wl*c*C+g)+y+w*u*.12);if(M+=Wl*b/t,a&&S%64===0)for(let E=0;E<o.length;E++){m[E]=0;for(let[R,z,U]of a)m[E]+=o[E]*U*Math.exp(-(((b*(E+1)-R)/z)**2))}let _=0;for(let E=0;E<o.length;E++)b*(E+1)<t*.46&&(_+=m[E]*Math.sin(M*(E+1)+w*u*(E+1)*4));v+=(f()*2-1-v)*.25,T+=(v-T)*.2,e[x+S]+=(_*(1+w*u*5)+(v-T*.5)*h)*y0(s,C)}}var Xl=(e,t)=>new Float32Array(Math.floor(e*t));function yr(e,t=.9){let n=0;for(let i of e)n=Math.max(n,Math.abs(i));if(n)for(let i=0;i<e.length;i++)e[i]*=t/n;return e}function M0(e,t){let n=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,n*.5],[i,n]],l=Xl(o+.1,e);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,n*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,n*.93],[o,n*.45]),Qo(l,e,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),yr(l)}function _0(e,t){let n=300+60*t(),i=Xl(4,e);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])Qo(i,e,r,{seconds:s,pitch:[[0,n*o*.93],[s*.3,n*o],[s,n*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return yr(i)}function w0(e,t){let n=Xl(10,e),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();Qo(n,e,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let u=s*l[Math.floor(t()*6)],d=u*(t()<.5?1.16:.84),f=.07+.13*t(),p=(.35+.5*t())*(1-h/(c+2));Qo(n,e,a,{seconds:f,pitch:[[0,u],[f*.45,d],[f,u*1.02]],loud:[[0,0],[f*.35,p],[f,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&Qo(n,e,a+.015,{seconds:f,pitch:[[0,d*1.26],[f,u*1.31]],loud:[[0,0],[f*.5,p*.4],[f,0]],tones:[1]},t),a+=f*(.75+.5*t())}i+=2.7+.8*t()}return yr(n)}function b0(e,t,n){let i=Math.floor(t*.8),r=Math.floor(e*t),s=new Float32Array(r+i);n(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return yr(s.slice(0,r),.8)}var S0=(e,t)=>b0(11,e,n=>{let i=0,r=0;for(let s=0;s<n.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,n[s]=(i-r)*(.34+.07*Math.sin(s/e*1.9)+.05*Math.sin(s/e*5.3));for(let s=0;s<n.length/e*46;s++){let o=Math.floor(t()*(n.length-e*.12)),a=320+1250*t()**1.8,l=e*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),u=0;for(let d=0;d<l*5;d++)u+=Wl*a*(1+h*d)/e,n[o+d]+=Math.sin(u)*c*Math.min(1,d/(e*.0015))*Math.exp(-d/l)}}),T0=(e,t)=>b0(17,e,n=>{let i=0;for(;i<n.length/e-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*e;l++){let c=Math.floor(i*e)+l;if(c>=n.length)break;let h=l/(s*e),u=h<.3?v0(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,n[c]+=(o-a)*u*r}i+=1.5+1.7*t()}});function $u(e,t,n=3.2){let i=Xl(n,e),r=0;for(let o=0;o<i.length;o++){let a=o/e;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/e),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*e),l=1.1*Math.exp(-a/e);for(let c=0;c<e*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(e*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var ql=22050,A0={wolf:M0,owl:_0,thrush:w0},E0=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],Yv={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function C0(e,t=()=>1){let n=e.createBiquadFilter(),i=e.createGain(),r=e.createConvolver(),s=Math.random;n.type="lowpass",n.frequency.value=2e4,i.connect(n).connect(e.destination);let o=(P,F=ql)=>{let V=e.createBuffer(P.length,P[0].length,F);return P.forEach((k,W)=>V.copyToChannel(k,W)),V},a=Object.fromEntries(["wind","streams","animals"].map(P=>[P,e.createGain()]));for(let P in a)a[P].connect(i);r.normalize=!1;let l=e.sampleRate;r.buffer=o([$u(l,s),$u(l,s)],l),r.connect(a.animals);let c=()=>{let P=e.createPanner();return P.panningModel="HRTF",P.rolloffFactor=0,P};function h(P,F,V,k=.06){let W=xr(F,V),$=Math.hypot(W.x,W.y,W.z)||1,tt=e.currentTime;P.positionX.setTargetAtTime(W.x/$,tt,k),P.positionY.setTargetAtTime(W.y/$,tt,k),P.positionZ.setTargetAtTime(W.z/$,tt,k)}function u(P,F){let V=e.createBufferSource(),k=e.createGain();return V.buffer=o([P]),V.loop=!0,k.gain.value=0,V.connect(k).connect(F),V.start(0,s()*V.buffer.duration),k}let d=new Float32Array(ql*9);for(let P=0;P<d.length;P++)d[P]=s()-.5;let f=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:P,hz:F,sway:V,every:k})=>{let W=e.createBiquadFilter(),$=e.createOscillator(),tt=e.createGain();return W.type=P,W.frequency.value=F,W.Q.value=.5,$.frequency.value=1/k,tt.gain.value=F*V,$.connect(tt).connect(W.frequency),$.start(),W.connect(a.wind),u(d,W)}),p=[{flowing:!0,make:S0,reach:38,gain:.5},{flowing:!1,make:T0,reach:16,gain:.3}].map(P=>{let F=c();return F.connect(a.streams),{...P,p:F,level:u(P.make(ql,s),F)}}),x=(P,F)=>fetch("sounds/"+P).then(V=>V.ok?V.arrayBuffer():Promise.reject(V.status)).then(V=>e.decodeAudioData(V)).then(V=>{let k=e.createBufferSource(),W=e.createGain();return W.gain.value=0,k.buffer=V,k.loop=!0,k.connect(W).connect(F),k.start(0,s()*V.duration),W}).catch(()=>null),g=null,m=null,M=null;x("forest-day.ogg",a.animals).then(P=>g=P),x("underwater.ogg",e.destination).then(P=>m=P),x("deep.ogg",e.destination).then(P=>M=P);let y={wolf:[],owl:[],thrush:[],pack:[]},v=[1,2,3].flatMap(()=>Object.keys(A0));function T(){let P=v.shift();P&&(y[P].push(o([A0[P](ql,s)])),setTimeout(T,120))}T();function w(P,F,V){let k=P.sampleRate,W=Math.floor(F*k),$=Math.min(P.length-W,Math.floor(V*k)),tt=new Float32Array($),pt=k*.12;for(let Dt=0;Dt<P.numberOfChannels;Dt++){let jt=P.getChannelData(Dt);for(let kt=0;kt<$;kt++)tt[kt]+=jt[W+kt]}yr(tt);for(let Dt=0;Dt<$;Dt++)tt[Dt]*=Math.min(1,Dt/pt,($-1-Dt)/(pt*3));return o([tt],k)}let S={wolf:[],thrush:[],pack:[]};for(let P of new Set(E0.map(F=>F[1])))fetch("sounds/"+P).then(F=>F.ok?F.arrayBuffer():Promise.reject(F.status)).then(F=>e.decodeAudioData(F)).then(F=>{for(let[V,k,W,$]of E0)k===P&&S[V].push(w(F,W,$))}).catch(()=>{});let C=new Set;function b(P,F){let V=S[P.kind]?.length?S[P.kind]:y[P.kind].length?y[P.kind]:P.kind==="pack"?y.wolf:[];if(!V.length)return;let{gain:k,echo:W,dulls:$}=Yv[P.kind],tt=e.createBufferSource(),pt=e.createBiquadFilter(),Dt=e.createGain(),jt=e.createGain(),kt=c();tt.buffer=V[Math.floor(P.at%1009/1009*V.length)],tt.playbackRate.value=.94+.12*((P.seed*7+P.at%977/977)%1),pt.type="lowpass",pt.frequency.value=Math.max(900,9e3/(1+P.d/$)),Dt.gain.value=k*P.loud,jt.gain.value=k*P.loud*W*(.5+Math.min(1,P.d/900)),tt.connect(pt),pt.connect(Dt).connect(kt).connect(a.animals),pt.connect(jt).connect(r);let J={p:kt,at:P};C.add(J),h(kt,F,P,.001),tt.onended=()=>{C.delete(J),kt.disconnect(),jt.disconnect()},tt.start()}let _=null,E=d0(s);fetch("sounds/strokes.ogg").then(P=>P.ok?P.arrayBuffer():Promise.reject(P.status)).then(P=>e.decodeAudioData(P)).then(P=>_=P).catch(()=>{});function R(P){let F=e.createBufferSource(),V=e.createGain();F.buffer=_,F.playbackRate.value=.94+.12*s(),V.gain.value=1.5*t("streams")*(.7+.3*s()),F.connect(V).connect(e.destination),F.onended=()=>V.disconnect(),F.start(0,P*Wi.long,Wi.long-.02)}let z=null,U=0;return{calling:C,real:S,draw(P,F){for(let{p:J,at:nt}of C)h(J,P,nt);let V=e.currentTime,k=E(P,V);k!==null&&_&&e.state==="running"&&R(k);for(let J in a)a[J].gain.setTargetAtTime(t(J),V,.08);if(V<U||e.state!=="running")return;U=V+.25,n.frequency.setTargetAtTime(P.under?420:2e4,V,.12),i.gain.setTargetAtTime(P.under?.5:1,V,.12);let W=p0(P.under?-(P.y+Ii):0),$=P.under?.4:.12;m?.gain.setTargetAtTime(1.4*W.shallow*t("streams"),V,$),M?.gain.setTargetAtTime(1.6*W.deep*t("streams"),V,$);let tt=Y(P.x,P.z),pt=tt>1?ve(.42,.62,en(P.x,P.z)):0,Dt=ve(30,130,tt);f[0].gain.setTargetAtTime(.12+.2*Dt,V,1.5),f[1].gain.setTargetAtTime(.012+.075*pt+.06*Dt,V,1.5),g?.gain.setTargetAtTime(.75*g0(F.hour)*(.12+.88*pt)*(1-Dt),V,2);let jt=s0(P.x,P.z);for(let J of p){let nt=jt&&jt.flowing===J.flowing?Math.max(0,1-jt.distance/J.reach):0;if(J.level.gain.setTargetAtTime(J.gain*nt**1.7,V,.4),nt){let gt=(jt.bearing??0)*Math.PI/180,Bt=Math.max(jt.distance,.01);h(J.p,P,{x:P.x+Math.sin(gt)*Bt,y:(P.y??0)-1,z:P.z-Math.cos(gt)*Bt},.3)}}let kt=Jo(F);if((z===null||kt<z-1e3||kt-z>4e3)&&(z=kt-250),kt>z){for(let J of qu(z,kt,P.x,P.z))b(J,P);z=kt}}}}var Zv=60,$v=e=>Math.max(0,Math.min(1,3.2/Math.max(e,3.2)))*Math.max(0,Math.min(1,(Zv-e)/15)),ta=16e3;function Jv(e,t=ta){let n=new DataView(new ArrayBuffer(44+e.length*2)),i=(r,s)=>[...s].forEach((o,a)=>n.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),n.setUint32(4,36+e.length*2,!0),i(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,e.length*2,!0),e.forEach((r,s)=>n.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),n.buffer}function jv(e,t=ta){if(e.length<t*.3)return!1;let n=Math.floor(t/20),i=0;for(let r=0;r+n<=e.length;r+=n){let s=0;for(let o=r;o<r+n;o++)s+=e[o]**2;Math.sqrt(s/n)>.008&&i++}return i>=4}function R0(e,t=ta){let n=0,i=0;for(let r of e)n=Math.max(n,Math.abs(r)),i+=r*r;return{seconds:e.length/t,loud:Math.sqrt(i/(e.length||1)),peak:n}}function Kv(e){let{peak:t}=R0(e),n=t>.001?Math.min(20,.85/t):1;return n>1.05?e.map(i=>i*n):e}async function Qv(e,{limit:t=4e3,every:n=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=n){if(s=e().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(n)}return!1}function I0({say:e,toast:t,mark:n,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(v,T){if(!o)return;let w=(s.get(v.id)||Promise.resolve()).then(()=>c(v,T)).catch(()=>{});s.set(v.id,w)}async function c(v,T){let w=await fetch("/trail/voice/"+encodeURIComponent(T));if(!w.ok)return;let S=await o.decodeAudioData(await w.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),b=o.createGain(),_=o.createPanner();_.panningModel="HRTF",_.rolloffFactor=0,b.gain.value=0,C.buffer=S,C.connect(b).connect(_).connect(o.destination);let E={speaker:v,gain:b,side:_};r.set(T,E),h(E,.001),await new Promise(R=>{C.onended=R,C.start()}),r.delete(T),_.disconnect()}function h({speaker:v,gain:T,side:w},S=.08){if(!a)return;let C=v.at(),b=xr(a,C),_=Math.hypot(b.x,b.y,b.z)||1,E=o.currentTime;T.gain.setTargetAtTime(1.1*i()*$v(_)*(a.under?.25:1),E,S),w.positionX.setTargetAtTime(b.x/_,E,S),w.positionY.setTargetAtTime(b.y/_,E,S),w.positionZ.setTargetAtTime(b.z/_,E,S)}let u;function d(v,T){let w=o?.state==="running"?o:u||=new AudioContext,S=w.createOscillator(),C=w.createGain(),b=w.currentTime;S.frequency.setValueAtTime(v,b),S.frequency.linearRampToValueAtTime(T,b+.07),C.gain.setValueAtTime(0,b),C.gain.linearRampToValueAtTime(.09,b+.008),C.gain.linearRampToValueAtTime(0,b+.08),S.connect(C).connect(w.destination),S.start(b),S.stop(b+.09)}let f=!1,p=!1,x="",g=null;async function m(){if(f||p)return;f=!0;let v;try{v=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return f=!1,t("The browser needs your OK to use the microphone")}let T=()=>v.getTracks().forEach(z=>z.stop());if(x=v.getAudioTracks()[0]?.label||"unnamed",!f)return T();n("One moment\u2026");let w=o||(u||=new AudioContext),S=w.createAnalyser(),C=w.createMediaStreamSource(v),b=new Float32Array(S.fftSize);await w.resume(),C.connect(S);let _=await Qv(()=>f?(S.getFloatTimeDomainData(b),b):[1]);if(C.disconnect(),!f||!_){T(),n(""),f=!1,_||t("No sound from the microphone. Is it muted?");return}let E=new MediaRecorder(v),R=[];E.ondataavailable=z=>R.push(z.data),E.onstop=async()=>{T(),d(660,440),n(""),p=!0;try{await y(new Blob(R,{type:E.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}p=!1,n("")},E.onstart=()=>{d(620,930),n("Listening \xB7 let go of V when you\u2019re done")},E.start(),g=E,setTimeout(()=>g===E&&M(),28e3)}function M(){f=!1;let v=g;g=null,v?.state==="recording"&&setTimeout(()=>v.state==="recording"&&v.stop(),400)}async function y(v){let T=o||new AudioContext,w=await T.decodeAudioData(await v.arrayBuffer());o||T.close();let S=new OfflineAudioContext(1,Math.max(1,Math.ceil(w.duration*ta)),ta),C=S.createBufferSource();C.buffer=w,C.connect(S.destination),C.start();let b=(await S.startRendering()).getChannelData(0),_=R0(b);if(console.info("Microphone:",x,_.seconds.toFixed(1)+" s, loudness "+_.loud.toFixed(3)+", peak "+_.peak.toFixed(2)),!jv(b))return t("I didn\u2019t hear anything. Hold V while you talk");n("\u2026");let E=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:Jv(Kv(b))});if(E.status===404)return t("This shore has no ears yet. Press T to type");if(!E.ok)throw Error();let{text:R}=await E.json();for(;R;){let z=R.length<=200?R:R.slice(0,R.lastIndexOf(" ",200)+1||200);e(z.trim()),R=R.slice(z.length),R&&await new Promise(U=>setTimeout(U,700))}}return{press:m,release:M,heard:l,listen:v=>o=v,draw(v){a=v;for(let T of r.values())h(T)}}}var im=0,zf=1,rm=2;var Df=1,sm=2,Ui=3,Ki=0,yn=1,Le=2,nr=0,ss=1,Pr=2,Lf=3,kf=4,om=5,Er=100,am=101,lm=102,cm=103,hm=104,um=200,fm=201,dm=202,pm=203,yc=204,vc=205,mm=206,gm=207,xm=208,ym=209,vm=210,Mm=211,_m=212,wm=213,bm=214,Vc=0,Gc=1,Hc=2,os=3,Wc=4,Xc=5,qc=6,Yc=7,Zc=0,Sm=1,Tm=2,ir=0,Am=1,Em=2,Cm=3,Rm=4,Im=5,Pm=6,zm=7;var Uf=300,us=301,fs=302,$c=303,Jc=304,Fa=306,ao=1e3,Tr=1001,Mc=1002,wn=1003,Dm=1004;var Oa=1005;var nn=1006,jc=1007;var zr=1008,Ba=1008,pi=1009,Nf=1010,Ff=1011,xo=1012,Kc=1013,Dr=1014,mi=1015,yo=1016,Qc=1017,th=1018,vo=1020,Of=35902,Bf=35899,Vf=1021,Gf=1022,Jn=1023,lo=1026,Mo=1027,eh=1028,nh=1029,Hf=1030,ih=1031;var rh=1033,Va=33776,Ga=33777,Ha=33778,Wa=33779,sh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,yh=37814,vh=37815,Mh=37816,_h=37817,wh=37818,bh=37819,Sh=37820,Th=37821,Ah=36492,Eh=36494,Ch=36495,Rh=36283,Ih=36284,Ph=36285,zh=36286;var ua=2300,_c=2301,xc=2302,bf=2400,Sf=2401,Tf=2402;var Lm=3200,km=3201;var Dh=0,Um=1,gi="",gn="srgb",as="srgb-linear",fa="linear",ge="srgb";var rs=7680;var Af=519,Nm=512,Fm=513,Om=514,Wf=515,Bm=516,Vm=517,Gm=518,Hm=519,wc=35044,Lh=35048;var Xf="300 es",ui=2e3,da=2001;var Qi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ju=Math.PI/180,pa=180/Math.PI;function Ar(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ie(e,t,n){return Math.max(t,Math.min(n,e))}function tM(e,t){return(e%t+t)%t}function ju(e,t,n){return(1-n)*e+n*t}function zi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Me(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Ot=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=p,t[n+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*x,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,m*M);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}let v=a*M;if(l=l*g+d*v,c=c*g+f*v,h=h*g+p*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[n]=a*p+h*u+l*f-c*d,t[n+1]=l*p+h*d+c*u-a*f,t[n+2]=c*p+h*f+a*d-l*u,t[n+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(P0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(P0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ku.copy(this).projectOnVector(t),this.sub(Ku)}reflect(t){return this.sub(Ku.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ku=new O,P0=new kn,Zt=class e{constructor(t,n,i,r,s,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],g=r[3],m=r[6],M=r[1],y=r[4],v=r[7],T=r[2],w=r[5],S=r[8];return s[0]=o*x+a*M+l*T,s[3]=o*g+a*y+l*w,s[6]=o*m+a*v+l*S,s[1]=c*x+h*M+u*T,s[4]=c*g+h*y+u*w,s[7]=c*m+h*v+u*S,s[2]=d*x+f*M+p*T,s[5]=d*g+f*y+p*w,s[8]=d*m+f*v+p*S,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=f*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Qu.makeScale(t,n)),this}rotate(t){return this.premultiply(Qu.makeRotation(-t)),this}translate(t,n){return this.premultiply(Qu.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qu=new Zt;function qf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ma(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Wm(){let e=ma("canvas");return e.style.display="block",e}var z0={};function co(e){e in z0||(z0[e]=!0,console.warn(e))}function Xm(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var D0=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eM(){let e={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ge&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(r.r=oo(r.r),r.g=oo(r.g),r.b=oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[as]:{primaries:t,whitePoint:i,transfer:fa,toXYZ:D0,fromXYZ:L0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:D0,fromXYZ:L0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),e}var ae=eM();function ji(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function oo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Hs,bc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=ma("canvas")),Hs.width=t.width,Hs.height=t.height;let r=Hs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ma("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ji(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nM=0,ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(tf(r[o].image)):s.push(tf(r[o]))}else s=tf(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function tf(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?bc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var iM=0,ef=new O,xn=class e extends Qi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Tr,r=Tr,s=nn,o=zr,a=Jn,l=pi,c=e.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=Ar(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ef).x}get height(){return this.source.getSize(ef).y}get depth(){return this.source.getSize(ef).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case Tr:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case Tr:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Uf;xn.DEFAULT_ANISOTROPY=1;var ce=class e{constructor(t=0,n=0,i=0,r=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,v=(f+1)/2,T=(m+1)/2,w=(h+d)/4,S=(u+x)/4,C=(p+g)/4;return y>v&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=S/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=S/s,r=C/s),this.set(i,r,s,n),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ie(this.x,t.x,n.x),this.y=ie(this.y,t.y,n.y),this.z=ie(this.z,t.z,n.z),this.w=ie(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ie(this.x,t,n),this.y=ie(this.y,t,n),this.z=ie(this.z,t,n),this.w=ie(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends Qi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ce(0,0,t,n),this.scissorTest=!1,this.viewport=new ce(0,0,t,n);let r={width:t,height:n,depth:i.depth},s=new xn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new ho(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Sc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ga=class extends xn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends xn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(li.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(li.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=li.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(s,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yl.copy(i.boundingBox)),Yl.applyMatrix4(t.matrixWorld),this.union(Yl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),Zl.subVectors(this.max,ea),Ws.subVectors(t.a,ea),Xs.subVectors(t.b,ea),qs.subVectors(t.c,ea),vr.subVectors(Xs,Ws),Mr.subVectors(qs,Xs),ts.subVectors(Ws,qs);let n=[0,-vr.z,vr.y,0,-Mr.z,Mr.y,0,-ts.z,ts.y,vr.z,0,-vr.x,Mr.z,0,-Mr.x,ts.z,0,-ts.x,-vr.y,vr.x,0,-Mr.y,Mr.x,0,-ts.y,ts.x,0];return!nf(n,Ws,Xs,qs,Zl)||(n=[1,0,0,0,1,0,0,0,1],!nf(n,Ws,Xs,qs,Zl))?!1:($l.crossVectors(vr,Mr),n=[$l.x,$l.y,$l.z],nf(n,Ws,Xs,qs,Zl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new O,new O,new O,new O,new O,new O,new O,new O],li=new O,Yl=new Di,Ws=new O,Xs=new O,qs=new O,vr=new O,Mr=new O,ts=new O,ea=new O,Zl=new O,$l=new O,es=new O;function nf(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){es.fromArray(e,s);let a=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),l=t.dot(es),c=n.dot(es),h=i.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rM=new Di,na=new O,rf=new O,tr=class{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):rM.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let n=na.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(na,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(rf)),this.expandByPoint(na.copy(t.center).sub(rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qi=new O,sf=new O,Jl=new O,_r=new O,of=new O,jl=new O,af=new O,xa=class{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=qi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){sf.copy(t).add(n).multiplyScalar(.5),Jl.copy(n).sub(t).normalize(),_r.copy(this.origin).sub(sf);let s=t.distanceTo(n)*.5,o=-this.direction.dot(Jl),a=_r.dot(this.direction),l=-_r.dot(Jl),c=_r.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sf).addScaledVector(Jl,d),f}intersectSphere(t,n){qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,n,i,r,s){of.subVectors(n,t),jl.subVectors(i,t),af.crossVectors(of,jl);let o=this.direction.dot(af),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,t);let l=a*this.direction.dot(jl.crossVectors(_r,jl));if(l<0)return null;let c=a*this.direction.dot(of.cross(_r));if(c<0||l+c>o)return null;let h=-a*_r.dot(af);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class e{constructor(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g)}set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/Ys.setFromMatrixColumn(t,0).length(),s=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=p+f*c,n[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d+x*a,n[4]=p*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-p,n[6]=x+d*a,n[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d-x*a,n[4]=-o*u,n[8]=p+f*a,n[1]=f+p*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+x,n[1]=l*u,n[5]=x*c+d,n[9]=f*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=x-d*u,n[8]=p*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+x,n[5]=o*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=a*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sM,t,oM)}lookAt(t,n,i){let r=this.elements;return Dn.subVectors(t,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),wr.crossVectors(i,Dn),wr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),wr.crossVectors(i,Dn)),wr.normalize(),Kl.crossVectors(Dn,wr),r[0]=wr.x,r[4]=Kl.x,r[8]=Dn.x,r[1]=wr.y,r[5]=Kl.y,r[9]=Dn.y,r[2]=wr.z,r[6]=Kl.z,r[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],y=i[7],v=i[11],T=i[15],w=r[0],S=r[4],C=r[8],b=r[12],_=r[1],E=r[5],R=r[9],z=r[13],U=r[2],P=r[6],F=r[10],V=r[14],k=r[3],W=r[7],$=r[11],tt=r[15];return s[0]=o*w+a*_+l*U+c*k,s[4]=o*S+a*E+l*P+c*W,s[8]=o*C+a*R+l*F+c*$,s[12]=o*b+a*z+l*V+c*tt,s[1]=h*w+u*_+d*U+f*k,s[5]=h*S+u*E+d*P+f*W,s[9]=h*C+u*R+d*F+f*$,s[13]=h*b+u*z+d*V+f*tt,s[2]=p*w+x*_+g*U+m*k,s[6]=p*S+x*E+g*P+m*W,s[10]=p*C+x*R+g*F+m*$,s[14]=p*b+x*z+g*V+m*tt,s[3]=M*w+y*_+v*U+T*k,s[7]=M*S+y*E+v*P+T*W,s[11]=M*C+y*R+v*F+T*$,s[15]=M*b+y*z+v*V+T*tt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+n*l*f-n*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+g*(+n*c*u-n*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+m*(-r*a*h-n*l*u+n*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,y=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,v=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,T=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,w=n*M+i*y+r*v+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=M*S,t[1]=(x*d*s-u*g*s-x*r*f+i*g*f+u*r*m-i*d*m)*S,t[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*m+i*l*m)*S,t[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*f-i*l*f)*S,t[4]=y*S,t[5]=(h*g*s-p*d*s+p*r*f-n*g*f-h*r*m+n*d*m)*S,t[6]=(p*l*s-o*g*s-p*r*c+n*g*c+o*r*m-n*l*m)*S,t[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*f+n*l*f)*S,t[8]=v*S,t[9]=(p*u*s-h*x*s-p*i*f+n*x*f+h*i*m-n*u*m)*S,t[10]=(o*x*s-p*a*s+p*i*c-n*x*c-o*i*m+n*a*m)*S,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*f-n*a*f)*S,t[12]=T*S,t[13]=(h*x*r-p*u*r+p*i*d-n*x*d-h*i*g+n*u*g)*S,t[14]=(p*a*r-o*x*r-p*i*l+n*x*l+o*i*g-n*a*g)*S,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*d+n*a*d)*S,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,g=o*u,m=a*u,M=l*c,y=l*h,v=l*u,T=i.x,w=i.y,S=i.z;return r[0]=(1-(x+m))*T,r[1]=(f+v)*T,r[2]=(p-y)*T,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(d+m))*w,r[6]=(g+M)*w,r[7]=0,r[8]=(p+y)*S,r[9]=(g-M)*S,r[10]=(1-(d+x))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=Ys.set(r[0],r[1],r[2]).length(),o=Ys.set(r[4],r[5],r[6]).length(),a=Ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ci.copy(this);let c=1/s,h=1/o,u=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,n.setFromRotationMatrix(ci),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=ui,l=!1){let c=this.elements,h=2*s/(n-t),u=2*s/(i-r),d=(n+t)/(n-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===ui)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===da)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=ui,l=!1){let c=this.elements,h=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===ui)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===da)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Ys=new O,ci=new we,sM=new O(0,0,0),oM=new O(1,1,1),wr=new O,Kl=new O,Dn=new O,k0=new we,U0=new kn,Zn=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return k0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(k0,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return U0.setFromEuler(this),this.setFromQuaternion(U0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},aM=0,N0=new O,Zs=new kn,Yi=new we,Ql=new O,ia=new O,lM=new O,cM=new kn,F0=new O(1,0,0),O0=new O(0,1,0),B0=new O(0,0,1),V0={type:"added"},hM={type:"removed"},$s={type:"childadded",child:null},lf={type:"childremoved",child:null},he=class e extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new O,n=new Zn,i=new kn,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new Zt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Zs.setFromAxisAngle(t,n),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,n){return Zs.setFromAxisAngle(t,n),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(F0,t)}rotateY(t){return this.rotateOnAxis(O0,t)}rotateZ(t){return this.rotateOnAxis(B0,t)}translateOnAxis(t,n){return N0.copy(t).applyQuaternion(this.quaternion),this.position.add(N0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(F0,t)}translateY(t){return this.translateOnAxis(O0,t)}translateZ(t){return this.translateOnAxis(B0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ql.copy(t):Ql.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ia,Ql,this.up):Yi.lookAt(Ql,ia,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(Yi),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(V0),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(hM),lf.child=t,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(V0),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,lM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,cM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};he.DEFAULT_UP=new O(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new O,Zi=new O,cf=new O,$i=new O,Js=new O,js=new O,G0=new O,hf=new O,uf=new O,ff=new O,df=new ce,pf=new ce,mf=new ce,Ji=class e{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),hi.subVectors(t,n),r.cross(hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){hi.subVectors(r,n),Zi.subVectors(i,n),cf.subVectors(t,n);let o=hi.dot(hi),a=hi.dot(Zi),l=hi.dot(cf),c=Zi.dot(Zi),h=Zi.dot(cf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return df.setScalar(0),pf.setScalar(0),mf.setScalar(0),df.fromBufferAttribute(t,n),pf.fromBufferAttribute(t,i),mf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(df,s.x),o.addScaledVector(pf,s.y),o.addScaledVector(mf,s.z),o}static isFrontFacing(t,n,i,r){return hi.subVectors(i,n),Zi.subVectors(t,n),hi.cross(Zi).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),hi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,o,a;Js.subVectors(r,i),js.subVectors(s,i),hf.subVectors(t,i);let l=Js.dot(hf),c=js.dot(hf);if(l<=0&&c<=0)return n.copy(i);uf.subVectors(t,r);let h=Js.dot(uf),u=js.dot(uf);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Js,o);ff.subVectors(t,s);let f=Js.dot(ff),p=js.dot(ff);if(p>=0&&f<=p)return n.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(js,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return G0.subVectors(s,r),a=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(G0,a);let m=1/(g+x+d);return o=x*m,a=d*m,n.copy(i).addScaledVector(Js,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},tc={h:0,s:0,l:0};function gf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ae.workingColorSpace){if(t=tM(t,1),n=ie(n,0,1),i=ie(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=gf(o,s,t+1/3),this.g=gf(o,s,t),this.b=gf(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,n=gn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=gn){let i=qm[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ae.workingToColorSpace(cn.copy(this),t),Math.round(ie(cn.r*255,0,255))*65536+Math.round(ie(cn.g*255,0,255))*256+Math.round(ie(cn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(cn.copy(this),n);let i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(cn.copy(this),n),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=gn){ae.workingToColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,r=cn.b;return t!==gn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(br),this.setHSL(br.h+t,br.s+n,br.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(br),t.getHSL(tc);let i=ju(br.h,tc.h,n),r=ju(br.s,tc.s,n),s=ju(br.l,tc.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new bt;bt.NAMES=qm;var uM=0,fi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=ss,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=vc,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yc&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==Er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new O,ec=new Ot,fM=0,xe=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fM++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=wc,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ec.fromBufferAttribute(this,n),ec.applyMatrix3(t),this.setXY(n,ec.x,ec.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.applyMatrix3(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.applyMatrix4(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.applyNormalMatrix(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Be.fromBufferAttribute(this,n),Be.transformDirection(t),this.setXYZ(n,Be.x,Be.y,Be.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=zi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=zi(n,this.array)),n}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=zi(n,this.array)),n}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=zi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=zi(n,this.array)),n}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wc&&(t.usage=this.usage),t}};var va=class extends xe{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ma=class extends xe{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Xt=class extends xe{constructor(t,n,i){super(new Float32Array(t),n,i)}},dM=0,qn=new we,xf=new he,Ks=new O,Ln=new Di,ra=new Di,$e=new O,ue=class e extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?Ma:va)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,n,i){return qn.makeTranslation(t,n,i),this.applyMatrix4(qn),this}scale(t,n,i){return qn.makeScale(t,n,i),this.applyMatrix4(qn),this}lookAt(t){return xf.lookAt(t),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];ra.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Ln.min,ra.min),Ln.expandByPoint($e),$e.addVectors(Ln.max,ra.max),Ln.expandByPoint($e)):(Ln.expandByPoint(ra.min),Ln.expandByPoint(ra.max))}Ln.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)$e.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared($e));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),$e.add(Ks)),r=Math.max(r,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;let c=new O,h=new O,u=new O,d=new Ot,f=new Ot,p=new Ot,x=new O,g=new O;function m(C,b,_){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[C].add(x),a[b].add(x),a[_].add(x),l[C].add(g),l[b].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,b=M.length;C<b;++C){let _=M[C],E=_.start,R=_.count;for(let z=E,U=E+R;z<U;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new O,v=new O,T=new O,w=new O;function S(C){T.fromBufferAttribute(r,C),w.copy(T);let b=a[C];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(w,b);let E=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,E)}for(let C=0,b=M.length;C<b;++C){let _=M[C],E=_.start,R=_.count;for(let z=E,U=E+R;z<U;z+=3)S(t.getX(z+0)),S(t.getX(z+1)),S(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)$e.fromBufferAttribute(t,n),$e.normalize(),t.setXYZ(n,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},H0=new we,ns=new xa,nc=new tr,W0=new O,ic=new O,rc=new O,sc=new O,yf=new O,oc=new O,X0=new O,ac=new O,vt=class extends he{constructor(t=new ue,n=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){oc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(yf.fromBufferAttribute(u,t),o?oc.addScaledVector(yf,h):oc.addScaledVector(yf.sub(n),h))}n.add(oc)}return n}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),ns.copy(t.ray).recast(t.near),!(nc.containsPoint(ns.origin)===!1&&(ns.intersectSphere(nc,W0)===null||ns.origin.distanceToSquared(W0)>(t.far-t.near)**2))&&(H0.copy(s).invert(),ns.copy(t.ray).applyMatrix4(H0),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ns)))}_computeIntersections(t,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){let w=a.getX(v),S=a.getX(v+1),C=a.getX(v+2);r=lc(this,m,t,i,c,h,u,w,S,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);r=lc(this,o,t,i,c,h,u,M,y,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){let w=v,S=v+1,C=v+2;r=lc(this,m,t,i,c,h,u,w,S,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,y=g+1,v=g+2;r=lc(this,o,t,i,c,h,u,M,y,v),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function pM(e,t,n,i,r,s,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===Ki,a),l===null)return null;ac.copy(a),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}function lc(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,ic),e.getVertexPosition(l,rc),e.getVertexPosition(c,sc);let h=pM(e,t,n,i,ic,rc,sc,X0);if(h){let u=new O;Ji.getBarycoord(X0,ic,rc,sc,u),r&&(h.uv=Ji.getInterpolatedAttribute(r,a,l,c,u,new Ot)),s&&(h.uv1=Ji.getInterpolatedAttribute(s,a,l,c,u,new Ot)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Ji.getNormal(ic,rc,sc,d.normal),h.face=d,h.barycoord=u}return h}var Ge=class e extends ue{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,t,o,s,0),p("z","y","x",1,-1,i,n,-t,o,s,1),p("x","z","y",1,1,t,i,n,r,o,2),p("x","z","y",1,-1,t,i,-n,r,o,3),p("x","y","z",1,-1,t,n,i,r,s,4),p("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function p(x,g,m,M,y,v,T,w,S,C,b){let _=v/S,E=T/C,R=v/2,z=T/2,U=w/2,P=S+1,F=C+1,V=0,k=0,W=new O;for(let $=0;$<F;$++){let tt=$*E-z;for(let pt=0;pt<P;pt++){let Dt=pt*_-R;W[x]=Dt*M,W[g]=tt*y,W[m]=U,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(pt/S),u.push(1-$/C),V+=1}}for(let $=0;$<C;$++)for(let tt=0;tt<S;tt++){let pt=d+tt+P*$,Dt=d+tt+P*($+1),jt=d+(tt+1)+P*($+1),kt=d+(tt+1)+P*$;l.push(pt,Dt,kt),l.push(Dt,jt,kt),k+=6}a.addGroup(f,k,b),f+=k,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function hn(e){let t={};for(let n=0;n<e.length;n++){let i=ds(e[n]);for(let r in i)t[r]=i[r]}return t}function mM(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ym={clone:ds,merge:hn},gM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gM,this.fragmentShader=xM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=mM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},_a=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Sr=new O,q0=new Ot,Y0=new Ot,Je=class extends _a{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=pa*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ju*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Ju*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z)}getViewSize(t,n){return this.getViewBounds(t,q0,Y0),n.subVectors(Y0,q0)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ju*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Qs=-90,to=1,Ac=class extends he{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Je(Qs,to,t,n);r.layers=this.layers,this.add(r);let s=new Je(Qs,to,t,n);s.layers=this.layers,this.add(s);let o=new Je(Qs,to,t,n);o.layers=this.layers,this.add(o);let a=new Je(Qs,to,t,n);a.layers=this.layers,this.add(a);let l=new Je(Qs,to,t,n);l.layers=this.layers,this.add(l);let c=new Je(Qs,to,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wa=class extends xn{constructor(t=[],n=us,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends Yn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new wa(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:nr});s.uniforms.tEquirect.value=n;let o=new vt(r,s),a=n.minFilter;return n.minFilter===zr&&(n.minFilter=nn),new Ac(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}},wt=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},yM={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var ba=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Sa=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=wc,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ar()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ar()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new O,fo=class e{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=zi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=zi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=zi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=zi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=zi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Me(n,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new xe(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Li=class extends fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eo,sa=new O,no=new O,io=new O,ro=new Ot,oa=new Ot,Zm=new we,cc=new O,aa=new O,hc=new O,Z0=new Ot,vf=new Ot,$0=new Ot,bn=class extends he{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new ue;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sa(n,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new fo(i,3,0,!1)),eo.setAttribute("uv",new fo(i,2,3,!1))}this.geometry=eo,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Zm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;uc(cc.set(-.5,-.5,0),io,o,no,r,s),uc(aa.set(.5,-.5,0),io,o,no,r,s),uc(hc.set(.5,.5,0),io,o,no,r,s),Z0.set(0,0),vf.set(1,0),$0.set(1,1);let a=t.ray.intersectTriangle(cc,aa,hc,!1,sa);if(a===null&&(uc(aa.set(-.5,.5,0),io,o,no,r,s),vf.set(0,1),a=t.ray.intersectTriangle(cc,hc,aa,!1,sa),a===null))return;let l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||n.push({distance:l,point:sa.clone(),uv:Ji.getInterpolation(sa,cc,aa,hc,Z0,vf,$0,new Ot),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function uc(e,t,n,i,r,s){ro.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(oa.x=s*ro.x-r*ro.y,oa.y=r*ro.x+s*ro.y):oa.copy(ro),e.copy(t),e.x+=oa.x,e.y+=oa.y,e.applyMatrix4(Zm)}var ki=class extends xn{constructor(t=null,n=1,i=1,r,s,o,a,l,c=wn,h=wn,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends xe{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},so=new we,J0=new we,fc=[],j0=new Di,vM=new we,la=new vt,ca=new tr,$n=class extends vt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vM)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,so),j0.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(j0)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,so),ca.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(ca)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,so),J0.multiplyMatrices(i,so),la.matrixWorld=J0,la.raycast(t,fc);for(let o=0,a=fc.length;o<a;o++){let l=fc[o];l.instanceId=s,l.object=this,n.push(l)}fc.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(r*this.count),r,this.count,eh,mi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mf=new O,MM=new O,_M=new Zt,Pi=class{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=Mf.subVectors(i,n).cross(MM.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Mf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||_M.getNormalMatrix(t),r=this.coplanarPoint(Mf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new tr,wM=new Ot(.5,.5),dc=new O,po=class{constructor(t=new Pi,n=new Pi,i=new Pi,r=new Pi,s=new Pi,o=new Pi){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ui,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],M=s[12],y=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,f-h,m-p,T-M).normalize(),r[1].setComponents(c+o,f+h,m+p,T+M).normalize(),r[2].setComponents(c+a,f+u,m+x,T+y).normalize(),r[3].setComponents(c-a,f-u,m-x,T-y).normalize(),i)r[4].setComponents(l,d,g,v).normalize(),r[5].setComponents(c-l,f-d,m-g,T-v).normalize();else if(r[4].setComponents(c-l,f-d,m-g,T-v).normalize(),n===ui)r[5].setComponents(c+l,f+d,m+g,T+v).normalize();else if(n===da)r[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let n=wM.distanceTo(t.center);return is.radius=.7071067811865476+n,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(dc.x=r.normal.x>0?t.max.x:t.min.x,dc.y=r.normal.y>0?t.max.y:t.min.y,dc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cc=class extends fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},K0=new we,Ef=new xa,pc=new tr,mc=new O,Ta=class extends he{constructor(t=new ue,n=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,t.ray.intersectsSphere(pc)===!1)return;K0.copy(r).invert(),Ef.copy(t.ray).applyMatrix4(K0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);mc.fromBufferAttribute(u,g),Q0(mc,g,l,r,t,n,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)mc.fromBufferAttribute(u,p),Q0(mc,p,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Q0(e,t,n,i,r,s,o){let a=Ef.distanceSqToPoint(e);if(a<n){let l=new O;Ef.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var di=class extends xn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Aa=class extends xn{constructor(t,n,i=Dr,r,s,o,a=wn,l=wn,c,h=lo,u=1){if(h!==lo&&h!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ea=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var er=class e extends ue{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new O,h=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},re=class e extends ue{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;M(),o===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function M(){let v=new O,T=new O,w=0,S=(n-t)/i;for(let C=0;C<=s;C++){let b=[],_=C/s,E=_*(n-t)+t;for(let R=0;R<=r;R++){let z=R/r,U=z*l+a,P=Math.sin(U),F=Math.cos(U);T.x=E*P,T.y=-_*i+g,T.z=E*F,u.push(T.x,T.y,T.z),v.set(P,S,F).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-_),b.push(p++)}x.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){let _=x[b][C],E=x[b+1][C],R=x[b+1][C+1],z=x[b][C+1];(t>0||b!==0)&&(h.push(_,E,z),w+=3),(n>0||b!==s-1)&&(h.push(E,R,z),w+=3)}c.addGroup(m,w,0),m+=w}function y(v){let T=p,w=new Ot,S=new O,C=0,b=v===!0?t:n,_=v===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*_,0),d.push(0,_,0),f.push(.5,.5),p++;let E=p;for(let R=0;R<=r;R++){let U=R/r*l+a,P=Math.cos(U),F=Math.sin(U);S.x=b*F,S.y=g*_,S.z=b*P,u.push(S.x,S.y,S.z),d.push(0,_,0),w.x=P*.5+.5,w.y=F*.5*_+.5,f.push(w.x,w.y),p++}for(let R=0;R<r;R++){let z=T+R,U=E+R;v===!0?h.push(U,U+1,z):h.push(U+1,U,z),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class e extends re{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class e extends ue{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new O,v=new O,T=new O;for(let w=0;w<n.length;w+=3)f(n[w+0],y),f(n[w+1],v),f(n[w+2],T),l(y,v,T,M)}function l(M,y,v,T){let w=T+1,S=[];for(let C=0;C<=w;C++){S[C]=[];let b=M.clone().lerp(v,C/w),_=y.clone().lerp(v,C/w),E=w-C;for(let R=0;R<=E;R++)R===0&&C===w?S[C][R]=b:S[C][R]=b.clone().lerp(_,R/E)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let _=Math.floor(b/2);b%2===0?(d(S[C][_+1]),d(S[C+1][_]),d(S[C][_])):(d(S[C][_+1]),d(S[C+1][_+1]),d(S[C+1][_]))}}function c(M){let y=new O;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(M),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let M=new O;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];let v=g(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;o.push(v,1-T)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],T=o[M+4],w=Math.max(y,v,T),S=Math.min(y,v,T);w>.9&&S<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let M=new O,y=new O,v=new O,T=new O,w=new Ot,S=new Ot,C=new Ot;for(let b=0,_=0;b<s.length;b+=9,_+=6){M.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),w.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),T.copy(M).add(y).add(v).divideScalar(3);let E=g(T);x(w,_+0,M,E),x(S,_+2,y,E),x(C,_+4,v,E)}}function x(M,y,v,T){T<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Ra=class e extends Ca{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var Ia=class e extends Ca{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var Sn=class e extends ue{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=n/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let y=0;y<c;y++){let v=y*u-s;p.push(v,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let y=M+c*m,v=M+c*(m+1),T=M+1+c*(m+1),w=M+1+c*m;f.push(y,v,w),f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Pa=class e extends ue{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,d=(n-t)/r,f=new O,p=new Ot;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let m=s+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/n+1)/2,p.y=(f.y/n+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let m=0;m<i;m++){let M=m+g,y=M,v=M+i+1,T=M+i+2,w=M+1;a.push(y,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var He=class e extends ue{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],y=m/i,v=0;m===0&&o===0?v=.5/n:m===i&&l===Math.PI&&(v=-.5/n);for(let T=0;T<=n;T++){let w=T/n;u.x=-t*Math.cos(r+w*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(r+w*s)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(w+v,1-y),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let y=h[m][M+1],v=h[m][M],T=h[m+1][M],w=h[m+1][M+1];(m!==0||o>0)&&f.push(y,v,w),(m!==i-1||l<Math.PI)&&f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var te=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var za=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rc=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function bM(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ls=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],t<r)break t}o=n.length;break e}if(!(t>=s)){let a=n[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends ls{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sf:s=t,a=2*n-i;break;case Tf:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:o=t,l=2*i-n;break;case Tf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+M*o[c+T]+y*o[l+T]+v*o[u+T];return s}},zc=class extends ls{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Dc=class extends ls{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gc(n,this.TimeBufferType),this.values=gc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:gc(t.times,Array),values:gc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case ua:n=this.InterpolantFactoryMethodDiscrete;break;case _c:n=this.InterpolantFactoryMethodLinear;break;case xc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&bM(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=n[u+p];if(x!==n[d+p]||x!==n[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=_c;var Rr=class extends Un{constructor(t,n,i){super(t,n,i)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=ua;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Un{constructor(t,n,i,r){super(t,n,i,r)}};Lc.prototype.ValueTypeName="color";var kc=class extends Un{constructor(t,n,i,r){super(t,n,i,r)}};kc.prototype.ValueTypeName="number";var Uc=class extends ls{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=t*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Da=class extends Un{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends Un{constructor(t,n,i){super(t,n,i)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=ua;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Un{constructor(t,n,i,r){super(t,n,i,r)}};Nc.prototype.ValueTypeName="vector";var Fc=class{constructor(t,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$m=new Fc,Oc=class{constructor(t){this.manager=t!==void 0?t:$m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends he{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},La=class extends cs{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},_f=new we,tm=new O,em=new O,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;tm.setFromMatrixPosition(t.matrixWorld),n.position.copy(tm),em.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(em),n.updateMatrixWorld(),_f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_f)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cf=class extends ka{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=pa*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ua=class extends cs{constructor(t,n,i=0,r=Math.PI/3,s=0,o=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Cf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},nm=new we,ha=new O,wf=new O,Rf=class extends ka{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ha.setFromMatrixPosition(t.matrixWorld),i.position.copy(ha),wf.copy(i.position),wf.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(wf),i.updateMatrixWorld(),r.makeTranslation(-ha.x,-ha.y,-ha.z),nm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nm,i.coordinateSystem,i.reversedDepth)}},hs=class extends cs{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Na=class extends _a{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},If=class extends ka{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends cs{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new If}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zf="\\[\\]\\.:\\/",SM=new RegExp("["+Zf+"]","g"),$f="[^"+Zf+"]",TM="[^"+Zf.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",$f),EM=/(WCOD+)?/.source.replace("WCOD",TM),CM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),RM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),IM=new RegExp("^"+AM+EM+CM+RM+"$"),PM=["material","materials","bones","map"],Pf=class{constructor(t,n,i){let r=i||Ee.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ee=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(SM,"")}static parseTrackName(t){let n=IM.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);PM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Pf;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M3=new Float32Array(1);function Jf(e,t,n,i){let r=zM(i);switch(n){case Vf:return e*t;case eh:return e*t/r.components*r.byteLength;case nh:return e*t/r.components*r.byteLength;case Hf:return e*t*2/r.components*r.byteLength;case ih:return e*t*2/r.components*r.byteLength;case Gf:return e*t*3/r.components*r.byteLength;case Jn:return e*t*4/r.components*r.byteLength;case rh:return e*t*4/r.components*r.byteLength;case Va:case Ga:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Wa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oh:case lh:return Math.max(e,16)*Math.max(t,8)/4;case sh:case ah:return Math.max(e,8)*Math.max(t,8)/2;case ch:case hh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case uh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _h:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Th:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ah:case Eh:case Ch:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Rh:case Ih:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ph:case zh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function zM(e){switch(e){case pi:case Nf:return{byteLength:1,components:1};case xo:case Ff:case yo:return{byteLength:2,components:1};case Qc:case th:return{byteLength:2,components:4};case Dr:case Kc:case mi:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vg(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function NM(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var FM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OM=`#ifdef USE_ALPHAHASH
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
#endif`,BM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WM=`#ifdef USE_AOMAP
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
#endif`,XM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qM=`#ifdef USE_BATCHING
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
#endif`,YM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$M=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jM=`#ifdef USE_IRIDESCENCE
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
#endif`,KM=`#ifdef USE_BUMPMAP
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
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a_=`#define PI 3.141592653589793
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
} // validated`,l_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p_="gl_FragColor = linearToOutputTexel( gl_FragColor );",m_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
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
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k_=`PhysicalMaterial material;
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
#endif`,U_=`struct PhysicalMaterial {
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
}`,N_=`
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
#endif`,F_=`#if defined( RE_IndirectDiffuse )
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q_=`#ifdef USE_MORPHTARGETS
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
#endif`,tw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ew=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ow=`#ifdef USE_NORMALMAP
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
#endif`,aw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_w=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ww=`float getShadowMask() {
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
}`,bw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sw=`#ifdef USE_SKINNING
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
#endif`,Tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,Ew=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pw=`#ifdef USE_TRANSMISSION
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
#endif`,zw=`#ifdef USE_TRANSMISSION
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fw=`uniform sampler2D t2D;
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
}`,Ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hw=`#include <common>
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
}`,Ww=`#if DEPTH_PACKING == 3200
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
}`,Xw=`#define DISTANCE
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
}`,qw=`#define DISTANCE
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$w=`uniform float scale;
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
}`,Jw=`uniform vec3 diffuse;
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
}`,jw=`#include <common>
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
}`,Kw=`uniform vec3 diffuse;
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
}`,Qw=`#define LAMBERT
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
}`,tb=`#define LAMBERT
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
}`,eb=`#define MATCAP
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
}`,nb=`#define MATCAP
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
}`,ib=`#define NORMAL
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
}`,rb=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,ob=`#define PHONG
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
}`,ab=`#define STANDARD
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
}`,lb=`#define STANDARD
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
}`,cb=`#define TOON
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
}`,hb=`#define TOON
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
}`,ub=`uniform float size;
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
}`,fb=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,pb=`uniform vec3 color;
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
}`,mb=`uniform float rotation;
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
}`,gb=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:FM,alphahash_pars_fragment:OM,alphamap_fragment:BM,alphamap_pars_fragment:VM,alphatest_fragment:GM,alphatest_pars_fragment:HM,aomap_fragment:WM,aomap_pars_fragment:XM,batching_pars_vertex:qM,batching_vertex:YM,begin_vertex:ZM,beginnormal_vertex:$M,bsdfs:JM,iridescence_fragment:jM,bumpmap_pars_fragment:KM,clipping_planes_fragment:QM,clipping_planes_pars_fragment:t_,clipping_planes_pars_vertex:e_,clipping_planes_vertex:n_,color_fragment:i_,color_pars_fragment:r_,color_pars_vertex:s_,color_vertex:o_,common:a_,cube_uv_reflection_fragment:l_,defaultnormal_vertex:c_,displacementmap_pars_vertex:h_,displacementmap_vertex:u_,emissivemap_fragment:f_,emissivemap_pars_fragment:d_,colorspace_fragment:p_,colorspace_pars_fragment:m_,envmap_fragment:g_,envmap_common_pars_fragment:x_,envmap_pars_fragment:y_,envmap_pars_vertex:v_,envmap_physical_pars_fragment:I_,envmap_vertex:M_,fog_vertex:__,fog_pars_vertex:w_,fog_fragment:b_,fog_pars_fragment:S_,gradientmap_pars_fragment:T_,lightmap_pars_fragment:A_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:C_,lights_pars_begin:R_,lights_toon_fragment:P_,lights_toon_pars_fragment:z_,lights_phong_fragment:D_,lights_phong_pars_fragment:L_,lights_physical_fragment:k_,lights_physical_pars_fragment:U_,lights_fragment_begin:N_,lights_fragment_maps:F_,lights_fragment_end:O_,logdepthbuf_fragment:B_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:H_,map_fragment:W_,map_pars_fragment:X_,map_particle_fragment:q_,map_particle_pars_fragment:Y_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:$_,morphinstance_vertex:J_,morphcolor_vertex:j_,morphnormal_vertex:K_,morphtarget_pars_vertex:Q_,morphtarget_vertex:tw,normal_fragment_begin:ew,normal_fragment_maps:nw,normal_pars_fragment:iw,normal_pars_vertex:rw,normal_vertex:sw,normalmap_pars_fragment:ow,clearcoat_normal_fragment_begin:aw,clearcoat_normal_fragment_maps:lw,clearcoat_pars_fragment:cw,iridescence_pars_fragment:hw,opaque_fragment:uw,packing:fw,premultiplied_alpha_fragment:dw,project_vertex:pw,dithering_fragment:mw,dithering_pars_fragment:gw,roughnessmap_fragment:xw,roughnessmap_pars_fragment:yw,shadowmap_pars_fragment:vw,shadowmap_pars_vertex:Mw,shadowmap_vertex:_w,shadowmask_pars_fragment:ww,skinbase_vertex:bw,skinning_pars_vertex:Sw,skinning_vertex:Tw,skinnormal_vertex:Aw,specularmap_fragment:Ew,specularmap_pars_fragment:Cw,tonemapping_fragment:Rw,tonemapping_pars_fragment:Iw,transmission_fragment:Pw,transmission_pars_fragment:zw,uv_pars_fragment:Dw,uv_pars_vertex:Lw,uv_vertex:kw,worldpos_vertex:Uw,background_vert:Nw,background_frag:Fw,backgroundCube_vert:Ow,backgroundCube_frag:Bw,cube_vert:Vw,cube_frag:Gw,depth_vert:Hw,depth_frag:Ww,distanceRGBA_vert:Xw,distanceRGBA_frag:qw,equirect_vert:Yw,equirect_frag:Zw,linedashed_vert:$w,linedashed_frag:Jw,meshbasic_vert:jw,meshbasic_frag:Kw,meshlambert_vert:Qw,meshlambert_frag:tb,meshmatcap_vert:eb,meshmatcap_frag:nb,meshnormal_vert:ib,meshnormal_frag:rb,meshphong_vert:sb,meshphong_frag:ob,meshphysical_vert:ab,meshphysical_frag:lb,meshtoon_vert:cb,meshtoon_frag:hb,points_vert:ub,points_frag:fb,shadow_vert:db,shadow_frag:pb,sprite_vert:mb,sprite_frag:gb},ht={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ni={basic:{uniforms:hn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:hn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:hn([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:hn([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:hn([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:hn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:hn([ht.points,ht.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:hn([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:hn([ht.common,ht.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:hn([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:hn([ht.sprite,ht.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:hn([ht.common,ht.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:hn([ht.lights,ht.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ni.physical={uniforms:hn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var kh={r:0,b:0,g:0},ps=new Zn,xb=new we;function yb(e,t,n,i,r,s,o){let a=new bt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?n:t).get(v)),v}function x(y){let v=!1,T=p(y);T===null?m(a,l):T&&T.isColor&&(m(T,1),v=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(y,v){let T=p(v);T&&(T.isCubeTexture||T.mapping===Fa)?(h===void 0&&(h=new vt(new Ge(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ds(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ps.copy(v.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xb.makeRotationFromEuler(ps)),h.material.toneMapped=ae.getTransfer(T.colorSpace)!==ge,(u!==T||d!==T.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=e.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new vt(new Sn(2,2),new Ve({name:"BackgroundMaterial",uniforms:ds(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(T.colorSpace)!==ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=e.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(kh,Yf(e)),i.buffers.color.setClear(kh.r,kh.g,kh.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g,dispose:M}}function vb(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,E,R,z,U){let P=!1,F=u(z,R,E);s!==F&&(s=F,c(s.object)),P=f(_,z,R,U),P&&p(_,z,R,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(_,E,R,z),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return e.createVertexArray()}function c(_){return e.bindVertexArray(_)}function h(_){return e.deleteVertexArray(_)}function u(_,E,R){let z=R.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let P=U[E.id];P===void 0&&(P={},U[E.id]=P);let F=P[z];return F===void 0&&(F=d(l()),P[z]=F),F}function d(_){let E=[],R=[],z=[];for(let U=0;U<n;U++)E[U]=0,R[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,E,R,z){let U=s.attributes,P=E.attributes,F=0,V=R.getAttributes();for(let k in V)if(V[k].location>=0){let $=U[k],tt=P[k];if(tt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor)),$===void 0||$.attribute!==tt||tt&&$.data!==tt.data)return!0;F++}return s.attributesNum!==F||s.index!==z}function p(_,E,R,z){let U={},P=E.attributes,F=0,V=R.getAttributes();for(let k in V)if(V[k].location>=0){let $=P[k];$===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&($=_.instanceColor));let tt={};tt.attribute=$,$&&$.data&&(tt.data=$.data),U[k]=tt,F++}s.attributes=U,s.attributesNum=F,s.index=z}function x(){let _=s.newAttributes;for(let E=0,R=_.length;E<R;E++)_[E]=0}function g(_){m(_,0)}function m(_,E){let R=s.newAttributes,z=s.enabledAttributes,U=s.attributeDivisors;R[_]=1,z[_]===0&&(e.enableVertexAttribArray(_),z[_]=1),U[_]!==E&&(e.vertexAttribDivisor(_,E),U[_]=E)}function M(){let _=s.newAttributes,E=s.enabledAttributes;for(let R=0,z=E.length;R<z;R++)E[R]!==_[R]&&(e.disableVertexAttribArray(R),E[R]=0)}function y(_,E,R,z,U,P,F){F===!0?e.vertexAttribIPointer(_,E,R,U,P):e.vertexAttribPointer(_,E,R,z,U,P)}function v(_,E,R,z){x();let U=z.attributes,P=R.getAttributes(),F=E.defaultAttributeValues;for(let V in P){let k=P[V];if(k.location>=0){let W=U[V];if(W===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),W!==void 0){let $=W.normalized,tt=W.itemSize,pt=t.get(W);if(pt===void 0)continue;let Dt=pt.buffer,jt=pt.type,kt=pt.bytesPerElement,J=jt===e.INT||jt===e.UNSIGNED_INT||W.gpuType===Kc;if(W.isInterleavedBufferAttribute){let nt=W.data,gt=nt.stride,Bt=W.offset;if(nt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<k.locationSize;Pt++)m(k.location+Pt,nt.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Pt=0;Pt<k.locationSize;Pt++)g(k.location+Pt);e.bindBuffer(e.ARRAY_BUFFER,Dt);for(let Pt=0;Pt<k.locationSize;Pt++)y(k.location+Pt,tt/k.locationSize,jt,$,gt*kt,(Bt+tt/k.locationSize*Pt)*kt,J)}else{if(W.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt,W.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let nt=0;nt<k.locationSize;nt++)g(k.location+nt);e.bindBuffer(e.ARRAY_BUFFER,Dt);for(let nt=0;nt<k.locationSize;nt++)y(k.location+nt,tt/k.locationSize,jt,$,tt*kt,tt/k.locationSize*nt*kt,J)}}else if(F!==void 0){let $=F[V];if($!==void 0)switch($.length){case 2:e.vertexAttrib2fv(k.location,$);break;case 3:e.vertexAttrib3fv(k.location,$);break;case 4:e.vertexAttrib4fv(k.location,$);break;default:e.vertexAttrib1fv(k.location,$)}}}}M()}function T(){C();for(let _ in i){let E=i[_];for(let R in E){let z=E[R];for(let U in z)h(z[U].object),delete z[U];delete E[R]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;let E=i[_.id];for(let R in E){let z=E[R];for(let U in z)h(z[U].object),delete z[U];delete E[R]}delete i[_.id]}function S(_){for(let E in i){let R=i[E];if(R[_.id]===void 0)continue;let z=R[_.id];for(let U in z)h(z[U].object),delete z[U];delete R[_.id]}}function C(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Mb(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];n.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _b(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==Jn&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===yo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==pi&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==mi&&!C)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function wb(e){let t=this,n=null,i=0,r=!1,s=!1,o=new Pi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=e.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let M=s?0:i,y=M*4,v=m.clippingState||null;l.value=v,v=h(p,d,y,f);for(let T=0;T!==y;++T)v[T]=n[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function bb(e){let t=new WeakMap;function n(o,a){return a===$c?o.mapping=us:a===Jc&&(o.mapping=fs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Jc)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ec(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var wo=4,Jm=[.125,.215,.35,.446,.526,.582],xs=20,jf=new Na,jm=new bt,Kf=null,Qf=0,td=0,ed=!1,gs=(1+Math.sqrt(5))/2,_o=1/gs,Km=[new O(-gs,_o,0),new O(gs,_o,0),new O(-_o,0,gs),new O(_o,0,gs),new O(0,gs,-_o),new O(0,gs,_o),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Sb=new O,Fh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=Sb}=s;Kf=this._renderer.getRenderTarget(),Qf=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kf,Qf,td),this._renderer.xr.enabled=ed,t.scissorTest=!1,Uh(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kf=this._renderer.getRenderTarget(),Qf=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:yo,format:Jn,colorSpace:as,depthBuffer:!1},r=Qm(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qm(t,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tb(s)),this._blurMaterial=Ab(s,t,n)}return r}_compileMaterial(t){let n=new vt(this._lodPlanes[0],t);this._renderer.compile(n,jf)}_sceneToCubeUV(t,n,i,r,s){let l=new Je(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jm),u.toneMapping=ir,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Ue({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new vt(new Ge,x),m=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(jm),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let T=this._cubeSize;Uh(r,v*T,y>2?T:0,T,T),u.setRenderTarget(r),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===us||t.mapping===fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=eg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Uh(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,jf)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Km[(r-s-1)%Km.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new vt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xs-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):xs;g>xs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let m=[],M=0;for(let S=0;S<xs;++S){let C=S/x,b=Math.exp(-C*C/2);m.push(b),S===0?M+=b:S<g&&(M+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let v=this._sizeLods[r],T=3*v*(r>y-wo?r-y+wo:0),w=4*(this._cubeSize-v);Uh(n,T,w,3*v,2*v),l.setRenderTarget(n),l.render(u,jf)}};function Tb(e){let t=[],n=[],i=[],r=e,s=e-wo+1+Jm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>e-wo?l=Jm[o-e+wo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let w=0;w<f;w++){let S=w%3*2/3-1,C=w>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];M.set(b,x*p*w),y.set(d,g*p*w);let _=[w,w,w,w,w,w];v.set(_,m*p*w)}let T=new ue;T.setAttribute("position",new xe(M,x)),T.setAttribute("uv",new xe(y,g)),T.setAttribute("faceIndex",new xe(v,m)),t.push(T),r>wo&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Qm(e,t,n){let i=new Yn(e,t,n);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uh(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Ab(e,t,n){let i=new Float32Array(xs),r=new O(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ud(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function tg(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function eg(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function Eb(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===$c||l===Jc,h=l===us||l===fs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Fh(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(n===null&&(n=new Fh(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Cb(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Rb(e,t,n,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],e.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let y=0,v=M.length;y<v;y+=3){let T=M[y+0],w=M[y+1],S=M[y+2];d.push(T,w,w,S,S,T)}}else if(p!==void 0){let M=p.array;x=p.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let T=y+0,w=y+1,S=y+2;d.push(T,w,w,S,S,T)}}else return;let g=new(qf(d)?Ma:va)(d,1);g.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ib(e,t,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,s,d*o),n.update(f,i,1)}function c(d,f,p){p!==0&&(e.drawElementsInstanced(i,f,s,d*o,p),n.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];n.update(g,i,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];n.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pb(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function zb(e,t,n){let i=new WeakMap,r=new ce;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*T*4*u),S=new ga(w,v,T,u);S.type=mi,S.needsUpdate=!0;let C=y*4;for(let _=0;_<u;_++){let E=g[_],R=m[_],z=M[_],U=v*T*4*_;for(let P=0;P<E.count;P++){let F=P*C;f===!0&&(r.fromBufferAttribute(E,P),w[U+F+0]=r.x,w[U+F+1]=r.y,w[U+F+2]=r.z,w[U+F+3]=0),p===!0&&(r.fromBufferAttribute(R,P),w[U+F+4]=r.x,w[U+F+5]=r.y,w[U+F+6]=r.z,w[U+F+7]=0),x===!0&&(r.fromBufferAttribute(z,P),w[U+F+8]=r.x,w[U+F+9]=r.y,w[U+F+10]=r.z,w[U+F+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new Ot(v,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function Db(e,t,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Mg=new xn,ng=new Aa(1,1),_g=new ga,wg=new Tc,bg=new wa,ig=[],rg=[],sg=new Float32Array(16),og=new Float32Array(9),ag=new Float32Array(4);function So(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=ig[r];if(s===void 0&&(s=new Float32Array(r),ig[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function We(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Xe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Bh(e,t){let n=rg[t];n===void 0&&(n=new Int32Array(t),rg[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Lb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function kb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(We(n,t))return;e.uniform2fv(this.addr,t),Xe(n,t)}}function Ub(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(We(n,t))return;e.uniform3fv(this.addr,t),Xe(n,t)}}function Nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(We(n,t))return;e.uniform4fv(this.addr,t),Xe(n,t)}}function Fb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(We(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xe(n,t)}else{if(We(n,i))return;ag.set(i),e.uniformMatrix2fv(this.addr,!1,ag),Xe(n,i)}}function Ob(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(We(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xe(n,t)}else{if(We(n,i))return;og.set(i),e.uniformMatrix3fv(this.addr,!1,og),Xe(n,i)}}function Bb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(We(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xe(n,t)}else{if(We(n,i))return;sg.set(i),e.uniformMatrix4fv(this.addr,!1,sg),Xe(n,i)}}function Vb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(We(n,t))return;e.uniform2iv(this.addr,t),Xe(n,t)}}function Hb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(We(n,t))return;e.uniform3iv(this.addr,t),Xe(n,t)}}function Wb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(We(n,t))return;e.uniform4iv(this.addr,t),Xe(n,t)}}function Xb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function qb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(We(n,t))return;e.uniform2uiv(this.addr,t),Xe(n,t)}}function Yb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(We(n,t))return;e.uniform3uiv(this.addr,t),Xe(n,t)}}function Zb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(We(n,t))return;e.uniform4uiv(this.addr,t),Xe(n,t)}}function $b(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(ng.compareFunction=Wf,s=ng):s=Mg,n.setTexture2D(t||s,r)}function Jb(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||wg,r)}function jb(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||bg,r)}function Kb(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||_g,r)}function Qb(e){switch(e){case 5126:return Lb;case 35664:return kb;case 35665:return Ub;case 35666:return Nb;case 35674:return Fb;case 35675:return Ob;case 35676:return Bb;case 5124:case 35670:return Vb;case 35667:case 35671:return Gb;case 35668:case 35672:return Hb;case 35669:case 35673:return Wb;case 5125:return Xb;case 36294:return qb;case 36295:return Yb;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return jb;case 36289:case 36303:case 36311:case 36292:return Kb}}function tS(e,t){e.uniform1fv(this.addr,t)}function eS(e,t){let n=So(t,this.size,2);e.uniform2fv(this.addr,n)}function nS(e,t){let n=So(t,this.size,3);e.uniform3fv(this.addr,n)}function iS(e,t){let n=So(t,this.size,4);e.uniform4fv(this.addr,n)}function rS(e,t){let n=So(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sS(e,t){let n=So(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function oS(e,t){let n=So(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function aS(e,t){e.uniform1iv(this.addr,t)}function lS(e,t){e.uniform2iv(this.addr,t)}function cS(e,t){e.uniform3iv(this.addr,t)}function hS(e,t){e.uniform4iv(this.addr,t)}function uS(e,t){e.uniform1uiv(this.addr,t)}function fS(e,t){e.uniform2uiv(this.addr,t)}function dS(e,t){e.uniform3uiv(this.addr,t)}function pS(e,t){e.uniform4uiv(this.addr,t)}function mS(e,t,n){let i=this.cache,r=t.length,s=Bh(n,r);We(i,s)||(e.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||Mg,s[o])}function gS(e,t,n){let i=this.cache,r=t.length,s=Bh(n,r);We(i,s)||(e.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||wg,s[o])}function xS(e,t,n){let i=this.cache,r=t.length,s=Bh(n,r);We(i,s)||(e.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||bg,s[o])}function yS(e,t,n){let i=this.cache,r=t.length,s=Bh(n,r);We(i,s)||(e.uniform1iv(this.addr,s),Xe(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||_g,s[o])}function vS(e){switch(e){case 5126:return tS;case 35664:return eS;case 35665:return nS;case 35666:return iS;case 35674:return rS;case 35675:return sS;case 35676:return oS;case 5124:case 35670:return aS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return hS;case 5125:return uS;case 36294:return fS;case 36295:return dS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return yS}}var id=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Qb(n.type)}},rd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=vS(n.type)}},sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,n[a.id],i)}}},nd=/(\w+)(\])?(\[|\.)?/g;function lg(e,t){e.seq.push(t),e.map[t.id]=t}function MS(e,t,n){let i=e.name,r=i.length;for(nd.lastIndex=0;;){let s=nd.exec(i),o=nd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){lg(n,c===void 0?new id(a,e,t):new rd(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new sd(a),lg(n,u)),n=u}}}var bo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);MS(s,o,this)}}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in n&&i.push(o)}return i}};function cg(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var _S=37297,wS=0;function bS(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var hg=new Zt;function SS(e){ae._getMatrix(hg,ae.workingColorSpace,e);let t=`mat3( ${hg.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case fa:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ug(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+bS(e.getShaderSource(t),a)}else return s}function TS(e,t){let n=SS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function AS(e,t){let n;switch(t){case Am:n="Linear";break;case Em:n="Reinhard";break;case Cm:n="Cineon";break;case Rm:n="ACESFilmic";break;case Pm:n="AgX";break;case zm:n="Neutral";break;case Im:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Nh=new O;function ES(){ae.getLuminanceCoefficients(Nh);let e=Nh.x.toFixed(4),t=Nh.y.toFixed(4),n=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function RS(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function IS(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Xa(e){return e!==""}function fg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(e){return e.replace(PS,DS)}var zS=new Map;function DS(e,t){let n=Qt[t];if(n===void 0){let i=zS.get(t);if(i!==void 0)n=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return od(n)}var LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(e){return e.replace(LS,kS)}function kS(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function US(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===sm?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function NS(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function FS(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function OS(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Zc:t="ENVMAP_BLENDING_MULTIPLY";break;case Sm:t="ENVMAP_BLENDING_MIX";break;case Tm:t="ENVMAP_BLENDING_ADD";break}return t}function BS(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function VS(e,t,n,i){let r=e.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=US(n),c=NS(n),h=FS(n),u=OS(n),d=BS(n),f=CS(n),p=RS(s),x=r.createProgram(),g,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Xa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(g=[mg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[mg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ir?"#define TONE_MAPPING":"",n.toneMapping!==ir?Qt.tonemapping_pars_fragment:"",n.toneMapping!==ir?AS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,TS("linearToOutputTexel",n.outputColorSpace),ES(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xa).join(`
`)),o=od(o),o=fg(o,n),o=dg(o,n),a=od(a),a=fg(a,n),a=dg(a,n),o=pg(o),a=pg(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=M+g+o,v=M+m+a,T=cg(r,r.VERTEX_SHADER,y),w=cg(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,w),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(E){if(e.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(T)||"",U=r.getShaderInfoLog(w)||"",P=R.trim(),F=z.trim(),V=U.trim(),k=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,T,w);else{let $=ug(r,T,"vertex"),tt=ug(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+$+`
`+tt)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||V==="")&&(W=!1);W&&(E.diagnostics={runnable:k,programLog:P,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:m}})}r.deleteShader(T),r.deleteShader(w),C=new bo(r,x),b=IS(r,x)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,_S)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var GS=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new ld(t),n.set(t,i)),i}},ld=class{constructor(t){this.id=GS++,this.code=t,this.usedTimes=0}};function HS(e,t,n,i,r,s,o){let a=new ya,l=new ad,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,E,R,z){let U=R.fog,P=z.geometry,F=b.isMeshStandardMaterial?R.environment:null,V=(b.isMeshStandardMaterial?n:t).get(b.envMap||F),k=V&&V.mapping===Fa?V.image.height:null,W=p[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=$!==void 0?$.length:0,pt=0;P.morphAttributes.position!==void 0&&(pt=1),P.morphAttributes.normal!==void 0&&(pt=2),P.morphAttributes.color!==void 0&&(pt=3);let Dt,jt,kt,J;if(W){let de=Ni[W];Dt=de.vertexShader,jt=de.fragmentShader}else Dt=b.vertexShader,jt=b.fragmentShader,l.update(b),kt=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let nt=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,Pt=z.isBatchedMesh===!0,se=!!b.map,an=!!b.matcap,N=!!V,Re=!!b.aoMap,Yt=!!b.lightMap,Gt=!!b.bumpMap,St=!!b.normalMap,Ie=!!b.displacementMap,Tt=!!b.emissiveMap,Kt=!!b.metalnessMap,Ze=!!b.roughnessMap,Ne=b.anisotropy>0,D=b.clearcoat>0,A=b.dispersion>0,X=b.iridescence>0,K=b.sheen>0,it=b.transmission>0,j=Ne&&!!b.anisotropyMap,Rt=D&&!!b.clearcoatMap,lt=D&&!!b.clearcoatNormalMap,At=D&&!!b.clearcoatRoughnessMap,Et=X&&!!b.iridescenceMap,ot=X&&!!b.iridescenceThicknessMap,dt=K&&!!b.sheenColorMap,Vt=K&&!!b.sheenRoughnessMap,Ct=!!b.specularMap,ut=!!b.specularColorMap,$t=!!b.specularIntensityMap,B=it&&!!b.transmissionMap,at=it&&!!b.thicknessMap,ct=!!b.gradientMap,xt=!!b.alphaMap,rt=b.alphaTest>0,et=!!b.alphaHash,Mt=!!b.extensions,qt=ir;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(qt=e.toneMapping);let be={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Dt,fragmentShader:jt,defines:b.defines,customVertexShaderID:kt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:as,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:an,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:k,aoMap:Re,lightMap:Yt,bumpMap:Gt,normalMap:St,displacementMap:d&&Ie,emissiveMap:Tt,normalMapObjectSpace:St&&b.normalMapType===Um,normalMapTangentSpace:St&&b.normalMapType===Dh,metalnessMap:Kt,roughnessMap:Ze,anisotropy:Ne,anisotropyMap:j,clearcoat:D,clearcoatMap:Rt,clearcoatNormalMap:lt,clearcoatRoughnessMap:At,dispersion:A,iridescence:X,iridescenceMap:Et,iridescenceThicknessMap:ot,sheen:K,sheenColorMap:dt,sheenRoughnessMap:Vt,specularMap:Ct,specularColorMap:ut,specularIntensityMap:$t,transmission:it,transmissionMap:B,thicknessMap:at,gradientMap:ct,opaque:b.transparent===!1&&b.blending===ss&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:rt,alphaHash:et,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:Re&&x(b.aoMap.channel),lightMapUv:Yt&&x(b.lightMap.channel),bumpMapUv:Gt&&x(b.bumpMap.channel),normalMapUv:St&&x(b.normalMap.channel),displacementMapUv:Ie&&x(b.displacementMap.channel),emissiveMapUv:Tt&&x(b.emissiveMap.channel),metalnessMapUv:Kt&&x(b.metalnessMap.channel),roughnessMapUv:Ze&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:Rt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ct&&x(b.specularMap.channel),specularColorMapUv:ut&&x(b.specularColorMap.channel),specularIntensityMapUv:$t&&x(b.specularIntensityMap.channel),transmissionMapUv:B&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(St||Ne),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(se||xt),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:pt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:qt,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Le,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&b.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)_.push(E),_.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(M(_,b),y(_,b),_.push(e.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function y(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let _=p[b.type],E;if(_){let R=Ni[_];E=Ym.clone(R.uniforms)}else E=b.uniforms;return E}function T(b,_){let E;for(let R=0,z=h.length;R<z;R++){let U=h[R];if(U.cacheKey===_){E=U,++E.usedTimes;break}}return E===void 0&&(E=new VS(e,_,b,s),h.push(E)),E}function w(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:C}}function WS(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function XS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function gg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function xg(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,d,f,p,x,g){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):n.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):n.unshift(m)}function c(u,d){n.length>1&&n.sort(u||XS),i.length>1&&i.sort(d||gg),r.length>1&&r.sort(d||gg)}function h(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function qS(){let e=new WeakMap;function t(i,r){let s=e.get(i),o;return s===void 0?(o=new xg,e.set(i,[o])):r>=s.length?(o=new xg,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function YS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new bt};break;case"SpotLight":n={position:new O,direction:new O,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new bt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":n={color:new bt,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function ZS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var $S=0;function JS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function jS(e){let t=new YS,n=ZS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new we,o=new we;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,y=0,v=0,T=0,w=0,S=0;c.sort(JS);for(let b=0,_=c.length;b<_;b++){let E=c[b],R=E.color,z=E.intensity,U=E.distance,P=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*z,u+=R.g*z,d+=R.b*z;else if(E.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(E.sh.coefficients[F],z);S++}else if(E.isDirectionalLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,k=n.get(E);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=P,i.directionalShadowMatrix[f]=E.shadow.matrix,M++}i.directional[f]=F,f++}else if(E.isSpotLight){let F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(R).multiplyScalar(z),F.distance=U,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,i.spot[x]=F;let V=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,V.updateMatrices(E),E.castShadow&&w++),i.spotLightMatrix[x]=V.matrix,E.castShadow){let k=n.get(E);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=P,v++}x++}else if(E.isRectAreaLight){let F=t.get(E);F.color.copy(R).multiplyScalar(z),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=F,g++}else if(E.isPointLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let V=E.shadow,k=n.get(E);k.shadowIntensity=V.intensity,k.shadowBias=V.bias,k.shadowNormalBias=V.normalBias,k.shadowRadius=V.radius,k.shadowMapSize=V.mapSize,k.shadowCameraNear=V.camera.near,k.shadowCameraFar=V.camera.far,i.pointShadow[p]=k,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=E.shadow.matrix,y++}i.point[p]=F,p++}else if(E.isHemisphereLight){let F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(z),F.groundColor.copy(E.groundColor).multiplyScalar(z),i.hemi[m]=F,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=S,i.version=$S++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let y=c[m];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function yg(e){let t=new jS(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function KS(e){let t=new WeakMap;function n(r,s=0){let o=t.get(r),a;return o===void 0?(a=new yg(e),t.set(r,[a])):s>=o.length?(a=new yg(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var QS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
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
}`;function e2(e,t,n){let i=new po,r=new Ot,s=new Ot,o=new ce,a=new Rc({depthPacking:km}),l=new Ic,c={},h=n.maxTextureSize,u={[Ki]:yn,[yn]:Ki,[Le]:Le},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:QS,fragmentShader:t2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let m=this.type;this.render=function(w,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=e.getRenderTarget(),_=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),R=e.state;R.setBlending(nr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=m!==Ui&&this.type===Ui,U=m===Ui&&this.type!==Ui;for(let P=0,F=w.length;P<F;P++){let V=w[P],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let W=k.getFrameExtents();if(r.multiply(W),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,k.mapSize.y=s.y)),k.map===null||z===!0||U===!0){let tt=this.type!==Ui?{minFilter:wn,magFilter:wn}:{};k.map!==null&&k.map.dispose(),k.map=new Yn(r.x,r.y,tt),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();let $=k.getViewportCount();for(let tt=0;tt<$;tt++){let pt=k.getViewport(tt);o.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),R.viewport(o),k.updateMatrices(V,tt),i=k.getFrustum(),v(S,C,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===Ui&&M(k,C),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(b,_,E)};function M(w,S){let C=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(S,null,C,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(S,null,C,f,x,null)}function y(w,S,C,b){let _=null,E=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)_=E;else if(_=C.isPointLight===!0?l:a,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=_.uuid,z=S.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let P=U[z];P===void 0&&(P=_.clone(),U[z]=P,S.addEventListener("dispose",T)),_=P}if(_.visible=S.visible,_.wireframe=S.wireframe,b===Ui?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=e.properties.get(_);R.light=C}return _}function v(w,S,C,b,_){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Ui)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let z=t.update(w),U=w.material;if(Array.isArray(U)){let P=z.groups;for(let F=0,V=P.length;F<V;F++){let k=P[F],W=U[k.materialIndex];if(W&&W.visible){let $=y(w,W,b,_);w.onBeforeShadow(e,w,S,C,z,$,k),e.renderBufferDirect(C,null,z,$,w,k),w.onAfterShadow(e,w,S,C,z,$,k)}}}else if(U.visible){let P=y(w,U,b,_);w.onBeforeShadow(e,w,S,C,z,P,null),e.renderBufferDirect(C,null,z,P,w,null),w.onAfterShadow(e,w,S,C,z,P,null)}}let R=w.children;for(let z=0,U=R.length;z<U;z++)v(R[z],S,C,b,_)}function T(w){w.target.removeEventListener("dispose",T);for(let C in c){let b=c[C],_=w.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var n2={[Vc]:Gc,[Hc]:qc,[Wc]:Yc,[os]:Xc,[Gc]:Vc,[qc]:Hc,[Yc]:Wc,[Xc]:os};function i2(e,t){function n(){let B=!1,at=new ce,ct=null,xt=new ce(0,0,0,0);return{setMask:function(rt){ct!==rt&&!B&&(e.colorMask(rt,rt,rt,rt),ct=rt)},setLocked:function(rt){B=rt},setClear:function(rt,et,Mt,qt,be){be===!0&&(rt*=qt,et*=qt,Mt*=qt),at.set(rt,et,Mt,qt),xt.equals(at)===!1&&(e.clearColor(rt,et,Mt,qt),xt.copy(at))},reset:function(){B=!1,ct=null,xt.set(-1,0,0,0)}}}function i(){let B=!1,at=!1,ct=null,xt=null,rt=null;return{setReversed:function(et){if(at!==et){let Mt=t.get("EXT_clip_control");et?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),at=et;let qt=rt;rt=null,this.setClear(qt)}},getReversed:function(){return at},setTest:function(et){et?nt(e.DEPTH_TEST):gt(e.DEPTH_TEST)},setMask:function(et){ct!==et&&!B&&(e.depthMask(et),ct=et)},setFunc:function(et){if(at&&(et=n2[et]),xt!==et){switch(et){case Vc:e.depthFunc(e.NEVER);break;case Gc:e.depthFunc(e.ALWAYS);break;case Hc:e.depthFunc(e.LESS);break;case os:e.depthFunc(e.LEQUAL);break;case Wc:e.depthFunc(e.EQUAL);break;case Xc:e.depthFunc(e.GEQUAL);break;case qc:e.depthFunc(e.GREATER);break;case Yc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}xt=et}},setLocked:function(et){B=et},setClear:function(et){rt!==et&&(at&&(et=1-et),e.clearDepth(et),rt=et)},reset:function(){B=!1,ct=null,xt=null,rt=null,at=!1}}}function r(){let B=!1,at=null,ct=null,xt=null,rt=null,et=null,Mt=null,qt=null,be=null;return{setTest:function(de){B||(de?nt(e.STENCIL_TEST):gt(e.STENCIL_TEST))},setMask:function(de){at!==de&&!B&&(e.stencilMask(de),at=de)},setFunc:function(de,Hi,Ti){(ct!==de||xt!==Hi||rt!==Ti)&&(e.stencilFunc(de,Hi,Ti),ct=de,xt=Hi,rt=Ti)},setOp:function(de,Hi,Ti){(et!==de||Mt!==Hi||qt!==Ti)&&(e.stencilOp(de,Hi,Ti),et=de,Mt=Hi,qt=Ti)},setLocked:function(de){B=de},setClear:function(de){be!==de&&(e.clearStencil(de),be=de)},reset:function(){B=!1,at=null,ct=null,xt=null,rt=null,et=null,Mt=null,qt=null,be=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,y=null,v=null,T=null,w=null,S=new bt(0,0,0),C=0,b=!1,_=null,E=null,R=null,z=null,U=null,P=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=V>=2);let W=null,$={},tt=e.getParameter(e.SCISSOR_BOX),pt=e.getParameter(e.VIEWPORT),Dt=new ce().fromArray(tt),jt=new ce().fromArray(pt);function kt(B,at,ct,xt){let rt=new Uint8Array(4),et=e.createTexture();e.bindTexture(B,et),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Mt=0;Mt<ct;Mt++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(at,0,e.RGBA,1,1,xt,0,e.RGBA,e.UNSIGNED_BYTE,rt):e.texImage2D(at+Mt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,rt);return et}let J={};J[e.TEXTURE_2D]=kt(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=kt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=kt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=kt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(e.DEPTH_TEST),o.setFunc(os),Gt(!1),St(zf),nt(e.CULL_FACE),Re(nr);function nt(B){h[B]!==!0&&(e.enable(B),h[B]=!0)}function gt(B){h[B]!==!1&&(e.disable(B),h[B]=!1)}function Bt(B,at){return u[B]!==at?(e.bindFramebuffer(B,at),u[B]=at,B===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=at),B===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=at),!0):!1}function Pt(B,at){let ct=f,xt=!1;if(B){ct=d.get(at),ct===void 0&&(ct=[],d.set(at,ct));let rt=B.textures;if(ct.length!==rt.length||ct[0]!==e.COLOR_ATTACHMENT0){for(let et=0,Mt=rt.length;et<Mt;et++)ct[et]=e.COLOR_ATTACHMENT0+et;ct.length=rt.length,xt=!0}}else ct[0]!==e.BACK&&(ct[0]=e.BACK,xt=!0);xt&&e.drawBuffers(ct)}function se(B){return p!==B?(e.useProgram(B),p=B,!0):!1}let an={[Er]:e.FUNC_ADD,[am]:e.FUNC_SUBTRACT,[lm]:e.FUNC_REVERSE_SUBTRACT};an[cm]=e.MIN,an[hm]=e.MAX;let N={[um]:e.ZERO,[fm]:e.ONE,[dm]:e.SRC_COLOR,[yc]:e.SRC_ALPHA,[vm]:e.SRC_ALPHA_SATURATE,[xm]:e.DST_COLOR,[mm]:e.DST_ALPHA,[pm]:e.ONE_MINUS_SRC_COLOR,[vc]:e.ONE_MINUS_SRC_ALPHA,[ym]:e.ONE_MINUS_DST_COLOR,[gm]:e.ONE_MINUS_DST_ALPHA,[Mm]:e.CONSTANT_COLOR,[_m]:e.ONE_MINUS_CONSTANT_COLOR,[wm]:e.CONSTANT_ALPHA,[bm]:e.ONE_MINUS_CONSTANT_ALPHA};function Re(B,at,ct,xt,rt,et,Mt,qt,be,de){if(B===nr){x===!0&&(gt(e.BLEND),x=!1);return}if(x===!1&&(nt(e.BLEND),x=!0),B!==om){if(B!==g||de!==b){if((m!==Er||v!==Er)&&(e.blendEquation(e.FUNC_ADD),m=Er,v=Er),de)switch(B){case ss:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pr:e.blendFunc(e.ONE,e.ONE);break;case Lf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case kf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ss:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Lf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,y=null,T=null,w=null,S.set(0,0,0),C=0,g=B,b=de}return}rt=rt||at,et=et||ct,Mt=Mt||xt,(at!==m||rt!==v)&&(e.blendEquationSeparate(an[at],an[rt]),m=at,v=rt),(ct!==M||xt!==y||et!==T||Mt!==w)&&(e.blendFuncSeparate(N[ct],N[xt],N[et],N[Mt]),M=ct,y=xt,T=et,w=Mt),(qt.equals(S)===!1||be!==C)&&(e.blendColor(qt.r,qt.g,qt.b,be),S.copy(qt),C=be),g=B,b=!1}function Yt(B,at){B.side===Le?gt(e.CULL_FACE):nt(e.CULL_FACE);let ct=B.side===yn;at&&(ct=!ct),Gt(ct),B.blending===ss&&B.transparent===!1?Re(nr):Re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let xt=B.stencilWrite;a.setTest(xt),xt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(e.SAMPLE_ALPHA_TO_COVERAGE):gt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(B){_!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),_=B)}function St(B){B!==im?(nt(e.CULL_FACE),B!==E&&(B===zf?e.cullFace(e.BACK):B===rm?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):gt(e.CULL_FACE),E=B}function Ie(B){B!==R&&(F&&e.lineWidth(B),R=B)}function Tt(B,at,ct){B?(nt(e.POLYGON_OFFSET_FILL),(z!==at||U!==ct)&&(e.polygonOffset(at,ct),z=at,U=ct)):gt(e.POLYGON_OFFSET_FILL)}function Kt(B){B?nt(e.SCISSOR_TEST):gt(e.SCISSOR_TEST)}function Ze(B){B===void 0&&(B=e.TEXTURE0+P-1),W!==B&&(e.activeTexture(B),W=B)}function Ne(B,at,ct){ct===void 0&&(W===null?ct=e.TEXTURE0+P-1:ct=W);let xt=$[ct];xt===void 0&&(xt={type:void 0,texture:void 0},$[ct]=xt),(xt.type!==B||xt.texture!==at)&&(W!==ct&&(e.activeTexture(ct),W=ct),e.bindTexture(B,at||J[B]),xt.type=B,xt.texture=at)}function D(){let B=$[W];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{e.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{e.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{e.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function it(){try{e.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{e.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{e.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{e.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{e.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{e.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(B){Dt.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),Dt.copy(B))}function Vt(B){jt.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),jt.copy(B))}function Ct(B,at){let ct=c.get(at);ct===void 0&&(ct=new WeakMap,c.set(at,ct));let xt=ct.get(B);xt===void 0&&(xt=e.getUniformBlockIndex(at,B.name),ct.set(B,xt))}function ut(B,at){let xt=c.get(at).get(B);l.get(at)!==xt&&(e.uniformBlockBinding(at,xt,B.__bindingPointIndex),l.set(at,xt))}function $t(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},W=null,$={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,y=null,v=null,T=null,w=null,S=new bt(0,0,0),C=0,b=!1,_=null,E=null,R=null,z=null,U=null,Dt.set(0,0,e.canvas.width,e.canvas.height),jt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:gt,bindFramebuffer:Bt,drawBuffers:Pt,useProgram:se,setBlending:Re,setMaterial:Yt,setFlipSided:Gt,setCullFace:St,setLineWidth:Ie,setPolygonOffset:Tt,setScissorTest:Kt,activeTexture:Ze,bindTexture:Ne,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:Et,texImage3D:ot,updateUBOMapping:Ct,uniformBlockBinding:ut,texStorage2D:lt,texStorage3D:At,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:j,compressedTexSubImage3D:Rt,scissor:dt,viewport:Vt,reset:$t}}function r2(e,t,n,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return f?new OffscreenCanvas(D,A):ma("canvas")}function x(D,A,X){let K=1,it=Ne(D);if((it.width>X||it.height>X)&&(K=X/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor(K*it.width),Rt=Math.floor(K*it.height);u===void 0&&(u=p(j,Rt));let lt=A?p(j,Rt):u;return lt.width=j,lt.height=Rt,lt.getContext("2d").drawImage(D,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Rt+")."),lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){e.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(D,A,X,K,it=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=A;if(A===e.RED&&(X===e.FLOAT&&(j=e.R32F),X===e.HALF_FLOAT&&(j=e.R16F),X===e.UNSIGNED_BYTE&&(j=e.R8)),A===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.R8UI),X===e.UNSIGNED_SHORT&&(j=e.R16UI),X===e.UNSIGNED_INT&&(j=e.R32UI),X===e.BYTE&&(j=e.R8I),X===e.SHORT&&(j=e.R16I),X===e.INT&&(j=e.R32I)),A===e.RG&&(X===e.FLOAT&&(j=e.RG32F),X===e.HALF_FLOAT&&(j=e.RG16F),X===e.UNSIGNED_BYTE&&(j=e.RG8)),A===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.RG8UI),X===e.UNSIGNED_SHORT&&(j=e.RG16UI),X===e.UNSIGNED_INT&&(j=e.RG32UI),X===e.BYTE&&(j=e.RG8I),X===e.SHORT&&(j=e.RG16I),X===e.INT&&(j=e.RG32I)),A===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.RGB8UI),X===e.UNSIGNED_SHORT&&(j=e.RGB16UI),X===e.UNSIGNED_INT&&(j=e.RGB32UI),X===e.BYTE&&(j=e.RGB8I),X===e.SHORT&&(j=e.RGB16I),X===e.INT&&(j=e.RGB32I)),A===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),X===e.UNSIGNED_INT&&(j=e.RGBA32UI),X===e.BYTE&&(j=e.RGBA8I),X===e.SHORT&&(j=e.RGBA16I),X===e.INT&&(j=e.RGBA32I)),A===e.RGB&&(X===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),A===e.RGBA){let Rt=it?fa:ae.getTransfer(K);X===e.FLOAT&&(j=e.RGBA32F),X===e.HALF_FLOAT&&(j=e.RGBA16F),X===e.UNSIGNED_BYTE&&(j=Rt===ge?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(D,A){let X;return D?A===null||A===Dr||A===vo?X=e.DEPTH24_STENCIL8:A===mi?X=e.DEPTH32F_STENCIL8:A===xo&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Dr||A===vo?X=e.DEPTH_COMPONENT24:A===mi?X=e.DEPTH_COMPONENT32F:A===xo&&(X=e.DEPTH_COMPONENT16),X}function T(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==wn&&D.minFilter!==nn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){let A=D.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&h.delete(A)}function S(D){let A=D.target;A.removeEventListener("dispose",S),_(A)}function C(D){let A=i.get(D);if(A.__webglInit===void 0)return;let X=D.source,K=d.get(X);if(K){let it=K[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(D),Object.keys(K).length===0&&d.delete(X)}i.remove(D)}function b(D){let A=i.get(D);e.deleteTexture(A.__webglTexture);let X=D.source,K=d.get(X);delete K[A.__cacheKey],o.memory.textures--}function _(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let it=0;it<A.__webglFramebuffer[K].length;it++)e.deleteFramebuffer(A.__webglFramebuffer[K][it]);else e.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)e.deleteFramebuffer(A.__webglFramebuffer[K]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=D.textures;for(let K=0,it=X.length;K<it;K++){let j=i.get(X[K]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(X[K])}i.remove(D)}let E=0;function R(){E=0}function z(){let D=E;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),E+=1,D}function U(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function P(D,A){let X=i.get(D);if(D.isVideoTexture&&Kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let K=D.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,D,A);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+A)}function F(D,A){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){J(X,D,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+A)}function V(D,A){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){J(X,D,A);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+A)}function k(D,A){let X=i.get(D);if(D.version>0&&X.__version!==D.version){nt(X,D,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+A)}let W={[ao]:e.REPEAT,[Tr]:e.CLAMP_TO_EDGE,[Mc]:e.MIRRORED_REPEAT},$={[wn]:e.NEAREST,[Dm]:e.NEAREST_MIPMAP_NEAREST,[Oa]:e.NEAREST_MIPMAP_LINEAR,[nn]:e.LINEAR,[jc]:e.LINEAR_MIPMAP_NEAREST,[zr]:e.LINEAR_MIPMAP_LINEAR},tt={[Nm]:e.NEVER,[Hm]:e.ALWAYS,[Fm]:e.LESS,[Wf]:e.LEQUAL,[Om]:e.EQUAL,[Gm]:e.GEQUAL,[Bm]:e.GREATER,[Vm]:e.NOTEQUAL};function pt(D,A){if(A.type===mi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===nn||A.magFilter===jc||A.magFilter===Oa||A.magFilter===zr||A.minFilter===nn||A.minFilter===jc||A.minFilter===Oa||A.minFilter===zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(D,e.TEXTURE_WRAP_S,W[A.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,W[A.wrapT]),(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)&&e.texParameteri(D,e.TEXTURE_WRAP_R,W[A.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,$[A.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,tt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wn||A.minFilter!==Oa&&A.minFilter!==zr||A.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Dt(D,A){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",w));let K=A.source,it=d.get(K);it===void 0&&(it={},d.set(K,it));let j=U(A);if(j!==D.__cacheKey){it[j]===void 0&&(it[j]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0),it[j].usedTimes++;let Rt=it[D.__cacheKey];Rt!==void 0&&(it[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(A)),D.__cacheKey=j,D.__webglTexture=it[j].texture}return X}function jt(D,A,X){return Math.floor(Math.floor(D/X)/A)}function kt(D,A,X,K){let j=D.updateRanges;if(j.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,X,K,A.data);else{j.sort((ot,dt)=>ot.start-dt.start);let Rt=0;for(let ot=1;ot<j.length;ot++){let dt=j[Rt],Vt=j[ot],Ct=dt.start+dt.count,ut=jt(Vt.start,A.width,4),$t=jt(dt.start,A.width,4);Vt.start<=Ct+1&&ut===$t&&jt(Vt.start+Vt.count-1,A.width,4)===ut?dt.count=Math.max(dt.count,Vt.start+Vt.count-dt.start):(++Rt,j[Rt]=Vt)}j.length=Rt+1;let lt=e.getParameter(e.UNPACK_ROW_LENGTH),At=e.getParameter(e.UNPACK_SKIP_PIXELS),Et=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let ot=0,dt=j.length;ot<dt;ot++){let Vt=j[ot],Ct=Math.floor(Vt.start/4),ut=Math.ceil(Vt.count/4),$t=Ct%A.width,B=Math.floor(Ct/A.width),at=ut,ct=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(e.UNPACK_SKIP_ROWS,B),n.texSubImage2D(e.TEXTURE_2D,0,$t,B,at,ct,X,K,A.data)}D.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,lt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,At),e.pixelStorei(e.UNPACK_SKIP_ROWS,Et)}}function J(D,A,X){let K=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=e.TEXTURE_3D);let it=Dt(D,A),j=A.source;n.bindTexture(K,D.__webglTexture,e.TEXTURE0+X);let Rt=i.get(j);if(j.version!==Rt.__version||it===!0){n.activeTexture(e.TEXTURE0+X);let lt=ae.getPrimaries(ae.workingColorSpace),At=A.colorSpace===gi?null:ae.getPrimaries(A.colorSpace),Et=A.colorSpace===gi||lt===At?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ot=x(A.image,!1,r.maxTextureSize);ot=Ze(A,ot);let dt=s.convert(A.format,A.colorSpace),Vt=s.convert(A.type),Ct=y(A.internalFormat,dt,Vt,A.colorSpace,A.isVideoTexture);pt(K,A);let ut,$t=A.mipmaps,B=A.isVideoTexture!==!0,at=Rt.__version===void 0||it===!0,ct=j.dataReady,xt=T(A,ot);if(A.isDepthTexture)Ct=v(A.format===Mo,A.type),at&&(B?n.texStorage2D(e.TEXTURE_2D,1,Ct,ot.width,ot.height):n.texImage2D(e.TEXTURE_2D,0,Ct,ot.width,ot.height,0,dt,Vt,null));else if(A.isDataTexture)if($t.length>0){B&&at&&n.texStorage2D(e.TEXTURE_2D,xt,Ct,$t[0].width,$t[0].height);for(let rt=0,et=$t.length;rt<et;rt++)ut=$t[rt],B?ct&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,Vt,ut.data):n.texImage2D(e.TEXTURE_2D,rt,Ct,ut.width,ut.height,0,dt,Vt,ut.data);A.generateMipmaps=!1}else B?(at&&n.texStorage2D(e.TEXTURE_2D,xt,Ct,ot.width,ot.height),ct&&kt(A,ot,dt,Vt)):n.texImage2D(e.TEXTURE_2D,0,Ct,ot.width,ot.height,0,dt,Vt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&at&&n.texStorage3D(e.TEXTURE_2D_ARRAY,xt,Ct,$t[0].width,$t[0].height,ot.depth);for(let rt=0,et=$t.length;rt<et;rt++)if(ut=$t[rt],A.format!==Jn)if(dt!==null)if(B){if(ct)if(A.layerUpdates.size>0){let Mt=Jf(ut.width,ut.height,A.format,A.type);for(let qt of A.layerUpdates){let be=ut.data.subarray(qt*Mt/ut.data.BYTES_PER_ELEMENT,(qt+1)*Mt/ut.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,qt,ut.width,ut.height,1,dt,be)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,ot.depth,dt,ut.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,Ct,ut.width,ut.height,ot.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ct&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,ot.depth,dt,Vt,ut.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,Ct,ut.width,ut.height,ot.depth,0,dt,Vt,ut.data)}else{B&&at&&n.texStorage2D(e.TEXTURE_2D,xt,Ct,$t[0].width,$t[0].height);for(let rt=0,et=$t.length;rt<et;rt++)ut=$t[rt],A.format!==Jn?dt!==null?B?ct&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,ut.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,Ct,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ct&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,ut.width,ut.height,dt,Vt,ut.data):n.texImage2D(e.TEXTURE_2D,rt,Ct,ut.width,ut.height,0,dt,Vt,ut.data)}else if(A.isDataArrayTexture)if(B){if(at&&n.texStorage3D(e.TEXTURE_2D_ARRAY,xt,Ct,ot.width,ot.height,ot.depth),ct)if(A.layerUpdates.size>0){let rt=Jf(ot.width,ot.height,A.format,A.type);for(let et of A.layerUpdates){let Mt=ot.data.subarray(et*rt/ot.data.BYTES_PER_ELEMENT,(et+1)*rt/ot.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,dt,Vt,Mt)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,dt,Vt,ot.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ct,ot.width,ot.height,ot.depth,0,dt,Vt,ot.data);else if(A.isData3DTexture)B?(at&&n.texStorage3D(e.TEXTURE_3D,xt,Ct,ot.width,ot.height,ot.depth),ct&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,dt,Vt,ot.data)):n.texImage3D(e.TEXTURE_3D,0,Ct,ot.width,ot.height,ot.depth,0,dt,Vt,ot.data);else if(A.isFramebufferTexture){if(at)if(B)n.texStorage2D(e.TEXTURE_2D,xt,Ct,ot.width,ot.height);else{let rt=ot.width,et=ot.height;for(let Mt=0;Mt<xt;Mt++)n.texImage2D(e.TEXTURE_2D,Mt,Ct,rt,et,0,dt,Vt,null),rt>>=1,et>>=1}}else if($t.length>0){if(B&&at){let rt=Ne($t[0]);n.texStorage2D(e.TEXTURE_2D,xt,Ct,rt.width,rt.height)}for(let rt=0,et=$t.length;rt<et;rt++)ut=$t[rt],B?ct&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,dt,Vt,ut):n.texImage2D(e.TEXTURE_2D,rt,Ct,dt,Vt,ut);A.generateMipmaps=!1}else if(B){if(at){let rt=Ne(ot);n.texStorage2D(e.TEXTURE_2D,xt,Ct,rt.width,rt.height)}ct&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,Vt,ot)}else n.texImage2D(e.TEXTURE_2D,0,Ct,dt,Vt,ot);g(A)&&m(K),Rt.__version=j.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function nt(D,A,X){if(A.image.length!==6)return;let K=Dt(D,A),it=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+X);let j=i.get(it);if(it.version!==j.__version||K===!0){n.activeTexture(e.TEXTURE0+X);let Rt=ae.getPrimaries(ae.workingColorSpace),lt=A.colorSpace===gi?null:ae.getPrimaries(A.colorSpace),At=A.colorSpace===gi||Rt===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Et=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let et=0;et<6;et++)!Et&&!ot?dt[et]=x(A.image[et],!0,r.maxCubemapSize):dt[et]=ot?A.image[et].image:A.image[et],dt[et]=Ze(A,dt[et]);let Vt=dt[0],Ct=s.convert(A.format,A.colorSpace),ut=s.convert(A.type),$t=y(A.internalFormat,Ct,ut,A.colorSpace),B=A.isVideoTexture!==!0,at=j.__version===void 0||K===!0,ct=it.dataReady,xt=T(A,Vt);pt(e.TEXTURE_CUBE_MAP,A);let rt;if(Et){B&&at&&n.texStorage2D(e.TEXTURE_CUBE_MAP,xt,$t,Vt.width,Vt.height);for(let et=0;et<6;et++){rt=dt[et].mipmaps;for(let Mt=0;Mt<rt.length;Mt++){let qt=rt[Mt];A.format!==Jn?Ct!==null?B?ct&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,qt.width,qt.height,Ct,qt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,$t,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,qt.width,qt.height,Ct,ut,qt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,$t,qt.width,qt.height,0,Ct,ut,qt.data)}}}else{if(rt=A.mipmaps,B&&at){rt.length>0&&xt++;let et=Ne(dt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,xt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(ot){B?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,dt[et].width,dt[et].height,Ct,ut,dt[et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,dt[et].width,dt[et].height,0,Ct,ut,dt[et].data);for(let Mt=0;Mt<rt.length;Mt++){let be=rt[Mt].image[et].image;B?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,be.width,be.height,Ct,ut,be.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,$t,be.width,be.height,0,Ct,ut,be.data)}}else{B?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct,ut,dt[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Ct,ut,dt[et]);for(let Mt=0;Mt<rt.length;Mt++){let qt=rt[Mt];B?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Ct,ut,qt.image[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,$t,Ct,ut,qt.image[et])}}}g(A)&&m(e.TEXTURE_CUBE_MAP),j.__version=it.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function gt(D,A,X,K,it,j){let Rt=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),At=y(X.internalFormat,Rt,lt,X.colorSpace),Et=i.get(A),ot=i.get(X);if(ot.__renderTarget=A,!Et.__hasExternalTextures){let dt=Math.max(1,A.width>>j),Vt=Math.max(1,A.height>>j);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,j,At,dt,Vt,A.depth,0,Rt,lt,null):n.texImage2D(it,j,At,dt,Vt,0,Rt,lt,null)}n.bindFramebuffer(e.FRAMEBUFFER,D),Tt(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,it,ot.__webglTexture,0,Ie(A)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,K,it,ot.__webglTexture,j),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(D,A,X){if(e.bindRenderbuffer(e.RENDERBUFFER,D),A.depthBuffer){let K=A.depthTexture,it=K&&K.isDepthTexture?K.type:null,j=v(A.stencilBuffer,it),Rt=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=Ie(A);Tt(A)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,lt,j,A.width,A.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,lt,j,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,j,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Rt,e.RENDERBUFFER,D)}else{let K=A.textures;for(let it=0;it<K.length;it++){let j=K[it],Rt=s.convert(j.format,j.colorSpace),lt=s.convert(j.type),At=y(j.internalFormat,Rt,lt,j.colorSpace),Et=Ie(A);X&&Tt(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Et,At,A.width,A.height):Tt(A)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Et,At,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,At,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let it=K.__webglTexture,j=Ie(A);if(A.depthTexture.format===lo)Tt(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,it,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,it,0);else if(A.depthTexture.format===Mo)Tt(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,it,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function se(D){let A=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let K=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=K}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let K=D.texture.mipmaps;K&&K.length>0?Pt(A.__webglFramebuffer[0],D):Pt(A.__webglFramebuffer,D)}else if(X){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=e.createRenderbuffer(),Bt(A.__webglDepthbuffer[K],D,!1);else{let it=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,j)}}else{let K=D.texture.mipmaps;if(K&&K.length>0?n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Bt(A.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,j)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function an(D,A,X){let K=i.get(D);A!==void 0&&gt(K.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&se(D)}function N(D){let A=D.texture,X=i.get(D),K=i.get(A);D.addEventListener("dispose",S);let it=D.textures,j=D.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture()),K.__version=A.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[lt]=[];for(let At=0;At<A.mipmaps.length;At++)X.__webglFramebuffer[lt][At]=e.createFramebuffer()}else X.__webglFramebuffer[lt]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)X.__webglFramebuffer[lt]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(Rt)for(let lt=0,At=it.length;lt<At;lt++){let Et=i.get(it[lt]);Et.__webglTexture===void 0&&(Et.__webglTexture=e.createTexture(),o.memory.textures++)}if(D.samples>0&&Tt(D)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let lt=0;lt<it.length;lt++){let At=it[lt];X.__webglColorRenderbuffer[lt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[lt]);let Et=s.convert(At.format,At.colorSpace),ot=s.convert(At.type),dt=y(At.internalFormat,Et,ot,At.colorSpace,D.isXRRenderTarget===!0),Vt=Ie(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,Vt,dt,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,X.__webglColorRenderbuffer[lt])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(X.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),pt(e.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let At=0;At<A.mipmaps.length;At++)gt(X.__webglFramebuffer[lt][At],D,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At);else gt(X.__webglFramebuffer[lt],D,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(A)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Rt){for(let lt=0,At=it.length;lt<At;lt++){let Et=it[lt],ot=i.get(Et),dt=e.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(dt=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(dt,ot.__webglTexture),pt(dt,Et),gt(X.__webglFramebuffer,D,Et,e.COLOR_ATTACHMENT0+lt,dt,0),g(Et)&&m(dt)}n.unbindTexture()}else{let lt=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(lt,K.__webglTexture),pt(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let At=0;At<A.mipmaps.length;At++)gt(X.__webglFramebuffer[At],D,A,e.COLOR_ATTACHMENT0,lt,At);else gt(X.__webglFramebuffer,D,A,e.COLOR_ATTACHMENT0,lt,0);g(A)&&m(lt),n.unbindTexture()}D.depthBuffer&&se(D)}function Re(D){let A=D.textures;for(let X=0,K=A.length;X<K;X++){let it=A[X];if(g(it)){let j=M(D),Rt=i.get(it).__webglTexture;n.bindTexture(j,Rt),m(j),n.unbindTexture()}}}let Yt=[],Gt=[];function St(D){if(D.samples>0){if(Tt(D)===!1){let A=D.textures,X=D.width,K=D.height,it=e.COLOR_BUFFER_BIT,j=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Rt=i.get(D),lt=A.length>1;if(lt)for(let Et=0;Et<A.length;Et++)n.bindFramebuffer(e.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Rt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let At=D.texture.mipmaps;At&&At.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),lt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let ot=i.get(A[Et]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ot,0)}e.blitFramebuffer(0,0,X,K,0,0,X,K,it,e.NEAREST),l===!0&&(Yt.length=0,Gt.length=0,Yt.push(e.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Yt.push(j),Gt.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Gt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Yt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),lt)for(let Et=0;Et<A.length;Et++){n.bindFramebuffer(e.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let ot=i.get(A[Et]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Rt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,ot,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function Ie(D){return Math.min(r.maxSamples,D.samples)}function Tt(D){let A=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Kt(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Ze(D,A){let X=D.colorSpace,K=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==as&&X!==gi&&(ae.getTransfer(X)===ge?(K!==Jn||it!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=k,this.rebindTextures=an,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Tt}function s2(e,t){function n(i,r=gi){let s,o=ae.getTransfer(r);if(i===pi)return e.UNSIGNED_BYTE;if(i===Qc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===th)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nf)return e.BYTE;if(i===Ff)return e.SHORT;if(i===xo)return e.UNSIGNED_SHORT;if(i===Kc)return e.INT;if(i===Dr)return e.UNSIGNED_INT;if(i===mi)return e.FLOAT;if(i===yo)return e.HALF_FLOAT;if(i===Vf)return e.ALPHA;if(i===Gf)return e.RGB;if(i===Jn)return e.RGBA;if(i===lo)return e.DEPTH_COMPONENT;if(i===Mo)return e.DEPTH_STENCIL;if(i===eh)return e.RED;if(i===nh)return e.RED_INTEGER;if(i===Hf)return e.RG;if(i===ih)return e.RG_INTEGER;if(i===rh)return e.RGBA_INTEGER;if(i===Va||i===Ga||i===Ha||i===Wa)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===oh||i===ah||i===lh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===uh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ch||i===hh)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===Mh||i===_h||i===wh||i===bh||i===Sh||i===Th)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Eh||i===Ch)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ah)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ih||i===Ph||i===zh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ph)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Ea(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ve({vertexShader:o2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends Qi{constructor(t,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new cd,m={},M=n.getContextAttributes(),y=null,v=null,T=[],w=[],S=new Ot,C=null,b=new Je;b.viewport=new ce;let _=new Je;_.viewport=new ce;let E=[b,_],R=new Bc,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=T[J];return nt===void 0&&(nt=new uo,T[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=T[J];return nt===void 0&&(nt=new uo,T[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=T[J];return nt===void 0&&(nt=new uo,T[J]=nt),nt.getHandSpace()};function P(J){let nt=w.indexOf(J.inputSource);if(nt===-1)return;let gt=T[nt];gt!==void 0&&(gt.update(J.inputSource,J.frame,c||o),gt.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",V);for(let J=0;J<T.length;J++){let nt=w[J];nt!==null&&(w[J]=null,T[J].disconnect(nt))}z=null,U=null,g.reset();for(let J in m)delete m[J];t.setRenderTarget(y),f=null,d=null,u=null,r=null,v=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",F),r.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(S),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Bt=null,Pt=null;M.depth&&(Pt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,gt=M.stencil?Mo:lo,Bt=M.stencil?vo:Dr);let se={colorFormat:n.RGBA8,depthFormat:Pt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(se),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Yn(d.textureWidth,d.textureHeight,{format:Jn,type:pi,depthTexture:new Aa(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,gt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),kt.setContext(r),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(J){for(let nt=0;nt<J.removed.length;nt++){let gt=J.removed[nt],Bt=w.indexOf(gt);Bt>=0&&(w[Bt]=null,T[Bt].disconnect(gt))}for(let nt=0;nt<J.added.length;nt++){let gt=J.added[nt],Bt=w.indexOf(gt);if(Bt===-1){for(let se=0;se<T.length;se++)if(se>=w.length){w.push(gt),Bt=se;break}else if(w[se]===null){w[se]=gt,Bt=se;break}if(Bt===-1)break}let Pt=T[Bt];Pt&&Pt.connect(gt)}}let k=new O,W=new O;function $(J,nt,gt){k.setFromMatrixPosition(nt.matrixWorld),W.setFromMatrixPosition(gt.matrixWorld);let Bt=k.distanceTo(W),Pt=nt.projectionMatrix.elements,se=gt.projectionMatrix.elements,an=Pt[14]/(Pt[10]-1),N=Pt[14]/(Pt[10]+1),Re=(Pt[9]+1)/Pt[5],Yt=(Pt[9]-1)/Pt[5],Gt=(Pt[8]-1)/Pt[0],St=(se[8]+1)/se[0],Ie=an*Gt,Tt=an*St,Kt=Bt/(-Gt+St),Ze=Kt*-Gt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ze),J.translateZ(Kt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Ne=an+Kt,D=N+Kt,A=Ie-Ze,X=Tt+(Bt-Ze),K=Re*N/D*Ne,it=Yt*N/D*Ne;J.projectionMatrix.makePerspective(A,X,K,it,Ne,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function tt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let nt=J.near,gt=J.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),R.near=_.near=b.near=nt,R.far=_.far=b.far=gt,(z!==R.near||U!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,U=R.far),R.layers.mask=J.layers.mask|6,b.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let Bt=J.parent,Pt=R.cameras;tt(R,Bt);for(let se=0;se<Pt.length;se++)tt(Pt[se],Bt);Pt.length===2?$(R,b,_):R.projectionMatrix.copy(b.projectionMatrix),pt(J,R,Bt)};function pt(J,nt,gt){gt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(gt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=pa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(J){return m[J]};let Dt=null;function jt(J,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Bt=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,Bt=!0);for(let N=0;N<gt.length;N++){let Re=gt[N],Yt=null;if(f!==null)Yt=f.getViewport(Re);else{let St=u.getViewSubImage(d,Re);Yt=St.viewport,N===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let Gt=E[N];Gt===void 0&&(Gt=new Je,Gt.layers.enable(N),Gt.viewport=new ce,E[N]=Gt),Gt.matrix.fromArray(Re.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Re.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),N===0&&(R.matrix.copy(Gt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Bt===!0&&R.cameras.push(Gt)}let Pt=r.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let N=u.getDepthInformation(gt[0]);N&&N.isValid&&N.texture&&g.init(N,r.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<gt.length;N++){let Re=gt[N].camera;if(Re){let Yt=m[Re];Yt||(Yt=new Ea,m[Re]=Yt);let Gt=u.getCameraImage(Re);Yt.sourceTexture=Gt}}}}for(let gt=0;gt<T.length;gt++){let Bt=w[gt],Pt=T[gt];Bt!==null&&Pt!==void 0&&Pt.update(Bt,nt,c||o)}Dt&&Dt(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let kt=new vg;kt.setAnimationLoop(jt),this.setAnimationLoop=function(J){Dt=J},this.dispose=function(){}}},ms=new Zn,l2=new we;function c2(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yf(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,ms.copy(v),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(ms)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=y*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function h2(e,t,n,i){let r={},s={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let v=y.program;i.uniformBlockBinding(M,v)}function c(M,y){let v=r[M.id];v===void 0&&(p(M),v=h(M),r[M.id]=v,M.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(M,T);let w=t.render.frame;s[M.id]!==w&&(d(M),s[M.id]=w)}function h(M){let y=u();M.__bindingPointIndex=y;let v=e.createBuffer(),T=M.__size,w=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,T,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=r[M.id],v=M.uniforms,T=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let w=0,S=v.length;w<S;w++){let C=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,_=C.length;b<_;b++){let E=C[b];if(f(E,w,b,T)===!0){let R=E.__offset,z=Array.isArray(E.value)?E.value:[E.value],U=0;for(let P=0;P<z.length;P++){let F=z[P],V=x(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,R+U,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,E.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,y,v,T){let w=M.value,S=y+"_"+v;if(T[S]===void 0)return typeof w=="number"||typeof w=="boolean"?T[S]=w:T[S]=w.clone(),!0;{let C=T[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function p(M){let y=M.uniforms,v=0,T=16;for(let S=0,C=y.length;S<C;S++){let b=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,E=b.length;_<E;_++){let R=b[_],z=Array.isArray(R.value)?R.value:[R.value];for(let U=0,P=z.length;U<P;U++){let F=z[U],V=x(F),k=v%T,W=k%V.boundary,$=k+W;v+=W,$!==0&&T-$<V.storage&&(v+=T-$),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=V.storage}}}let w=v%T;return w>0&&(v+=T-w),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(let M in r)e.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Oh=class{constructor(t={}){let{canvas:n=Wm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=gn;let w=0,S=0,C=null,b=-1,_=null,E=new ce,R=new ce,z=null,U=new bt(0),P=0,F=n.width,V=n.height,k=1,W=null,$=null,tt=new ce(0,0,F,V),pt=new ce(0,0,F,V),Dt=!1,jt=new po,kt=!1,J=!1,nt=new we,gt=new O,Bt=new ce,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function an(){return C===null?k:1}let N=i;function Re(I,G){return n.getContext(I,G)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ct,!1),n.addEventListener("webglcontextrestored",xt,!1),n.addEventListener("webglcontextcreationerror",rt,!1),N===null){let G="webgl2";if(N=Re(G,I),N===null)throw Re(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Yt,Gt,St,Ie,Tt,Kt,Ze,Ne,D,A,X,K,it,j,Rt,lt,At,Et,ot,dt,Vt,Ct,ut,$t;function B(){Yt=new Cb(N),Yt.init(),Ct=new s2(N,Yt),Gt=new _b(N,Yt,t,Ct),St=new i2(N,Yt),Gt.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),Ie=new Pb(N),Tt=new WS,Kt=new r2(N,Yt,St,Tt,Gt,Ct,Ie),Ze=new bb(v),Ne=new Eb(v),D=new NM(N),ut=new vb(N,D),A=new Rb(N,D,Ie,ut),X=new Db(N,A,D,Ie),ot=new zb(N,Gt,Kt),lt=new wb(Tt),K=new HS(v,Ze,Ne,Yt,Gt,ut,lt),it=new c2(v,Tt),j=new qS,Rt=new KS(Yt),Et=new yb(v,Ze,Ne,St,X,f,l),At=new e2(v,X,Gt),$t=new h2(N,Ie,Gt,St),dt=new Mb(N,Yt,Ie),Vt=new Ib(N,Yt,Ie),Ie.programs=K.programs,v.capabilities=Gt,v.extensions=Yt,v.properties=Tt,v.renderLists=j,v.shadowMap=At,v.state=St,v.info=Ie}B();let at=new hd(v,N);this.xr=at,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=Yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(F,V,!1))},this.getSize=function(I){return I.set(F,V)},this.setSize=function(I,G,q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,V=G,n.width=Math.floor(I*k),n.height=Math.floor(G*k),q===!0&&(n.style.width=I+"px",n.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(F*k,V*k).floor()},this.setDrawingBufferSize=function(I,G,q){F=I,V=G,k=q,n.width=Math.floor(I*q),n.height=Math.floor(G*q),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(tt)},this.setViewport=function(I,G,q,Z){I.isVector4?tt.set(I.x,I.y,I.z,I.w):tt.set(I,G,q,Z),St.viewport(E.copy(tt).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(pt)},this.setScissor=function(I,G,q,Z){I.isVector4?pt.set(I.x,I.y,I.z,I.w):pt.set(I,G,q,Z),St.scissor(R.copy(pt).multiplyScalar(k).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(I){St.setScissorTest(Dt=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){$=I},this.getClearColor=function(I){return I.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,q=!0){let Z=0;if(I){let H=!1;if(C!==null){let st=C.texture.format;H=st===rh||st===ih||st===nh}if(H){let st=C.texture.type,ft=st===pi||st===Dr||st===xo||st===vo||st===Qc||st===th,yt=Et.getClearColor(),mt=Et.getClearAlpha(),Ft=yt.r,Ht=yt.g,zt=yt.b;ft?(p[0]=Ft,p[1]=Ht,p[2]=zt,p[3]=mt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Ft,x[1]=Ht,x[2]=zt,x[3]=mt,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}G&&(Z|=N.DEPTH_BUFFER_BIT),q&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ct,!1),n.removeEventListener("webglcontextrestored",xt,!1),n.removeEventListener("webglcontextcreationerror",rt,!1),Et.dispose(),j.dispose(),Rt.dispose(),Tt.dispose(),Ze.dispose(),Ne.dispose(),X.dispose(),ut.dispose(),$t.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",Ti),at.removeEventListener("sessionend",$p),Zr.stop()};function ct(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=Ie.autoReset,G=At.enabled,q=At.autoUpdate,Z=At.needsUpdate,H=At.type;B(),Ie.autoReset=I,At.enabled=G,At.autoUpdate=q,At.needsUpdate=Z,At.type=H}function rt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function et(I){let G=I.target;G.removeEventListener("dispose",et),Mt(G)}function Mt(I){qt(I),Tt.remove(I)}function qt(I){let G=Tt.get(I).programs;G!==void 0&&(G.forEach(function(q){K.releaseProgram(q)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,q,Z,H,st){G===null&&(G=Pt);let ft=H.isMesh&&H.matrixWorld.determinant()<0,yt=Rv(I,G,q,Z,H);St.setMaterial(Z,ft);let mt=q.index,Ft=1;if(Z.wireframe===!0){if(mt=A.getWireframeAttribute(q),mt===void 0)return;Ft=2}let Ht=q.drawRange,zt=q.attributes.position,ne=Ht.start*Ft,ye=(Ht.start+Ht.count)*Ft;st!==null&&(ne=Math.max(ne,st.start*Ft),ye=Math.min(ye,(st.start+st.count)*Ft)),mt!==null?(ne=Math.max(ne,0),ye=Math.min(ye,mt.count)):zt!=null&&(ne=Math.max(ne,0),ye=Math.min(ye,zt.count));let ke=ye-ne;if(ke<0||ke===1/0)return;ut.setup(H,Z,yt,q,mt);let Ae,_e=dt;if(mt!==null&&(Ae=D.get(mt),_e=Vt,_e.setIndex(Ae)),H.isMesh)Z.wireframe===!0?(St.setLineWidth(Z.wireframeLinewidth*an()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(H.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),St.setLineWidth(Ut*an()),H.isLineSegments?_e.setMode(N.LINES):H.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else H.isPoints?_e.setMode(N.POINTS):H.isSprite&&_e.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))_e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ut=H._multiDrawStarts,ze=H._multiDrawCounts,le=H._multiDrawCount,Pn=mt?D.get(mt).bytesPerElement:1,Os=Tt.get(Z).currentProgram.getUniforms();for(let zn=0;zn<le;zn++)Os.setValue(N,"_gl_DrawID",zn),_e.render(Ut[zn]/Pn,ze[zn])}else if(H.isInstancedMesh)_e.renderInstances(ne,ke,H.count);else if(q.isInstancedBufferGeometry){let Ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ze=Math.min(q.instanceCount,Ut);_e.renderInstances(ne,ke,ze)}else _e.render(ne,ke)};function be(I,G,q){I.transparent===!0&&I.side===Le&&I.forceSinglePass===!1?(I.side=yn,I.needsUpdate=!0,Fl(I,G,q),I.side=Ki,I.needsUpdate=!0,Fl(I,G,q),I.side=Le):Fl(I,G,q)}this.compile=function(I,G,q=null){q===null&&(q=I),m=Rt.get(q),m.init(G),y.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),I!==q&&I.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let Z=new Set;return I.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let st=H.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let yt=st[ft];be(yt,q,H),Z.add(yt)}else be(st,q,H),Z.add(st)}),m=y.pop(),Z},this.compileAsync=function(I,G,q=null){let Z=this.compile(I,G,q);return new Promise(H=>{function st(){if(Z.forEach(function(ft){Tt.get(ft).currentProgram.isReady()&&Z.delete(ft)}),Z.size===0){H(I);return}setTimeout(st,10)}Yt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let de=null;function Hi(I){de&&de(I)}function Ti(){Zr.stop()}function $p(){Zr.start()}let Zr=new vg;Zr.setAnimationLoop(Hi),typeof self<"u"&&Zr.setContext(self),this.setAnimationLoop=function(I){de=I,at.setAnimationLoop(I),I===null?Zr.stop():Zr.start()},at.addEventListener("sessionstart",Ti),at.addEventListener("sessionend",$p),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(G),G=at.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,G,C),m=Rt.get(I,y.length),m.init(G),y.push(m),nt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),jt.setFromProjectionMatrix(nt,ui,G.reversedDepth),J=this.localClippingEnabled,kt=lt.init(this.clippingPlanes,J),g=j.get(I,M.length),g.init(),M.push(g),at.enabled===!0&&at.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&Nu(st,G,-1/0,v.sortObjects)}Nu(I,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(W,$),se=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,se&&Et.addToRenderList(g,I),this.info.render.frame++,kt===!0&&lt.beginShadows();let q=m.state.shadowsArray;At.render(q,I,G),kt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,H=g.transmissive;if(m.setupLights(),G.isArrayCamera){let st=G.cameras;if(H.length>0)for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];jp(Z,H,I,mt)}se&&Et.render(I);for(let ft=0,yt=st.length;ft<yt;ft++){let mt=st[ft];Jp(g,I,mt,mt.viewport)}}else H.length>0&&jp(Z,H,I,G),se&&Et.render(I),Jp(g,I,G);C!==null&&S===0&&(Kt.updateMultisampleRenderTarget(C),Kt.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(v,I,G),ut.resetDefaultState(),b=-1,_=null,y.pop(),y.length>0?(m=y[y.length-1],kt===!0&&lt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Nu(I,G,q,Z){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||jt.intersectsSprite(I)){Z&&Bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(nt);let ft=X.update(I),yt=I.material;yt.visible&&g.push(I,ft,yt,q,Bt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||jt.intersectsObject(I))){let ft=X.update(I),yt=I.material;if(Z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Bt.copy(I.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Bt.copy(ft.boundingSphere.center)),Bt.applyMatrix4(I.matrixWorld).applyMatrix4(nt)),Array.isArray(yt)){let mt=ft.groups;for(let Ft=0,Ht=mt.length;Ft<Ht;Ft++){let zt=mt[Ft],ne=yt[zt.materialIndex];ne&&ne.visible&&g.push(I,ft,ne,q,Bt.z,zt)}}else yt.visible&&g.push(I,ft,yt,q,Bt.z,null)}}let st=I.children;for(let ft=0,yt=st.length;ft<yt;ft++)Nu(st[ft],G,q,Z)}function Jp(I,G,q,Z){let H=I.opaque,st=I.transmissive,ft=I.transparent;m.setupLightsView(q),kt===!0&&lt.setGlobalState(v.clippingPlanes,q),Z&&St.viewport(E.copy(Z)),H.length>0&&Nl(H,G,q),st.length>0&&Nl(st,G,q),ft.length>0&&Nl(ft,G,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function jp(I,G,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Yn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?yo:pi,minFilter:zr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let st=m.state.transmissionRenderTarget[Z.id],ft=Z.viewport||E;st.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);let yt=v.getRenderTarget(),mt=v.getActiveCubeFace(),Ft=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(U),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),se&&Et.render(q);let Ht=v.toneMapping;v.toneMapping=ir;let zt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),kt===!0&&lt.setGlobalState(v.clippingPlanes,Z),Nl(I,q,Z),Kt.updateMultisampleRenderTarget(st),Kt.updateRenderTargetMipmap(st),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ye=0,ke=G.length;ye<ke;ye++){let Ae=G[ye],_e=Ae.object,Ut=Ae.geometry,ze=Ae.material,le=Ae.group;if(ze.side===Le&&_e.layers.test(Z.layers)){let Pn=ze.side;ze.side=yn,ze.needsUpdate=!0,Kp(_e,q,Z,Ut,ze,le),ze.side=Pn,ze.needsUpdate=!0,ne=!0}}ne===!0&&(Kt.updateMultisampleRenderTarget(st),Kt.updateRenderTargetMipmap(st))}v.setRenderTarget(yt,mt,Ft),v.setClearColor(U,P),zt!==void 0&&(Z.viewport=zt),v.toneMapping=Ht}function Nl(I,G,q){let Z=G.isScene===!0?G.overrideMaterial:null;for(let H=0,st=I.length;H<st;H++){let ft=I[H],yt=ft.object,mt=ft.geometry,Ft=ft.group,Ht=ft.material;Ht.allowOverride===!0&&Z!==null&&(Ht=Z),yt.layers.test(q.layers)&&Kp(yt,G,q,mt,Ht,Ft)}}function Kp(I,G,q,Z,H,st){I.onBeforeRender(v,G,q,Z,H,st),I.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),H.onBeforeRender(v,G,q,Z,I,st),H.transparent===!0&&H.side===Le&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,v.renderBufferDirect(q,G,Z,H,I,st),H.side=Ki,H.needsUpdate=!0,v.renderBufferDirect(q,G,Z,H,I,st),H.side=Le):v.renderBufferDirect(q,G,Z,H,I,st),I.onAfterRender(v,G,q,Z,H,st)}function Fl(I,G,q){G.isScene!==!0&&(G=Pt);let Z=Tt.get(I),H=m.state.lights,st=m.state.shadowsArray,ft=H.state.version,yt=K.getParameters(I,H.state,st,G,q),mt=K.getProgramCacheKey(yt),Ft=Z.programs;Z.environment=I.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(I.isMeshStandardMaterial?Ne:Ze).get(I.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Ft===void 0&&(I.addEventListener("dispose",et),Ft=new Map,Z.programs=Ft);let Ht=Ft.get(mt);if(Ht!==void 0){if(Z.currentProgram===Ht&&Z.lightsStateVersion===ft)return t0(I,yt),Ht}else yt.uniforms=K.getUniforms(I),I.onBeforeCompile(yt,v),Ht=K.acquireProgram(yt,mt),Ft.set(mt,Ht),Z.uniforms=yt.uniforms;let zt=Z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=lt.uniform),t0(I,yt),Z.needsLights=Pv(I),Z.lightsStateVersion=ft,Z.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.directionalShadowMap.value=H.state.directionalShadowMap,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotShadowMap.value=H.state.spotShadowMap,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMap.value=H.state.pointShadowMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ht,Z.uniformsList=null,Ht}function Qp(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=bo.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function t0(I,G){let q=Tt.get(I);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Rv(I,G,q,Z,H){G.isScene!==!0&&(G=Pt),Kt.resetTextureUnits();let st=G.fog,ft=Z.isMeshStandardMaterial?G.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:as,mt=(Z.isMeshStandardMaterial?Ne:Ze).get(Z.envMap||ft),Ft=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,ye=!!q.morphAttributes.color,ke=ir;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ke=v.toneMapping);let Ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=Ae!==void 0?Ae.length:0,Ut=Tt.get(Z),ze=m.state.lights;if(kt===!0&&(J===!0||I!==_)){let pn=I===_&&Z.id===b;lt.setState(Z,I,pn)}let le=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ze.state.version||Ut.outputColorSpace!==yt||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==mt||Z.fog===!0&&Ut.fog!==st||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==lt.numPlanes||Ut.numIntersection!==lt.numIntersection)||Ut.vertexAlphas!==Ft||Ut.vertexTangents!==Ht||Ut.morphTargets!==zt||Ut.morphNormals!==ne||Ut.morphColors!==ye||Ut.toneMapping!==ke||Ut.morphTargetsCount!==_e)&&(le=!0):(le=!0,Ut.__version=Z.version);let Pn=Ut.currentProgram;le===!0&&(Pn=Fl(Z,G,H));let Os=!1,zn=!1,$o=!1,De=Pn.getUniforms(),Wn=Ut.uniforms;if(St.useProgram(Pn.program)&&(Os=!0,zn=!0,$o=!0),Z.id!==b&&(b=Z.id,zn=!0),Os||_!==I){St.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),De.setValue(N,"projectionMatrix",I.projectionMatrix),De.setValue(N,"viewMatrix",I.matrixWorldInverse);let Mn=De.map.cameraPosition;Mn!==void 0&&Mn.setValue(N,gt.setFromMatrixPosition(I.matrixWorld)),Gt.logarithmicDepthBuffer&&De.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&De.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,zn=!0,$o=!0)}if(H.isSkinnedMesh){De.setOptional(N,H,"bindMatrix"),De.setOptional(N,H,"bindMatrixInverse");let pn=H.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),De.setValue(N,"boneTexture",pn.boneTexture,Kt))}H.isBatchedMesh&&(De.setOptional(N,H,"batchingTexture"),De.setValue(N,"batchingTexture",H._matricesTexture,Kt),De.setOptional(N,H,"batchingIdTexture"),De.setValue(N,"batchingIdTexture",H._indirectTexture,Kt),De.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&De.setValue(N,"batchingColorTexture",H._colorsTexture,Kt));let Xn=q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&ot.update(H,q,Pn),(zn||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,De.setValue(N,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Wn.envMap.value=mt,Wn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Wn.envMapIntensity.value=G.environmentIntensity),zn&&(De.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&Iv(Wn,$o),st&&Z.fog===!0&&it.refreshFogUniforms(Wn,st),it.refreshMaterialUniforms(Wn,Z,k,V,m.state.transmissionRenderTarget[I.id]),bo.upload(N,Qp(Ut),Wn,Kt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(bo.upload(N,Qp(Ut),Wn,Kt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&De.setValue(N,"center",H.center),De.setValue(N,"modelViewMatrix",H.modelViewMatrix),De.setValue(N,"normalMatrix",H.normalMatrix),De.setValue(N,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let pn=Z.uniformsGroups;for(let Mn=0,Fu=pn.length;Mn<Fu;Mn++){let $r=pn[Mn];$t.update($r,Pn),$t.bind($r,Pn)}}return Pn}function Iv(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Pv(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,G,q){let Z=Tt.get(I);Z.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Tt.get(I.texture).__webglTexture=G,Tt.get(I.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let q=Tt.get(I);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let zv=N.createFramebuffer();this.setRenderTarget=function(I,G=0,q=0){C=I,w=G,S=q;let Z=!0,H=null,st=!1,ft=!1;if(I){let mt=Tt.get(I);if(mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(mt.__webglFramebuffer===void 0)Kt.setupRenderTarget(I);else if(mt.__hasExternalTextures)Kt.rebindTextures(I,Tt.get(I.texture).__webglTexture,Tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let zt=I.depthTexture;if(mt.__boundDepthTexture!==zt){if(zt!==null&&Tt.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(I)}}let Ft=I.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ft=!0);let Ht=Tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?H=Ht[G][q]:H=Ht[G],st=!0):I.samples>0&&Kt.useMultisampledRTT(I)===!1?H=Tt.get(I).__webglMultisampledFramebuffer:Array.isArray(Ht)?H=Ht[q]:H=Ht,E.copy(I.viewport),R.copy(I.scissor),z=I.scissorTest}else E.copy(tt).multiplyScalar(k).floor(),R.copy(pt).multiplyScalar(k).floor(),z=Dt;if(q!==0&&(H=zv),St.bindFramebuffer(N.FRAMEBUFFER,H)&&Z&&St.drawBuffers(I,H),St.viewport(E),St.scissor(R),St.setScissorTest(z),st){let mt=Tt.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,mt.__webglTexture,q)}else if(ft){let mt=G;for(let Ft=0;Ft<I.textures.length;Ft++){let Ht=Tt.get(I.textures[Ft]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ft,Ht.__webglTexture,q,mt)}}else if(I!==null&&q!==0){let mt=Tt.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mt.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(I,G,q,Z,H,st,ft,yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){St.bindFramebuffer(N.FRAMEBUFFER,mt);try{let Ft=I.textures[yt],Ht=Ft.format,zt=Ft.type;if(!Gt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-Z&&q>=0&&q<=I.height-H&&(I.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(G,q,Z,H,Ct.convert(Ht),Ct.convert(zt),st))}finally{let Ft=C!==null?Tt.get(C).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,G,q,Z,H,st,ft,yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(G>=0&&G<=I.width-Z&&q>=0&&q<=I.height-H){St.bindFramebuffer(N.FRAMEBUFFER,mt);let Ft=I.textures[yt],Ht=Ft.format,zt=Ft.type;if(!Gt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.bufferData(N.PIXEL_PACK_BUFFER,st.byteLength,N.STREAM_READ),I.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(G,q,Z,H,Ct.convert(Ht),Ct.convert(zt),0);let ye=C!==null?Tt.get(C).__webglFramebuffer:null;St.bindFramebuffer(N.FRAMEBUFFER,ye);let ke=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xm(N,ke,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,st),N.deleteBuffer(ne),N.deleteSync(ke),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,q=0){let Z=Math.pow(2,-q),H=Math.floor(I.image.width*Z),st=Math.floor(I.image.height*Z),ft=G!==null?G.x:0,yt=G!==null?G.y:0;Kt.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,ft,yt,H,st),St.unbindTexture()};let Dv=N.createFramebuffer(),Lv=N.createFramebuffer();this.copyTextureToTexture=function(I,G,q=null,Z=null,H=0,st=null){st===null&&(H!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=H,H=0):st=0);let ft,yt,mt,Ft,Ht,zt,ne,ye,ke,Ae=I.isCompressedTexture?I.mipmaps[st]:I.image;if(q!==null)ft=q.max.x-q.min.x,yt=q.max.y-q.min.y,mt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Ht=q.min.y,zt=q.isBox3?q.min.z:0;else{let Xn=Math.pow(2,-H);ft=Math.floor(Ae.width*Xn),yt=Math.floor(Ae.height*Xn),I.isDataArrayTexture?mt=Ae.depth:I.isData3DTexture?mt=Math.floor(Ae.depth*Xn):mt=1,Ft=0,Ht=0,zt=0}Z!==null?(ne=Z.x,ye=Z.y,ke=Z.z):(ne=0,ye=0,ke=0);let _e=Ct.convert(G.format),Ut=Ct.convert(G.type),ze;G.isData3DTexture?(Kt.setTexture3D(G,0),ze=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Kt.setTexture2DArray(G,0),ze=N.TEXTURE_2D_ARRAY):(Kt.setTexture2D(G,0),ze=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let le=N.getParameter(N.UNPACK_ROW_LENGTH),Pn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Os=N.getParameter(N.UNPACK_SKIP_PIXELS),zn=N.getParameter(N.UNPACK_SKIP_ROWS),$o=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ae.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zt);let De=I.isDataArrayTexture||I.isData3DTexture,Wn=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let Xn=Tt.get(I),pn=Tt.get(G),Mn=Tt.get(Xn.__renderTarget),Fu=Tt.get(pn.__renderTarget);St.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fu.__webglFramebuffer);for(let $r=0;$r<mt;$r++)De&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,H,zt+$r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(G).__webglTexture,st,ke+$r)),N.blitFramebuffer(Ft,Ht,ft,yt,ne,ye,ft,yt,N.DEPTH_BUFFER_BIT,N.NEAREST);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||I.isRenderTargetTexture||Tt.has(I)){let Xn=Tt.get(I),pn=Tt.get(G);St.bindFramebuffer(N.READ_FRAMEBUFFER,Dv),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,Lv);for(let Mn=0;Mn<mt;Mn++)De?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xn.__webglTexture,H,zt+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xn.__webglTexture,H),Wn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pn.__webglTexture,st,ke+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pn.__webglTexture,st),H!==0?N.blitFramebuffer(Ft,Ht,ft,yt,ne,ye,ft,yt,N.COLOR_BUFFER_BIT,N.NEAREST):Wn?N.copyTexSubImage3D(ze,st,ne,ye,ke+Mn,Ft,Ht,ft,yt):N.copyTexSubImage2D(ze,st,ne,ye,Ft,Ht,ft,yt);St.bindFramebuffer(N.READ_FRAMEBUFFER,null),St.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Wn?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(ze,st,ne,ye,ke,ft,yt,mt,_e,Ut,Ae.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(ze,st,ne,ye,ke,ft,yt,mt,_e,Ae.data):N.texSubImage3D(ze,st,ne,ye,ke,ft,yt,mt,_e,Ut,Ae):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,st,ne,ye,ft,yt,_e,Ut,Ae.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,st,ne,ye,Ae.width,Ae.height,_e,Ae.data):N.texSubImage2D(N.TEXTURE_2D,st,ne,ye,ft,yt,_e,Ut,Ae);N.pixelStorei(N.UNPACK_ROW_LENGTH,le),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Os),N.pixelStorei(N.UNPACK_SKIP_ROWS,zn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$o),st===0&&G.generateMipmaps&&N.generateMipmap(ze),St.unbindTexture()},this.initRenderTarget=function(I){Tt.get(I).__webglFramebuffer===void 0&&Kt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Kt.setTextureCube(I,0):I.isData3DTexture?Kt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Kt.setTexture2DArray(I,0):Kt.setTexture2D(I,0),St.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,St.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}};function jn(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},a=e[0].morphTargetsRelative,l=new ue,c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Sg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Sg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Sg(e){let t,n,i,r=-1,s=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let o=new t(s),a=new xe(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<n;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*n}return r!==void 0&&(a.gpuType=r),a}var u2={coat:13081186,cream:15721160,toast:9067059},Tg=[{coat:7828332,cream:12169893,toast:4867907},{coat:9208435,cream:13287337,toast:5984582},{coat:4999754,cream:9143936,toast:2960429}],Ag=2760474,f2=new te({vertexColors:!0,roughness:.95});function Vh(e,t){let n=new bt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new xe(i,3)),e}var Kn=(e,t,n,i,r,s,o)=>Vh(new He(1,12,9),e).scale(r,s,o).translate(t,n,i);function fd(e,t,n,i,r=i){let s=new O(...t),o=new O(...n),a=o.clone().sub(s),l=Vh(new re(r,i,a.length(),7),e);return l.applyQuaternion(new kn().setFromUnitVectors(new O(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function qa(e,t,n,i,r,s){return Vh(new mo(.02,r,5),e).rotateX(s).rotateZ(-t*5).translate(t,n,i)}function Ya(e,t){let n=new vt(jn(t),f2);return n.layers.set(1),e.add(n),n}function Gh(e=null){let{coat:t,cream:n,toast:i}=e===null?u2:Tg[e%Tg.length],r=new wt,s=new wt;r.add(s);let o=[Kn(t,0,.27,.01,.092,.095,.2),Kn(t,0,.285,-.13,.088,.1,.09),Kn(n,0,.245,-.165,.066,.08,.062),Kn(i,0,.325,.04,.065,.048,.13)];for(let M=0;M<16;M++)o.push(qa(M%3?t:i,.07*Math.sin(M*2.4),.35-.018*(M%3),-.14+.022*M,.065,.95));for(let M=0;M<7;M++)o.push(qa(n,.05*Math.sin(M*1.9),.2,-.19+.012*M,.06,Math.PI-.3));Ya(s,o);let a=new wt;a.position.set(0,.32,.18),s.add(a),Ya(a,[fd(t,[0,0,0],[0,.12,.055],.024,.017),Kn(n,0,.145,.055,.026,.045,.026)]);let l=new wt;l.position.set(0,.35,-.17),s.add(l);let c=[fd(t,[0,-.06,.03],[0,.05,-.02],.066,.056),Kn(t,0,.09,-.045,.076,.07,.078),Kn(n,0,.064,-.125,.04,.034,.055),Kn(Ag,0,.082,e===null?-.18:-.212,.017,.013,.012)];e!==null&&c.push(Kn(t,0,.075,-.155,.033,.03,.062));for(let M of[-1,1])c.push(Kn(e===null?Ag:14263866,M*.034,.108,-.108,.012,e===null?.013:.008,.009),Kn(16777215,M*.031,.113,-.116,.003,.003,.002)),e===null&&c.push(qa(n,M*.035,.138,-.105,.045,-.9),qa(n,M*.026,.035,-.135,.06,Math.PI+.35),qa(i,M*.06,.14,-.03,.05,.3));Ya(l,c);let h=[-1,1].map(M=>{let y=new wt;return y.position.set(M*.055,.142,-.03),l.add(y),Ya(y,[Vh(new mo(.032,.085,6),i).scale(1,1,.45).translate(0,.036,0)]),y}),u=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([M,y])=>{let v=new wt;return v.position.set(M,.22,y),s.add(v),Ya(v,[fd(t,[0,.02,0],[0,-.17,0],.03,.02),Kn(n,0,-.2,-.012,.025,.02,.034)]),v}),d=0,f=0,p=0,x=0,g=0,m=0;return r.pose=(M,y,v)=>{let T=1-Math.exp(-y*8),w=M.mood==="alert"||M.mood==="uneasy",S=M.mood==="working",C=M.mood==="lying down",b=M.swimming?2.4:M.pace||0;M.says&&M.says.n!==g&&(m=M.says.how==="bark"?1.1:M.says.how==="yap"?.3:0),g=M.says?.n??g,m=Math.max(0,m-y);let _=m>0?Math.max(0,Math.sin(m*Math.PI*2/.35)):0;d+=y*(b?5+b*3.1:0),f+=((C?1:0)-f)*(1-Math.exp(-y*3)),p+=((w?1:0)-p)*T,x+=((M.mood==="here"&&Math.sin(v*.6)>.75?.42:0)-x)*T,s.position.y=-.135*f+Math.abs(Math.sin(d))*Math.min(.045,b*.008)+.004*Math.sin(v*2.2)+.035*_,u.forEach((R,z)=>{R.rotation.x=Math.min(.75,b*.17)*Math.sin(d+(z===0||z===3?0:Math.PI))+f*(z<2?1.45:-1.45)}),l.rotation.set(M.mood==="uneasy"?-.25:M.mood==="reporting"?.45:S?-.6+.12*Math.sin(v*6):-.42*f+.1*p+.05*Math.sin(v*.9)+.6*_,0,x),l.position.y=.35-.05*f,h[0].rotation.set(.1-.15*p,0,.35-.3*p),e!==null?h[1].rotation.set(.1-.15*p,0,-.35+.3*p):h[1].rotation.set(-1.5+1.15*p+.12*Math.sin(d),0,-.5+.2*p);let E=M.mood==="happy"?17:w?0:C?3:9;e!==null?a.rotation.set(M.mood==="uneasy"?1.25:2.1,0,.12*Math.sin(d*.5)):a.rotation.set(M.mood==="uneasy"?1.7:f*.9,0,w?0:(M.mood==="happy"?.85:.42)*Math.sin(v*E)),s.rotation.z=M.mood==="happy"?.09*Math.sin(v*17):0},r}function Wh(){let e=null;return{hear(t,n){let i=n-t;e===null||Math.abs(i-e)>5e3?e=i:e=i<e?e+(i-e)*.25:e+Math.min(1,(i-e)*.005)},then:t=>t-(e??0)-800}}function Hh(e=14,t=e){let n=[],i=-1/0,r=-1/0;return{get last(){return n.at(-1)},push(s,o){if(s<=i)return;i=s;let a=n.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(n=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(n=[l]);let h=s-a.t>1200;(h||r>a.t)&&n.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,n.at(-1).t+1,n.at(-1).t+c/(h?t:e)*1e3)),l.t<=n.at(-1).t&&(l.t=n.at(-1).t+1),n.push(l),n.length>24&&n.shift()},read(s){if(!n.length)return null;for(r=s;n.length>3&&n[2].t<s;)n.shift();let o=n.findIndex(x=>x.t>s);if(o<=0){let x=o===0?n[0]:n.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=n[o-1],l=n[o],c=l.t-a.t,h=(s-a.t)/c,u=(x,g,m,M)=>{let y=g&&(m[x]-g[x])/(m.t-g.t),v=M&&(M[x]-m[x])/(M.t-m.t);return g===void 0?v:M===void 0?y:y*v<=0?0:2*y*v/(y+v)},d={...a.d},f=0,p=0;for(let x of["x","y","z"]){let g=u(x,n[o-2],a,l)*c,m=u(x,a,l,n[o+1])*c,M=l[x]-a[x];d[x]=a[x]+g*h+(3*M-2*g-m)*h*h+(g+m-2*M)*h*h*h;let y=(g+2*(3*M-2*g-m)*h+3*(g+m-2*M)*h*h)/c*1e3;x==="x"&&(f=y),x==="z"&&(p=y)}return d.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,d.pace=Math.hypot(f,p),d}}}function Tn(e){let t=Wh(),n=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)n.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),n.has(l.id)||n.set(l.id,{track:Hh(e)});let c=n.get(l.id);c.gone&&Object.assign(c,{track:Hh(e),gone:null}),c.track.push(s,l)}for(let[l,c]of n)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of n)l.gone&&s>l.gone?n.delete(a):o.push(l.track.read(s));return o}}}var Lr=.32,Za=new Map,je=new Map;function ys(e,t,n,i=!1){let r=[],s=Math.floor((e-n)/Pe),o=Math.floor((t-n)/Pe),a=Math.floor((e+n)/Pe),l=Math.floor((t+n)/Pe);for(let c=s;c<=a;c++)for(let h=o;h<=l;h++){let u=c+","+h,d=Za.get(u);d||(d=Bs(c,h),Za.size>=32&&Za.delete(Za.keys().next().value),Za.set(u,d));for(let f of d)Math.abs(f.x-e)<=n&&Math.abs(f.z-t)<=n&&(i||!je.has(f.id))&&r.push(f)}return r}function Xh(e,t,n,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of e){let h=c.x-t,u=c.z-n,d=h*i+u*r;if(d<=0)continue;let f=c.radius+s,p=h*r-u*i,x=f*f*o-p*p;if(x<=0)continue;let g=(d-Math.sqrt(x))/o;g<a&&(a=Math.max(0,g),l=c)}return{fraction:a,tree:l}}function Eg(e,t,n,i,r,s,o){for(let a of e){let l=a.w+s,c=a.d+s,h=a.x-t,u=a.z-n,d=(h-Math.sign(i)*l)/i,f=(u-Math.sign(r)*c)/r;i&&d>=0&&d<o&&Math.abs(u-r*d)<=c&&(o=d),r&&f>=0&&f<o&&Math.abs(h-i*f)<=l&&(o=f)}return o}function Cg(e,t,n,i,r){let s=ys(e,t,Math.hypot(n,i)+1);return Xh(s,e,t,n,i,Lr).fraction===1&&Eg(r,e,t,n,i,Lr,1)===1}function Rg(e,t,n,i,r=[]){let s=Xh(ys(e,t,Math.hypot(n,i)+.6),e,t,n,i,.19).fraction;return Eg(r,e,t,n,i,.19,s)}function d2(e,t,n,i){let r=e.x,s=e.z,o=t,a=n;for(let l of i){let c=l.w+Lr,h=l.d+Lr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function p2(e,t){let n=0;if(!t.airborne&&!t.swimming){let i=Bl(t.x,t.z);if(i>.74){let r=Y(t.x,t.z);r>.75&&r<85&&(n=.16*ve(.74,.96,i))}}for(let i of e){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Y(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=ve(a-.35,a+.35,o);n=Math.max(n,.41*l*(1-ve(i.radius+Lr,s,r)))}return n}function An(e,t,n,i=[],r=()=>!1){let s=Math.hypot(t,n),o=ys(e.x,e.z,s+3.6),a=Math.ceil(s/.2),l=e.x,c=e.z,h=!1,u=0,d=!1,f=!1;for(let p=0;p<a;p++){let x=r(e.x,e.z)?0:p2(o,e);f||=x>0;let g=t*(1-x)/a,m=n*(1-x)/a;for(let M=0;M<3;M++){let{fraction:y,tree:v}=Xh(o,e.x,e.z,g,m,Lr),T=v?Math.max(0,y-1e-6):1,[w,S]=d2(e,g*T,m*T,i);if(w!==g*T||S!==m*T){h=!0,d=!0,Xh(o,e.x,e.z,w,S,Lr).tree||(e.x+=w,e.z+=S,u+=Math.hypot(w,S));break}if(e.x+=g*T,e.z+=m*T,u+=Math.hypot(g,m)*T,!v)break;d=!0;let C=e.x-v.x,b=e.z-v.z,_=(m*C-g*b)*(1-T)/(C*C+b*b);if(g=-b*_,m=C*_,g*g+m*m<1e-14)break}}return!d&&!f&&(e.x=l+t,e.z=c+n,u=s),{distance:u,blocked:d,slowed:f,wall:h}}var qh=ys;function rn(e,t,n=1.8,i=!1){let r=null,s=n;for(let o of ys(e,t,n+.5,i)){let a=Math.hypot(o.x-e,o.z-t)-o.radius;a<s&&(s=a,r=o)}return r}function Ig(e){let t=ys(e.x,e.z,4),n=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+Lr);if(n(e.x,e.z))return e;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+e.yaw,o=e.x+i*Math.sin(s),a=e.z+i*Math.cos(s);if(n(o,a)&&Y(o,a)>.4)return{...e,x:o,z:a}}return e}function To(e,t,n,i=1.31,r=1.43){let s=Math.cos(n),o=Math.sin(n);return ys(e,t,2.4).every(a=>{let l=a.x-e,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),u=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,u)>a.radius})}var Qn=5,vs=(e,t)=>{let n=Y(e,t);return n>.7&&n<82};function dd(e,t){let n=M=>[Math.round(M.x/Qn),Math.round(M.z/Qn)],[i,r]=n(e),[s,o]=n(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,d=(M,y)=>M+","+y,f=new Map([[d(i,r),0]]),p=new Map,x=[[0,i,r]],g=new Set;for(;x.length;){let M=0;for(let w=1;w<x.length;w++)x[w][0]<x[M][0]&&(M=w);let[,y,v]=x.splice(M,1)[0],T=d(y,v);if(!g.has(T)){if(g.add(T),y===s&&v===o)break;for(let w=-1;w<=1;w++)for(let S=-1;S<=1;S++){let C=y+w,b=v+S,_=d(C,b);if(!w&&!S||C<l||C>c||b<h||b>u||g.has(_)||!vs(C*Qn,b*Qn))continue;let E=Math.hypot(w,S)*Qn,R=Math.abs(Y(C*Qn,b*Qn)-Y(y*Qn,v*Qn))/E,z=f.get(T)+E*(1+9*R*R);z<(f.get(_)??1/0)&&(f.set(_,z),p.set(_,[y,v]),x.push([z+Math.hypot(C-s,b-o)*Qn,C,b]))}}}let m=[{x:t.x,z:t.z}];for(let M=p.get(d(s,o));M;M=p.get(d(...M)))m.unshift({x:M[0]*Qn,z:M[1]*Qn});return m[0]=m.length>1?{x:e.x,z:e.z}:m[0],m2(m)}function m2(e){for(let t=0;t<3;t++)e=e.map((n,i)=>i&&i<e.length-1?{x:(e[i-1].x+2*n.x+e[i+1].x)/4,z:(e[i-1].z+2*n.z+e[i+1].z)/4}:n);return e.map((t,n)=>{let i=n&&n<e.length-1&&rn(t.x,t.z,.8,!0);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var zg={x:-8,z:100},Ao=[{x:-8,z:206},{x:-38,z:238}],Dg=e=>e===void 0?"feed":e<4.5||e>=22?"night":e<10||e>=16?"feed":"bed",g2,Yh=()=>g2||=Ao.map(e=>dd(zg,e)),Lg=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],pd=.25,kg=90,gd=-.4;function Ug(e,t,n=1){let i=e<0?me(38,60,e/gd):me(38,10,e);return n*i*It(.55+.107*t,.55,1.8)}function Eo(e,t,n,i){let r=Math.hypot(n-e,i-t);if(r>kg||r>45&&en((e+n)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Y(e,t))+1.4,o=Math.max(0,Y(n,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(Y(me(e,n,c),me(t,i,c))>me(s,o,c))return!1}return!0}var x2=(e,t)=>e<8+3*Math.min(t,9);function y2(e,t){let n=e.x;for(;n<e.x+160&&Y(n+.5,t)>0;)n+=.5;for(;Y(n+.02,t)>0;)n+=.02;return{x:n,z:t}}function Ng({home:e=zg,seed:t=947,known:n=[],hour:i}={}){let r={home:e,at:e,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(n.map(([s,o])=>[s,It(Number(o)||0,gd,1)])),seen:new Map};return r.thirst=150+200*$a(r),r.interest=30+60*$a(r),r.deer=Lg.map((s,o)=>{let a=e.x+Math.sin(o*2.4)*(4+2*o),l=e.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:Y(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),v2(r,i)}function v2(e,t){let n=Dg(t);if(e.alarm=0,e.startled=!1,n===e.part&&n==="feed")return e;e.part=n,e.at=n==="bed"?Ao[e.bed]:e.home;for(let i of e.deer){let r=n==="feed"?{x:e.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:e.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:Ja(e.at,i);Object.assign(i,r,{y:Y(r.x,r.z),goal:null,errand:null,file:null,lying:n!=="feed",mood:"grazing",rest:sn(e,120,900),up:0})}return e}function Ja(e,t){let n=Lg.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=Ja(e,{id:n,kind:"doe"});return Pg(i.x,i.z,1.7)}return Pg(e.x,e.z,3.5+1.6*t.id,t.id*1.9)}function Pg(e,t,n,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:e+Math.sin(s)*n,z:t+Math.cos(s)*n};if(vs(o.x,o.z)&&!rn(o.x,o.z,1))return o}return{x:e,z:t}}var M2=[1,4,0,3,2];function md(e,t,n){e.at=t,n||=dd(e.deer[1],t);for(let i of e.deer){let r=0;n.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(n[r].x-i.x,n[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:n,n:r,delay:M2.indexOf(i.id)*5+sn(e,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function _2(e,t){if(t===e.part)return;let n=e.part;e.part=t,t==="bed"?md(e,Ao[e.bed],Yh()[e.bed]):n==="bed"&&(md(e,e.home,Yh()[e.bed].toReversed()),e.thirst=20)}function $a(e){return e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296}var sn=(e,t,n)=>t+(n-t)*$a(e),w2=.1;function Ms(e,t,n,i,r,s,o=!1){let a=Math.atan2(t,n),l=Y(e.x,e.z),c=o?0:Math.min(4,i),h=(u,d)=>vs(u,d)||o&&Y(u,d)>-.05||Y(u,d)>l&&l<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+u,f=Math.sin(d),p=Math.cos(d);if(!(!h(e.x+f*c,e.z+p*c)&&c)&&h(e.x+f*i*r,e.z+p*i*r)){An(e,f*i*r,p*i*r,s),e.y=Y(e.x,e.z),e.yaw=Math.atan2(-f,-p),e.pace=i;return}}}function b2(e,t,n){let i=new Set,r=new Map,s=null;for(let o of e.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=e.seen.get(a);l||e.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/n-l.pace)*(1-Math.exp(-n/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+n:0;let h=me(1,.65,It(l.rest/600));if(o.under)continue;let u=e.known.get(o.key)||0,d=1/0,f=1/0;for(let p of e.deer){let x=Math.hypot(o.x-p.x,o.z-p.z);x>kg||!x2(x,l.pace)&&!Eo(p.x,p.z,o.x,o.z)||(x<60&&(!p.sensed||x<p.sensed.d)&&(p.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:u}),d=Math.min(d,x),f=Math.min(f,x-Ug(u,l.pace,p.room)*h*(p.lying?.8:1)))}d!==1/0&&(f<0?((!s||f<s.margin)&&(s={...o,margin:f}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,n/480))}if(e.alarm<=0)for(let[o,a]of r)e.known.set(o,It((e.known.get(o)||0)+a,gd,1));for(let o of e.seen.keys())i.has(o)||e.seen.delete(o);return s}function S2(e,t,n){if(t.mood="grazing",t.lying){if((t.rest-=n)>0)return;t.lying=!1,t.up=sn(e,50,110),t.wait=sn(e,8,20)}let i=Ja(e.at,t);if((t.up-=n)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=n)<0?t.goal=null:Ms(t,a,l,.6,n,e.walls)}else if((t.wait-=n)<0){let a=$a(e)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=sn(e,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Ms(t,r,s,Math.min(.9,o/n),n,e.walls);t.goal=null,t.lying=!0,t.rest=e.part==="night"?sn(e,240,600):sn(e,480,1e3)}function T2(e,t){let n=$a(e)*Math.PI*2,i=t.kind==="fawn"&&e.deer.find(c=>c.mother),r=e.at.x-t.x,s=e.at.z-t.z,o=Math.hypot(r,s);t.wait=sn(e,6,18);let a,l;if(i)a=i.x+Math.sin(n)*2.5,l=i.z+Math.cos(n)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(n)*3,l=t.z+s*c+Math.cos(n)*3,t.wait*=.3}else{let c=sn(e,3,14);a=e.at.x+Math.sin(n)*c,l=e.at.z+Math.cos(n)*c}vs(a,l)&&(t.goal={x:a,z:l,time:30})}function A2(e,t,n,i){e.alarm<=0&&_2(e,Dg(i));let r=b2(e,t,n);r?(e.alarm=sn(e,3.5,5),e.from={x:r.x,z:r.z},e.thirst=Math.max(e.thirst,90),e.startled=!0):e.alarm=Math.max(0,e.alarm-n),e.startled&&e.alarm<=0&&(e.startled=!1,e.part==="bed"&&md(e,Ao[e.bed=1-e.bed]));let s=e.deer.some(a=>a.file);if(e.alarm<=0&&e.part==="feed"&&!s&&(e.thirst-=n)<0){e.thirst=sn(e,420,780);for(let a of e.deer){let l=y2(e.home,e.home.z+(a.id-2)*3.2);a.errand={...l,delay:sn(e,0,9),drink:sn(e,20,45),time:240},a.goal=null}}e.interest-=n,e.interest<-45&&(e.interest=sn(e,120,360));let o=e.deer.find(a=>a.sensed&&a.heed>0);for(let a of e.deer){if(a.pace=0,a.facing=null,e.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=sn(e,40,120),a.wait=sn(e,2,6),Ms(a,a.x-e.from.x,a.z-e.from.z,a.kind==="fawn"?9.8:10.4,n,e.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-n*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+n,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=sn(e,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=n)>0)continue;let d=u.x-a.x,f=u.z-a.z;Math.hypot(d,f)<1.6||(h.time-=n)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Ms(a,d,f,a.kind==="fawn"?1.25:1.15,n,e.walls);continue}if(e.part!=="feed"){S2(e,a,n);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=n)>0)continue;(h.time-=n)<0?a.errand=null:Math.hypot(u,d)>w2?Ms(a,u,d,Math.min(1.2,Math.hypot(u,d)/n),n,e.walls,Math.hypot(u,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=n)<0&&(a.errand=null));continue}if(a.bold&&e.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,u=l.z-a.z;a.facing=l.key,l.d>Ug(l.familiar,0,1.4)+2?(a.mood="approaching",Ms(a,h,u,.7,n,e.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=n)<0?a.goal=null:Ms(a,h,u,.8,n,e.walls)}else(a.wait-=n)<0&&T2(e,a)}}function Fg(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=pd;)A2(e,t,pd,i),e.left-=pd}var Og=(e,t)=>e.known.delete(t);var Bg=e=>[...e.known].map(([t,n])=>[t,Math.round(n*1e3)/1e3]),Vg=e=>e.deer.map(({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var xd=.25,ja=-.28;function Gg({name:e,x:t=0,z:n=0,seed:i=1}){return{name:e,x:t,z:n,y:Y(t,n),yaw:0,pace:0,mood:"here",ears:0,wag:0,seed:i,n:0,left:0,side:1,watch:null,hush:6,sniff:0,happy:0,stuck:0,known:new Map,squirrel:60+120*_t(i,3)}}var Md=e=>_t(e.seed*17+e.n++,911),Zh=(e,t,n,i=6)=>{let r=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan2(Math.sin(r-e.yaw),Math.cos(r-e.yaw));e.yaw+=s*(1-Math.exp(-n*i))};function yd(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return;let l=Math.min(a,n*i),c=e.x,h=e.z;Zh(e,t,i,9),An(e,s/a*l,o/a*l,r),Math.hypot(e.x-c,e.z-h)<l*.4?(++e.stuck%6===0&&(e.side=-e.side),An(e,-o/a*l*e.side,s/a*l*e.side,r)):e.stuck=0,e.pace=Math.hypot(e.x-c,e.z-h)/i}function E2(e,t,n,i){if(e.hush-=i,e.watch){e.watch.for-=i,(e.watch.for<0||t.pace>6)&&(e.watch.for<0&&["ahead","behind","roam"].includes(e.job)&&e.watch.kind!=="wolf"&&(e.report={x:e.watch.x,z:e.watch.z,for:9}),e.watch=null);return}if(!(e.hush>0)){for(let r of n)if(!e.known.has(r.id)){e.known.set(r.id,0),e.watch={x:r.x,z:r.z,kind:r.kind,for:7},e.hush=18;return}if((e.squirrel-=i)<0){e.squirrel=240+300*Md(e);let r=Md(e)*Math.PI*2;e.watch={x:e.x+Math.sin(r)*9,z:e.z+Math.cos(r)*9,kind:"squirrel",for:6},e.hush=18}}}var kr={hunting:5,leaping:4,lurking:3,about:2,resting:1},C2={hunting:"bark",leaping:"yap",lurking:"yap",about:"growl",resting:"growl"},R2={hunting:2.6,leaping:2.5,lurking:40,about:13,resting:180},I2=2.5;function P2(e,t,n,i,r){e.told??=new Map;for(let[a,l]of e.told)l.ago>180?e.told.delete(a):l.ago+=r;e.voice&&(e.voice.ago+=r);let[s]=n.filter(a=>kr[a.threat]).sort((a,l)=>kr[l.threat]-kr[a.threat]);if(!s||i.floor(e.x,e.z)<ja)return;let o=e.told.get(s.id);kr[s.threat]>3&&!(t.pace>6)&&(e.watch={x:s.x,z:s.z,kind:"wolf",for:2}),!(o&&kr[s.threat]<=o.alarm&&o.ago<R2[s.threat]*o.even)&&(e.told.set(s.id,{alarm:kr[s.threat],ago:0,even:.8+.5*Md(e)}),e.voice={n:(e.voice?.n??0)+1,how:C2[s.threat],ago:0},t.pace>6||(e.watch={x:s.x,z:s.z,kind:"wolf",for:Math.max(4,e.watch?.for??0)}))}function Hg(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:8,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} takes it very gently, then swallows it whole`,`${e.name} has never been fed before in his life, he says`,`${e.name} carries it three steps away to eat in private`][e.n++%3])}function z2(e,t,n,i){let r=-Math.sin(e.head),s=-Math.cos(e.head),o,a;if(e.beat=(e.beat||0)+i,e.job==="ahead"){let l=5*Math.sin(e.beat*.7);o=t.x+r*17-s*l,a=t.z+s*17+r*l}else if(e.job==="behind")o=t.x-r*11,a=t.z-s*11;else{let l=e.beat*.32;o=t.x+15*Math.sin(l),a=t.z+15*Math.cos(l)}if(n.floor(t.x,t.z)>=ja)for(let l=0;l<6&&n.floor(o,a)<ja;l++)o+=(t.x-o)*.3,a+=(t.z-a)*.3;return{x:o,z:a}}function D2(e,t,n,i,r){let s=Math.hypot(t.x-e.x,t.z-e.z);e.pace=0,e.happy=Math.max(0,e.happy-r);for(let[f,p]of e.known)p>300?e.known.delete(f):e.known.set(f,p+r);s>70&&e.job!=="stay"&&(Object.assign(e,{x:t.x+Math.sin(t.yaw+.5)*3,z:t.z+Math.cos(t.yaw+.5)*3,watch:null}),An(e,0,0,i.walls)),E2(e,t,n,r),P2(e,t,n,i,r);let o=t.seated?1.25:1.9,a=t.yaw+(t.seated?1.15:.95),l={x:t.x+Math.cos(a)*o,z:t.z-Math.sin(a)*o};for(let f of i.fires||[]){let p=l.x-f.x,x=l.z-f.z,g=Math.hypot(p,x);g<1.7&&Object.assign(l,g>.01?{x:f.x+p/g*1.7,z:f.z+x/g*1.7}:{x:f.x+1.7,z:f.z})}e.report&&(e.report.for-=r)<0&&(e.report=null);let c=e.job&&e.job!=="close"&&!e.report&&e.watch?.kind!=="wolf",h=c&&e.job==="stay";h?Object.assign(l,e.post):c&&!t.seated&&Object.assign(l,z2(e,t,i,r));let u=Math.hypot(l.x-e.x,l.z-e.z);s>6&&!h&&(e.happy=0),e.happy>0&&e.hand?(e.mood="happy",Math.hypot(e.hand.x-e.x,e.hand.z-e.z)>1.1?yd(e,e.hand,3,r,i.walls):Zh(e,e.hand,r)):e.watch&&(s<14||c&&s<40)?(e.mood=e.watch.kind==="wolf"?"uneasy":"alert",e.watch.kind==="wolf"&&u>.6?yd(e,l,u>4?8:3.4,r,i.walls):Zh(e,e.watch,r)):u>(t.seated||h?.35:t.pace>.3||e.report?.6:2.2)?(e.mood=e.report?"reporting":c&&!t.seated&&!h?"working":"with you",yd(e,l,u>8?13:u>4?8:Math.max(1.4,Math.min(5,u*1.6)),r,i.walls)):e.report?(e.mood="reporting",Zh(e,e.report,r)):t.seated||h?e.mood="lying down":e.mood="here";let d=i.floor(e.x,e.z);e.swimming=d<ja,e.y=Math.max(d,ja),e.swimming&&e.mood!=="happy"&&(e.mood="swimming")}function Wg(e,t,n,i,r){let s=t.x-(e.fx??t.x),o=t.z-(e.fz??t.z);for(Math.hypot(s,o)>.15?e.head=Math.atan2(-s,-o):e.head??=t.yaw,e.fx=t.x,e.fz=t.z,e.left=Math.min(5,e.left+Math.max(0,r));e.left>=xd;)D2(e,t,n,i,xd),e.left-=xd}function Xg(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:6,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} leans his whole weight against you`,`${e.name}\u2019s tail is going so hard he can hardly stand`,`${e.name} puts his chin in your hand`][e.n++%3])}var L2=e=>/^biscuit$/i.test(e.name)?1:Math.round((.62+.5*_t([...e.name.toLowerCase()].reduce((t,n)=>(t*31+n.codePointAt(0))%99991,7),41))*100)/100,qg=e=>({name:e.name,x:e.x,z:e.z,y:e.y,yaw:e.yaw,pace:e.pace,mood:e.mood,swimming:!!e.swimming,pitch:L2(e),...e.voice?.ago<I2&&{says:{n:e.voice.n,how:e.voice.how}}});function Yg(e,{deer:t=[],small:n=[],ducks:i=[],howls:r=[],oogles:s=[],wolves:o=[]}){let a=p=>({...p,far:Math.hypot(p.x-e.x,p.z-e.z)}),l=(p,x)=>p.map(a).filter(g=>g.far<x).sort((g,m)=>g.far-m.far),c=[],[h]=l(o,70).sort((p,x)=>(kr[x.threat]??0)-(kr[p.threat]??0)||p.far-x.far);h&&c.push({id:"wolves",kind:"wolf",x:h.x,z:h.z,threat:h.threat});let[u]=l(s,14).sort((p,x)=>vd(x)-vd(p)||p.far-x.far);u&&c.push({id:"oogles",kind:"wolf",x:u.x,z:u.z,threat:vd(u)?"leaping":"lurking"});for(let p of r){let x=k2.indexOf(p.toward)*Math.PI/4;c.push({id:"wolf",kind:"wolf",x:e.x+Math.sin(x)*50,z:e.z-Math.cos(x)*50})}c.push(...l(n,13).map(({id:p,kind:x,x:g,z:m})=>({id:p,kind:x,x:g,z:m})));let[d]=l(t,60).filter(p=>Eo(e.x,e.z,p.x,p.z));d&&c.push({id:"deer",kind:"deer",x:d.x,z:d.z});let[f]=l(i.slice(0,1),45);return f&&c.push({id:"ducks",kind:"duck",x:f.x,z:f.z}),c}var k2=["north","northeast","east","southeast","south","southwest","west","northwest"],vd=e=>["crouching","running","pouncing"].includes(e.mood)?1:0;var Zg=Math.PI*2,_d=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*(t-i)/(s-i||1)}return e.at(-1)[1]};function $g(e,t,{seconds:n,pitch:i,loud:r,mouth:s,breath:o,rough:a,flutter:l=0,bite:c}){let h=Math.floor(n*e),u=new Float32Array(h),d=s.map(()=>[0,0]),f=0,p=0,x=0;for(let g=0;g<h;g++){let m=g/h;p+=(t()*2-1-p)*.02;let M=_d(i,m)*(1+p*a);f+=M/e;let y=f%1,v=y<.55?Math.sin(Math.PI*y/.55)**2:0,T=Math.floor(f)%2?1-a*.8:1;x=t()*2-1;let w=(v*T-.28)*(1-o)+x*o*(.35+v),S=l?.35+.65*Math.max(0,Math.sin(Zg*l*(g/e)+p*9))**2:1,C=0;s.forEach(({hz:b,wide:_,strong:E},R)=>{let z=Zg*_d(b,m)/e,U=Math.exp(-Math.PI*_/e),[P,F]=d[R],V=w*(1-U)+2*U*Math.cos(z)*P-U*U*F;d[R]=[V,P],C+=(V-F)*E}),u[g]=Math.tanh(C*c)*_d(r,m)*S}return yr(u)}function Jg(e,t,n=1){let i=430*n*(.92+.16*t()),r=.95+.1*t();return $g(e,t,{seconds:(.16+.04*t())/n**.5,pitch:[[0,i*.72],[.2,i*1.55],[.45,i*1.3],[1,i*.55]],loud:[[0,0],[.05,1],[.4,.85],[.7,.35],[1,0]],mouth:[{hz:[[0,560*n],[.3,1050*r*n],[1,620*n]],wide:420,strong:1},{hz:[[0,1600*n],[.3,2150*r*n],[1,1700*n]],wide:700,strong:1.1},{hz:[[0,3500*n],[1,3700*n]],wide:1300,strong:1.1}],breath:.34,rough:.75,bite:3.2})}function jg(e,t,n=1){let i=92*n*(.93+.14*t());return $g(e,t,{seconds:1.5+.7*t(),pitch:[[0,i*.9],[.4,i*1.14],[1,i*.86]],loud:[[0,0],[.18,.7],[.5,1],[.8,.6],[1,0]],mouth:[{hz:[[0,300*n],[.5,380*n],[1,310*n]],wide:200,strong:1},{hz:[[0,900*n],[1,950*n]],wide:150,strong:1.3},{hz:[[0,2500*n],[1,2400*n]],wide:700,strong:.2}],breath:.3,rough:.4,flutter:27,bite:4})}function Kg(e,t){if(e!=="bark")return[0];let n=[0];for(let i=1+Math.floor(t()*3);i>0;i--)n.push(n.at(-1)+.27+.16*t());return n}function Qg(e,t,n,i){let r=new Map,s=new Map,o=new Map,a=Tn(),l=[],c=0,h=null,u=!1,d=null,f=[],p=null,x=0,g=null,m=()=>0,M=()=>l.find(w=>Math.hypot(w.x-t.x,w.z-t.z)<2.2);function y(w,S){let C=w==="growl"?jg:Jg,b=C.name+S;return o.has(b)||o.set(b,Array.from({length:4},()=>{let _=C(g.sampleRate,Math.random,S),E=g.createBuffer(1,_.length,g.sampleRate);return E.copyToChannel(_,0),E})),o.get(b)[Math.floor(Math.random()*4)]}function v(w){if(!g||g.state!=="running"||!(m()>0))return;let S=xr(t,w),C=g.createPanner(),b=g.createGain();C.panningModel="HRTF",C.distanceModel="inverse",C.refDistance=w.says.how==="growl"?2:7,C.rolloffFactor=1.1,C.positionX.value=S.x,C.positionY.value=S.y,C.positionZ.value=S.z,b.gain.value=m()*(t.under?.1:1)*(w.says.how==="growl"?.5:.6),b.connect(C).connect(g.destination);let _=0;for(let E of Kg(w.says.how,Math.random)){let R=g.createBufferSource();R.buffer=y(w.says.how,w.pitch||1),R.connect(b),_++,R.onended=()=>--_||C.disconnect(),R.start(g.currentTime+E)}}function T(w,S){if(u){h||(h=Gg({name:"Biscuit",x:t.x+Math.sin(t.yaw)*7,z:t.z+Math.cos(t.yaw)*7,seed:1+Math.floor(Math.random()*1e6)}));let _=d&&w>0?Math.hypot(t.x-d.x,t.z-d.z)/w:0;if(!p||(x-=w)<0){x=.25;let{nose:E,...R}=i();p=R,f=Yg(h,E)}d={x:t.x,z:t.z},Wg(h,{x:t.x,z:t.z,yaw:t.yaw,seated:Number.isFinite(t.sit),pace:_},f,{...p,floor:n},w),a.feed([{id:"biscuit",...qg(h)}],performance.now()-h.left*1e3)}let C=!1,b=new Set;l=a.list();for(let _ of l){b.add(_.id);let E=r.get(_.id);E||(E=Gh(),E.position.set(_.x,_.y,_.z),E.rotation.y=_.yaw,r.set(_.id,E),e.add(E)),E.position.x=_.x,E.position.z=_.z,E.position.y=_.swimming?_.y+.03*Math.sin(S*5):n(E.position.x,E.position.z);let R=Math.atan2(Math.sin(_.yaw-E.rotation.y),Math.cos(_.yaw-E.rotation.y));E.rotation.y+=It(R,-1.5,1.5)*(1-Math.exp(-w*8));let z=Math.hypot(E.position.x-t.x,E.position.z-t.z);E.visible=z<160,C||=z<80,s.has(_.id)?_.says&&_.says.n!==s.get(_.id)&&(s.set(_.id,_.says.n),v(_)):s.set(_.id,_.says?.n??0),E.visible&&E.pose(_,w,S)}for(let[_,E]of r)b.has(_)||(e.remove(E),r.delete(_),s.delete(_));c=C?Math.floor(S*4):0}return{start(w){u=!w},listen(w,S){g=w,m=S},update:(w,S=performance.now())=>u||a.feed(w||[],S),draw:T,near:M,hand:w=>h&&(w==="snack"?Hg:Xg)(h,t),about:()=>h?[{id:"dog-biscuit",x:h.x,z:h.z,pace:h.pace}]:[],get stamp(){return c}}}var U2=[.24,.17,.1];function N2(e){let t=[],n=[],i=[],r=0;for(let s=1;s<e.length;s++){let o=e[s-1],a=e[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),u=-(a.x-o.x)/(l||1);for(let d=s===1?0:1;d<=c;d++){let f=o.x+(a.x-o.x)*d/c,p=o.z+(a.z-o.z)*d/c,x=Math.min(1,Math.min(r,400)/14),g=(.6+.35*Oe(f*.21,p*.21))*x,m=.22+.1*Oe(f*.6+9,p*.6);r+=l/c;for(let[y,v]of[[-m*2.1,0],[0,g],[m*2.1,0]]){let T=f+h*y,w=p+u*y;t.push(T,Y(T,w)+.06,w),n.push(...U2,v)}let M=t.length/3/3-1;if(M){let y=(M-1)*3;for(let v of[0,1])i.push(y+v,y+v+1,y+v+3,y+v+1,y+v+4,y+v+3)}}}return[t,n,i]}function F2({x:e,z:t},n){let i=[e,Y(e,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=n*(.85+.25*Oe(e+Math.cos(l)*2,t+Math.sin(l)*2)),h=e+Math.cos(l)*c*1.35,u=t+Math.sin(l)*c;i.push(h,Y(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function tx(e){let t=new te({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Le}),n=([i,r,s])=>{let o=new ue;o.setAttribute("position",new Xt(i,3)),o.setAttribute("color",new Xt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new vt(o,t);a.layers.set(1),e.add(a)};for(let i of Yh())n(N2(i));for(let i of Ao)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())n(F2(Ja(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var _s=.25,bd=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],O2=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],B2,V2=()=>B2||=O2.map(([e,t])=>rn(e,t,1.5)).filter(Boolean);function ex(e,t,n){return e==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:n%2===0}var nx=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Ke=(e,t,n)=>t+(n-t)*nx(e);function ix({hour:e=12,seed:t=412}={}){let n={seed:t,left:0,walls:[],seen:new Map,hour:e,snacks:[],tossed:0,fires:[],others:[]};return n.animals=[...bd.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...V2().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],G2(n,e)}function G2(e,t){e.hour=t;for(let n of e.animals)Object.assign(n,{...sx(e,n)||n.home,yaw:Ke(e,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:Ke(e,0,8),heed:0,fear:null,after:null,treat:0}),n.hidden=!ex(n.kind,t,n.n),n.hidden&&rx(n),n.y=Y(n.x,n.z);return e}var rx=e=>Object.assign(e,{x:e.home.x,z:e.home.z,pace:0,up:0,goal:null});function sx(e,t){let[n,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=Ke(e,0,Math.PI*2),o=Ke(e,n,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(vs(a,l)&&!rn(a,l,.5))return{x:a,z:l}}return null}var H2=300,W2=12;function ox(e,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(e.snacks.length>=W2)return"There are plenty on the ground already";let n=Ke(e,2.2,3),i=Ke(e,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*n,a=t.z-Math.cos(s)*n;if(!(Y(o,a)<.3||rn(o,a,.35)||e.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return e.snacks.push({id:"snack-"+ ++e.tossed,x:o,z:a,left:H2}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function X2(e,t,n){let i=null;for(let r of e.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||n.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||e.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function q2(e,t){let n=null;for(let i of t){let r=Math.hypot(i.x-e.x,i.z-e.z);if(r>26)continue;let s=e.kind==="rabbit",o=e.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!n||a<n.margin)&&(n={...i,d:r,margin:a})}return n}function wd(e,t,n,i,r){let s=n.x-t.x,o=n.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return An(t,s/a*l,o/a*l,e.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(n.x-t.x,n.z-t.z)}function Y2(e,t,n){for(let i of e.animals){i.pace=0;let r=ex(i.kind,e.hour,i.n),s=q2(i,t);if(i.hidden){if((i.wait-=n)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=Ke(e,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=Y(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){$2(e,i,s,n);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?Z2(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+n*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),p=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(f||1),g=(i.den.z-i.z)/(f||1),m=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,M=Math.sign((s?.x-i.x)*g-(s?.z-i.z)*x)||1,y=m&&(s.x-i.x)*x+(s.z-i.z)*g>0?m:0,v={x:i.den.x+g*p,z:i.den.z-x*p};y&&Object.assign(v,{x:i.x+x*1.5-g*M*y,z:i.z+g*1.5+x*M*y}),wd(e,i,v,u,n);let T=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Y(i.x,i.z),i.long=(i.long||0)+n,T-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let w=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(w)*(d+.05),i.z=i.den.z+Math.cos(w)*(d+.05),i.yaw=w,i.up=.1,i.top=i.fear||i.treat>0?Ke(e,1.9,2.8):6,i.wait=Ke(e,12,26),i.mood="climbing"}else rx(i),i.hidden=!0,i.wait=i.fear?Ke(e,45,110):Ke(e,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=X2(e,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-n,u<.3){if(e.snacks=e.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=Ke(e,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",wd(e,i,o,1.7,n),i.y=Y(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-Ke(e,.5,s&&s.d<4?3:1.6)&&(i.nerve=Ke(e,.4,.9));continue}}if(i.treat>0){i.treat-=n,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=n,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+n));if(i.goal){i.mood="feeding";let u=wd(e,i,i.goal,i.kind==="rabbit"?1.5:2.2,n);i.y=Y(i.x,i.z),(u<.2||(i.goal.time-=n)<0)&&(i.goal=null);continue}if((i.wait-=n)>0||(i.wait=Ke(e,2.5,9),i.mood=nx(e)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=sx(e,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,Ke(e,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function Z2(e,t){let n=e.home,i=1/0;for(let r of qh(e.x,e.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-e.x,r.z-e.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-e.home.x,r.z-e.home.z)<.01?2:0);a<i&&(i=a,n=r)}return n}function $2(e,t,n,i){let r=Y(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:Ke(e,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(n&&n.margin<2)?t.mood="coming down":n&&(t.fear=n.id);else if(n&&n.margin<0)t.mood="climbing",t.wait=Ke(e,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=me(Y(t.x,t.z),r,It(t.up))+t.up}function ax(e,t,n,i,r=e.hour){for(e.hour=r,e.left=Math.min(10,e.left+Math.max(0,i));e.left>=_s;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=e.seen.get(a.id);l||e.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/_s-l.pace)*(1-Math.exp(-_s/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+_s:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:me(1,.4,It(l.rest/300))})}for(let a of e.seen.keys())s.has(a)||e.seen.delete(a);for(let a of n)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});e.others=o,e.snacks=e.snacks.filter(a=>(a.left-=_s)>0),Y2(e,o,_s),e.left-=_s}}var $h=e=>e.animals.filter(t=>!t.hidden).map(({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),lx=e=>e.snacks.map(({id:t,x:n,z:i})=>({id:t,x:n,z:i}));var J2=new te({vertexColors:!0,roughness:.95});function j2(e,t){let n=new bt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new xe(i,3)),e}var fe=(e,t,n,i,r,s,o)=>j2(new He(1,12,9),e).scale(r,s,o).translate(t,n,i);function ws(e,t){let n=new vt(jn(t),J2);n.layers.set(1),e.add(n)}var bs=(e,t,n,i)=>{let r=new wt;return r.position.set(t,n,i),e.add(r),r},Ur=9206370,K2=7168594,Sd=15854816,Co=1906452,Nr=10112806,Jh=15325629;function Q2(){let e=new wt,t=bs(e,0,.05,.07);ws(t,[fe(Ur,0,.06,0,.075,.08,.095),fe(Ur,0,.055,-.1,.06,.064,.085),fe(Sd,0,.02,-.06,.05,.036,.1),fe(K2,0,.105,-.02,.05,.036,.1),fe(Sd,0,.075,.1,.034,.034,.03),fe(Ur,-.05,-.028,-.03,.022,.02,.07),fe(Ur,.05,-.028,-.03,.022,.02,.07)]);let n=bs(t,0,0,-.15);ws(n,[fe(Ur,-.027,-.02,0,.014,.036,.016),fe(Ur,.027,-.02,0,.014,.036,.016)]);let i=bs(t,0,.1,-.17);i.name="head",ws(i,[fe(Ur,0,.012,-.01,.044,.046,.058),fe(Sd,0,-.012,-.045,.026,.02,.024),fe(Co,0,.002,-.069,.007,.006,.005),fe(Co,-.038,.022,-.022,.009,.011,.011),fe(Co,.038,.022,-.022,.009,.011,.011)]);let r=bs(i,0,.045,.015);ws(r,[-1,1].flatMap(l=>[fe(Ur,l*.02,.055,0,.014,.062,.009),fe(13213836,l*.02,.055,-.006,.008,.046,.006)])),e.scale.setScalar(1.25);let s=0,o=0,a=0;return e.pose=(l,c,h)=>{let u=l.mood==="bolting",d=1-Math.exp(-c*9);s+=c*(l.pace>.2?u?17:11:0);let f=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*d,a+=((u?1.25:l.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+f*(u?.15:.07),t.rotation.x=o+(f?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),n.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},e}function tT(){let e=new wt,t=bs(e,0,.035,.04);ws(t,[fe(Nr,0,.035,0,.042,.046,.065),fe(Nr,0,.035,-.07,.034,.036,.055),fe(Jh,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[fe(Nr,a*.034,0,.01,.014,.022,.03),fe(Nr,a*.026,-.008,-.09,.009,.024,.011)])]);let n=bs(t,0,.066,-.115);n.name="head",ws(n,[fe(Nr,0,0,-.005,.028,.027,.036),fe(Jh,0,-.012,-.026,.015,.012,.015),fe(Co,0,-.004,-.041,.005,.004,.004),fe(Jh,-.022,.008,-.016,.009,.011,.011),fe(Jh,.022,.008,-.016,.009,.011,.011),fe(Co,-.026,.008,-.018,.007,.008,.008),fe(Co,.026,.008,-.018,.007,.008,.008),fe(Nr,-.017,.032,.008,.007,.015,.006),fe(Nr,.017,.032,.008,.007,.015,.006)]);let i=bs(t,0,.04,.06);ws(i,Array.from({length:18},(a,l)=>{let c=l/17;return fe(c>.8?12085306:c>.5?10902062:Nr,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),e.scale.setScalar(1.45);let r=0,s=0,o=0;return e.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),u=a.up>0;r+=l*(a.pace>.2?19:0);let d=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,e.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),n.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),n.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let f=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*f+.04*Math.sin(c*2)},e}function eT({x:e,z:t}){let n=new wt,i=new vt(new er(.15,18),new Ue({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new te({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new vt(new He(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),n.add(h)}return n.add(i),n.position.set(e,Y(e,t),t),n.traverse(s=>s.layers.set(1)),n}var nT=new re(.026,.028,.042,12),iT=new te({color:16774894,roughness:1});function cx(){let e=new vt(nT,iT);return e.layers.set(1),e}function hx(e,t,n,i){let r=new Map,s=new Map,o=Tn(),a=[],l=null,c=[],h=()=>[],u=0,d=null,f=()=>1;for(let p of bd)e.add(eT(p));return{start(p){p||(l=ix({hour:i()}))},update(p,x,g=performance.now()){p&&o.feed(p,g),x&&(a=x)},get solo(){return l},others:()=>l?.others??[],mind:p=>h=p,toss:()=>ox(l,t),listen(p,x){d??=Hl(p),f=x},get stamp(){return u},draw(p,x){l&&(l.walls=n(),ax(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],h(),p,i()),o.feed($h(l),performance.now()-l.left*1e3),a=lx(l));let g=new Set;c=o.list();let m=!1;for(let y of c){g.add(y.id);let v=r.get(y.id);v||(v=y.kind==="rabbit"?Q2():tT(),v.position.set(y.x,y.y,y.z),v.rotation.y=y.yaw,r.set(y.id,v),e.add(v)),v.position.set(y.x,y.up>0?y.y:Y(y.x,y.z),y.z);let T=Math.atan2(Math.sin(y.yaw-v.rotation.y),Math.cos(y.yaw-v.rotation.y));v.rotation.y+=It(T,-1.5,1.5)*(1-Math.exp(-p*10));let w=Math.hypot(v.position.x-t.x,v.position.z-t.z);v.visible=w<75,m||=w<40,v.visible&&v.pose(y,p,x),v.held||(v.held=cx(),v.held.scale.setScalar(.7),v.held.rotation.z=Math.PI/2,v.held.position.set(0,y.kind==="rabbit"?-.035:-.03,y.kind==="rabbit"?-.075:-.05),v.children[0].children.find(S=>S.name==="head").add(v.held)),v.held.visible=!!y.treat}let M=new Set(a.map(y=>y.id));for(let y of a){let v=s.get(y.id);v||(s.set(y.id,v=cx()),v.rotation.y=y.x*7,v.rotation.z=y.z%2>1?Math.PI/2:0,v.fall=1,e.add(v)),v.fall=Math.max(0,v.fall-p*2.4);let T=1-v.fall;v.position.set(y.x,Y(y.x,y.z)+.03+(T<.6?1.1*(1-(T/.6)**2):.12*Math.sin((T-.6)/.4*Math.PI)),y.z)}for(let[y,v]of s)M.has(y)||(e.remove(v),s.delete(y));for(let[y,v]of r)g.has(y)||(e.remove(v),v.traverse(T=>T.geometry?.dispose()),r.delete(y));if(d){let[y]=c.filter(T=>T.mood==="scolding").sort((T,w)=>Math.hypot(T.x-t.x,T.z-t.z)-Math.hypot(w.x-t.x,w.z-t.z)),v=y&&Math.hypot(y.x-t.x,y.z-t.z)<45;Gs(d,t,v?y:null,.5*f())}u=m?Math.floor(x*8):0}}}function Td(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/3);for(let i=1;i<n;i++){let r=i/n;if(Y(me(e.x,t.x,r),me(e.z,t.z,r))>me(e.y,t.y,r))return!1}return!0}var Nn={x:6,z:-36},rT=[[5.4,9.2],[16.4,19.2]],Cd=e=>rT.some(([t,n])=>e>=t&&e<n),Ad=.25,sT=26,oT=22,px=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Fr=(e,t,n)=>t+(n-t)*px(e),mx=(e,t)=>Y(e,t)<-.5;function gx({hour:e=12,seed:t=88}={}){let n={seed:t,left:0,mode:"away",t:0,wait:0};return n.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),aT(n,e)}function aT(e,t){e.wait=0,e.t=0,e.mode=Cd(t)?"here":"away";for(let n of e.ducks)Object.assign(n,jh(e),{y:0,yaw:Fr(e,0,6),pace:0,mood:"paddling",wait:Fr(e,0,6),goal:null});return e}function jh(e,t=Nn,n=13){for(let i=0;i<10;i++){let r=Fr(e,0,Math.PI*2),s=Fr(e,2,n),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(mx(o,a)&&Math.hypot(o-Nn.x,a-Nn.z)<24)return{x:o,z:a}}return{x:Nn.x,z:Nn.z}}var Ed=(e,t,n,i)=>(1-i)*(1-i)*e+2*i*(1-i)*t+i*i*n;function ux(e,t){let n=(e.n%2?-1:1)*Math.ceil(e.n/2)*1.9*(1-t);return{x:Ed(Nn.x+190,Nn.x-70,e.land.x,t)+n,y:Math.max(0,Ed(52,24,0,t)),z:Ed(Nn.z-270,Nn.z-170,e.land.z,t)+n*.6}}var xx=e=>{let t=Y(e.x,e.z);return t>0?{...e,y:Math.max(e.y,t+Math.min(9,1+t*.6))}:e};function fx(e,t,n){t=xx(t);let i=t.x-e.x,r=t.z-e.z;Math.hypot(i,r)>.01&&(e.yaw=Math.atan2(-i,-r)),e.pace=Math.hypot(i,r)/n,Object.assign(e,t)}function dx(e,t){e.mode="going",e.t=0,e.heading=Fr(e,-.7,.7),e.rush=!!t;let n=e.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...e.ducks].sort((s,o)=>i(s)-i(o));e.heading=It(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),n=e.ducks.map(s=>r.indexOf(s)*.4)}e.ducks.forEach((i,r)=>i.turn=n[r]*.3),e.wait=t?Fr(e,240,420):0;for(let i of e.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function lT(e,t,n,i){if(e.t+=n,e.mode==="away"){if(e.wait-=n,Cd(i)&&e.wait<=0){e.mode="coming",e.t=0;for(let r of e.ducks)r.land=jh(e,Nn,8),Object.assign(r,xx(ux(r,0)),{mood:"flying"})}return}if(e.mode==="coming"){let r=0;for(let s of e.ducks){let o=It((e.t-s.n*.45)/sT);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):fx(s,ux(s,o),n)}r===e.ducks.length&&(e.mode="here");return}if(e.mode==="going"){let r=0;for(let s of e.ducks){let o=Math.max(0,e.t-s.turn),a=(e.rush?6:3)*o+.42*o*o,l=e.heading+(s.n-2)*.03;o>=oT?r++:o>0&&fx(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},n)}r===e.ducks.length&&(e.mode="away");return}if(!Cd(i))return dx(e,!1);for(let r of e.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return dx(e,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,u=r.z+l/c*4;r.goal=mx(h,u)?{x:h,z:u}:jh(e),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*n);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/n;continue}}if((r.wait-=n)>0)continue;let o=px(e);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?Fr(e,3,7):Fr(e,5,14),r.mood==="paddling"&&(r.goal=jh(e,e.ducks[0]===r?Nn:{x:me(e.ducks[0].x,Nn.x,.3),z:me(e.ducks[0].z,Nn.z,.3)},9))}}function yx(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Ad;)lT(e,t,Ad,i),e.left-=Ad}var Rd=e=>e.mode==="away"?[]:e.ducks.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var cT=new Pa(.85,1,40).rotateX(-Math.PI/2);function Kh(e){let t=[];return{add(n,i,r,s){let o=new vt(cT,new Ue({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(n,.03,i),o.renderOrder=2,o.layers.set(1),e.add(o),t.push({m:o,age:0,size:r,life:s})},draw(n){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=n)/r.life;s>=1?(e.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var hT=new te({vertexColors:!0,roughness:.8});function uT(e,t){let n=new bt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new xe(i,3)),e}var En=(e,t,n,i,r,s,o)=>uT(new He(1,14,10),e).scale(r,s,o).translate(t,n,i),Id=(e,t)=>{let n=new vt(jn(t),hT);return e.add(n),n},Pd=(e,t,n,i)=>{let r=new wt;return r.position.set(t,n,i),e.add(r),r};function fT(e){let t=new wt,n=Pd(t,0,.03,0),i=e==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;Id(n,[En(r,0,.045,.02,.105,.085,.2),En(s,0,.055,-.13,.088,.08,.085),En(i?7168597:6243881,0,.1,.04,.085,.045,.17),En(i?1645084:7032624,0,.075,.2,.05,.045,.06),En(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=Pd(n,0,.1,-.17);Id(a,[En(o,0,.07,-.005,.034,.085,.036),...i?[En(16052712,0,.012,0,.041,.012,.043)]:[],En(o,0,.155,-.02,.043,.042,.055),En(i?14202428:12154415,0,.142,-.095,.021,.01,.042),En(986380,-.036,.166,-.04,.008,.009,.009),En(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(f=>{let p=Pd(n,f*.07,.1,-.03);return Id(p,[En(r,f*.15,0,.02,.16,.012,.085),En(i?7827551:6572588,f*.34,0,.045,.13,.009,.058),En(3100584,f*.17,.004,.085,.07,.01,.02)]),p});t.scale.setScalar(1.2);let c=0,h=0,u=0,d=0;return t.pose=(f,p,x)=>{let g=Number(f.id.slice(-1)),m=1-Math.exp(-p*6),M=f.mood==="flying",y=M&&f.y<9&&f.falling;c+=p*(y?9:34),h+=((M||f.mood==="landing"?1:0)-h)*m,l.forEach((v,T)=>{let w=T?1:-1;v.visible=h>.03,v.scale.x=Math.max(.05,h),v.rotation.z=w*(y||f.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+g))*h}),u+=((f.mood==="dabbling"?1:0)-u)*m*.6,d+=((f.mood==="preening"?1:0)-d)*m,n.rotation.x=-1.35*u+(f.mood==="landing"?.45:y?.3:0)+.05*u*Math.sin(x*4+g),n.position.y=.03+(M?0:.012*Math.sin(x*1.7+g*1.3))-.02*u,a.rotation.x=M?-.95*h:f.pace>.2?-.1+.07*Math.sin(x*6+g):f.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function vx(e,t,n){let i=new Map,r=Tn(40),s=Kh(e),o=null,a=[],l=0,c=null,h=null,u=()=>1,d=!1,f=s.add;return{start(p){p||(o=gx({hour:n()}))},update(p,x=performance.now()){p&&r.feed(p,x)},listen(p,x){c??=Hl(p,"sounds/ducks.ogg",11),h=p,u=x},get stamp(){return l},flock:()=>o?Rd(o):[],draw(p,x,g){o&&(yx(o,g(),p,n()),r.feed(Rd(o),performance.now()-o.left*1e3));let m=new Set;a=r.list();let M=1/0,y={x:0,y:0,z:0};for(let w of a){m.add(w.id);let S=i.get(w.id);S||(S=fT(w.kind),S.position.set(w.x,w.y,w.z),S.rotation.y=w.yaw,i.set(w.id,S),e.add(S));let C=S.position.y;S.position.set(w.x,w.y,w.z);let b=Math.atan2(Math.sin(w.yaw-S.rotation.y),Math.cos(w.yaw-S.rotation.y));if(S.rotation.y+=It(b,-1.2,1.2)*(1-Math.exp(-p*5)),S.pose({...w,falling:S.position.y<C-.002},p,x),w.mood==="landing"&&S.last!=="landing")for(let _ of[1.1,2,3])f(w.x,w.z,_,1.4+_*.5);else w.mood!=="flying"&&w.pace>.3&&x-(S.wake||0)>.9&&(S.wake=x,f(S.position.x,S.position.z,.7,1.8));S.last=w.mood,M=Math.min(M,Math.hypot(S.position.x-t.x,S.position.z-t.z));for(let _ of["x","y","z"])y[_]+=S.position[_]/a.length}for(let[w,S]of i)m.has(w)||(e.remove(S),S.traverse(C=>C.geometry?.dispose()),i.delete(w));s.draw(p);let v=a.filter(w=>w.mood==="flying").length>2&&y.y<3&&a.some(w=>w.mood!=="landing"&&w.y<1.5&&w.pace>2);v&&!d&&i.size&&h?.state==="running"&&a.every(w=>w.mood==="flying")&&m0(h,"sounds/ducks-away.ogg",t,y,.9*u(),14),d=a.length?v||d&&a.every(w=>w.mood==="flying"):!1;let T=a.length&&a.every(w=>w.mood!=="flying");c&&Gs(c,t,T&&M<160?y:null,.55*u()),l=M<200?Math.floor(x*8):0}}}var on={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},_x={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},Or=.25,Ld=-.3,kd=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,qe=(e,t,n)=>t+(n-t)*kd(e),dT=e=>e>=5&&e<8.5||e>=16.5&&e<20.5,wx=e=>e>=21||e<5,Qh=(e,t)=>Y(e,t)<-1.5;function bx({hour:e=12,seed:t=61}={}){let n={seed:t,left:0,hour:e,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return n.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],pT(n,e)}var Dd=e=>e.kind==="minnows"?on.minnows[e.n]:e.kind==="bass"?on.weeds:e.kind==="catfish"?on.log:on[e.kind],Ro=(e,t)=>Y(e,t),Io=(e,t,n,i=_x[e.kind].lift)=>Math.min(Ld,Ro(t,n)+i);function Vr(e,t,n){for(let i=0;i<12;i++){let r=qe(e,0,Math.PI*2),s=n*Math.sqrt(kd(e)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Qh(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var Sx=e=>{let t=e.n?1:-1,{x:n,z:i,yaw:r}=on.log;return{x:n+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function pT(e,t){e.hour=t,e.school={...Vr(e,on.bluegill,3),goal:null,wait:qe(e,4,12),mood:"feeding"},e.rises=[];for(let n of e.fish){let i=Dd(n),r=n.kind==="bluegill"?Vr(e,e.school,1.4):n.kind==="catfish"&&!wx(t)?Sx(n):Vr(e,i,n.kind==="minnows"?3:i.reach||4);Object.assign(n,r,{y:Io(n,r.x,r.z),vx:0,vy:0,vz:0,yaw:qe(e,0,6),pace:0,goal:null,wait:qe(e,2,14),scare:0,burst:0,kiss:0,hunt:qe(e,20,80),turn:qe(e,0,6),out:qe(e,.5,1.5),mood:"drifting"})}return e}function Fn(e,t,n,i,r=1.6){let s=t.x-e.x,o=t.y-e.y,a=t.z-e.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(n,l/.7)/l,h=1-Math.exp(-i*r);e.vx+=(s*c-e.vx)*h,e.vy+=(o*c-e.vy)*h,e.vz+=(a*c-e.vz)*h;let u=e.x+e.vx*i,d=e.z+e.vz*i;Qh(u,d)||(e.vx*=-.3,e.vz*=-.3,u=e.x,d=e.z,e.goal=null);let f={x:e.x,y:e.y,z:e.z};return e.x=u,e.z=d,e.y=It(e.y+e.vy*i,Ro(u,d)+.12,e.kiss?-.06:Ld),e.pace=Math.hypot(e.x-f.x,e.y-f.y,e.z-f.z)/i,Math.hypot(e.vx,e.vz)>.06&&(e.yaw=Math.atan2(-e.vx,-e.vz)),l}function zd(e,t,n){let i=t.x-n.x,r=t.z-n.z,s=(n.vx||0)*r-(n.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*It(((n.pace||0)-1)/2)+qe(e,-.35,.35),a=qe(e,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(Qh(c,h)){t.goal={x:c,z:h,y:me(t.y,Io(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=qe(e,7,16)}var Mx=4;function mT(e,t,n,i){e.clock+=n,e.rises=e.rises.filter(c=>e.clock-c.at<20);let r=dT(i),s=wx(i),o=e.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>Mx&&Math.hypot(c.x-e.school.x,c.z-e.school.z)<14),l=e.school;if(l.wait-=n,a&&!s){let c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h)||1;l.goal={x:a.x+c/u*2.3,z:a.z+h/u*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:Vr(e,on.bluegill,on.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,u=Math.hypot(c,h);if(u<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:qe(e,8,26),mood:"feeding"});else{let d=Math.min(u,(l.mood==="curious"?.85:.32)*n),f=l.x+c/u*d,p=l.z+h/u*d;Qh(f,p)?Object.assign(l,{x:f,z:p}):l.goal=null}}for(let c of e.fish){let h=_x[c.kind];c.burst=Math.max(0,(c.burst||0)-n);let u=null;for(let d of t){let f=Math.hypot(d.x-c.x,d.y-c.y,d.z-c.z),p=(d.rest>Mx?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,d.pace)+.13*Math.min(8,d.pace)**2+(c.kind==="minnows"?.8:0);f<p&&(!u||f-p<u.margin)&&(u={...d,margin:f-p})}if(u&&c.mood!=="darting"&&(zd(e,c,u),c.kind==="bluegill"))for(let d of e.fish)d.kind==="bluegill"&&d.mood!=="darting"&&Math.hypot(d.x-c.x,d.z-c.z)<1.6&&zd(e,d,u);if(c.mood==="darting"){(!c.goal||Fn(c,c.goal,h.dash,n,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){Fn(c,{x:c.x,z:c.z,y:Io(c,c.x,c.z)},h.cruise,n),(c.scare-=n)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=n,c.kind==="bluegill"){if(c.turn+=n*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(Fn(c,{x:c.x,z:c.z,y:0},.9,n,3)<.12||(c.kiss-=n)<=0)&&(c.y>-.2&&e.rises.push({id:++e.rose,x:c.x,z:c.z,at:e.clock}),Object.assign(c,{kiss:0,wait:qe(e,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&kd(e)<.005){c.kiss=9;continue}let d=c.out*(s?.7:1),f=l.x+Math.sin(c.turn)*d,p=l.z+Math.cos(c.turn)*d,x=l.y===null?Io(c,f,p,s?.5:h.lift+.35*Math.sin(c.n*2.4)):It(l.y+.4*Math.sin(c.n*2.4),Ro(f,p)+.3,Ld),g=Fn(c,{x:f,z:p,y:x},l.mood==="curious"?1.3:h.cruise,n);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&g<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let d=Vr(e,Dd(c),Dd(c).reach);c.goal={...d,y:Io(c,d.x,d.z,qe(e,.6,1.9))}}c.goal&&Fn(c,c.goal,h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:qe(e,2,9)}),c.goal||Fn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=n*(r?1:s?0:.35);let d=o.map(f=>({m:f,far:Math.hypot(f.x-c.x,f.z-c.z)})).sort((f,p)=>f.far-p.far)[0];if(c.mood==="stalking"){let f=Fn(c,d.m,.6,n);f<2.6?c.mood="lunging":f>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:qe(e,60,120)})}else if(c.mood==="lunging")Fn(c,d.m,h.dash,n,8)<1.1&&(zd(e,d.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:qe(e,90,200)}));else if(c.hunt<=0&&d.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let f=Vr(e,on.weeds,on.weeds.reach);c.goal={...f,y:Io(c,f.x,f.z)}}c.goal&&Fn(c,c.goal,h.cruise,n)<.4&&Object.assign(c,{goal:null,wait:qe(e,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||Fn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n)}}else if(c.kind==="catfish"&&!s){let f=Sx(c),p=Fn(c,{...f,y:Ro(f.x,f.z)+.2},h.cruise*1.4,n);c.mood=p<.5?"resting":"going home",p<.5&&(c.yaw=on.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let f=c.kind==="carp"?Vr(e,on.carp,on.carp.reach):Vr(e,{x:0,z:-37},13);c.goal=f}c.goal?Fn(c,{...c.goal,y:Ro(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?qe(e,8,22):qe(e,2,7)}):Fn(c,{x:c.x,z:c.z,y:Ro(c.x,c.z)+h.lift},h.cruise,n),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function Tx(e,t,n,i=e.hour){for(e.hour=i,e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Or;){let r=[],s=new Set;for(let o of t){if(Y(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=e.seen.get(o.id);l||e.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/Or-l.pace)*(1-Math.exp(-Or/.25)),l.rest=l.pace<.35?l.rest+Or:0,Object.assign(l,{vx:(o.x-l.x)/Or,vz:(o.z-l.z)/Or,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of e.seen.keys())s.has(o)||e.seen.delete(o);mT(e,r,Or,i),e.left-=Or}}var Br=e=>Math.round(e*100)/100,Ax=e=>({fish:e.fish.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:n,x:Br(i),y:Br(r),z:Br(s),yaw:Br(o),pace:Br(a),mood:l,...c>0&&{burst:Br(c)}})),rises:e.rises.map(({id:t,x:n,z:i})=>({id:t,x:Br(n),z:Br(i)}))});var rr=512,Ka=new Uint8Array(rr*rr*4);for(let e=0;e<rr;e++)for(let t=0;t<rr;t++){let n=(e*rr+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/rr,o=e*r/rr,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,u=s-a,d=o-l;i+=((_t(a,l)*(1-u)+_t(c,l)*u)*(1-d)+(_t(a,h)*(1-u)+_t(c,h)*u)*d)*Math.pow(4/r,.72)}Ka[n]=Math.min(255,i*123),Ka[n+1]=_t(t,e)*255,Ka[n+2]=_t(t+122,e+56)*255,Ka[n+3]=255}var Ss=new ki(Ka,rr,rr);Ss.wrapS=Ss.wrapT=ao;Ss.magFilter=nn;Ss.minFilter=Ba;Ss.generateMipmaps=!0;Ss.needsUpdate=!0;var Jt={grain:{value:Ss},time:{value:0},sun:{value:new O(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Ot},cloudDrift:{value:0},night:{value:0},moon:{value:new O(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new ce(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new ce(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new O(0,0,-1))}},Ts=`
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
`,Ex=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function Qa(e,t=Ex){return new Ve({uniforms:Jt,vertexShader:t,fragmentShader:Ts+`varying vec3 wp;
`+e,side:Le})}var Ud=Qa(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");Ud.depthWrite=!1;var Cx=Qa(`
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),Rx=Qa(`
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
}`,Ex.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),Nd=Qa(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),Ix=Qa(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var ee=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],un=(e,t,n)=>e.map((i,r)=>me(i,t[r],It(n)));function As(){let e=[],t=[],n=[],i=(r,s)=>(e.push(...r),t.push(...s),e.length/3-1);return{point:i,index:n,loft(r,s,o=30,a=18){let l=d=>{let f=1;for(;f<r.length-1&&r[f][0]<d;)f++;let p=r[Math.max(0,f-2)],x=r[f-1],g=r[f],m=r[Math.min(r.length-1,f+1)],M=(d-x[0])/(g[0]-x[0]);return[1,2,3].map(y=>Math.max(.002,.5*(2*x[y]+(g[y]-p[y])*M+(2*p[y]-5*x[y]+4*g[y]-m[y])*M*M+(3*x[y]-p[y]-3*g[y]+m[y])*M*M*M)))},c=r[0][0],h=r.at(-1)[0],u=e.length/3;for(let d=0;d<=o;d++){let f=me(c,h,d/o),[p,x,g]=l(f);for(let m=0;m<a;m++){let M=m/a*Math.PI*2,y=Math.sin(M);i([Math.cos(M)*p,y*(y>0?x:g),f],s(y,f))}}for(let d=0;d<o;d++)for(let f=0;f<a;f++){let p=u+d*a+f,x=u+d*a+(f+1)%a;n.push(p,p+a,x,x,p+a,x+a)}for(let[d,f]of[[0,1],[o,0]]){let p=d?h:c,x=i([0,0,p],s(0,p)),g=u+d*a;for(let m=0;m<a;m++)n.push(x,g+(f?m:(m+1)%a),g+(f?(m+1)%a:m))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)n.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,u,d]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let f=Array.from({length:10},(p,x)=>i([c*(r+u),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],d));for(let p=1;p<9;p++)n.push(f[0],f[p],f[p+1])}return this},done(){let r=new ue;return r.setAttribute("position",new Xt(e,3)),r.setAttribute("tone",new Xt(t,3)),r.setIndex(n),r.computeVertexNormals(),r}}}var xi=(e,t,n,i)=>{for(let r of[-1,1])e.fin(t.map(([s,o,a])=>[r*s,o,a]),n,i)},Px={bluegill(){let e=ee(4148528),t=ee(8227410),n=ee(14719548),i=ee(12171658),r=ee(5003834),s=ee(1054780),o=ee(5211816),a=ee(6056517),l=ee(3753262),c=As().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,u)=>{let d=h>0?un(t,e,h*1.5):un(t,u<-.05?n:i,-h*2.2);return u>-.18&&h>-.55&&(d=un(d,r,.75*It(Math.sin(u*58)*2-.6))),u<-.26&&h<.05&&(d=un(d,o,.55*It(1-Math.abs(h+.35)*3))),d},44,22);return xi(c,Array.from({length:12},(h,u)=>[.089,.035+.036*Math.sin(u/12*Math.PI*2),-.2+.028*Math.cos(u/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),xi(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),xi(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],n,a),c.eye(.052,.035,-.385,.03,ee(13212234)).done()},bass(){let e=ee(3360043),t=ee(8360281),n=ee(15132367),i=ee(1845016),r=ee(5596735),s=ee(3556652),o=As().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?un(t,e,a*1.7):un(t,n,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return un(c,i,It((h-Math.abs(a-.08))*9)*.85)},48,22);return xi(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),xi(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),xi(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,n),o.eye(.056,.025,-.4,.017,ee(12160314)).done()},carp(){let e=ee(5917222),t=ee(11569726),n=ee(14862468),i=ee(8150826),r=ee(9067056),s=ee(5913122),o=As().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?un(t,e,a*1.3):un(t,n,-a*1.8);return l>-.27?un(c,i,.5*It(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),xi(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),xi(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),xi(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],n,e),o.eye(.058,.03,-.4,.013,ee(14070876)).done()},catfish(){let e=ee(3093304),t=ee(6054495),n=ee(13617851),i=ee(4080454),r=As().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>un(s>-.1?un(t,e,s*1.6+.2):un(t,n,(-s-.1)*2.2),e,.35*It(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),xi(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])xi(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],e);return r.eye(.085,.045,-.41,.009,ee(9210486)).done()},minnows(){let e=ee(4872780),t=ee(14871526),n=ee(4608604),i=As().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?e:Math.abs(r-.2)<.16?n:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],e,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],e),i.eye(.036,.018,-.41,.019,t).done()}},zx={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},Fd={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},Cn=(e,t)=>_t(e*7.13+t*31.7,e*1.91-t*11.3);function gT(){let e=As(),t=ee(2375722),n=ee(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*Cn(o,1),h=.02+.008*(o%2),u=null;for(let d=0;d<=7;d++){let f=d/7,p=Math.sin(a)*(.05+l*f*f*2),x=Math.cos(a)*(.05+l*f*f*2),g=h*Math.sin(Math.PI*(.18+.8*f)),m=un(t,n,f),M=[-1,1].map(y=>e.point([p+y*g*Math.cos(a),f*c,x-y*g*Math.sin(a)],m));u&&e.index.push(u[0],u[1],M[0],M[0],u[1],M[1]),u=M}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=Cn(o,2)*Math.PI*2,c=Math.sqrt(Cn(o,3)),h=a?on.weeds.x+Math.sin(l)*c*7:me(-34,32,Cn(o,4)),u=a?on.weeds.z+Math.cos(l)*c*6:me(-44,-19,Cn(o,5)),d=-Y(h,u);d<1.6||!a&&Cn(Math.floor(h/4),Math.floor(u/4))<.62||i.push({x:h,z:u,y:-d-.04,tall:Math.min(d-.5,.7+2.1*Cn(o,6)),turn:l*3})}let r=new $n(e.done(),Ix,i.length),s=new he;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function xT(){let{x:e,z:t,yaw:n,length:i}=on.log,r=As(),s=ee(3813158),o=ee(9074780),a=ee(5465658),l=(u,d)=>un(un(s,o,.5+.5*Math.sin(d*9+Math.round(u*6)*2.1)),a,u*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(u,d)=>l(u,d*7),36,16);for(let[u,d,f,p]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let g=x*2.1;r.fin([[d*p,f,u+.03],[.012*Math.cos(g),.03+.012*Math.sin(g),u],[.012*Math.cos(g+2.1),.03+.012*Math.sin(g+2.1),u+.012]],o,s)}let c=new vt(r.done(),Nd),h=u=>Y(e+Math.sin(n)*u*i*.5,t+Math.cos(n)*u*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),n,0),c.position.set(e,(h(1)+h(-1))/2+.42,t),c}function Dx(e,t,n){let i=Tn(8),r=Kh(e),s=new wt,o=new Set,a=new Map,l=new he,c={},h=null,u=[],d=!0,f=0;s.visible=!1,e.add(s);function p(){for(let y of Object.keys(Px)){let v=Px[y](),T=new $n(v,Nd,Fd[y]);T.instanceMatrix.setUsage(Lh),v.setAttribute("swim",new Cr(new Float32Array(Fd[y]*2),2).setUsage(Lh)),T.frustumCulled=!1,c[y]=T,s.add(T)}let M=gT();M.frustumCulled=!1,s.add(M,xT()),s.traverse(y=>y.layers.set(1))}let x=Array.from({length:Fd.minnows},(M,y)=>({school:"minnows-"+y%2,a:Cn(y,1)*Math.PI*2,r:.25+1.15*Math.sqrt(Cn(y,2)),h:Cn(y,3)*2-1,k:1.6+1.8*Cn(y,4),phase:Cn(y,5)*9,x:null,y:0,z:0,yaw:0}));function g(M,y,v,T,w,S,C,b,_,E){l.position.set(v,T,w),l.rotation.set(C,S,0,"YXZ"),l.scale.setScalar(b),l.updateMatrix(),c[M].setMatrixAt(y,l.matrix),c[M].geometry.attributes.swim.setXY(y,_,E)}let m=(M,y)=>Math.atan2(Math.sin(y-M),Math.cos(y-M));return{start(M){M||(h=bx({hour:n()}))},update(M,y=performance.now()){M&&(i.feed(M.fish,y),u=M.rises)},get stamp(){return f},draw(M,y,v=[]){if(h){Tx(h,[{id:"you",x:t.x,y:t.y,z:t.z},...v.map(C=>({...C,y:0,dog:!0}))],M,n());let S=Ax(h);i.feed(S.fish,performance.now()-h.left*1e3),u=S.rises}for(let S of u)if(!o.has(S.id)&&(o.add(S.id),!d&&!t.under))for(let C of[.6,1.3])r.add(S.x,S.z,C,1.6+C);if((u.length||h)&&(d=!1),r.draw(M),s.visible=!!t.under,f=t.under?Math.floor(y*20):0,!t.under)return;c.bass||p();let T=i.list(),w={};for(let S of T){if(S.kind==="minnows"){w[S.id]=S;continue}let C=Number(S.id.split("-")[1]),b=a.get(S.id);b||a.set(S.id,b={yaw:S.yaw,pitch:0,phase:C*1.7,y:S.y,amp:0});let _=1-Math.exp(-M*5),E=M?(S.y-b.y)/M:0;b.y=S.y,b.yaw+=m(b.yaw,S.yaw)*_;let R=S.mood==="rooting"?-.5+.12*Math.sin(y*1.3+C*2):S.mood==="rising"?.8:It(Math.atan2(E,Math.max(.3,S.pace)),-.6,.6);b.pitch+=(R-b.pitch)*_*.6;let z=zx[S.kind]*(.9+.2*Cn(C,8));b.phase+=M*(1.6+S.pace*4.2/Math.sqrt(z)),b.amp+=(.022+.075*It(S.pace/1.6)-b.amp)*_,g(S.kind,C,S.x,S.y+.015*Math.sin(y*1.1+C),S.z,b.yaw,b.pitch,z,b.phase,b.amp)}x.forEach((S,C)=>{let b=w[S.school];if(!b)return;let _=b.burst>0?1+1.3*It(b.burst/2.5):1,E=S.a+y*.16,R=S.r*_,z=b.x+Math.sin(E)*R+.12*Math.sin(y*.9+S.phase),U=b.z+Math.cos(E)*R+.12*Math.cos(y*.8+S.phase),P=It(b.y+S.h*.42*_+.06*Math.sin(y+S.phase),Y(z,U)+.12,-.1);(S.x===null||Math.hypot(S.x-z,S.z-U)>12)&&Object.assign(S,{x:z,y:P,z:U,yaw:b.yaw});let F=1-Math.exp(-M*S.k*(b.burst>0?2.4:1)),V=(z-S.x)*F,k=(U-S.z)*F;S.x+=V,S.y+=(P-S.y)*F,S.z+=k;let W=M?Math.hypot(V,k)/M:0,$=W>.55?Math.atan2(-V,-k):b.yaw+.35*Math.sin(S.phase+y*.3);S.yaw+=m(S.yaw,$)*(1-Math.exp(-M*6)),S.phase+=M*2*It(W,0,3),g("minnows",C,S.x,S.y,S.z,S.yaw,0,zx.minnows*(.8+.4*Cn(C,7)),y*9+S.phase*5,.05+.05*It(W))});for(let S of Object.values(c))S.instanceMatrix.needsUpdate=!0,S.geometry.attributes.swim.needsUpdate=!0}}}var yT=1.9,Od=45;var Z5=6*36e5,tl={x:-5.8,z:-9.6};function el(e){return!e.some(t=>t.id==="welcome-fire")||e.some(t=>Bd(t))?null:{...tl,y:Y(tl.x,tl.z)}}var Bd=e=>e.id!=="welcome-fire"&&["deck","fire","sign"].includes(e.kind)&&Math.abs(e.x-tl.x)<1.8&&Math.abs(e.z-tl.z)<1.8,Lx=(e,t)=>!!e&&!t.under&&!t.airborne&&Math.hypot(t.x-e.x,t.z-e.z)<=yT,kx=e=>Math.max(0,Math.min(1,1-(e-1.5)/(Od-1.5)))**2;var Po=e=>e.title?`\u201C${e.title}\u201D`:"a song";var vT=({song:e,sound:t,away:n,far:i})=>!!e&&t&&!n&&i<Od;function MT(){let e=new wt,t=[],n=(o,a,l,c,h,u={})=>{let d=new te({color:a,roughness:.75,...u}),f=new vt(o,d);return t.push(d),f.position.set(l,c,h),e.add(f),f};n(new re(.29,.34,.52,14),4863526,0,.2,0),n(new re(.285,.285,.012,14),11898206,0,.466,0),n(new re(.15,.15,.014,14),10516296,0,.467,0);let i=.6;n(new Ge(.5,.25,.13),10238762,0,i,0),n(new Ge(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=n(new re(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=n(new re(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=n(new Ge(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])n(new Ge(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])n(new Ge(.018,.075,.03),2763308,o,i+.155,0);n(new Ge(.418,.02,.034),2763308,0,i+.195,0);let s=n(new re(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:e,dial:r}}function _T(e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle="#ffdca6",n.font="bold 50px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u266A",32,34);let i=new di(t);return[0,1,2].map(()=>{let r=new bn(new Li({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,e.add(r),r})}var wT=({protocol:e,hostname:t,host:n,port:i})=>e+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):n);function Ux(e,t,{pieces:n,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=MT(),u=_T(c);c.visible=!1,e.add(c);let d=null,f={now:null,next:[]},p=0,x=null,g=!1,m=-1,M=null,y=!1,v=0,T=0,w=()=>f.now,S=wT(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},b=R=>g&&x.contentWindow.postMessage(R,S);function _({id:R}){M=R;let z=()=>M&&w()?.id===M&&b({play:{id:M,video:w().video,since:p},volume:0});if(x)return z();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=S+"/player.html",window.addEventListener("message",({source:U,origin:P,data:F})=>{if(!(U!==x.contentWindow||P!==S||!F?.radio))if(F.open)g=!0,z();else{if(!M||F.id!==M)return;F.state===0?o(M):F.error&&a(C[F.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function E(){M=null,b({stop:!0})}return{near:()=>Lx(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return w()},get next(){return f.next},get stamp(){return T},get away(){return y},tune(R){y=!R},update(R){R&&(R.now?.id!==f.now?.id&&(p=Date.now()-(R.now?.played||0)),f=R)},draw(R,z,U){d=el(n()),c.visible=!!d;let P=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,F=!!d&&!!w();if(d&&(c.position.set(d.x,d.y,d.z),c.rotation.y=.85),h.material.emissiveIntensity+=((F?1.5+.3*Math.sin(z*5):0)-h.material.emissiveIntensity)*Math.min(1,R*5),u.forEach(($,tt)=>{let pt=(z*.24+tt/3)%1;$.visible=F,$.position.set(.16*Math.sin(pt*5+tt*2),.95+pt*.75,.1),$.material.opacity=.8*Math.sin(pt*Math.PI)}),T=F&&P<60?Math.floor(z*10):0,Date.now()-v<200)return;v=Date.now();let V=vT({song:w(),sound:U,away:y,far:P});V&&M!==w().id?_(w()):!V&&M&&E();let k=V?Math.min(100,Math.round(75*l()*kx(P)*(t.under?.15:1))):-1;V&&k!==m&&b({volume:k}),m=g?k:-1,i.hidden=!V;let W=F?`${Po(w())} \xB7 from ${w().by}${w().words?" \xB7 \u201C"+w().words+"\u201D":""}`:"";s.textContent!==W&&(s.textContent=W)}}}var Nx=({what:e,title:t,by:n,from:i,note:r})=>`${e}: \u201C${t}\u201D by ${n} (${i})${r?", "+r:""}`;var Gr=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],eu=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],Bx=["North","East","South","West"],il=[[0,-1],[1,0],[0,1],[-1,0]],Vd=192,Fx=240,Ox=e=>String(e??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function Vx(e,t,n,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=bT(t,n,i,s+4);for(let c of e.keys())l.some(h=>h.sign.id===c)||e.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(e.has(c.id)||e.set(c.id,r),h<=o||r-e.get(c.id)<a)return c}return null}var bT=(e,t,n,i=12)=>e.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-n)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),zo=e=>Math.round(e/3)*3,yi=(e,t,n)=>e.x===t&&e.z===n;function Gx(e,t=!1){let n=t?0:3;return{x:zo(e.x-n*Math.sin(e.yaw)),z:zo(e.z-n*Math.cos(e.yaw))}}var vi=(e,t,n)=>e.find(i=>i.kind==="deck"&&yi(i,zo(t),zo(n)));function Es(e,t,n){return e.some(i=>i.kind==="roof"&&yi(i,zo(t),zo(n)))}function Hx(e,t,n){return Math.max(Y(t,n),vi(e,t,n)?.y??-1/0)}function nl(e,t){if(!t)return!1;let n=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(e.x-t.x)<1.54+1.31*n+1.43*i&&Math.abs(e.z-t.z)<1.54+1.43*n+1.31*i}function On(e){let[t,n]=il[e.side];return[e.x+t*1.5,e.z+n*1.5]}var nu={door:"doorway",glass:"window"},Wx=e=>!["deck","roof","sign","fire","door","glass","gable"].includes(e.kind),Gd=(e,t)=>{let[n,i]=On(e),[r,s]=On(t);return n===r&&i===s},Xx=(e,t)=>e.find(n=>nu[n.kind]===t.kind&&Gd(n,t));function ST(e){let t=e.filter(n=>n.kind==="roof");return t.flatMap(n=>[n.side,(n.side+2)%4].map(i=>({kind:"end",x:n.x,z:n.z,y:n.y,side:i}))).filter(n=>{let[i,r]=il[n.side];return!e.some(s=>s.kind==="gable"&&Gd(s,n))&&!t.some(s=>yi(s,n.x+3*i,n.z+3*r)&&s.y===n.y&&(s.side-n.side)%2===0)})}function TT(e,t,n){let i=t.kind==="gable"?ST(e):e.filter(l=>l.kind===nu[t.kind]&&!Xx(e,l)),r=i.find(l=>Gd(t,l));if(r)return r;let s=n.x-1.2*Math.sin(n.yaw||0),o=n.z-1.2*Math.cos(n.yaw||0),a=l=>Math.hypot(On(l)[0]-s,On(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var qx=2.4;function Hd(e,t,n=!1){let i=null,r=qx;for(let s of e){if(s.kind!=="door")continue;let[o,a]=On(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||n&&c<.55||(i=s,r=l)}return i}var AT={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function Wd(e,t,n=0){let i=null,r=.9;for(let s of e){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:On(s),l=o-t.x,c=s.y+AT[s.kind]-((t.y??Y(t.x,t.z))+1.62),h=a-t.z,u=Math.hypot(l,c,h);if(u>7||u<.01)continue;let d=(-l*Math.sin(t.yaw)*Math.cos(n)+c*Math.sin(n)-h*Math.cos(t.yaw)*Math.cos(n))/u;d<=r||(r=d,i=s)}return i}function Yx(e,t,n=[],i){let r=i?e.find(d=>d.kind==="door"&&d.id===i):Hd(e,t);if(!r)return{error:"No door in reach"};let[s,o]=On(r),[a,l]=il[r.side];if(Math.hypot(s-t.x,o-t.z)>qx+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(tu(c,t))return{error:"Step clear of the door first"};let d=n.find(f=>tu(c,f));if(d)return{error:`${d.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,u=r.open?c:{...r,open:h?1:-1};return{list:e.map(d=>d===r?u:d),result:u.open?"Door open":"Door latched"}}function Xd(e){let t=[],n=el(e);n&&t.push({x:n.x,z:n.z,w:.27,d:.27,bottom:n.y,top:n.y+.75});for(let i of e){if(!Wx(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=On(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function tu(e,t){return Xd([e]).some(n=>Math.abs(n.x-t.x)<n.w+.35&&Math.abs(n.z-t.z)<n.d+.35)}function rl(e,t,n,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!Gr.includes(o)||!Number.isInteger(a)||!il[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-n.x,s-n.z)>5.2)return{error:"Choose a nearby grid square"};let l=vi(e,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??Y(r,s)+.24},h=u=>({piece:c,error:u});if(e.length>=Vd)return h("Building limit reached");if(n.swimming||n.airborne)return h("Stand on land or a deck");if(el(e)&&Bd(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(e.some(x=>x.kind==="sign"&&yi(x,r,s)))return h("A signpost stands here");if(e.some(x=>x.kind==="fire"&&yi(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)u.push(Y(r+1.5*x,s+1.5*g));let d=Math.max(...u),f=Math.min(...u),p=il.map(([x,g])=>vi(e,r+3*x,s+3*g)).filter(Boolean);if(c.y=p[0]?.y??d+.24,p.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!p.length&&f<.05)return h("Start on land, then extend over water");if(d>c.y-.04)return h("Ground rises above the deck");if(c.y-f>5)return h("Too high for the support posts");if(!To(r,s,0,1.5,1.5))return h("A tree is in the way");if([n,...i].some(x=>nl(c,x.tent)))return h("Leave room for the tent");if(mr.some(([,x,g])=>Math.abs(x-r)<1.85&&Math.abs(g-s)<1.85))return h("Keep the trailhead clear");if(gr(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=Y(r,s),l)return h("Not on a wooden deck");if(e.some(u=>yi(u,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!To(r,s,0,1.3,1.3))return h("Too close to a tree");if(e.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([n,...i].some(u=>nl(c,u.tent)))return h("Too close to a tent");if(gr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(e.some(u=>u.kind==="fire"&&yi(u,r,s)))return h("There is a fire ring here");if(e.some(u=>u.kind==="sign"&&yi(u,r,s)))return h("A signpost stands here");if(!l){if(c.y=Y(r,s),c.y<.35)return h("Find dry ground or a deck");if(!To(r,s,0,.8,.35))return h("A tree is in the way");if([n,...i].some(u=>nl(c,u.tent)))return h("Leave room for the tent");if(gr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else if(nu[o]||o==="gable"){let u=TT(e,c,n);if(!u)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:u.x,z:u.z,side:u.side,y:u.y}),o==="door"&&(c.open=0,[n,...i].some(d=>tu(c,d))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(e.some(u=>u.kind==="roof"&&yi(u,r,s)))return h("Roof already here")}else{let[u,d]=On(c);if(e.some(f=>Wx(f)&&On(f)[0]===u&&On(f)[1]===d))return h("Edge occupied \xB7 R to rotate");if([n,...i].some(f=>tu(c,f)))return h("Move away from this edge")}}return{piece:c}}function Zx(e,t,n,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?e.find(c=>c.id===t.remove&&c.owner===r):e.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-n.x,a.z-n.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&e.some(c=>c.kind==="gable"&&yi(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&e.some(c=>c!==a&&yi(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(nu).includes(a.kind)&&Xx(e,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:e.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=rl(e,t,n,i);if(o)return{error:o};if(s.kind==="sign"){let a=Ox(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>Fx)return{error:`That is ${l} characters. A sign holds ${Fx}`};Object.assign(s,{text:a,maker:Ox(n.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...e,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:eu[Gr.indexOf(s.kind)]+" placed"}}function $x(e,t){return e.map(({owner:n,...i})=>({...i,mine:n===t}))}function iu(e,t,{gain:n=1,side:i=0}={}){if(!(n>.001)||e.state!=="running")return;let r=e.currentTime,s=e.createGain(),o=e.createStereoPanner();s.gain.value=n,o.pan.value=i,s.connect(o).connect(e.destination);let a=(x,g,m,M)=>{let y=e.createOscillator(),v=e.createGain();y.type="triangle",y.frequency.setValueAtTime(g,x),y.frequency.exponentialRampToValueAtTime(g*.55,x+m),v.gain.setValueAtTime(M,x),v.gain.exponentialRampToValueAtTime(1e-4,x+m),y.connect(v).connect(s),y.start(x),y.stop(x+m)},l=t?.55:.3,c=Math.ceil(e.sampleRate*l),h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let x=0,g=0;x<c;x++)x<g||(u[x]=.5+Math.random()*.5,g=x+e.sampleRate/(42+50*(x/c)+Math.random()*22));let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain();d.buffer=h,f.type="bandpass",f.frequency.value=720,f.Q.value=5,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(.9,r+.05),p.gain.linearRampToValueAtTime(0,r+l),d.connect(f).connect(p).connect(s),d.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function Hr(e,t){if(!e)return 0;let n=e-t;return n>=6*6e4?1:n>0?.3+.7*n/(6*6e4):n>-72e4?.12*(1+n/72e4):0}function Do(e,t){let n=Hr(e,t);if(n<=0)return 0;let i=e-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*n}var Wr=e=>e.filter(t=>t.kind==="fire");function Lo(e,t,n,i=2.4){let r=null,s=i;for(let o of Wr(e)){let a=Math.hypot(o.x-t,o.z-n);a<=s&&(s=a,r=o)}return r}function Jx(e,t,n){let i=e.get(t)||0;return i<=n?(e.set(t,n+27e5),Hr(i,n)>0?"You blow on the embers and the fire catches":"You light the fire"):i-n>72e5-5*6e4?"The fire has all the wood it needs":(e.set(t,Math.min(n+72e5,i+18e5)),"You add wood to the fire")}var ET=10*6e4;var qd=(e,t)=>{let n=(e||0)-t;return n<=0?0:n>6e4?1:.35+.65*(n/6e4)};function jx(e,t,n,i,r){if(t==="off"||t&&t===e.light&&t==="flashlight"){let s=e.light;return e.light=e.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(e.swimming||e.under)return"Not in the water";let s=Lo(n,e.x,e.z);return!s||Hr(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(e.light="torch",e.lightUntil=r+ET,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(e.light="flashlight",e.lightUntil=null,"Flashlight on")}function Kx(e,t){if(e.light!=="torch")return"";let n=e.swimming||e.under;return!n&&qd(e.lightUntil,t)>0?"":(e.light=e.lightUntil=null,n?"The water put your torch out":"Your torch burned out")}var ru=({x:e,y:t,z:n,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,l=Number.isFinite(r)?.7:.45*s;return{x:e-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-l,z:n-.5*Math.cos(a)-.4*Math.sin(a)}};var CT=new te({color:2304043,roughness:.5,metalness:.4}),RT=new Ue({color:16774098}),IT=new re(.024,.032,.2,10),PT=new er(.03,12);function Qx(e){let t=new Map,n=new Ua(16773590,0,48,.34,.55,1.1),i=new O;e.add(n,n.target);let r="";return{get stamp(){return r},draw(s,o,a=0,l=0){let c=s.filter(d=>d.light==="flashlight");for(let[d,f]of t)c.some(p=>p.id===d)||(e.remove(f),t.delete(d));let h=Math.max(Jt.night.value,Jt.dusk.value*.8,.08);c.sort((d,f)=>Math.hypot(d.x-o.x,d.z-o.z)-Math.hypot(f.x-o.x,f.z-o.z)),c.forEach(d=>{if(!t.has(d.id)){let x=new wt,g=new vt(IT,CT),m=new vt(PT,RT);g.rotation.x=Math.PI/2,m.position.z=-.101,m.rotation.y=Math.PI,x.add(g,m),x.rotation.order="YXZ",e.add(x),t.set(d.id,x)}let f=t.get(d.id),p=ru(d,1.3);f.position.set(p.x,p.y,p.z),f.rotation.set(d.look||0,Number.isFinite(d.sit)?d.sit:d.yaw,0)});let u=1;for(let d of[0,1]){let f=c[d];if(!f){Jt.beams.value[d].set(0,-999,0,0);continue}let p=t.get(f.id);i.set(0,0,-1).applyEuler(p.rotation);let x=f.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(l*23)*Math.sin(l*7.3)>.25?1:Math.sin(l*3.1))):1;d||(u=x),Jt.beams.value[d].set(p.position.x,p.position.y,p.position.z,h*x),Jt.beamsTo.value[d].copy(i),d||(n.position.copy(p.position),n.target.position.copy(p.position).addScaledVector(i,5))}n.intensity=c.length?22*h*u:0,r=(a>0&&c.length?Math.floor(l*30):"")+c.map(d=>[d.id,d.x.toFixed(2),d.z.toFixed(2),d.yaw.toFixed(3),(d.look||0).toFixed(3)].join()).join(";")}}}var Fi=64,ty=new Uint8Array(Fi*Fi*4);for(let e=0;e<Fi;e++)for(let t=0;t<Fi;t++){let n=Math.min(1,Math.hypot(t-(Fi-1)/2,e-(Fi-1)/2)/(Fi/2)),i=(1-n)**2*.75+(1-n)**9*.25;ty.set([255,255,255,255*i],4*(t+Fi*e))}var Zd=new ki(ty,Fi,Fi);Zd.magFilter=nn;Zd.needsUpdate=!0;var sl=new Li({map:Zd,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:Pr});function ol(e){let t=sl.clone();return t.color.set(e),t.visible=!0,t}var ey=new Set,zT=({night:e,dusk:t})=>Math.min(1,Math.max(e,(t-.35)*.9,0));function al(e,t,n,i,r){let s=new bn(sl);return s.position.set(t,n,i),s.scale.setScalar(r),s.renderOrder=3,e.add(s),s}var DT=e=>It((e-7)/9)*(1-It((e-45)/45)),Yd=7,ny=0;function ko(e,t,n,i,r,s=()=>ny,o=1){let a=sl.clone(),l=new bn(a),c=new O;a.visible=!0;let h=-1e9,u=!1;return l.position.set(t,n,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(d,f,p)=>{c.setFromMatrixPosition(l.matrixWorld);let x=p.position.distanceTo(c),g=s()*DT(x/o);if(g<=0||p.position.y<=0){a.opacity=0;return}let m=performance.now();m-h>250&&(h=m,u=Td(p.position,c)),a.opacity=u?.5*g:0,c.sub(p.position).multiplyScalar(Yd/x).add(p.position),l.matrixWorld.makeScale(r*Yd/x,r*Yd/x,1).setPosition(c)},e.add(l),l}var iy=e=>ey.add(e);function ry(e){let t=zT(e);ny=t,sl.opacity=.85*t,sl.visible=t>.01;for(let n of ey)n.emissiveIntensity=.5*t}var LT=5,kT=e=>e*.6,UT=e=>Wu(e)==="new moon"&&(e.hour>=20||e.hour<4.7),NT=4,FT=14,OT=4.6,$d=5.4,BT=3.2,VT=8.2,GT=3.4,sy=1.3,HT=25,WT=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Bn=(e,t,n)=>t+(n-t)*WT(e),cy=({seed:e=31}={})=>({seed:e,left:0,list:[],next:0,wait:8,caught:[],times:0,sparing:new Map});function Jd(e,t){if(e.light!=="flashlight")return!1;let n=t.x-e.x,i=t.z-e.z,r=Math.hypot(n,i);return r>36?!1:r<.6?!0:(-n*Math.sin(e.yaw)-i*Math.cos(e.yaw))/r>.955&&Math.abs((e.look||0)-Math.atan2((t.y??0)+.6-(e.y??0)-1.3,r))<.42}var oy=(e,t)=>e.some(n=>{let i=t.x-n.x,r=t.z-n.z,s=Math.hypot(i,r)||1;return s<40&&(-i*Math.sin(n.yaw)-r*Math.cos(n.yaw))/s>.35});function jd(e,t){if(t.gentle)return 0;let n=9;for(let i of e)i.eyes==="yellow"&&(n=Math.min(n,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-n)/3))}var hy=(e,t,n)=>t.light==="torch"?3e3*n*jd(e,t):0,Uo=5,XT=2.5;function uy(e){return e.cooties=Math.min(Uo,(e.cooties||0)+1),e.washed=0,e.cooties>=Uo}function fy(e,t,n){return e.cooties?n?(e.washed=(e.washed||0)+t,e.washed<XT?"":(e.cooties=e.washed=0,"All clean. No more cooties")):(e.washed=0,e.thirst=Math.max(0,e.thirst-.07*e.cooties*t),e.hunger=Math.max(0,e.hunger-.07*e.cooties*t),""):""}var No=(e,t,n=0)=>e.find(i=>Math.hypot(t.x-i.x,t.z-i.z)<i.r+n),Kd=(e,t,n)=>Y(t,n)>.8&&!Es(e.pieces,t,n);function qT(e,t,n){for(let i=0;i<12;i++){let r=Bn(e,0,Math.PI*2),s=Bn(e,21,33),o={x:t.x+Math.sin(r)*s,z:t.z+Math.cos(r)*s};if(!Kd(e,o.x,o.z)||No(n,o,2))continue;let a=e.next++;e.list.push({id:"oogle-"+a,n:a,...o,yaw:0,pace:0,held:0,mood:"creeping",after:t.id,turn:r,size:Bn(e,.75,1.35),eyes:a%3===1?"red":"yellow",goal:null,stay:0,seen:0,fuse:null,rest:Bn(e,4,9)});return}}function YT(e,t,n,i){let[r,s]=t.eyes==="yellow"&&n.light==="flashlight"?[5,9]:[6.5,13],o=null;for(let a=0;a<8;a++){let l=Math.atan2(t.x-n.x,t.z-n.z)+Bn(e,-1.5,1.5),c=Bn(e,r,s),h={x:n.x+Math.sin(l)*c,z:n.z+Math.cos(l)*c,tree:!1},u=No(i,h,.9);if(u){let f=h.x-u.x,p=h.z-u.z,x=Math.hypot(f,p)||1,g=u.r+Bn(e,.9,3);h={x:u.x+f/x*g,z:u.z+p/x*g,tree:!1}}let[d]=qh(h.x,h.z,3).sort((f,p)=>Math.hypot(f.x-h.x,f.z-h.z)-Math.hypot(p.x-h.x,p.z-h.z));if(d){let f=Math.atan2(d.x-n.x,d.z-n.z),p=d.radius+.55;h={x:d.x+Math.sin(f)*p,z:d.z+Math.cos(f)*p,tree:!0}}if(!(!Kd(e,h.x,h.z)||No(i,h,.5))&&(o=h,h.tree))break}return o}var ZT=(e,t,n)=>!t.light&&!t.gentle&&Y(t.x,t.z)>.1&&!No(n,t)&&!Es(e.pieces,t.x,t.z);function ay(e,t,n,i){e.caught.push({n:++e.times,who:n.id,how:i,eyes:t.eyes,at:e.clock}),e.sparing.set(n.id,e.clock+HT);for(let r of e.list)if(Math.hypot(r.x-n.x,r.z-n.z)<14){let s=Math.atan2(r.x-n.x,r.z-n.z)+Bn(e,-.5,.5);Object.assign(r,{goal:{x:r.x+Math.sin(s)*14,z:r.z+Math.cos(s)*14},mood:"fleeing",stay:3.2,fuse:null,rest:Bn(e,6,16)})}}function $T(e,t,n,i){if(e.wait-=i,e.clock=(e.clock||0)+i,e.caught=e.caught.filter(r=>e.clock-r.at<6),e.list=e.list.filter(r=>{let s=t.find(o=>o.id===r.after);return s&&Math.hypot(s.x-r.x,s.z-r.z)<60}),e.wait<=0&&e.list.length<FT){e.wait=Bn(e,9,22);let[r]=t.map(s=>({p:s,n:e.list.filter(o=>Math.hypot(o.x-s.x,o.z-s.z)<40).length})).filter(s=>s.n<NT).sort((s,o)=>s.n-o.n);r&&qT(e,r.p,n)}for(let r of e.list){let s=t.filter(p=>!p.gentle&&Math.hypot(p.x-r.x,p.z-r.z)<30),o=(s.length?s:t).reduce((p,x)=>Math.hypot(x.x-r.x,x.z-r.z)<Math.hypot(p.x-r.x,p.z-r.z)?x:p),a=Math.hypot(o.x-r.x,o.z-r.z);r.after=o.id,r.pace=0,r.rest-=i,r.yaw=Math.atan2(r.x-o.x,r.z-o.z);let l=No(n,r,.4);if(l){let p=r.x-l.x,x=r.z-l.z,g=Math.hypot(p,x)||1;ll(e,r,{x:l.x+(p||1)/g*(l.r+2),z:l.z+x/g*(l.r+2)},GT,i),Object.assign(r,{mood:"shrinking",goal:null,fuse:null});continue}if(t.some(p=>Jd(p,{...r,y:Y(r.x,r.z)}))&&(r.held=.5),r.held>0){r.held-=i,Object.assign(r,{mood:"frozen",goal:null,stay:0,fuse:null});continue}if(r.mood==="fleeing"){if(r.stay-=i,r.stay>0&&Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.5){ll(e,r,r.goal,$d,i,n);continue}Object.assign(r,{mood:"creeping",goal:null})}let c=oy(t,r),h=r.rest<=0&&!o.gentle&&!((e.sparing.get(o.id)||0)>e.clock),u=h&&ZT(e,o,n),d=h&&!u&&r.eyes==="yellow"&&o.light==="flashlight"&&!oy([o],r);if(u||d){if(a<sy){ay(e,r,o,u?"pounce":"snatch");continue}if(a>7.5&&r.fuse===null){ll(e,r,o,$d,i,n),r.mood="running";continue}if(r.fuse??=Bn(e,1,2.4),r.fuse-=i,r.fuse>0){r.mood="crouching";continue}if(ll(e,r,o,VT,i,n),r.mood="pouncing",Math.hypot(o.x-r.x,o.z-r.z)<sy){ay(e,r,o,u?"pounce":"snatch");continue}r.fuse<-3&&Object.assign(r,{fuse:null,rest:Bn(e,4,8),goal:null});continue}if(r.fuse=null,r.seen=c?r.seen+i:0,r.goal||Object.assign(r,{goal:YT(e,r,o,n),stay:Bn(e,2,6)}),!r.goal){r.mood="staring";continue}if(Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.4){let p=r.x,x=r.z;ll(e,r,r.goal,a>24?BT:r.eyes==="red"&&!c?$d:OT,i,n),r.mood="darting",Math.hypot(r.x-p,r.z-x)<.1&&(r.stay-=i)<0&&(r.goal=null);continue}r.stay-=i,r.mood=r.seen>1.1?"hiding":"staring",(r.stay<=0||r.seen>4.5)&&(r.goal=null)}}function ll(e,t,n,i,r,s=[]){let o=n.x-t.x,a=n.z-t.z,l=Math.hypot(o,a);if(l<.01)return;let c=Math.min(l,i*r),h=t.x,u=t.z;An(t,o/l*c,a/l*c,e.walls),(!Kd(e,t.x,t.z)||No(s,t,.4))&&Object.assign(t,{x:h,z:u});let d=Math.hypot(t.x-h,t.z-u);t.pace=d/r}function JT(e,t,n,i,r,{pieces:s=[],walls:o=[]}={}){if(!UT(r)){e.list=[],e.caught=[],e.wait=8;return}e.pieces=s,e.walls=o;let a=t.filter(c=>!c.swimming),l=[...n.map(c=>({x:c.x,z:c.z,r:kT(c.reach)})),...t.filter(c=>c.light==="torch").map(c=>({x:c.x,z:c.z,r:LT}))];if(!a.length)return void(e.list=[]);for(e.left+=Math.min(i,2);e.left>=.25;)e.left-=.25,$T(e,a,l,.25)}var ly="me";function dy(e,t,n,i,r,{busy:s=!1,...o}={}){return JT(e,[{id:ly,x:t.x,z:t.z,y:t.y,yaw:t.yaw,look:t.look,light:t.light,gentle:t.gentle||s,swimming:t.swimming||t.under}],n,i,r,o),jT(e,ly)}var su=e=>Math.round(e*100)/100,jT=(e,t)=>e.caught.filter(n=>n.who===t).map(({n,how:i,eyes:r})=>({n,how:i,eyes:r})),py=e=>e.list.map(t=>({id:t.id,n:t.n,x:su(t.x),z:su(t.z),yaw:su(t.yaw),size:su(t.size),eyes:t.eyes,mood:t.mood}));var KT=new te({color:461066,roughness:.16,metalness:.25}),QT=new Ue({color:16769597}),tA=new Ue({color:16722450}),eA=new Ue({color:329220}),Qd=new He(1,18,14),ou={yellow:ol(16765498),red:ol(16726556)};ou.yellow.opacity=.2;ou.red.opacity=.26;function nA({n:e,size:t,eyes:n}){let i=new wt,r=new wt,s=[];i.add(r);let o=(h,u,d,f,p,x)=>{let g=new vt(Qd,KT);return g.position.set(h,u,d),g.scale.set(f,p,x),r.add(g),g};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],l=n==="red",c=(h,u,d)=>{let f=new wt,p=new vt(Qd,l?tA:QT),x=new vt(Qd,eA),g=new bn(ou[n]||ou.yellow);p.scale.set(d*(l?1.12:.86),d*(l?.66:1.22),d*.5),x.position.z=-d*.4,f.rotation.z=l?h<0?-.42:.42:0,f.r=d,g.scale.setScalar(d*5),g.renderOrder=3,f.add(p,x,g),f.position.set(h,u,-.27),r.add(f),s.push(f),f.pupil=x};return c(-.135,.8,.125),c(.135,.82,.112),e%6===2&&c(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,u,d)=>{let f=u*1.7+e*2.1,p=d||h.mood==="frozen",x=p?1:{hiding:.3,crouching:.55+.05*Math.sin(u*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!p){let g=1/Math.sqrt(i.tall);r.scale.set(g*(1+.05*Math.sin(f)),i.tall*(1+.07*Math.sin(f*1.3+1)),g*(1+.05*Math.cos(f))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(f*.7),a.forEach((m,M)=>m.position.y=.42-.3*((u*.13+M*.5+e*.37)%1))}s.forEach((g,m)=>{let M=(u*.23+e*.31+m*.013)%1;g.scale.y=p?1.25:M<.03?.08:1;let y=g.r*(p?.4:1);g.pupil.scale.set(y*(l?.17:.4),y*(l?.62:.5),g.r*.3)})},i}function my(e,t,n,{world:i,caught:r}){let s=Tn(10),o=new Map,a=null,l=0,c=[],h=null,u=()=>1,d=0;function f(m){let M=h.currentTime,y=h.createOscillator(),v=h.createGain(),T=h.createStereoPanner(),w=Math.hypot(m.x-t.x,m.z-t.z),S=70+60*Math.random(),C=.3*u()/(1+(w/4)**2);C<.002||(T.pan.value=.8*((m.x-t.x)*Math.cos(t.yaw)-(m.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,w),y.frequency.setValueAtTime(S,M),y.frequency.exponentialRampToValueAtTime(S*2.6,M+.13),v.gain.setValueAtTime(0,M),v.gain.linearRampToValueAtTime(C,M+.02),v.gain.exponentialRampToValueAtTime(1e-4,M+.17),y.connect(v).connect(T).connect(h.destination),y.start(M),y.stop(M+.2))}let p=document.createElement("div");p.id="got",p.innerHTML="<i></i><i></i>",document.body.append(p);function x(){if(h?.state!=="running")return;let m=h.currentTime,M=h.createOscillator(),y=h.createGain();M.frequency.setValueAtTime(52,m),M.frequency.exponentialRampToValueAtTime(210,m+.16),M.frequency.exponentialRampToValueAtTime(45,m+.5),y.gain.setValueAtTime(0,m),y.gain.linearRampToValueAtTime(.75*u(),m+.03),y.gain.exponentialRampToValueAtTime(1e-4,m+.62),M.connect(y).connect(h.destination),M.start(m),M.stop(m+.65)}let g=null;return{start(m){m||(a=cy({seed:Date.now()>>>0}))},listen(m,M){h=m,u=M},got(m=[]){let M=m.at(-1)?.n??0,y=g!==null&&M>g?m.at(-1):null;return g=Math.max(g??0,M),y?(x(),y.how==="pounce"&&(p.className="",p.offsetWidth,p.className=y.eyes),y.how):null},update(m,M=performance.now()){s.feed(m||[],M)},get stamp(){return l},get list(){return c},lurking:()=>a?.list??[],hunger:()=>jd(c,t),draw(m,M,y=0){if(a){let{flames:T,time:w,...S}=i();r(dy(a,{...t,look:y},T,m,w,S)),s.feed(py(a),performance.now()-a.left*1e3)}let v=new Set;c=s.list();for(let T of c){v.add(T.id);let w=o.get(T.id),S=!w;S&&(w=nA(T),o.set(T.id,w),e.add(w));let C=!S&&Jd({...t,look:y},w.position);(S||!C||Math.hypot(T.x-w.position.x,T.z-w.position.z)>1.5)&&w.position.set(T.x,n(T.x,T.z),T.z),w.rotation.y=T.yaw,w.pose(T,M,C)}for(let[T,w]of o)v.has(T)||(e.remove(w),o.delete(T));if(h?.state==="running"&&o.size&&M>d){d=M+1.2+4*Math.random();let T=[...o.values()];f(T[Math.floor(Math.random()*T.length)].position)}l=o.size?Math.floor(M*12):0}}}var iA=150,rA=82,tp=(e,t,n,i,r)=>Wr(e).some(s=>{let o=Do(t.get(s.id),r);return o>0&&Math.hypot(s.x-n,s.z-i)<Math.max(3,o*.6)});function sA({ground:e,wet:t,night:n=0,fire:i,roof:r,torch:s}){let o=(l,c)=>l+(c-l)*n;if(t)return-o(.28,.5);if(i)return 2.2;let a=e>iA?o(.12,.3):e>rA?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function gy(e,t,n){let i=e.warmth??100;return e.hardy?(e.warmth=100,""):(e.warmth=Math.max(0,Math.min(100,i+sA(n)*t)),e.warmth<=0?"frozen":i>20&&e.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&e.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}var au=100,xy=8;function oA(e){return[[e.air<=0,12,"You ran out of air","You need air!"],[!e.hardy&&e.warmth<=0,3,"You got too cold","The cold is hurting you \xB7 Find a fire"],[e.cooties>=Uo,3,"Too many cooties","The cooties are hurting you \xB7 Run for the water"],[e.thirst<=0,2,"You had nothing to drink","You\u2019re parched, and it hurts \xB7 Find water"],[e.hunger<=0,1.2,"You had nothing to eat","You\u2019re starving, and it hurts \xB7 Find food"]].filter(([t])=>t)}function lu(e,t,n){return t>0?(e.health=Math.max(0,(e.health??au)-t),e.sore=xy,e.hurtBy=n,e.health<=0):!1}var yy=e=>Math.max(0,(e-15)*7);function vy(e,t,{fire:n=!1,roof:i=!1}={}){let r=e.health??au,s=oA(e);if(e.health=r,e.sore=Math.max(0,(e.sore||0)-t),s.length?(e.health=Math.max(0,r-s.reduce((a,[,l])=>a+l,0)*t),e.sore=xy):!e.sore&&e.thirst>20&&e.hunger>20&&(e.health=Math.min(au,r+(n?2:i?1.2:.6)*t)),e.health<=0)return{died:s[0]?.[2]??e.hurtBy??"You were badly hurt"};if(r>25&&e.health<=25)return{say:"You\u2019re badly hurt \xB7 Get somewhere safe"};let o=e.trouble;return e.trouble=s[0]?.[2]??"",s.length&&e.trouble!==o?{say:s[0][3]}:{}}var My=()=>({health:au,thirst:100,hunger:100,warmth:100,cooties:0,washed:0,sore:0,trouble:"",flask:0,sit:null});function _y(e,t,n,i=!1){let r=[];if(i)return{says:r,died:""};e.light==="torch"&&(e.lightUntil-=hy(n.thieves,e,t));let s=fy(e,t,n.wet);s&&r.push([s,3]);let o=gy(e,t,{...n,torch:e.light==="torch"});o&&o!=="frozen"&&r.push([o,4]);let{say:a,died:l}=vy(e,t,n);return a&&r.push([a,4]),{says:r,died:l||""}}var wy=18e6/24e3,lA=460,cA=600,ep=520,np=1500,hA=.1,uA=.3,pe=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),hu=(e,t)=>Math.atan2(-e,-t),by=(e,t=3e3)=>{let n=new Map;return(i,r)=>{let s=i+","+r;return n.has(s)||(n.size>=t&&n.clear(),n.set(s,e(i,r))),n.get(s)}},Sy=(e,t)=>Math.hypot(Y(e+3,t)-Y(e-3,t),Y(e,t+3)-Y(e,t-3))/6;function uu(e,t,n,i,r,s){let o=null,a=0;for(let l=0;l<r;l++){let c=_t(l+i,17)*Math.PI*2,h=Math.sqrt(_t(l+i,29))*n,u={x:e+Math.sin(c)*h,z:t+Math.cos(c)*h},d=s(u.x,u.z);d>a&&([o,a]=[u,d])}return o}var fA=(e,t)=>{let n=Y(e,t);return n>1.5&&n<125&&Sy(e,t)<.35?1.6-en(e,t):-1},Ty=(e,t)=>{let n=Y(e,t);return n>2&&n<112&&Sy(e,t)<.5&&en(e,t)>.52?en(e,t):-1},Ay=(e,t)=>{let n=Math.ceil(pe(e,t)/12);for(let i=0;i<=n;i++)if(Y(e.x+(t.x-e.x)*i/n,e.z+(t.z-e.z)*i/n)<.05)return!1;return!0};function dA(e,t,n){for(let i=10;i<=n;i+=10)for(let r=0,s=Math.ceil(i/2.5);r<s;r++){let o=r/s*Math.PI*2,a={x:e+Math.sin(o)*i,z:t+Math.cos(o)*i},l=Y(a.x,a.z);if(l>.05&&l<.7&&Ay({x:e,z:t},a))return a}return null}var pA=by((e,t)=>{if(_t(e*73+5,t*131+9)>uA)return null;let n=(e+.25+.5*_t(e,t*7+1))*ep,i=(t+.25+.5*_t(e*7+1,t))*ep,r=e*7349+t*9151|0;if(Math.hypot(n,i)<520)return null;let s=uu(n,i,170,r,26,fA);if(!s)return null;let o=uu(s.x,s.z,230,r+400,30,(l,c)=>Ay(s,{x:l,z:c})?Ty(l,c):-1),a=o&&dA(s.x,s.z,340);return a?{key:`elk:${e},${t}`,kind:"elk",salt:r,graze:s,bed:o,drink:a,early:(_t(r,41)-.5)*4,gut:.8+.5*_t(r,43),count:6+Math.floor(_t(r,3)*8)}:null}),mA=by((e,t)=>{if(_t(e*211+3,t*97+21)>.8)return null;let n=(e+.3+.4*_t(e,t*5+2))*np,i=(t+.3+.4*_t(e*5+2,t))*np,r=e*6131+t*3571+77|0;if(Math.hypot(n,i)<1e3)return null;let s=uu(n,i,260,r,30,Ty);if(!s)return null;let o=[];for(let a=0;a<6;a++){let l=a/6*Math.PI*2+_t(r,a),c=330+260*_t(r,a+9),h=uu(s.x+Math.sin(l)*c,s.z+Math.cos(l)*c,90,r+50*a,14,(u,d)=>Y(u,d)>1.5&&Y(u,d)<170?1+_t(u|0,d|0):-1);h&&o.push(h)}return o.length>2?{key:`wolf:${e},${t}`,kind:"wolf",salt:r,den:s,round:o,early:(_t(r,41)-.5)*3,gut:.8+.5*_t(r,43),count:3+Math.floor(_t(r,3)*3)}:null}),Xr=(e,t,n)=>t<n?e>=t&&e<n:e>=t||e<n;function gA(e,t){let n=(t+e.home.early+24)%24;if(e.home.kind==="wolf")return e.hunger<28||e.tired>30&&Xr(n,9,17)&&e.hunger<80||e.tired>92?"rest":"roam";let i={graze:e.hunger+(Xr(n,4.5,9)||Xr(n,16,20)?24:0),drink:e.thirst*1.15+(Xr(n,18,20.5)||Xr(n,5,6.5)?12:0),rest:e.tired+(Xr(n,10.5,15)?26:0)+(Xr(n,21,4)?34:0)};return e.doing&&(i[e.doing]+=16),Object.entries(i).sort((r,s)=>s[1]-r[1])[0][0]}var xA=e=>e.home.kind==="wolf"?e.doing==="rest"?e.home.den:e.home.round[e.leg%e.home.round.length]:{graze:e.home.graze,drink:e.home.drink,rest:e.home.bed}[e.doing],yA=e=>e.home.kind==="wolf"?1.9:1.15;function ip(e,t,n){let i=gA(e,n);i!==e.doing&&(e.doing=i);let r=xA(e),s=pe(e,r),o=Math.min(s,yA(e)*t*wy);s>.01&&(e.x+=(r.x-e.x)/s*o,e.z+=(r.z-e.z)/s*o),e.there=s-o<4;let a=e.home.kind==="wolf",l=e.there?e.doing:"walk";a?(e.there&&e.doing==="roam"&&e.leg++,e.hunger+=3*e.home.gut*t,e.tired+=(l==="rest"?-13:4.5)*t,e.asleep&&e.hunger>62&&_t(e.home.salt+Math.floor(e.total*10),5)<.02&&(e.hunger=4)):(e.hunger+=(l==="graze"?-15:6.5*e.home.gut)*t,e.thirst+=(l==="drink"?-260:l==="walk"?8:5.5)*t,e.tired+=(l==="rest"?-14:6)*t);for(let c of["hunger","thirst","tired"])e[c]=It(e[c],0,100);e.total+=t}var Ey=({day:e,hour:t})=>e*24+t;function vA(e,t){let n=Ey(t),i=(Math.floor(n/24)-1)*24,r=e.salt+i,s=e.graze??e.den,o={home:e,asleep:!0,x:s.x,z:s.z,total:i,leg:Math.floor(_t(r,1)*6),hunger:_t(r,2)*60,thirst:_t(r,3)*50,tired:_t(r,4)*50,doing:null,there:!1};return Cy(o,n),o}function Cy(e,t){for(;e.total<t-1e-6;)ip(e,Math.min(hA,t-e.total),e.total%24)}var Ry=({seed:e=1}={})=>({seed:e,groups:new Map,next:1,left:0,bites:[],times:0,scent:0,resting:new Map}),Rs=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296);function MA(e,t){if(t.asleep=!1,t.members){for(let n of t.members)Object.assign(n,fu(t,n),{pace:0,mood:"calm",stamina:100,yaw:Rs(e)*6.28});return}t.members=Array.from({length:t.home.count},(n,i)=>{let r=t.home.kind==="wolf",s=r?"wolf":i===0?"bull":i>t.home.count-3?"calf":"cow",o={id:1e5+e.next++,kind:s,n:i,a:i*2.4+_t(t.home.salt,i),r:(r?2.2:3.4)*Math.sqrt(i+.6),hp:100,stamina:100,old:!r&&i===1,pace:0,mood:"calm",yaw:Rs(e)*6.28,size:.92+.16*_t(t.home.salt+i,8),rest:0};return Object.assign(o,fu(t,o))})}var fu=(e,t)=>({x:e.x+Math.sin(t.a)*t.r,z:e.z+Math.cos(t.a)*t.r});function _A(e,t){for(let[n,i,r]of[[ep,pA,520],[np,mA,1100]])for(let s=Math.floor((e.x-r)/n);s<=Math.floor((e.x+r)/n);s++)for(let o=Math.floor((e.z-r)/n);o<=Math.floor((e.z+r)/n);o++){let a=i(s,o);a&&t.set(a.key,a)}}function Cs(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return void(e.pace=0);let l=Math.min(a,n*i),c=e.snag>0?e.lean:0;e.snag=Math.max(0,(e.snag||0)-i);for(let h of[c,0,.7,-.7,1.4,-1.4,2.2,-2.2]){let u=Math.atan2(s,o)+h*(e.n%2?1:-1),d=Math.sin(u)*l,f=Math.cos(u)*l;if(Y(e.x+d,e.z+f)<(e.mood==="leaving"?-.8:.02))continue;let p={x:e.x,z:e.z};An(e,d,f,r);let x=pe(e,p);if(x<l*.35&&h!==-2.2){Object.assign(e,p);continue}h&&h!==c&&Object.assign(e,{snag:.8,lean:h}),e.pace=x/i,x>.02&&(e.yaw=hu(e.x-p.x,e.z-p.z));return}e.pace=0}var hl=e=>({x:e.reduce((t,n)=>t+n.x,0)/e.length,z:e.reduce((t,n)=>t+n.z,0)/e.length}),wA=e=>e.under?0:e.seated?13:e.crouch>.5?17:e.pace>5?62:e.pace>.3?40:30;function bA(e,t,n,i,r,s,o,a){let l=hl(t.members),c=null,h=1/0,u=null,d=(f,p)=>{let x=1/0;for(let g of t.members)x=Math.min(x,pe(g,f));x<p&&x<h?[c,h]=[f,x]:x<p*1.8&&Eo(l.x,l.z,f.x,f.z)&&(u=f)};t.ran=t.flee?(t.ran||0)+r:Math.max(0,(t.ran||0)-r*.5);for(let f of n)d(f,wA(f)*(t.ran>14&&!(f.pace>.3)?.3:1));for(let f of i)d(f,f.hunting?62:20);if(c&&(t.flee={from:{x:c.x,z:c.z},left:5}),t.flee){t.flee.left-=r;let f=Math.atan2(l.x-t.flee.from.x,l.z-t.flee.from.z);for(let p of t.members){let x=Math.atan2(p.x-t.flee.from.x,p.z-t.flee.from.z),g=pe(p,t.flee.from)<48,m=g?x:f+.45*Math.sin(x-f),M=g?0:.5,y=(p.stamina>20?11:p.stamina>2?8:5)*(p.kind==="calf"?.94:p.old?.93:1)*(.7+.3*(p.hp/100));p.stamina=Math.max(0,p.stamina-3.4*r),p.mood="leaving",p.lying=!1,Cs(p,{x:p.x+Math.sin(m)*30+(l.x-p.x)*M,z:p.z+Math.cos(m)*30+(l.z-p.z)*M},y,r,a)}Object.assign(t,hl(t.members)),t.tired=Math.min(100,t.tired+.4*r),t.thirst=Math.min(100,t.thirst+.3*r),t.flee.left<=0&&(t.flee=null),t.total+=s;return}u?t.total+=s:ip(t,s,o);for(let f of t.members){f.stamina=Math.min(100,f.stamina+3*r),f.hp=Math.min(100,f.hp+.05*r);let p=fu(t,f),x=pe(f,p);if(u){f.pace=0,f.mood="watching",f.yaw=hu(u.x-f.x,u.z-f.z);continue}t.there&&t.doing==="graze"&&(f.rest-=r)<0&&(f.rest=6+Rs(e)*16,f.a+=(Rs(e)-.5)*.9,f.r=It(f.r+(Rs(e)-.5)*4,1.5,17)),x>(t.there?1.2:3)?(Cs(f,p,t.there?1:Math.min(3.2,1.25+x*.12),r,a),f.lying=!1,f.mood="walking"):(f.pace=0,f.lying=t.there&&t.doing==="rest"&&f.n%6!==5,f.mood=t.there?t.doing==="drink"?"drinking":t.doing==="graze"||f.lying?"grazing":"alert":"walking")}}var cu=e=>!e.gentle&&!e.safe&&!e.under&&!e.swimming;function SA(e,t,n,i,r,s,o,a){let l=hl(t.members),c=Xr(o,19.5,5);t.weary=Math.max(0,(t.weary||0)-r);for(let f of t.members)f.hp=Math.min(100,f.hp+.1*r);if(t.spooked>0){t.spooked-=r,t.hunt=null;let f=Math.atan2(l.x-t.fled.x,l.z-t.fled.z);for(let p of t.members)p.mood="uneasy",p.lying=!1,pe(p,t.fled)<150?Cs(p,{x:p.x+Math.sin(f+(p.n-1)*.2)*30,z:p.z+Math.cos(f+(p.n-1)*.2)*30},10,r,a):p.pace=0;Object.assign(t,hl(t.members)),t.total+=s;return}let h=n.filter(f=>!f.under&&pe(f,l)<130).sort((f,p)=>pe(f,l)-pe(p,l)),u=h.find(f=>cu(f)&&pe(f,l)<85);if(t.hunt?.who&&!n.some(f=>f.id===t.hunt.who&&pe(f,l)<140&&cu(f))&&(t.hunt=null),t.hunt?.elk&&(t.hunt.elk.hp<=0||pe(t.hunt.elk,l)>190||n.some(f=>pe(f,t.hunt.elk)<55))&&(t.hunt=null),t.hunt&&(t.hunt.left-=r)<0&&(t.hunt=null,t.weary=100),!t.hunt&&!t.weary){let f=c?52:74;if(u&&t.hunger>f)t.hunt={who:u.id,left:80,lunge:9};else if(t.hunger>48){let p=null,x=150;for(let g of i)for(let m of g.members){let M=pe(m,l)+m.hp*.25+m.stamina*.2-(m.kind==="calf"||m.old?12:0);M<x&&!n.some(y=>pe(y,m)<70)&&([p,x]=[m,M])}p&&(t.hunt={elk:p,left:48})}}if(t.hunt){let f=t.hunt.who&&n.find(x=>x.id===t.hunt.who),p=f||t.hunt.elk;if(f){let x=n.filter(m=>m!==f&&pe(m,f)<14).length,g=f.light==="torch"?9:6.5;if(t.hunt.lunge-=r/(1+x*.8),t.hunt.lunge<=0&&f.light!=="torch"&&!t.members.some(m=>m.lunging)){let m=t.members.reduce((M,y)=>pe(M,f)<pe(y,f)?M:y);pe(m,f)<14&&(m.lunging=2.4),t.hunt.lunge=3.6+Rs(e)*2.6}for(let m of t.members){if(m.mood="uneasy",m.lying=!1,m.lunging>0){m.lunging-=r,Cs(m,f,12,r,a),pe(m,f)<1.5&&(e.bites.push({n:++e.times,who:f.id,amount:13,left:8}),m.lunging=0),m.lunging<=0&&(m.lunging=0);continue}let M=m.a+(t.hunt.turn=(t.hunt.turn||0)+r*.02),y={x:f.x+Math.sin(M)*g,z:f.z+Math.cos(M)*g},v=pe(m,y);v>.8?Cs(m,y,v>12?11:v>4?8:3,r,a):(m.pace=0,m.yaw=hu(f.x-m.x,f.z-m.z))}}else for(let x of t.members){x.lying=!1,x.mood="alert",x.stamina=Math.max(0,x.stamina-2*r);let g={x:p.x+Math.sin(x.a)*1.2,z:p.z+Math.cos(x.a)*1.2};if(Cs(x,g,x.stamina>5?9.15:5,r,a),(x.rest-=r)<0&&pe(x,p)<2){if(x.rest=1.2,p.kind==="calf"&&i.flatMap(M=>M.members).find(M=>M.kind==="cow"&&pe(M,p)<10)&&Rs(e)<.62){x.rest=5,x.stamina=Math.max(0,x.stamina-35);continue}p.hp-=24,p.stamina=Math.max(0,p.stamina-15),p.hp<=0&&(t.hunger=3,t.fed={x:p.x,z:p.z,left:90})}}Object.assign(t,hl(t.members)),t.total+=s,t.hunger=Math.min(100,t.hunger+3*s);return}for(let f of t.members)f.lunging=0,f.stamina=Math.min(100,f.stamina+4*r);if(t.fed&&(t.fed.left-=r)>0)t.total+=s;else if(h.some(cu)&&t.hunger>34&&!t.weary){let f=h.find(cu),p=pe(t,f),x=38;if(t.fed=null,t.following=f.id,Math.abs(p-x)>5){let g=Math.min(Math.abs(p-x),(p>60?6:3)*r)*Math.sign(x-p);t.x+=(t.x-f.x)/(p||1)*g,t.z+=(t.z-f.z)/(p||1)*g}t.there=!1,t.total+=s,t.hunger=Math.min(100,t.hunger+3*s)}else t.fed=t.following=null,ip(t,s,o);let d=t.fed||t.there&&t.doing==="rest";for(let f of t.members){let p=fu(t,f),x=pe(f,p);if(x>1.5)Cs(f,p,Math.min(9,2+x*.35),r,a),f.lying=!1,f.mood="calm";else{f.pace=0,f.lying=!!d,f.mood=d?"lying down":t.following?"alert":"calm";let g=t.following&&h.find(m=>m.id===t.following);g&&(f.yaw=hu(g.x-f.x,g.z-f.z))}}}function Iy(e,t,n,i,{walls:r=[]}={}){e.left+=Math.min(n,2);for(let s of e.bites)s.left-=n;if(e.bites=e.bites.filter(s=>s.left>0),e.scent-=n,e.scent<=0){e.scent=1.5;let s=Ey(i),o=new Map;for(let a of t)_A(a,o);for(let[a,l]of o){let c=e.groups.get(a);c&&!c.asleep||(!c||s-c.total>24||s<c.total?c={...vA(l,i),members:c?.members}:Cy(c,s),t.some(h=>pe(h,c)<lA)?(e.groups.set(a,c),MA(e,c)):c.members&&e.groups.set(a,c))}for(let a of e.groups.values())!a.asleep&&!t.some(l=>pe(l,a)<cA)&&Object.assign(a,{asleep:!0,hunt:null,flee:null,spooked:0,fed:null,total:s});if(e.groups.size>300)for(let[a,l]of e.groups)l.asleep&&e.groups.delete(a)}for(;e.left>=.25;){e.left-=.25;let s=.25/wy,o=[...e.groups.values()].filter(h=>!h.asleep&&h.members.length),a=o.filter(h=>h.home.kind==="wolf"),l=o.filter(h=>h.home.kind==="elk"),c=a.flatMap(h=>h.members.map(u=>({x:u.x,z:u.z,hunting:!!h.hunt?.elk})));for(let h of l)bA(e,h,t,c,.25,s,i.hour,r);for(let h of a)SA(e,h,t,l,.25,s,i.hour,r);for(let h of l)h.members=h.members.filter(u=>u.hp>0)}}var TA=11;function Py(e,t){let n=0;for(let i of e.groups.values()){if(i.asleep||i.home.kind!=="wolf")continue;let r=i.members.filter(s=>{let o=pe(s,t),a=Math.atan2(-(s.x-t.x),-(s.z-t.z))-t.yaw;return o<TA&&(o<1.5||Math.cos(a)>.75)});r.length&&(n+=r.length,Object.assign(i,{spooked:110,fled:{x:t.x,z:t.z},hunt:null,weary:330}))}return n}var cl=e=>Math.round(e*100)/100,zy=(e,t)=>e.bites.filter(n=>n.who===t).map(({n,amount:i})=>({n,amount:i})),Dy=e=>[...e.groups.values()].filter(t=>!t.asleep).flatMap(t=>t.members.map(n=>({g:t,m:n}))),Ly=(e,t,n=520)=>Dy(e).filter(({m:i})=>pe(i,t)<n).map(({m:i})=>({id:i.id,kind:i.kind,x:cl(i.x),z:cl(i.z),y:0,yaw:cl(i.yaw),pace:cl(i.pace),mood:i.mood,size:cl(i.size),...i.lying&&{lying:!0}})),ky=e=>Dy(e).filter(({m:t})=>t.kind==="wolf").map(({g:t,m:n})=>({x:n.x,z:n.z,threat:t.spooked>0?"leaving":t.hunt?.who?"hunting":n.lying?"resting":"about"}));var Uy=9398855,rp=13481361,du=3877408,pu=15327179,sr=13218959,AA=new te({vertexColors:!0,roughness:.92});function sp(e,t){let n=new bt(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)n.toArray(r,s*3);return e.setAttribute("color",new xe(r,3)),e}var Vn=(e,t,n,i,r,s,o)=>sp(new He(1,14,10),e).scale(r,s,o).translate(t,n,i),Ny=(e,t,n,i,r,s)=>sp(new He(1,10,8),e).scale(n,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function Gn(e,t,n,i,r=i){let s=new O(...t),o=new O(...n),a=o.clone().sub(s),l=sp(new re(r,i,a.length(),7),e);return l.applyQuaternion(new kn().setFromUnitVectors(new O(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function mu(e,t){let n=new vt(jn(t),AA);n.layers.set(1),e.add(n)}function gu({kind:e,mark:t,elk:n}){let i=n?11111011:Uy,r=n?4928292:Uy,s=new wt,o=new wt;s.add(o);let a=[Vn(i,0,.88,.02,.2,.225,.5),Vn(r,0,.92,-.32,.175,.23,.24),Vn(i,0,.91,.36,.195,.23,.23),Vn(rp,0,.77,.02,.15,.13,.4),Vn(pu,0,.93,.51,.115,.15,.09)];if(t&&a.push(Vn(pu,.158,.99,-.3,.03,.055,.045)),e==="fawn")for(let g=0;g<14;g++)a.push(Vn(pu,(g%2?1:-1)*.183,.92+.05*Math.sin(g*2.1),-.28+.045*g,.022,.022,.024));mu(o,a);let l=new wt;l.position.set(0,1.02,.55),o.add(l),mu(l,[Gn(pu,[0,0,0],[0,-.13,.03],.022),Vn(du,0,-.17,.035,.024,.045,.024)]);let c=new wt;c.position.set(0,1,-.42),o.add(c);let h=[Gn(r,[0,-.08,.06],[0,.42,-.2],n?.15:.125,n?.09:.075),Vn(r,0,.48,-.26,.082,.092,.125),Vn(rp,0,.44,-.39,.052,.054,.1),Vn(du,0,.45,-.482,.033,.028,.022)];for(let g of[-1,1])h.push(Vn(du,g*.073,.5,-.31,.014,.018,.02),Ny(i,g,.046,.125,.02,-.19),Ny(rp,g,.03,.095,.014,-.203)),e==="buck"&&h.push(Gn(sr,[g*.045,.55,-.22],[g*.2,.78,-.17],.017,.014),Gn(sr,[g*.2,.78,-.17],[g*.18,.99,-.26],.014,.006),Gn(sr,[g*.2,.78,-.17],[g*.33,.95,-.1],.014,.01),Gn(sr,[g*.33,.95,-.1],[g*.32,1.08,-.2],.01,.005),Gn(sr,[g*.33,.95,-.1],[g*.42,1.06,-.02],.01,.005)),e==="buck"&&n&&h.push(Gn(sr,[g*.33,.95,-.1],[g*.4,1.2,.14],.016,.01),Gn(sr,[g*.4,1.2,.14],[g*.34,1.42,.12],.01,.004),Gn(sr,[g*.4,1.2,.14],[g*.46,1.34,.34],.01,.004),Gn(sr,[g*.12,.66,-.2],[g*.15,.8,-.42],.012,.004));mu(c,h);let u=new he;u.name="nose",u.position.set(0,.45,-.482),c.add(u);let d=[];for(let[g,m]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let M=new wt,y=m>0?1:0;M.position.set(g,.82,m),o.add(M),mu(M,[Gn(n?r:i,[0,.06,0],[0,-.38,y*.07],y?.085:.062,.032),Gn(i,[0,-.38,y*.07],[0,-.76,y*.02],.03,.02),Vn(du,0,-.785,y*.02-.012,.029,.035,.042)]),d.push(M)}s.scale.setScalar((e==="fawn"?.58:e==="buck"?1.12:1)*(n?1.42:1));let f=0,p=0,x=null;return s.pose=(g,m,M)=>{let y=g.pace||0,v=g.mood==="leaving"&&y>3;p+=m*(v?9:y*5.2),x=x===null?g.lying?1:0:x+((g.lying?1:0)-x)*(1-Math.exp(-m*1.6));let T=!g.lying&&(g.mood==="drinking"||g.mood==="grazing"&&y<.1),w=T&&Math.sin(M*.37+g.id*2.3)>.86,S=T&&!w?-2.05+.05*Math.sin(M*5+g.id):v?-.12:g.mood==="watching"||g.mood==="alert"?.12:-.35;f+=(S-f)*(1-Math.exp(-m*3.2)),c.rotation.x=f;let C=Math.max(0,Math.min(1,(-f-.5)/1.5)),b=g.mood==="drinking"?.33:.27;if(c.position.set(0,1-b*C,-.42-.07*C),g.lying&&g.mood==="grazing"&&(c.rotation.x+=.02*Math.sin(M*7+g.id)*(Math.sin(M*.5+g.id)>-.7?1:0)),l.rotation.x=v?-1.5:.18*Math.max(0,Math.sin(M*2.7+g.id*4))**12,v){let _=Math.abs(Math.sin(p/2));x=0,d.forEach(E=>E.scale.y=1),o.position.y=.52*_,o.rotation.x=.13*Math.cos(p),d.forEach((E,R)=>E.rotation.x=(R<2?1:-1)*.32*_)}else{o.position.y=0,o.rotation.x=0;let _=Math.min(1,y)*.34;if(d.forEach((E,R)=>E.rotation.x=_*Math.sin(p+[0,Math.PI,Math.PI*1.5,Math.PI/2][R])),x>.001){let E=Math.min(1,x*1.5),R=Math.max(0,x*1.5-.5);o.position.y=-.31*(E+R),o.rotation.x=-.35*(E-R),d.forEach((z,U)=>{let P=U<2?E:R;z.rotation.x+=(U<2?-1.35:1.35)*P,z.scale.y=1-.55*P})}else d.forEach(E=>E.scale.y=1)}},s}var EA={bull:"buck",cow:"doe",calf:"fawn"};function Fy(e,t,{walls:n,time:i,safe:r}){let s=Tn(16),o=new Map,a=[],l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),h=c.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"#ffffffff"),h.addColorStop(.45,"#ffffff66"),h.addColorStop(1,"#ffffff00"),c.fillStyle=h,c.fillRect(0,0,64,64);let u=new di(l),d=null,f=[],p=null,x=null,g=()=>0,m=0,M=null,y=0,v=!1;function T(S){let C=g()/(1+(S/6)**2);if(!x||x.state!=="running"||C<.002)return;let b=x.currentTime,_=x.createOscillator(),E=x.createOscillator(),R=x.createGain(),z=x.createBiquadFilter(),U=x.createGain(),P=1.3+Math.random()*.9;_.type="sawtooth",_.frequency.setValueAtTime(62+Math.random()*14,b),_.frequency.linearRampToValueAtTime(48,b+P),E.frequency.value=23+Math.random()*6,R.gain.value=26,E.connect(R).connect(_.frequency),z.type="lowpass",z.frequency.value=420,U.gain.setValueAtTime(1e-4,b),U.gain.exponentialRampToValueAtTime(.5*C,b+.25),U.gain.exponentialRampToValueAtTime(1e-4,b+P),_.connect(z).connect(U).connect(x.destination);for(let F of[_,E])F.start(b),F.stop(b+P)}let w=S=>{let C=S.kind==="wolf"?Gh(S.id):gu({kind:EA[S.kind],elk:!0});return C.scale.multiplyScalar((S.kind==="wolf"?2.3:1)*(S.size||1)),S.kind==="wolf"&&C.scale.multiply(new O(.82,1.1,1.08)),C.position.set(S.x,Y(S.x,S.z),S.z),C.rotation.y=S.yaw,e.add(C),C};return{get hunting(){return v},get stamp(){return y},wolves:()=>d?ky(d):[],start(S){S||(d=Ry({seed:Date.now()>>>0}))},listen(S,C){x=S,g=C},update(S,C,b){d||(s.feed(S||[],b),f=C||[])},bitten(){let S=f.at(-1)?.n??0,C=p===null?[]:f.filter(b=>b.n>p);return p=Math.max(p??0,S),C.reduce((b,_)=>b+_.amount,0)},spray(){let S=new wt;for(let C=0;C<34;C++){let b=new bn(new Li({map:u,color:C%3?14256718:15773818,transparent:!0,opacity:.4,depthWrite:!1}));b.userData={out:1.2+C*.28,side:(Math.random()-.5)*(.3+C*.17),up:(Math.random()-.35)*(.3+C*.05),big:.5+C*.06},S.add(b)}return S.position.set(t.x,(t.y??Y(t.x,t.z))+1.2,t.z),S.rotation.y=t.yaw,S.userData.age=0,e.add(S),a.push(S),d?Py(d,t):0},draw(S,C){if(d){let R=M&&S>0?Math.hypot(t.x-M.x,t.z-M.z)/S:0;M={x:t.x,z:t.z},Iy(d,[{id:"me",x:t.x,z:t.z,under:t.under,swimming:t.swimming,seated:Number.isFinite(t.sit),crouch:t.crouch,pace:R,gentle:t.gentle,light:t.light,safe:r()}],S,i(),{walls:n()}),s.feed(Ly(d,t),performance.now()-d.left*1e3),f=zy(d,"me")}let b=new Set,_=1/0,E=!1;for(let R of s.list()){b.add(R.id);let z=o.get(R.id);z||o.set(R.id,z=w(R)),z.position.set(R.x,Y(R.x,R.z),R.z);let U=Math.atan2(Math.sin(R.yaw-z.rotation.y),Math.cos(R.yaw-z.rotation.y));z.rotation.y+=It(U,-1.4,1.4)*(1-Math.exp(-S*6));let P=Math.hypot(R.x-t.x,R.z-t.z);z.visible=P<480,E||=z.visible,R.kind==="wolf"&&R.mood==="uneasy"&&(_=Math.min(_,P)),z.visible&&z.pose({...R,id:R.id%97},S,C)}for(let[R,z]of o)b.has(R)||(e.remove(z),z.traverse(U=>U.geometry?.dispose()),o.delete(R));y=a.length?"puff"+Math.floor(C*12):E?Math.floor(C*4):0,v=_<60,_<22&&C>m&&(m=C+1.6+Math.random()*2,T(_));for(let R of[...a]){let z=R.userData.age+=S,U=Math.min(1,z/.5);for(let P of R.children){let F=P.userData;P.position.set(F.side*U,F.up*U,-F.out*U),P.scale.setScalar(F.big*(.4+U+z*.5)),P.material.opacity=.4*Math.max(0,1-z/2.6)}if(!(z<2.6)){e.remove(R);for(let P of R.children)P.material.dispose();a.splice(a.indexOf(R),1)}}}}}function Oy(e){let t=e.spray??5;return e.under||t<1?"":(e.spray=t-1,t-1?`Bear spray \xB7 ${t-1} left`:"That was the last of your spray \xB7 Orange supply boxes have more")}var By="Your spray is empty \xB7 Orange supply boxes have more";var CA={wood:'<path d="M6 22 34 10a7 7 0 0 1 6 13L13 36a7 7 0 0 1-7-14Z" fill="#8a5a34"/><ellipse cx="10" cy="29" rx="5.5" ry="7.2" transform="rotate(-24 10 29)" fill="#d9b27a"/><ellipse cx="10" cy="29" rx="2.6" ry="3.6" transform="rotate(-24 10 29)" fill="none" stroke="#a87c48"/>',stone:'<path d="M6 30 11 17 22 10 35 15 41 28 34 37 14 38Z" fill="#8f938f"/><path d="M11 17 22 10 35 15 24 21Z" fill="#b4b8b2"/><path d="M24 21 35 15 41 28 34 37Z" fill="#767b78"/>',flask:'<path d="M19 6h10v6c6 2 9 7 9 14v11a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V26c0-7 3-12 9-14Z" fill="#4f7f86"/><path d="M18 5h12v5H18Z" fill="#2c4146"/><path d="M14 27h20v9H14Z" fill="#a6e4ff"/>',spray:'<path d="M16 16h16v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#d9542b"/><path d="M18 10h12v6H18Z" fill="#2b2b2b"/><path d="M30 6v6H20V8Z" fill="#444"/><path d="M16 25h16v8H16Z" fill="#ffe5af"/>',glass:'<path d="M8 40 13 12h9l2 28ZM40 40 35 12h-9l-2 28Z" fill="#3b4247"/><path d="M20 18h8v8h-8Z" fill="#22282b"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#8fc7d8"/><ellipse cx="32" cy="40" rx="8" ry="4" fill="#8fc7d8"/>',flashlight:'<path d="M6 18h20l8-6v24l-8-6H6Z" fill="#53585c"/><path d="M34 12h5v24h-5Z" fill="#ffe59a"/><path d="M13 16h7v3h-7Z" fill="#c5413a"/>',torch:'<path d="m21 20 6 0-1 24h-4Z" fill="#7a5232"/><path d="M24 3c2 6 9 8 8 15a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-3 2-7 1-11Z" fill="#ff9a38"/>'};function Vy(e,t,n,i){return[{kind:"flask",name:"Canteen",count:`${t.flask}/${n}`,note:"F to drink"},i&&{kind:"spray",name:"Bear spray",count:`${t.spray}/${i}`,note:"R to spray"},{kind:"flashlight",name:"Flashlight",count:"",note:"L to switch on"},t.light==="torch"&&{kind:"torch",name:"Torch",count:"",note:"Burning"},{kind:"glass",name:"Binoculars",count:"",note:"Hold Z"},e.wood>0&&{kind:"wood",name:"Wood",count:e.wood,note:"From firs"},e.stone>0&&{kind:"stone",name:"Stone",count:e.stone,note:"From the ground"}].filter(Boolean)}function Gy(e,t){e.replaceChildren(...Array.from({length:18},(n,i)=>{let r=document.createElement("div"),s=t[i];if(!s)return r;r.className="held",r.title=s.name+" \xB7 "+s.note,r.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${CA[s.kind]}</svg>`;let o=document.createElement("small"),a=document.createElement("b");return o.textContent=s.name,a.textContent=s.count,r.append(o,a),r}))}var fn=new Set,RA=(e,t)=>Math.round(e*100)+","+Math.round(t*100);function op(e,t,n,i=140){let r=[],s=e*Pe,o=t*Pe;for(let a=0;a<i;a++){let l=s+n()*96,c=o+n()*96,h=.1+Math.pow(n(),5)*1.7,u=Y(l,c);if(u<-1||Math.hypot(l,c)<4||u>2&&u<58&&a%3)continue;let d={id:RA(l,c),x:l,y:u-.1*h,z:c,w:h,tall:h*(.45+n()*.59),deep:h*(.52+n()*.5),turn:n()*6};(h<.3||Math.hypot(l+3,c+8)>5)&&r.push(d)}return r}var IA=e=>e.w<=.42,Fo=new Map,Hy=140,Wy=e=>{Hy=e,Fo.clear()};function PA(e,t){let n=e+","+t,i=Fo.get(n);if(!i){let r=Ei(e+658,t);Bs(e,t,r),i=op(e,t,r,Hy).filter(IA),Fo.size>=16&&Fo.delete(Fo.keys().next().value),Fo.set(n,i)}return i}function ap(e,t,n){let i=[];for(let r=Math.floor((e-n)/Pe);r<=Math.floor((e+n)/Pe);r++)for(let s=Math.floor((t-n)/Pe);s<=Math.floor((t+n)/Pe);s++)for(let o of PA(r,s)){let a=Math.hypot(o.x-e,o.z-t);a<=n&&!fn.has(o.id)&&o.y>-.3&&i.push({...o,d:a,yields:o.w<.16?1:o.w<.28?2:3})}return i.sort((r,s)=>r.d-s.d)}var zA=10*3600*1e3,xu=200,Yy=1.3,Xy=2*3600*1e3,Zy=1.7,DA=350,lp=()=>({wood:0,stone:0}),yu=e=>!!e&&e.wood+e.stone>0,qy=e=>Math.max(2,Math.min(5,Math.ceil(e.size/3.6))),LA=e=>Math.round(e.size*.6),kA=e=>Math.max(2,Math.min(4,Math.round(e.size/4)));function UA(e,t,n){let i=Math.atan2(e.x-t.x,e.z-t.z),r=kA(e),s=[];for(let o=0;o<r;o++){let a=1.7+o*2.1,l=e.x+Math.sin(i)*a,c=e.z+Math.cos(i)*a,h=Y(l,c)<.2;s.push({id:e.id+"/"+o,tree:e.id,x:h?e.x+.9*Math.cos(o*2):l,z:h?e.z+.9*Math.sin(o*2):c,turn:i+(_t(o,Math.round(e.x*10))-.5)*.35,r:.11+e.radius*.45*(1-o/(r+2)),wood:Math.ceil(LA(e)/r),at:n})}return s}var $y=e=>!!e.planted||Math.hypot(e.x,e.z)<45||Math.hypot(e.x+11,e.z-136)<14;function cp(e={}){let t={packs:new Map(e.packs||[]),lost:e.lost||[],logs:e.logs||[],swung:new Map,next:e.next||1,revision:1};je.clear(),fn.clear();for(let[n,i]of e.felled||[])je.set(n,i);for(let n of e.taken||[])fn.add(n);return t}var Jy=e=>({packs:[...e.packs].filter(([,t])=>yu(t)),lost:e.lost,logs:e.logs,next:e.next,felled:[...je],taken:[...fn]}),Oo=(e,t)=>e.packs.get(t)||lp(),NA=e=>e.split(",").map(t=>t/100);function jy(e,t,n=()=>!1){for(let[i,r]of je)t-r>=zA&&!n(...NA(i))&&(je.delete(i),e.revision++);e.logs.some(i=>t-i.at>Xy)&&(e.logs=e.logs.filter(i=>t-i.at<=Xy),e.revision++)}function ul(e,t,n,i){let r={...Oo(e,t)},s=Math.min(i,xu-r[n]);return r[n]+=s,e.packs.set(t,r),s}var Ky=(e,t,n)=>e.lost.find(i=>i.who===t&&Math.hypot(i.x-n.x,i.z-n.z)<2.4),Qy=(e,t)=>{let n=null,i=1.6;for(let r of e.logs){let s=Math.hypot(r.x-t.x,r.z-t.z);s<i&&([n,i]=[r,s])}return n};function t1(e,t,n){if(n.under||n.swimming||n.airborne)return null;let i=Ky(e,t,n);if(i)return{what:"recover",pack:i};let r=Qy(e,n);if(r)return{what:"log",log:r};let[s]=ap(n.x,n.z,1.5);if(s)return{what:"stone",stone:s};let o=rn(n.x,n.z,Yy);return o&&!$y(o)?{what:"chop",tree:o}:null}function e1(e,t,n,i,r){if(i==="drop"){let s=Oo(e,t);return yu(s)?(e.lost.push({id:"pack-"+e.next++,who:t,x:n.x,z:n.z,...s}),e.packs.delete(t),e.revision++,"Your pack is where you fell"):""}if(n.under||n.swimming||n.airborne)return"Find your feet first";if(i==="recover"){let s=Ky(e,t,n);return s?(e.lost=e.lost.filter(o=>o!==s),ul(e,t,"wood",s.wood),ul(e,t,"stone",s.stone),e.revision++,`You have your pack back \xB7 ${s.wood} wood, ${s.stone} stone`):"Your pack isn\u2019t here"}if(i==="log"){let s=Qy(e,n);return s?Oo(e,t).wood>=xu?"You can\u2019t carry any more wood":(e.logs=e.logs.filter(o=>o!==s),e.revision++,`You shoulder a log \xB7 ${ul(e,t,"wood",s.wood)} wood`):"No log in reach"}if(i==="stone"){let[s]=ap(n.x,n.z,1.5);return s?Oo(e,t).stone>=xu?"You can\u2019t carry any more stone":(fn.add(s.id),e.revision++,`You pick up a stone \xB7 ${ul(e,t,"stone",s.yields)} stone`):"No loose stone in reach"}if(i==="chop"){let s=rn(n.x,n.z,Yy);if(!s)return"Stand beside a fir";if($y(s))return"These firs shelter everyone at First Light \xB7 Cut farther out";if(Oo(e,t).wood>=xu)return"You can\u2019t carry any more wood";let o=e.swung.get(s.id)||{n:0,by:new Map};return r-(o.by.get(t)??-1e9)<DA?"":(o.by.set(t,r),o.n++,e.swung.size>500&&e.swung.clear(),e.swung.set(s.id,o),ul(e,t,"wood",1),e.revision++,o.n<qy(s)?`${o.n+1===qy(s)?"It\u2019s starting to lean":"Chop"} \xB7 1 wood`:(e.swung.delete(s.id),je.set(s.id,r),e.logs=[...e.logs,...UA(s,n,r)].slice(-600),"Timber!"))}return"Gather what?"}var hp=(e,t,n=Date.now())=>({logs:e.logs.map(({at:i,wood:r,...s})=>({...s,age:n-i})),revision:e.revision,felled:[...je.keys()],taken:[...fn],pack:Oo(e,t),lost:e.lost.filter(i=>i.who===t).map(({who:i,...r})=>r)});var up=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function FA(e,t){let n=new Map,i=Math.floor(e/12),r=Math.floor(t/12);for(let[s,o]of up.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let d=i+c,f=r+h;n.set([d,f,s].join(","),{i:d,j:f,layer:s,margin:u-o.radius})}}return n}function n1(e,t){let n=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=FA(s,o);for(let[u,d]of n)h.has(u)||(t(d),n.delete(u));r=[...h].filter(([u])=>!n.has(u)).sort((u,d)=>d[1].margin-u[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,u]=r.pop();n.set(h,e(u))}for(let h of n.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function i1(e,t,n,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=Y(e+(c-1)*n,t+(l-1)*n);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,u=s[h-1]-s[h+1],d=s[h-r]-s[h+r],f=Math.hypot(u,2*n,d);o.push(s[h]),a.push(u/f,2*n/f,d/f)}return{ys:o,normals:a}}function OA(){let e=document.createElement("canvas");e.width=384,e.height=768;let t=e.getContext("2d",{willReadFrequently:!0}),n=Ei(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,u){let d=Math.cos(l)*a,f=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+f),t.stroke(),!!h)for(let p=0;p<11;p++){let x=n()*.94;i(s+d*x,o+f*x,a*(.12+n()*.25)*(1.15-x*.8),l+(p%2?1:-1)*(.25+n()*.81),c*.52,h-1,u*(.8+n()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*n()),h=n()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+n()*3,2,75+75*n()+40*(1-o))}let r=new di(e);return r.colorSpace=gi,r}var dp=new Ve({uniforms:{...Jt,tree:{value:OA()}},side:Le,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ts+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),fp=new Ve({uniforms:Jt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Ts+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),fl=new he;function Ps(e,t,n){if(t===dp){let r=[],s=[],o=[],a=[];for(let[c,h,u,d,f,p,x,g]of n){let m=Math.cos(x)*d*.5,M=-Math.sin(x)*d*.5,y=r.length/3;r.push(c-m,h,u-M,c+m,h,u+M,c+m,h+f,u+M,c-m,h+f,u-M),s.push(0,0,1,0,1,1,0,1),o.push(g,g,g,g),a.push(y,y+1,y+2,y,y+2,y+3)}e.dispose();let l=new ue;for(let[c,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Xt(h,u));return l.setIndex(a),new vt(l,t)}let i=new $n(e,t,n.length);return t===r1&&i.layers.set(1),n.forEach(([r,s,o,a,l,c,h,u],d)=>{fl.position.set(r,s,o),fl.rotation.set(0,h,0),fl.scale.set(a,l,c),fl.updateMatrix(),i.setMatrixAt(d,fl.matrix)}),i.computeBoundingSphere(),i}var r1=new te({color:8550507,flatShading:!0,roughness:1}),BA=new za({color:13215083}),dz=new Ue({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function s1({size:e,angle:t,shade:n,radius:i}){let r=new wt;r.add(Ps(new re(.12,1.05,.88,10,1,!0).translate(0,.44,0),fp,[[0,0,0,i,e,i,t]]),Ps(new Sn(1,1).translate(0,.5,0),dp,[0,1].map(s=>[0,0,0,e*.54,e,e,t+s*1.57,n])));for(let s of r.children)s.frustumCulled=!1;return r}function dl(e){e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),e.removeFromParent()}var pl=!1;function VA(e,t,n){let i=(pl?[32,20,12,8,4]:[64,32,20,12,6])[n],r=Pe/i,s=e*Pe,o=t*Pe,a=new wt,l=new ue,c=[],h=[],u=[],{ys:d,normals:f}=i1(s,o,r,i);for(let y=0;y<=i;y++)for(let v=0;v<=i;v++){let T=s+v*r,w=o+y*r,S=d[y*(i+1)+v];if(c.push(T,S,w),u.push(en(T,w)),v<i&&y<i){let C=y*(i+1)+v;h.push(C,C+i+1,C+1,C+1,C+i+1,C+i+2)}}for(let y of[v=>v,v=>i*(i+1)+v,v=>v*(i+1),v=>v*(i+1)+i])for(let v=0;v<=i;v++){let T=y(v),w=c.length/3;c.push(c[3*T],c[3*T+1]-[.55,1.8,6,21,35][n],c[3*T+2]),u.push(u[T]),f.push(f[3*T],f[3*T+1],f[3*T+2]),v&&h.push(y(v-1),w-1,T,T,w-1,w)}if(l.setAttribute("position",new Xt(c,3)),l.setAttribute("cover",new Xt(u,1)),l.setIndex(h),l.setAttribute("normal",new Xt(f,3)),a.add(new vt(l,Cx)),n>2)return a;let p=[],x=[],g=[],m=[],M=Ei(e+658,t);for(let{id:y,x:v,y:T,z:w,size:S,angle:C,shade:b,planted:_,radius:E}of Bs(e,t,M,n===2?250:395)){if(je.has(y)){n<2&&m.push([v,T,w,E*1.15,1,E*1.15,C]);continue}for(let R=0;R<2;R++)p.push([v,T,w,S*(_?.53:.54),S,S,C+R*(_?1.5:1.57),b]);n===0&&g.push([v,T,w,E,S,E,C])}if(g.length&&a.add(Ps(new re(.12,1.05,.88,10,1,!0).translate(0,.44,0),fp,g)),m.length&&a.add(Ps(new re(.86,1.12,.98,10,1,!0).translate(0,.49,0),fp,m),Ps(new re(.86,.86,.02,10).translate(0,.98,0),BA,m)),p.length&&a.add(Ps(new Sn(1,1).translate(0,.5,0),dp,p)),n<2){for(let y of op(e,t,M,pl?36:140))fn.has(y.id)||x.push([y.x,y.y,y.z,y.w,y.tall,y.deep,y.turn]);x.length&&a.add(Ps(new Ra(1,0),r1,x))}return a}var GA=new Ve({uniforms:Jt,side:Le,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ts+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function HA({i:e,j:t,layer:n}){let i=e*12,r=t*12,s=up[n],o=[],a,l,c,h,u=[],d=[],f=[],p=Ei(e*2+n,t+367),x=new ue;function g(M,y,v,T,w){u.push(M,y,v),d.push(...T),f.push(h,w),o.push(a,l,c)}for(let M=0;M<(pl?s.light:s.count);M++){let y=i+p()*12,v=r+p()*12,T=Y(y,v),w=Bl(y,v);if(T<.75||T>85||w<.19)continue;a=y,c=v,l=T-.13,h=s.radius*(.8+.2*p());let S=en(y,v),C=(.23+p()*.58)*(.25+w),b=p()*.29+.6,_=It(1.46-S),E=[.27*_,.29,.08],R=[(.46+.32*w)*_*b,(.53+.32*w)*b,.16+.15*w],z=p()<.15,U=p(),P=U<.4?[.86,.67,1]:U<.69?[1,.78,.18]:[1,.98,.86];for(let F=0;F<6;F++){let V=y+p()*.37-.18,k=v+p()*.37-.18,W=C*(.35+p()*.86),$=p()*6.28,tt=.018+p()*.033,pt=Math.sin($)*tt,Dt=Math.cos($)*tt;if(g(V-pt,T-.12,k-Dt,E,0),g(V+pt,T-.12,k+Dt,E,0),g(V+Dt*3,T+W,k-pt*3,R,1),z&&F===1)for(let jt=0;jt<5;jt++){let kt=jt*1.256,J=kt+1.05,nt=.06;g(V+Dt*3,T+W,k-pt*3,[1,.68,.1],1),g(V+Dt*3+nt*Math.cos(kt),T+W+.044,k-pt*3+nt*Math.sin(kt),P,1),g(V+Dt*3+nt*Math.cos(J),T+W+.029,k-pt*3+nt*Math.sin(J),P,1)}}}for(let[M,y,v]of[["position",u,3],["root",o,3],["color",d,3],["uv",f,2]])x.setAttribute(M,new Xt(y,v));let m=new vt(x,GA);return m.layers.set(1),m.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},m}function o1(e,t=!1){pl=t,Wy(pl?36:140);let n=new Map,i=n1(a=>{let l=HA(a);return e.add(l),l},dl),r="",s=[],o=(a,l,c=!1)=>{let h=Math.floor(a/96),u=Math.floor(l/96);if(r!==h+","+u){r=h+","+u,s=[];for(let f=-10;f<=10;f++)for(let p=-10;p<=10;p++){let x=Math.hypot(f,p);if(x>10.4)continue;let g=x<2?0:x<3?1:x<4.5?2:x<8?3:4,m=h+f+","+(u+p);n.get(m)?.l!==g&&s.push({i:h+f,j:u+p,key:m,l:g,d:x})}s.sort((f,p)=>p.d-f.d);for(let[f,p]of n)Math.hypot(p.i-h,p.j-u)>10.5&&(dl(p.obj),n.delete(f))}let d=performance.now();for(;s.length&&(c||performance.now()-d<5);){let f=s.pop(),p=n.get(f.key);p&&dl(p.obj),f.obj=VA(f.i,f.j,f.l),e.add(f.obj),n.set(f.key,f)}return i(a,l,c)&&!s.length};return o.touch=(a,l)=>{let c=n.get(a+","+l);c&&c.l<3&&!s.some(h=>h.key===c.key)&&s.push({...c})},o}var ml="me",pp=1700,WA=e=>Math.min(1,e/pp)**2.6*Math.PI/2;function a1(e,t,{stream:n,near:i,post:r,say:s}){let o="farwater.gathered.1:"+t,a=new Map,l=new Map,c=new Map,h=new te({color:5915185,roughness:1}),u=new te({color:13215083,roughness:.9}),d=new te({color:8016434,roughness:.9}),f=new te({color:14203274,roughness:.9}),p=cp(),x=!1,g=lp(),m=0,M=!1;function y(){let _=new wt,E=(R,z,U,P,F,V,k)=>{let W=new vt(new Ge(z,U,P),R);W.position.set(F,V,k),_.add(W)};return E(d,.46,.56,.3,0,.28,0),E(d,.5,.16,.34,0,.58,0),E(d,.34,.24,.1,0,.2,.19),E(f,.05,.5,.36,-.13,.32,0),E(f,.05,.5,.36,.13,.32,0),_.rotation.x=-.25,e.add(_),_}function v({x:_,z:E,turn:R,r:z}){let U=new vt(new re(z*.9,z,Zy,9).rotateX(Math.PI/2),[h,u,u]),P=F=>Y(_+Math.sin(R)*F,E+Math.cos(R)*F);return U.position.set(_,(P(.7)+P(-.7))/2+z*.8,E),U.rotation.order="YXZ",U.rotation.set(-Math.atan2(P(.7)-P(-.7),1.4),R,0),e.add(U),U}function T(_){p.logs=_.map(({age:R,...z})=>({...z,at:Date.now()-R}));let E=new Set(_.map(R=>R.id));for(let[R,z]of l)E.has(R)||(e.remove(z),z.geometry.dispose(),l.delete(R));for(let R of p.logs){if(l.has(R.id))continue;let z=v(R);if(l.set(R.id,z),pp-(Date.now()-R.at)<=0||(z.visible=!1,c.has(R.tree)))continue;let[P,F]=R.tree.split(",").map(tt=>tt/100),V=rn(P,F,.5,!0);if(!V)continue;let k=s1(V),W=new wt;W.add(k),W.position.set(V.x,V.y+.5,V.z),k.position.y=-.5;let $=Math.atan2(R.x-V.x,R.z-V.z);c.set(R.tree,{pivot:W,at:R.at,axis:new O(Math.cos($),0,-Math.sin($))}),e.add(W)}}let w=_=>{let[E,R]=_.split(",").map(z=>z/100);n.touch(Math.floor(E/Pe),Math.floor(R/Pe))};function S(_,E,R,z){let U=new Set(E);for(let P of[..._.keys()])U.has(P)||(z(P),w(P));for(let P of U)_.has(P)||(R(P),w(P))}function C(_){if(!_)return;m=_.revision,g=_.pack,S(je,_.felled,R=>je.set(R,Date.now()),R=>je.delete(R)),S(fn,_.taken,R=>fn.add(R),R=>fn.delete(R)),p.lost=_.lost.map(R=>({...R,who:ml})),T(_.logs);let E=new Set(p.lost.map(R=>R.id));for(let[R,z]of a)E.has(R)||(e.remove(z),z.traverse(U=>U.geometry?.dispose()),a.delete(R));for(let R of p.lost)if(!a.has(R.id)){let z=y();z.position.set(R.x,Math.max(i.floor(R.x,R.z),Y(R.x,R.z)),R.z),a.set(R.id,z)}}function b(_,E){let R=[new Map(je),new Set(fn)],z=e1(p,ml,E,_,Date.now());for(let P of je.keys())R[0].has(P)||w(P);for(let P of fn)R[1].has(P)||w(P);let U=new Map(p.logs.map(P=>[P.id,P.wood]));C(hp(p,ml));for(let P of p.logs)P.wood=U.get(P.id);try{localStorage.setItem(o,JSON.stringify(Jy(p)))}catch{}return z}return{start(_){if(x=!_,!x)return;try{p=cp(JSON.parse(localStorage.getItem(o))||{}),jy(p,Date.now(),i.built)}catch{}for(let R of[...je.keys(),...fn])w(R);let E=new Map(p.logs.map(R=>[R.id,R.wood]));C(hp(p,ml));for(let R of p.logs)R.wood=E.get(R.id)},update:_=>x||C(_),async act(_,E){if(M&&_!=="drop")return;if(x)return s(_,b(_,E));let R={...E,what:_};M=!0;try{let{result:z,gathered:U}=await r(R);C(U),s(_,z)}catch{s("","Check the room connection and try again")}finally{M=!1}},within(_){let E=t1(p,ml,_);return E?.log&&!l.get(E.log.id)?.visible?null:E},draw(_=Date.now()){let E=[];for(let[R,z]of c)if(z.pivot.quaternion.setFromAxisAngle(z.axis,WA(_-z.at)),!(_-z.at<pp)){e.remove(z.pivot),dl(z.pivot),c.delete(R);for(let U of p.logs)U.tree===R&&(l.get(U.id).visible=!0);E.push(z.pivot.position)}return E},get pack(){return g},get stamp(){return c.size?"fall"+Math.floor(Date.now()/80):m},get laden(){return yu(g)},get revision(){return m}}}var c1=2400*1e3,XA={lake:600,summit:300},h1=400,qA="sounds/first-sight.mp3",l1=e=>(Array.isArray(e)?e:[]).filter(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)).slice(-h1),YA=e=>({lake:l1(e?.lake),summit:l1(e?.summit),welcomed:e?.welcomed===!0,last:null,since:null,quiet:0}),ZA=({lake:e,summit:t,welcomed:n})=>({lake:e,summit:t,welcomed:n}),$A=(e,t)=>{let n=Y(e,t);if(n>1.6||n<-.4)return!1;let i=0;for(let r of[15,30,45])for(let s=0;s<8;s++)Y(e+r*Math.sin(s*Math.PI/4),t+r*Math.cos(s*Math.PI/4))<-.5&&i++;return i>=7},JA=(e,t)=>{let n=Y(e,t);if(n<110)return!1;for(let i of[18,45])for(let r=0;r<8;r++)if(Y(e+i*Math.sin(r*Math.PI/4),t+i*Math.cos(r*Math.PI/4))>n+.5)return!1;return!0},jA=(e,t,n)=>Math.min(1/0,...e.map(i=>Math.hypot(i[0]-t,i[1]-n)));function KA(e,{x:t,z:n},{day:i,hour:r},s,o=!1){let a=e.last&&Math.hypot(t-e.last.x,n-e.last.z)<60,l="";for(let[h,u]of[["lake",$A],["summit",JA]]){if(!u(t,n))continue;let d=jA(e[h],t,n);a&&d>XA[h]&&(l||=h),d>100&&(e[h]=[...e[h],[Math.round(t),Math.round(n)]].slice(-h1))}let c=i*24+r;return a||(e.since=c),e.since??=c,e.last&&e.last.total<i*24+6&&c>=i*24+6&&c-e.last.total<1&&e.since<i*24+4&&(l||="sunrise"),e.last={x:t,z:n,total:c},!l||o||s<e.quiet?"":(e.quiet=s+c1,l)}function u1({storage:e,key:t,loud:n}){let i=null;try{i=JSON.parse(e.getItem(t))}catch{}let r=YA(i),s=null,o=null,a=0;function l(u){if(!o)return;let{gain:d,source:f}=o,p=s.currentTime;o=null,d.gain.cancelScheduledValues(p),d.gain.setTargetAtTime(0,p,u/4),f.stop(p+u)}async function c(){let u=o={};try{let d=await fetch(qA);if(!d.ok)throw Error();let f=await s.decodeAudioData(await d.arrayBuffer());if(o!==u)return;let p=s.createBufferSource(),x=s.createGain();p.buffer=f,x.gain.value=n(),p.connect(x).connect(s.destination),p.onended=()=>o?.source===p&&(o=null),p.start(),Object.assign(u,{source:p,gain:x})}catch{o===u&&(o=null)}}let h=()=>{try{e.setItem(t,JSON.stringify(ZA(r)))}catch{}};return{listen:u=>s=u,welcome(){r.welcomed||!n()||(r.welcomed=!0,r.quiet=Date.now()+c1,h(),c())},toggle(){return o?(o.source?l(1.5):o=null,!1):s?.state!=="running"?!1:(c(),!0)},get playing(){return!!o?.source},draw(u,d,f,{hush:p=!1,away:x=!1}={}){if(o?.source?p?l(3):o.gain.gain.setTargetAtTime(n(),s.currentTime,.2):o&&p&&(o=null),f<a||x)return;a=f+1;let g=r.lake.length+r.summit.length,m=s?.state==="running"&&n()>0;KA(r,u,d,Date.now(),p||!m||!!o)&&c(),r.lake.length+r.summit.length!==g&&h()}}}var gl=e=>String(e).padStart(2,"0");function f1(e,t,n=new Date){let i=String(e||"Farwater").replace(/[^\p{L}\p{N} '-]/gu," ").replace(/\s+/g," ").trim().slice(0,40)||"Farwater";return`${`${n.getFullYear()}-${gl(n.getMonth()+1)}-${gl(n.getDate())} ${gl(n.getHours())}.${gl(n.getMinutes())}.${gl(n.getSeconds())}`} ${i} (${Math.round(t.x)}, ${Math.round(t.z)}).png`}function d1(e,t,n){e.toBlob(i=>{if(!i)return n(!1);let r=document.createElement("a"),s=URL.createObjectURL(i);r.href=s,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e4),n(!0)},"image/png")}var p1=e=>Object.assign(e,{thirst:100,flask:4});function mp(e){let t=e.flask??4;return e.under?"Not down here":t<1?"Your canteen is empty \xB7 Fill it at any water":e.thirst>92?"You\u2019re not thirsty yet":(e.flask=t-1,e.thirst=Math.min(100,e.thirst+30),e.flask?`You drink from your canteen \xB7 ${e.flask} left`:"You drink the last of your canteen")}function m1({text:e,maker:t,made:n}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let p=6;p<448;p+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(p*1.7))})`,o.fillRect(0,p,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let p of e.split(" ")){let x=(a.at(-1)+" "+p).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(p)}if(a.length*l*1.18<338&&a.every(p=>o.measureText(p).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((p,x)=>o.fillText(p,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(n).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new di(s);h.colorSpace=gn,h.anisotropy=8;let u=new te({map:h,roughness:.9}),d=new Sn(1.5,.875),f=new wt;for(let p of[0,1]){let x=new vt(d,u);x.position.set(0,1.42,p?-.056:.056),x.rotation.y=p*Math.PI,f.add(x)}return f.dispose=()=>{h.dispose(),u.dispose(),d.dispose()},f}var gp=new Ge,QA=Ei(49,22),g1=new Uint8Array(16384*4);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=213+14*Math.sin(e*2.4+1.3*Math.sin(t*Math.PI/64+e*.09))+QA()*27;g1.set([n,n,n,255],4*(t+128*e))}var yl=new ki(g1,128,128);yl.magFilter=nn;yl.minFilter=Ba;yl.generateMipmaps=!0;yl.needsUpdate=!0;var tE=new te({map:yl,roughness:.86}),x1=e=>new Ue({color:e?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),y1=x1(!0),v1=x1(!1),ti=6632735,dn=10048557,Mi=3421233,zs=12879691,xl=new he,eE=new te({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Le,depthWrite:!1}),xp=(e,t)=>(e.position.set(t.x,t.y,t.z),e.rotation.y=-t.side*Math.PI/2,e);function nE(e,t,n){let i=new vt(gp,t?n?y1:v1:eE),r=xp(new wt,e);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function yp(e,t=!1,n=!0){if(e.kind==="glass")return nE(e,t,n);let i=[],r=Ei(e.x+11,e.z+13);function s(l,c,h,u,d,f,p=dn,x=0){i.push({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x})}let o=()=>new bt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(e.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,ti),s(l*1.39,-.23,0,.19,.24,2.59,ti);for(let c of[-1,1]){let h=l*1.21,u=c*1.21,d=-e.side*Math.PI/2,f=Math.cos(d),p=Math.sin(d),x=Math.max(.37,e.y-Y(e.x+h*f+u*p,e.z+u*f-h*p)+.4);s(h,-.1-x/2,u,.235,x,.235,dn),s(h,-.39,u,.258,.088,.258,Mi),s(h,-.004,u,.075,.014,.075,Mi),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,ti,-l*.8)}}}else if(e.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,ti,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?ti:dn,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(e.kind==="sign")s(0,.82,0,.13,2.2,.075,ti),s(0,1.42,0,1.62,.98,.1,dn),s(0,1.95,0,1.78,.075,.2,zs),s(0,.06,0,.2,.16,.16,Mi);else if(e.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,ti),s(1.16*l,2.47,1.39*c,.79,.105,.118,dn,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,zs,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,ti),s(0,3.18,l*1.39,.12,.8,.12,dn),s(l*1.39,2.8,0,.17,.2,2.96,ti),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,zs)}s(0,3.698,0,.18,.12,3,Mi)}else if(e.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,dn),s(0,3.2,-1.5,.12,.62,.12,dn);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,zs,-.5*l);s(0,3.6,-1.56,.2,.24,.08,ti)}else if(e.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,dn),s(.69,1.93,l*.045,1.3,.15,.035,dn),s(.69,1.115,l*.043,1.86,.13,.03,dn,.88),s(.27,.3,l*.067,.56,.05,.014,Mi),s(.27,1.93,l*.067,.56,.05,.014,Mi),s(1.26,1.06,l*.062,.07,.24,.03,Mi),s(1.26,1.06,l*.1,.04,.15,.05,zs)}else{let c=e.kind==="rail",h=e.kind==="doorway",u=e.kind==="window",d=c?1:2.82;for(let f of[-1,1])s(f*1.416,d*.5,-1.5,.17,d,.17,ti),s(f*1.416,.145,-1.5,.185,.23,.185,Mi);if(s(0,d-.065,-1.5,3,.13,.205,zs),c){s(0,.21,-1.5,2.83,.115,.105,dn);for(let f of[-1,1])s(0,.57,-1.5+f*.035,2.76,.081,.065,dn,.245*f);s(1.416,1.06,-1.5,.29,.12,.29,Mi),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,Mi);for(let f of[-1,1])for(let p of[-1,1])s(1.416+f*.1,1.255,-1.5+p*.1,.022,.28,.022,Mi)}else{for(let f=0;f<12;f++){let p=.1125+f*.225;if(h&&f<10||u&&f>=4&&f<10){let x=h?.7:.99;for(let g of[-1,1])s(g*(1.335+x)/2,p,-1.5,1.335-x,.217,.1,o())}else s(0,p,-1.5,2.67,.217,.1,o())}if(u||h){let f=h?0:.9,p=h?.7:.99;for(let x of[-1,1])s(x*(p+.035),(2.25+f)/2,-1.5,.1,2.25-f,.185,ti);s(0,2.29,-1.5,2*p+.25,.14,.2,dn),u&&(s(0,.9,-1.5,2.31,.12,.3,zs),s(0,1.55,-1.5,.058,1.32,.07,dn),s(0,1.92,-1.5,2,.052,.068,dn))}}}let a=new $n(gp,t?n?y1:v1:tE,i.length);if(i.forEach(({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x},g)=>{xl.position.set(l,c,h),xl.rotation.set(0,0,x),xl.scale.set(u,d,f),xl.updateMatrix(),a.setMatrixAt(g,xl.matrix),t||a.setColorAt(g,new bt(p))}),!t&&e.kind==="rail"){let l=new vt(gp,rE);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),al(a,1.416,1.255,-1.5,2.6),ko(a,1.416,1.6,-1.5,3.5)}if(!t&&e.kind==="sign"){let l=m1(e);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),e.kind==="door"?iE(a,e):xp(a,e)}function iE(e,t){let n=xp(new wt,t),i=s=>-(s||0)*1.75,r=i(t.open);return e.position.set(-.69,0,-1.5),e.rotation.y=r,n.add(e),n.hang=s=>{let o=r!==i(s);return r=i(s),o},n.turn=s=>{let o=r-e.rotation.y;e.rotation.y=Math.abs(o)<.004?r:e.rotation.y+o*(1-Math.exp(-s*7))},n.dispose=()=>e.dispose(),n}var rE=new Ue({color:16766846});var M1="welcome",sE=Date.parse("2026-12-22T21:50:00-07:00"),oE=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:sE,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],aE=oE.reduce((e,t)=>{let{piece:n,error:i}=rl(e,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...e,{...t,...n,owner:M1,id:"welcome-"+t.kind}]},[]);function _1(e){let t=(a,l,c)=>e.some(h=>(!a||h.kind===a)&&h.x===l&&h.z===c),n=!t(null,0,-9),i=!t("sign",0,-6),r=!e.some(a=>Math.hypot(a.x+3,a.z+9)<(a.kind==="fire"?12:1)),s=aE.filter(a=>a.kind==="sign"?i:a.kind==="fire"?r:n),o=vi(e,0,-6);return[...s.map(a=>a.kind==="sign"&&o?{...a,y:o.y}:a),...e]}var vp=e=>e.filter(t=>t.owner!==M1);var Qe=e=>document.getElementById(e),vu="1234567890-",lE=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26"];function w1(e,t,n,i,r,s=()=>{},o=()=>0){let a="farwater.structures.1",l="farwater.builder.1:"+n,c=localStorage.getItem(l);c||(c=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(l,c));let h=[],u=[],d=null,f="loading",p=!1,x=!1,g=0,m=0,M=!1,y=!1,v,T="",w=0,S=new Map,C=()=>_1(JSON.parse(localStorage.getItem(a)||"[]"));function b(k){if(k){d=k.revision,h=k.pieces,u=Xd(h);for(let[W,$]of S)h.some(tt=>tt.id===W)||(e.remove($),$.dispose(),S.delete(W));for(let W of h)if(S.has(W.id))S.get(W.id).hang?.(W.open)&&s(W);else{let $=yp(W);e.add($),S.set(W.id,$)}w++,T=""}}function _(){b({pieces:$x(C(),c)})}window.addEventListener("storage",k=>{f==="local"&&k.key===a&&_()});function E(){let k=Gr[g]==="sign"?{text:Qe("words").value}:{};return{...Gx(t,M),kind:Gr[g],side:m,...k}}function R(){v&&(e.remove(v),v.dispose(),v=null),T="",w++}function z(){if(!x)return;let k=y&&Wd(h,t,o()),{piece:W,error:$}=y?{piece:k,error:"x"}:rl(h,E(),t,i()),tt=[W?.x,W?.z,m,g,$,M,p,f,y&&(k?.id??"none")].join(":");if(T!==tt){R(),T=tt,W&&!/already here|Edge occupied/.test($||"")&&(v=yp(W,!0,!$),e.add(v)),Qe("buildHint").textContent=p?"Saving\u2026":y?k?"F takes down this "+eu[Gr.indexOf(k.kind)].toLowerCase():"Look at something you built":$||"Ready to place",Qe("buildHint").classList.toggle("blocked",!!$),Qe("buildInfo").textContent=(M?"At feet":"Ahead")+"   /   "+Bx[m]+"   /   "+h.length+" of "+Vd,Qe("words").hidden=y||Gr[g]!=="sign",Qe("takeDown").setAttribute("aria-pressed",y);for(let[pt,Dt]of Array.from(Qe("cuts").children).entries())Dt.setAttribute("aria-pressed",!y&&pt===g)}}function U(k=!x){x=k,Qe("ui").hidden=!1,Qe("ui").classList.toggle("building",x),Qe("workshop").hidden=!x,y=!1,x?z():R()}async function P(k=!1){if(!x||p)return;if(f==="loading")return r("Connecting to the world\u2026",2);let W=k?{undo:!0,undoId:h.findLast($=>$.mine)?.id}:y?{remove:Wd(h,t,o())?.id}:E();if(!(y&&!k&&!W.remove)){p=!0;try{let $;if(f==="host"){let tt=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,command:W})});if(!tt.ok)throw Error();$=await tt.json(),b($.site)}else{let tt=()=>{let pt=Zx(C(),W,t,i(),c);return pt.list&&localStorage.setItem(a,JSON.stringify(vp(pt.list))),_(),pt};$=navigator.locks?await navigator.locks.request(a,tt):tt()}r($.error||$.result,1.6),!k&&!y&&!$.error&&(Qe("words").value="")}catch{r(f==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{p=!1,z()}}}async function F({id:k}){try{let W;if(f==="host"){let $=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:c,door:k})});if(!$.ok)throw Error();let tt=await $.json();b(tt.site),W=tt.result}else{let $=()=>{let tt=Yx(C(),t,i(),k);return tt.list&&localStorage.setItem(a,JSON.stringify(vp(tt.list))),_(),tt.error??tt.result};W=navigator.locks?await navigator.locks.request(a,$):$()}r(W,1.2)}catch{r("Check the room connection and try again",2)}}function V(k){if(k==="b")return U(),!0;if(!x)return!1;if(k==="escape")return U(!1),!1;if(k==="x")y=!y;else if(k==="r")m=(m+1)%4;else if(k==="q")M=!M;else if(k==="f")!y&&Gr[g]==="sign"&&!Qe("words").value?.trim()?Qe("words").focus?.():P();else if(k==="z")P(!0);else if(vu.includes(k))g=vu.indexOf(k),y=!1;else return!1;return z(),!0}Qe("buildButton").onclick=()=>U(),Qe("words").onkeydown=k=>{k.stopPropagation(),!(k.key!=="Enter"&&k.key!=="Escape")&&(k.preventDefault(),Qe("words").blur(),k.key==="Enter"&&P())},eu.forEach((k,W)=>{let $=document.createElement("button");$.innerHTML="<b>"+vu[W]+'</b><svg viewBox="0 0 32 32"><path d="'+lE[W]+'"/></svg>'+k,$.onclick=()=>V(vu[W]),Qe("cuts").append($)});for(let k of Qe("workshop").querySelectorAll("[data-key]"))k.onclick=()=>V(k.dataset.key);return{draw:z,useDoor:F,door:()=>Hd(h,t,!0),turn:k=>{for(let W of S.values())W.turn?.(k)},keyDown:V,close:()=>U(!1),builder:c,start(k){f=k?"host":"local",k||_()},update(k){p||b(k)},get revision(){return d},get stamp(){return w},get walls(){return u},get pieces(){return h},floor:(k,W)=>Hx(h,k,W),onDeck:(k,W)=>vi(h,k,W),fits:k=>!h.some(W=>W.kind==="deck"&&nl(W,k))}}function b1(e,t,n,i,r){let s="farwater.wildlife.1:"+n,o=new Map,a=null,l=[],c=0,h=0,u=Tn();function d(g,m=performance.now()){g&&u.feed(g,m)}function f(g){if(g)return;let m=[];try{m=JSON.parse(localStorage.getItem(s))||[]}catch{}a=Ng({known:m,hour:r()})}async function p(g){if(a)return Og(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:g})})).ok}catch{return!1}}function x(g,m){if(a&&(a.walls=i(),Fg(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],g,r()),u.feed(Vg(a),performance.now()-a.left*1e3),m-c>5)){c=m;try{localStorage.setItem(s,JSON.stringify(Bg(a)))}catch{}}let M=!1;l=u.list();for(let y of l){let v=o.get(y.id);v||(v=gu(y),v.position.set(y.x,y.y,y.z),v.rotation.y=y.yaw,o.set(y.id,v),e.add(v)),v.position.x=y.x,v.position.z=y.z,v.position.y=Y(v.position.x,v.position.z);let T=Math.atan2(Math.sin(y.yaw-v.rotation.y),Math.cos(y.yaw-v.rotation.y));v.rotation.y+=It(T,-1,1)*(1-Math.exp(-g*5));let w=Math.hypot(v.position.x-t.x,v.position.z-t.z);v.visible=w<280,M||=w<120,v.visible&&v.pose(y,g,m)}h=M?Math.floor(m*4):0}return{deer:()=>a?.deer??[],update:d,start:f,draw:x,forget:p,get stamp(){return h}}}var Mu={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},Mp=2400*1e3,_p=1.9,Vo=56,cE=(()=>{let e=[];for(let t=-20;t<300;t++){let n=Ai(t)-Ai(t-1),i=Ai(t+1)-Ai(t);n*i<0&&e.push({z:t,side:n>0?-1:1})}return e})(),hE=(e,t)=>{let n=Y(e,t);return n>.75&&n<80&&!rn(e,t,.55,!0)&&mr.every(i=>Math.hypot(i[1]-e,i[2]-t)>4)&&gr(e,t).every(i=>Math.hypot(i.x-e,i.z-t)>2.5)};function vl(e,t,n,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=_t(e*31+a,71)*Math.PI*2,c=Math.sqrt(_t(e*17+a,137))*s,h=n+Math.sin(l)*c,u=i+Math.cos(l)*c;!hE(h,u)||o.some(d=>Math.hypot(d.x-h,d.z-u)<.9)||o.push({id:`${t}:${e}:${a}`,kind:t,x:h,z:u,y:Y(h,u),turn:l,size:.8+.45*_t(a,e)})}return o}var uE=cE.map(({z:e,side:t},n)=>{let i=Ai(e);for(;Math.abs(i-Ai(e))<40&&Y(i,e)<1.3;)i+=t*.5;return vl(9e5+n,"berries",i+t*2.5,e,9,4.5)}),Bo=new Map;function fE(e,t){let n=e+","+t;if(Bo.has(n))return Bo.get(n);let i=(e&1023)<<10|t&1023,r=(e+.2+.6*_t(e,t+4001))*Vo,s=(t+.2+.6*_t(e+4001,t))*Vo,o=_t(e+77,t+991),a=en(r,s),l=Y(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=vl(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=vl(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=vl(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=vl(i,o<.15?"root":"berries",r,s,5,4.5))),Bo.size>400&&Bo.delete(Bo.keys().next().value),Bo.set(n,c),c}function wp(e,t,n){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-e,o.z-t);a<=n&&i.push({...o,d:a})}};for(let s of uE)r(s);for(let s=Math.floor((e-n-6)/Vo);s<=Math.floor((e+n+6)/Vo);s++)for(let o=Math.floor((t-n-6)/Vo);o<=Math.floor((t+n+6)/Vo);o++)r(fE(s,o));return i.sort((s,o)=>s.d-o.d)}function _u(e,t){for(let[n,i]of e)t-i>=Mp&&e.delete(n);return e}var bp=(e,t,n,i,r)=>(_u(e,r),wp(t,n,i).filter(s=>!e.has(s.id)));function S1(e,t,n,i,r){let s=bp(e,t,n,_p,i).find(o=>!r||o.id===r);return s?(e.set(s.id,i),s):null}var dE=new te({vertexColors:!0,roughness:.9,side:Le});function C1(e,t){let n=new bt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new xe(i,3)),e}var wu=(e,t,n,i,r,s=r,o=r)=>C1(new Ia(1,r>.03?1:0),e).scale(r,s,o).translate(t,n,i),bu=(e,t,n,i,r,s=0)=>C1(new re(r*.7,r,i,6),e).toNonIndexed().rotateZ(s).translate(t,i/2,n),Go=e=>[Math.sin(e*2.4),Math.cos(e*2.4)];function R1(e,t,n,i,r,s){let o=[],a=[],l=[],c=new bt(r),h=new bt(s),u=new bt,d=new O,f=new O,p=new O,x=new O;for(let m=0;m<e;m++){let M=(m+.5)/e,[y,v]=Go(m),T=Math.sqrt(1-(1-M)**2)*t*(.72+.4*Math.abs(Math.sin(m*7.3))),w=n*(1-M*.86)*(.8+.3*Math.abs(Math.sin(m*3.7)));x.set(y*T,w,v*T),f.set(y+.5*Math.sin(m*5.1),.35+.6*Math.sin(m*1.9),v+.5*Math.cos(m*4.3)).normalize(),p.set(-f.z,.25*Math.sin(m),f.x).normalize(),d.crossVectors(p,f).normalize();let S=i*(.8+.45*Math.abs(Math.sin(m*2.9))),C=S*.36,b=x.clone().addScaledVector(f,S),_=x.clone().addScaledVector(f,S*.45).addScaledVector(p,C).addScaledVector(d,C*.35),E=x.clone().addScaledVector(f,S*.45).addScaledVector(p,-C).addScaledVector(d,C*.35);u.copy(c).lerp(h,Math.min(1,w/n*.75+.35*Math.abs(Math.sin(m*11.7))));let R=new O(y*.55,1,v*.55).normalize();for(let z of[x,E,b,x,b,_])o.push(z.x,z.y,z.z),a.push(R.x,R.y,R.z),l.push(u.r,u.g,u.b)}let g=new ue;return g.setAttribute("position",new Xt(o,3)),g.setAttribute("normal",new Xt(a,3)),g.setAttribute("uv",new Xt(new Float32Array(o.length/3*2),2)),g.setAttribute("color",new Xt(l,3)),g}function T1(e){let t=[R1(150,.42,.46,.115,3099170,8822858)];for(let n=0;n<7;n++){let[i,r]=Go(n);t.push(bu(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(e)for(let n=0;n<26;n++){let[i,r]=Go(n*1.7+.3),s=(n+.5)/26,o=.14+.31*Math.sqrt(s);t.push(wu([3811939,4930173,2892624,8007509][n%4],i*o,.43-.27*s,r*o,.021))}return jn(t)}function A1(e){let t=[];for(let[n,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(bu(15326400,n,i,e?r:.03,.026)),e&&t.push(wu(14260789,n,r,i,.075,.042),wu(15779960,n,r-.012,i,.06,.03));return jn(t)}function E1(e){let t=[];for(let n=0;n<6;n++){let[i,r]=Go(n);e&&t.push(bu(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(R1(e?46:14,.24,e?.2:.07,.12,5074485,10139752)),e)for(let n=0;n<4;n++){let[i,r]=Go(n);t.push(bu(8362583,i*.06,r*.06,.34+.05*n,.012));for(let s=0;s<5;s++){let[o,a]=Go(s);t.push(wu(15851658,i*.06+o*.05,.35+.05*n,r*.06+a*.05,.026,.016))}}return jn(t)}var pE={berries:[T1(!1),T1(!0)],mushroom:[A1(!1),A1(!0)],root:[E1(!1),E1(!0)]},Ml=new he;function I1(e,t=85){let n=new Map,i="",r=0;for(let[s,o]of Object.entries(pE))o.forEach((a,l)=>{let c=new $n(a,dE,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),e.add(c),n.set(s+l,c)});return{draw(s,o,a,l){_u(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of n.values())h.count=0;for(let h of wp(s,o,t)){let u=n.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(Ml.position.set(h.x,h.y-.02,h.z),Ml.rotation.set(0,h.turn,0),Ml.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),Ml.updateMatrix(),u.setMatrixAt(u.count++,Ml.matrix))}for(let h of n.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function P1(e){let t="farwater.picked.1:"+e,n=new Map,i=!1;return{picked:n,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<Mp&&n.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([..._u(n,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of n.keys())r.includes(s)||n.delete(s);for(let s of r)n.has(s)||n.set(s,Date.now())}},get solo(){return i}}}var z1=new Sn(1.6,1.7).translate(0,.85,0),mE=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function gE(e,t,n=1){return new Ve({uniforms:{...Jt,heat:e,seed:{value:t},size:{value:n}},transparent:!0,depthWrite:!1,blending:Pr,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${mE}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Ts+`uniform float heat,seed;varying vec2 v;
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
 }`})}function xE(e,t=1){let n=t<1?9:34,i=new ue,r=new Float32Array(n*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new xe(r,3));let s=new Ve({uniforms:{time:Jt.time,heat:e,size:{value:t}},transparent:!0,depthWrite:!1,blending:Pr,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new Ta(i,s);return o.frustumCulled=!1,o}function D1(e){let t=new Map,n=[0,1].map(()=>{let l=new hs(16747325,0,20,1.6);return e.add(l),l}),i=null,r=()=>1;function s(l,c=1){let h={value:0},u=new wt;u.position.set(l.x,l.y+.1,l.z);for(let p=0;p<2;p++){let x=new vt(z1,gE(h,.37+p*.41,c));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),u.add(x)}u.add(xE(h,c));let d=ol(16747066),f=new bn(d);return f.position.y=.6,f.scale.setScalar(6.5),f.renderOrder=3,u.add(f),ko(u,0,1.4,0,10,()=>h.value*Math.max(Jt.night.value,Jt.dusk.value*.8),2.6),e.add(u),{group:u,heat:h,mat:d,a:l}}function o(l){let c=s({id:l,x:0,y:0,z:0},.27),h=new vt(new re(.02,.026,.62,7),new te({color:5977633,roughness:.9}));return c.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,c.group.add(h),Object.assign(c,{torch:!0})}function a(l){let c=t.get(l);e.remove(c.group),c.group.traverse(h=>{h.geometry!==z1&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(l)}return{listen(l,c=()=>1){i??=u0(l),r=c},draw(l,c,h,u,d,f=[]){let p=new Set;for(let M of Wr(l)){let y=Hr(c.get(M.id),u);if(y<=0)continue;p.add(M.id),t.has(M.id)||t.set(M.id,s(M));let v=t.get(M.id);v.heat.value+=(y-v.heat.value)*.04,v.far=Math.hypot(M.x-h.x,M.z-h.z),v.reach=Do(c.get(M.id),u),v.flicker=v.heat.value*(.86+.09*Math.sin(d*9.1+M.x)+.07*Math.sin(d*15.7+M.z)+.05*Math.sin(d*27.3));let T=Math.max(Jt.night.value,Jt.dusk.value*.8,.16);v.mat.opacity=.42*v.flicker*T}for(let M of f){if(M.light!=="torch")continue;let y="torch:"+M.id,v=ru(M,1.5);p.add(y),t.has(y)||t.set(y,o(y));let T=t.get(y),w=M.lightUntil?qd(M.lightUntil,u):1;T.heat.value=w,Object.assign(T.a,{x:v.x,y:v.y-.45,z:v.z}),T.group.position.set(v.x,v.y,v.z),T.far=Math.hypot(v.x-h.x,v.z-h.z),T.reach=6+7*w,T.flicker=.62*w*(.84+.1*Math.sin(d*11.3+v.x*.1)+.09*Math.sin(d*19.1)+.06*Math.sin(d*31.7)),T.mat.opacity=.3*T.flicker*Math.max(Jt.night.value,Jt.dusk.value*.8,.16)}for(let M of[...t.keys()])p.has(M)||a(M);let x=[...t.values()].sort((M,y)=>M.far-y.far),g=Math.max(Jt.night.value,Jt.dusk.value*.8,.12);Jt.fires.value.forEach((M,y)=>{let v=x[y];v?(M.set(v.a.x,v.a.y+.55,v.a.z,v.flicker*g),Jt.reaches.value[y]=v.reach):M.set(0,-999,0,0)}),n.forEach((M,y)=>{let v=x[y];M.intensity=v?17*v.flicker*g:0,v&&(M.position.set(v.a.x,v.a.y+.85,v.a.z),M.distance=v.reach+1)});let m=x[0];return i&&Gs(i,h,m&&{x:m.a.x,y:m.a.y,z:m.a.z},m?Math.min(1,m.heat.value*1.2)*r():0),x.length?Math.floor(d*12):0}}}var Sp="farwater.preferences.1",_l={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",music:"Music",voices:"Friends\u2019 voices"},yE={wind:25,streams:25,hearth:25,music:60},ei=(e,t)=>(e.sound.all*e.sound[t]/1e4)**1.6;function Su(e={},t=!0){let n=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:n(e?.fov,45,100,62),sensitivity:n(e?.sensitivity,20,250,100),resolution:n(e?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(_l).map(i=>[i,n(e?.sound?.[i],0,150,yE[i]??100)])),invert:e?.invert===!0,asked:e?.asked===!0,gentle:!(e?.asked===!0&&e?.gentle===!1),hardy:e?.hardy===!0,high:typeof e?.high=="boolean"?e.high:t}}function L1(e,t,n){let i=n.sensitivity/100;return[-e*.005*i,t*.004*i*(n.invert?1:-1)]}function k1(e,t,n,i,r){let s=r.high&&!i?Math.min(2560/e,Math.sqrt(3686400/(e*t))):(r.high?1640:i?808:980)/e;return Math.min(n,s,r.high?2:1)*(r.resolution/100)}function U1(e,t,n){let i=e.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===e&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{e.requestPointerLock?.()?.catch(()=>{})}catch{}n("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==e?(s&&n("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===e||c.target===e)&&t(c.movementX,c.movementY)}),e.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(e.setPointerCapture(c.pointerId),o=c)}),e.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),e.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function N1(e){let t=e.x-2.5*Math.sin(e.yaw),n=e.z-2.5*Math.cos(e.yaw),i=Y(t,n),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Y(t+1.6*Math.cos(s*.785),n+1.6*Math.sin(s*.785))-i));return i<.67||Y(e.x,e.z)<.4||r>.58?null:To(t,n,e.yaw)?{x:t,z:n,yaw:e.yaw}:null}function F1(e){return e?Ig({x:e.x+Math.sin(e.yaw)*2.5,z:e.z+Math.cos(e.yaw)*2.5,yaw:e.yaw}):{x:0,z:0,yaw:0}}function O1(e,t){if(n0(e,t))return!0;for(let n=0;n<6;n++)if(Y(e+Math.sin(n*1.047)*2,t+Math.cos(n*1.047)*2)<.08)return!0;return!1}function B1(e,t=[],n=[]){if(e.swimming||e.airborne)return null;let i={x:e.x,z:e.z,sit:e.yaw,against:!1},r=Lo(t,e.x,e.z,3.4);if(r){let d=e.x-r.x,f=e.z-r.z||(e.x===r.x?1:0),p=Math.hypot(d,f),x=It(p,1.55,2.2),g=r.x+d/p*x,m=r.z+f/p*x;if(vi(t,g,m)||Y(g,m)>.1)return{x:g,z:m,sit:Math.atan2(d,f),against:!1,fire:!0}}if(vi(t,e.x,e.z))return i;if(Y(e.x,e.z)<.1)return null;let s=rn(e.x,e.z);if(!s)return i;let o=e.x-s.x,a=e.z-s.z,l=Math.hypot(o,a)||1,c=s.radius+.46,h=s.x+o/l*c,u=s.z+a/l*c;return Y(h,u)<.1||vi(t,h,u)||!Cg(e.x,e.z,h-e.x,u-e.z,n)?i:{x:h,z:u,sit:Math.atan2(-o,-a),against:!0}}var vE=.05;function V1(e,t,n){return Number.isFinite(e.sit)&&(t*=vE),e.thirst-=t*(n?.094:.04),e.hunger-=t*(n?.069:.032),e.thirst=Math.max(0,e.thirst),e.hunger=Math.max(0,e.hunger),e.thirst<=0||e.hunger<=0}var Tp=new Map;function Ls(e,t,n,i,r,s){Tp.has(n)||Tp.set(n,new te({color:n,roughness:.87}));let o=new vt(t,Tp.get(n));return o.position.set(i,r,s),e.add(o),o}function Rn(e,t,n,i,r,s,o,a){let l=Ls(e,new He(1,16,12),t,n,i,r);return l.scale.set(s,o,a),l}function ni(e,t,n,i,r,s,o,a){return Ls(e,new Ge(s,o,a),t,n,i,r)}function Tu(e,t,n,i,r){let s=new O(...n),o=new O(...i),a=Ls(e,new re(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new O(0,1,0),o.sub(s).normalize()),a}function Ap(e,t){let n=new vt(new er(t,30),new Ue({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.038,e.add(n),n}var Ds=4795425,wl=1911346,ME=15054711;function Ep(e=13065509){let t=new wt,n=new wt,i=[],r=[];t.add(n);let s=Ap(t,.36);Rn(n,e,0,1.13,0,.278,.42,.19),Rn(n,e,0,1.39,.06,.26,.134,.204),Rn(n,11630933,0,1.59,-.035,.15,.195,.145),Rn(n,Ds,0,1.61,.007,.16,.183,.151),Rn(n,wl,0,1.71,0,.178,.149,.169),Ls(n,new re(.18,.18,.073,22),2900041,0,1.676,0),Rn(n,9322537,0,1.428,0,.191,.075,.174);for(let l of[-1,1]){let c=new wt,h=new wt;c.position.set(.122*l,.88,0),h.position.set(.261*l,1.34,0),n.add(h,c),i.push(c),r.push(h),Rn(c,wl,0,-.192,0,.122,.299,.133),Rn(c,wl,0,-.568,0,.094,.263,.103),Rn(c,Ds,0,-.759,0,.104,.128,.122),Rn(c,3745566,0,-.797,-.054,.107,.081,.17),ni(c,1383200,0,-.85,-.045,.19,.038,.275),Rn(h,e,.043*l,-.247,0,.105,.334,.117),Rn(h,wl,.046*l,-.573,-.012,.071,.121,.081),Rn(n,Ds,.17*l,1.34,0,.05,.118,.205)}ni(n,5065012,0,1.16,.218,.397,.473,.22),Rn(n,7827792,0,1.353,.24,.222,.104,.149),ni(n,7496770,0,1.096,.335,.32,.207,.084);let o=Ls(n,new re(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let l of[-1,1]){ni(n,Ds,l*.115,1.205,.38,.036,.316,.019),ni(n,ME,l*.115,1.226,.393,.05,.042,.014);let c=Ls(n,new re(.078,.078,.034,16),Ds,l*.141,.938,.239);c.rotation.z=Math.PI/2}t.stride=(l,c,h={},u=0)=>{a(l,c,h,u),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(l,c,h,u)=>{let d=h.swimming,f=h.crouch||0;if(s.visible=!d&&!h.airborne,Number.isFinite(h.sit)){n.scale.y=1,n.rotation.set(.1,0,0),n.position.y=-.71+.006*Math.sin(u*1.6),i.forEach((p,x)=>{p.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(n.scale.y=1-.31*f,n.rotation.x=d?-.78*c:h.airborne?-.15:-.21*f,d){let p=u*4.8;n.position.y=(1-Math.cos(n.rotation.x))*1.54+.03*Math.sin(p),n.rotation.z=.11*Math.cos(p),i.forEach((x,g)=>{let m=p+g*Math.PI;x.rotation.x=.32*Math.sin(m*1.5),r[g].rotation.x=1.5+1.28*Math.sin(m),r[g].rotation.z=(g?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(p=>p.rotation.z=0),h.airborne){n.position.y=.04,n.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((p,x)=>{p.rotation.x=c*(x?1:-1)*.51*Math.sin(l),r[x].rotation.x=-p.rotation.x*.8}),n.position.y=.042*c*Math.abs(Math.sin(l)),n.rotation.z=.021*Math.sin(l*.58)};return t}function Cp(){let e=new wt;Ap(e,1.22);let t=13926950,n=16243360;for(let r of[-1,1]){let s=ni(e,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),iy(s.material);for(let o of[-1,1])Tu(e,Ds,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),Tu(e,n,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}Tu(e,wl,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new ue;s.setAttribute("position",new Xt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=Ls(e,s,r===1?4666409:9785383,0,0,0);o.material.side=Le}ni(e,16767875,1.39,.21,1.49,.157,.29,.157);let i=new hs(16751160,2,3);return i.position.set(1.4,.46,1.5),e.add(i),al(e,1.39,.3,1.49,1.5),al(e,0,.9,0,5),ko(e,0,2.2,0,7),e}function G1(){let e=new wt;Ap(e,.49),ni(e,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])ni(e,16044692,.24*t,.278,0,.072,.55,.64);return Tu(e,Ds,[.25,0,0],[.25,1.62,0],.018),ni(e,16741947,.46,1.47,0,.42,.24,.02),ni(e,16773327,.465,1.47,0,.135,.038,.024),ni(e,16773327,.465,1.47,0,.038,.135,.024),e}function H1({box:e,log:t,form:n,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),e.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),e.classList.remove("open"),t.scrollTop=t.scrollHeight)}n.onsubmit=d=>{d.preventDefault();let f=i.value.trim();f&&s(f),c()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function u(d,f,p="Human"){let x=h.createElement("p"),g=h.createElement("b");for(g.className=p.toLowerCase(),g.textContent=d+(p==="Agent"?" \xB7 AI":""),x.append(g," "+f),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:u,get active(){return a}}}var Rp=e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<1e7?e:null,Ip=(e,t)=>typeof e=="string"&&e.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,24)||"Waypoint "+(t+1);function X1(e){return Array.from({length:3},(t,n)=>{let i=Rp(Array.isArray(e)?e[n]:null);return i&&{x:i.x,z:i.z,name:Ip(i.name,n)}})}function q1(e){let t=Rp(e);return t&&{x:t.x,z:t.z}}function Y1(e,t,n,i){let r=e.findIndex(s=>!s);return r>=0&&Rp({x:t,z:n})&&(e[r]={x:t,z:n,name:Ip(i,r)}),r}var Z1=(e,t,n)=>{e[t]&&(e[t].name=Ip(n,t))},Au=e=>e<1e3?Math.round(e)+" m":(e/1e3).toFixed(1)+" km";function W1(e,t){let n=t.x-e.x,i=e.z-t.z,r=Math.hypot(n,i),s=(Math.atan2(n,i)+e.yaw)*(180/Math.PI),o=((s+180)%360+360)%360-180;return{distance:r,off:o,at:Math.max(-1,Math.min(1,o/60)),beyond:Math.abs(o)>60}}function $1(e,t,n){let i=[...t.map((r,s)=>r&&{id:String(s+1),name:r.name,...W1(e,r)}),n&&{id:"\u2620",name:"Where you died",...W1(e,n)}].filter(Boolean);for(let r of i)for(r.row=0;i.some(s=>s!==r&&s.row===r.row&&Math.abs(s.at-r.at)<.24);)r.row++;return i}function J1(e,t,n,i,r=2,s=16){let o=n/2+(t.x-e.x)/r,a=i/2+(t.z-e.z)/r,l=Math.max(s,Math.min(n-s,o)),c=Math.max(s,Math.min(i-s,a));return{x:l,y:c,off:l!==o||c!==a}}var j1=(e,t,n,i,r,s=2)=>({x:e.x+(t-i/2)*s,z:e.z+(n-r/2)*s});var Q=e=>document.getElementById(e),Te=(e,t)=>Q(e).textContent=t,qr=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),nv="farwater.1"+(qr?"."+qr:""),dr=window.localStorage,iv="farwater.dawn.1",bl=Number(dr.getItem(iv));(!Number.isSafeInteger(bl)||bl<=0)&&(bl=Math.round(Date.now()-Jo({day:5,hour:7.25})),dr.setItem(iv,String(bl)));var Hn=a0(bl),Dl=JSON.parse(dr.getItem(nv)||"{}"),L={name:Dl.name||qr||"Explorer",x:0,z:0,yaw:0,tent:Dl.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},ar=X1(Dl.marks),lr=q1(Dl.fall),Cu=Dl.eaten||{},tn=.07,Ru=!1,K1=0,vn=0,Pp=0,rv=0,bi=!1,Ho=0;L.thirst=100;L.hunger=100;L.health=100;L.flask=4;L.spray=5;L.sit=null;var Eu=0;function Yr(){dr.setItem(nv,JSON.stringify({name:L.name,tent:L.tent,eaten:Cu,marks:ar,fall:lr}))}var Ce=new ba,oe=new Je(62,1,.055,2400),ii=oe.clone();function wE(){try{return new Oh({antialias:!1,powerPreference:"high-performance"})}catch(e){throw Te("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),e}}var wi=wE();wi.domElement.id="view";document.body.prepend(wi.domElement);var sv=Q("view"),Op=new Yn(800,450),ov=wi.getContext(),Q1=ov.getExtension("WEBGL_debug_renderer_info"),Xo=!Q1||/swiftshader|llvmpipe|software/i.test(ov.getParameter(Q1.UNMASKED_RENDERER_WEBGL)),Bp=innerWidth>750&&!Xo,Nt=Su({},Bp);try{Nt=Su(JSON.parse(dr.getItem(Sp)),Bp)}catch{}var Ns=Nt.high;for(let e in _l){let t=document.createElement("label"),n=document.createElement("output"),i=document.createElement("input");n.id="vol-"+e+"-value",Object.assign(i,{id:"vol-"+e,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(_l[e]+" ",n),i.oninput=()=>pr({...Nt,sound:{...Nt.sound,[e]:Number(i.value)}}),Q("volumes").append(t,i)}function av(){for(let e of["fov","sensitivity","resolution"])Q(e).value=Nt[e],Q(e+"Value").textContent=Nt[e]+(e==="fov"?"\xB0":"%");for(let e in _l)Q("vol-"+e).value=Nt.sound[e],Q("vol-"+e+"-value").textContent=Nt.sound[e]?Nt.sound[e]+"%":"Off";Q("invert").checked=Nt.invert,Q("gentle").checked=Nt.gentle,L.gentle=Nt.gentle,Q("hardy").checked=Nt.hardy,L.hardy=Nt.hardy,Q("quality").textContent="Graphics \xB7 "+(Ns?"High":"Light")}function pr(e){let t=Nt.high!==e.high||Nt.resolution!==e.resolution;Nt=e,Ns=Nt.high,av(),t?Vp():oe.fov!==Nt.fov&&(oe.fov=Nt.fov,oe.updateProjectionMatrix(),ii.fov=oe.fov,ii.updateProjectionMatrix());try{dr.setItem(Sp,JSON.stringify(Nt))}catch{Wt("Settings apply for this visit only")}}for(let e of["fov","sensitivity","resolution"])Q(e).oninput=t=>pr({...Nt,[e]:Number(t.target.value)});Q("gentle").onchange=e=>pr({...Nt,gentle:e.target.checked});Q("hardy").onchange=e=>pr({...Nt,hardy:e.target.checked});Q("invert").onchange=e=>pr({...Nt,invert:e.target.checked});Q("forget").onclick=async()=>{let e=await qo.forget(Lt.builder);Se.close(),Wt(e?"The animals no longer know you":"That did not go through \xB7 Try again",3)};Q("defaults").onclick=()=>pr(Su({asked:!0},Bp));av();function Vp(){let e=innerWidth,t=innerHeight;oe.fov=Nt.fov,oe.aspect=e/t,oe.updateProjectionMatrix(),ii.copy(oe),ii.layers.set(0),wi.setPixelRatio(k1(e,t,devicePixelRatio,Xo,Nt)),wi.setSize(e,t),wi.getDrawingBufferSize(Jt.size.value),Op.setSize(Math.round(Jt.size.value.x*.58),Math.round(Jt.size.value.y*.58)),Te("quality","Graphics \xB7 "+(Ns?"High":"Light"))}window.onresize=Vp;Vp();var Gp=new vt(new He(1200,32,20),Ud);Gp.frustumCulled=!1;Gp.renderOrder=-10;Ce.add(Gp);var Ll=new vt(new Sn(3800,3800).rotateX(-Math.PI/2),Rx);Ll.frustumCulled=!1;Ll.renderOrder=2;Ce.add(Ll);Jt.mirror.value=Op.texture;var El=new go(16768938,2.1);El.position.copy(Jt.sun.value);var Dp=new La(16775410,12042206,1.62),Lp=new go(11783935,0);Ce.add(Dp,El,Lp);oe.layers.enable(1);var Hp=o1(Ce,Xo||innerWidth<750),Sl=Ep(),Wp=Cp();Ce.add(Sl,Wp);var hr=!1,Wo=1,Tl=new Map,Al=[],Cl,kp,Iu="",fr={},Vi=[0,0];function Wt(e,t=4){rv=performance.now()+t*1e3,Te("notice",e)}function Xp(e,t){e.visible=!!t,t&&(e.position.set(t.x,Y(t.x,t.z),t.z),e.rotation.y=t.yaw)}function lv(e,t,n=0){Object.assign(L,{x:e,z:t,yaw:n,sit:null}),Zu(L,Y(e,t)),hr=!1,tn=.07,Wo=1,Hp(e,t,!0),Ho=0,Iu=""}function qp(e=!1){let t=L.tent;e&&Object.assign(L,My());let n=F1(t);lv(n.x,n.z,n.yaw)}function bE(e){lr={x:L.x,z:L.z},Yr();let t=In.laden;t&&In.act("drop",L),qp(!0),Wt(e+" \xB7 You woke at "+(L.tent?"your tent":"First Light")+(t?" \xB7 Your pack is where you fell":""),6)}var Lt=w1(Ce,L,qr,()=>Array.from(Si.values(),e=>e.data),Wt,e=>{if(!bi||!Ye)return;let[t,n]=On(e),i=Math.hypot(t-L.x,n-L.z);if(i>45)return;let r=((t-L.x)*Math.cos(L.yaw)-(n-L.z)*Math.sin(L.yaw))/Math.max(1.5,i);iu(Ye,e.open,{gain:.6*(Nt.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>tn),qo=b1(Ce,L,qr,()=>Lt.walls,()=>Hn.read().hour);tx(Ce);var ri=hx(Ce,L,()=>Lt.walls,()=>Hn.read().hour),Yo=vx(Ce,L,()=>Hn.read().hour),ku=Dx(Ce,L,()=>Hn.read().hour),si=Qg(Ce,L,(e,t)=>Lt.floor(e,t),()=>{let e=Wr(Lt.pieces),t=Jo(Hn.read());return{walls:Lt.walls,fires:e,nose:{deer:qo.deer(),small:ri.solo?$h(ri.solo):[],ducks:Yo.flock(),howls:h0(t,L.x,L.z,12e3).filter(n=>/wol/.test(n.heard)),oogles:Oi.lurking(),wolves:ur.wolves()}}});ri.mind(si.about);var Oi=my(Ce,L,(e,t)=>Lt.floor(e,t),{world:()=>({time:Hn.read(),pieces:Lt.pieces,walls:Lt.walls,busy:Se.open,flames:Wr(Lt.pieces).map(e=>({x:e.x,z:e.z,reach:Do(ai.get(e.id),Date.now())})).filter(e=>e.reach>0)}),caught:xv}),ur=Fy(Ce,L,{walls:()=>Lt.walls,time:()=>Hn.read(),safe:()=>tp(Lt.pieces,ai,L.x,L.z,Date.now())||!!Es(Lt.pieces,L.x,L.z)}),kl=u1({storage:dr,key:"farwater.moments.1:"+qr,loud:()=>.9*ei(Nt,"music")}),oi=Ux(Ce,L,{pieces:()=>Lt.pieces,box:Q("player"),tube:Q("tube"),label:Q("songLine"),finished:e=>Uu({ended:e}),toast:Wt,loud:()=>ei(Nt,"radio")}),In=a1(Ce,qr,{stream:Hp,near:{floor:(e,t)=>Lt.floor(e,t),built:(e,t)=>Lt.pieces.some(n=>Math.hypot(n.x-e,n.z-t)<2.8)||L.tent&&Math.hypot(L.tent.x-e,L.tent.z-t)<2.8},post:async e=>{let t=await fetch("/trail/gather",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,builder:Lt.builder})});if(!t.ok)throw Error();return t.json()},say:(e,t)=>{t&&e!=="drop"&&Wt(t,2),t&&e==="chop"&&bi&&Ye&&iu(Ye,!1,{gain:.8*(Nt.sound.all/100)**1.6})}}),cv=I1(Ce,Ns?85:45),Bi=P1(qr),ks=null,Rl=null,Il=null,Gi=null,hv=0,ai=new Map,uv=D1(Ce),fv=Qx(Ce),dv="farwater.fires.1";try{for(let[e,t]of JSON.parse(dr.getItem(dv))||[])ai.set(e,t)}catch{}function pv(e){if(e){ai.clear();for(let[t,n]of e)ai.set(t,Date.now()+n)}}Xp(Wp,L.tent);qp();function mv(){if(L.airborne||L.swimming)return Wt("Stand on dry ground to pitch your tent");let e=N1(L);if(!e)return Wt("Find flat, dry ground clear of trunks");if(!Lt.fits(e))return Wt("Leave room for the deck");L.tent=e,Xp(Wp,L.tent),Yr(),Up(),Wt("Camp saved \xB7 You\u2019ll return here next time")}function Pu(){let e=Math.round(L.x/68)+":"+Math.round(L.z/68);if(e!==Iu||Date.now()-(Pu.time||0)>5e3){Pu.time=Date.now(),Iu=e,Al=gr(L.x,L.z).filter(t=>!Cu[t.id]||Date.now()-Cu[t.id]>12e4);for(let[t,n]of Tl)Al.find(i=>i.id===t)||(Ce.remove(n),Tl.delete(t));for(let t of Al)if(!Tl.has(t.id)){let n=G1();n.position.set(t.x,t.y,t.z),Ce.add(n),Tl.set(t.id,n)}}Cl=null;for(let t of Al)Math.hypot(t.x-L.x,t.z-L.z)<3&&(Cl=t);Il=L.under||L.airborne?null:bp(Bi.picked,L.x,L.z,_p,Date.now())[0],Gi=L.under||L.airborne?null:Lo(Lt.pieces,L.x,L.z),Rl=L.under||L.airborne?null:Lt.door(),kp=!L.under&&!L.airborne&&O1(L.x,L.z),ks=In.within(L),performance.now()>rv&&Te("notice",L.under?"":ks?.what==="recover"?"E  \xB7  Pick up your pack":Rl?"E  \xB7  "+(Rl.open?"Close the door":"Open the door"):Cl?"E  \xB7  Eat provisions":Il?"E  \xB7  Eat "+Mu[Il.kind].name:Mv()?"E  \xB7  Radio"+(oi.song?" \xB7 "+Po(oi.song):""):Gi?"E  \xB7  "+(ai.get(Gi.id)>Date.now()?"Add wood"+(L.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):kp?"E  \xB7  Drink, and fill your canteen":si.near()?"E  \xB7  Pet "+(si.near().name||"the dog"):ks?"E  \xB7  "+({stone:"Pick up a stone",log:"Pick up a log"}[ks.what]??"Chop this fir"):TE())}var SE=new Map;function TE(){let e=Vx(SE,Lt.pieces,L.x,L.z,performance.now());if(!e)return"";let{text:t,maker:n,made:i}=e;return`\u201C${t}\u201D  \u2014 ${n}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var gv=0,zp=0;function AE(){if(Date.now()<gv)return Wt("Click. Click. Nothing",1.2);let e=Date.now(),t=Gi&&Hr(ai.get(Gi.id),e)>.13;Wt(jx(L,L.light==="torch"?t?"torch":"off":t?"torch":"flashlight",Lt.pieces,ai,e),2)}function xv(e){let t=Oi.got(e);if(t==="snatch")L.light=L.lightUntil=null,gv=Date.now()+4e3,Wt("Something drank your light",3);else if(t){let n=uy(L);lu(L,8),Wt(n?"Covered in cooties! Run for the water!":`Cooties! ${L.cooties} of ${Uo} \xB7 Wash them off in the lake`,4)}}async function EE({id:e}){if(Bi.solo){Wt(Jx(ai,e,Date.now()),2),dr.setItem(dv,JSON.stringify([...ai]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder})});if(!t.ok)throw Error();let{result:n,fires:i}=await t.json();pv(i),Wt(n,2)}catch{Wt("Check the room connection and try again",2)}}async function CE({id:e,kind:t}){let n=t;if(Bi.solo)n=S1(Bi.picked,L.x,L.z,Date.now(),e)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder,plant:e})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();Bi.update(s),n=r}catch{return Wt("Check the room connection and try again",2)}if(!n)return Wt("Someone picked it first",2);L.hunger=Math.min(100,L.hunger+Mu[n].feeds),Bi.save(),Wt("You ate "+Mu[n].name,2)}function yv(){L.under||L.airborne||(Pu(),ks?.what==="recover"?In.act("recover",L):Rl?Lt.useDoor(Rl):Cl?(L.hunger=100,L.spray=5,Cu[Cl.id]=Date.now(),Yr(),Iu="",Wt("Provisions collected \xB7 Food, and a full can of bear spray",2)):Il?CE(Il):Mv()?IE():Gi?EE(Gi):kp?(p1(L),Wt("Fresh water \xB7 Your canteen is full",2)):si.near()?vv():ks?In.act(ks.what,L):Wt("Look for berries, an orange flag or the water\u2019s edge",3))}Q("thanks").ontoggle=async()=>{if(!(!Q("thanks").open||Q("creditList").children.length))try{let e=await(await fetch("sounds/credits.json")).json();Q("creditList").append(...[...e.map(Nx),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{Q("thanks").open=!1}};async function RE(){let e=si.near(),t=e&&Math.cos(Math.atan2(L.x-e.x,L.z-e.z)-L.yaw);if(e&&t>.6)return vv("snack");if(ri.solo)return Wt(ri.toss(),3);try{let n=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder})}),{result:i,snacks:r}=await n.json();ri.update(null,r),Wt(i,3)}catch{}}async function vv(e="pet"){let t=si.hand(e);if(t)return Wt(t,3);try{let n=await fetch("/trail/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder})});Wt((await n.json()).result,3)}catch{}}function Mv(){let e=oi.near();return e!==!1&&!Bi.solo&&(!Gi||e<Math.hypot(Gi.x-L.x,Gi.z-L.z))}function zu(e=""){let{song:t,next:n,away:i}=oi;Te("playing",t?`${Po(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Te("waiting",n.length?"Next: "+n.map(r=>`${Po(r)} (${r.by})`).join(" \xB7 "):""),Te("radioNote",e||(t&&!bi?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Te("tuneOut",i?"Listen again":"Not for me"),Q("skipSong").hidden=Q("radioOff").hidden=Q("tuneOut").hidden=!t}function IE(){Fs("radio","Radio by the fire"),zu(),Q("song").focus()}async function Uu(e){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder,...e})});if(!t.ok)throw Error();let{result:n,radio:i}=await t.json();return oi.update(i),e.ended||zu(n),n}catch{e.ended||zu("Check the room connection and try again")}}Q("tuneForm").onsubmit=async e=>{e.preventDefault();let t=Q("song").value.trim();if(!t)return;Q("putOn").disabled=!0;let n=await Uu({link:t.slice(0,300),words:Q("why").value});Q("putOn").disabled=!1,/^You put on| is (next|number)/.test(n||"")&&(Q("song").value=Q("why").value="",oi.tune(!0),bi||Q("sound").click(),Se.close(),Wt(n,4))};Q("skipSong").onclick=()=>Uu({tune:"next"});Q("radioOff").onclick=()=>Uu({tune:"off"});Q("tuneOut").onclick=()=>{oi.tune(oi.away),zu()};function _v(){if(Number.isFinite(L.sit)){L.sit=null;return}let e=B1(L,Lt.pieces,Lt.walls);if(!e)return Wt("Find dry ground to sit");Object.assign(L,{x:e.x,z:e.z,yaw:e.sit,sit:e.sit}),Wt(e.fire?"Settled by the fire \xB7 Move to stand":e.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}Q("rest").onclick=_v;function wv(){Ru=!Ru}Q("camera").onclick=wv;Q("camp").onclick=mv;Q("act").onclick=yv;async function PE(){if(L.under)return;let e=Oy(L);if(!e)return Wt(By,3);Wt(e,3);let t=ur.spray();try{zl&&(t=(await(await fetch("/trail/spray",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder})})).json()).hit)}catch{}t&&Wt("They turn and run! \xB7 "+e,4)}var Pl=!1,or=0,zE=8;Q("photo").onclick=()=>Pl=!0;Q("sip").onclick=()=>Wt(mp(L),3);var Se=Q("sheet"),Yp=U1(sv,(e,t)=>{let n=oe.fov/Nt.fov,[i,r]=L1(e*n,t*n,Nt);L.yaw+=i,tn=It(tn+r,-1.13,1.18)},e=>Wt(e,2));Q("another").onclick=()=>{let e=Q("newname").value.trim();if(!e)return;let t=new URL(location.href);t.searchParams.set("profile",e),window.open(t,"_blank","noopener")};function Fs(e,t){Ul.close(),Lt.close(),Yp.release(),hr=!1,fr={},Vi=[0,0],Se.classList.toggle("adjust",e==="options");for(let n of["social","map","guide","options","radio","pack","choice"])Q(n+"Page").hidden=n!==e;Te("title",t),Se.open||Se.showModal(),Se.scrollTop=0,e==="options"&&Te("playSong",kl.playing?"Stop the music":"Play the music"),e==="pack"&&Gy(Q("slots"),Vy(In.pack,L,4,5)),e==="map"&&(Du(),Lu())}Q("help").onclick=Q("guide").onclick=()=>Fs("guide","Field guide");Q("mapBtn").onclick=()=>Fs("map","Basin map");Q("people").onclick=()=>Fs("social","Explorers");Q("close").onclick=()=>Se.close();Q("peaceful").onclick=()=>Se.close();Q("adventure").onclick=()=>{pr({...Nt,asked:!0,gentle:!1}),Se.close()};Se.addEventListener("close",()=>{Nt.asked||pr({...Nt,asked:!0})});Q("back").onclick=()=>{qp(),Se.close()};Q("playSong").onclick=()=>{if(!bi)return Wt("Turn your sound on first, top right",3);if(ei(Nt,"music")===0)return Wt("Music is turned down to nothing",3);Te("playSong",kl.toggle()?"Stop the music":"Play the music")};Q("quality").onclick=()=>pr({...Nt,high:!Ns});Q("options").onclick=()=>Fs("options","Settings");Q("done").onclick=()=>Se.close();var Us=0,tv="",DE=new bt(16768938),LE=new bt(16754024),kE=new bt(16775410),UE=new bt(10009343);function NE(){let e=Hn.read(),{x:t,y:n,z:i,night:r,dusk:s,drift:o,moon:a}=c0(e,Us);Jt.cloudDrift.value=o,Jt.sun.value.set(t,n,i).normalize(),Jt.night.value=r,Jt.dusk.value=s,El.position.copy(Jt.sun.value),El.color.copy(DE).lerp(LE,s),El.intensity=(2.1-1.15*s)*(1-r),Jt.moon.value.set(a.x,a.y,a.z).normalize(),Jt.moonAge.value=a.age,Jt.moonlight.value=a.light,Lp.position.copy(Jt.moon.value),Lp.intensity=.52*r*a.light,Dp.color.copy(kE).lerp(UE,r),Dp.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,ry({night:r,dusk:s});let l=o0(e)+[""," \xB7 Evening preview"," \xB7 Morning preview"][Us];return l!==tv&&(Te("worldTime",l),tv=l),Us+"/"+Math.floor(e.hour*600)}Q("light").onclick=()=>{Us=(Us+1)%3,Te("light",["Evening light","Morning light","Live sky"][Us]),Wt(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][Us],3),Se.close()};var Ye,bv;Q("sound").onclick=()=>{Ye||(Ye=new AudioContext,uv.listen(Ye,()=>ei(Nt,"hearth")),ri.listen(Ye,()=>ei(Nt,"animals")),Yo.listen(Ye,()=>ei(Nt,"animals")),Oi.listen(Ye,()=>ei(Nt,"animals")),ur.listen(Ye,()=>ei(Nt,"animals")),si.listen(Ye,()=>ei(Nt,"animals")),bv=C0(Ye,e=>ei(Nt,e)),Zo.listen(Ye),kl.listen(Ye)),bi=!bi,bi?Ye.resume().then(kl.welcome):Ye.suspend(),Q("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(bi?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",e=>{if(Se.open&&!Q("packPage").hidden&&e.key.toLowerCase()==="i")return Se.close();if(Se.open||e.metaKey||e.altKey||e.ctrlKey&&e.key!=="Control")return;let t=e.key.toLowerCase();if(t===" "&&(e.preventDefault(),e.repeat||(hr=!0)),t==="h"&&(Q("ui").hidden=!Q("ui").hidden),t==="escape"&&(Q("ui").hidden=!1),!e.repeat){if(Yp.key(t),Lt.keyDown(t)){e.preventDefault();return}if(t==="k"&&wv(),t==="v"&&Zo.press(),t==="t"||t==="enter"){e.preventDefault(),Ul.open();return}t==="p"&&mv(),t==="x"&&_v(),t==="e"&&yv(),t==="j"&&(Pl=!0),t==="r"&&PE(),t==="f"&&Wt(mp(L),3),t==="g"&&RE(),t==="l"&&AE(),t==="m"&&Q("mapBtn").click(),t==="i"&&Fs("pack","What you carry"),t==="o"&&Q("options").click(),t==="?"&&Q("help").click()}fr[t]=!0});window.addEventListener("beforeunload",e=>{fr.control&&(e.preventDefault(),e.returnValue="")});window.onkeyup=e=>{delete fr[e.key.toLowerCase()],e.key.toLowerCase()==="v"&&Zo.release()};window.onblur=()=>{Zo.release(),Yp.release(),hr=!1,fr={},Vi=[0,0]};for(let[e,t]of[["lift"," "],["dive","c"]]){let n=Q(e);n.onpointerdown=i=>{i.preventDefault(),n.setPointerCapture(i.pointerId),fr[t]=!0,t===" "&&(hr=!0)},n.onlostpointercapture=()=>delete fr[t],n.oncontextmenu=i=>i.preventDefault()}var cr=Q("pad");cr.onpointerdown=e=>{cr.setPointerCapture(e.pointerId),cr.onpointermove(e)};cr.onpointermove=e=>{if(!cr.hasPointerCapture(e.pointerId))return;let t=cr.getBoundingClientRect(),n=e.clientX-t.left-51,i=e.clientY-t.top-51,r=Math.max(35,Math.hypot(n,i));Vi=[n/r,-i/r],cr.firstChild.style.transform="translate("+35*Vi[0]+"px,"+-35*Vi[1]+"px)"};cr.onlostpointercapture=()=>{Vi=[0,0],cr.firstChild.style.transform=""};for(let[e,t,n,i]of mr){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{lv(t,n,i),Se.close(),Wt(e,2)},Q("places").append(r)}function Du(){let e=Q("atlas").getContext("2d"),t=L.x/2,n=L.z/2,i=e.createImageData(520,420);for(let o=0;o<420;o++)for(let a=0;a<520;a++){let l=(a-260+t)*2,c=(o-210+n)*2,h=Y(l,c),u=It((Y(l+3,c)-h)*.11+.9,.58,1.26),d=h<=0?[55,121,144]:h>152?[226,232,221]:h>74?[159,147,126]:Oe(l*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];h>0&&h%20<1.1&&(u*=.8);let f=(o*520+a)*4;for(let p=0;p<3;p++)i.data[f+p]=d[p]*u;i.data[f+3]=255}e.putImageData(i,0,0),e.shadowColor="black",e.shadowBlur=4,e.font="bold 14px system-ui";function r(o,a,l,c="#fff"){e.fillStyle=c,e.fillText(l,o/2-t+255,a/2-n+215)}for(let[o,a,l]of mr)o==="Loch Sentinel"?r(-400,190,o):r(a+15,l-25,o);for(let o of Al)r(o.x,o.z,"\u25C6","#ff9a38");for(let{data:o}of Si.values())r(o.x,o.z,o.name,"#abfbff");e.font="22px sans-serif";for(let o of Lt.pieces)o.kind==="deck"&&r(o.x,o.z,"\u25AA","#acedda");L.tent&&r(L.tent.x,L.tent.z,"\u25B2","#ffda72");let s=(o,a,l)=>{let c=J1(L,o,520,420);e.textAlign="center",e.fillStyle=l,e.font="bold 20px system-ui",e.fillText(a,c.x,c.y+7),e.font="bold 13px system-ui",o.name&&e.fillText(o.name,Math.max(60,Math.min(460,c.x)),c.y>380?c.y-14:c.y+24),e.textAlign="left",e.font="22px sans-serif"};ar.forEach((o,a)=>o&&s(o,"\u2460\u2461\u2462"[a],"#ffe27a")),lr&&s(lr,"\u2620","#fff"),r(L.x,L.z,"\u25CF"),e.fillStyle="white",e.fillText("\u2191 N",15,31)}var FE=(e,t,n)=>{for(;e.children.length<t;)e.append(n());for(;e.children.length>t;)e.lastChild.remove();return[...e.children]};function Lu(){let e=Q("marks");e.replaceChildren(),ar.forEach((n,i)=>{if(!n)return;let r=document.createElement("div"),s=document.createElement("input"),o=document.createElement("button");s.value=n.name,s.maxLength=24,s.setAttribute("aria-label","Name of waypoint "+(i+1)),s.onchange=()=>{Z1(ar,i,s.value),Yr(),Du(),Lu()},o.textContent="Remove",o.onclick=()=>{ar[i]=null,Yr(),Du(),Lu()},r.append("\u2460\u2461\u2462"[i]+" ",s," "+Au(Math.hypot(n.x-L.x,n.z-L.z))+" ",o),e.append(r)});let t=ar.filter(n=>!n).length;Te("markHint",t?"Click the map to save a place. "+t+" of 3 left.":"All three are in use. Remove one to save another."),Q("markHere").disabled=!t}function Sv(e,t){Y1(ar,e,t)<0||(Yr(),Du(),Lu())}Q("atlas").onclick=e=>{let t=Q("atlas").getBoundingClientRect(),n=j1(L,(e.clientX-t.left)*520/t.width,(e.clientY-t.top)*420/t.height,520,420);Sv(n.x,n.z)};Q("markHere").onclick=()=>Sv(L.x,L.z);function OE(){let e=$1(L,ar,lr),t=FE(Q("pointers"),e.length,()=>document.createElement("span"));e.forEach((n,i)=>{let r=t[i];r.style.left=50+n.at*46+"%",r.style.top=n.row*40+"px",r.className=(n.id==="\u2620"?"skull":"")+(n.beyond?" beyond":"");let s=(n.beyond&&n.off<0?"\u2039 ":"")+(n.id==="\u2620"?"\u2620":"\u2460\u2461\u2462"[n.id-1])+(n.beyond&&n.off>0?" \u203A":"");r.firstChild||r.append(document.createElement("b"),document.createElement("i"));let[o,a]=r.children;o.textContent!==s&&(o.textContent=s),a.textContent!==Au(n.distance)&&(a.textContent=Au(n.distance)),r.title=n.name})}function Up(){lr&&Math.hypot(lr.x-L.x,lr.z-L.z)<4&&(lr=null,Yr(),Wt("This is where you died",3));let{x:e,z:t,yaw:n}=L,i=Y(e,t),r=(Math.round(-n*180/Math.PI)%360+360)%360,s=mr.slice().sort((a,l)=>Math.hypot(e-a[1],t-a[2])-Math.hypot(e-l[1],t-l[2]))[0];Te("region",Ol(e,t)?"Loch Sentinel":Math.hypot(e-s[1],t-s[2])>300?"Backcountry":s[0]),Te("bio",Bu(e,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Te("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Te("status",(In.laden?"Wood "+In.pack.wood+"   Stone "+In.pack.stone+`
`:"")+(L.tent?"\u25B3  Camp   "+Math.round(Math.hypot(L.tent.x-e,L.tent.z-t))+" m":"No camp yet")),Q("health").value=L.health,Q("water").value=L.thirst;let o="\u25CF".repeat(L.flask)+"\u25CB".repeat(4-L.flask);Q("flask").textContent!==o&&Te("flask",o),Q("food").value=L.hunger,Q("warm").hidden=!(L.warmth<99),Q("warmth").value=L.warmth,Q("frost").style.opacity=Math.max(0,Math.min(1,(35-L.warmth)/35)),Pu()}var Tv=Wh(),Si=new Map,Zp=new BroadcastChannel("farwater1"),zl=!1,ev=new Set;function Av(e){if(e.id===L.id)return;let t=Si.get(e.id);if(!t){let s=Ep(e.kind==="Agent"?2125682:5527962),o=Cp(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),Q("labels").append(a),Ce.add(s,o),t={avatar:s,s:o,tag:a,clock:e.moved===void 0?Wh():Tv,track:Hh(14,e.kind==="Agent"?5.6:14),walked:0},Si.set(e.id,t),s.position.set(e.x,0,e.z)}t.data=e;let n=e.moved??performance.now();e.moved===void 0&&t.clock.hear(n,performance.now()),t.track.push(n,e),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=e.name+(e.kind==="Agent"?" \xB7 AI":"")+(e.resting?e.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),Xp(t.s,e.tent),e.say&&Date.now()-e.say.when<15e3&&!ev.has(e.say.id)&&(ev.add(e.say.id),Ul.add(e.name,e.say.text,e.kind),r.textContent=e.say.text,e.say.voiced&&Zo.heard({id:e.id,at:()=>t.data},e.say.id),t.quiet=performance.now()+9e3)}Zp.onmessage=e=>Av(e.data);Q("nickname").value=L.name;Q("nickname").onchange=()=>{L.name=Q("nickname").value.trim()||"Explorer",Yr()};var Ul=H1({box:Q("talk"),log:Q("log"),form:Q("chat"),line:Q("line"),view:sv,hold(){Q("ui").hidden=!1,hr=!1,fr={},Vi=[0,0]},say:Ev});Q("speak").onclick=()=>Ul.open();var Zo=I0({say:Ev,toast:Wt,mark:e=>Te("mic",e),loud:()=>ei(Nt,"voices")});function Ev(e){L.say={text:e,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Ul.add(L.name,e,"self"),Zp.postMessage(L)}async function Cv(){try{let e=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...L,builder:Lt.builder,revision:Lt.revision,gathered:In.revision})});if(!t.ok)throw Error();let{players:n,site:i,picked:r,fires:s,gathered:o,wildlife:a,dogs:l,moved:c,small:h,snacks:u,ducks:d,fish:f,oogles:p,caught:x,beasts:g,bites:m,radio:M,elapsedMs:y}=await t.json();Hn.sample(y,e),Tv.hear(c,performance.now()),n.forEach(Av),Lt.update(i),qo.update(a,c),si.update(l,c),ri.update(h,u,c),Yo.update(d,c),ku.update(f,c),Oi.update(p,c),ur.update(g,m,c),xv(x),Bi.update(r),In.update(o),pv(s),oi.update(M),zl=!0}catch{zl=!1}setTimeout(Cv,zl?260:4500)}async function BE(){let e=await e0(location.protocol,Hn);Lt.start(e),qo.start(e),ri.start(e),Yo.start(e),si.start(e),ku.start(e),ur.start(e),Oi.start(e),Bi.start(e),In.start(e),e&&Cv()}BE();setInterval(()=>{Zp.postMessage(L);for(let[t,n]of Si)performance.now()-n.at>5500&&(Ce.remove(n.s,n.avatar),n.tag.remove(),Si.delete(t));let e=[...Si.values()].map(t=>t.data.name+" ("+t.data.kind+")");Te("count",e.length+1),Te("roster",[L.name+" (you)",...e].join(" \xB7 ")),Te("mode",zl?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function VE(e){let t=z=>fr[z]?1:0;L.yaw+=(t("arrowleft")-t("arrowright"))*e*1.55;let n=t("w")-t("s")+t("arrowup")-t("arrowdown")+Vi[1],i=t("d")-t("a")+Vi[0],r=Math.hypot(n,i),s=Math.sin(L.yaw),o=Math.cos(L.yaw),a=Lt.floor(L.x,L.z),l=0,c=t("c")||t("control");if((r>.01||hr)&&!Se.open&&(L.sit=null),r>.01&&!Se.open){let z=(i*o-n*s)/r,U=(-i*s-n*o)/r,P=Y(L.x+z,L.z+U)-a,F=e*(a<-.75?3.9:c?1.85:t("shift")||Math.hypot(...Vi)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,L.swimming||L.airborne?0:P),{distance:V}=An(L,F*z,F*U,Lt.walls,Lt.onDeck);l=F>0?Math.min(1,r)*V/F:0,K1+=V*2.56,a=Lt.floor(L.x,L.z)}if(!Se.open&&(x0(L,a,e,{jump:hr,up:t(" "),down:c,crouch:c}),hr=!1,V1(L,e,l),L.landed)){let z=yy(L.landed);z&&Wt("That was a long way down",3),lu(L,z),L.landed=0}Lt.draw(),OE();for(let z of In.draw()){let U=Math.hypot(z.x-L.x,z.z-L.z);if(bi&&Ye&&U<160)for(let P of[0,90,210])setTimeout(()=>iu(Ye,!1,{gain:1.6*(Nt.sound.all/100)**1.6/(1+(U/14)**2)}),P)}Lt.turn(e),qo.draw(e,vn),ri.draw(e,vn),Yo.draw(e,vn,ri.others),ku.draw(e,vn,si.about()),si.draw(e,vn),Oi.draw(e,vn,tn),ur.draw(e,vn);let h=ur.bitten();h&&!Se.open&&(lu(L,h,"Wolves got you"),Wt("A wolf bit you! \xB7 Fire, a roof, water, or R for your spray",3)),cv.draw(L.x,L.z,Bi.picked,Date.now());let u=Kx(L,Date.now());u&&Wt(u,3);let{says:d,died:f}=_y(L,e,{ground:Y(L.x,L.z),wet:L.swimming||Lt.floor(L.x,L.z)<-.35,night:Vl(Hn.read().hour).night,fire:tp(Lt.pieces,ai,L.x,L.z,Date.now()),roof:Es(Lt.pieces,L.x,L.z),thieves:Oi.list},Se.open);for(let[z,U]of d)Wt(z,U);L.cooties!==zp&&(zp=L.cooties,Q("goo").style.opacity=(zp||0)*.2),f&&bE(f),Q("pain").style.opacity=Math.max(L.sore>7.4?.7:0,Math.min(1,(40-L.health)/40)),L.look=tn;let p=[{id:"me",x:L.x,y:L.y,z:L.z,yaw:L.yaw,sit:L.sit,crouch:L.crouch,look:tn,light:L.light,lightUntil:L.lightUntil},...[...Si].map(([z,U])=>({id:z,x:U.avatar.position.x,y:U.avatar.position.y,z:U.avatar.position.z,yaw:U.avatar.rotation.y,sit:null,crouch:U.data.crouch,look:U.data.look,light:U.data.light}))];hv=uv.draw(Lt.pieces,ai,L,Date.now(),vn,p),fv.draw(p,L,Oi.hunger(),vn),bv?.draw(L,Hn.read()),oi.draw(e,vn,bi),kl.draw(L,Hn.read(),vn,{hush:ur.hunting||Oi.list.length>0||!!oi.song,away:Se.open||L.under}),Zo.draw(L);let x=Hp(L.x,L.z),g=Math.max(0,-L.y-Ii),m=Q("airPanel");if(m.hidden=!(L.swimming||L.air<Ko),!m.hidden){Q("oxygen").value=L.air;let z=L.air<9&&L.under;m.classList.toggle("urgent",z);let U=L.under?(z?"Low air \xB7 ":"")+"Air "+Math.ceil(L.air)+" s \xB7 "+g.toFixed(1)+" m \xB7 Hold Space / Rise":L.air<Ko?"Breathing \xB7 "+Math.ceil(L.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";Q("airText").textContent!==U&&Te("airText",U)}Q("lift").textContent!==(L.swimming?"Rise":"Jump")&&(Te("lift",L.swimming?"Rise":"Jump"),Te("dive",L.swimming?"Dive":"Duck")),Jt.under.value=L.under?1:0;let M=L.y;Sl.position.set(L.x,M,L.z);let y=Number.isFinite(L.sit);Sl.rotation.y=y?L.sit:L.yaw,Eu+=((y?.72:0)-Eu)*(1-Math.exp(-e*5)),Sl.stride(K1,l,L,vn);let v=t("z")&&!Se.open&&!L.under;or+=((v?1:0)-or)*(1-Math.exp(-e*11)),or<.004&&(or=0);let T=Nt.fov*(zE/Nt.fov)**or;Math.abs(oe.fov-T)>.01&&(oe.fov=ii.fov=T,oe.updateProjectionMatrix(),ii.updateProjectionMatrix()),Q("glasses").style.opacity=or,Q("ui").style.opacity=or?1-or:"";let w=Ru||or>.03||L.under||Es(Lt.pieces,L.x,L.z),S=4.35*Math.cos(tn),C=w?1:Rg(L.x,L.z,S*s,S*o,Lt.walls);Wo=Math.min(C,Wo+(1-Wo)*(1-Math.exp(-e*7)));let b=w?0:4.35*Wo,_=1-ve(.65,2.6,b);if(Sl.visible=!w&&b>.85,M-=Math.max(L.crouch*.54,Eu),oe.position.set(L.x+b*s*Math.cos(tn),L.under?Math.min(-.07,M+Ii):Math.max(.09,M+(w?Ii:2.08)-b*Math.sin(tn)),L.z+b*o*Math.cos(tn)),!w){for(let U=1;U<=9;U++){let P=b*U/9,F=L.x+P*s*Math.cos(tn),V=L.z+P*o*Math.cos(tn);if(Y(F,V)+.42-(M+2.08-P*Math.sin(tn))>.36&&U>2){oe.position.x=F,oe.position.z=V;break}}let z=Math.hypot(oe.position.x-L.x,oe.position.z-L.z);oe.position.y=Math.max(.44,Lt.floor(oe.position.x,oe.position.z)+.44,M+2.08-_*(2.08-Ii)-z*Math.tan(tn))}oe.rotation.order="YXZ";let E=Math.hypot(oe.position.x-L.x,oe.position.z-L.z),R=w?tn:Math.atan2(M+1.25-oe.position.y,E)+Math.atan2(.83,b);w||(R-=.15*(1-ve(2.8,3.4,E)),R+=(tn-R)*_),oe.rotation.set(R,L.yaw,0),oe.updateMatrixWorld();for(let z of Si.values()){let{avatar:U,tag:P}=z,F=z.track.read(z.clock.then(performance.now())),V=1-Math.exp(-e*14);U.position.x=F.x,U.position.z=F.z;let k=Y(U.position.x,U.position.z),W=Number.isFinite(z.data.y)?Math.max(k,F.y):Math.max(-1.31,k);U.position.y+=(W-U.position.y)*V;let $=Number.isFinite(F.sit)?F.sit:F.yaw;U.rotation.y+=Math.atan2(Math.sin($-U.rotation.y),Math.cos($-U.rotation.y))*V,z.walked+=F.pace*e*2.56,U.stride(z.walked,Math.min(1,F.pace/2.2),{...F,light:z.data.light},vn);let tt=U.position.clone();tt.y+=2.13,tt.project(oe),P.hidden=Math.abs(tt.z)>1||U.position.distanceTo(oe.position)>80,P.style.left=(tt.x+1)*50+"%",P.style.top=(1-tt.y)*50+"%"}return x}function _i(e){let t=Pp?Math.min(.1,(e-Pp)*.001):0;Pp=e,vn+=t,Jt.time.value=vn;let n=VE(t),i=[L.x,L.z,L.yaw,Math.round(Wo*1e3),L.y,Math.round(L.crouch*100),Math.round(Eu*50),n,tn,Ru,L.tent?.x,L.tent?.z,NE(),innerWidth,innerHeight,Ns,Nt.resolution,oe.fov,Si.size,Tl.size,Lt.stamp,qo.stamp,ri.stamp,Yo.stamp,ku.stamp,si.stamp,oi.stamp,cv.stamp,fv.stamp,Oi.stamp,ur.stamp,In.stamp,hv].join("|");if(Xo&&!Pl&&i===_i.sig&&Ho>=1&&(!Si.size||e-_i.at<460)){e-(_i.lastHud||0)>300&&(Up(),_i.lastHud=e),requestAnimationFrame(_i);return}if(_i.at=e,_i.sig=i,(Ho%6===0||Xo)&&Up(),!L.under&&(Ns||Xo||Se.open||Ho%2===0||Math.abs(L.yaw-(_i.lastYaw||0))>.05)){_i.lastYaw=L.yaw;let r=oe.getWorldDirection(new O);r.y*=-1,ii.position.copy(oe.position),ii.position.y*=-1,ii.up.set(0,-1,0),ii.lookAt(r.add(ii.position)),Ll.visible=!1,wi.setRenderTarget(Op),wi.render(Ce,ii),wi.setRenderTarget(null),Ll.visible=!0}if(wi.render(Ce,oe),Pl){Pl=!1;let[r]=ar.filter(s=>s&&Math.hypot(s.x-L.x,s.z-L.z)<60);d1(wi.domElement,f1(r?.name??Q("region").textContent,L),s=>{Wt(s?"Photo saved to your Downloads":"That photo didn\u2019t come out",3),Q("flash").classList.remove("on"),Q("flash").offsetWidth,s&&Q("flash").classList.add("on")})}Ho++,Ho===1&&(Q("load").style.display="none",Nt.asked||Fs("choice","How would you like to explore?")),requestAnimationFrame(_i)}requestAnimationFrame(_i);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
