(()=>{var bt=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ye=(e,t,n)=>e+(t-e)*n,_f=e=>e*e*(3-2*e),ie=(e,t,n)=>_f(bt((n-e)/(t-e)));function wt(e,t){let n=Math.imul(e,1597334677)^Math.imul(t,3812015801)^947;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function We(e,t){let n=Math.floor(e),i=Math.floor(t),r=_f(e-n),s=_f(t-i);return ye(ye(wt(n,i),wt(n+1,i),r),ye(wt(n,i+1),wt(n+1,i+1),r),s)}var Di=e=>46+Math.sin(e*.049)*11+Math.sin(e*.017)*28;function as(e,t){return 1-Math.abs(We(e,t)*2-1)}function Y(e,t){let n=e+We(t*.005,e*.005)*80-40,i=t+We(e*.006,t*.006)*60-30,r=Math.sqrt(e*e*.68+(t+155)**2),s=r-142+26*(We(e*.012,t*.012)-.5)+6*(We(e*.04,t*.04)-.5),o=We(e*.009,t*.009),a=We(t*.028,e*.028),l=We(e*.106,t*.106),c=s*.218+(o-.5)*ie(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),u=6+(We(n*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),d=as(n*.0027+1,i*.0027),f=as(n*.0067,i*.0067),p=as(n*.017,i*.017),x=Math.max(0,1-Math.hypot(n+114,(i+633)*1.05)/278,.82-Math.hypot(n+232,i+588)/235,.73-Math.hypot(n-25,i+575)/206,.69-Math.hypot(n-132,i+685)/211,.91-Math.hypot(n-387,i+479)/300,.88-Math.hypot(n+496,i+324)/295,.76-Math.hypot(n-403,i-168)/300),g=Math.max(x,ie(.48,.9,We(i*.0015,n*.0015))*ie(330,780,r)*.84),m=g*(138+150*d+87*f+53*p+28*as(n*.052,i*.052)+5*as(e*.12,t*.12)),M=ye(c,u,ie(186,330,r))+m*.91,v=ie(160,258,r)*(1-ie(254,370,r));if(M+=v*(20+19*o+14*a+4*l)*(1-ie(-120,0,t)),M+=g*23*(as((e+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(M+=ie(-245,-332,t)*(1-ie(-330,-500,t))*(10+32*as(n*.007,i*.004))),t>-90&&t<450){let y=Math.abs(e-Di(t))+(a-.5)*3;M=ye(M,Math.min(M,-1.12+.3*y+.008*y*y+.4*(l-.5)),(1-ie(310,450,t))*ie(-90,-26,t)*(1-ie(14,42,y)))}return M}var J0=(e,t)=>Y(e,t)<.68;function wf(e,t){let n=Y(e,t);return n>150?"High snowfields":n>82?"Alpine ridge":n<0?"Open water":n<2?"Water\u2019s edge":We(e*.008+31,t*.008)>.54?"Fir forest":e>180?"Golden steppe":"Wildflower meadow"}var Sr=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],cc=(e,t)=>e>-1480&&e<-100&&t>-290&&t<760&&Math.sqrt(e*e*.68+(t+155)**2)>250&&Y(e,t)<0;function Tr(e,t){let n=Math.round(e/68),i=Math.round(t/68),r=[];for(let s=n-2;s<=n+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*wt(s,o)-18,l=o*68+36*wt(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=Y(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-e,l-t)})}return r.sort((s,o)=>s.d-o.d)}var ls=.055;function j0(e,t,n){let i=n?.32:ls+(1.5-ls)*ie(5,7.5,t);return ls+(i-ls)*ie(12,44,e)}function K0(e,t,n){let i=e.matrixWorld.elements;e.getWorldDirection(n),n.y*=-1,t.position.copy(e.position),t.position.y*=-1,t.up.set(i[4],-i[5],i[6]),t.lookAt(n.add(t.position))}var Q0=(e,t,n,i,r)=>e<=i*(Math.abs(t)+r*Math.abs(n))+1e-5;function tm(e){if(new URLSearchParams(location.search).get("stats")!=="1")return null;let t=document.createElement("output");t.style.cssText="position:fixed;z-index:40;top:66px;right:16px;background:#07151ed9;color:#ecf2dc;font:13px monospace;padding:9px;pointer-events:none;white-space:pre",document.body.appendChild(t);let n=e.getContext(),i=n.getParameter(n.SAMPLES),r=e.info;r.autoReset=!1;let s=performance.now(),o=0,a=0,l=s;return{begin(){r.reset()},end(c,h,u){o++,a=Math.max(a,c-l),l=c,!(c-s<800)&&(t.textContent=Math.round(1e3*o/(c-s))+" fps   slowest "+Math.round(a)+` ms
`+r.render.calls+" draws   "+Math.round(r.render.triangles/1e3)+`k triangles
Reflection `+(h?"rendered":"skipped")+"   "+i+"\xD7 MSAA   near "+u.toFixed(3)+" m",o=a=0,s=c)}}}async function em(e,t,n=fetch){if(e!=="http:"&&e!=="https:")return!1;try{let i=performance.now(),r=await n("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var we=96,hc=(e,t)=>We(e*.25,t*.25),Bn=(e,t)=>{let n=wt(e,t)*2147483647|0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296},Ye=(e,t)=>We(e*.008+31,t*.008);function ro(e,t,n=Bn(e+658,t),i=395){let r=[],s=e*we,o=t*we;function a(l,c,h,u,d,f,p=!1){r.push({id:Math.round(l*100)+","+Math.round(h*100),x:l,y:c,z:h,size:u,angle:d,shade:f,planted:p,radius:.045+u*.013})}for(let l=0;l<i;l++){let c=s+n()*we,h=o+n()*we,u=n(),d=n(),f=n()*Math.PI,p=n(),x=Ye(c,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let g=Y(c,h);if(g<1.3||g>108+p*23||Math.hypot(c-63,h-70)<6)continue;let m=5+d*10+3*x;a(c,g-.59,h,m,f,p)}if(e===0&&t===-1||e===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/we)===e&&a(l,Y(l,c)-.32,c,h,0,.55,!0);return r}function ba(e){let t=Math.round(e.x*100),n=Math.round(e.z*100),i=wt(t+48,n-29);return{spread:(i<.32?.168:i<.72?.216:.254)*(.94+.12*wt(n,t)),skirt:i<.32?.19:i<.72?.125:.095,turn:e.angle+wt(n+371,t)*Math.PI}}var m_=["north","northeast","east","southeast","south","southwest","west","northwest"];function Li(e,t){return(Math.atan2(e,-t)*180/Math.PI+360)%360}var Ui=e=>m_[Math.round(e/45)%8];function nm(e,t){return t>-26&&t<310&&Math.abs(e-Di(t))<14}var im=(e,t)=>cc(e,t)?{name:"Loch Sentinel"}:{};function rm(e,t,n=40){if(Y(e,t)<0)return{distance:0,bearing:null,toward:"here",flowing:nm(e,t),...im(e,t)};for(let i=2;i<=n;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(Y(e+l,t+c)<0){let h=Li(l,c);s||(s={distance:i,bearing:Math.round(h),toward:Ui(h),flowing:nm(e+l,t+c),...im(e+l,t+c)})}}if(s)return s}return null}function Tf(e){let t=7.25+Math.max(0,e)*24/18e6,n=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:n,hour:i,phase:r}}var Sa=({day:e,hour:t})=>((e-1)*24+t-7.25)*18e6/24;function sm({day:e,hour:t,phase:n}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=Af({day:e,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${e} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${n}${a}`}function om(e,t=Date.now,n=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=n(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return Tf(i===void 0?t()-e:n()-i)}}}var bf=8,am=10,g_=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],Sf=(e,t)=>(e%t+t)%t,Af=({day:e,hour:t})=>g_[Sf((t<5?e-1:e)-am,bf)];function x_({day:e,hour:t}){let n=Sf(e-1+t/24-am,bf)/bf,i=uc(Sf(t-24*n,24)),r=(1+Math.cos(2*Math.PI*n))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:n,lit:r,light:r*s*s*(3-2*s)}}function uc(e){let t=(e-6)*Math.PI/12,n=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*n,z:1.1*n-.88,dusk:1-i(Math.abs(n)/.44),night:1-i((n+.26)/.33)}}function y_({day:e,hour:t}){return((e-1)*24+t-7.25)*18e6/24e3*95e-5%10}var Ef=(e,t)=>t===1?17.5:t===2?7.25:e.hour;function lm(e,t=0){let n=Ef(e,t);return{...uc(n),drift:y_(e),moon:x_({day:e.day,hour:n})}}var cs=1e3,hs={wolf:{name:"a wolf howling",slot:480*cs,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*cs,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*cs,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},Ta=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],v_=(e,t)=>{for(let n=0;n<e.length;n+=2){let[i,r]=[e[n],e[n+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},Cf=["wolf","owl","thrush"],Rn=(e,t,n,i)=>wt(t*31+i,Cf.indexOf(e)*7919+n);function M_(e,t,n){let{cell:i,share:r}=hs[e],s=Cf.indexOf(e)*101;if(wt(t+s,n-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*wt(t*13+o,n+57))*i,l=(n+.1+.8*wt(t+91,n*13+o+s))*i,c=Y(a,l);if(c>1.3&&c<105&&Ye(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|n&1023}}return null}var so=new Map;function __(e,t,n){let{cell:i,reach:r}=hs[e],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((n-r)/i);a<=Math.floor((n+r)/i);a++){let l=e+o+","+a;so.has(l)||(so.size>4e3&&so.clear(),so.set(l,M_(e,o,a))),so.get(l)&&s.push(so.get(l))}return s}function*w_(e){let{slot:t,chance:n}=hs.wolf;if(Rn("wolf",e,0,0)>n)return;let i=e*t+Rn("wolf",e,0,1)*t*.75,r=Math.floor(Rn("wolf",e,0,2)*Ta.length),s=1+Math.floor(Rn("wolf",e,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=Ta[r],c=(Rn("wolf",e,o,4)-.5)*90,h=(Rn("wolf",e,o,5)-.5)*90;yield{at:i,x:a+c,y:Y(a+c,l+h)+1,z:l+h,id:`wolf:${e}:${o}`},i+=(10+9*Rn("wolf",e,o,6))*cs,Rn("wolf",e,o,7)<.45&&(r=(r+1+Math.floor(Rn("wolf",e,o,8)*(Ta.length-1)))%Ta.length)}if(Rn("wolf",e,0,10)<.3){let[o,a]=Ta[r];yield{at:i+4*cs,x:o,y:Y(o,a)+1,z:a,id:`wolf:${e}:pack`,kind:"pack"}}}function b_(e,t){let{reach:n,shy:i}=hs[e];return t>=n||t<i?0:(1-t/n)**1.4}function Rf(e,t,n,i){let r=[];function s(o,a,l){if(a.at<=e||a.at>t||a.at<0||!v_(hs[o].hours,Tf(a.at).hour))return;let c=Math.hypot(a.x-n,a.z-i),h=b_(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of Cf){let{slot:a,chance:l}=hs[o];for(let c=Math.max(0,Math.floor(e/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of w_(c))s(h.kind||o,h,Rn("wolf",c,1,9));else for(let h of __(o,n,i))Rn(o,c,h.who,0)>l||s(o,{at:(c+.85*Rn(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},Rn(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function cm(e,t,n,i=90*cs){return Rf(e-i,e,t,n).reverse().map(r=>({heard:hs[r.kind].name,toward:Ui(Li(r.x-t,r.z-n)),from:r.d<40?"close by":r.d<400?"some way off":"far away",secondsAgo:Math.round((e-r.at)/cs)}))}function If(e,t,n){let i=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate);return n(i.getChannelData(0),e.sampleRate),i}function Ar(e,t){let n=t.x-e.x,i=t.z-e.z,r=Math.cos(e.yaw),s=Math.sin(e.yaw);return{x:n*r-i*s,y:(t.y??0)-(e.y??0),z:n*s+i*r}}function hm(e){let t=e.createPanner(),n=e.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,n.gain.value=0;let i=If(e,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[l+u]+=(Math.random()*2-1)*c*Math.exp(-u/h)}}),r=If(e,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=e.createBufferSource(),l=e.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(n),a.start()}return n.connect(t).connect(e.destination),{out:t,gain:n,audio:e}}function dc(e,t="sounds/squirrel.ogg",n=2.5){let i=e.createPanner(),r=e.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=n,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(e.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>e.decodeAudioData(s)).then(s=>{let o=e.createBufferSource();o.buffer=If(e,T_(s.duration),a=>A_(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:e}}var S_=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],um=e=>e>8?[{rate:1,rest:.8}]:S_,T_=e=>um(e).reduce((t,{rate:n,rest:i})=>t+e/n+i,0);function A_(e,t){let n=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of um(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&n+c<e.length;c++){let h=c*s,u=Math.floor(h),d=Math.min(1,c/l,(a-c)/l);e[n+c]=(i[u]+(i[u+1]-i[u])*(h-u))*d}n+=a+Math.floor(o*r)}}var Ki={count:12,long:1.4,reach:1.9,beat:.85};function fm(e=Math.random){let t=null,n=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(n=Ki.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(n=Math.min(n+a,Ki.reach),!a||n<Ki.reach||o-i<Ki.beat)?null:(n=0,i=o,r=(r+1+Math.floor(e()*(Ki.count-1)))%Ki.count,r)}}function dm(e){if(!(e>0))return{shallow:0,deep:0};let t=ie(2.5,13,e);return{shallow:1-.65*t,deep:t}}var fc=new Map;async function pm(e,t,n,i,r,s=6){try{fc.has(t)||fc.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>e.decodeAudioData(h)));let o=e.createBufferSource(),a=e.createGain(),l=e.createPanner(),c=Ar(n,i);o.buffer=await fc.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(e.destination),o.onended=()=>l.disconnect(),o.start()}catch{fc.delete(t)}}function oo({out:e,gain:t,audio:n},i,r,s){let o=n.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=Ar(i,r);e.positionX.setTargetAtTime(a.x,o,.06),e.positionY.setTargetAtTime(a.y,o,.06),e.positionZ.setTargetAtTime(a.z,o,.06)}var mm=e=>ie(4.8,6,e)*(1-ie(18,19.4,e))*(1-.5*ie(8,11,e));var ao=30,us=-1.31,Fi=1.62;function pc(e,t){Object.assign(e,{y:Math.max(t,us),vy:0,air:ao,swimming:t<us,under:!1,airborne:!1,crouch:0})}function gm(e,t,n,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-us,c=Math.max(t,us);if(Number.isFinite(e.y)||pc(e,t),i&&!e.airborne&&!e.swimming&&!l&&t>-.65&&(e.vy=5.35,e.airborne=!0),e.airborne&&(e.y+=e.vy*n-5.6*n*n,e.vy-=11.2*n,e.y<=c&&e.vy<=0&&(e.y=c,l||(e.landed=-e.vy),e.vy=0,e.airborne=!1)),e.swimming=l&&!e.airborne,!e.airborne)if(e.swimming){let h=r?3.6:s?-2.65:0;e.y=bt(Math.min(e.y,us)+h*n,t,us),!r&&!s&&e.y>-Fi&&(e.y=Math.min(us,e.y+n*1.2))}else e.y=t;return e.crouch+=((o&&t>-.48&&!e.airborne?1:0)-e.crouch)*(1-Math.exp(-n*15)),e.under=e.swimming&&e.y+Fi<0,e.air=bt(e.air+n*(e.under?-1:8),0,ao),e.air<=0}var mc=Math.PI*2,ym=e=>e*e*(3-2*e);function xm(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*ym((t-i)/(s-i))}return e.at(-1)[1]}function Aa(e,t,n,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:u=0,wander:d=6e-4},f){let p=Math.floor(i*t),x=Math.floor(n*t),g=f()*mc,m=o.slice(),M=0,v=0,y=0,S=0,b=0;for(let w=0;w<p&&x+w<e.length;w++){let C=w/t;v+=(f()-.5)*d-v*4e-4,b+=(f()*2-1-b)*.004;let _=xm(r,C)*(1+l*Math.sin(mc*c*C+g)+v+b*u*.12);if(M+=mc*_/t,a&&w%64===0)for(let A=0;A<o.length;A++){m[A]=0;for(let[z,R,U]of a)m[A]+=o[A]*U*Math.exp(-(((_*(A+1)-z)/R)**2))}let T=0;for(let A=0;A<o.length;A++)_*(A+1)<t*.46&&(T+=m[A]*Math.sin(M*(A+1)+b*u*(A+1)*4));y+=(f()*2-1-y)*.25,S+=(y-S)*.2,e[x+w]+=(T*(1+b*u*5)+(y-S*.5)*h)*xm(s,C)}}var gc=(e,t)=>new Float32Array(Math.floor(e*t));function Er(e,t=.9){let n=0;for(let i of e)n=Math.max(n,Math.abs(i));if(n)for(let i=0;i<e.length;i++)e[i]*=t/n;return e}function vm(e,t){let n=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,n*.5],[i,n]],l=gc(o+.1,e);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,n*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,n*.93],[o,n*.45]),Aa(l,e,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Er(l)}function Mm(e,t){let n=300+60*t(),i=gc(4,e);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])Aa(i,e,r,{seconds:s,pitch:[[0,n*o*.93],[s*.3,n*o],[s,n*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Er(i)}function _m(e,t){let n=gc(10,e),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();Aa(n,e,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let u=s*l[Math.floor(t()*6)],d=u*(t()<.5?1.16:.84),f=.07+.13*t(),p=(.35+.5*t())*(1-h/(c+2));Aa(n,e,a,{seconds:f,pitch:[[0,u],[f*.45,d],[f,u*1.02]],loud:[[0,0],[f*.35,p],[f,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&Aa(n,e,a+.015,{seconds:f,pitch:[[0,d*1.26],[f,u*1.31]],loud:[[0,0],[f*.5,p*.4],[f,0]],tones:[1]},t),a+=f*(.75+.5*t())}i+=2.7+.8*t()}return Er(n)}function wm(e,t,n){let i=Math.floor(t*.8),r=Math.floor(e*t),s=new Float32Array(r+i);n(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Er(s.slice(0,r),.8)}var bm=(e,t)=>wm(11,e,n=>{let i=0,r=0;for(let s=0;s<n.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,n[s]=(i-r)*(.34+.07*Math.sin(s/e*1.9)+.05*Math.sin(s/e*5.3));for(let s=0;s<n.length/e*46;s++){let o=Math.floor(t()*(n.length-e*.12)),a=320+1250*t()**1.8,l=e*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),u=0;for(let d=0;d<l*5;d++)u+=mc*a*(1+h*d)/e,n[o+d]+=Math.sin(u)*c*Math.min(1,d/(e*.0015))*Math.exp(-d/l)}}),Sm=(e,t)=>wm(17,e,n=>{let i=0;for(;i<n.length/e-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*e;l++){let c=Math.floor(i*e)+l;if(c>=n.length)break;let h=l/(s*e),u=h<.3?ym(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,n[c]+=(o-a)*u*r}i+=1.5+1.7*t()}});function Pf(e,t,n=3.2){let i=gc(n,e),r=0;for(let o=0;o<i.length;o++){let a=o/e;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/e),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*e),l=1.1*Math.exp(-a/e);for(let c=0;c<e*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(e*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var xc=22050,Tm={wolf:vm,owl:Mm,thrush:_m},Am=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],E_={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function Em(e,t=()=>1){let n=e.createBiquadFilter(),i=e.createGain(),r=e.createConvolver(),s=Math.random;n.type="lowpass",n.frequency.value=2e4,i.connect(n).connect(e.destination);let o=(k,F=xc)=>{let N=e.createBuffer(k.length,k[0].length,F);return k.forEach((D,q)=>N.copyToChannel(D,q)),N},a=Object.fromEntries(["wind","streams","animals"].map(k=>[k,e.createGain()]));for(let k in a)a[k].connect(i);r.normalize=!1;let l=e.sampleRate;r.buffer=o([Pf(l,s),Pf(l,s)],l),r.connect(a.animals);let c=()=>{let k=e.createPanner();return k.panningModel="HRTF",k.rolloffFactor=0,k};function h(k,F,N,D=.06){let q=Ar(F,N),V=Math.hypot(q.x,q.y,q.z)||1,$=e.currentTime;k.positionX.setTargetAtTime(q.x/V,$,D),k.positionY.setTargetAtTime(q.y/V,$,D),k.positionZ.setTargetAtTime(q.z/V,$,D)}function u(k,F){let N=e.createBufferSource(),D=e.createGain();return N.buffer=o([k]),N.loop=!0,D.gain.value=0,N.connect(D).connect(F),N.start(0,s()*N.buffer.duration),D}let d=new Float32Array(xc*9);for(let k=0;k<d.length;k++)d[k]=s()-.5;let f=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:k,hz:F,sway:N,every:D})=>{let q=e.createBiquadFilter(),V=e.createOscillator(),$=e.createGain();return q.type=k,q.frequency.value=F,q.Q.value=.5,V.frequency.value=1/D,$.gain.value=F*N,V.connect($).connect(q.frequency),V.start(),q.connect(a.wind),u(d,q)}),p=[{flowing:!0,make:bm,reach:38,gain:.5},{flowing:!1,make:Sm,reach:16,gain:.3}].map(k=>{let F=c();return F.connect(a.streams),{...k,p:F,level:u(k.make(xc,s),F)}}),x=(k,F)=>fetch("sounds/"+k).then(N=>N.ok?N.arrayBuffer():Promise.reject(N.status)).then(N=>e.decodeAudioData(N)).then(N=>{let D=e.createBufferSource(),q=e.createGain();return q.gain.value=0,D.buffer=N,D.loop=!0,D.connect(q).connect(F),D.start(0,s()*N.duration),q}).catch(()=>null),g=null,m=null,M=null;x("forest-day.ogg",a.animals).then(k=>g=k),x("underwater.ogg",e.destination).then(k=>m=k),x("deep.ogg",e.destination).then(k=>M=k);let v={wolf:[],owl:[],thrush:[],pack:[]},y=[1,2,3].flatMap(()=>Object.keys(Tm));function S(){let k=y.shift();k&&(v[k].push(o([Tm[k](xc,s)])),setTimeout(S,120))}S();function b(k,F,N){let D=k.sampleRate,q=Math.floor(F*D),V=Math.min(k.length-q,Math.floor(N*D)),$=new Float32Array(V),it=D*.12;for(let ut=0;ut<k.numberOfChannels;ut++){let Gt=k.getChannelData(ut);for(let kt=0;kt<V;kt++)$[kt]+=Gt[q+kt]}Er($);for(let ut=0;ut<V;ut++)$[ut]*=Math.min(1,ut/it,(V-1-ut)/(it*3));return o([$],D)}let w={wolf:[],thrush:[],pack:[]};for(let k of new Set(Am.map(F=>F[1])))fetch("sounds/"+k).then(F=>F.ok?F.arrayBuffer():Promise.reject(F.status)).then(F=>e.decodeAudioData(F)).then(F=>{for(let[N,D,q,V]of Am)D===k&&w[N].push(b(F,q,V))}).catch(()=>{});let C=new Set;function _(k,F){let N=w[k.kind]?.length?w[k.kind]:v[k.kind].length?v[k.kind]:k.kind==="pack"?v.wolf:[];if(!N.length)return;let{gain:D,echo:q,dulls:V}=E_[k.kind],$=e.createBufferSource(),it=e.createBiquadFilter(),ut=e.createGain(),Gt=e.createGain(),kt=c();$.buffer=N[Math.floor(k.at%1009/1009*N.length)],$.playbackRate.value=.94+.12*((k.seed*7+k.at%977/977)%1),it.type="lowpass",it.frequency.value=Math.max(900,9e3/(1+k.d/V)),ut.gain.value=D*k.loud,Gt.gain.value=D*k.loud*q*(.5+Math.min(1,k.d/900)),$.connect(it),it.connect(ut).connect(kt).connect(a.animals),it.connect(Gt).connect(r);let j={p:kt,at:k};C.add(j),h(kt,F,k,.001),$.onended=()=>{C.delete(j),kt.disconnect(),Gt.disconnect()},$.start()}let T=null,A=fm(s);fetch("sounds/strokes.ogg").then(k=>k.ok?k.arrayBuffer():Promise.reject(k.status)).then(k=>e.decodeAudioData(k)).then(k=>T=k).catch(()=>{});function z(k){let F=e.createBufferSource(),N=e.createGain();F.buffer=T,F.playbackRate.value=.94+.12*s(),N.gain.value=1.5*t("streams")*(.7+.3*s()),F.connect(N).connect(e.destination),F.onended=()=>N.disconnect(),F.start(0,k*Ki.long,Ki.long-.02)}let R=null,U=0;return{calling:C,real:w,draw(k,F){for(let{p:j,at:tt}of C)h(j,k,tt);let N=e.currentTime,D=A(k,N);D!==null&&T&&e.state==="running"&&z(D);for(let j in a)a[j].gain.setTargetAtTime(t(j),N,.08);if(N<U||e.state!=="running")return;U=N+.25,n.frequency.setTargetAtTime(k.under?420:2e4,N,.12),i.gain.setTargetAtTime(k.under?.5:1,N,.12);let q=dm(k.under?-(k.y+Fi):0),V=k.under?.4:.12;m?.gain.setTargetAtTime(1.4*q.shallow*t("streams"),N,V),M?.gain.setTargetAtTime(1.6*q.deep*t("streams"),N,V);let $=Y(k.x,k.z),it=$>1?ie(.42,.62,Ye(k.x,k.z)):0,ut=ie(30,130,$);f[0].gain.setTargetAtTime(.12+.2*ut,N,1.5),f[1].gain.setTargetAtTime(.012+.075*it+.06*ut,N,1.5),g?.gain.setTargetAtTime(.75*mm(F.hour)*(.12+.88*it)*(1-ut),N,2);let Gt=rm(k.x,k.z);for(let j of p){let tt=Gt&&Gt.flowing===j.flowing?Math.max(0,1-Gt.distance/j.reach):0;if(j.level.gain.setTargetAtTime(j.gain*tt**1.7,N,.4),tt){let Mt=(Gt.bearing??0)*Math.PI/180,Xt=Math.max(Gt.distance,.01);h(j.p,k,{x:k.x+Math.sin(Mt)*Xt,y:(k.y??0)-1,z:k.z-Math.cos(Mt)*Xt},.3)}}let kt=Sa(F);if((R===null||kt<R-1e3||kt-R>4e3)&&(R=kt-250),kt>R){for(let j of Rf(R,kt,k.x,k.z))_(j,k);R=kt}}}}var C_=60,R_=e=>Math.max(0,Math.min(1,3.2/Math.max(e,3.2)))*Math.max(0,Math.min(1,(C_-e)/15)),Ea=16e3;function I_(e,t=Ea){let n=new DataView(new ArrayBuffer(44+e.length*2)),i=(r,s)=>[...s].forEach((o,a)=>n.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),n.setUint32(4,36+e.length*2,!0),i(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,e.length*2,!0),e.forEach((r,s)=>n.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),n.buffer}function P_(e,t=Ea){if(e.length<t*.3)return!1;let n=Math.floor(t/20),i=0;for(let r=0;r+n<=e.length;r+=n){let s=0;for(let o=r;o<r+n;o++)s+=e[o]**2;Math.sqrt(s/n)>.008&&i++}return i>=4}function Cm(e,t=Ea){let n=0,i=0;for(let r of e)n=Math.max(n,Math.abs(r)),i+=r*r;return{seconds:e.length/t,loud:Math.sqrt(i/(e.length||1)),peak:n}}function z_(e){let{peak:t}=Cm(e),n=t>.001?Math.min(20,.85/t):1;return n>1.05?e.map(i=>i*n):e}async function k_(e,{limit:t=4e3,every:n=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=n){if(s=e().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(n)}return!1}function Rm({say:e,toast:t,mark:n,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(y,S){if(!o)return;let b=(s.get(y.id)||Promise.resolve()).then(()=>c(y,S)).catch(()=>{});s.set(y.id,b)}async function c(y,S){let b=await fetch("/trail/voice/"+encodeURIComponent(S));if(!b.ok)return;let w=await o.decodeAudioData(await b.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),_=o.createGain(),T=o.createPanner();T.panningModel="HRTF",T.rolloffFactor=0,_.gain.value=0,C.buffer=w,C.connect(_).connect(T).connect(o.destination);let A={speaker:y,gain:_,side:T};r.set(S,A),h(A,.001),await new Promise(z=>{C.onended=z,C.start()}),r.delete(S),T.disconnect()}function h({speaker:y,gain:S,side:b},w=.08){if(!a)return;let C=y.at(),_=Ar(a,C),T=Math.hypot(_.x,_.y,_.z)||1,A=o.currentTime;S.gain.setTargetAtTime(1.1*i()*R_(T)*(a.under?.25:1),A,w),b.positionX.setTargetAtTime(_.x/T,A,w),b.positionY.setTargetAtTime(_.y/T,A,w),b.positionZ.setTargetAtTime(_.z/T,A,w)}let u;function d(y,S){let b=o?.state==="running"?o:u||=new AudioContext,w=b.createOscillator(),C=b.createGain(),_=b.currentTime;w.frequency.setValueAtTime(y,_),w.frequency.linearRampToValueAtTime(S,_+.07),C.gain.setValueAtTime(0,_),C.gain.linearRampToValueAtTime(.09,_+.008),C.gain.linearRampToValueAtTime(0,_+.08),w.connect(C).connect(b.destination),w.start(_),w.stop(_+.09)}let f=!1,p=!1,x="",g=null;async function m(){if(f||p)return;f=!0;let y;try{y=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return f=!1,t("The browser needs your OK to use the microphone")}let S=()=>y.getTracks().forEach(R=>R.stop());if(x=y.getAudioTracks()[0]?.label||"unnamed",!f)return S();n("One moment\u2026");let b=o||(u||=new AudioContext),w=b.createAnalyser(),C=b.createMediaStreamSource(y),_=new Float32Array(w.fftSize);await b.resume(),C.connect(w);let T=await k_(()=>f?(w.getFloatTimeDomainData(_),_):[1]);if(C.disconnect(),!f||!T){S(),n(""),f=!1,T||t("No sound from the microphone. Is it muted?");return}let A=new MediaRecorder(y),z=[];A.ondataavailable=R=>z.push(R.data),A.onstop=async()=>{S(),d(660,440),n(""),p=!0;try{await v(new Blob(z,{type:A.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}p=!1,n("")},A.onstart=()=>{d(620,930),n("Listening \xB7 let go of V when you\u2019re done")},A.start(),g=A,setTimeout(()=>g===A&&M(),28e3)}function M(){f=!1;let y=g;g=null,y?.state==="recording"&&setTimeout(()=>y.state==="recording"&&y.stop(),400)}async function v(y){let S=o||new AudioContext,b=await S.decodeAudioData(await y.arrayBuffer());o||S.close();let w=new OfflineAudioContext(1,Math.max(1,Math.ceil(b.duration*Ea)),Ea),C=w.createBufferSource();C.buffer=b,C.connect(w.destination),C.start();let _=(await w.startRendering()).getChannelData(0),T=Cm(_);if(console.info("Microphone:",x,T.seconds.toFixed(1)+" s, loudness "+T.loud.toFixed(3)+", peak "+T.peak.toFixed(2)),!P_(_))return t("I didn\u2019t hear anything. Hold V while you talk");n("\u2026");let A=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:I_(z_(_))});if(A.status===404)return t("This shore has no ears yet. Press T to type");if(!A.ok)throw Error();let{text:z}=await A.json();for(;z;){let R=z.length<=200?z:z.slice(0,z.lastIndexOf(" ",200)+1||200);e(R.trim()),z=z.slice(R.length),z&&await new Promise(U=>setTimeout(U,700))}}return{press:m,release:M,heard:l,listen:y=>o=y,draw(y){a=y;for(let S of r.values())h(S)}}}var ng=0,dd=1,ig=2;var pd=1,rg=2,Vi=3,or=0,An=1,Te=2,cr=0,xs=1,Vr=2,md=3,gd=4,sg=5,Ur=100,og=101,ag=102,lg=103,cg=104,hg=200,ug=201,fg=202,dg=203,Hc=204,Wc=205,pg=206,mg=207,gg=208,xg=209,yg=210,vg=211,Mg=212,_g=213,wg=214,fh=0,dh=1,ph=2,ys=3,mh=4,gh=5,xh=6,yh=7,vh=0,bg=1,Sg=2,hr=0,Tg=1,Ag=2,Eg=3,Cg=4,Rg=5,Ig=6,Pg=7;var xd=300,Ts=301,As=302,Mh=303,_h=304,ul=306,vs=1e3,Dr=1001,Xc=1002,In=1003,zg=1004;var fl=1005;var tn=1006,wh=1007;var Gr=1008,dl=1008,bi=1009,yd=1010,vd=1011,Lo=1012,bh=1013,Hr=1014,Si=1015,Uo=1016,Sh=1017,Th=1018,Fo=1020,Md=35902,_d=35899,wd=1021,bd=1022,oi=1023,Eo=1026,No=1027,Oo=1028,Ah=1029,Sd=1030,Eh=1031;var Ch=1033,pl=33776,ml=33777,gl=33778,xl=33779,Rh=35840,Ih=35841,Ph=35842,zh=35843,kh=36196,Dh=37492,Lh=37496,Uh=37808,Fh=37809,Nh=37810,Oh=37811,Bh=37812,Vh=37813,Gh=37814,Hh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,Zh=37820,$h=37821,Jh=36492,jh=36494,Kh=36495,Qh=36283,tu=36284,eu=36285,nu=36286;var Na=2300,qc=2301,Gc=2302,rd=2400,sd=2401,od=2402;var kg=3200,Dg=3201;var iu=0,Lg=1,Ti="",sn="srgb",Ms="srgb-linear",Oa="linear",ve="srgb";var gs=7680;var ad=519,Ug=512,Fg=513,Ng=514,Td=515,Og=516,Bg=517,Vg=518,Gg=519,Yc=35044,ru=35048;var Ad="300 es",vi=2e3,Ba=2001;var ar=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zf=Math.PI/180,Va=180/Math.PI;function Lr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ae(e,t,n){return Math.max(t,Math.min(n,e))}function D_(e,t){return(e%t+t)%t}function kf(e,t,n){return(1-n)*e+n*t}function Ni(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function be(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Ot=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=p,t[n+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let S=Math.sqrt(v),b=Math.atan2(S,m*M);g=Math.sin(g*b)/S,a=Math.sin(a*b)/S}let y=a*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[n]=a*p+h*u+l*f-c*d,t[n+1]=l*p+h*d+c*u-a*f,t[n+2]=c*p+h*f+a*d-l*u,t[n+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Im.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this.z=ae(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this.z=ae(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Df.copy(this).projectOnVector(t),this.sub(Df)}reflect(t){return this.sub(Df.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Df=new O,Im=new Sn,jt=class e{constructor(t,n,i,r,s,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],g=r[3],m=r[6],M=r[1],v=r[4],y=r[7],S=r[2],b=r[5],w=r[8];return s[0]=o*x+a*M+l*S,s[3]=o*g+a*v+l*b,s[6]=o*m+a*y+l*w,s[1]=c*x+h*M+u*S,s[4]=c*g+h*v+u*b,s[7]=c*m+h*y+u*w,s[2]=d*x+f*M+p*S,s[5]=d*g+f*v+p*b,s[8]=d*m+f*y+p*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=f*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Lf.makeScale(t,n)),this}rotate(t){return this.premultiply(Lf.makeRotation(-t)),this}translate(t,n){return this.premultiply(Lf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lf=new jt;function Ed(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ga(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Hg(){let e=Ga("canvas");return e.style.display="block",e}var Pm={};function Co(e){e in Pm||(Pm[e]=!0,console.warn(e))}function Wg(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var zm=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L_(){let e={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ve&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ti?Oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ms]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:zm,fromXYZ:km,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:zm,fromXYZ:km,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),e}var ue=L_();function sr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ao(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var lo,Zc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lo===void 0&&(lo=Ga("canvas")),lo.width=t.width,lo.height=t.height;let r=lo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=lo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ga("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(sr(n[i]/255)*255):n[i]=sr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U_=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Uf(r[o].image)):s.push(Uf(r[o]))}else s=Uf(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function Uf(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Zc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var F_=0,Ff=new O,Tn=class e extends ar{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Dr,r=Dr,s=tn,o=Gr,a=oi,l=bi,c=e.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Lr(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ff).x}get height(){return this.source.getSize(Ff).y}get depth(){return this.source.getSize(Ff).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case Dr:t.x=t.x<0?0:1;break;case Xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case Dr:t.y=t.y<0?0:1;break;case Xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=xd;Tn.DEFAULT_ANISOTROPY=1;var pe=class e{constructor(t=0,n=0,i=0,r=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,y=(f+1)/2,S=(m+1)/2,b=(h+d)/4,w=(u+x)/4,C=(p+g)/4;return v>y&&v>S?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=b/i,s=w/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=b/r,s=C/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=w/s,r=C/s),this.set(i,r,s,n),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this.z=ae(this.z,t.z,n.z),this.w=ae(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this.z=ae(this.z,t,n),this.w=ae(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends ar{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new pe(0,0,t,n),this.scissorTest=!1,this.viewport=new pe(0,0,t,n);let r={width:t,height:n,depth:i.depth},s=new Tn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Ro(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends $c{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ha=class extends Tn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jc=class extends Tn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(gi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(gi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=gi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(s,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yc.copy(i.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ca),vc.subVectors(this.max,Ca),co.subVectors(t.a,Ca),ho.subVectors(t.b,Ca),uo.subVectors(t.c,Ca),Cr.subVectors(ho,co),Rr.subVectors(uo,ho),fs.subVectors(co,uo);let n=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-fs.z,fs.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,fs.z,0,-fs.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-fs.y,fs.x,0];return!Nf(n,co,ho,uo,vc)||(n=[1,0,0,0,1,0,0,0,1],!Nf(n,co,ho,uo,vc))?!1:(Mc.crossVectors(Cr,Rr),n=[Mc.x,Mc.y,Mc.z],Nf(n,co,ho,uo,vc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,yc=new Oi,co=new O,ho=new O,uo=new O,Cr=new O,Rr=new O,fs=new O,Ca=new O,vc=new O,Mc=new O,ds=new O;function Nf(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){ds.fromArray(e,s);let a=r.x*Math.abs(ds.x)+r.y*Math.abs(ds.y)+r.z*Math.abs(ds.z),l=t.dot(ds),c=n.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var N_=new Oi,Ra=new O,Of=new O,Mi=class{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):N_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let n=Ra.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ra,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Of.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Of)),this.expandByPoint(Ra.copy(t.center).sub(Of))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tr=new O,Bf=new O,_c=new O,Ir=new O,Vf=new O,wc=new O,Gf=new O,Wa=class{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=tr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(tr.copy(this.origin).addScaledVector(this.direction,n),tr.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Bf.copy(t).add(n).multiplyScalar(.5),_c.copy(n).sub(t).normalize(),Ir.copy(this.origin).sub(Bf);let s=t.distanceTo(n)*.5,o=-this.direction.dot(_c),a=Ir.dot(this.direction),l=-Ir.dot(_c),c=Ir.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Bf).addScaledVector(_c,d),f}intersectSphere(t,n){tr.subVectors(t.center,this.origin);let i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,tr)!==null}intersectTriangle(t,n,i,r,s){Vf.subVectors(n,t),wc.subVectors(i,t),Gf.crossVectors(Vf,wc);let o=this.direction.dot(Gf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ir.subVectors(this.origin,t);let l=a*this.direction.dot(wc.crossVectors(Ir,wc));if(l<0)return null;let c=a*this.direction.dot(Vf.cross(Ir));if(c<0||l+c>o)return null;let h=-a*Ir.dot(Gf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class e{constructor(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g)}set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/fo.setFromMatrixColumn(t,0).length(),s=1/fo.setFromMatrixColumn(t,1).length(),o=1/fo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=p+f*c,n[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d+x*a,n[4]=p*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-p,n[6]=x+d*a,n[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d-x*a,n[4]=-o*u,n[8]=p+f*a,n[1]=f+p*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+x,n[1]=l*u,n[5]=x*c+d,n[9]=f*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=x-d*u,n[8]=p*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+x,n[5]=o*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=a*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O_,t,B_)}lookAt(t,n,i){let r=this.elements;return Vn.subVectors(t,n),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Pr.crossVectors(i,Vn),Pr.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Pr.crossVectors(i,Vn)),Pr.normalize(),bc.crossVectors(Vn,Pr),r[0]=Pr.x,r[4]=bc.x,r[8]=Vn.x,r[1]=Pr.y,r[5]=bc.y,r[9]=Vn.y,r[2]=Pr.z,r[6]=bc.z,r[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],v=i[7],y=i[11],S=i[15],b=r[0],w=r[4],C=r[8],_=r[12],T=r[1],A=r[5],z=r[9],R=r[13],U=r[2],k=r[6],F=r[10],N=r[14],D=r[3],q=r[7],V=r[11],$=r[15];return s[0]=o*b+a*T+l*U+c*D,s[4]=o*w+a*A+l*k+c*q,s[8]=o*C+a*z+l*F+c*V,s[12]=o*_+a*R+l*N+c*$,s[1]=h*b+u*T+d*U+f*D,s[5]=h*w+u*A+d*k+f*q,s[9]=h*C+u*z+d*F+f*V,s[13]=h*_+u*R+d*N+f*$,s[2]=p*b+x*T+g*U+m*D,s[6]=p*w+x*A+g*k+m*q,s[10]=p*C+x*z+g*F+m*V,s[14]=p*_+x*R+g*N+m*$,s[3]=M*b+v*T+y*U+S*D,s[7]=M*w+v*A+y*k+S*q,s[11]=M*C+v*z+y*F+S*V,s[15]=M*_+v*R+y*N+S*$,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+n*l*f-n*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+g*(+n*c*u-n*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+m*(-r*a*h-n*l*u+n*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,v=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,y=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,S=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,b=n*M+i*v+r*y+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=M*w,t[1]=(x*d*s-u*g*s-x*r*f+i*g*f+u*r*m-i*d*m)*w,t[2]=(a*g*s-x*l*s+x*r*c-i*g*c-a*r*m+i*l*m)*w,t[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*f-i*l*f)*w,t[4]=v*w,t[5]=(h*g*s-p*d*s+p*r*f-n*g*f-h*r*m+n*d*m)*w,t[6]=(p*l*s-o*g*s-p*r*c+n*g*c+o*r*m-n*l*m)*w,t[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*f+n*l*f)*w,t[8]=y*w,t[9]=(p*u*s-h*x*s-p*i*f+n*x*f+h*i*m-n*u*m)*w,t[10]=(o*x*s-p*a*s+p*i*c-n*x*c-o*i*m+n*a*m)*w,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*f-n*a*f)*w,t[12]=S*w,t[13]=(h*x*r-p*u*r+p*i*d-n*x*d-h*i*g+n*u*g)*w,t[14]=(p*a*r-o*x*r-p*i*l+n*x*l+o*i*g-n*a*g)*w,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*d+n*a*d)*w,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,g=o*u,m=a*u,M=l*c,v=l*h,y=l*u,S=i.x,b=i.y,w=i.z;return r[0]=(1-(x+m))*S,r[1]=(f+y)*S,r[2]=(p-v)*S,r[3]=0,r[4]=(f-y)*b,r[5]=(1-(d+m))*b,r[6]=(g+M)*b,r[7]=0,r[8]=(p+v)*w,r[9]=(g-M)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=fo.set(r[0],r[1],r[2]).length(),o=fo.set(r[4],r[5],r[6]).length(),a=fo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],xi.copy(this);let c=1/s,h=1/o,u=1/a;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,n.setFromRotationMatrix(xi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=vi,l=!1){let c=this.elements,h=2*s/(n-t),u=2*s/(i-r),d=(n+t)/(n-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===vi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ba)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=vi,l=!1){let c=this.elements,h=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===vi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ba)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},fo=new O,xi=new Me,O_=new O(0,0,0),B_=new O(1,1,1),Pr=new O,bc=new O,Vn=new O,Dm=new Me,Lm=new Sn,si=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},V_=0,Um=new O,po=new Sn,er=new Me,Sc=new O,Ia=new O,G_=new O,H_=new Sn,Fm=new O(1,0,0),Nm=new O(0,1,0),Om=new O(0,0,1),Bm={type:"added"},W_={type:"removed"},mo={type:"childadded",child:null},Hf={type:"childremoved",child:null},le=class e extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new O,n=new si,i=new Sn,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new jt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return po.setFromAxisAngle(t,n),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,n){return po.setFromAxisAngle(t,n),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Nm,t)}rotateZ(t){return this.rotateOnAxis(Om,t)}translateOnAxis(t,n){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Nm,t)}translateZ(t){return this.translateOnAxis(Om,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Sc.copy(t):Sc.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Ia,Sc,this.up):er.lookAt(Sc,Ia,this.up),this.quaternion.setFromRotationMatrix(er),r&&(er.extractRotation(r.matrixWorld),po.setFromRotationMatrix(er),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bm),mo.child=t,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(W_),Hf.child=t,this.dispatchEvent(Hf),Hf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),er.multiply(t.parent.matrixWorld)),t.applyMatrix4(er),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bm),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,G_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,H_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};le.DEFAULT_UP=new O(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new O,nr=new O,Wf=new O,ir=new O,go=new O,xo=new O,Vm=new O,Xf=new O,qf=new O,Yf=new O,Zf=new pe,$f=new pe,Jf=new pe,rr=class e{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),yi.subVectors(t,n),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){yi.subVectors(r,n),nr.subVectors(i,n),Wf.subVectors(t,n);let o=yi.dot(yi),a=yi.dot(nr),l=yi.dot(Wf),c=nr.dot(nr),h=nr.dot(Wf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(o,ir.y),l.addScaledVector(a,ir.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return Zf.setScalar(0),$f.setScalar(0),Jf.setScalar(0),Zf.fromBufferAttribute(t,n),$f.fromBufferAttribute(t,i),Jf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Zf,s.x),o.addScaledVector($f,s.y),o.addScaledVector(Jf,s.z),o}static isFrontFacing(t,n,i,r){return yi.subVectors(i,n),nr.subVectors(t,n),yi.cross(nr).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),yi.cross(nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,o,a;go.subVectors(r,i),xo.subVectors(s,i),Xf.subVectors(t,i);let l=go.dot(Xf),c=xo.dot(Xf);if(l<=0&&c<=0)return n.copy(i);qf.subVectors(t,r);let h=go.dot(qf),u=xo.dot(qf);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(go,o);Yf.subVectors(t,s);let f=go.dot(Yf),p=xo.dot(Yf);if(p>=0&&f<=p)return n.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(xo,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Vm.subVectors(s,r),a=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(Vm,a);let m=1/(g+x+d);return o=x*m,a=d*m,n.copy(i).addScaledVector(go,o).addScaledVector(xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function jf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ue.workingColorSpace){return this.r=t,this.g=n,this.b=i,ue.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ue.workingColorSpace){if(t=D_(t,1),n=ae(n,0,1),i=ae(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=jf(o,s,t+1/3),this.g=jf(o,s,t),this.b=jf(o,s,t-1/3)}return ue.colorSpaceToWorking(this,r),this}setStyle(t,n=sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=sn){let i=Xg[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ue.workingToColorSpace(pn.copy(this),t),Math.round(ae(pn.r*255,0,255))*65536+Math.round(ae(pn.g*255,0,255))*256+Math.round(ae(pn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ue.workingColorSpace){ue.workingToColorSpace(pn.copy(this),n);let i=pn.r,r=pn.g,s=pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ue.workingColorSpace){return ue.workingToColorSpace(pn.copy(this),n),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=sn){ue.workingToColorSpace(pn.copy(this),t);let n=pn.r,i=pn.g,r=pn.b;return t!==sn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(zr),this.setHSL(zr.h+t,zr.s+n,zr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(zr),t.getHSL(Tc);let i=kf(zr.h,Tc.h,n),r=kf(zr.s,Tc.s,n),s=kf(zr.l,Tc.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new xt;xt.NAMES=Xg;var X_=0,_i=class extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X_++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=xs,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==or&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hc&&(i.blendSrc=this.blendSrc),this.blendDst!==Wc&&(i.blendDst=this.blendDst),this.blendEquation!==Ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ad&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ce=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new O,Ac=new Ot,q_=0,he=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q_++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ac.fromBufferAttribute(this,n),Ac.applyMatrix3(t),this.setXY(n,Ac.x,Ac.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.applyMatrix3(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.applyMatrix4(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.applyNormalMatrix(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.transformDirection(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ni(n,this.array)),n}setX(t,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ni(n,this.array)),n}setY(t,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ni(n,this.array)),n}setZ(t,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ni(n,this.array)),n}setW(t,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=be(n,this.array),i=be(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=be(n,this.array),i=be(i,this.array),r=be(r,this.array),s=be(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}};var qa=class extends he{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ya=class extends he{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Lt=class extends he{constructor(t,n,i){super(new Float32Array(t),n,i)}},Y_=0,ni=new Me,Kf=new le,yo=new O,Gn=new Oi,Pa=new Oi,Ke=new O,re=class e extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ed(t)?Ya:qa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,n,i){return ni.makeTranslation(t,n,i),this.applyMatrix4(ni),this}scale(t,n,i){return ni.makeScale(t,n,i),this.applyMatrix4(ni),this}lookAt(t){return Kf.lookAt(t),Kf.updateMatrix(),this.applyMatrix4(Kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Pa.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Gn.min,Pa.min),Gn.expandByPoint(Ke),Ke.addVectors(Gn.max,Pa.max),Gn.expandByPoint(Ke)):(Gn.expandByPoint(Pa.min),Gn.expandByPoint(Pa.max))}Gn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ke.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ke));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(yo.fromBufferAttribute(t,c),Ke.add(yo)),r=Math.max(r,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;let c=new O,h=new O,u=new O,d=new Ot,f=new Ot,p=new Ot,x=new O,g=new O;function m(C,_,T){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,T),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,_),p.fromBufferAttribute(s,T),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[C].add(x),a[_].add(x),a[T].add(x),l[C].add(g),l[_].add(g),l[T].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,_=M.length;C<_;++C){let T=M[C],A=T.start,z=T.count;for(let R=A,U=A+z;R<U;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new O,y=new O,S=new O,b=new O;function w(C){S.fromBufferAttribute(r,C),b.copy(S);let _=a[C];v.copy(_),v.sub(S.multiplyScalar(S.dot(_))).normalize(),y.crossVectors(b,_);let A=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,_=M.length;C<_;++C){let T=M[C],A=T.start,z=T.count;for(let R=A,U=A+z;R<U;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new he(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ke.fromBufferAttribute(t,n),Ke.normalize(),t.setXYZ(n,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new he(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gm=new Me,ps=new Wa,Ec=new Mi,Hm=new O,Cc=new O,Rc=new O,Ic=new O,Qf=new O,Pc=new O,Wm=new O,zc=new O,gt=class extends le{constructor(t=new re,n=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Pc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Qf.fromBufferAttribute(u,t),o?Pc.addScaledVector(Qf,h):Pc.addScaledVector(Qf.sub(n),h))}n.add(Pc)}return n}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),ps.copy(t.ray).recast(t.near),!(Ec.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ec,Hm)===null||ps.origin.distanceToSquared(Hm)>(t.far-t.near)**2))&&(Gm.copy(s).invert(),ps.copy(t.ray).applyMatrix4(Gm),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ps)))}_computeIntersections(t,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,S=v;y<S;y+=3){let b=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);r=kc(this,m,t,i,c,h,u,b,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);r=kc(this,o,t,i,c,h,u,M,v,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,S=v;y<S;y+=3){let b=y,w=y+1,C=y+2;r=kc(this,m,t,i,c,h,u,b,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,v=g+1,y=g+2;r=kc(this,o,t,i,c,h,u,M,v,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function Z_(e,t,n,i,r,s,o,a){let l;if(t.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===or,a),l===null)return null;zc.copy(a),zc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(zc);return c<n.near||c>n.far?null:{distance:c,point:zc.clone(),object:e}}function kc(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,Cc),e.getVertexPosition(l,Rc),e.getVertexPosition(c,Ic);let h=Z_(e,t,n,i,Cc,Rc,Ic,Wm);if(h){let u=new O;rr.getBarycoord(Wm,Cc,Rc,Ic,u),r&&(h.uv=rr.getInterpolatedAttribute(r,a,l,c,u,new Ot)),s&&(h.uv1=rr.getInterpolatedAttribute(s,a,l,c,u,new Ot)),o&&(h.normal=rr.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};rr.getNormal(Cc,Rc,Ic,d.normal),h.face=d,h.barycoord=u}return h}var Ve=class e extends re{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,t,o,s,0),p("z","y","x",1,-1,i,n,-t,o,s,1),p("x","z","y",1,1,t,i,n,r,o,2),p("x","z","y",1,-1,t,i,-n,r,o,3),p("x","y","z",1,-1,t,n,i,r,s,4),p("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(u,2));function p(x,g,m,M,v,y,S,b,w,C,_){let T=y/w,A=S/C,z=y/2,R=S/2,U=b/2,k=w+1,F=C+1,N=0,D=0,q=new O;for(let V=0;V<F;V++){let $=V*A-R;for(let it=0;it<k;it++){let ut=it*T-z;q[x]=ut*M,q[g]=$*v,q[m]=U,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(it/w),u.push(1-V/C),N+=1}}for(let V=0;V<C;V++)for(let $=0;$<w;$++){let it=d+$+k*V,ut=d+$+k*(V+1),Gt=d+($+1)+k*(V+1),kt=d+($+1)+k*V;l.push(it,ut,kt),l.push(ut,Gt,kt),D+=6}a.addGroup(f,D,_),f+=D,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function gn(e){let t={};for(let n=0;n<e.length;n++){let i=Es(e[n]);for(let r in i)t[r]=i[r]}return t}function $_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var qg={clone:Es,merge:gn},J_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J_,this.fragmentShader=j_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=$_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Za=class extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kr=new O,Xm=new Ot,qm=new Ot,Qe=class extends Za{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-t/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-t/kr.z)}getViewSize(t,n){return this.getViewBounds(t,Xm,qm),n.subVectors(qm,Xm)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(zf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},vo=-90,Mo=1,jc=class extends le{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qe(vo,Mo,t,n);r.layers=this.layers,this.add(r);let s=new Qe(vo,Mo,t,n);s.layers=this.layers,this.add(s);let o=new Qe(vo,Mo,t,n);o.layers=this.layers,this.add(o);let a=new Qe(vo,Mo,t,n);a.layers=this.layers,this.add(a);let l=new Qe(vo,Mo,t,n);l.layers=this.layers,this.add(l);let c=new Qe(vo,Mo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},$a=class extends Tn{constructor(t=[],n=Ts,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kc=class extends ri{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new $a(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ve(5,5,5),s=new Oe({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:cr});s.uniforms.tEquirect.value=n;let o=new gt(r,s),a=n.minFilter;return n.minFilter===Gr&&(n.minFilter=tn),new jc(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}},vt=class extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}},K_={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Ja=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ja=class extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ka=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Lr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new O,Po=class e{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyMatrix4(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyNormalMatrix(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.transformDirection(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ni(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ni(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ni(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ni(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=be(n,this.array),i=be(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=be(n,this.array),i=be(i,this.array),r=be(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=be(n,this.array),i=be(i,this.array),r=be(r,this.array),s=be(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new he(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bi=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_o,za=new O,wo=new O,bo=new O,So=new Ot,ka=new Ot,Yg=new Me,Dc=new O,Da=new O,Lc=new O,Ym=new Ot,td=new Ot,Zm=new Ot,mn=class extends le{constructor(t=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",_o===void 0){_o=new re;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ka(n,5);_o.setIndex([0,1,2,0,2,3]),_o.setAttribute("position",new Po(i,3,0,!1)),_o.setAttribute("uv",new Po(i,2,3,!1))}this.geometry=_o,this.material=t,this.center=new Ot(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),Yg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-bo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Uc(Dc.set(-.5,-.5,0),bo,o,wo,r,s),Uc(Da.set(.5,-.5,0),bo,o,wo,r,s),Uc(Lc.set(.5,.5,0),bo,o,wo,r,s),Ym.set(0,0),td.set(1,0),Zm.set(1,1);let a=t.ray.intersectTriangle(Dc,Da,Lc,!1,za);if(a===null&&(Uc(Da.set(-.5,.5,0),bo,o,wo,r,s),td.set(0,1),a=t.ray.intersectTriangle(Dc,Lc,Da,!1,za),a===null))return;let l=t.ray.origin.distanceTo(za);l<t.near||l>t.far||n.push({distance:l,point:za.clone(),uv:rr.getInterpolation(za,Dc,Da,Lc,Ym,td,Zm,new Ot),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Uc(e,t,n,i,r,s){So.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(ka.x=s*So.x-r*So.y,ka.y=r*So.x+s*So.y):ka.copy(So),e.copy(t),e.x+=ka.x,e.y+=ka.y,e.applyMatrix4(Yg)}var wi=class extends Tn{constructor(t=null,n=1,i=1,r,s,o,a,l,c=In,h=In,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends he{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},To=new Me,$m=new Me,Fc=[],Jm=new Oi,Q_=new Me,La=new gt,Ua=new Mi,on=class extends gt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Q_)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,To),Jm.copy(t.boundingBox).applyMatrix4(To),this.boundingBox.union(Jm)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,To),Ua.copy(t.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Ua)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),t.ray.intersectsSphere(Ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,To),$m.multiplyMatrices(i,To),La.matrixWorld=$m,La.raycast(t,Fc);for(let o=0,a=Fc.length;o<a;o++){let l=Fc[o];l.instanceId=s,l.object=this,n.push(l)}Fc.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(r*this.count),r,this.count,Oo,Si));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ed=new O,tw=new O,ew=new jt,ii=class{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=ed.subVectors(i,n).cross(tw.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(ed),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||ew.getNormalMatrix(t),r=this.coplanarPoint(ed).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Mi,nw=new Ot(.5,.5),Nc=new O,Nr=class{constructor(t=new ii,n=new ii,i=new ii,r=new ii,s=new ii,o=new ii){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=vi,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],M=s[12],v=s[13],y=s[14],S=s[15];if(r[0].setComponents(c-o,f-h,m-p,S-M).normalize(),r[1].setComponents(c+o,f+h,m+p,S+M).normalize(),r[2].setComponents(c+a,f+u,m+x,S+v).normalize(),r[3].setComponents(c-a,f-u,m-x,S-v).normalize(),i)r[4].setComponents(l,d,g,y).normalize(),r[5].setComponents(c-l,f-d,m-g,S-y).normalize();else if(r[4].setComponents(c-l,f-d,m-g,S-y).normalize(),n===vi)r[5].setComponents(c+l,f+d,m+g,S+y).normalize();else if(n===Ba)r[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let n=nw.distanceTo(t.center);return ms.radius=.7071067811865476+n,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Nc.x=r.normal.x>0?t.max.x:t.min.x,Nc.y=r.normal.y>0?t.max.y:t.min.y,Nc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qc=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jm=new Me,ld=new Wa,Oc=new Mi,Bc=new O,Qa=class extends le{constructor(t=new re,n=new Qc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(r),Oc.radius+=s,t.ray.intersectsSphere(Oc)===!1)return;jm.copy(r).invert(),ld.copy(t.ray).applyMatrix4(jm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Bc.fromBufferAttribute(u,g),Km(Bc,g,l,r,t,n,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Bc.fromBufferAttribute(u,p),Km(Bc,p,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Km(e,t,n,i,r,s,o){let a=ld.distanceSqToPoint(e);if(a<n){let l=new O;ld.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pn=class extends Tn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tl=class extends Tn{constructor(t,n,i=Hr,r,s,o,a=In,l=In,c,h=Eo,u=1){if(h!==Eo&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},el=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var lr=class e extends re{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new O,h=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(a,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class e extends re{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;M(),o===!1&&(t>0&&v(!0),n>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function M(){let y=new O,S=new O,b=0,w=(n-t)/i;for(let C=0;C<=s;C++){let _=[],T=C/s,A=T*(n-t)+t;for(let z=0;z<=r;z++){let R=z/r,U=R*l+a,k=Math.sin(U),F=Math.cos(U);S.x=A*k,S.y=-T*i+g,S.z=A*F,u.push(S.x,S.y,S.z),y.set(k,w,F).normalize(),d.push(y.x,y.y,y.z),f.push(R,1-T),_.push(p++)}x.push(_)}for(let C=0;C<r;C++)for(let _=0;_<s;_++){let T=x[_][C],A=x[_+1][C],z=x[_+1][C+1],R=x[_][C+1];(t>0||_!==0)&&(h.push(T,A,R),b+=3),(n>0||_!==s-1)&&(h.push(A,z,R),b+=3)}c.addGroup(m,b,0),m+=b}function v(y){let S=p,b=new Ot,w=new O,C=0,_=y===!0?t:n,T=y===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let A=p;for(let z=0;z<=r;z++){let U=z/r*l+a,k=Math.cos(U),F=Math.sin(U);w.x=_*F,w.y=g*T,w.z=_*k,u.push(w.x,w.y,w.z),d.push(0,T,0),b.x=k*.5+.5,b.y=F*.5*T+.5,f.push(b.x,b.y),p++}for(let z=0;z<r;z++){let R=S+z,U=A+z;y===!0?h.push(U,U+1,R):h.push(U+1,U,R),C+=3}c.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class e extends ee{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class e extends re{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Lt(s,3)),this.setAttribute("normal",new Lt(s.slice(),3)),this.setAttribute("uv",new Lt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new O,y=new O,S=new O;for(let b=0;b<n.length;b+=3)f(n[b+0],v),f(n[b+1],y),f(n[b+2],S),l(v,y,S,M)}function l(M,v,y,S){let b=S+1,w=[];for(let C=0;C<=b;C++){w[C]=[];let _=M.clone().lerp(y,C/b),T=v.clone().lerp(y,C/b),A=b-C;for(let z=0;z<=A;z++)z===0&&C===b?w[C][z]=_:w[C][z]=_.clone().lerp(T,z/A)}for(let C=0;C<b;C++)for(let _=0;_<2*(b-C)-1;_++){let T=Math.floor(_/2);_%2===0?(d(w[C][T+1]),d(w[C+1][T]),d(w[C][T])):(d(w[C][T+1]),d(w[C+1][T+1]),d(w[C+1][T]))}}function c(M){let v=new O;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let M=new O;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let y=g(M)/2/Math.PI+.5,S=m(M)/Math.PI+.5;o.push(y,1-S)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],S=o[M+4],b=Math.max(v,y,S),w=Math.min(v,y,S);b>.9&&w<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let M=new O,v=new O,y=new O,S=new O,b=new Ot,w=new Ot,C=new Ot;for(let _=0,T=0;_<s.length;_+=9,T+=6){M.set(s[_+0],s[_+1],s[_+2]),v.set(s[_+3],s[_+4],s[_+5]),y.set(s[_+6],s[_+7],s[_+8]),b.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),C.set(o[T+4],o[T+5]),S.copy(M).add(v).add(y).divideScalar(3);let A=g(S);x(b,T+0,M,A),x(w,T+2,v,A),x(C,T+4,y,A)}}function x(M,v,y,S){S<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},il=class e extends nl{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var _s=class e extends nl{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var zn=class e extends re{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=n/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let v=0;v<c;v++){let y=v*u-s;p.push(y,-M,0),x.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,y=M+c*(m+1),S=M+1+c*(m+1),b=M+1+c*m;f.push(v,y,b),f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rl=class e extends re{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,d=(n-t)/r,f=new O,p=new Ot;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let m=s+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/n+1)/2,p.y=(f.y/n+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<r;x++){let g=x*(i+1);for(let m=0;m<i;m++){let M=m+g,v=M,y=M+i+1,S=M+i+2,b=M+1;a.push(v,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(c,3)),this.setAttribute("uv",new Lt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var He=class e extends re{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],v=m/i,y=0;m===0&&o===0?y=.5/n:m===i&&l===Math.PI&&(y=-.5/n);for(let S=0;S<=n;S++){let b=S/n;u.x=-t*Math.cos(r+b*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(r+b*s)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+y,1-v),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let v=h[m][M+1],y=h[m][M],S=h[m+1][M],b=h[m+1][M+1];(m!==0||o>0)&&f.push(v,y,b),(m!==i-1||l<Math.PI)&&f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ko=class e extends re{constructor(t=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new O,u=new O,d=new O;for(let f=0;f<=i;f++)for(let p=0;p<=r;p++){let x=p/r*s,g=f/i*Math.PI*2;u.x=(t+n*Math.cos(g))*Math.cos(x),u.y=(t+n*Math.cos(g))*Math.sin(x),u.z=n*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=r;p++){let x=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,m=(r+1)*(f-1)+p,M=(r+1)*f+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Kt=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sl=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},th=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eh=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function iw(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ws=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],t<r)break t}o=n.length;break e}if(!(t>=s)){let a=n[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends ws{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case sd:s=t,a=2*n-i;break;case od:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:o=t,l=2*i-n;break;case od:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let S=0;S!==a;++S)s[S]=m*o[h+S]+M*o[c+S]+v*o[l+S]+y*o[u+S];return s}},ih=class extends ws{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},rh=class extends ws{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vc(n,this.TimeBufferType),this.values=Vc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Vc(t.times,Array),values:Vc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Na:n=this.InterpolantFactoryMethodDiscrete;break;case qc:n=this.InterpolantFactoryMethodLinear;break;case Gc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&iw(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=n[u+p];if(x!==n[d+p]||x!==n[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=qc;var Or=class extends Hn{constructor(t,n,i){super(t,n,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Na;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};sh.prototype.ValueTypeName="color";var oh=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};oh.prototype.ValueTypeName="number";var ah=class extends ws{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=t*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ol=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends Hn{constructor(t,n,i){super(t,n,i)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Na;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};lh.prototype.ValueTypeName="vector";var ch=class{constructor(t,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zg=new ch,hh=class{constructor(t){this.manager=t!==void 0?t:Zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};hh.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends le{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},al=class extends bs{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},nd=new Me,Qm=new O,tg=new O,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Qm.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qm),tg.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(tg),n.updateMatrixWorld(),nd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nd,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cd=class extends ll{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=Va*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},cl=class extends bs{constructor(t,n,i=0,r=Math.PI/3,s=0,o=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new cd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},eg=new Me,Fa=new O,id=new O,hd=class extends ll{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Fa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Fa),id.copy(i.position),id.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(id),i.updateMatrixWorld(),r.makeTranslation(-Fa.x,-Fa.y,-Fa.z),eg.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eg,i.coordinateSystem,i.reversedDepth)}},Ss=class extends bs{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new hd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hl=class extends Za{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ud=class extends ll{constructor(){super(new hl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends bs{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new ud}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uh=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rd="\\[\\]\\.:\\/",rw=new RegExp("["+Rd+"]","g"),Id="[^"+Rd+"]",sw="[^"+Rd.replace("\\.","")+"]",ow=/((?:WC+[\/:])*)/.source.replace("WC",Id),aw=/(WCOD+)?/.source.replace("WCOD",sw),lw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),cw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),hw=new RegExp("^"+ow+aw+lw+cw+"$"),uw=["material","materials","bones","map"],fd=class{constructor(t,n,i){let r=i||Pe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Pe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rw,"")}static parseTrackName(t){let n=hw.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);uw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=fd;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IR=new Float32Array(1);function Pd(e,t,n,i){let r=fw(i);switch(n){case wd:return e*t;case Oo:return e*t/r.components*r.byteLength;case Ah:return e*t/r.components*r.byteLength;case Sd:return e*t*2/r.components*r.byteLength;case Eh:return e*t*2/r.components*r.byteLength;case bd:return e*t*3/r.components*r.byteLength;case oi:return e*t*4/r.components*r.byteLength;case Ch:return e*t*4/r.components*r.byteLength;case pl:case ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gl:case xl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ih:case zh:return Math.max(e,16)*Math.max(t,8)/4;case Rh:case Ph:return Math.max(e,8)*Math.max(t,8)/2;case kh:case Dh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Lh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Hh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Wh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case qh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case $h:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Jh:case jh:case Kh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Qh:case tu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case eu:case nu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fw(e){switch(e){case bi:case yd:return{byteLength:1,components:1};case Lo:case vd:case Uo:return{byteLength:2,components:1};case Sh:case Th:return{byteLength:2,components:4};case Hr:case bh:case Si:return{byteLength:4,components:1};case Md:case _d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yx(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function xw(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var yw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vw=`#ifdef USE_ALPHAHASH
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
#endif`,Mw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_w=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ww=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sw=`#ifdef USE_AOMAP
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
#endif`,Tw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Aw=`#ifdef USE_BATCHING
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
#endif`,Ew=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pw=`#ifdef USE_IRIDESCENCE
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
#endif`,zw=`#ifdef USE_BUMPMAP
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
#endif`,kw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ow=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vw=`#define PI 3.141592653589793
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
} // validated`,Gw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hw=`vec3 transformedNormal = objectNormal;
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
#endif`,Ww=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zw="gl_FragColor = linearToOutputTexel( gl_FragColor );",$w=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jw=`#ifdef USE_ENVMAP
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
#endif`,jw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kw=`#ifdef USE_ENVMAP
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
#endif`,Qw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sb=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ab=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cb=`uniform bool receiveShadow;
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
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mb=`PhysicalMaterial material;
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
#endif`,gb=`struct PhysicalMaterial {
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
}`,xb=`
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
#endif`,yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ab=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eb=`#if defined( USE_POINTS_UV )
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
#endif`,Cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`#ifdef USE_MORPHTARGETS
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
#endif`,Db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bb=`#ifdef USE_NORMALMAP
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
#endif`,Vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n2=`float getShadowMask() {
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
}`,i2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,s2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o2=`#ifdef USE_SKINNING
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
#endif`,a2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u2=`#ifdef USE_TRANSMISSION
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
#endif`,f2=`#ifdef USE_TRANSMISSION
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
#endif`,d2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y2=`uniform sampler2D t2D;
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b2=`#include <common>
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
}`,S2=`#if DEPTH_PACKING == 3200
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
}`,T2=`#define DISTANCE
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
}`,A2=`#define DISTANCE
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R2=`uniform float scale;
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
}`,I2=`uniform vec3 diffuse;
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
}`,P2=`#include <common>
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
}`,z2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,D2=`#define LAMBERT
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
}`,L2=`#define MATCAP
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
}`,U2=`#define MATCAP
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
}`,F2=`#define NORMAL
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
}`,N2=`#define NORMAL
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
}`,O2=`#define PHONG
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
}`,B2=`#define PHONG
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
}`,V2=`#define STANDARD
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
}`,G2=`#define STANDARD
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
}`,H2=`#define TOON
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
}`,W2=`#define TOON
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
}`,X2=`uniform float size;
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#include <common>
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
}`,Z2=`uniform vec3 color;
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
}`,$2=`uniform float rotation;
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
}`,J2=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:yw,alphahash_pars_fragment:vw,alphamap_fragment:Mw,alphamap_pars_fragment:_w,alphatest_fragment:ww,alphatest_pars_fragment:bw,aomap_fragment:Sw,aomap_pars_fragment:Tw,batching_pars_vertex:Aw,batching_vertex:Ew,begin_vertex:Cw,beginnormal_vertex:Rw,bsdfs:Iw,iridescence_fragment:Pw,bumpmap_pars_fragment:zw,clipping_planes_fragment:kw,clipping_planes_pars_fragment:Dw,clipping_planes_pars_vertex:Lw,clipping_planes_vertex:Uw,color_fragment:Fw,color_pars_fragment:Nw,color_pars_vertex:Ow,color_vertex:Bw,common:Vw,cube_uv_reflection_fragment:Gw,defaultnormal_vertex:Hw,displacementmap_pars_vertex:Ww,displacementmap_vertex:Xw,emissivemap_fragment:qw,emissivemap_pars_fragment:Yw,colorspace_fragment:Zw,colorspace_pars_fragment:$w,envmap_fragment:Jw,envmap_common_pars_fragment:jw,envmap_pars_fragment:Kw,envmap_pars_vertex:Qw,envmap_physical_pars_fragment:hb,envmap_vertex:tb,fog_vertex:eb,fog_pars_vertex:nb,fog_fragment:ib,fog_pars_fragment:rb,gradientmap_pars_fragment:sb,lightmap_pars_fragment:ob,lights_lambert_fragment:ab,lights_lambert_pars_fragment:lb,lights_pars_begin:cb,lights_toon_fragment:ub,lights_toon_pars_fragment:fb,lights_phong_fragment:db,lights_phong_pars_fragment:pb,lights_physical_fragment:mb,lights_physical_pars_fragment:gb,lights_fragment_begin:xb,lights_fragment_maps:yb,lights_fragment_end:vb,logdepthbuf_fragment:Mb,logdepthbuf_pars_fragment:_b,logdepthbuf_pars_vertex:wb,logdepthbuf_vertex:bb,map_fragment:Sb,map_pars_fragment:Tb,map_particle_fragment:Ab,map_particle_pars_fragment:Eb,metalnessmap_fragment:Cb,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Ib,morphcolor_vertex:Pb,morphnormal_vertex:zb,morphtarget_pars_vertex:kb,morphtarget_vertex:Db,normal_fragment_begin:Lb,normal_fragment_maps:Ub,normal_pars_fragment:Fb,normal_pars_vertex:Nb,normal_vertex:Ob,normalmap_pars_fragment:Bb,clearcoat_normal_fragment_begin:Vb,clearcoat_normal_fragment_maps:Gb,clearcoat_pars_fragment:Hb,iridescence_pars_fragment:Wb,opaque_fragment:Xb,packing:qb,premultiplied_alpha_fragment:Yb,project_vertex:Zb,dithering_fragment:$b,dithering_pars_fragment:Jb,roughnessmap_fragment:jb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:Qb,shadowmap_pars_vertex:t2,shadowmap_vertex:e2,shadowmask_pars_fragment:n2,skinbase_vertex:i2,skinning_pars_vertex:r2,skinning_vertex:s2,skinnormal_vertex:o2,specularmap_fragment:a2,specularmap_pars_fragment:l2,tonemapping_fragment:c2,tonemapping_pars_fragment:h2,transmission_fragment:u2,transmission_pars_fragment:f2,uv_pars_fragment:d2,uv_pars_vertex:p2,uv_vertex:m2,worldpos_vertex:g2,background_vert:x2,background_frag:y2,backgroundCube_vert:v2,backgroundCube_frag:M2,cube_vert:_2,cube_frag:w2,depth_vert:b2,depth_frag:S2,distanceRGBA_vert:T2,distanceRGBA_frag:A2,equirect_vert:E2,equirect_frag:C2,linedashed_vert:R2,linedashed_frag:I2,meshbasic_vert:P2,meshbasic_frag:z2,meshlambert_vert:k2,meshlambert_frag:D2,meshmatcap_vert:L2,meshmatcap_frag:U2,meshnormal_vert:F2,meshnormal_frag:N2,meshphong_vert:O2,meshphong_frag:B2,meshphysical_vert:V2,meshphysical_frag:G2,meshtoon_vert:H2,meshtoon_frag:W2,points_vert:X2,points_frag:q2,shadow_vert:Y2,shadow_frag:Z2,sprite_vert:$2,sprite_frag:J2},ft={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Gi={basic:{uniforms:gn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:gn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new xt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:gn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:gn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:gn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new xt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:gn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:gn([ft.points,ft.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:gn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:gn([ft.common,ft.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:gn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:gn([ft.sprite,ft.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:gn([ft.common,ft.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:gn([ft.lights,ft.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Gi.physical={uniforms:gn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var su={r:0,b:0,g:0},Cs=new si,j2=new Me;function K2(e,t,n,i,r,s,o){let a=new xt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?n:t).get(y)),y}function x(v){let y=!1,S=p(v);S===null?m(a,l):S&&S.isColor&&(m(S,1),y=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(v,y){let S=p(y);S&&(S.isCubeTexture||S.mapping===ul)?(h===void 0&&(h=new gt(new Ve(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Es(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Cs.copy(y.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j2.makeRotationFromEuler(Cs)),h.material.toneMapped=ue.getTransfer(S.colorSpace)!==ve,(u!==S||d!==S.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=e.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new gt(new zn(2,2),new Oe({name:"BackgroundMaterial",uniforms:Es(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(S.colorSpace)!==ve,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(su,Cd(e)),i.buffers.color.setClear(su.r,su.g,su.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:x,addToRenderList:g,dispose:M}}function Q2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(T,A,z,R,U){let k=!1,F=u(R,z,A);s!==F&&(s=F,c(s.object)),k=f(T,R,z,U),k&&p(T,R,z,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(T,A,z,R),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function u(T,A,z){let R=z.wireframe===!0,U=i[T.id];U===void 0&&(U={},i[T.id]=U);let k=U[A.id];k===void 0&&(k={},U[A.id]=k);let F=k[R];return F===void 0&&(F=d(l()),k[R]=F),F}function d(T){let A=[],z=[],R=[];for(let U=0;U<n;U++)A[U]=0,z[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:z,attributeDivisors:R,object:T,attributes:{},index:null}}function f(T,A,z,R){let U=s.attributes,k=A.attributes,F=0,N=z.getAttributes();for(let D in N)if(N[D].location>=0){let V=U[D],$=k[D];if($===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),V===void 0||V.attribute!==$||$&&V.data!==$.data)return!0;F++}return s.attributesNum!==F||s.index!==R}function p(T,A,z,R){let U={},k=A.attributes,F=0,N=z.getAttributes();for(let D in N)if(N[D].location>=0){let V=k[D];V===void 0&&(D==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),D==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));let $={};$.attribute=V,V&&V.data&&($.data=V.data),U[D]=$,F++}s.attributes=U,s.attributesNum=F,s.index=R}function x(){let T=s.newAttributes;for(let A=0,z=T.length;A<z;A++)T[A]=0}function g(T){m(T,0)}function m(T,A){let z=s.newAttributes,R=s.enabledAttributes,U=s.attributeDivisors;z[T]=1,R[T]===0&&(e.enableVertexAttribArray(T),R[T]=1),U[T]!==A&&(e.vertexAttribDivisor(T,A),U[T]=A)}function M(){let T=s.newAttributes,A=s.enabledAttributes;for(let z=0,R=A.length;z<R;z++)A[z]!==T[z]&&(e.disableVertexAttribArray(z),A[z]=0)}function v(T,A,z,R,U,k,F){F===!0?e.vertexAttribIPointer(T,A,z,U,k):e.vertexAttribPointer(T,A,z,R,U,k)}function y(T,A,z,R){x();let U=R.attributes,k=z.getAttributes(),F=A.defaultAttributeValues;for(let N in k){let D=k[N];if(D.location>=0){let q=U[N];if(q===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let V=q.normalized,$=q.itemSize,it=t.get(q);if(it===void 0)continue;let ut=it.buffer,Gt=it.type,kt=it.bytesPerElement,j=Gt===e.INT||Gt===e.UNSIGNED_INT||q.gpuType===bh;if(q.isInterleavedBufferAttribute){let tt=q.data,Mt=tt.stride,Xt=q.offset;if(tt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<D.locationSize;Dt++)m(D.location+Dt,tt.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Dt=0;Dt<D.locationSize;Dt++)g(D.location+Dt);e.bindBuffer(e.ARRAY_BUFFER,ut);for(let Dt=0;Dt<D.locationSize;Dt++)v(D.location+Dt,$/D.locationSize,Gt,V,Mt*kt,(Xt+$/D.locationSize*Dt)*kt,j)}else{if(q.isInstancedBufferAttribute){for(let tt=0;tt<D.locationSize;tt++)m(D.location+tt,q.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let tt=0;tt<D.locationSize;tt++)g(D.location+tt);e.bindBuffer(e.ARRAY_BUFFER,ut);for(let tt=0;tt<D.locationSize;tt++)v(D.location+tt,$/D.locationSize,Gt,V,$*kt,$/D.locationSize*tt*kt,j)}}else if(F!==void 0){let V=F[N];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(D.location,V);break;case 3:e.vertexAttrib3fv(D.location,V);break;case 4:e.vertexAttrib4fv(D.location,V);break;default:e.vertexAttrib1fv(D.location,V)}}}}M()}function S(){C();for(let T in i){let A=i[T];for(let z in A){let R=A[z];for(let U in R)h(R[U].object),delete R[U];delete A[z]}delete i[T]}}function b(T){if(i[T.id]===void 0)return;let A=i[T.id];for(let z in A){let R=A[z];for(let U in R)h(R[U].object),delete R[U];delete A[z]}delete i[T.id]}function w(T){for(let A in i){let z=i[A];if(z[T.id]===void 0)continue;let R=z[T.id];for(let U in R)h(R[U].object),delete R[U];delete z[T.id]}}function C(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function tS(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];n.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eS(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==oi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===Uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==bi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Si&&!C)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:b}}function nS(e){let t=this,n=null,i=0,r=!1,s=!1,o=new ii,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=e.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let M=s?0:i,v=M*4,y=m.clippingState||null;l.value=y,y=h(p,d,v,f);for(let S=0;S!==v;++S)y[S]=n[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function iS(e){let t=new WeakMap;function n(o,a){return a===Mh?o.mapping=Ts:a===_h&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mh||a===_h)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Kc(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Vo=4,$g=[.125,.215,.35,.446,.526,.582],Ps=20,zd=new hl,Jg=new xt,kd=null,Dd=0,Ld=0,Ud=!1,Is=(1+Math.sqrt(5))/2,Bo=1/Is,jg=[new O(-Is,Bo,0),new O(Is,Bo,0),new O(-Bo,0,Is),new O(Bo,0,Is),new O(0,Is,-Bo),new O(0,Is,Bo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],rS=new O,lu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=rS}=s;kd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kd,Dd,Ld),this._renderer.xr.enabled=Ud,t.scissorTest=!1,ou(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Uo,format:oi,colorSpace:Ms,depthBuffer:!1},r=Kg(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kg(t,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sS(s)),this._blurMaterial=oS(s,t,n)}return r}_compileMaterial(t){let n=new gt(this._lodPlanes[0],t);this._renderer.compile(n,zd)}_sceneToCubeUV(t,n,i,r,s){let l=new Qe(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Jg),u.toneMapping=hr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Ce({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),g=new gt(new Ve,x),m=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,m=!0):(x.color.copy(Jg),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let S=this._cubeSize;ou(r,y*S,v>2?S:0,S,S),u.setRenderTarget(r),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===Ts||t.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;ou(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,zd)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jg[(r-s-1)%jg.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ps-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):Ps;g>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ps}`);let m=[],M=0;for(let w=0;w<Ps;++w){let C=w/x,_=Math.exp(-C*C/2);m.push(_),w===0?M+=_:w<g&&(M+=2*_)}for(let w=0;w<m.length;w++)m[w]=m[w]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let y=this._sizeLods[r],S=3*y*(r>v-Vo?r-v+Vo:0),b=4*(this._cubeSize-y);ou(n,S,b,3*y,2*y),l.setRenderTarget(n),l.render(u,zd)}};function sS(e){let t=[],n=[],i=[],r=e,s=e-Vo+1+$g.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>e-Vo?l=$g[o-e+Vo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),v=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,C=b>2?0:-1,_=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(_,x*p*b),v.set(d,g*p*b);let T=[b,b,b,b,b,b];y.set(T,m*p*b)}let S=new re;S.setAttribute("position",new he(M,x)),S.setAttribute("uv",new he(v,g)),S.setAttribute("faceIndex",new he(y,m)),t.push(S),r>Vo&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Kg(e,t,n){let i=new ri(e,t,n);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ou(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function oS(e,t,n){let i=new Float32Array(Ps),r=new O(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qd(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Qg(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qd(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function tx(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function qd(){return`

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
	`}function aS(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Mh||l===_h,h=l===Ts||l===As;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new lu(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(n===null&&(n=new lu(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function lS(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function cS(e,t,n,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],e.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let S=M[v+0],b=M[v+1],w=M[v+2];d.push(S,b,b,w,w,S)}}else if(p!==void 0){let M=p.array;x=p.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let S=v+0,b=v+1,w=v+2;d.push(S,b,b,w,w,S)}}else return;let g=new(Ed(d)?Ya:qa)(d,1);g.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hS(e,t,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,s,d*o),n.update(f,i,1)}function c(d,f,p){p!==0&&(e.drawElementsInstanced(i,f,s,d*o,p),n.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];n.update(g,i,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];n.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uS(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function fS(e,t,n){let i=new WeakMap,r=new pe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let _=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*u),w=new Ha(b,y,S,u);w.type=Si,w.needsUpdate=!0;let C=v*4;for(let T=0;T<u;T++){let A=g[T],z=m[T],R=M[T],U=y*S*4*T;for(let k=0;k<A.count;k++){let F=k*C;f===!0&&(r.fromBufferAttribute(A,k),b[U+F+0]=r.x,b[U+F+1]=r.y,b[U+F+2]=r.z,b[U+F+3]=0),p===!0&&(r.fromBufferAttribute(z,k),b[U+F+4]=r.x,b[U+F+5]=r.y,b[U+F+6]=r.z,b[U+F+7]=0),x===!0&&(r.fromBufferAttribute(R,k),b[U+F+8]=r.x,b[U+F+9]=r.y,b[U+F+10]=r.z,b[U+F+11]=R.itemSize===4?r.w:1)}}d={count:u,texture:w,size:new Ot(y,S)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function dS(e,t,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var vx=new Tn,ex=new tl(1,1),Mx=new Ha,_x=new Jc,wx=new $a,nx=[],ix=[],rx=new Float32Array(16),sx=new Float32Array(9),ox=new Float32Array(4);function Ho(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=nx[r];if(s===void 0&&(s=new Float32Array(r),nx[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function Ze(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function $e(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function hu(e,t){let n=ix[t];n===void 0&&(n=new Int32Array(t),ix[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function pS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2fv(this.addr,t),$e(n,t)}}function gS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ze(n,t))return;e.uniform3fv(this.addr,t),$e(n,t)}}function xS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4fv(this.addr,t),$e(n,t)}}function yS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;ox.set(i),e.uniformMatrix2fv(this.addr,!1,ox),$e(n,i)}}function vS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;sx.set(i),e.uniformMatrix3fv(this.addr,!1,sx),$e(n,i)}}function MS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;rx.set(i),e.uniformMatrix4fv(this.addr,!1,rx),$e(n,i)}}function _S(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2iv(this.addr,t),$e(n,t)}}function bS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3iv(this.addr,t),$e(n,t)}}function SS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4iv(this.addr,t),$e(n,t)}}function TS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function AS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2uiv(this.addr,t),$e(n,t)}}function ES(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3uiv(this.addr,t),$e(n,t)}}function CS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4uiv(this.addr,t),$e(n,t)}}function RS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(ex.compareFunction=Td,s=ex):s=vx,n.setTexture2D(t||s,r)}function IS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||_x,r)}function PS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||wx,r)}function zS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Mx,r)}function kS(e){switch(e){case 5126:return pS;case 35664:return mS;case 35665:return gS;case 35666:return xS;case 35674:return yS;case 35675:return vS;case 35676:return MS;case 5124:case 35670:return _S;case 35667:case 35671:return wS;case 35668:case 35672:return bS;case 35669:case 35673:return SS;case 5125:return TS;case 36294:return AS;case 36295:return ES;case 36296:return CS;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return zS}}function DS(e,t){e.uniform1fv(this.addr,t)}function LS(e,t){let n=Ho(t,this.size,2);e.uniform2fv(this.addr,n)}function US(e,t){let n=Ho(t,this.size,3);e.uniform3fv(this.addr,n)}function FS(e,t){let n=Ho(t,this.size,4);e.uniform4fv(this.addr,n)}function NS(e,t){let n=Ho(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function OS(e,t){let n=Ho(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function BS(e,t){let n=Ho(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function VS(e,t){e.uniform1iv(this.addr,t)}function GS(e,t){e.uniform2iv(this.addr,t)}function HS(e,t){e.uniform3iv(this.addr,t)}function WS(e,t){e.uniform4iv(this.addr,t)}function XS(e,t){e.uniform1uiv(this.addr,t)}function qS(e,t){e.uniform2uiv(this.addr,t)}function YS(e,t){e.uniform3uiv(this.addr,t)}function ZS(e,t){e.uniform4uiv(this.addr,t)}function $S(e,t,n){let i=this.cache,r=t.length,s=hu(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||vx,s[o])}function JS(e,t,n){let i=this.cache,r=t.length,s=hu(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||_x,s[o])}function jS(e,t,n){let i=this.cache,r=t.length,s=hu(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||wx,s[o])}function KS(e,t,n){let i=this.cache,r=t.length,s=hu(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||Mx,s[o])}function QS(e){switch(e){case 5126:return DS;case 35664:return LS;case 35665:return US;case 35666:return FS;case 35674:return NS;case 35675:return OS;case 35676:return BS;case 5124:case 35670:return VS;case 35667:case 35671:return GS;case 35668:case 35672:return HS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return qS;case 36295:return YS;case 36296:return ZS;case 35678:case 36198:case 36298:case 36306:case 35682:return $S;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return KS}}var Nd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=kS(n.type)}},Od=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=QS(n.type)}},Bd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,n[a.id],i)}}},Fd=/(\w+)(\])?(\[|\.)?/g;function ax(e,t){e.seq.push(t),e.map[t.id]=t}function tT(e,t,n){let i=e.name,r=i.length;for(Fd.lastIndex=0;;){let s=Fd.exec(i),o=Fd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ax(n,c===void 0?new Nd(a,e,t):new Od(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Bd(a),ax(n,u)),n=u}}}var Go=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);tT(s,o,this)}}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in n&&i.push(o)}return i}};function lx(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var eT=37297,nT=0;function iT(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var cx=new jt;function rT(e){ue._getMatrix(cx,ue.workingColorSpace,e);let t=`mat3( ${cx.elements.map(n=>n.toFixed(4))} )`;switch(ue.getTransfer(e)){case Oa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function hx(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+iT(e.getShaderSource(t),a)}else return s}function sT(e,t){let n=rT(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function oT(e,t){let n;switch(t){case Tg:n="Linear";break;case Ag:n="Reinhard";break;case Eg:n="Cineon";break;case Cg:n="ACESFilmic";break;case Ig:n="AgX";break;case Pg:n="Neutral";break;case Rg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var au=new O;function aT(){ue.getLuminanceCoefficients(au);let e=au.x.toFixed(4),t=au.y.toFixed(4),n=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lT(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function cT(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function hT(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function yl(e){return e!==""}function ux(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fx(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(e){return e.replace(uT,dT)}var fT=new Map;function dT(e,t){let n=ne[t];if(n===void 0){let i=fT.get(t);if(i!==void 0)n=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vd(n)}var pT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dx(e){return e.replace(pT,mT)}function mT(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function px(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function gT(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===rg?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function xT(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yT(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===As&&(t="ENVMAP_MODE_REFRACTION"),t}function vT(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case vh:t="ENVMAP_BLENDING_MULTIPLY";break;case bg:t="ENVMAP_BLENDING_MIX";break;case Sg:t="ENVMAP_BLENDING_ADD";break}return t}function MT(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function _T(e,t,n,i){let r=e.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=gT(n),c=xT(n),h=yT(n),u=vT(n),d=MT(n),f=lT(n),p=cT(s),x=r.createProgram(),g,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(yl).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(yl).join(`
`),m.length>0&&(m+=`
`)):(g=[px(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),m=[px(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?ne.tonemapping_pars_fragment:"",n.toneMapping!==hr?oT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,sT("linearToOutputTexel",n.outputColorSpace),aT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yl).join(`
`)),o=Vd(o),o=ux(o,n),o=fx(o,n),a=Vd(a),a=ux(a,n),a=fx(a,n),o=dx(o),a=dx(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===Ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+g+o,y=M+m+a,S=lx(r,r.VERTEX_SHADER,v),b=lx(r,r.FRAGMENT_SHADER,y);r.attachShader(x,S),r.attachShader(x,b),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(A){if(e.debug.checkShaderErrors){let z=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(b)||"",k=z.trim(),F=R.trim(),N=U.trim(),D=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,S,b);else{let V=hx(r,S,"vertex"),$=hx(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+V+`
`+$)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||N==="")&&(q=!1);q&&(A.diagnostics={runnable:D,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:N,prefix:m}})}r.deleteShader(S),r.deleteShader(b),C=new Go(r,x),_=hT(r,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(x,eT)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nT++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var wT=0,Gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Hd(t),n.set(t,i)),i}},Hd=class{constructor(t){this.id=wT++,this.code=t,this.usedTimes=0}};function bT(e,t,n,i,r,s,o){let a=new Xa,l=new Gd,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,T,A,z,R){let U=z.fog,k=R.geometry,F=_.isMeshStandardMaterial?z.environment:null,N=(_.isMeshStandardMaterial?n:t).get(_.envMap||F),D=N&&N.mapping===ul?N.image.height:null,q=p[_.type];_.precision!==null&&(f=r.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=V!==void 0?V.length:0,it=0;k.morphAttributes.position!==void 0&&(it=1),k.morphAttributes.normal!==void 0&&(it=2),k.morphAttributes.color!==void 0&&(it=3);let ut,Gt,kt,j;if(q){let ge=Gi[q];ut=ge.vertexShader,Gt=ge.fragmentShader}else ut=_.vertexShader,Gt=_.fragmentShader,l.update(_),kt=l.getVertexShaderID(_),j=l.getFragmentShaderID(_);let tt=e.getRenderTarget(),Mt=e.state.buffers.depth.getReversed(),Xt=R.isInstancedMesh===!0,Dt=R.isBatchedMesh===!0,ce=!!_.map,fn=!!_.matcap,B=!!N,De=!!_.aoMap,Jt=!!_.lightMap,Yt=!!_.bumpMap,Et=!!_.normalMap,Le=!!_.displacementMap,Ct=!!_.emissiveMap,te=!!_.metalnessMap,je=!!_.roughnessMap,Ge=_.anisotropy>0,L=_.clearcoat>0,E=_.dispersion>0,X=_.iridescence>0,Q=_.sheen>0,rt=_.transmission>0,K=Ge&&!!_.anisotropyMap,zt=L&&!!_.clearcoatMap,ct=L&&!!_.clearcoatNormalMap,Rt=L&&!!_.clearcoatRoughnessMap,It=X&&!!_.iridescenceMap,at=X&&!!_.iridescenceThicknessMap,mt=Q&&!!_.sheenColorMap,qt=Q&&!!_.sheenRoughnessMap,Pt=!!_.specularMap,dt=!!_.specularColorMap,Qt=!!_.specularIntensityMap,G=rt&&!!_.transmissionMap,lt=rt&&!!_.thicknessMap,ht=!!_.gradientMap,_t=!!_.alphaMap,st=_.alphaTest>0,nt=!!_.alphaHash,At=!!_.extensions,$t=hr;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&($t=e.toneMapping);let Ee={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:ut,fragmentShader:Gt,defines:_.defines,customVertexShaderID:kt,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&R._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&R.instanceColor!==null,instancingMorph:Xt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?e.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ms,alphaToCoverage:!!_.alphaToCoverage,map:ce,matcap:fn,envMap:B,envMapMode:B&&N.mapping,envMapCubeUVHeight:D,aoMap:De,lightMap:Jt,bumpMap:Yt,normalMap:Et,displacementMap:d&&Le,emissiveMap:Ct,normalMapObjectSpace:Et&&_.normalMapType===Lg,normalMapTangentSpace:Et&&_.normalMapType===iu,metalnessMap:te,roughnessMap:je,anisotropy:Ge,anisotropyMap:K,clearcoat:L,clearcoatMap:zt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:E,iridescence:X,iridescenceMap:It,iridescenceThicknessMap:at,sheen:Q,sheenColorMap:mt,sheenRoughnessMap:qt,specularMap:Pt,specularColorMap:dt,specularIntensityMap:Qt,transmission:rt,transmissionMap:G,thicknessMap:lt,gradientMap:ht,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:st,alphaHash:nt,combine:_.combine,mapUv:ce&&x(_.map.channel),aoMapUv:De&&x(_.aoMap.channel),lightMapUv:Jt&&x(_.lightMap.channel),bumpMapUv:Yt&&x(_.bumpMap.channel),normalMapUv:Et&&x(_.normalMap.channel),displacementMapUv:Le&&x(_.displacementMap.channel),emissiveMapUv:Ct&&x(_.emissiveMap.channel),metalnessMapUv:te&&x(_.metalnessMap.channel),roughnessMapUv:je&&x(_.roughnessMap.channel),anisotropyMapUv:K&&x(_.anisotropyMap.channel),clearcoatMapUv:zt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:qt&&x(_.sheenRoughnessMap.channel),specularMapUv:Pt&&x(_.specularMap.channel),specularColorMapUv:dt&&x(_.specularColorMap.channel),specularIntensityMapUv:Qt&&x(_.specularIntensityMap.channel),transmissionMapUv:G&&x(_.transmissionMap.channel),thicknessMapUv:lt&&x(_.thicknessMap.channel),alphaMapUv:_t&&x(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Et||Ge),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(ce||_t),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:R.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:it,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:$t,decodeVideoTexture:ce&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===ve,decodeVideoTextureEmissive:Ct&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Te,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:At&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&_.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function m(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)T.push(A),T.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(M(T,_),v(T,_),T.push(e.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function M(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function v(_,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let T=p[_.type],A;if(T){let z=Gi[T];A=qg.clone(z.uniforms)}else A=_.uniforms;return A}function S(_,T){let A;for(let z=0,R=h.length;z<R;z++){let U=h[z];if(U.cacheKey===T){A=U,++A.usedTimes;break}}return A===void 0&&(A=new _T(e,T,_,s),h.push(A)),A}function b(_){if(--_.usedTimes===0){let T=h.indexOf(_);h[T]=h[h.length-1],h.pop(),_.destroy()}}function w(_){l.remove(_)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function ST(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function TT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function mx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function gx(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,d,f,p,x,g){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):n.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):n.unshift(m)}function c(u,d){n.length>1&&n.sort(u||TT),i.length>1&&i.sort(d||mx),r.length>1&&r.sort(d||mx)}function h(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function AT(){let e=new WeakMap;function t(i,r){let s=e.get(i),o;return s===void 0?(o=new gx,e.set(i,[o])):r>=s.length?(o=new gx,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ET(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new xt};break;case"SpotLight":n={position:new O,direction:new O,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function CT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var RT=0;function IT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function PT(e){let t=new ET,n=CT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new Me,o=new Me;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,v=0,y=0,S=0,b=0,w=0;c.sort(IT);for(let _=0,T=c.length;_<T;_++){let A=c[_],z=A.color,R=A.intensity,U=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=z.r*R,u+=z.g*R,d+=z.b*R;else if(A.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(A.sh.coefficients[F],R);w++}else if(A.isDirectionalLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,D=n.get(A);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=A.shadow.matrix,M++}i.directional[f]=F,f++}else if(A.isSpotLight){let F=t.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(z).multiplyScalar(R),F.distance=U,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,i.spot[x]=F;let N=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,N.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[x]=N.matrix,A.castShadow){let D=n.get(A);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=k,y++}x++}else if(A.isRectAreaLight){let F=t.get(A);F.color.copy(z).multiplyScalar(R),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=F,g++}else if(A.isPointLight){let F=t.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let N=A.shadow,D=n.get(A);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=A.shadow.matrix,v++}i.point[p]=F,p++}else if(A.isHemisphereLight){let F=t.get(A);F.skyColor.copy(A.color).multiplyScalar(R),F.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[m]=F,m++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-b,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=w,i.version=RT++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let v=c[m];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function xx(e){let t=new PT(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function zT(e){let t=new WeakMap;function n(r,s=0){let o=t.get(r),a;return o===void 0?(a=new xx(e),t.set(r,[a])):s>=o.length?(a=new xx(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var kT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DT=`uniform sampler2D shadow_pass;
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
}`;function LT(e,t,n){let i=new Nr,r=new Ot,s=new Ot,o=new pe,a=new th({depthPacking:Dg}),l=new eh,c={},h=n.maxTextureSize,u={[or]:An,[An]:or,[Te]:Te},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:kT,fragmentShader:DT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pd;let m=this.type;this.render=function(b,w,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let _=e.getRenderTarget(),T=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),z=e.state;z.setBlending(cr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let R=m!==Vi&&this.type===Vi,U=m===Vi&&this.type!==Vi;for(let k=0,F=b.length;k<F;k++){let N=b[k],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let q=D.getFrameExtents();if(r.multiply(q),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/q.x),r.x=s.x*q.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/q.y),r.y=s.y*q.y,D.mapSize.y=s.y)),D.map===null||R===!0||U===!0){let $=this.type!==Vi?{minFilter:In,magFilter:In}:{};D.map!==null&&D.map.dispose(),D.map=new ri(r.x,r.y,$),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}e.setRenderTarget(D.map),e.clear();let V=D.getViewportCount();for(let $=0;$<V;$++){let it=D.getViewport($);o.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),z.viewport(o),D.updateMatrices(N,$),i=D.getFrustum(),y(w,C,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===Vi&&M(D,C),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(_,T,A)};function M(b,w){let C=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ri(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(w,null,C,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(w,null,C,f,x,null)}function v(b,w,C,_){let T=null,A=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=C.isPointLight===!0?l:a,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let z=T.uuid,R=w.uuid,U=c[z];U===void 0&&(U={},c[z]=U);let k=U[R];k===void 0&&(k=T.clone(),U[R]=k,w.addEventListener("dispose",S)),T=k}if(T.visible=w.visible,T.wireframe=w.wireframe,_===Vi?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:u[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,C.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let z=e.properties.get(T);z.light=C}return T}function y(b,w,C,_,T){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Vi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let R=t.update(b),U=b.material;if(Array.isArray(U)){let k=R.groups;for(let F=0,N=k.length;F<N;F++){let D=k[F],q=U[D.materialIndex];if(q&&q.visible){let V=v(b,q,_,T);b.onBeforeShadow(e,b,w,C,R,V,D),e.renderBufferDirect(C,null,R,V,b,D),b.onAfterShadow(e,b,w,C,R,V,D)}}}else if(U.visible){let k=v(b,U,_,T);b.onBeforeShadow(e,b,w,C,R,k,null),e.renderBufferDirect(C,null,R,k,b,null),b.onAfterShadow(e,b,w,C,R,k,null)}}let z=b.children;for(let R=0,U=z.length;R<U;R++)y(z[R],w,C,_,T)}function S(b){b.target.removeEventListener("dispose",S);for(let C in c){let _=c[C],T=b.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}var UT={[fh]:dh,[ph]:xh,[mh]:yh,[ys]:gh,[dh]:fh,[xh]:ph,[yh]:mh,[gh]:ys};function FT(e,t){function n(){let G=!1,lt=new pe,ht=null,_t=new pe(0,0,0,0);return{setMask:function(st){ht!==st&&!G&&(e.colorMask(st,st,st,st),ht=st)},setLocked:function(st){G=st},setClear:function(st,nt,At,$t,Ee){Ee===!0&&(st*=$t,nt*=$t,At*=$t),lt.set(st,nt,At,$t),_t.equals(lt)===!1&&(e.clearColor(st,nt,At,$t),_t.copy(lt))},reset:function(){G=!1,ht=null,_t.set(-1,0,0,0)}}}function i(){let G=!1,lt=!1,ht=null,_t=null,st=null;return{setReversed:function(nt){if(lt!==nt){let At=t.get("EXT_clip_control");nt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),lt=nt;let $t=st;st=null,this.setClear($t)}},getReversed:function(){return lt},setTest:function(nt){nt?tt(e.DEPTH_TEST):Mt(e.DEPTH_TEST)},setMask:function(nt){ht!==nt&&!G&&(e.depthMask(nt),ht=nt)},setFunc:function(nt){if(lt&&(nt=UT[nt]),_t!==nt){switch(nt){case fh:e.depthFunc(e.NEVER);break;case dh:e.depthFunc(e.ALWAYS);break;case ph:e.depthFunc(e.LESS);break;case ys:e.depthFunc(e.LEQUAL);break;case mh:e.depthFunc(e.EQUAL);break;case gh:e.depthFunc(e.GEQUAL);break;case xh:e.depthFunc(e.GREATER);break;case yh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_t=nt}},setLocked:function(nt){G=nt},setClear:function(nt){st!==nt&&(lt&&(nt=1-nt),e.clearDepth(nt),st=nt)},reset:function(){G=!1,ht=null,_t=null,st=null,lt=!1}}}function r(){let G=!1,lt=null,ht=null,_t=null,st=null,nt=null,At=null,$t=null,Ee=null;return{setTest:function(ge){G||(ge?tt(e.STENCIL_TEST):Mt(e.STENCIL_TEST))},setMask:function(ge){lt!==ge&&!G&&(e.stencilMask(ge),lt=ge)},setFunc:function(ge,ji,ki){(ht!==ge||_t!==ji||st!==ki)&&(e.stencilFunc(ge,ji,ki),ht=ge,_t=ji,st=ki)},setOp:function(ge,ji,ki){(nt!==ge||At!==ji||$t!==ki)&&(e.stencilOp(ge,ji,ki),nt=ge,At=ji,$t=ki)},setLocked:function(ge){G=ge},setClear:function(ge){Ee!==ge&&(e.clearStencil(ge),Ee=ge)},reset:function(){G=!1,lt=null,ht=null,_t=null,st=null,nt=null,At=null,$t=null,Ee=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,v=null,y=null,S=null,b=null,w=new xt(0,0,0),C=0,_=!1,T=null,A=null,z=null,R=null,U=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,N=0,D=e.getParameter(e.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=N>=2);let q=null,V={},$=e.getParameter(e.SCISSOR_BOX),it=e.getParameter(e.VIEWPORT),ut=new pe().fromArray($),Gt=new pe().fromArray(it);function kt(G,lt,ht,_t){let st=new Uint8Array(4),nt=e.createTexture();e.bindTexture(G,nt),e.texParameteri(G,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(G,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let At=0;At<ht;At++)G===e.TEXTURE_3D||G===e.TEXTURE_2D_ARRAY?e.texImage3D(lt,0,e.RGBA,1,1,_t,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(lt+At,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return nt}let j={};j[e.TEXTURE_2D]=kt(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=kt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=kt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=kt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(e.DEPTH_TEST),o.setFunc(ys),Yt(!1),Et(dd),tt(e.CULL_FACE),De(cr);function tt(G){h[G]!==!0&&(e.enable(G),h[G]=!0)}function Mt(G){h[G]!==!1&&(e.disable(G),h[G]=!1)}function Xt(G,lt){return u[G]!==lt?(e.bindFramebuffer(G,lt),u[G]=lt,G===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=lt),G===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=lt),!0):!1}function Dt(G,lt){let ht=f,_t=!1;if(G){ht=d.get(lt),ht===void 0&&(ht=[],d.set(lt,ht));let st=G.textures;if(ht.length!==st.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let nt=0,At=st.length;nt<At;nt++)ht[nt]=e.COLOR_ATTACHMENT0+nt;ht.length=st.length,_t=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,_t=!0);_t&&e.drawBuffers(ht)}function ce(G){return p!==G?(e.useProgram(G),p=G,!0):!1}let fn={[Ur]:e.FUNC_ADD,[og]:e.FUNC_SUBTRACT,[ag]:e.FUNC_REVERSE_SUBTRACT};fn[lg]=e.MIN,fn[cg]=e.MAX;let B={[hg]:e.ZERO,[ug]:e.ONE,[fg]:e.SRC_COLOR,[Hc]:e.SRC_ALPHA,[yg]:e.SRC_ALPHA_SATURATE,[gg]:e.DST_COLOR,[pg]:e.DST_ALPHA,[dg]:e.ONE_MINUS_SRC_COLOR,[Wc]:e.ONE_MINUS_SRC_ALPHA,[xg]:e.ONE_MINUS_DST_COLOR,[mg]:e.ONE_MINUS_DST_ALPHA,[vg]:e.CONSTANT_COLOR,[Mg]:e.ONE_MINUS_CONSTANT_COLOR,[_g]:e.CONSTANT_ALPHA,[wg]:e.ONE_MINUS_CONSTANT_ALPHA};function De(G,lt,ht,_t,st,nt,At,$t,Ee,ge){if(G===cr){x===!0&&(Mt(e.BLEND),x=!1);return}if(x===!1&&(tt(e.BLEND),x=!0),G!==sg){if(G!==g||ge!==_){if((m!==Ur||y!==Ur)&&(e.blendEquation(e.FUNC_ADD),m=Ur,y=Ur),ge)switch(G){case xs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vr:e.blendFunc(e.ONE,e.ONE);break;case md:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case gd:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case xs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case md:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,v=null,S=null,b=null,w.set(0,0,0),C=0,g=G,_=ge}return}st=st||lt,nt=nt||ht,At=At||_t,(lt!==m||st!==y)&&(e.blendEquationSeparate(fn[lt],fn[st]),m=lt,y=st),(ht!==M||_t!==v||nt!==S||At!==b)&&(e.blendFuncSeparate(B[ht],B[_t],B[nt],B[At]),M=ht,v=_t,S=nt,b=At),($t.equals(w)===!1||Ee!==C)&&(e.blendColor($t.r,$t.g,$t.b,Ee),w.copy($t),C=Ee),g=G,_=!1}function Jt(G,lt){G.side===Te?Mt(e.CULL_FACE):tt(e.CULL_FACE);let ht=G.side===An;lt&&(ht=!ht),Yt(ht),G.blending===xs&&G.transparent===!1?De(cr):De(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let _t=G.stencilWrite;a.setTest(_t),_t&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ct(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?tt(e.SAMPLE_ALPHA_TO_COVERAGE):Mt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(G){T!==G&&(G?e.frontFace(e.CW):e.frontFace(e.CCW),T=G)}function Et(G){G!==ng?(tt(e.CULL_FACE),G!==A&&(G===dd?e.cullFace(e.BACK):G===ig?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Mt(e.CULL_FACE),A=G}function Le(G){G!==z&&(F&&e.lineWidth(G),z=G)}function Ct(G,lt,ht){G?(tt(e.POLYGON_OFFSET_FILL),(R!==lt||U!==ht)&&(e.polygonOffset(lt,ht),R=lt,U=ht)):Mt(e.POLYGON_OFFSET_FILL)}function te(G){G?tt(e.SCISSOR_TEST):Mt(e.SCISSOR_TEST)}function je(G){G===void 0&&(G=e.TEXTURE0+k-1),q!==G&&(e.activeTexture(G),q=G)}function Ge(G,lt,ht){ht===void 0&&(q===null?ht=e.TEXTURE0+k-1:ht=q);let _t=V[ht];_t===void 0&&(_t={type:void 0,texture:void 0},V[ht]=_t),(_t.type!==G||_t.texture!==lt)&&(q!==ht&&(e.activeTexture(ht),q=ht),e.bindTexture(G,lt||j[G]),_t.type=G,_t.texture=lt)}function L(){let G=V[q];G!==void 0&&G.type!==void 0&&(e.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{e.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{e.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{e.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{e.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{e.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{e.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{e.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(G){ut.equals(G)===!1&&(e.scissor(G.x,G.y,G.z,G.w),ut.copy(G))}function qt(G){Gt.equals(G)===!1&&(e.viewport(G.x,G.y,G.z,G.w),Gt.copy(G))}function Pt(G,lt){let ht=c.get(lt);ht===void 0&&(ht=new WeakMap,c.set(lt,ht));let _t=ht.get(G);_t===void 0&&(_t=e.getUniformBlockIndex(lt,G.name),ht.set(G,_t))}function dt(G,lt){let _t=c.get(lt).get(G);l.get(lt)!==_t&&(e.uniformBlockBinding(lt,_t,G.__bindingPointIndex),l.set(lt,_t))}function Qt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},q=null,V={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,v=null,y=null,S=null,b=null,w=new xt(0,0,0),C=0,_=!1,T=null,A=null,z=null,R=null,U=null,ut.set(0,0,e.canvas.width,e.canvas.height),Gt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:Mt,bindFramebuffer:Xt,drawBuffers:Dt,useProgram:ce,setBlending:De,setMaterial:Jt,setFlipSided:Yt,setCullFace:Et,setLineWidth:Le,setPolygonOffset:Ct,setScissorTest:te,activeTexture:je,bindTexture:Ge,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:X,texImage2D:It,texImage3D:at,updateUBOMapping:Pt,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:Q,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:zt,scissor:mt,viewport:qt,reset:Qt}}function NT(e,t,n,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return f?new OffscreenCanvas(L,E):Ga("canvas")}function x(L,E,X){let Q=1,rt=Ge(L);if((rt.width>X||rt.height>X)&&(Q=X/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let K=Math.floor(Q*rt.width),zt=Math.floor(Q*rt.height);u===void 0&&(u=p(K,zt));let ct=E?p(K,zt):u;return ct.width=K,ct.height=zt,ct.getContext("2d").drawImage(L,0,0,K,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+zt+")."),ct}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){e.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?e.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(L,E,X,Q,rt=!1){if(L!==null){if(e[L]!==void 0)return e[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=E;if(E===e.RED&&(X===e.FLOAT&&(K=e.R32F),X===e.HALF_FLOAT&&(K=e.R16F),X===e.UNSIGNED_BYTE&&(K=e.R8)),E===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.R8UI),X===e.UNSIGNED_SHORT&&(K=e.R16UI),X===e.UNSIGNED_INT&&(K=e.R32UI),X===e.BYTE&&(K=e.R8I),X===e.SHORT&&(K=e.R16I),X===e.INT&&(K=e.R32I)),E===e.RG&&(X===e.FLOAT&&(K=e.RG32F),X===e.HALF_FLOAT&&(K=e.RG16F),X===e.UNSIGNED_BYTE&&(K=e.RG8)),E===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.RG8UI),X===e.UNSIGNED_SHORT&&(K=e.RG16UI),X===e.UNSIGNED_INT&&(K=e.RG32UI),X===e.BYTE&&(K=e.RG8I),X===e.SHORT&&(K=e.RG16I),X===e.INT&&(K=e.RG32I)),E===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.RGB8UI),X===e.UNSIGNED_SHORT&&(K=e.RGB16UI),X===e.UNSIGNED_INT&&(K=e.RGB32UI),X===e.BYTE&&(K=e.RGB8I),X===e.SHORT&&(K=e.RGB16I),X===e.INT&&(K=e.RGB32I)),E===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),X===e.UNSIGNED_INT&&(K=e.RGBA32UI),X===e.BYTE&&(K=e.RGBA8I),X===e.SHORT&&(K=e.RGBA16I),X===e.INT&&(K=e.RGBA32I)),E===e.RGB&&(X===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),E===e.RGBA){let zt=rt?Oa:ue.getTransfer(Q);X===e.FLOAT&&(K=e.RGBA32F),X===e.HALF_FLOAT&&(K=e.RGBA16F),X===e.UNSIGNED_BYTE&&(K=zt===ve?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(L,E){let X;return L?E===null||E===Hr||E===Fo?X=e.DEPTH24_STENCIL8:E===Si?X=e.DEPTH32F_STENCIL8:E===Lo&&(X=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hr||E===Fo?X=e.DEPTH_COMPONENT24:E===Si?X=e.DEPTH_COMPONENT32F:E===Lo&&(X=e.DEPTH_COMPONENT16),X}function S(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==In&&L.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){let E=L.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&h.delete(E)}function w(L){let E=L.target;E.removeEventListener("dispose",w),T(E)}function C(L){let E=i.get(L);if(E.__webglInit===void 0)return;let X=L.source,Q=d.get(X);if(Q){let rt=Q[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&_(L),Object.keys(Q).length===0&&d.delete(X)}i.remove(L)}function _(L){let E=i.get(L);e.deleteTexture(E.__webglTexture);let X=L.source,Q=d.get(X);delete Q[E.__cacheKey],o.memory.textures--}function T(L){let E=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let rt=0;rt<E.__webglFramebuffer[Q].length;rt++)e.deleteFramebuffer(E.__webglFramebuffer[Q][rt]);else e.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)e.deleteFramebuffer(E.__webglFramebuffer[Q]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=L.textures;for(let Q=0,rt=X.length;Q<rt;Q++){let K=i.get(X[Q]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(L)}let A=0;function z(){A=0}function R(){let L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L}function U(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function k(L,E){let X=i.get(L);if(L.isVideoTexture&&te(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,L,E);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+E)}function F(L,E){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){j(X,L,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+E)}function N(L,E){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){j(X,L,E);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+E)}function D(L,E){let X=i.get(L);if(L.version>0&&X.__version!==L.version){tt(X,L,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+E)}let q={[vs]:e.REPEAT,[Dr]:e.CLAMP_TO_EDGE,[Xc]:e.MIRRORED_REPEAT},V={[In]:e.NEAREST,[zg]:e.NEAREST_MIPMAP_NEAREST,[fl]:e.NEAREST_MIPMAP_LINEAR,[tn]:e.LINEAR,[wh]:e.LINEAR_MIPMAP_NEAREST,[Gr]:e.LINEAR_MIPMAP_LINEAR},$={[Ug]:e.NEVER,[Gg]:e.ALWAYS,[Fg]:e.LESS,[Td]:e.LEQUAL,[Ng]:e.EQUAL,[Vg]:e.GEQUAL,[Og]:e.GREATER,[Bg]:e.NOTEQUAL};function it(L,E){if(E.type===Si&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===tn||E.magFilter===wh||E.magFilter===fl||E.magFilter===Gr||E.minFilter===tn||E.minFilter===wh||E.minFilter===fl||E.minFilter===Gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(L,e.TEXTURE_WRAP_S,q[E.wrapS]),e.texParameteri(L,e.TEXTURE_WRAP_T,q[E.wrapT]),(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)&&e.texParameteri(L,e.TEXTURE_WRAP_R,q[E.wrapR]),e.texParameteri(L,e.TEXTURE_MAG_FILTER,V[E.magFilter]),e.texParameteri(L,e.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(e.texParameteri(L,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(L,e.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===In||E.minFilter!==fl&&E.minFilter!==Gr||E.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ut(L,E){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));let Q=E.source,rt=d.get(Q);rt===void 0&&(rt={},d.set(Q,rt));let K=U(E);if(K!==L.__cacheKey){rt[K]===void 0&&(rt[K]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[K].usedTimes++;let zt=rt[L.__cacheKey];zt!==void 0&&(rt[L.__cacheKey].usedTimes--,zt.usedTimes===0&&_(E)),L.__cacheKey=K,L.__webglTexture=rt[K].texture}return X}function Gt(L,E,X){return Math.floor(Math.floor(L/X)/E)}function kt(L,E,X,Q){let K=L.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,X,Q,E.data);else{K.sort((at,mt)=>at.start-mt.start);let zt=0;for(let at=1;at<K.length;at++){let mt=K[zt],qt=K[at],Pt=mt.start+mt.count,dt=Gt(qt.start,E.width,4),Qt=Gt(mt.start,E.width,4);qt.start<=Pt+1&&dt===Qt&&Gt(qt.start+qt.count-1,E.width,4)===dt?mt.count=Math.max(mt.count,qt.start+qt.count-mt.start):(++zt,K[zt]=qt)}K.length=zt+1;let ct=e.getParameter(e.UNPACK_ROW_LENGTH),Rt=e.getParameter(e.UNPACK_SKIP_PIXELS),It=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let at=0,mt=K.length;at<mt;at++){let qt=K[at],Pt=Math.floor(qt.start/4),dt=Math.ceil(qt.count/4),Qt=Pt%E.width,G=Math.floor(Pt/E.width),lt=dt,ht=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Qt),e.pixelStorei(e.UNPACK_SKIP_ROWS,G),n.texSubImage2D(e.TEXTURE_2D,0,Qt,G,lt,ht,X,Q,E.data)}L.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ct),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(e.UNPACK_SKIP_ROWS,It)}}function j(L,E,X){let Q=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=e.TEXTURE_3D);let rt=ut(L,E),K=E.source;n.bindTexture(Q,L.__webglTexture,e.TEXTURE0+X);let zt=i.get(K);if(K.version!==zt.__version||rt===!0){n.activeTexture(e.TEXTURE0+X);let ct=ue.getPrimaries(ue.workingColorSpace),Rt=E.colorSpace===Ti?null:ue.getPrimaries(E.colorSpace),It=E.colorSpace===Ti||ct===Rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let at=x(E.image,!1,r.maxTextureSize);at=je(E,at);let mt=s.convert(E.format,E.colorSpace),qt=s.convert(E.type),Pt=v(E.internalFormat,mt,qt,E.colorSpace,E.isVideoTexture);it(Q,E);let dt,Qt=E.mipmaps,G=E.isVideoTexture!==!0,lt=zt.__version===void 0||rt===!0,ht=K.dataReady,_t=S(E,at);if(E.isDepthTexture)Pt=y(E.format===No,E.type),lt&&(G?n.texStorage2D(e.TEXTURE_2D,1,Pt,at.width,at.height):n.texImage2D(e.TEXTURE_2D,0,Pt,at.width,at.height,0,mt,qt,null));else if(E.isDataTexture)if(Qt.length>0){G&&lt&&n.texStorage2D(e.TEXTURE_2D,_t,Pt,Qt[0].width,Qt[0].height);for(let st=0,nt=Qt.length;st<nt;st++)dt=Qt[st],G?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,qt,dt.data):n.texImage2D(e.TEXTURE_2D,st,Pt,dt.width,dt.height,0,mt,qt,dt.data);E.generateMipmaps=!1}else G?(lt&&n.texStorage2D(e.TEXTURE_2D,_t,Pt,at.width,at.height),ht&&kt(E,at,mt,qt)):n.texImage2D(e.TEXTURE_2D,0,Pt,at.width,at.height,0,mt,qt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){G&&lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,_t,Pt,Qt[0].width,Qt[0].height,at.depth);for(let st=0,nt=Qt.length;st<nt;st++)if(dt=Qt[st],E.format!==oi)if(mt!==null)if(G){if(ht)if(E.layerUpdates.size>0){let At=Pd(dt.width,dt.height,E.format,E.type);for(let $t of E.layerUpdates){let Ee=dt.data.subarray($t*At/dt.data.BYTES_PER_ELEMENT,($t+1)*At/dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,$t,dt.width,dt.height,1,mt,Ee)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,dt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,Pt,dt.width,dt.height,at.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ht&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,qt,dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,Pt,dt.width,dt.height,at.depth,0,mt,qt,dt.data)}else{G&&lt&&n.texStorage2D(e.TEXTURE_2D,_t,Pt,Qt[0].width,Qt[0].height);for(let st=0,nt=Qt.length;st<nt;st++)dt=Qt[st],E.format!==oi?mt!==null?G?ht&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,dt.data):n.compressedTexImage2D(e.TEXTURE_2D,st,Pt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,qt,dt.data):n.texImage2D(e.TEXTURE_2D,st,Pt,dt.width,dt.height,0,mt,qt,dt.data)}else if(E.isDataArrayTexture)if(G){if(lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,_t,Pt,at.width,at.height,at.depth),ht)if(E.layerUpdates.size>0){let st=Pd(at.width,at.height,E.format,E.type);for(let nt of E.layerUpdates){let At=at.data.subarray(nt*st/at.data.BYTES_PER_ELEMENT,(nt+1)*st/at.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,mt,qt,At)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,mt,qt,at.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Pt,at.width,at.height,at.depth,0,mt,qt,at.data);else if(E.isData3DTexture)G?(lt&&n.texStorage3D(e.TEXTURE_3D,_t,Pt,at.width,at.height,at.depth),ht&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,mt,qt,at.data)):n.texImage3D(e.TEXTURE_3D,0,Pt,at.width,at.height,at.depth,0,mt,qt,at.data);else if(E.isFramebufferTexture){if(lt)if(G)n.texStorage2D(e.TEXTURE_2D,_t,Pt,at.width,at.height);else{let st=at.width,nt=at.height;for(let At=0;At<_t;At++)n.texImage2D(e.TEXTURE_2D,At,Pt,st,nt,0,mt,qt,null),st>>=1,nt>>=1}}else if(Qt.length>0){if(G&&lt){let st=Ge(Qt[0]);n.texStorage2D(e.TEXTURE_2D,_t,Pt,st.width,st.height)}for(let st=0,nt=Qt.length;st<nt;st++)dt=Qt[st],G?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,mt,qt,dt):n.texImage2D(e.TEXTURE_2D,st,Pt,mt,qt,dt);E.generateMipmaps=!1}else if(G){if(lt){let st=Ge(at);n.texStorage2D(e.TEXTURE_2D,_t,Pt,st.width,st.height)}ht&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,qt,at)}else n.texImage2D(e.TEXTURE_2D,0,Pt,mt,qt,at);g(E)&&m(Q),zt.__version=K.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function tt(L,E,X){if(E.image.length!==6)return;let Q=ut(L,E),rt=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+X);let K=i.get(rt);if(rt.version!==K.__version||Q===!0){n.activeTexture(e.TEXTURE0+X);let zt=ue.getPrimaries(ue.workingColorSpace),ct=E.colorSpace===Ti?null:ue.getPrimaries(E.colorSpace),Rt=E.colorSpace===Ti||zt===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let It=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,mt=[];for(let nt=0;nt<6;nt++)!It&&!at?mt[nt]=x(E.image[nt],!0,r.maxCubemapSize):mt[nt]=at?E.image[nt].image:E.image[nt],mt[nt]=je(E,mt[nt]);let qt=mt[0],Pt=s.convert(E.format,E.colorSpace),dt=s.convert(E.type),Qt=v(E.internalFormat,Pt,dt,E.colorSpace),G=E.isVideoTexture!==!0,lt=K.__version===void 0||Q===!0,ht=rt.dataReady,_t=S(E,qt);it(e.TEXTURE_CUBE_MAP,E);let st;if(It){G&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,Qt,qt.width,qt.height);for(let nt=0;nt<6;nt++){st=mt[nt].mipmaps;for(let At=0;At<st.length;At++){let $t=st[At];E.format!==oi?Pt!==null?G?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,0,0,$t.width,$t.height,Pt,$t.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,Qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,0,0,$t.width,$t.height,Pt,dt,$t.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At,Qt,$t.width,$t.height,0,Pt,dt,$t.data)}}}else{if(st=E.mipmaps,G&&lt){st.length>0&&_t++;let nt=Ge(mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,Qt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){G?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,mt[nt].width,mt[nt].height,Pt,dt,mt[nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Qt,mt[nt].width,mt[nt].height,0,Pt,dt,mt[nt].data);for(let At=0;At<st.length;At++){let Ee=st[At].image[nt].image;G?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,0,0,Ee.width,Ee.height,Pt,dt,Ee.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,Qt,Ee.width,Ee.height,0,Pt,dt,Ee.data)}}else{G?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt,dt,mt[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Qt,Pt,dt,mt[nt]);for(let At=0;At<st.length;At++){let $t=st[At];G?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,0,0,Pt,dt,$t.image[nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+nt,At+1,Qt,Pt,dt,$t.image[nt])}}}g(E)&&m(e.TEXTURE_CUBE_MAP),K.__version=rt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Mt(L,E,X,Q,rt,K){let zt=s.convert(X.format,X.colorSpace),ct=s.convert(X.type),Rt=v(X.internalFormat,zt,ct,X.colorSpace),It=i.get(E),at=i.get(X);if(at.__renderTarget=E,!It.__hasExternalTextures){let mt=Math.max(1,E.width>>K),qt=Math.max(1,E.height>>K);rt===e.TEXTURE_3D||rt===e.TEXTURE_2D_ARRAY?n.texImage3D(rt,K,Rt,mt,qt,E.depth,0,zt,ct,null):n.texImage2D(rt,K,Rt,mt,qt,0,zt,ct,null)}n.bindFramebuffer(e.FRAMEBUFFER,L),Ct(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,rt,at.__webglTexture,0,Le(E)):(rt===e.TEXTURE_2D||rt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,rt,at.__webglTexture,K),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(L,E,X){if(e.bindRenderbuffer(e.RENDERBUFFER,L),E.depthBuffer){let Q=E.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,K=y(E.stencilBuffer,rt),zt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=Le(E);Ct(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,K,E.width,E.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,K,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,K,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,zt,e.RENDERBUFFER,L)}else{let Q=E.textures;for(let rt=0;rt<Q.length;rt++){let K=Q[rt],zt=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),Rt=v(K.internalFormat,zt,ct,K.colorSpace),It=Le(E);X&&Ct(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,It,Rt,E.width,E.height):Ct(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,It,Rt,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Rt,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let rt=Q.__webglTexture,K=Le(E);if(E.depthTexture.format===Eo)Ct(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0);else if(E.depthTexture.format===No)Ct(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ce(L){let E=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=Q}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=L.texture.mipmaps;Q&&Q.length>0?Dt(E.__webglFramebuffer[0],L):Dt(E.__webglFramebuffer,L)}else if(X){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=e.createRenderbuffer(),Xt(E.__webglDepthbuffer[Q],L,!1);else{let rt=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,K)}}else{let Q=L.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Xt(E.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function fn(L,E,X){let Q=i.get(L);E!==void 0&&Mt(Q.__webglFramebuffer,L,L.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&ce(L)}function B(L){let E=L.texture,X=i.get(L),Q=i.get(E);L.addEventListener("dispose",w);let rt=L.textures,K=L.isWebGLCubeRenderTarget===!0,zt=rt.length>1;if(zt||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=E.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)X.__webglFramebuffer[ct][Rt]=e.createFramebuffer()}else X.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)X.__webglFramebuffer[ct]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(zt)for(let ct=0,Rt=rt.length;ct<Rt;ct++){let It=i.get(rt[ct]);It.__webglTexture===void 0&&(It.__webglTexture=e.createTexture(),o.memory.textures++)}if(L.samples>0&&Ct(L)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ct=0;ct<rt.length;ct++){let Rt=rt[ct];X.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[ct]);let It=s.convert(Rt.format,Rt.colorSpace),at=s.convert(Rt.type),mt=v(Rt.internalFormat,It,at,Rt.colorSpace,L.isXRRenderTarget===!0),qt=Le(L);e.renderbufferStorageMultisample(e.RENDERBUFFER,qt,mt,L.width,L.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,X.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),Xt(X.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),it(e.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)Mt(X.__webglFramebuffer[ct][Rt],L,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else Mt(X.__webglFramebuffer[ct],L,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(E)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(zt){for(let ct=0,Rt=rt.length;ct<Rt;ct++){let It=rt[ct],at=i.get(It),mt=e.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,at.__webglTexture),it(mt,It),Mt(X.__webglFramebuffer,L,It,e.COLOR_ATTACHMENT0+ct,mt,0),g(It)&&m(mt)}n.unbindTexture()}else{let ct=e.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ct,Q.__webglTexture),it(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)Mt(X.__webglFramebuffer[Rt],L,E,e.COLOR_ATTACHMENT0,ct,Rt);else Mt(X.__webglFramebuffer,L,E,e.COLOR_ATTACHMENT0,ct,0);g(E)&&m(ct),n.unbindTexture()}L.depthBuffer&&ce(L)}function De(L){let E=L.textures;for(let X=0,Q=E.length;X<Q;X++){let rt=E[X];if(g(rt)){let K=M(L),zt=i.get(rt).__webglTexture;n.bindTexture(K,zt),m(K),n.unbindTexture()}}}let Jt=[],Yt=[];function Et(L){if(L.samples>0){if(Ct(L)===!1){let E=L.textures,X=L.width,Q=L.height,rt=e.COLOR_BUFFER_BIT,K=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,zt=i.get(L),ct=E.length>1;if(ct)for(let It=0;It<E.length;It++)n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Rt=L.texture.mipmaps;Rt&&Rt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let It=0;It<E.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=e.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);let at=i.get(E[It]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,at,0)}e.blitFramebuffer(0,0,X,Q,0,0,X,Q,rt,e.NEAREST),l===!0&&(Jt.length=0,Yt.length=0,Jt.push(e.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Jt.push(K),Yt.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Yt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Jt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let It=0;It<E.length;It++){n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.RENDERBUFFER,zt.__webglColorRenderbuffer[It]);let at=i.get(E[It]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.TEXTURE_2D,at,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Le(L){return Math.min(r.maxSamples,L.samples)}function Ct(L){let E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function te(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function je(L,E){let X=L.colorSpace,Q=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Ms&&X!==Ti&&(ue.getTransfer(X)===ve?(Q!==oi||rt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=fn,this.setupRenderTarget=B,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ct}function OT(e,t){function n(i,r=Ti){let s,o=ue.getTransfer(r);if(i===bi)return e.UNSIGNED_BYTE;if(i===Sh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Th)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Md)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===_d)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===yd)return e.BYTE;if(i===vd)return e.SHORT;if(i===Lo)return e.UNSIGNED_SHORT;if(i===bh)return e.INT;if(i===Hr)return e.UNSIGNED_INT;if(i===Si)return e.FLOAT;if(i===Uo)return e.HALF_FLOAT;if(i===wd)return e.ALPHA;if(i===bd)return e.RGB;if(i===oi)return e.RGBA;if(i===Eo)return e.DEPTH_COMPONENT;if(i===No)return e.DEPTH_STENCIL;if(i===Oo)return e.RED;if(i===Ah)return e.RED_INTEGER;if(i===Sd)return e.RG;if(i===Eh)return e.RG_INTEGER;if(i===Ch)return e.RGBA_INTEGER;if(i===pl||i===ml||i===gl||i===xl)if(o===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rh||i===Ih||i===Ph||i===zh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Rh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Dh||i===Lh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kh||i===Dh)return o===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uh||i===Fh||i===Nh||i===Oh||i===Bh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===$h)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zh)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$h)return o===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jh||i===jh||i===Kh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Jh)return o===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qh||i===tu||i===eu||i===nu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===tu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var BT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VT=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new el(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Oe({vertexShader:BT,fragmentShader:VT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends ar{constructor(t,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Wd,m={},M=n.getContextAttributes(),v=null,y=null,S=[],b=[],w=new Ot,C=null,_=new Qe;_.viewport=new pe;let T=new Qe;T.viewport=new pe;let A=[_,T],z=new uh,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=S[j];return tt===void 0&&(tt=new Io,S[j]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=S[j];return tt===void 0&&(tt=new Io,S[j]=tt),tt.getGripSpace()},this.getHand=function(j){let tt=S[j];return tt===void 0&&(tt=new Io,S[j]=tt),tt.getHandSpace()};function k(j){let tt=b.indexOf(j.inputSource);if(tt===-1)return;let Mt=S[tt];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||o),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",N);for(let j=0;j<S.length;j++){let tt=b[j];tt!==null&&(b[j]=null,S[j].disconnect(tt))}R=null,U=null,g.reset();for(let j in m)delete m[j];t.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",F),r.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Xt=null,Dt=null;M.depth&&(Dt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Mt=M.stencil?No:Eo,Xt=M.stencil?Fo:Hr);let ce={colorFormat:n.RGBA8,depthFormat:Dt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ce),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ri(d.textureWidth,d.textureHeight,{format:oi,type:bi,depthTexture:new tl(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Mt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ri(f.framebufferWidth,f.framebufferHeight,{format:oi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),kt.setContext(r),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(j){for(let tt=0;tt<j.removed.length;tt++){let Mt=j.removed[tt],Xt=b.indexOf(Mt);Xt>=0&&(b[Xt]=null,S[Xt].disconnect(Mt))}for(let tt=0;tt<j.added.length;tt++){let Mt=j.added[tt],Xt=b.indexOf(Mt);if(Xt===-1){for(let ce=0;ce<S.length;ce++)if(ce>=b.length){b.push(Mt),Xt=ce;break}else if(b[ce]===null){b[ce]=Mt,Xt=ce;break}if(Xt===-1)break}let Dt=S[Xt];Dt&&Dt.connect(Mt)}}let D=new O,q=new O;function V(j,tt,Mt){D.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(Mt.matrixWorld);let Xt=D.distanceTo(q),Dt=tt.projectionMatrix.elements,ce=Mt.projectionMatrix.elements,fn=Dt[14]/(Dt[10]-1),B=Dt[14]/(Dt[10]+1),De=(Dt[9]+1)/Dt[5],Jt=(Dt[9]-1)/Dt[5],Yt=(Dt[8]-1)/Dt[0],Et=(ce[8]+1)/ce[0],Le=fn*Yt,Ct=fn*Et,te=Xt/(-Yt+Et),je=te*-Yt;if(tt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(je),j.translateZ(te),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Dt[10]===-1)j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ge=fn+te,L=B+te,E=Le-je,X=Ct+(Xt-je),Q=De*B/L*Ge,rt=Jt*B/L*Ge;j.projectionMatrix.makePerspective(E,X,Q,rt,Ge,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function $(j,tt){tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let tt=j.near,Mt=j.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),z.near=T.near=_.near=tt,z.far=T.far=_.far=Mt,(R!==z.near||U!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),R=z.near,U=z.far),z.layers.mask=j.layers.mask|6,_.layers.mask=z.layers.mask&3,T.layers.mask=z.layers.mask&5;let Xt=j.parent,Dt=z.cameras;$(z,Xt);for(let ce=0;ce<Dt.length;ce++)$(Dt[ce],Xt);Dt.length===2?V(z,_,T):z.projectionMatrix.copy(_.projectionMatrix),it(j,z,Xt)};function it(j,tt,Mt){Mt===null?j.matrix.copy(tt.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Va*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(j){return m[j]};let ut=null;function Gt(j,tt){if(h=tt.getViewerPose(c||o),p=tt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Xt=!1;Mt.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let B=0;B<Mt.length;B++){let De=Mt[B],Jt=null;if(f!==null)Jt=f.getViewport(De);else{let Et=u.getViewSubImage(d,De);Jt=Et.viewport,B===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let Yt=A[B];Yt===void 0&&(Yt=new Qe,Yt.layers.enable(B),Yt.viewport=new pe,A[B]=Yt),Yt.matrix.fromArray(De.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(De.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),B===0&&(z.matrix.copy(Yt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(Yt)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let B=u.getDepthInformation(Mt[0]);B&&B.isValid&&B.texture&&g.init(B,r.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let B=0;B<Mt.length;B++){let De=Mt[B].camera;if(De){let Jt=m[De];Jt||(Jt=new el,m[De]=Jt);let Yt=u.getCameraImage(De);Jt.sourceTexture=Yt}}}}for(let Mt=0;Mt<S.length;Mt++){let Xt=b[Mt],Dt=S[Mt];Xt!==null&&Dt!==void 0&&Dt.update(Xt,tt,c||o)}ut&&ut(j,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),p=null}let kt=new yx;kt.setAnimationLoop(Gt),this.setAnimationLoop=function(j){ut=j},this.dispose=function(){}}},Rs=new si,GT=new Me;function HT(e,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Cd(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===An&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===An&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,y=M.envMapRotation;v&&(g.envMap.value=v,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.envMapRotation.value.setFromMatrix4(GT.makeRotationFromEuler(Rs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=v*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function WT(e,t,n,i){let r={},s={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=r[M.id];y===void 0&&(p(M),y=h(M),r[M.id]=y,M.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(M,S);let b=t.render.frame;s[M.id]!==b&&(d(M),s[M.id]=b)}function h(M){let v=u();M.__bindingPointIndex=v;let y=e.createBuffer(),S=M.__size,b=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,S,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=r[M.id],y=M.uniforms,S=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let b=0,w=y.length;b<w;b++){let C=Array.isArray(y[b])?y[b]:[y[b]];for(let _=0,T=C.length;_<T;_++){let A=C[_];if(f(A,b,_,S)===!0){let z=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],U=0;for(let k=0;k<R.length;k++){let F=R[k],N=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,z+U,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,z,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,v,y,S){let b=M.value,w=v+"_"+y;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let C=S[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return S[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(M){let v=M.uniforms,y=0,S=16;for(let w=0,C=v.length;w<C;w++){let _=Array.isArray(v[w])?v[w]:[v[w]];for(let T=0,A=_.length;T<A;T++){let z=_[T],R=Array.isArray(z.value)?z.value:[z.value];for(let U=0,k=R.length;U<k;U++){let F=R[U],N=x(F),D=y%S,q=D%N.boundary,V=D+q;y+=q,V!==0&&S-V<N.storage&&(y+=S-V),z.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=N.storage}}}let b=y%S;return b>0&&(y+=S-b),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(let M in r)e.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var cu=class{constructor(t={}){let{canvas:n=Hg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=sn;let b=0,w=0,C=null,_=-1,T=null,A=new pe,z=new pe,R=null,U=new xt(0),k=0,F=n.width,N=n.height,D=1,q=null,V=null,$=new pe(0,0,F,N),it=new pe(0,0,F,N),ut=!1,Gt=new Nr,kt=!1,j=!1,tt=new Me,Mt=new O,Xt=new pe,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function fn(){return C===null?D:1}let B=i;function De(I,H){return n.getContext(I,H)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ht,!1),n.addEventListener("webglcontextrestored",_t,!1),n.addEventListener("webglcontextcreationerror",st,!1),B===null){let H="webgl2";if(B=De(H,I),B===null)throw De(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Jt,Yt,Et,Le,Ct,te,je,Ge,L,E,X,Q,rt,K,zt,ct,Rt,It,at,mt,qt,Pt,dt,Qt;function G(){Jt=new lS(B),Jt.init(),Pt=new OT(B,Jt),Yt=new eS(B,Jt,t,Pt),Et=new FT(B,Jt),Yt.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),Le=new uS(B),Ct=new ST,te=new NT(B,Jt,Et,Ct,Yt,Pt,Le),je=new iS(y),Ge=new aS(y),L=new xw(B),dt=new Q2(B,L),E=new cS(B,L,Le,dt),X=new dS(B,E,L,Le),at=new fS(B,Yt,te),ct=new nS(Ct),Q=new bT(y,je,Ge,Jt,Yt,dt,ct),rt=new HT(y,Ct),K=new AT,zt=new zT(Jt),It=new K2(y,je,Ge,Et,X,f,l),Rt=new LT(y,X,Yt),Qt=new WT(B,Le,Yt,Et),mt=new tS(B,Jt,Le),qt=new hS(B,Jt,Le),Le.programs=Q.programs,y.capabilities=Yt,y.extensions=Jt,y.properties=Ct,y.renderLists=K,y.shadowMap=Rt,y.state=Et,y.info=Le}G();let lt=new Xd(y,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Jt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Jt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(I){I!==void 0&&(D=I,this.setSize(F,N,!1))},this.getSize=function(I){return I.set(F,N)},this.setSize=function(I,H,Z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,N=H,n.width=Math.floor(I*D),n.height=Math.floor(H*D),Z===!0&&(n.style.width=I+"px",n.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(F*D,N*D).floor()},this.setDrawingBufferSize=function(I,H,Z){F=I,N=H,D=Z,n.width=Math.floor(I*Z),n.height=Math.floor(H*Z),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy($)},this.setViewport=function(I,H,Z,J){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,H,Z,J),Et.viewport(A.copy($).multiplyScalar(D).round())},this.getScissor=function(I){return I.copy(it)},this.setScissor=function(I,H,Z,J){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,H,Z,J),Et.scissor(z.copy(it).multiplyScalar(D).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(I){Et.setScissorTest(ut=I)},this.setOpaqueSort=function(I){q=I},this.setTransparentSort=function(I){V=I},this.getClearColor=function(I){return I.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,Z=!0){let J=0;if(I){let W=!1;if(C!==null){let ot=C.texture.format;W=ot===Ch||ot===Eh||ot===Ah}if(W){let ot=C.texture.type,pt=ot===bi||ot===Hr||ot===Lo||ot===Fo||ot===Sh||ot===Th,Tt=It.getClearColor(),yt=It.getClearAlpha(),Ht=Tt.r,Zt=Tt.g,Ut=Tt.b;pt?(p[0]=Ht,p[1]=Zt,p[2]=Ut,p[3]=yt,B.clearBufferuiv(B.COLOR,0,p)):(x[0]=Ht,x[1]=Zt,x[2]=Ut,x[3]=yt,B.clearBufferiv(B.COLOR,0,x))}else J|=B.COLOR_BUFFER_BIT}H&&(J|=B.DEPTH_BUFFER_BIT),Z&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",_t,!1),n.removeEventListener("webglcontextcreationerror",st,!1),It.dispose(),K.dispose(),zt.dispose(),Ct.dispose(),je.dispose(),Ge.dispose(),X.dispose(),dt.dispose(),Qt.dispose(),Q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ki),lt.removeEventListener("sessionend",W0),ss.stop()};function ht(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=Le.autoReset,H=Rt.enabled,Z=Rt.autoUpdate,J=Rt.needsUpdate,W=Rt.type;G(),Le.autoReset=I,Rt.enabled=H,Rt.autoUpdate=Z,Rt.needsUpdate=J,Rt.type=W}function st(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function nt(I){let H=I.target;H.removeEventListener("dispose",nt),At(H)}function At(I){$t(I),Ct.remove(I)}function $t(I){let H=Ct.get(I).programs;H!==void 0&&(H.forEach(function(Z){Q.releaseProgram(Z)}),I.isShaderMaterial&&Q.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,Z,J,W,ot){H===null&&(H=Dt);let pt=W.isMesh&&W.matrixWorld.determinant()<0,Tt=c_(I,H,Z,J,W);Et.setMaterial(J,pt);let yt=Z.index,Ht=1;if(J.wireframe===!0){if(yt=E.getWireframeAttribute(Z),yt===void 0)return;Ht=2}let Zt=Z.drawRange,Ut=Z.attributes.position,oe=Zt.start*Ht,_e=(Zt.start+Zt.count)*Ht;ot!==null&&(oe=Math.max(oe,ot.start*Ht),_e=Math.min(_e,(ot.start+ot.count)*Ht)),yt!==null?(oe=Math.max(oe,0),_e=Math.min(_e,yt.count)):Ut!=null&&(oe=Math.max(oe,0),_e=Math.min(_e,Ut.count));let Be=_e-oe;if(Be<0||Be===1/0)return;dt.setup(W,J,Tt,Z,yt);let Ie,Se=mt;if(yt!==null&&(Ie=L.get(yt),Se=qt,Se.setIndex(Ie)),W.isMesh)J.wireframe===!0?(Et.setLineWidth(J.wireframeLinewidth*fn()),Se.setMode(B.LINES)):Se.setMode(B.TRIANGLES);else if(W.isLine){let Nt=J.linewidth;Nt===void 0&&(Nt=1),Et.setLineWidth(Nt*fn()),W.isLineSegments?Se.setMode(B.LINES):W.isLineLoop?Se.setMode(B.LINE_LOOP):Se.setMode(B.LINE_STRIP)}else W.isPoints?Se.setMode(B.POINTS):W.isSprite&&Se.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Nt=W._multiDrawStarts,Fe=W._multiDrawCounts,de=W._multiDrawCount,Nn=yt?L.get(yt).bytesPerElement:1,io=Ct.get(J).currentProgram.getUniforms();for(let On=0;On<de;On++)io.setValue(B,"_gl_DrawID",On),Se.render(Nt[On]/Nn,Fe[On])}else if(W.isInstancedMesh)Se.renderInstances(oe,Be,W.count);else if(Z.isInstancedBufferGeometry){let Nt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Fe=Math.min(Z.instanceCount,Nt);Se.renderInstances(oe,Be,Fe)}else Se.render(oe,Be)};function Ee(I,H,Z){I.transparent===!0&&I.side===Te&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,lc(I,H,Z),I.side=or,I.needsUpdate=!0,lc(I,H,Z),I.side=Te):lc(I,H,Z)}this.compile=function(I,H,Z=null){Z===null&&(Z=I),m=zt.get(Z),m.init(H),v.push(m),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),I!==Z&&I.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let J=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ot=W.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let Tt=ot[pt];Ee(Tt,Z,W),J.add(Tt)}else Ee(ot,Z,W),J.add(ot)}),m=v.pop(),J},this.compileAsync=function(I,H,Z=null){let J=this.compile(I,H,Z);return new Promise(W=>{function ot(){if(J.forEach(function(pt){Ct.get(pt).currentProgram.isReady()&&J.delete(pt)}),J.size===0){W(I);return}setTimeout(ot,10)}Jt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ge=null;function ji(I){ge&&ge(I)}function ki(){ss.stop()}function W0(){ss.start()}let ss=new yx;ss.setAnimationLoop(ji),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(I){ge=I,lt.setAnimationLoop(I),I===null?ss.stop():ss.start()},lt.addEventListener("sessionstart",ki),lt.addEventListener("sessionend",W0),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,H,C),m=zt.get(I,v.length),m.init(H),v.push(m),tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Gt.setFromProjectionMatrix(tt,vi,H.reversedDepth),j=this.localClippingEnabled,kt=ct.init(this.clippingPlanes,j),g=K.get(I,M.length),g.init(),M.push(g),lt.enabled===!0&&lt.isPresenting===!0){let ot=y.xr.getDepthSensingMesh();ot!==null&&vf(ot,H,-1/0,y.sortObjects)}vf(I,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(q,V),ce=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ce&&It.addToRenderList(g,I),this.info.render.frame++,kt===!0&&ct.beginShadows();let Z=m.state.shadowsArray;Rt.render(Z,I,H),kt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,W=g.transmissive;if(m.setupLights(),H.isArrayCamera){let ot=H.cameras;if(W.length>0)for(let pt=0,Tt=ot.length;pt<Tt;pt++){let yt=ot[pt];q0(J,W,I,yt)}ce&&It.render(I);for(let pt=0,Tt=ot.length;pt<Tt;pt++){let yt=ot[pt];X0(g,I,yt,yt.viewport)}}else W.length>0&&q0(J,W,I,H),ce&&It.render(I),X0(g,I,H);C!==null&&w===0&&(te.updateMultisampleRenderTarget(C),te.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,H),dt.resetDefaultState(),_=-1,T=null,v.pop(),v.length>0?(m=v[v.length-1],kt===!0&&ct.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function vf(I,H,Z,J){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Gt.intersectsSprite(I)){J&&Xt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(tt);let pt=X.update(I),Tt=I.material;Tt.visible&&g.push(I,pt,Tt,Z,Xt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Gt.intersectsObject(I))){let pt=X.update(I),Tt=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xt.copy(I.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Xt.copy(pt.boundingSphere.center)),Xt.applyMatrix4(I.matrixWorld).applyMatrix4(tt)),Array.isArray(Tt)){let yt=pt.groups;for(let Ht=0,Zt=yt.length;Ht<Zt;Ht++){let Ut=yt[Ht],oe=Tt[Ut.materialIndex];oe&&oe.visible&&g.push(I,pt,oe,Z,Xt.z,Ut)}}else Tt.visible&&g.push(I,pt,Tt,Z,Xt.z,null)}}let ot=I.children;for(let pt=0,Tt=ot.length;pt<Tt;pt++)vf(ot[pt],H,Z,J)}function X0(I,H,Z,J){let W=I.opaque,ot=I.transmissive,pt=I.transparent;m.setupLightsView(Z),kt===!0&&ct.setGlobalState(y.clippingPlanes,Z),J&&Et.viewport(A.copy(J)),W.length>0&&ac(W,H,Z),ot.length>0&&ac(ot,H,Z),pt.length>0&&ac(pt,H,Z),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function q0(I,H,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new ri(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Uo:bi,minFilter:Gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ot=m.state.transmissionRenderTarget[J.id],pt=J.viewport||A;ot.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let Tt=y.getRenderTarget(),yt=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(ot),y.getClearColor(U),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),ce&&It.render(Z);let Zt=y.toneMapping;y.toneMapping=hr;let Ut=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),kt===!0&&ct.setGlobalState(y.clippingPlanes,J),ac(I,Z,J),te.updateMultisampleRenderTarget(ot),te.updateRenderTargetMipmap(ot),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let _e=0,Be=H.length;_e<Be;_e++){let Ie=H[_e],Se=Ie.object,Nt=Ie.geometry,Fe=Ie.material,de=Ie.group;if(Fe.side===Te&&Se.layers.test(J.layers)){let Nn=Fe.side;Fe.side=An,Fe.needsUpdate=!0,Y0(Se,Z,J,Nt,Fe,de),Fe.side=Nn,Fe.needsUpdate=!0,oe=!0}}oe===!0&&(te.updateMultisampleRenderTarget(ot),te.updateRenderTargetMipmap(ot))}y.setRenderTarget(Tt,yt,Ht),y.setClearColor(U,k),Ut!==void 0&&(J.viewport=Ut),y.toneMapping=Zt}function ac(I,H,Z){let J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ot=I.length;W<ot;W++){let pt=I[W],Tt=pt.object,yt=pt.geometry,Ht=pt.group,Zt=pt.material;Zt.allowOverride===!0&&J!==null&&(Zt=J),Tt.layers.test(Z.layers)&&Y0(Tt,H,Z,yt,Zt,Ht)}}function Y0(I,H,Z,J,W,ot){I.onBeforeRender(y,H,Z,J,W,ot),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(y,H,Z,J,I,ot),W.transparent===!0&&W.side===Te&&W.forceSinglePass===!1?(W.side=An,W.needsUpdate=!0,y.renderBufferDirect(Z,H,J,W,I,ot),W.side=or,W.needsUpdate=!0,y.renderBufferDirect(Z,H,J,W,I,ot),W.side=Te):y.renderBufferDirect(Z,H,J,W,I,ot),I.onAfterRender(y,H,Z,J,W,ot)}function lc(I,H,Z){H.isScene!==!0&&(H=Dt);let J=Ct.get(I),W=m.state.lights,ot=m.state.shadowsArray,pt=W.state.version,Tt=Q.getParameters(I,W.state,ot,H,Z),yt=Q.getProgramCacheKey(Tt),Ht=J.programs;J.environment=I.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(I.isMeshStandardMaterial?Ge:je).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Ht===void 0&&(I.addEventListener("dispose",nt),Ht=new Map,J.programs=Ht);let Zt=Ht.get(yt);if(Zt!==void 0){if(J.currentProgram===Zt&&J.lightsStateVersion===pt)return $0(I,Tt),Zt}else Tt.uniforms=Q.getUniforms(I),I.onBeforeCompile(Tt,y),Zt=Q.acquireProgram(Tt,yt),Ht.set(yt,Zt),J.uniforms=Tt.uniforms;let Ut=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ut.clippingPlanes=ct.uniform),$0(I,Tt),J.needsLights=u_(I),J.lightsStateVersion=pt,J.needsLights&&(Ut.ambientLightColor.value=W.state.ambient,Ut.lightProbe.value=W.state.probe,Ut.directionalLights.value=W.state.directional,Ut.directionalLightShadows.value=W.state.directionalShadow,Ut.spotLights.value=W.state.spot,Ut.spotLightShadows.value=W.state.spotShadow,Ut.rectAreaLights.value=W.state.rectArea,Ut.ltc_1.value=W.state.rectAreaLTC1,Ut.ltc_2.value=W.state.rectAreaLTC2,Ut.pointLights.value=W.state.point,Ut.pointLightShadows.value=W.state.pointShadow,Ut.hemisphereLights.value=W.state.hemi,Ut.directionalShadowMap.value=W.state.directionalShadowMap,Ut.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ut.spotShadowMap.value=W.state.spotShadowMap,Ut.spotLightMatrix.value=W.state.spotLightMatrix,Ut.spotLightMap.value=W.state.spotLightMap,Ut.pointShadowMap.value=W.state.pointShadowMap,Ut.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Zt,J.uniformsList=null,Zt}function Z0(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=Go.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function $0(I,H){let Z=Ct.get(I);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function c_(I,H,Z,J,W){H.isScene!==!0&&(H=Dt),te.resetTextureUnits();let ot=H.fog,pt=J.isMeshStandardMaterial?H.environment:null,Tt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ms,yt=(J.isMeshStandardMaterial?Ge:je).get(J.envMap||pt),Ht=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Zt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!Z.morphAttributes.position,oe=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color,Be=hr;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Be=y.toneMapping);let Ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Se=Ie!==void 0?Ie.length:0,Nt=Ct.get(J),Fe=m.state.lights;if(kt===!0&&(j===!0||I!==T)){let wn=I===T&&J.id===_;ct.setState(J,I,wn)}let de=!1;J.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Fe.state.version||Nt.outputColorSpace!==Tt||W.isBatchedMesh&&Nt.batching===!1||!W.isBatchedMesh&&Nt.batching===!0||W.isBatchedMesh&&Nt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Nt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Nt.instancing===!1||!W.isInstancedMesh&&Nt.instancing===!0||W.isSkinnedMesh&&Nt.skinning===!1||!W.isSkinnedMesh&&Nt.skinning===!0||W.isInstancedMesh&&Nt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Nt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Nt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Nt.instancingMorph===!1&&W.morphTexture!==null||Nt.envMap!==yt||J.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ct.numPlanes||Nt.numIntersection!==ct.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==Zt||Nt.morphTargets!==Ut||Nt.morphNormals!==oe||Nt.morphColors!==_e||Nt.toneMapping!==Be||Nt.morphTargetsCount!==Se)&&(de=!0):(de=!0,Nt.__version=J.version);let Nn=Nt.currentProgram;de===!0&&(Nn=lc(J,H,W));let io=!1,On=!1,wa=!1,Ne=Nn.getUniforms(),ti=Nt.uniforms;if(Et.useProgram(Nn.program)&&(io=!0,On=!0,wa=!0),J.id!==_&&(_=J.id,On=!0),io||T!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ne.setValue(B,"projectionMatrix",I.projectionMatrix),Ne.setValue(B,"viewMatrix",I.matrixWorldInverse);let Cn=Ne.map.cameraPosition;Cn!==void 0&&Cn.setValue(B,Mt.setFromMatrixPosition(I.matrixWorld)),Yt.logarithmicDepthBuffer&&Ne.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ne.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),T!==I&&(T=I,On=!0,wa=!0)}if(W.isSkinnedMesh){Ne.setOptional(B,W,"bindMatrix"),Ne.setOptional(B,W,"bindMatrixInverse");let wn=W.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ne.setValue(B,"boneTexture",wn.boneTexture,te))}W.isBatchedMesh&&(Ne.setOptional(B,W,"batchingTexture"),Ne.setValue(B,"batchingTexture",W._matricesTexture,te),Ne.setOptional(B,W,"batchingIdTexture"),Ne.setValue(B,"batchingIdTexture",W._indirectTexture,te),Ne.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Ne.setValue(B,"batchingColorTexture",W._colorsTexture,te));let ei=Z.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&at.update(W,Z,Nn),(On||Nt.receiveShadow!==W.receiveShadow)&&(Nt.receiveShadow=W.receiveShadow,Ne.setValue(B,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ti.envMap.value=yt,ti.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(ti.envMapIntensity.value=H.environmentIntensity),On&&(Ne.setValue(B,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&h_(ti,wa),ot&&J.fog===!0&&rt.refreshFogUniforms(ti,ot),rt.refreshMaterialUniforms(ti,J,D,N,m.state.transmissionRenderTarget[I.id]),Go.upload(B,Z0(Nt),ti,te)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Go.upload(B,Z0(Nt),ti,te),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ne.setValue(B,"center",W.center),Ne.setValue(B,"modelViewMatrix",W.modelViewMatrix),Ne.setValue(B,"normalMatrix",W.normalMatrix),Ne.setValue(B,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let wn=J.uniformsGroups;for(let Cn=0,Mf=wn.length;Cn<Mf;Cn++){let os=wn[Cn];Qt.update(os,Nn),Qt.bind(os,Nn)}}return Nn}function h_(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function u_(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,H,Z){let J=Ct.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ct.get(I.texture).__webglTexture=H,Ct.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let Z=Ct.get(I);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let f_=B.createFramebuffer();this.setRenderTarget=function(I,H=0,Z=0){C=I,b=H,w=Z;let J=!0,W=null,ot=!1,pt=!1;if(I){let yt=Ct.get(I);if(yt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(yt.__webglFramebuffer===void 0)te.setupRenderTarget(I);else if(yt.__hasExternalTextures)te.rebindTextures(I,Ct.get(I.texture).__webglTexture,Ct.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ut=I.depthTexture;if(yt.__boundDepthTexture!==Ut){if(Ut!==null&&Ct.has(Ut)&&(I.width!==Ut.image.width||I.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(I)}}let Ht=I.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(pt=!0);let Zt=Ct.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?W=Zt[H][Z]:W=Zt[H],ot=!0):I.samples>0&&te.useMultisampledRTT(I)===!1?W=Ct.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[Z]:W=Zt,A.copy(I.viewport),z.copy(I.scissor),R=I.scissorTest}else A.copy($).multiplyScalar(D).floor(),z.copy(it).multiplyScalar(D).floor(),R=ut;if(Z!==0&&(W=f_),Et.bindFramebuffer(B.FRAMEBUFFER,W)&&J&&Et.drawBuffers(I,W),Et.viewport(A),Et.scissor(z),Et.setScissorTest(R),ot){let yt=Ct.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,yt.__webglTexture,Z)}else if(pt){let yt=H;for(let Ht=0;Ht<I.textures.length;Ht++){let Zt=Ct.get(I.textures[Ht]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ht,Zt.__webglTexture,Z,yt)}}else if(I!==null&&Z!==0){let yt=Ct.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,Z)}_=-1},this.readRenderTargetPixels=function(I,H,Z,J,W,ot,pt,Tt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){Et.bindFramebuffer(B.FRAMEBUFFER,yt);try{let Ht=I.textures[Tt],Zt=Ht.format,Ut=Ht.type;if(!Yt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-J&&Z>=0&&Z<=I.height-W&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt),B.readPixels(H,Z,J,W,Pt.convert(Zt),Pt.convert(Ut),ot))}finally{let Ht=C!==null?Ct.get(C).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(I,H,Z,J,W,ot,pt,Tt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt)if(H>=0&&H<=I.width-J&&Z>=0&&Z<=I.height-W){Et.bindFramebuffer(B.FRAMEBUFFER,yt);let Ht=I.textures[Tt],Zt=Ht.format,Ut=Ht.type;if(!Yt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.bufferData(B.PIXEL_PACK_BUFFER,ot.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt),B.readPixels(H,Z,J,W,Pt.convert(Zt),Pt.convert(Ut),0);let _e=C!==null?Ct.get(C).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,_e);let Be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wg(B,Be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ot),B.deleteBuffer(oe),B.deleteSync(Be),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,Z=0){let J=Math.pow(2,-Z),W=Math.floor(I.image.width*J),ot=Math.floor(I.image.height*J),pt=H!==null?H.x:0,Tt=H!==null?H.y:0;te.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,pt,Tt,W,ot),Et.unbindTexture()};let d_=B.createFramebuffer(),p_=B.createFramebuffer();this.copyTextureToTexture=function(I,H,Z=null,J=null,W=0,ot=null){ot===null&&(W!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=W,W=0):ot=0);let pt,Tt,yt,Ht,Zt,Ut,oe,_e,Be,Ie=I.isCompressedTexture?I.mipmaps[ot]:I.image;if(Z!==null)pt=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,yt=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Zt=Z.min.y,Ut=Z.isBox3?Z.min.z:0;else{let ei=Math.pow(2,-W);pt=Math.floor(Ie.width*ei),Tt=Math.floor(Ie.height*ei),I.isDataArrayTexture?yt=Ie.depth:I.isData3DTexture?yt=Math.floor(Ie.depth*ei):yt=1,Ht=0,Zt=0,Ut=0}J!==null?(oe=J.x,_e=J.y,Be=J.z):(oe=0,_e=0,Be=0);let Se=Pt.convert(H.format),Nt=Pt.convert(H.type),Fe;H.isData3DTexture?(te.setTexture3D(H,0),Fe=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(te.setTexture2DArray(H,0),Fe=B.TEXTURE_2D_ARRAY):(te.setTexture2D(H,0),Fe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let de=B.getParameter(B.UNPACK_ROW_LENGTH),Nn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),io=B.getParameter(B.UNPACK_SKIP_PIXELS),On=B.getParameter(B.UNPACK_SKIP_ROWS),wa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ie.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ie.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ht),B.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ut);let Ne=I.isDataArrayTexture||I.isData3DTexture,ti=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let ei=Ct.get(I),wn=Ct.get(H),Cn=Ct.get(ei.__renderTarget),Mf=Ct.get(wn.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mf.__webglFramebuffer);for(let os=0;os<yt;os++)Ne&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,W,Ut+os),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(H).__webglTexture,ot,Be+os)),B.blitFramebuffer(Ht,Zt,pt,Tt,oe,_e,pt,Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||Ct.has(I)){let ei=Ct.get(I),wn=Ct.get(H);Et.bindFramebuffer(B.READ_FRAMEBUFFER,d_),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,p_);for(let Cn=0;Cn<yt;Cn++)Ne?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ei.__webglTexture,W,Ut+Cn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ei.__webglTexture,W),ti?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,ot,Be+Cn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,ot),W!==0?B.blitFramebuffer(Ht,Zt,pt,Tt,oe,_e,pt,Tt,B.COLOR_BUFFER_BIT,B.NEAREST):ti?B.copyTexSubImage3D(Fe,ot,oe,_e,Be+Cn,Ht,Zt,pt,Tt):B.copyTexSubImage2D(Fe,ot,oe,_e,Ht,Zt,pt,Tt);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ti?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Fe,ot,oe,_e,Be,pt,Tt,yt,Se,Nt,Ie.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,ot,oe,_e,Be,pt,Tt,yt,Se,Ie.data):B.texSubImage3D(Fe,ot,oe,_e,Be,pt,Tt,yt,Se,Nt,Ie):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ot,oe,_e,pt,Tt,Se,Nt,Ie.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ot,oe,_e,Ie.width,Ie.height,Se,Ie.data):B.texSubImage2D(B.TEXTURE_2D,ot,oe,_e,pt,Tt,Se,Nt,Ie);B.pixelStorei(B.UNPACK_ROW_LENGTH,de),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,io),B.pixelStorei(B.UNPACK_SKIP_ROWS,On),B.pixelStorei(B.UNPACK_SKIP_IMAGES,wa),ot===0&&H.generateMipmaps&&B.generateMipmap(Fe),Et.unbindTexture()},this.initRenderTarget=function(I){Ct.get(I).__webglFramebuffer===void 0&&te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?te.setTextureCube(I,0):I.isData3DTexture?te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?te.setTexture2DArray(I,0):te.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,Et.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),n.unpackColorSpace=ue._getUnpackColorSpace()}};function an(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},a=e[0].morphTargetsRelative,l=new re,c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=bx(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=bx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function bx(e){let t,n,i,r=-1,s=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let o=new t(s),a=new he(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<n;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*n}return r!==void 0&&(a.gpuType=r),a}var XT={coat:13081186,cream:15721160,toast:9067059},Sx=[{coat:7828332,cream:12169893,toast:4867907},{coat:9208435,cream:13287337,toast:5984582},{coat:4999754,cream:9143936,toast:2960429}],Tx=2760474,qT=new Kt({vertexColors:!0,roughness:.95});function uu(e,t){let n=new xt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new he(i,3)),e}var ai=(e,t,n,i,r,s,o)=>uu(new He(1,12,9),e).scale(r,s,o).translate(t,n,i);function Yd(e,t,n,i,r=i){let s=new O(...t),o=new O(...n),a=o.clone().sub(s),l=uu(new ee(r,i,a.length(),7),e);return l.applyQuaternion(new Sn().setFromUnitVectors(new O(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function vl(e,t,n,i,r,s){return uu(new zo(.02,r,5),e).rotateX(s).rotateZ(-t*5).translate(t,n,i)}function Ml(e,t){let n=new gt(an(t),qT);return n.layers.set(1),e.add(n),n}function fu(e=null){let{coat:t,cream:n,toast:i}=e===null?XT:Sx[e%Sx.length],r=new vt,s=new vt;r.add(s);let o=[ai(t,0,.27,.01,.092,.095,.2),ai(t,0,.285,-.13,.088,.1,.09),ai(n,0,.245,-.165,.066,.08,.062),ai(i,0,.325,.04,.065,.048,.13)];for(let M=0;M<16;M++)o.push(vl(M%3?t:i,.07*Math.sin(M*2.4),.35-.018*(M%3),-.14+.022*M,.065,.95));for(let M=0;M<7;M++)o.push(vl(n,.05*Math.sin(M*1.9),.2,-.19+.012*M,.06,Math.PI-.3));Ml(s,o);let a=new vt;a.position.set(0,.32,.18),s.add(a),Ml(a,[Yd(t,[0,0,0],[0,.12,.055],.024,.017),ai(n,0,.145,.055,.026,.045,.026)]);let l=new vt;l.position.set(0,.35,-.17),s.add(l);let c=[Yd(t,[0,-.06,.03],[0,.05,-.02],.066,.056),ai(t,0,.09,-.045,.076,.07,.078),ai(n,0,.064,-.125,.04,.034,.055),ai(Tx,0,.082,e===null?-.18:-.212,.017,.013,.012)];e!==null&&c.push(ai(t,0,.075,-.155,.033,.03,.062));for(let M of[-1,1])c.push(ai(e===null?Tx:14263866,M*.034,.108,-.108,.012,e===null?.013:.008,.009),ai(16777215,M*.031,.113,-.116,.003,.003,.002)),e===null&&c.push(vl(n,M*.035,.138,-.105,.045,-.9),vl(n,M*.026,.035,-.135,.06,Math.PI+.35),vl(i,M*.06,.14,-.03,.05,.3));Ml(l,c);let h=[-1,1].map(M=>{let v=new vt;return v.position.set(M*.055,.142,-.03),l.add(v),Ml(v,[uu(new zo(.032,.085,6),i).scale(1,1,.45).translate(0,.036,0)]),v}),u=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([M,v])=>{let y=new vt;return y.position.set(M,.22,v),s.add(y),Ml(y,[Yd(t,[0,.02,0],[0,-.17,0],.03,.02),ai(n,0,-.2,-.012,.025,.02,.034)]),y}),d=0,f=0,p=0,x=0,g=0,m=0;return r.pose=(M,v,y)=>{let S=1-Math.exp(-v*8),b=M.mood==="alert"||M.mood==="uneasy",w=M.mood==="working",C=M.mood==="lying down",_=M.swimming?2.4:M.pace||0;M.says&&M.says.n!==g&&(m=M.says.how==="bark"?1.1:M.says.how==="yap"?.3:0),g=M.says?.n??g,m=Math.max(0,m-v);let T=m>0?Math.max(0,Math.sin(m*Math.PI*2/.35)):0;d+=v*(_?5+_*3.1:0),f+=((C?1:0)-f)*(1-Math.exp(-v*3)),p+=((b?1:0)-p)*S,x+=((M.mood==="here"&&Math.sin(y*.6)>.75?.42:0)-x)*S,s.position.y=-.135*f+Math.abs(Math.sin(d))*Math.min(.045,_*.008)+.004*Math.sin(y*2.2)+.035*T,u.forEach((z,R)=>{z.rotation.x=Math.min(.75,_*.17)*Math.sin(d+(R===0||R===3?0:Math.PI))+f*(R<2?1.45:-1.45)}),l.rotation.set(M.mood==="uneasy"?-.25:M.mood==="reporting"?.45:w?-.6+.12*Math.sin(y*6):-.42*f+.1*p+.05*Math.sin(y*.9)+.6*T,0,x),l.position.y=.35-.05*f,h[0].rotation.set(.1-.15*p,0,.35-.3*p),e!==null?h[1].rotation.set(.1-.15*p,0,-.35+.3*p):h[1].rotation.set(-1.5+1.15*p+.12*Math.sin(d),0,-.5+.2*p);let A=M.mood==="happy"?17:b?0:C?3:9;e!==null?a.rotation.set(M.mood==="uneasy"?1.25:2.1,0,.12*Math.sin(d*.5)):a.rotation.set(M.mood==="uneasy"?1.7:f*.9,0,b?0:(M.mood==="happy"?.85:.42)*Math.sin(y*A)),s.rotation.z=M.mood==="happy"?.09*Math.sin(y*17):0},r}function pu(){let e=null;return{hear(t,n){let i=n-t;e===null||Math.abs(i-e)>5e3?e=i:e=i<e?e+(i-e)*.25:e+Math.min(1,(i-e)*.005)},then:t=>t-(e??0)-800}}function du(e=14,t=e){let n=[],i=-1/0,r=-1/0;return{get last(){return n.at(-1)},push(s,o){if(s<=i)return;i=s;let a=n.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(n=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(n=[l]);let h=s-a.t>1200;(h||r>a.t)&&n.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,n.at(-1).t+1,n.at(-1).t+c/(h?t:e)*1e3)),l.t<=n.at(-1).t&&(l.t=n.at(-1).t+1),n.push(l),n.length>24&&n.shift()},read(s){if(!n.length)return null;for(r=s;n.length>3&&n[2].t<s;)n.shift();let o=n.findIndex(x=>x.t>s);if(o<=0){let x=o===0?n[0]:n.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=n[o-1],l=n[o],c=l.t-a.t,h=(s-a.t)/c,u=(x,g,m,M)=>{let v=g&&(m[x]-g[x])/(m.t-g.t),y=M&&(M[x]-m[x])/(M.t-m.t);return g===void 0?y:M===void 0?v:v*y<=0?0:2*v*y/(v+y)},d={...a.d},f=0,p=0;for(let x of["x","y","z"]){let g=u(x,n[o-2],a,l)*c,m=u(x,a,l,n[o+1])*c,M=l[x]-a[x];d[x]=a[x]+g*h+(3*M-2*g-m)*h*h+(g+m-2*M)*h*h*h;let v=(g+2*(3*M-2*g-m)*h+3*(g+m-2*M)*h*h)/c*1e3;x==="x"&&(f=v),x==="z"&&(p=v)}return d.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,d.pace=Math.hypot(f,p),d}}}function xn(e){let t=pu(),n=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)n.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),n.has(l.id)||n.set(l.id,{track:du(e)});let c=n.get(l.id);c.gone&&Object.assign(c,{track:du(e),gone:null}),c.track.push(s,l)}for(let[l,c]of n)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of n)l.gone&&s>l.gone?n.delete(a):o.push(l.track.read(s));return o}}}var Wr=.32,_l=new Map,en=new Map;function zs(e,t,n,i=!1){let r=[],s=Math.floor((e-n)/we),o=Math.floor((t-n)/we),a=Math.floor((e+n)/we),l=Math.floor((t+n)/we);for(let c=s;c<=a;c++)for(let h=o;h<=l;h++){let u=c+","+h,d=_l.get(u);d||(d=ro(c,h),_l.size>=32&&_l.delete(_l.keys().next().value),_l.set(u,d));for(let f of d)Math.abs(f.x-e)<=n&&Math.abs(f.z-t)<=n&&(i||!en.has(f.id))&&r.push(f)}return r}function mu(e,t,n,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of e){let h=c.x-t,u=c.z-n,d=h*i+u*r;if(d<=0)continue;let f=c.radius+s,p=h*r-u*i,x=f*f*o-p*p;if(x<=0)continue;let g=(d-Math.sqrt(x))/o;g<a&&(a=Math.max(0,g),l=c)}return{fraction:a,tree:l}}function Ax(e,t,n,i,r,s,o){for(let a of e){let l=a.w+s,c=a.d+s,h=a.x-t,u=a.z-n,d=(h-Math.sign(i)*l)/i,f=(u-Math.sign(r)*c)/r;i&&d>=0&&d<o&&Math.abs(u-r*d)<=c&&(o=d),r&&f>=0&&f<o&&Math.abs(h-i*f)<=l&&(o=f)}return o}function Ex(e,t,n,i,r){let s=zs(e,t,Math.hypot(n,i)+1);return mu(s,e,t,n,i,Wr).fraction===1&&Ax(r,e,t,n,i,Wr,1)===1}function Cx(e,t,n,i,r=[]){let s=mu(zs(e,t,Math.hypot(n,i)+.6),e,t,n,i,.19).fraction;return Ax(r,e,t,n,i,.19,s)}function YT(e,t,n,i){let r=e.x,s=e.z,o=t,a=n;for(let l of i){let c=l.w+Wr,h=l.d+Wr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function ZT(e,t){let n=0;if(!t.airborne&&!t.swimming){let i=hc(t.x,t.z);if(i>.74){let r=Y(t.x,t.z);r>.75&&r<85&&(n=.16*ie(.74,.96,i))}}for(let i of e){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Y(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=ie(a-.35,a+.35,o);n=Math.max(n,.41*l*(1-ie(i.radius+Wr,s,r)))}return n}function En(e,t,n,i=[],r=()=>!1){let s=Math.hypot(t,n),o=zs(e.x,e.z,s+3.6),a=Math.ceil(s/.2),l=e.x,c=e.z,h=!1,u=0,d=!1,f=!1;for(let p=0;p<a;p++){let x=r(e.x,e.z)?0:ZT(o,e);f||=x>0;let g=t*(1-x)/a,m=n*(1-x)/a;for(let M=0;M<3;M++){let{fraction:v,tree:y}=mu(o,e.x,e.z,g,m,Wr),S=y?Math.max(0,v-1e-6):1,[b,w]=YT(e,g*S,m*S,i);if(b!==g*S||w!==m*S){h=!0,d=!0,mu(o,e.x,e.z,b,w,Wr).tree||(e.x+=b,e.z+=w,u+=Math.hypot(b,w));break}if(e.x+=g*S,e.z+=m*S,u+=Math.hypot(g,m)*S,!y)break;d=!0;let C=e.x-y.x,_=e.z-y.z,T=(m*C-g*_)*(1-S)/(C*C+_*_);if(g=-_*T,m=C*T,g*g+m*m<1e-14)break}}return!d&&!f&&(e.x=l+t,e.z=c+n,u=s),{distance:u,blocked:d,slowed:f,wall:h}}var Wo=zs;function ln(e,t,n=1.8,i=!1){let r=null,s=n;for(let o of zs(e,t,n+.5,i)){let a=Math.hypot(o.x-e,o.z-t)-o.radius;a<s&&(s=a,r=o)}return r}function Rx(e){let t=zs(e.x,e.z,4),n=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+Wr);if(n(e.x,e.z))return e;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+e.yaw,o=e.x+i*Math.sin(s),a=e.z+i*Math.cos(s);if(n(o,a)&&Y(o,a)>.4)return{...e,x:o,z:a}}return e}function Xo(e,t,n,i=1.31,r=1.43){let s=Math.cos(n),o=Math.sin(n);return zs(e,t,2.4).every(a=>{let l=a.x-e,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),u=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,u)>a.radius})}var li=5,ks=(e,t)=>{let n=Y(e,t);return n>.7&&n<82};function Zd(e,t){let n=M=>[Math.round(M.x/li),Math.round(M.z/li)],[i,r]=n(e),[s,o]=n(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,d=(M,v)=>M+","+v,f=new Map([[d(i,r),0]]),p=new Map,x=[[0,i,r]],g=new Set;for(;x.length;){let M=0;for(let b=1;b<x.length;b++)x[b][0]<x[M][0]&&(M=b);let[,v,y]=x.splice(M,1)[0],S=d(v,y);if(!g.has(S)){if(g.add(S),v===s&&y===o)break;for(let b=-1;b<=1;b++)for(let w=-1;w<=1;w++){let C=v+b,_=y+w,T=d(C,_);if(!b&&!w||C<l||C>c||_<h||_>u||g.has(T)||!ks(C*li,_*li))continue;let A=Math.hypot(b,w)*li,z=Math.abs(Y(C*li,_*li)-Y(v*li,y*li))/A,R=f.get(S)+A*(1+9*z*z);R<(f.get(T)??1/0)&&(f.set(T,R),p.set(T,[v,y]),x.push([R+Math.hypot(C-s,_-o)*li,C,_]))}}}let m=[{x:t.x,z:t.z}];for(let M=p.get(d(s,o));M;M=p.get(d(...M)))m.unshift({x:M[0]*li,z:M[1]*li});return m[0]=m.length>1?{x:e.x,z:e.z}:m[0],$T(m)}function $T(e){for(let t=0;t<3;t++)e=e.map((n,i)=>i&&i<e.length-1?{x:(e[i-1].x+2*n.x+e[i+1].x)/4,z:(e[i-1].z+2*n.z+e[i+1].z)/4}:n);return e.map((t,n)=>{let i=n&&n<e.length-1&&ln(t.x,t.z,.8,!0);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var Px={x:-8,z:100},qo=[{x:-8,z:206},{x:-38,z:238}],zx=e=>e===void 0?"feed":e<4.5||e>=22?"night":e<10||e>=16?"feed":"bed",JT,gu=()=>JT||=qo.map(e=>Zd(Px,e)),kx=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],$d=.25,Dx=90,jd=-.4;function Lx(e,t,n=1){let i=e<0?ye(38,60,e/jd):ye(38,10,e);return n*i*bt(.55+.107*t,.55,1.8)}function Yo(e,t,n,i){let r=Math.hypot(n-e,i-t);if(r>Dx||r>45&&Ye((e+n)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Y(e,t))+1.4,o=Math.max(0,Y(n,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(Y(ye(e,n,c),ye(t,i,c))>ye(s,o,c))return!1}return!0}var jT=(e,t)=>e<8+3*Math.min(t,9);function KT(e,t){let n=e.x;for(;n<e.x+160&&Y(n+.5,t)>0;)n+=.5;for(;Y(n+.02,t)>0;)n+=.02;return{x:n,z:t}}function Ux({home:e=Px,seed:t=947,known:n=[],hour:i}={}){let r={home:e,at:e,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(n.map(([s,o])=>[s,bt(Number(o)||0,jd,1)])),seen:new Map};return r.thirst=150+200*wl(r),r.interest=30+60*wl(r),r.deer=kx.map((s,o)=>{let a=e.x+Math.sin(o*2.4)*(4+2*o),l=e.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:Y(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),QT(r,i)}function QT(e,t){let n=zx(t);if(e.alarm=0,e.startled=!1,n===e.part&&n==="feed")return e;e.part=n,e.at=n==="bed"?qo[e.bed]:e.home;for(let i of e.deer){let r=n==="feed"?{x:e.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:e.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:bl(e.at,i);Object.assign(i,r,{y:Y(r.x,r.z),goal:null,errand:null,file:null,lying:n!=="feed",mood:"grazing",rest:cn(e,120,900),up:0})}return e}function bl(e,t){let n=kx.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=bl(e,{id:n,kind:"doe"});return Ix(i.x,i.z,1.7)}return Ix(e.x,e.z,3.5+1.6*t.id,t.id*1.9)}function Ix(e,t,n,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:e+Math.sin(s)*n,z:t+Math.cos(s)*n};if(ks(o.x,o.z)&&!ln(o.x,o.z,1))return o}return{x:e,z:t}}var t3=[1,4,0,3,2];function Jd(e,t,n){e.at=t,n||=Zd(e.deer[1],t);for(let i of e.deer){let r=0;n.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(n[r].x-i.x,n[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:n,n:r,delay:t3.indexOf(i.id)*5+cn(e,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function e3(e,t){if(t===e.part)return;let n=e.part;e.part=t,t==="bed"?Jd(e,qo[e.bed],gu()[e.bed]):n==="bed"&&(Jd(e,e.home,gu()[e.bed].toReversed()),e.thirst=20)}function wl(e){return e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296}var cn=(e,t,n)=>t+(n-t)*wl(e),n3=.1;function Ds(e,t,n,i,r,s,o=!1){let a=Math.atan2(t,n),l=Y(e.x,e.z),c=o?0:Math.min(4,i),h=(u,d)=>ks(u,d)||o&&Y(u,d)>-.05||Y(u,d)>l&&l<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+u,f=Math.sin(d),p=Math.cos(d);if(!(!h(e.x+f*c,e.z+p*c)&&c)&&h(e.x+f*i*r,e.z+p*i*r)){En(e,f*i*r,p*i*r,s),e.y=Y(e.x,e.z),e.yaw=Math.atan2(-f,-p),e.pace=i;return}}}function i3(e,t,n){let i=new Set,r=new Map,s=null;for(let o of e.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=e.seen.get(a);l||e.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/n-l.pace)*(1-Math.exp(-n/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+n:0;let h=ye(1,.65,bt(l.rest/600));if(o.under)continue;let u=e.known.get(o.key)||0,d=1/0,f=1/0;for(let p of e.deer){let x=Math.hypot(o.x-p.x,o.z-p.z);x>Dx||!jT(x,l.pace)&&!Yo(p.x,p.z,o.x,o.z)||(x<60&&(!p.sensed||x<p.sensed.d)&&(p.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:u}),d=Math.min(d,x),f=Math.min(f,x-Lx(u,l.pace,p.room)*h*(p.lying?.8:1)))}d!==1/0&&(f<0?((!s||f<s.margin)&&(s={...o,margin:f}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,n/480))}if(e.alarm<=0)for(let[o,a]of r)e.known.set(o,bt((e.known.get(o)||0)+a,jd,1));for(let o of e.seen.keys())i.has(o)||e.seen.delete(o);return s}function r3(e,t,n){if(t.mood="grazing",t.lying){if((t.rest-=n)>0)return;t.lying=!1,t.up=cn(e,50,110),t.wait=cn(e,8,20)}let i=bl(e.at,t);if((t.up-=n)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=n)<0?t.goal=null:Ds(t,a,l,.6,n,e.walls)}else if((t.wait-=n)<0){let a=wl(e)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=cn(e,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Ds(t,r,s,Math.min(.9,o/n),n,e.walls);t.goal=null,t.lying=!0,t.rest=e.part==="night"?cn(e,240,600):cn(e,480,1e3)}function s3(e,t){let n=wl(e)*Math.PI*2,i=t.kind==="fawn"&&e.deer.find(c=>c.mother),r=e.at.x-t.x,s=e.at.z-t.z,o=Math.hypot(r,s);t.wait=cn(e,6,18);let a,l;if(i)a=i.x+Math.sin(n)*2.5,l=i.z+Math.cos(n)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(n)*3,l=t.z+s*c+Math.cos(n)*3,t.wait*=.3}else{let c=cn(e,3,14);a=e.at.x+Math.sin(n)*c,l=e.at.z+Math.cos(n)*c}ks(a,l)&&(t.goal={x:a,z:l,time:30})}function o3(e,t,n,i){e.alarm<=0&&e3(e,zx(i));let r=i3(e,t,n);r?(e.alarm=cn(e,3.5,5),e.from={x:r.x,z:r.z},e.thirst=Math.max(e.thirst,90),e.startled=!0):e.alarm=Math.max(0,e.alarm-n),e.startled&&e.alarm<=0&&(e.startled=!1,e.part==="bed"&&Jd(e,qo[e.bed=1-e.bed]));let s=e.deer.some(a=>a.file);if(e.alarm<=0&&e.part==="feed"&&!s&&(e.thirst-=n)<0){e.thirst=cn(e,420,780);for(let a of e.deer){let l=KT(e.home,e.home.z+(a.id-2)*3.2);a.errand={...l,delay:cn(e,0,9),drink:cn(e,20,45),time:240},a.goal=null}}e.interest-=n,e.interest<-45&&(e.interest=cn(e,120,360));let o=e.deer.find(a=>a.sensed&&a.heed>0);for(let a of e.deer){if(a.pace=0,a.facing=null,e.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=cn(e,40,120),a.wait=cn(e,2,6),Ds(a,a.x-e.from.x,a.z-e.from.z,a.kind==="fawn"?9.8:10.4,n,e.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-n*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+n,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=cn(e,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=n)>0)continue;let d=u.x-a.x,f=u.z-a.z;Math.hypot(d,f)<1.6||(h.time-=n)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Ds(a,d,f,a.kind==="fawn"?1.25:1.15,n,e.walls);continue}if(e.part!=="feed"){r3(e,a,n);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=n)>0)continue;(h.time-=n)<0?a.errand=null:Math.hypot(u,d)>n3?Ds(a,u,d,Math.min(1.2,Math.hypot(u,d)/n),n,e.walls,Math.hypot(u,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=n)<0&&(a.errand=null));continue}if(a.bold&&e.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,u=l.z-a.z;a.facing=l.key,l.d>Lx(l.familiar,0,1.4)+2?(a.mood="approaching",Ds(a,h,u,.7,n,e.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=n)<0?a.goal=null:Ds(a,h,u,.8,n,e.walls)}else(a.wait-=n)<0&&s3(e,a)}}function Fx(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=$d;)o3(e,t,$d,i),e.left-=$d}var Nx=(e,t)=>e.known.delete(t);var Ox=e=>[...e.known].map(([t,n])=>[t,Math.round(n*1e3)/1e3]),Bx=e=>e.deer.map(({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var Kd=.25,Sl=-.28;function Vx({name:e,x:t=0,z:n=0,seed:i=1}){return{name:e,x:t,z:n,y:Y(t,n),yaw:0,pace:0,mood:"here",ears:0,wag:0,seed:i,n:0,left:0,side:1,watch:null,hush:6,sniff:0,happy:0,stuck:0,known:new Map,squirrel:60+120*wt(i,3)}}var ep=e=>wt(e.seed*17+e.n++,911),xu=(e,t,n,i=6)=>{let r=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan2(Math.sin(r-e.yaw),Math.cos(r-e.yaw));e.yaw+=s*(1-Math.exp(-n*i))};function Qd(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return;let l=Math.min(a,n*i),c=e.x,h=e.z;xu(e,t,i,9),En(e,s/a*l,o/a*l,r),Math.hypot(e.x-c,e.z-h)<l*.4?(++e.stuck%6===0&&(e.side=-e.side),En(e,-o/a*l*e.side,s/a*l*e.side,r)):e.stuck=0,e.pace=Math.hypot(e.x-c,e.z-h)/i}function a3(e,t,n,i){if(e.hush-=i,e.watch){e.watch.for-=i,(e.watch.for<0||t.pace>6)&&(e.watch.for<0&&["ahead","behind","roam"].includes(e.job)&&e.watch.kind!=="wolf"&&(e.report={x:e.watch.x,z:e.watch.z,for:9}),e.watch=null);return}if(!(e.hush>0)){for(let r of n)if(!e.known.has(r.id)){e.known.set(r.id,0),e.watch={x:r.x,z:r.z,kind:r.kind,for:7},e.hush=18;return}if((e.squirrel-=i)<0){e.squirrel=240+300*ep(e);let r=ep(e)*Math.PI*2;e.watch={x:e.x+Math.sin(r)*9,z:e.z+Math.cos(r)*9,kind:"squirrel",for:6},e.hush=18}}}var Xr={hunting:5,leaping:4,lurking:3,about:2,resting:1},l3={hunting:"bark",leaping:"yap",lurking:"yap",about:"growl",resting:"growl"},c3={hunting:2.6,leaping:2.5,lurking:40,about:13,resting:180},h3=2.5;function u3(e,t,n,i,r){e.told??=new Map;for(let[a,l]of e.told)l.ago>180?e.told.delete(a):l.ago+=r;e.voice&&(e.voice.ago+=r);let[s]=n.filter(a=>Xr[a.threat]).sort((a,l)=>Xr[l.threat]-Xr[a.threat]);if(!s||i.floor(e.x,e.z)<Sl)return;let o=e.told.get(s.id);Xr[s.threat]>3&&!(t.pace>6)&&(e.watch={x:s.x,z:s.z,kind:"wolf",for:2}),!(o&&Xr[s.threat]<=o.alarm&&o.ago<c3[s.threat]*o.even)&&(e.told.set(s.id,{alarm:Xr[s.threat],ago:0,even:.8+.5*ep(e)}),e.voice={n:(e.voice?.n??0)+1,how:l3[s.threat],ago:0},t.pace>6||(e.watch={x:s.x,z:s.z,kind:"wolf",for:Math.max(4,e.watch?.for??0)}))}function Gx(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:8,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} takes it very gently, then swallows it whole`,`${e.name} has never been fed before in his life, he says`,`${e.name} carries it three steps away to eat in private`][e.n++%3])}function f3(e,t,n,i){let r=-Math.sin(e.head),s=-Math.cos(e.head),o,a;if(e.beat=(e.beat||0)+i,e.job==="ahead"){let l=5*Math.sin(e.beat*.7);o=t.x+r*17-s*l,a=t.z+s*17+r*l}else if(e.job==="behind")o=t.x-r*11,a=t.z-s*11;else{let l=e.beat*.32;o=t.x+15*Math.sin(l),a=t.z+15*Math.cos(l)}if(n.floor(t.x,t.z)>=Sl)for(let l=0;l<6&&n.floor(o,a)<Sl;l++)o+=(t.x-o)*.3,a+=(t.z-a)*.3;return{x:o,z:a}}function d3(e,t,n,i,r){let s=Math.hypot(t.x-e.x,t.z-e.z);e.pace=0,e.happy=Math.max(0,e.happy-r);for(let[f,p]of e.known)p>300?e.known.delete(f):e.known.set(f,p+r);s>70&&e.job!=="stay"&&(Object.assign(e,{x:t.x+Math.sin(t.yaw+.5)*3,z:t.z+Math.cos(t.yaw+.5)*3,watch:null}),En(e,0,0,i.walls)),a3(e,t,n,r),u3(e,t,n,i,r);let o=t.seated?1.25:1.9,a=t.yaw+(t.seated?1.15:.95),l={x:t.x+Math.cos(a)*o,z:t.z-Math.sin(a)*o};for(let f of i.fires||[]){let p=l.x-f.x,x=l.z-f.z,g=Math.hypot(p,x);g<1.7&&Object.assign(l,g>.01?{x:f.x+p/g*1.7,z:f.z+x/g*1.7}:{x:f.x+1.7,z:f.z})}e.report&&(e.report.for-=r)<0&&(e.report=null);let c=e.job&&e.job!=="close"&&!e.report&&e.watch?.kind!=="wolf",h=c&&e.job==="stay";h?Object.assign(l,e.post):c&&!t.seated&&Object.assign(l,f3(e,t,i,r));let u=Math.hypot(l.x-e.x,l.z-e.z);s>6&&!h&&(e.happy=0),e.happy>0&&e.hand?(e.mood="happy",Math.hypot(e.hand.x-e.x,e.hand.z-e.z)>1.1?Qd(e,e.hand,3,r,i.walls):xu(e,e.hand,r)):e.watch&&(s<14||c&&s<40)?(e.mood=e.watch.kind==="wolf"?"uneasy":"alert",e.watch.kind==="wolf"&&u>.6?Qd(e,l,u>4?8:3.4,r,i.walls):xu(e,e.watch,r)):u>(t.seated||h?.35:t.pace>.3||e.report?.6:2.2)?(e.mood=e.report?"reporting":c&&!t.seated&&!h?"working":"with you",Qd(e,l,u>8?13:u>4?8:Math.max(1.4,Math.min(5,u*1.6)),r,i.walls)):e.report?(e.mood="reporting",xu(e,e.report,r)):t.seated||h?e.mood="lying down":e.mood="here";let d=i.floor(e.x,e.z);e.swimming=d<Sl,e.y=Math.max(d,Sl),e.swimming&&e.mood!=="happy"&&(e.mood="swimming")}function Hx(e,t,n,i,r){if(i.raft){let{id:a,x:l,z:c,y:h,yaw:u}=i.raft;for(let d of n)e.known.set(d.id,0);return e.happy=Math.max(0,e.happy-r),void Object.assign(e,{x:l,z:c,y:h,yaw:u,aboard:a,pace:0,swimming:!1,watch:null,report:null,voice:null,fx:t.x,fz:t.z,mood:e.happy>0?"happy":"here"})}e.aboard=null;let s=t.x-(e.fx??t.x),o=t.z-(e.fz??t.z);for(Math.hypot(s,o)>.15?e.head=Math.atan2(-s,-o):e.head??=t.yaw,e.fx=t.x,e.fz=t.z,e.left=Math.min(5,e.left+Math.max(0,r));e.left>=Kd;)d3(e,t,n,i,Kd),e.left-=Kd}function Wx(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:6,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} leans his whole weight against you`,`${e.name}\u2019s tail is going so hard he can hardly stand`,`${e.name} puts his chin in your hand`][e.n++%3])}var p3=e=>/^biscuit$/i.test(e.name)?1:Math.round((.62+.5*wt([...e.name.toLowerCase()].reduce((t,n)=>(t*31+n.codePointAt(0))%99991,7),41))*100)/100,Xx=e=>({name:e.name,x:e.x,z:e.z,y:e.y,yaw:e.yaw,pace:e.pace,mood:e.mood,swimming:!!e.swimming,pitch:p3(e),...e.aboard&&{aboard:e.aboard},...e.voice?.ago<h3&&{says:{n:e.voice.n,how:e.voice.how}}});function qx(e,{deer:t=[],small:n=[],ducks:i=[],howls:r=[],oogles:s=[],wolves:o=[]}){let a=p=>({...p,far:Math.hypot(p.x-e.x,p.z-e.z)}),l=(p,x)=>p.map(a).filter(g=>g.far<x).sort((g,m)=>g.far-m.far),c=[],[h]=l(o,70).sort((p,x)=>(Xr[x.threat]??0)-(Xr[p.threat]??0)||p.far-x.far);h&&c.push({id:"wolves",kind:"wolf",x:h.x,z:h.z,threat:h.threat});let[u]=l(s,14).sort((p,x)=>tp(x)-tp(p)||p.far-x.far);u&&c.push({id:"oogles",kind:"wolf",x:u.x,z:u.z,threat:tp(u)?"leaping":"lurking"});for(let p of r){let x=m3.indexOf(p.toward)*Math.PI/4;c.push({id:"wolf",kind:"wolf",x:e.x+Math.sin(x)*50,z:e.z-Math.cos(x)*50})}c.push(...l(n,13).map(({id:p,kind:x,x:g,z:m})=>({id:p,kind:x,x:g,z:m})));let[d]=l(t,60).filter(p=>Yo(e.x,e.z,p.x,p.z));d&&c.push({id:"deer",kind:"deer",x:d.x,z:d.z});let[f]=l(i.slice(0,1),45);return f&&c.push({id:"ducks",kind:"duck",x:f.x,z:f.z}),c}var m3=["north","northeast","east","southeast","south","southwest","west","northwest"],tp=e=>["crouching","running","pouncing"].includes(e.mood)?1:0;var Yx=Math.PI*2,np=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*(t-i)/(s-i||1)}return e.at(-1)[1]};function Zx(e,t,{seconds:n,pitch:i,loud:r,mouth:s,breath:o,rough:a,flutter:l=0,bite:c}){let h=Math.floor(n*e),u=new Float32Array(h),d=s.map(()=>[0,0]),f=0,p=0,x=0;for(let g=0;g<h;g++){let m=g/h;p+=(t()*2-1-p)*.02;let M=np(i,m)*(1+p*a);f+=M/e;let v=f%1,y=v<.55?Math.sin(Math.PI*v/.55)**2:0,S=Math.floor(f)%2?1-a*.8:1;x=t()*2-1;let b=(y*S-.28)*(1-o)+x*o*(.35+y),w=l?.35+.65*Math.max(0,Math.sin(Yx*l*(g/e)+p*9))**2:1,C=0;s.forEach(({hz:_,wide:T,strong:A},z)=>{let R=Yx*np(_,m)/e,U=Math.exp(-Math.PI*T/e),[k,F]=d[z],N=b*(1-U)+2*U*Math.cos(R)*k-U*U*F;d[z]=[N,k],C+=(N-F)*A}),u[g]=Math.tanh(C*c)*np(r,m)*w}return Er(u)}function $x(e,t,n=1){let i=430*n*(.92+.16*t()),r=.95+.1*t();return Zx(e,t,{seconds:(.16+.04*t())/n**.5,pitch:[[0,i*.72],[.2,i*1.55],[.45,i*1.3],[1,i*.55]],loud:[[0,0],[.05,1],[.4,.85],[.7,.35],[1,0]],mouth:[{hz:[[0,560*n],[.3,1050*r*n],[1,620*n]],wide:420,strong:1},{hz:[[0,1600*n],[.3,2150*r*n],[1,1700*n]],wide:700,strong:1.1},{hz:[[0,3500*n],[1,3700*n]],wide:1300,strong:1.1}],breath:.34,rough:.75,bite:3.2})}function Jx(e,t,n=1){let i=92*n*(.93+.14*t());return Zx(e,t,{seconds:1.5+.7*t(),pitch:[[0,i*.9],[.4,i*1.14],[1,i*.86]],loud:[[0,0],[.18,.7],[.5,1],[.8,.6],[1,0]],mouth:[{hz:[[0,300*n],[.5,380*n],[1,310*n]],wide:200,strong:1},{hz:[[0,900*n],[1,950*n]],wide:150,strong:1.3},{hz:[[0,2500*n],[1,2400*n]],wide:700,strong:.2}],breath:.3,rough:.4,flutter:27,bite:4})}function jx(e,t){if(e!=="bark")return[0];let n=[0];for(let i=1+Math.floor(t()*3);i>0;i--)n.push(n.at(-1)+.27+.16*t());return n}function Kx(e,t,n,i){let r=new Map,s=new Map,o=new Map,a=xn(),l=[],c=0,h=null,u=!1,d=null,f=()=>null,p=[],x=null,g=0,m=null,M=()=>0,v=()=>l.find(w=>Math.hypot(w.x-t.x,w.z-t.z)<2.2);function y(w,C){let _=w==="growl"?Jx:$x,T=_.name+C;return o.has(T)||o.set(T,Array.from({length:4},()=>{let A=_(m.sampleRate,Math.random,C),z=m.createBuffer(1,A.length,m.sampleRate);return z.copyToChannel(A,0),z})),o.get(T)[Math.floor(Math.random()*4)]}function S(w){if(!m||m.state!=="running"||!(M()>0))return;let C=Ar(t,w),_=m.createPanner(),T=m.createGain();_.panningModel="HRTF",_.distanceModel="inverse",_.refDistance=w.says.how==="growl"?2:7,_.rolloffFactor=1.1,_.positionX.value=C.x,_.positionY.value=C.y,_.positionZ.value=C.z,T.gain.value=M()*(t.under?.1:1)*(w.says.how==="growl"?.5:.6),T.connect(_).connect(m.destination);let A=0;for(let z of jx(w.says.how,Math.random)){let R=m.createBufferSource();R.buffer=y(w.says.how,w.pitch||1),R.connect(T),A++,R.onended=()=>--A||_.disconnect(),R.start(m.currentTime+z)}}function b(w,C){if(u){h||(h=Vx({name:"Biscuit",x:t.x+Math.sin(t.yaw)*7,z:t.z+Math.cos(t.yaw)*7,seed:1+Math.floor(Math.random()*1e6)}));let A=d&&w>0?Math.hypot(t.x-d.x,t.z-d.z)/w:0;if(!x||(g-=w)<0){g=.25;let{nose:z,...R}=i();x=R,p=qx(h,z)}d={x:t.x,z:t.z},Hx(h,{x:t.x,z:t.z,yaw:t.yaw,seated:Number.isFinite(t.sit),pace:A},p,{...x,raft:x.raft&&{id:x.raft,...f(x.raft)},floor:n},w),a.feed([{id:"biscuit",...Xx(h)}],performance.now()-h.left*1e3)}let _=!1,T=new Set;l=a.list();for(let A of l){let z=A.aboard&&f(A.aboard);z&&Object.assign(A,z),T.add(A.id);let R=r.get(A.id);R||(R=fu(),R.position.set(A.x,A.y,A.z),R.rotation.y=A.yaw,r.set(A.id,R),e.add(R)),R.position.x=A.x,R.position.z=A.z,R.position.y=z?A.y+.03:A.swimming?A.y+.03*Math.sin(C*5):n(R.position.x,R.position.z);let U=Math.atan2(Math.sin(A.yaw-R.rotation.y),Math.cos(A.yaw-R.rotation.y));R.rotation.y+=bt(U,-1.5,1.5)*(1-Math.exp(-w*8));let k=Math.hypot(R.position.x-t.x,R.position.z-t.z);R.visible=k<160,_||=k<80,s.has(A.id)?A.says&&A.says.n!==s.get(A.id)&&(s.set(A.id,A.says.n),S(A)):s.set(A.id,A.says?.n??0),R.visible&&R.pose(A,w,C)}for(let[A,z]of r)T.has(A)||(e.remove(z),r.delete(A),s.delete(A));c=_?Math.floor(C*4):0}return{start(w){u=!w},listen(w,C){m=w,M=C},update:(w,C=performance.now())=>u||a.feed(w||[],C),draw:b,near:v,hand:w=>h&&(w==="snack"?Gx:Wx)(h,t),carry:w=>f=w,about:()=>h?[{id:"dog-biscuit",x:h.x,z:h.z,pace:h.pace}]:[],get stamp(){return c}}}var g3=new rl(.85,1,40).rotateX(-Math.PI/2);function Zo(e){let t=[];return{add(n,i,r,s){let o=new gt(g3,new Ce({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(n,.03,i),o.renderOrder=2,o.layers.set(1),e.add(o),t.push({m:o,age:0,size:r,life:s})},draw(n){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=n)/r.life;s>=1?(e.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var x3=1.9,ip=45;var pz=6*36e5,Tl={x:-5.8,z:-9.6};function Al(e){return!e.some(t=>t.id==="welcome-fire")||e.some(t=>rp(t))?null:{...Tl,y:Y(Tl.x,Tl.z)}}var rp=e=>e.id!=="welcome-fire"&&["deck","fire","sign"].includes(e.kind)&&Math.abs(e.x-Tl.x)<1.8&&Math.abs(e.z-Tl.z)<1.8,Qx=(e,t)=>!!e&&!t.under&&!t.airborne&&Math.hypot(t.x-e.x,t.z-e.z)<=x3,ty=e=>Math.max(0,Math.min(1,1-(e-1.5)/(ip-1.5)))**2;var $o=e=>e.title?`\u201C${e.title}\u201D`:"a song";var ur=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],vu=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],iy=["North","East","South","West"],Cl=[[0,-1],[1,0],[0,1],[-1,0]],sp=480,ey=240,ny=e=>String(e??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function ry(e,t,n,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=y3(t,n,i,s+4);for(let c of e.keys())l.some(h=>h.sign.id===c)||e.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(e.has(c.id)||e.set(c.id,r),h<=o||r-e.get(c.id)<a)return c}return null}var y3=(e,t,n,i=12)=>e.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-n)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),Jo=e=>Math.round(e/3)*3,Ai=(e,t,n)=>e.x===t&&e.z===n;function sy(e,t=!1){let n=t?0:3;return{x:Jo(e.x-n*Math.sin(e.yaw)),z:Jo(e.z-n*Math.cos(e.yaw))}}var kn=(e,t,n)=>e.find(i=>i.kind==="deck"&&Ai(i,Jo(t),Jo(n)));function Ls(e,t,n){return e.some(i=>i.kind==="roof"&&Ai(i,Jo(t),Jo(n)))}function oy(e,t,n){return Math.max(Y(t,n),kn(e,t,n)?.y??-1/0)}function El(e,t){if(!t)return!1;let n=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(e.x-t.x)<1.54+1.31*n+1.43*i&&Math.abs(e.z-t.z)<1.54+1.43*n+1.31*i}function Wn(e){let[t,n]=Cl[e.side];return[e.x+t*1.5,e.z+n*1.5]}var Mu={door:"doorway",glass:"window"},ay=e=>!["deck","roof","sign","fire","door","glass","gable","bench"].includes(e.kind),op=(e,t)=>{let[n,i]=Wn(e),[r,s]=Wn(t);return n===r&&i===s},ly=(e,t)=>e.find(n=>Mu[n.kind]===t.kind&&op(n,t));function v3(e){let t=e.filter(n=>n.kind==="roof");return t.flatMap(n=>[n.side,(n.side+2)%4].map(i=>({kind:"end",x:n.x,z:n.z,y:n.y,side:i}))).filter(n=>{let[i,r]=Cl[n.side];return!e.some(s=>s.kind==="gable"&&op(s,n))&&!t.some(s=>Ai(s,n.x+3*i,n.z+3*r)&&s.y===n.y&&(s.side-n.side)%2===0)})}function M3(e,t,n){let i=t.kind==="gable"?v3(e):e.filter(l=>l.kind===Mu[t.kind]&&!ly(e,l)),r=i.find(l=>op(t,l));if(r)return r;let s=n.x-1.2*Math.sin(n.yaw||0),o=n.z-1.2*Math.cos(n.yaw||0),a=l=>Math.hypot(Wn(l)[0]-s,Wn(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var cy=2.4;function ap(e,t,n=!1){let i=null,r=cy;for(let s of e){if(s.kind!=="door")continue;let[o,a]=Wn(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||n&&c<.55||(i=s,r=l)}return i}var _3={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function lp(e,t,n=0){let i=null,r=.9;for(let s of e){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Wn(s),l=o-t.x,c=s.y+_3[s.kind]-((t.y??Y(t.x,t.z))+1.62),h=a-t.z,u=Math.hypot(l,c,h);if(u>7||u<.01)continue;let d=(-l*Math.sin(t.yaw)*Math.cos(n)+c*Math.sin(n)-h*Math.cos(t.yaw)*Math.cos(n))/u;d<=r||(r=d,i=s)}return i}function hy(e,t,n=[],i){let r=i?e.find(d=>d.kind==="door"&&d.id===i):ap(e,t);if(!r)return{error:"No door in reach"};let[s,o]=Wn(r),[a,l]=Cl[r.side];if(Math.hypot(s-t.x,o-t.z)>cy+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(yu(c,t))return{error:"Step clear of the door first"};let d=n.find(f=>yu(c,f));if(d)return{error:`${d.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,u=r.open?c:{...r,open:h?1:-1};return{list:e.map(d=>d===r?u:d),result:u.open?"Door open":"Door latched"}}function cp(e){let t=[],n=Al(e);n&&t.push({x:n.x,z:n.z,w:.27,d:.27,bottom:n.y,top:n.y+.75});for(let i of e){if(!ay(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Wn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function yu(e,t){return cp([e]).some(n=>Math.abs(n.x-t.x)<n.w+.35&&Math.abs(n.z-t.z)<n.d+.35)}function jo(e,t,n,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!ur.includes(o)||!Number.isInteger(a)||!Cl[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-n.x,s-n.z)>5.2)return{error:"Choose a nearby grid square"};let l=kn(e,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??Y(r,s)+.24},h=u=>({piece:c,error:u});if(e.length>=sp)return h("Building limit reached");if(n.swimming||n.airborne)return h("Stand on land or a deck");if(Al(e)&&rp(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(e.some(x=>x.kind==="sign"&&Ai(x,r,s)))return h("A signpost stands here");if(e.some(x=>x.kind==="fire"&&Ai(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let g=-1;g<=1;g++)u.push(Y(r+1.5*x,s+1.5*g));let d=Math.max(...u),f=Math.min(...u),p=Cl.map(([x,g])=>kn(e,r+3*x,s+3*g)).filter(Boolean);if(c.y=p[0]?.y??d+.24,p.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!p.length&&f<.05)return h("Start on land, then extend over water");if(d>c.y-.04)return h("Ground rises above the deck");if(c.y-f>5)return h("Too high for the support posts");if(!Xo(r,s,0,1.5,1.5))return h("A tree is in the way");if([n,...i].some(x=>El(c,x.tent)))return h("Leave room for the tent");if(Sr.some(([,x,g])=>Math.abs(x-r)<1.85&&Math.abs(g-s)<1.85))return h("Keep the trailhead clear");if(Tr(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=Y(r,s),l)return h("Not on a wooden deck");if(e.some(u=>Ai(u,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!Xo(r,s,0,1.3,1.3))return h("Too close to a tree");if(e.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([n,...i].some(u=>El(c,u.tent)))return h("Too close to a tent");if(Tr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(e.some(u=>u.kind==="fire"&&Ai(u,r,s)))return h("There is a fire ring here");if(e.some(u=>u.kind==="sign"&&Ai(u,r,s)))return h("A signpost stands here");if(!l){if(c.y=Y(r,s),c.y<.35)return h("Find dry ground or a deck");if(!Xo(r,s,0,.8,.35))return h("A tree is in the way");if([n,...i].some(u=>El(c,u.tent)))return h("Leave room for the tent");if(Tr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else if(Mu[o]||o==="gable"){let u=M3(e,c,n);if(!u)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:u.x,z:u.z,side:u.side,y:u.y}),o==="door"&&(c.open=0,[n,...i].some(d=>yu(c,d))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(e.some(u=>u.kind==="roof"&&Ai(u,r,s)))return h("Roof already here")}else{let[u,d]=Wn(c);if(e.some(f=>ay(f)&&Wn(f)[0]===u&&Wn(f)[1]===d))return h("Edge occupied \xB7 R to rotate");if([n,...i].some(f=>yu(c,f)))return h("Move away from this edge")}}return{piece:c}}function uy(e,t,n,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?e.find(c=>c.id===t.remove&&c.owner===r):e.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-n.x,a.z-n.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&e.some(c=>c.kind==="gable"&&Ai(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&e.some(c=>c!==a&&Ai(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(Mu).includes(a.kind)&&ly(e,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:e.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=jo(e,t,n,i);if(o)return{error:o};if(s.kind==="sign"){let a=ny(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>ey)return{error:`That is ${l} characters. A sign holds ${ey}`};Object.assign(s,{text:a,maker:ny(n.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...e,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:vu[ur.indexOf(s.kind)]+" placed"}}function fy(e,t){return e.map(({owner:n,...i})=>({...i,mine:n===t}))}var bu=12,Su=.2,w3=5.6,Us=1.15,_u=1.75,b3=-.13,S3=5.6,T3=1.8,hp=[[0,-1.15],[-.55,.1],[.55,.1]],dy=[0,1.3],Ko=(e,[t,n])=>{let i=Math.sin(e.yaw),r=Math.cos(e.yaw);return{x:e.x+t*r-n*i,z:e.z-t*i-n*r}};function up(e={}){return{next:e.next||1,list:(e.list||[]).map(t=>({...t,v:0,crew:[null,null,null]}))}}var py=e=>({next:e.next,list:e.list.map(({id:t,who:n,x:i,z:r,yaw:s})=>({id:t,who:n,x:i,z:r,yaw:s}))});var A3=[[0,0],[Us,_u],[-Us,_u],[Us,-_u],[-Us,-_u],[Us,0],[-Us,0]],wu=(e,t)=>A3.some(n=>{let i=Ko(e,n);return Y(i.x,i.z)>b3||!!kn(t,i.x,i.z)}),my=(e,t)=>e.list.some(n=>n.id!==t.id&&Math.hypot(n.x-t.x,n.z-t.z)<3.1);function fp(e,t,n){for(let i=2.4;i<10;i+=.3){let r={x:t.x-Math.sin(t.yaw)*i,z:t.z-Math.cos(t.yaw)*i,yaw:t.yaw};if(!wu(r,n)&&!my(e,r))return r}return null}var gy=(e,t)=>e.list.find(n=>n.crew.includes(t))||null;function xy(e,t,n,i,r){if(n.swimming||n.under||n.airborne)return{error:"Stand at the water\u2019s edge to build a raft"};let s=fp(e,n,i);if(!s)return{error:"Face the water, close to the edge"};let o=e.list.find(l=>l.who===t);if(o?.crew.some(Boolean))return{error:"Someone is aboard your other raft"};if(!r(bu))return{error:`A raft takes ${bu} wood \xB7 Chop a fir or two`};e.list=e.list.filter(l=>l!==o);let a={id:"raft-"+e.next++,who:t,...s,v:0,crew:[null,null,null]};return e.list.push(a),{raft:a,result:"You lash the logs together and push her in \xB7 "+(o?"Your old raft is broken up":"Wade out and climb aboard")}}function dp(e,t){return e.list.map(n=>({r:n,d:Math.hypot(n.x-t.x,n.z-t.z)})).filter(({d:n})=>n<w3).sort((n,i)=>n.d-i.d)[0]?.r}function yy(e,t,n){if(gy(e,t))return{error:"You are already aboard"};let i=dp(e,n);if(!i)return{error:"No raft in reach"};if(n.under||n.airborne)return{error:"Find your feet first"};let r=i.crew.indexOf(null);return r<0?{error:"All three places are taken"}:(i.crew[r]=t,{raft:i,seat:r,result:r?"You climb aboard and sit back":"You take the paddle"})}function pp(e,t){for(let n=1.9;n<6;n+=.4)for(let i=0;i<16;i++){let r=e.yaw+(i%2?1:-1)*Math.ceil(i/2)*(Math.PI/8),s=e.x-Math.sin(r)*n,o=e.z-Math.cos(r)*n;if(Y(s,o)>-.3||kn(t,s,o))return{x:s,z:o}}return null}function vy(e,t,n){let i=gy(e,t);if(!i)return{error:"You are not aboard a raft"};let r=i.crew.indexOf(t);if(i.crew[r]=null,!r){let a=i.crew.findIndex(Boolean);a>0&&([i.crew[0],i.crew[a]]=[i.crew[a],null])}let s=pp(i,n),o=!i.crew.some(Boolean);return o&&(i.v=0),{...s??Ko(i,[Us+1,0]),raft:i,result:s?o?"You drop the anchor and step ashore":"You step ashore":"You slip over the side"}}function My(e,t,n,i,r,s=null){let o=!1;for(let a=Math.min(i,1);a>1e-6;a-=.05){let l=Math.min(.05,a),c=t>0?S3*t:T3*t,h=wu(e,r);e.v+=(c-e.v)*(1-Math.exp(-l*(t?.8:.45)));let u=e.yaw-n*l*(.55+.12*Math.abs(e.v)),d={...e,yaw:u};(h||!wu(d,r))&&(e.yaw=u);let f={...e,x:e.x-Math.sin(e.yaw)*e.v*l,z:e.z-Math.cos(e.yaw)*e.v*l};!h&&wu(f,r)||s&&my(s,f)?(o||=Math.abs(e.v)>.8,e.v=0):Object.assign(e,{x:f.x,z:f.z})}return Math.abs(e.v)<.02&&(e.v=0),o}var wy=new Kt({vertexColors:!0,roughness:.95}),E3=[!0,!1].map(e=>new Ce({color:e?8519641:16744549,transparent:!0,opacity:.5,depthWrite:!1})),Qo=(e,t)=>{let n=new xt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new he(i,3)),e},mp=(e,t,n)=>Qo(new ee(e,e*1.06,t,9),n);function C3(){let e=[];for(let t=0;t<7;t++){let n=.15+.012*(t*5%3),i=3.6+.16*Math.sin(t*2.3);e.push(mp(n,i,[8017723,7162931,8610111][t%3]).rotateX(Math.PI/2).translate((t-3)*.325,.07,.05*Math.sin(t*1.7)));for(let r of[-1,1])e.push(Qo(new ee(n*.96,n*.96,.02,9),13215083).rotateX(Math.PI/2).translate((t-3)*.325,.07,.05*Math.sin(t*1.7)+r*i/2))}for(let t of[-1.35,.55,1.45]){e.push(mp(.055,2.35,9268040).rotateZ(Math.PI/2).translate(0,.27,t));for(let n=0;n<7;n++)e.push(Qo(new ko(.085,.018,5,9),14272410).rotateY(Math.PI/2).translate((n-3)*.325,.25,t))}for(let t=0;t<3;t++)e.push(Qo(new ko(.17-.015*t,.026,6,14),14272410).rotateX(Math.PI/2).translate(.82,.27+.045*t,1.05));return e.push(Qo(new _s(.15,0),7829103).scale(1.1,.8,1).translate(-.85,.32,1.08)),an(e.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function R3(){let e=an([mp(.026,1.75,11897432),Qo(new Ve(.17,.5,.03),13081186).translate(0,-1.05,0)].map(t=>t.toNonIndexed()).map(t=>(t.deleteAttribute("uv"),t)));return new gt(e,wy)}var I3=null;function _y(e=null){let t=new vt,n=new gt(I3??=C3(),e===null?wy:E3[e?0:1]);return n.layers.set(1),t.add(n),e!==null||(t.oar=R3(),t.oar.layers.set(1),t.add(t.oar)),t}function by(e,t,{profile:n,pieces:i,post:r,pay:s,toast:o,splash:a=()=>{}}){let l="farwater.rafts.1:"+n,c=xn(9),h=Zo(e),u=new Map,d=()=>p?"me":t.id,f=up(),p=!1,x=[],g=null,m=null,M=null,v=0,y=0,S=!1,b=0,w=null,C=()=>{try{localStorage.setItem(l,JSON.stringify(py(f)))}catch{}},_=R=>g?.id===R?g:x.find(U=>U.id===R);function T(){let R=f.list.find(k=>k.crew.includes(d())),U=R?R.crew.indexOf(d()):-1;if(!R)return m=null,g=null,void(t.afloat=null);m?.id!==R.id&&(w=null),m={id:R.id,seat:U},t.afloat=R.id,U?g=null:g?.id!==R.id?g={..._(R.id)||R,crew:R.crew}:g.crew=R.crew}function A(R,U){t.sit=null,Object.assign(t,{x:R,z:U})}async function z(R){if(!S){if(p){g&&Object.assign(f.list.find(k=>k.id===g.id),{x:g.x,z:g.z,yaw:g.yaw,v:g.v});let U=R==="launch"?xy(f,"me",t,i(),s):R==="board"?yy(f,"me",t):vy(f,"me",i());return R==="leave"&&!U.error&&A(U.x,U.z),T(),U.error||C(),o(U.error||U.result,3)}S=!0;try{let U=await r({what:R,raft:g&&{id:g.id,x:g.x,z:g.z,yaw:g.yaw,v:g.v}});f.list=U.rafts,R==="leave"&&Number.isFinite(U.x)&&A(U.x,U.z),T(),o(U.result,3)}catch{o("Check the room connection and try again",2)}finally{S=!1}}}return{start(R){if(p=!R,!!p)try{f=up(JSON.parse(localStorage.getItem(l))||{})}catch{}},update(R,U=performance.now()){p||!R||(S||(f.list=R,T()),c.feed(R.map(k=>({...k,y:0})),U))},act:z,get helm(){return g&&!p?{id:g.id,x:g.x,z:g.z,yaw:g.yaw,v:g.v}:void 0},get riding(){return m},near:()=>m?null:dp({list:x},t),full:R=>R.crew.every(Boolean),ride(R,{f:U=0,a:k=0}={}){if(!m)return null;if(g){let D=g.yaw;My(g,U,k,R,i(),{list:f.list})&&a("bump"),t.yaw+=g.yaw-D,v=U||k?v+R*4.4:0,p&&Object.assign(f.list.find(q=>q.id===g.id),{x:g.x,z:g.z,yaw:g.yaw,v:g.v})}let F=_(m.id);if(!F)return Su;!g&&w!==null&&(t.yaw+=Math.atan2(Math.sin(F.yaw-w),Math.cos(F.yaw-w))),w=F.yaw;let N=Ko(F,hp[m.seat]);return Object.assign(t,{x:N.x,z:N.z,sit:F.yaw}),Su},place(R,U){let k=_(R);return k&&{...Ko(k,U==="bow"?dy:hp[U]??[0,0]),y:Su,yaw:k.yaw}},seatOf(R){for(let U of x){let k=U.crew.indexOf(R);if(k>=0)return{id:U.id,seat:k}}return null},preview(R){if(M&&(e.remove(M),M=null),!R)return null;let U=fp(f,t,i());return U&&(M=_y(!0),M.position.set(U.x,.02,U.z),M.rotation.y=U.yaw,e.add(M)),U},draw(R,U){x=p?f.list:c.list(),g&&(x=[...x.filter(N=>N.id!==g.id),g]);let k=new Set,F=!1;for(let N of x){k.add(N.id);let D=u.get(N.id);D||(D=_y(),e.add(D),u.set(N.id,D));let q=Math.hypot(N.x-t.x,N.z-t.z);D.visible=q<420,F||=q<120,D.position.set(N.x,-.02+.022*Math.sin(U*1.3+N.x),N.z),D.rotation.set(.012*Math.sin(U*.9+N.z),N.yaw,.016*Math.sin(U*1.1+N.x));let V=N===g?v:Math.abs(N.v)>.5&&N.crew[0]?U*4.4:0,$=Math.floor(V/(Math.PI*2))%2?-1:1;N.crew[0]&&V?(D.oar.position.set($*.75,.95+.12*Math.cos(V),.75-.35*Math.sin(V)),D.oar.rotation.set(.55*Math.sin(V),0,$*.42)):(D.oar.position.set(.95,.3,0),D.oar.rotation.set(Math.PI/2,0,0))}for(let[N,D]of u)k.has(N)||(e.remove(D),D.oar.geometry.dispose(),u.delete(N));if((y-=R)<0){y=.55;for(let N of x)if(Math.abs(N.v)>1.2&&Math.hypot(N.x-t.x,N.z-t.z)<90)for(let D of[-.9,.9])h.add(...Object.values(Ko(N,[D,-1.7])),1.5,2.2)}h.draw(R),b=F?Math.floor(U*(x.some(N=>N.v)?12:3))+":"+x.length:x.length},keep:()=>p&&C(),get stamp(){return b}}}var Sy=9.8,ta=11,P3=24,z3=7.4,k3=.78,D3=10.5,L3=e=>.5*(e/ta)**3+.5*(ta/e),ci=e=>!!e.wing?.up;function Ay(e){if(e.wing){let t=e.wing.up;return e.wing=null,t&&Object.assign(e,{airborne:!0,vy:Math.min(0,e.rise??0)}),t?"You fold the wing \xB7 Unfold it again before you land!":"You fold the wing into your pack"}return e.swimming||e.under||e.afloat?"Get somewhere high and dry first":(e.sit=null,e.wing={up:!1,v:0,bank:0,head:e.yaw},e.airborne?"The wing snaps open!":"The wing is open \xB7 Run off somewhere high, and jump")}function Ey(e,t,n=0){return!e.wing||e.wing.up||!e.airborne||e.vy>0||e.y-t<.5?!1:(Object.assign(e.wing,{up:!0,head:e.yaw,bank:0,v:bt(Math.max(n,6.5,-e.vy*.85),6.5,30)}),!0)}function Cy(e,{nose:t=0,lean:n=0},i,r,s=()=>!1){let o=e.wing;for(let a=Math.min(i,1);a>1e-6;a-=.04){let l=Math.min(.04,a),c=t>0?ta+(P3-ta)*t:ta+(ta-z3)*t,h=o.v;o.bank+=(k3*n-o.bank)*(1-Math.exp(-l*2.4)),o.v=Math.max(5.5,o.v+(c-o.v)*(1-Math.exp(-l*(t<0?.9:.6))));let u=(h*h-o.v*o.v)/(2*Sy),d=L3(o.v)/Math.cos(o.bank)**1.5*l;o.head-=Sy*Math.tan(o.bank)/o.v*l;let f=u-d,p=Math.sqrt(Math.max(0,(o.v*l)**2-f*f)),x=e.x-Math.sin(o.head)*p,g=e.z-Math.cos(o.head)*p,m=r(x,g);if(e.rise=f/l,s(e,x,g))return Ty(e,"tree");if(e.x=x,e.z=g,e.y+=f,e.y<=Math.max(m,-1.31))return e.y=Math.max(m,-1.31),Ty(e,m<-1.31?"water":"land")}return e.airborne=!0,e.vy=0,null}function Ty(e,t){let{v:n}=e.wing,i=Math.max(0,-(e.rise||0)),r=t==="water"?0:t==="tree"?10+n:Math.max(0,(n-D3)*3.2)+Math.max(0,(i-2.5)*6);return e.wing=t==="land"?{up:!1,v:0,bank:0,head:e.wing.head}:null,e.rise=0,e.vy=0,e.airborne=t==="tree",{how:t,pain:Math.min(70,r),says:t==="water"?"You splash down \xB7 The wing folds away":t==="tree"?"Into the branches!":r>25?"That was a crash. Pull up (S) just before you land":r>0?"A hard landing \xB7 Pull up (S) just before you touch":"Down on your feet, light as a feather"}}function gp(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/3);for(let i=1;i<n;i++){let r=i/n;if(Y(ye(e.x,t.x,r),ye(e.z,t.z,r))>ye(e.y,t.y,r))return!1}return!0}var Hi=64,Ry=new Uint8Array(Hi*Hi*4);for(let e=0;e<Hi;e++)for(let t=0;t<Hi;t++){let n=Math.min(1,Math.hypot(t-(Hi-1)/2,e-(Hi-1)/2)/(Hi/2)),i=(1-n)**2*.75+(1-n)**9*.25;Ry.set([255,255,255,255*i],4*(t+Hi*e))}var yp=new wi(Ry,Hi,Hi);yp.magFilter=tn;yp.needsUpdate=!0;var Rl=new Bi({map:yp,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:Vr});function Fs(e){let t=Rl.clone();return t.color.set(e),t.visible=!0,t}var Iy=new Set,U3=({night:e,dusk:t})=>Math.min(1,Math.max(e,(t-.35)*.9,0));function Il(e,t,n,i,r){let s=new mn(Rl);return s.position.set(t,n,i),s.scale.setScalar(r),s.renderOrder=3,e.add(s),s}var F3=e=>bt((e-7)/9)*(1-bt((e-45)/45)),xp=7,vp=0,Mp=()=>vp;function ea(e,t,n,i,r,s=()=>vp,o=1){let a=Rl.clone(),l=new mn(a),c=new O;a.visible=!0;let h=-1e9,u=!1;return l.position.set(t,n,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(d,f,p)=>{c.setFromMatrixPosition(l.matrixWorld);let x=p.position.distanceTo(c),g=s()*F3(x/o);if(g<=0||p.position.y<=0){a.opacity=0;return}let m=performance.now();m-h>250&&(h=m,u=gp(p.position,c)),a.opacity=u?.5*g:0,c.sub(p.position).multiplyScalar(xp/x).add(p.position),l.matrixWorld.makeScale(r*xp/x,r*xp/x,1).setPosition(c)},e.add(l),l}var Py=e=>Iy.add(e);function zy(e){let t=U3(e);vp=t,Rl.opacity=.85*t,Rl.visible=t>.01;for(let n of Iy)n.emissiveIntensity=.5*t}var N3=new Kt({vertexColors:!0,roughness:.8,side:Te}),O3=new Kt({color:5065285,roughness:.5,metalness:.4}),ky=[14836267,15983549,2068362,15983549,14836267,15774012];function B3(){let e=[],t=[],n=new xt,i=12,r=(o,a,l)=>{let c=[0,.16,-2],h=[4.5*o,.05,1.35],u=[0,.16,.95],d=c.map((p,x)=>p+(h[x]-p)*a),f=u.map((p,x)=>p+(h[x]-p)*a);return d.map((p,x)=>p+(f[x]-p)*l+(x===1?.42*Math.sin(Math.PI*a)*Math.sin(Math.PI*Math.min(1,l*.8+.1)):0))};for(let o of[-1,1])for(let a=0;a<i;a++)for(let l=0;l<4;l++){n.set(ky[Math.floor(a/i*ky.length)]);let[c,h,u,d]=[[a,l],[a+1,l],[a+1,l+1],[a,l+1]].map(([f,p])=>r(o,f/i,p/4));for(let f of[c,h,u,c,u,d])e.push(...f),t.push(n.r,n.g,n.b)}let s=new re;return s.setAttribute("position",new he(new Float32Array(e),3)),s.setAttribute("color",new he(new Float32Array(t),3)),s.computeVertexNormals(),s}function Ns(e,t,n=.028){let i=new O(...e),r=new O(...t).sub(i);return new ee(n,n,r.length(),6).applyQuaternion(new Sn().setFromUnitVectors(new O(0,1,0),r.clone().normalize())).translate(...i.add(r.multiplyScalar(.5)).toArray())}var V3=[{side:-1,color:16726832},{side:1,color:3538810}],G3=e=>Math.max(.9,e*.019),H3=e=>1-Math.min(1,Math.max(0,(e-900)/900)),_p=new O,Uy;function W3({side:e,color:t}){let n=new vt,i=new gt(Uy??=new He(.05,10,8),new Ce({color:t})),r=Fs(t),s=new mn(r);return r.fog=!1,i.layers.set(1),s.renderOrder=3,s.onBeforeRender=(o,a,l)=>{_p.setFromMatrixPosition(n.matrixWorld);let c=l.position.distanceTo(_p),h=G3(c);r.opacity=.9*Mp()*H3(c),s.matrixWorld.makeScale(h,h,1).setPosition(_p)},n.position.set(4.5*e,.06,1.36),n.add(i,s),n.lit=()=>n.visible=Mp()>.01,n}var Dy,Ly;function X3(){Dy??=B3(),Ly??=an([Ns([0,.14,-2.02],[4.5,.03,1.36]),Ns([0,.14,-2.02],[-4.5,.03,1.36]),Ns([0,.12,-2.02],[0,.12,1.1]),Ns([-2.1,.08,-.42],[2.1,.08,-.42]),Ns([0,.1,-.5],[.72,-1.25,-.62],.02),Ns([0,.1,-.5],[-.72,-1.25,-.62],.02),Ns([-.72,-1.25,-.62],[.72,-1.25,-.62],.022)]);let e=new vt;for(let[t,n]of[[Dy,N3],[Ly,O3]]){let i=new gt(t,n);i.layers.set(1),e.add(i)}return e.lamps=V3.map(W3),e.add(...e.lamps),e.rotation.order="YXZ",e}function Tu(e,t,n,i){if(!n){t.sail&&(e.remove(t.sail),t.sail.traverse(s=>(s.isSprite||s.geometry===Uy)&&s.material.dispose())),t.sail=null;return}t.sail||e.add(t.sail=X3());let r=t.sail;for(let s of r.lamps)s.lit();if(n.up){let s=1.95*Math.sin(n.bank);r.position.set(i.x+Math.cos(n.head)*s,i.y+1.95*Math.cos(n.bank),i.z-Math.sin(n.head)*s)}else r.position.set(i.x,i.y+2.15,i.z);r.rotation.set(n.up?-.05-.012*(n.v-11):.12,n.up?n.head:i.yaw,n.up?-n.bank:0)}function Fy(e){let t=e.sampleRate*3,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0),r=e.createBufferSource(),s=e.createBiquadFilter(),o=e.createGain(),a=0;for(let l=0;l<t;l++)i[l]=a=a*.86+(Math.random()*2-1)*.3;for(let l=0;l<4e3;l++)i[l]=i[l]*(l/4e3)+i[t-4e3+l]*(1-l/4e3);return r.buffer=n,r.loop=!0,r.loopEnd=(t-4e3)/e.sampleRate,s.type="bandpass",s.Q.value=.6,o.gain.value=0,r.connect(s).connect(o).connect(e.destination),r.start(),(l,c)=>{let h=e.currentTime;s.frequency.setTargetAtTime(260+l*42,h,.15),o.gain.setTargetAtTime(c*Math.min(1,(l/24)**2)*.55,h,.15)}}var q3=[.24,.17,.1];function Y3(e){let t=[],n=[],i=[],r=0;for(let s=1;s<e.length;s++){let o=e[s-1],a=e[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),u=-(a.x-o.x)/(l||1);for(let d=s===1?0:1;d<=c;d++){let f=o.x+(a.x-o.x)*d/c,p=o.z+(a.z-o.z)*d/c,x=Math.min(1,Math.min(r,400)/14),g=(.6+.35*We(f*.21,p*.21))*x,m=.22+.1*We(f*.6+9,p*.6);r+=l/c;for(let[v,y]of[[-m*2.1,0],[0,g],[m*2.1,0]]){let S=f+h*v,b=p+u*v;t.push(S,Y(S,b)+.06,b),n.push(...q3,y)}let M=t.length/3/3-1;if(M){let v=(M-1)*3;for(let y of[0,1])i.push(v+y,v+y+1,v+y+3,v+y+1,v+y+4,v+y+3)}}}return[t,n,i]}function Z3({x:e,z:t},n){let i=[e,Y(e,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=n*(.85+.25*We(e+Math.cos(l)*2,t+Math.sin(l)*2)),h=e+Math.cos(l)*c*1.35,u=t+Math.sin(l)*c;i.push(h,Y(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function Ny(e){let t=new Kt({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Te}),n=([i,r,s])=>{let o=new re;o.setAttribute("position",new Lt(i,3)),o.setAttribute("color",new Lt(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new gt(o,t);a.layers.set(1),e.add(a)};for(let i of gu())n(Y3(i));for(let i of qo)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())n(Z3(bl(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var Os=.25,bp=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],$3=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],J3,j3=()=>J3||=$3.map(([e,t])=>ln(e,t,1.5)).filter(Boolean);function Oy(e,t,n){return e==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:n%2===0}var By=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,nn=(e,t,n)=>t+(n-t)*By(e);function Vy({hour:e=12,seed:t=412}={}){let n={seed:t,left:0,walls:[],seen:new Map,hour:e,snacks:[],tossed:0,fires:[],others:[]};return n.animals=[...bp.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...j3().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],K3(n,e)}function K3(e,t){e.hour=t;for(let n of e.animals)Object.assign(n,{...Hy(e,n)||n.home,yaw:nn(e,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:nn(e,0,8),heed:0,fear:null,after:null,treat:0}),n.hidden=!Oy(n.kind,t,n.n),n.hidden&&Gy(n),n.y=Y(n.x,n.z);return e}var Gy=e=>Object.assign(e,{x:e.home.x,z:e.home.z,pace:0,up:0,goal:null});function Hy(e,t){let[n,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=nn(e,0,Math.PI*2),o=nn(e,n,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(ks(a,l)&&!ln(a,l,.5))return{x:a,z:l}}return null}var Q3=300,tA=12;function Wy(e,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(e.snacks.length>=tA)return"There are plenty on the ground already";let n=nn(e,2.2,3),i=nn(e,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*n,a=t.z-Math.cos(s)*n;if(!(Y(o,a)<.3||ln(o,a,.35)||e.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return e.snacks.push({id:"snack-"+ ++e.tossed,x:o,z:a,left:Q3}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function eA(e,t,n){let i=null;for(let r of e.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||n.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||e.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function nA(e,t){let n=null;for(let i of t){let r=Math.hypot(i.x-e.x,i.z-e.z);if(r>26)continue;let s=e.kind==="rabbit",o=e.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!n||a<n.margin)&&(n={...i,d:r,margin:a})}return n}function wp(e,t,n,i,r){let s=n.x-t.x,o=n.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return En(t,s/a*l,o/a*l,e.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(n.x-t.x,n.z-t.z)}function iA(e,t,n){for(let i of e.animals){i.pace=0;let r=Oy(i.kind,e.hour,i.n),s=nA(i,t);if(i.hidden){if((i.wait-=n)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=nn(e,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=Y(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){sA(e,i,s,n);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?rA(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+n*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),p=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(f||1),g=(i.den.z-i.z)/(f||1),m=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,M=Math.sign((s?.x-i.x)*g-(s?.z-i.z)*x)||1,v=m&&(s.x-i.x)*x+(s.z-i.z)*g>0?m:0,y={x:i.den.x+g*p,z:i.den.z-x*p};v&&Object.assign(y,{x:i.x+x*1.5-g*M*v,z:i.z+g*1.5+x*M*v}),wp(e,i,y,u,n);let S=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Y(i.x,i.z),i.long=(i.long||0)+n,S-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let b=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(b)*(d+.05),i.z=i.den.z+Math.cos(b)*(d+.05),i.yaw=b,i.up=.1,i.top=i.fear||i.treat>0?nn(e,1.9,2.8):6,i.wait=nn(e,12,26),i.mood="climbing"}else Gy(i),i.hidden=!0,i.wait=i.fear?nn(e,45,110):nn(e,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=eA(e,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-n,u<.3){if(e.snacks=e.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=nn(e,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",wp(e,i,o,1.7,n),i.y=Y(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-nn(e,.5,s&&s.d<4?3:1.6)&&(i.nerve=nn(e,.4,.9));continue}}if(i.treat>0){i.treat-=n,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=n,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+n));if(i.goal){i.mood="feeding";let u=wp(e,i,i.goal,i.kind==="rabbit"?1.5:2.2,n);i.y=Y(i.x,i.z),(u<.2||(i.goal.time-=n)<0)&&(i.goal=null);continue}if((i.wait-=n)>0||(i.wait=nn(e,2.5,9),i.mood=By(e)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=Hy(e,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,nn(e,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function rA(e,t){let n=e.home,i=1/0;for(let r of Wo(e.x,e.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-e.x,r.z-e.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-e.home.x,r.z-e.home.z)<.01?2:0);a<i&&(i=a,n=r)}return n}function sA(e,t,n,i){let r=Y(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:nn(e,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(n&&n.margin<2)?t.mood="coming down":n&&(t.fear=n.id);else if(n&&n.margin<0)t.mood="climbing",t.wait=nn(e,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=ye(Y(t.x,t.z),r,bt(t.up))+t.up}function Xy(e,t,n,i,r=e.hour){for(e.hour=r,e.left=Math.min(10,e.left+Math.max(0,i));e.left>=Os;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=e.seen.get(a.id);l||e.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/Os-l.pace)*(1-Math.exp(-Os/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+Os:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:ye(1,.4,bt(l.rest/300))})}for(let a of e.seen.keys())s.has(a)||e.seen.delete(a);for(let a of n)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});e.others=o,e.snacks=e.snacks.filter(a=>(a.left-=Os)>0),iA(e,o,Os),e.left-=Os}}var Au=e=>e.animals.filter(t=>!t.hidden).map(({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),qy=e=>e.snacks.map(({id:t,x:n,z:i})=>({id:t,x:n,z:i}));var oA=new Kt({vertexColors:!0,roughness:.95});function aA(e,t){let n=new xt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new he(i,3)),e}var me=(e,t,n,i,r,s,o)=>aA(new He(1,12,9),e).scale(r,s,o).translate(t,n,i);function Bs(e,t){let n=new gt(an(t),oA);n.layers.set(1),e.add(n)}var Vs=(e,t,n,i)=>{let r=new vt;return r.position.set(t,n,i),e.add(r),r},qr=9206370,lA=7168594,Sp=15854816,na=1906452,Yr=10112806,Eu=15325629;function cA(){let e=new vt,t=Vs(e,0,.05,.07);Bs(t,[me(qr,0,.06,0,.075,.08,.095),me(qr,0,.055,-.1,.06,.064,.085),me(Sp,0,.02,-.06,.05,.036,.1),me(lA,0,.105,-.02,.05,.036,.1),me(Sp,0,.075,.1,.034,.034,.03),me(qr,-.05,-.028,-.03,.022,.02,.07),me(qr,.05,-.028,-.03,.022,.02,.07)]);let n=Vs(t,0,0,-.15);Bs(n,[me(qr,-.027,-.02,0,.014,.036,.016),me(qr,.027,-.02,0,.014,.036,.016)]);let i=Vs(t,0,.1,-.17);i.name="head",Bs(i,[me(qr,0,.012,-.01,.044,.046,.058),me(Sp,0,-.012,-.045,.026,.02,.024),me(na,0,.002,-.069,.007,.006,.005),me(na,-.038,.022,-.022,.009,.011,.011),me(na,.038,.022,-.022,.009,.011,.011)]);let r=Vs(i,0,.045,.015);Bs(r,[-1,1].flatMap(l=>[me(qr,l*.02,.055,0,.014,.062,.009),me(13213836,l*.02,.055,-.006,.008,.046,.006)])),e.scale.setScalar(1.25);let s=0,o=0,a=0;return e.pose=(l,c,h)=>{let u=l.mood==="bolting",d=1-Math.exp(-c*9);s+=c*(l.pace>.2?u?17:11:0);let f=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*d,a+=((u?1.25:l.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+f*(u?.15:.07),t.rotation.x=o+(f?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),n.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},e}function hA(){let e=new vt,t=Vs(e,0,.035,.04);Bs(t,[me(Yr,0,.035,0,.042,.046,.065),me(Yr,0,.035,-.07,.034,.036,.055),me(Eu,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[me(Yr,a*.034,0,.01,.014,.022,.03),me(Yr,a*.026,-.008,-.09,.009,.024,.011)])]);let n=Vs(t,0,.066,-.115);n.name="head",Bs(n,[me(Yr,0,0,-.005,.028,.027,.036),me(Eu,0,-.012,-.026,.015,.012,.015),me(na,0,-.004,-.041,.005,.004,.004),me(Eu,-.022,.008,-.016,.009,.011,.011),me(Eu,.022,.008,-.016,.009,.011,.011),me(na,-.026,.008,-.018,.007,.008,.008),me(na,.026,.008,-.018,.007,.008,.008),me(Yr,-.017,.032,.008,.007,.015,.006),me(Yr,.017,.032,.008,.007,.015,.006)]);let i=Vs(t,0,.04,.06);Bs(i,Array.from({length:18},(a,l)=>{let c=l/17;return me(c>.8?12085306:c>.5?10902062:Yr,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),e.scale.setScalar(1.45);let r=0,s=0,o=0;return e.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),u=a.up>0;r+=l*(a.pace>.2?19:0);let d=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,e.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),n.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),n.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let f=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*f+.04*Math.sin(c*2)},e}function uA({x:e,z:t}){let n=new vt,i=new gt(new lr(.15,18),new Ce({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new Kt({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new gt(new He(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),n.add(h)}return n.add(i),n.position.set(e,Y(e,t),t),n.traverse(s=>s.layers.set(1)),n}var fA=new ee(.026,.028,.042,12),dA=new Kt({color:16774894,roughness:1});function Yy(){let e=new gt(fA,dA);return e.layers.set(1),e}function Zy(e,t,n,i){let r=new Map,s=new Map,o=xn(),a=[],l=null,c=[],h=()=>[],u=0,d=null,f=()=>1;for(let p of bp)e.add(uA(p));return{start(p){p||(l=Vy({hour:i()}))},update(p,x,g=performance.now()){p&&o.feed(p,g),x&&(a=x)},get solo(){return l},others:()=>l?.others??[],mind:p=>h=p,toss:()=>Wy(l,t),listen(p,x){d??=dc(p),f=x},get stamp(){return u},draw(p,x){l&&(l.walls=n(),Xy(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],h(),p,i()),o.feed(Au(l),performance.now()-l.left*1e3),a=qy(l));let g=new Set;c=o.list();let m=!1;for(let v of c){g.add(v.id);let y=r.get(v.id);y||(y=v.kind==="rabbit"?cA():hA(),y.position.set(v.x,v.y,v.z),y.rotation.y=v.yaw,r.set(v.id,y),e.add(y)),y.position.set(v.x,v.up>0?v.y:Y(v.x,v.z),v.z);let S=Math.atan2(Math.sin(v.yaw-y.rotation.y),Math.cos(v.yaw-y.rotation.y));y.rotation.y+=bt(S,-1.5,1.5)*(1-Math.exp(-p*10));let b=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=b<75,m||=b<40,y.visible&&y.pose(v,p,x),y.held||(y.held=Yy(),y.held.scale.setScalar(.7),y.held.rotation.z=Math.PI/2,y.held.position.set(0,v.kind==="rabbit"?-.035:-.03,v.kind==="rabbit"?-.075:-.05),y.children[0].children.find(w=>w.name==="head").add(y.held)),y.held.visible=!!v.treat}let M=new Set(a.map(v=>v.id));for(let v of a){let y=s.get(v.id);y||(s.set(v.id,y=Yy()),y.rotation.y=v.x*7,y.rotation.z=v.z%2>1?Math.PI/2:0,y.fall=1,e.add(y)),y.fall=Math.max(0,y.fall-p*2.4);let S=1-y.fall;y.position.set(v.x,Y(v.x,v.z)+.03+(S<.6?1.1*(1-(S/.6)**2):.12*Math.sin((S-.6)/.4*Math.PI)),v.z)}for(let[v,y]of s)M.has(v)||(e.remove(y),s.delete(v));for(let[v,y]of r)g.has(v)||(e.remove(y),y.traverse(S=>S.geometry?.dispose()),r.delete(v));if(d){let[v]=c.filter(S=>S.mood==="scolding").sort((S,b)=>Math.hypot(S.x-t.x,S.z-t.z)-Math.hypot(b.x-t.x,b.z-t.z)),y=v&&Math.hypot(v.x-t.x,v.z-t.z)<45;oo(d,t,y?v:null,.5*f())}u=m?Math.floor(x*8):0}}}var Xn={x:6,z:-36},pA=[[5.4,9.2],[16.4,19.2]],Ep=e=>pA.some(([t,n])=>e>=t&&e<n),Tp=.25,mA=26,gA=22,Ky=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Zr=(e,t,n)=>t+(n-t)*Ky(e),Qy=(e,t)=>Y(e,t)<-.5;function t1({hour:e=12,seed:t=88}={}){let n={seed:t,left:0,mode:"away",t:0,wait:0};return n.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),xA(n,e)}function xA(e,t){e.wait=0,e.t=0,e.mode=Ep(t)?"here":"away";for(let n of e.ducks)Object.assign(n,Cu(e),{y:0,yaw:Zr(e,0,6),pace:0,mood:"paddling",wait:Zr(e,0,6),goal:null});return e}function Cu(e,t=Xn,n=13){for(let i=0;i<10;i++){let r=Zr(e,0,Math.PI*2),s=Zr(e,2,n),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Qy(o,a)&&Math.hypot(o-Xn.x,a-Xn.z)<24)return{x:o,z:a}}return{x:Xn.x,z:Xn.z}}var Ap=(e,t,n,i)=>(1-i)*(1-i)*e+2*i*(1-i)*t+i*i*n;function $y(e,t){let n=(e.n%2?-1:1)*Math.ceil(e.n/2)*1.9*(1-t);return{x:Ap(Xn.x+190,Xn.x-70,e.land.x,t)+n,y:Math.max(0,Ap(52,24,0,t)),z:Ap(Xn.z-270,Xn.z-170,e.land.z,t)+n*.6}}var e1=e=>{let t=Y(e.x,e.z);return t>0?{...e,y:Math.max(e.y,t+Math.min(9,1+t*.6))}:e};function Jy(e,t,n){t=e1(t);let i=t.x-e.x,r=t.z-e.z;Math.hypot(i,r)>.01&&(e.yaw=Math.atan2(-i,-r)),e.pace=Math.hypot(i,r)/n,Object.assign(e,t)}function jy(e,t){e.mode="going",e.t=0,e.heading=Zr(e,-.7,.7),e.rush=!!t;let n=e.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...e.ducks].sort((s,o)=>i(s)-i(o));e.heading=bt(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),n=e.ducks.map(s=>r.indexOf(s)*.4)}e.ducks.forEach((i,r)=>i.turn=n[r]*.3),e.wait=t?Zr(e,240,420):0;for(let i of e.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function yA(e,t,n,i){if(e.t+=n,e.mode==="away"){if(e.wait-=n,Ep(i)&&e.wait<=0){e.mode="coming",e.t=0;for(let r of e.ducks)r.land=Cu(e,Xn,8),Object.assign(r,e1($y(r,0)),{mood:"flying"})}return}if(e.mode==="coming"){let r=0;for(let s of e.ducks){let o=bt((e.t-s.n*.45)/mA);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):Jy(s,$y(s,o),n)}r===e.ducks.length&&(e.mode="here");return}if(e.mode==="going"){let r=0;for(let s of e.ducks){let o=Math.max(0,e.t-s.turn),a=(e.rush?6:3)*o+.42*o*o,l=e.heading+(s.n-2)*.03;o>=gA?r++:o>0&&Jy(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},n)}r===e.ducks.length&&(e.mode="away");return}if(!Ep(i))return jy(e,!1);for(let r of e.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return jy(e,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,u=r.z+l/c*4;r.goal=Qy(h,u)?{x:h,z:u}:Cu(e),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*n);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/n;continue}}if((r.wait-=n)>0)continue;let o=Ky(e);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?Zr(e,3,7):Zr(e,5,14),r.mood==="paddling"&&(r.goal=Cu(e,e.ducks[0]===r?Xn:{x:ye(e.ducks[0].x,Xn.x,.3),z:ye(e.ducks[0].z,Xn.z,.3)},9))}}function n1(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Tp;)yA(e,t,Tp,i),e.left-=Tp}var Cp=e=>e.mode==="away"?[]:e.ducks.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var vA=new Kt({vertexColors:!0,roughness:.8});function MA(e,t){let n=new xt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new he(i,3)),e}var Dn=(e,t,n,i,r,s,o)=>MA(new He(1,14,10),e).scale(r,s,o).translate(t,n,i),Rp=(e,t)=>{let n=new gt(an(t),vA);return e.add(n),n},Ip=(e,t,n,i)=>{let r=new vt;return r.position.set(t,n,i),e.add(r),r};function _A(e){let t=new vt,n=Ip(t,0,.03,0),i=e==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;Rp(n,[Dn(r,0,.045,.02,.105,.085,.2),Dn(s,0,.055,-.13,.088,.08,.085),Dn(i?7168597:6243881,0,.1,.04,.085,.045,.17),Dn(i?1645084:7032624,0,.075,.2,.05,.045,.06),Dn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=Ip(n,0,.1,-.17);Rp(a,[Dn(o,0,.07,-.005,.034,.085,.036),...i?[Dn(16052712,0,.012,0,.041,.012,.043)]:[],Dn(o,0,.155,-.02,.043,.042,.055),Dn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),Dn(986380,-.036,.166,-.04,.008,.009,.009),Dn(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(f=>{let p=Ip(n,f*.07,.1,-.03);return Rp(p,[Dn(r,f*.15,0,.02,.16,.012,.085),Dn(i?7827551:6572588,f*.34,0,.045,.13,.009,.058),Dn(3100584,f*.17,.004,.085,.07,.01,.02)]),p});t.scale.setScalar(1.2);let c=0,h=0,u=0,d=0;return t.pose=(f,p,x)=>{let g=Number(f.id.slice(-1)),m=1-Math.exp(-p*6),M=f.mood==="flying",v=M&&f.y<9&&f.falling;c+=p*(v?9:34),h+=((M||f.mood==="landing"?1:0)-h)*m,l.forEach((y,S)=>{let b=S?1:-1;y.visible=h>.03,y.scale.x=Math.max(.05,h),y.rotation.z=b*(v||f.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+g))*h}),u+=((f.mood==="dabbling"?1:0)-u)*m*.6,d+=((f.mood==="preening"?1:0)-d)*m,n.rotation.x=-1.35*u+(f.mood==="landing"?.45:v?.3:0)+.05*u*Math.sin(x*4+g),n.position.y=.03+(M?0:.012*Math.sin(x*1.7+g*1.3))-.02*u,a.rotation.x=M?-.95*h:f.pace>.2?-.1+.07*Math.sin(x*6+g):f.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function i1(e,t,n){let i=new Map,r=xn(40),s=Zo(e),o=null,a=[],l=0,c=null,h=null,u=()=>1,d=!1,f=s.add;return{start(p){p||(o=t1({hour:n()}))},update(p,x=performance.now()){p&&r.feed(p,x)},listen(p,x){c??=dc(p,"sounds/ducks.ogg",11),h=p,u=x},get stamp(){return l},flock:()=>o?Cp(o):[],draw(p,x,g){o&&(n1(o,g(),p,n()),r.feed(Cp(o),performance.now()-o.left*1e3));let m=new Set;a=r.list();let M=1/0,v={x:0,y:0,z:0};for(let b of a){m.add(b.id);let w=i.get(b.id);w||(w=_A(b.kind),w.position.set(b.x,b.y,b.z),w.rotation.y=b.yaw,i.set(b.id,w),e.add(w));let C=w.position.y;w.position.set(b.x,b.y,b.z);let _=Math.atan2(Math.sin(b.yaw-w.rotation.y),Math.cos(b.yaw-w.rotation.y));if(w.rotation.y+=bt(_,-1.2,1.2)*(1-Math.exp(-p*5)),w.pose({...b,falling:w.position.y<C-.002},p,x),b.mood==="landing"&&w.last!=="landing")for(let T of[1.1,2,3])f(b.x,b.z,T,1.4+T*.5);else b.mood!=="flying"&&b.pace>.3&&x-(w.wake||0)>.9&&(w.wake=x,f(w.position.x,w.position.z,.7,1.8));w.last=b.mood,M=Math.min(M,Math.hypot(w.position.x-t.x,w.position.z-t.z));for(let T of["x","y","z"])v[T]+=w.position[T]/a.length}for(let[b,w]of i)m.has(b)||(e.remove(w),w.traverse(C=>C.geometry?.dispose()),i.delete(b));s.draw(p);let y=a.filter(b=>b.mood==="flying").length>2&&v.y<3&&a.some(b=>b.mood!=="landing"&&b.y<1.5&&b.pace>2);y&&!d&&i.size&&h?.state==="running"&&a.every(b=>b.mood==="flying")&&pm(h,"sounds/ducks-away.ogg",t,v,.9*u(),14),d=a.length?y||d&&a.every(b=>b.mood==="flying"):!1;let S=a.length&&a.every(b=>b.mood!=="flying");c&&oo(c,t,S&&M<160?v:null,.55*u()),l=M<200?Math.floor(x*8):0}}}var hn={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},s1={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},$r=.25,kp=-.3,Dp=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Je=(e,t,n)=>t+(n-t)*Dp(e),wA=e=>e>=5&&e<8.5||e>=16.5&&e<20.5,o1=e=>e>=21||e<5,Ru=(e,t)=>Y(e,t)<-1.5;function a1({hour:e=12,seed:t=61}={}){let n={seed:t,left:0,hour:e,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return n.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],bA(n,e)}var zp=e=>e.kind==="minnows"?hn.minnows[e.n]:e.kind==="bass"?hn.weeds:e.kind==="catfish"?hn.log:hn[e.kind],ia=(e,t)=>Y(e,t),ra=(e,t,n,i=s1[e.kind].lift)=>Math.min(kp,ia(t,n)+i);function jr(e,t,n){for(let i=0;i<12;i++){let r=Je(e,0,Math.PI*2),s=n*Math.sqrt(Dp(e)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Ru(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var l1=e=>{let t=e.n?1:-1,{x:n,z:i,yaw:r}=hn.log;return{x:n+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function bA(e,t){e.hour=t,e.school={...jr(e,hn.bluegill,3),goal:null,wait:Je(e,4,12),mood:"feeding"},e.rises=[];for(let n of e.fish){let i=zp(n),r=n.kind==="bluegill"?jr(e,e.school,1.4):n.kind==="catfish"&&!o1(t)?l1(n):jr(e,i,n.kind==="minnows"?3:i.reach||4);Object.assign(n,r,{y:ra(n,r.x,r.z),vx:0,vy:0,vz:0,yaw:Je(e,0,6),pace:0,goal:null,wait:Je(e,2,14),scare:0,burst:0,kiss:0,hunt:Je(e,20,80),turn:Je(e,0,6),out:Je(e,.5,1.5),mood:"drifting"})}return e}function qn(e,t,n,i,r=1.6){let s=t.x-e.x,o=t.y-e.y,a=t.z-e.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(n,l/.7)/l,h=1-Math.exp(-i*r);e.vx+=(s*c-e.vx)*h,e.vy+=(o*c-e.vy)*h,e.vz+=(a*c-e.vz)*h;let u=e.x+e.vx*i,d=e.z+e.vz*i;Ru(u,d)||(e.vx*=-.3,e.vz*=-.3,u=e.x,d=e.z,e.goal=null);let f={x:e.x,y:e.y,z:e.z};return e.x=u,e.z=d,e.y=bt(e.y+e.vy*i,ia(u,d)+.12,e.kiss?-.06:kp),e.pace=Math.hypot(e.x-f.x,e.y-f.y,e.z-f.z)/i,Math.hypot(e.vx,e.vz)>.06&&(e.yaw=Math.atan2(-e.vx,-e.vz)),l}function Pp(e,t,n){let i=t.x-n.x,r=t.z-n.z,s=(n.vx||0)*r-(n.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*bt(((n.pace||0)-1)/2)+Je(e,-.35,.35),a=Je(e,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(Ru(c,h)){t.goal={x:c,z:h,y:ye(t.y,ra(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=Je(e,7,16)}var r1=4;function SA(e,t,n,i){e.clock+=n,e.rises=e.rises.filter(c=>e.clock-c.at<20);let r=wA(i),s=o1(i),o=e.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>r1&&Math.hypot(c.x-e.school.x,c.z-e.school.z)<14),l=e.school;if(l.wait-=n,a&&!s){let c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h)||1;l.goal={x:a.x+c/u*2.3,z:a.z+h/u*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:jr(e,hn.bluegill,hn.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,u=Math.hypot(c,h);if(u<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:Je(e,8,26),mood:"feeding"});else{let d=Math.min(u,(l.mood==="curious"?.85:.32)*n),f=l.x+c/u*d,p=l.z+h/u*d;Ru(f,p)?Object.assign(l,{x:f,z:p}):l.goal=null}}for(let c of e.fish){let h=s1[c.kind];c.burst=Math.max(0,(c.burst||0)-n);let u=null;for(let d of t){let f=Math.hypot(d.x-c.x,d.y-c.y,d.z-c.z),p=(d.rest>r1?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,d.pace)+.13*Math.min(8,d.pace)**2+(c.kind==="minnows"?.8:0);f<p&&(!u||f-p<u.margin)&&(u={...d,margin:f-p})}if(u&&c.mood!=="darting"&&(Pp(e,c,u),c.kind==="bluegill"))for(let d of e.fish)d.kind==="bluegill"&&d.mood!=="darting"&&Math.hypot(d.x-c.x,d.z-c.z)<1.6&&Pp(e,d,u);if(c.mood==="darting"){(!c.goal||qn(c,c.goal,h.dash,n,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){qn(c,{x:c.x,z:c.z,y:ra(c,c.x,c.z)},h.cruise,n),(c.scare-=n)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=n,c.kind==="bluegill"){if(c.turn+=n*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(qn(c,{x:c.x,z:c.z,y:0},.9,n,3)<.12||(c.kiss-=n)<=0)&&(c.y>-.2&&e.rises.push({id:++e.rose,x:c.x,z:c.z,at:e.clock}),Object.assign(c,{kiss:0,wait:Je(e,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&Dp(e)<.005){c.kiss=9;continue}let d=c.out*(s?.7:1),f=l.x+Math.sin(c.turn)*d,p=l.z+Math.cos(c.turn)*d,x=l.y===null?ra(c,f,p,s?.5:h.lift+.35*Math.sin(c.n*2.4)):bt(l.y+.4*Math.sin(c.n*2.4),ia(f,p)+.3,kp),g=qn(c,{x:f,z:p,y:x},l.mood==="curious"?1.3:h.cruise,n);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&g<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let d=jr(e,zp(c),zp(c).reach);c.goal={...d,y:ra(c,d.x,d.z,Je(e,.6,1.9))}}c.goal&&qn(c,c.goal,h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:Je(e,2,9)}),c.goal||qn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=n*(r?1:s?0:.35);let d=o.map(f=>({m:f,far:Math.hypot(f.x-c.x,f.z-c.z)})).sort((f,p)=>f.far-p.far)[0];if(c.mood==="stalking"){let f=qn(c,d.m,.6,n);f<2.6?c.mood="lunging":f>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:Je(e,60,120)})}else if(c.mood==="lunging")qn(c,d.m,h.dash,n,8)<1.1&&(Pp(e,d.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:Je(e,90,200)}));else if(c.hunt<=0&&d.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let f=jr(e,hn.weeds,hn.weeds.reach);c.goal={...f,y:ra(c,f.x,f.z)}}c.goal&&qn(c,c.goal,h.cruise,n)<.4&&Object.assign(c,{goal:null,wait:Je(e,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||qn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n)}}else if(c.kind==="catfish"&&!s){let f=l1(c),p=qn(c,{...f,y:ia(f.x,f.z)+.2},h.cruise*1.4,n);c.mood=p<.5?"resting":"going home",p<.5&&(c.yaw=hn.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let f=c.kind==="carp"?jr(e,hn.carp,hn.carp.reach):jr(e,{x:0,z:-37},13);c.goal=f}c.goal?qn(c,{...c.goal,y:ia(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?Je(e,8,22):Je(e,2,7)}):qn(c,{x:c.x,z:c.z,y:ia(c.x,c.z)+h.lift},h.cruise,n),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function c1(e,t,n,i=e.hour){for(e.hour=i,e.left=Math.min(10,e.left+Math.max(0,n));e.left>=$r;){let r=[],s=new Set;for(let o of t){if(Y(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=e.seen.get(o.id);l||e.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/$r-l.pace)*(1-Math.exp(-$r/.25)),l.rest=l.pace<.35?l.rest+$r:0,Object.assign(l,{vx:(o.x-l.x)/$r,vz:(o.z-l.z)/$r,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of e.seen.keys())s.has(o)||e.seen.delete(o);SA(e,r,$r,i),e.left-=$r}}var Jr=e=>Math.round(e*100)/100,h1=e=>({fish:e.fish.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:n,x:Jr(i),y:Jr(r),z:Jr(s),yaw:Jr(o),pace:Jr(a),mood:l,...c>0&&{burst:Jr(c)}})),rises:e.rises.map(({id:t,x:n,z:i})=>({id:t,x:Jr(n),z:Jr(i)}))});var Pl=`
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
`,u1=`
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
`;function f1(e,t=0){let n=Ef(e,t),i=(e.day+n/24)*2.4,r=.8+.2*Math.cos(i),s=ie(3,6.3,n)*(1-ie(6.6,9.8,n)),o=ie(15.9,18.2,n),a=1-ie(3,6.3,n),l=r*(s+.47*a+o*(.72-.25*ie(19,23,n))),c=((e.day-1)*18e6+e.hour*18e6/24)/72e4;return{density:l,wind:c-Math.floor(c)}}function d1(e=Y){let t=new Uint8Array(16384),n,i;function r(o,a,l,c){for(let h=l;h<c;h++)for(let u=o;u<a;u++)t[(h&127)*128+(u&127)]=Math.round(Math.max(0,Math.min(510,e(u*16,h*16)))*.5)}function s(o,a){let l=Math.floor(o/16)-64,c=Math.floor(a/16)-64;if(l===n&&c===i)return!1;if(n===void 0||Math.abs(l-n)>=128||Math.abs(c-i)>=128)r(l,l+128,c,c+128);else{l<n&&r(l,n,c,c+128),l>n&&r(n+128,l+128,c,c+128);let h=Math.max(n,l),u=Math.min(n,l)+128;c<i&&r(h,u,c,i),c>i&&r(h,u,i+128,c+128)}return n=l,i=c,!0}return{data:t,move:s}}var fr=512,zl=new Uint8Array(fr*fr*4);for(let e=0;e<fr;e++)for(let t=0;t<fr;t++){let n=(e*fr+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/fr,o=e*r/fr,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,u=s-a,d=o-l;i+=((wt(a,l)*(1-u)+wt(c,l)*u)*(1-d)+(wt(a,h)*(1-u)+wt(c,h)*u)*d)*Math.pow(4/r,.72)}zl[n]=Math.min(255,i*123),zl[n+1]=wt(t,e)*255,zl[n+2]=wt(t+122,e+56)*255,zl[n+3]=255}var Gs=new wi(zl,fr,fr);Gs.wrapS=Gs.wrapT=vs;Gs.magFilter=tn;Gs.minFilter=dl;Gs.generateMipmaps=!0;Gs.needsUpdate=!0;var p1=d1(),sa=new wi(p1.data,128,128,Oo);sa.wrapS=sa.wrapT=vs;sa.magFilter=sa.minFilter=tn;function m1(e,t,n,i){let{density:r,wind:s}=f1(e,t);Bt.weather.value.set(r,s);let o=n?1-Bt.night.value:0;Bt.ridgeStrength.value=o,n&&p1.move(i.x,i.z)&&(sa.needsUpdate=!0)}var Bt={weather:{value:new Ot},ridges:{value:sa},ridgeStrength:{value:0},grain:{value:Gs},detailedFirs:{value:0},canopyMap:{value:null},canopyCenter:{value:new Ot},time:{value:0},sun:{value:new O(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Ot},cloudDrift:{value:0},night:{value:0},moon:{value:new O(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new pe(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new pe(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new O(0,0,-1))}},Wi=`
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
${u1}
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
`,g1=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function kl(e,t=g1){return new Oe({uniforms:Bt,vertexShader:t,fragmentShader:Wi+`varying vec3 wp;
`+e,side:Te})}var Lp=kl(`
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
`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");Lp.depthWrite=!1;var Hs=kl(`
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
}`,Pl+`attribute float cover;varying vec3 wp,norm;varying float forest,shadow;
  void main(){
    wp=position;norm=normal;forest=cover;shadow=sunBehindRidge(wp);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`),Pu=kl(`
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
`,g1.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)"));Pu.transparent=!0;Pu.forceSinglePass=!0;var Up=kl(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),x1=kl(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var se=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],yn=(e,t,n)=>e.map((i,r)=>ye(i,t[r],bt(n)));function Ws(){let e=[],t=[],n=[],i=(r,s)=>(e.push(...r),t.push(...s),e.length/3-1);return{point:i,index:n,loft(r,s,o=30,a=18){let l=d=>{let f=1;for(;f<r.length-1&&r[f][0]<d;)f++;let p=r[Math.max(0,f-2)],x=r[f-1],g=r[f],m=r[Math.min(r.length-1,f+1)],M=(d-x[0])/(g[0]-x[0]);return[1,2,3].map(v=>Math.max(.002,.5*(2*x[v]+(g[v]-p[v])*M+(2*p[v]-5*x[v]+4*g[v]-m[v])*M*M+(3*x[v]-p[v]-3*g[v]+m[v])*M*M*M)))},c=r[0][0],h=r.at(-1)[0],u=e.length/3;for(let d=0;d<=o;d++){let f=ye(c,h,d/o),[p,x,g]=l(f);for(let m=0;m<a;m++){let M=m/a*Math.PI*2,v=Math.sin(M);i([Math.cos(M)*p,v*(v>0?x:g),f],s(v,f))}}for(let d=0;d<o;d++)for(let f=0;f<a;f++){let p=u+d*a+f,x=u+d*a+(f+1)%a;n.push(p,p+a,x,x,p+a,x+a)}for(let[d,f]of[[0,1],[o,0]]){let p=d?h:c,x=i([0,0,p],s(0,p)),g=u+d*a;for(let m=0;m<a;m++)n.push(x,g+(f?m:(m+1)%a),g+(f?(m+1)%a:m))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)n.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,u,d]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let f=Array.from({length:10},(p,x)=>i([c*(r+u),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],d));for(let p=1;p<9;p++)n.push(f[0],f[p],f[p+1])}return this},done(){let r=new re;return r.setAttribute("position",new Lt(e,3)),r.setAttribute("tone",new Lt(t,3)),r.setIndex(n),r.computeVertexNormals(),r}}}var Ei=(e,t,n,i)=>{for(let r of[-1,1])e.fin(t.map(([s,o,a])=>[r*s,o,a]),n,i)},y1={bluegill(){let e=se(4148528),t=se(8227410),n=se(14719548),i=se(12171658),r=se(5003834),s=se(1054780),o=se(5211816),a=se(6056517),l=se(3753262),c=Ws().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,u)=>{let d=h>0?yn(t,e,h*1.5):yn(t,u<-.05?n:i,-h*2.2);return u>-.18&&h>-.55&&(d=yn(d,r,.75*bt(Math.sin(u*58)*2-.6))),u<-.26&&h<.05&&(d=yn(d,o,.55*bt(1-Math.abs(h+.35)*3))),d},44,22);return Ei(c,Array.from({length:12},(h,u)=>[.089,.035+.036*Math.sin(u/12*Math.PI*2),-.2+.028*Math.cos(u/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),Ei(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),Ei(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],n,a),c.eye(.052,.035,-.385,.03,se(13212234)).done()},bass(){let e=se(3360043),t=se(8360281),n=se(15132367),i=se(1845016),r=se(5596735),s=se(3556652),o=Ws().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?yn(t,e,a*1.7):yn(t,n,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return yn(c,i,bt((h-Math.abs(a-.08))*9)*.85)},48,22);return Ei(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),Ei(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),Ei(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,n),o.eye(.056,.025,-.4,.017,se(12160314)).done()},carp(){let e=se(5917222),t=se(11569726),n=se(14862468),i=se(8150826),r=se(9067056),s=se(5913122),o=Ws().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?yn(t,e,a*1.3):yn(t,n,-a*1.8);return l>-.27?yn(c,i,.5*bt(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),Ei(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),Ei(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),Ei(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],n,e),o.eye(.058,.03,-.4,.013,se(14070876)).done()},catfish(){let e=se(3093304),t=se(6054495),n=se(13617851),i=se(4080454),r=Ws().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>yn(s>-.1?yn(t,e,s*1.6+.2):yn(t,n,(-s-.1)*2.2),e,.35*bt(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),Ei(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])Ei(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],e);return r.eye(.085,.045,-.41,.009,se(9210486)).done()},minnows(){let e=se(4872780),t=se(14871526),n=se(4608604),i=Ws().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?e:Math.abs(r-.2)<.16?n:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],e,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],e),i.eye(.036,.018,-.41,.019,t).done()}},v1={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},Fp={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},Ln=(e,t)=>wt(e*7.13+t*31.7,e*1.91-t*11.3);function TA(){let e=Ws(),t=se(2375722),n=se(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*Ln(o,1),h=.02+.008*(o%2),u=null;for(let d=0;d<=7;d++){let f=d/7,p=Math.sin(a)*(.05+l*f*f*2),x=Math.cos(a)*(.05+l*f*f*2),g=h*Math.sin(Math.PI*(.18+.8*f)),m=yn(t,n,f),M=[-1,1].map(v=>e.point([p+v*g*Math.cos(a),f*c,x-v*g*Math.sin(a)],m));u&&e.index.push(u[0],u[1],M[0],M[0],u[1],M[1]),u=M}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=Ln(o,2)*Math.PI*2,c=Math.sqrt(Ln(o,3)),h=a?hn.weeds.x+Math.sin(l)*c*7:ye(-34,32,Ln(o,4)),u=a?hn.weeds.z+Math.cos(l)*c*6:ye(-44,-19,Ln(o,5)),d=-Y(h,u);d<1.6||!a&&Ln(Math.floor(h/4),Math.floor(u/4))<.62||i.push({x:h,z:u,y:-d-.04,tall:Math.min(d-.5,.7+2.1*Ln(o,6)),turn:l*3})}let r=new on(e.done(),x1,i.length),s=new le;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function AA(){let{x:e,z:t,yaw:n,length:i}=hn.log,r=Ws(),s=se(3813158),o=se(9074780),a=se(5465658),l=(u,d)=>yn(yn(s,o,.5+.5*Math.sin(d*9+Math.round(u*6)*2.1)),a,u*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(u,d)=>l(u,d*7),36,16);for(let[u,d,f,p]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let g=x*2.1;r.fin([[d*p,f,u+.03],[.012*Math.cos(g),.03+.012*Math.sin(g),u],[.012*Math.cos(g+2.1),.03+.012*Math.sin(g+2.1),u+.012]],o,s)}let c=new gt(r.done(),Up),h=u=>Y(e+Math.sin(n)*u*i*.5,t+Math.cos(n)*u*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),n,0),c.position.set(e,(h(1)+h(-1))/2+.42,t),c}function M1(e,t,n){let i=xn(8),r=Zo(e),s=new vt,o=new Set,a=new Map,l=new le,c={},h=null,u=[],d=!0,f=0;s.visible=!1,e.add(s);function p(){for(let v of Object.keys(y1)){let y=y1[v](),S=new on(y,Up,Fp[v]);S.instanceMatrix.setUsage(ru),y.setAttribute("swim",new Fr(new Float32Array(Fp[v]*2),2).setUsage(ru)),S.frustumCulled=!1,c[v]=S,s.add(S)}let M=TA();M.frustumCulled=!1,s.add(M,AA()),s.traverse(v=>v.layers.set(1))}let x=Array.from({length:Fp.minnows},(M,v)=>({school:"minnows-"+v%2,a:Ln(v,1)*Math.PI*2,r:.25+1.15*Math.sqrt(Ln(v,2)),h:Ln(v,3)*2-1,k:1.6+1.8*Ln(v,4),phase:Ln(v,5)*9,x:null,y:0,z:0,yaw:0}));function g(M,v,y,S,b,w,C,_,T,A){l.position.set(y,S,b),l.rotation.set(C,w,0,"YXZ"),l.scale.setScalar(_),l.updateMatrix(),c[M].setMatrixAt(v,l.matrix),c[M].geometry.attributes.swim.setXY(v,T,A)}let m=(M,v)=>Math.atan2(Math.sin(v-M),Math.cos(v-M));return{start(M){M||(h=a1({hour:n()}))},update(M,v=performance.now()){M&&(i.feed(M.fish,v),u=M.rises)},get stamp(){return f},draw(M,v,y=[]){if(h){c1(h,[{id:"you",x:t.x,y:t.y,z:t.z},...y.map(C=>({...C,y:0,dog:!0}))],M,n());let w=h1(h);i.feed(w.fish,performance.now()-h.left*1e3),u=w.rises}for(let w of u)if(!o.has(w.id)&&(o.add(w.id),!d&&!t.under))for(let C of[.6,1.3])r.add(w.x,w.z,C,1.6+C);if((u.length||h)&&(d=!1),r.draw(M),s.visible=!!t.under,f=t.under?Math.floor(v*20):0,!t.under)return;c.bass||p();let S=i.list(),b={};for(let w of S){if(w.kind==="minnows"){b[w.id]=w;continue}let C=Number(w.id.split("-")[1]),_=a.get(w.id);_||a.set(w.id,_={yaw:w.yaw,pitch:0,phase:C*1.7,y:w.y,amp:0});let T=1-Math.exp(-M*5),A=M?(w.y-_.y)/M:0;_.y=w.y,_.yaw+=m(_.yaw,w.yaw)*T;let z=w.mood==="rooting"?-.5+.12*Math.sin(v*1.3+C*2):w.mood==="rising"?.8:bt(Math.atan2(A,Math.max(.3,w.pace)),-.6,.6);_.pitch+=(z-_.pitch)*T*.6;let R=v1[w.kind]*(.9+.2*Ln(C,8));_.phase+=M*(1.6+w.pace*4.2/Math.sqrt(R)),_.amp+=(.022+.075*bt(w.pace/1.6)-_.amp)*T,g(w.kind,C,w.x,w.y+.015*Math.sin(v*1.1+C),w.z,_.yaw,_.pitch,R,_.phase,_.amp)}x.forEach((w,C)=>{let _=b[w.school];if(!_)return;let T=_.burst>0?1+1.3*bt(_.burst/2.5):1,A=w.a+v*.16,z=w.r*T,R=_.x+Math.sin(A)*z+.12*Math.sin(v*.9+w.phase),U=_.z+Math.cos(A)*z+.12*Math.cos(v*.8+w.phase),k=bt(_.y+w.h*.42*T+.06*Math.sin(v+w.phase),Y(R,U)+.12,-.1);(w.x===null||Math.hypot(w.x-R,w.z-U)>12)&&Object.assign(w,{x:R,y:k,z:U,yaw:_.yaw});let F=1-Math.exp(-M*w.k*(_.burst>0?2.4:1)),N=(R-w.x)*F,D=(U-w.z)*F;w.x+=N,w.y+=(k-w.y)*F,w.z+=D;let q=M?Math.hypot(N,D)/M:0,V=q>.55?Math.atan2(-N,-D):_.yaw+.35*Math.sin(w.phase+v*.3);w.yaw+=m(w.yaw,V)*(1-Math.exp(-M*6)),w.phase+=M*2*bt(q,0,3),g("minnows",C,w.x,w.y,w.z,w.yaw,0,v1.minnows*(.8+.4*Ln(C,7)),v*9+w.phase*5,.05+.05*bt(q))});for(let w of Object.values(c))w.instanceMatrix.needsUpdate=!0,w.geometry.attributes.swim.needsUpdate=!0}}}var EA=({song:e,sound:t,away:n,far:i})=>!!e&&t&&!n&&i<ip;function CA(){let e=new vt,t=[],n=(o,a,l,c,h,u={})=>{let d=new Kt({color:a,roughness:.75,...u}),f=new gt(o,d);return t.push(d),f.position.set(l,c,h),e.add(f),f};n(new ee(.29,.34,.52,14),4863526,0,.2,0),n(new ee(.285,.285,.012,14),11898206,0,.466,0),n(new ee(.15,.15,.014,14),10516296,0,.467,0);let i=.6;n(new Ve(.5,.25,.13),10238762,0,i,0),n(new Ve(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=n(new ee(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=n(new ee(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=n(new Ve(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])n(new Ve(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])n(new Ve(.018,.075,.03),2763308,o,i+.155,0);n(new Ve(.418,.02,.034),2763308,0,i+.195,0);let s=n(new ee(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:e,dial:r}}function RA(e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle="#ffdca6",n.font="bold 50px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u266A",32,34);let i=new Pn(t);return[0,1,2].map(()=>{let r=new mn(new Bi({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,e.add(r),r})}var IA=({protocol:e,hostname:t,host:n,port:i})=>e+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):n);function _1(e,t,{pieces:n,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=CA(),u=RA(c);c.visible=!1,e.add(c);let d=null,f={now:null,next:[]},p=0,x=null,g=!1,m=-1,M=null,v=!1,y=0,S=0,b=()=>f.now,w=IA(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},_=z=>g&&x.contentWindow.postMessage(z,w);function T({id:z}){M=z;let R=()=>M&&b()?.id===M&&_({play:{id:M,video:b().video,since:p},volume:0});if(x)return R();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=w+"/player.html",window.addEventListener("message",({source:U,origin:k,data:F})=>{if(!(U!==x.contentWindow||k!==w||!F?.radio))if(F.open)g=!0,R();else{if(!M||F.id!==M)return;F.state===0?o(M):F.error&&a(C[F.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function A(){M=null,_({stop:!0})}return{near:()=>Qx(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return b()},get next(){return f.next},get stamp(){return S},get away(){return v},tune(z){v=!z},update(z){z&&(z.now?.id!==f.now?.id&&(p=Date.now()-(z.now?.played||0)),f=z)},draw(z,R,U){d=Al(n()),c.visible=!!d;let k=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,F=!!d&&!!b();if(d&&(c.position.set(d.x,d.y,d.z),c.rotation.y=.85),h.material.emissiveIntensity+=((F?1.5+.3*Math.sin(R*5):0)-h.material.emissiveIntensity)*Math.min(1,z*5),u.forEach((V,$)=>{let it=(R*.24+$/3)%1;V.visible=F,V.position.set(.16*Math.sin(it*5+$*2),.95+it*.75,.1),V.material.opacity=.8*Math.sin(it*Math.PI)}),S=F&&k<60?Math.floor(R*10):0,Date.now()-y<200)return;y=Date.now();let N=EA({song:b(),sound:U,away:v,far:k});N&&M!==b().id?T(b()):!N&&M&&A();let D=N?Math.min(100,Math.round(75*l()*ty(k)*(t.under?.15:1))):-1;N&&D!==m&&_({volume:D}),m=g?D:-1,i.hidden=!N;let q=F?`${$o(b())} \xB7 from ${b().by}${b().words?" \xB7 \u201C"+b().words+"\u201D":""}`:"";s.textContent!==q&&(s.textContent=q)}}}var w1=({what:e,title:t,by:n,from:i,note:r})=>`${e}: \u201C${t}\u201D by ${n} (${i})${r?", "+r:""}`;function zu(e,t,{gain:n=1,side:i=0}={}){if(!(n>.001)||e.state!=="running")return;let r=e.currentTime,s=e.createGain(),o=e.createStereoPanner();s.gain.value=n,o.pan.value=i,s.connect(o).connect(e.destination);let a=(x,g,m,M)=>{let v=e.createOscillator(),y=e.createGain();v.type="triangle",v.frequency.setValueAtTime(g,x),v.frequency.exponentialRampToValueAtTime(g*.55,x+m),y.gain.setValueAtTime(M,x),y.gain.exponentialRampToValueAtTime(1e-4,x+m),v.connect(y).connect(s),v.start(x),v.stop(x+m)},l=t?.55:.3,c=Math.ceil(e.sampleRate*l),h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let x=0,g=0;x<c;x++)x<g||(u[x]=.5+Math.random()*.5,g=x+e.sampleRate/(42+50*(x/c)+Math.random()*22));let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain();d.buffer=h,f.type="bandpass",f.frequency.value=720,f.Q.value=5,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(.9,r+.05),p.gain.linearRampToValueAtTime(0,r+l),d.connect(f).connect(p).connect(s),d.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function Kr(e,t){if(!e)return 0;let n=e-t;return n>=6*6e4?1:n>0?.3+.7*n/(6*6e4):n>-72e4?.12*(1+n/72e4):0}function oa(e,t){let n=Kr(e,t);if(n<=0)return 0;let i=e-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*n}var Qr=e=>e.filter(t=>t.kind==="fire");function aa(e,t,n,i=2.4){let r=null,s=i;for(let o of Qr(e)){let a=Math.hypot(o.x-t,o.z-n);a<=s&&(s=a,r=o)}return r}function b1(e,t,n){let i=e.get(t)||0;return i<=n?(e.set(t,n+27e5),Kr(i,n)>0?"You blow on the embers and the fire catches":"You light the fire"):i-n>72e5-5*6e4?"The fire has all the wood it needs":(e.set(t,Math.min(n+72e5,i+18e5)),"You add wood to the fire")}var PA=10*6e4;var Np=(e,t)=>{let n=(e||0)-t;return n<=0?0:n>6e4?1:.35+.65*(n/6e4)};function S1(e,t,n,i,r){if(t==="off"||t&&t===e.light&&t==="flashlight"){let s=e.light;return e.light=e.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(e.swimming||e.under)return"Not in the water";let s=aa(n,e.x,e.z);return!s||Kr(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(e.light="torch",e.lightUntil=r+PA,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(e.light="flashlight",e.lightUntil=null,"Flashlight on")}function T1(e,t){if(e.light!=="torch")return"";let n=e.swimming||e.under;return!n&&Np(e.lightUntil,t)>0?"":(e.light=e.lightUntil=null,n?"The water put your torch out":"Your torch burned out")}var ku=({x:e,y:t,z:n,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,l=Number.isFinite(r)?.7:.45*s;return{x:e-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-l,z:n-.5*Math.cos(a)-.4*Math.sin(a)}};var zA=new Kt({color:2304043,roughness:.5,metalness:.4}),kA=new Ce({color:16774098}),DA=new ee(.024,.032,.2,10),LA=new lr(.03,12);function A1(e){let t=new Map,n=new cl(16773590,0,48,.34,.55,1.1),i=new O;e.add(n,n.target);let r="";return{get stamp(){return r},draw(s,o,a=0,l=0){let c=s.filter(d=>d.light==="flashlight");for(let[d,f]of t)c.some(p=>p.id===d)||(e.remove(f),t.delete(d));let h=Math.max(Bt.night.value,Bt.dusk.value*.8,.08);c.sort((d,f)=>Math.hypot(d.x-o.x,d.z-o.z)-Math.hypot(f.x-o.x,f.z-o.z)),c.forEach(d=>{if(!t.has(d.id)){let x=new vt,g=new gt(DA,zA),m=new gt(LA,kA);g.rotation.x=Math.PI/2,m.position.z=-.101,m.rotation.y=Math.PI,x.add(g,m),x.rotation.order="YXZ",e.add(x),t.set(d.id,x)}let f=t.get(d.id),p=ku(d,1.3);f.position.set(p.x,p.y,p.z),f.rotation.set(d.look||0,Number.isFinite(d.sit)?d.sit:d.yaw,0)});let u=1;for(let d of[0,1]){let f=c[d];if(!f){Bt.beams.value[d].set(0,-999,0,0);continue}let p=t.get(f.id);i.set(0,0,-1).applyEuler(p.rotation);let x=f.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(l*23)*Math.sin(l*7.3)>.25?1:Math.sin(l*3.1))):1;d||(u=x),Bt.beams.value[d].set(p.position.x,p.position.y,p.position.z,h*x),Bt.beamsTo.value[d].copy(i),d||(n.position.copy(p.position),n.target.position.copy(p.position).addScaledVector(i,5))}n.intensity=c.length?22*h*u:0,r=(a>0&&c.length?Math.floor(l*30):"")+c.map(d=>[d.id,d.x.toFixed(2),d.z.toFixed(2),d.yaw.toFixed(3),(d.look||0).toFixed(3)].join()).join(";")}}}var UA=5,FA=e=>e*.6,NA=e=>Af(e)==="new moon"&&(e.hour>=20||e.hour<4.7),OA=4,BA=14,VA=4.6,Op=5.4,GA=3.2,HA=8.2,WA=3.4,E1=1.3,XA=25,qA=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Yn=(e,t,n)=>t+(n-t)*qA(e),P1=({seed:e=31}={})=>({seed:e,left:0,list:[],next:0,wait:8,caught:[],times:0,sparing:new Map});function Bp(e,t){if(e.light!=="flashlight")return!1;let n=t.x-e.x,i=t.z-e.z,r=Math.hypot(n,i);return r>36?!1:r<.6?!0:(-n*Math.sin(e.yaw)-i*Math.cos(e.yaw))/r>.955&&Math.abs((e.look||0)-Math.atan2((t.y??0)+.6-(e.y??0)-1.3,r))<.42}var C1=(e,t)=>e.some(n=>{let i=t.x-n.x,r=t.z-n.z,s=Math.hypot(i,r)||1;return s<40&&(-i*Math.sin(n.yaw)-r*Math.cos(n.yaw))/s>.35});function Vp(e,t){if(t.gentle)return 0;let n=9;for(let i of e)i.eyes==="yellow"&&(n=Math.min(n,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-n)/3))}var z1=(e,t,n)=>t.light==="torch"?3e3*n*Vp(e,t):0,la=5,YA=2.5;function k1(e){return e.cooties=Math.min(la,(e.cooties||0)+1),e.washed=0,e.cooties>=la}function D1(e,t,n){return e.cooties?n?(e.washed=(e.washed||0)+t,e.washed<YA?"":(e.cooties=e.washed=0,"All clean. No more cooties")):(e.washed=0,e.thirst=Math.max(0,e.thirst-.07*e.cooties*t),e.hunger=Math.max(0,e.hunger-.07*e.cooties*t),""):""}var ca=(e,t,n=0)=>e.find(i=>Math.hypot(t.x-i.x,t.z-i.z)<i.r+n),Gp=(e,t,n)=>Y(t,n)>.8&&!Ls(e.pieces,t,n);function ZA(e,t,n){for(let i=0;i<12;i++){let r=Yn(e,0,Math.PI*2),s=Yn(e,21,33),o={x:t.x+Math.sin(r)*s,z:t.z+Math.cos(r)*s};if(!Gp(e,o.x,o.z)||ca(n,o,2))continue;let a=e.next++;e.list.push({id:"oogle-"+a,n:a,...o,yaw:0,pace:0,held:0,mood:"creeping",after:t.id,turn:r,size:Yn(e,.75,1.35),eyes:a%3===1?"red":"yellow",goal:null,stay:0,seen:0,fuse:null,rest:Yn(e,4,9)});return}}function $A(e,t,n,i){let[r,s]=t.eyes==="yellow"&&n.light==="flashlight"?[5,9]:[6.5,13],o=null;for(let a=0;a<8;a++){let l=Math.atan2(t.x-n.x,t.z-n.z)+Yn(e,-1.5,1.5),c=Yn(e,r,s),h={x:n.x+Math.sin(l)*c,z:n.z+Math.cos(l)*c,tree:!1},u=ca(i,h,.9);if(u){let f=h.x-u.x,p=h.z-u.z,x=Math.hypot(f,p)||1,g=u.r+Yn(e,.9,3);h={x:u.x+f/x*g,z:u.z+p/x*g,tree:!1}}let[d]=Wo(h.x,h.z,3).sort((f,p)=>Math.hypot(f.x-h.x,f.z-h.z)-Math.hypot(p.x-h.x,p.z-h.z));if(d){let f=Math.atan2(d.x-n.x,d.z-n.z),p=d.radius+.55;h={x:d.x+Math.sin(f)*p,z:d.z+Math.cos(f)*p,tree:!0}}if(!(!Gp(e,h.x,h.z)||ca(i,h,.5))&&(o=h,h.tree))break}return o}var JA=(e,t,n)=>!t.light&&!t.gentle&&Y(t.x,t.z)>.1&&!ca(n,t)&&!Ls(e.pieces,t.x,t.z);function R1(e,t,n,i){e.caught.push({n:++e.times,who:n.id,how:i,eyes:t.eyes,at:e.clock}),e.sparing.set(n.id,e.clock+XA);for(let r of e.list)if(Math.hypot(r.x-n.x,r.z-n.z)<14){let s=Math.atan2(r.x-n.x,r.z-n.z)+Yn(e,-.5,.5);Object.assign(r,{goal:{x:r.x+Math.sin(s)*14,z:r.z+Math.cos(s)*14},mood:"fleeing",stay:3.2,fuse:null,rest:Yn(e,6,16)})}}function jA(e,t,n,i){if(e.wait-=i,e.clock=(e.clock||0)+i,e.caught=e.caught.filter(r=>e.clock-r.at<6),e.list=e.list.filter(r=>{let s=t.find(o=>o.id===r.after);return s&&Math.hypot(s.x-r.x,s.z-r.z)<60}),e.wait<=0&&e.list.length<BA){e.wait=Yn(e,9,22);let[r]=t.map(s=>({p:s,n:e.list.filter(o=>Math.hypot(o.x-s.x,o.z-s.z)<40).length})).filter(s=>s.n<OA).sort((s,o)=>s.n-o.n);r&&ZA(e,r.p,n)}for(let r of e.list){let s=t.filter(p=>!p.gentle&&Math.hypot(p.x-r.x,p.z-r.z)<30),o=(s.length?s:t).reduce((p,x)=>Math.hypot(x.x-r.x,x.z-r.z)<Math.hypot(p.x-r.x,p.z-r.z)?x:p),a=Math.hypot(o.x-r.x,o.z-r.z);r.after=o.id,r.pace=0,r.rest-=i,r.yaw=Math.atan2(r.x-o.x,r.z-o.z);let l=ca(n,r,.4);if(l){let p=r.x-l.x,x=r.z-l.z,g=Math.hypot(p,x)||1;Dl(e,r,{x:l.x+(p||1)/g*(l.r+2),z:l.z+x/g*(l.r+2)},WA,i),Object.assign(r,{mood:"shrinking",goal:null,fuse:null});continue}if(t.some(p=>Bp(p,{...r,y:Y(r.x,r.z)}))&&(r.held=.5),r.held>0){r.held-=i,Object.assign(r,{mood:"frozen",goal:null,stay:0,fuse:null});continue}if(r.mood==="fleeing"){if(r.stay-=i,r.stay>0&&Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.5){Dl(e,r,r.goal,Op,i,n);continue}Object.assign(r,{mood:"creeping",goal:null})}let c=C1(t,r),h=r.rest<=0&&!o.gentle&&!((e.sparing.get(o.id)||0)>e.clock),u=h&&JA(e,o,n),d=h&&!u&&r.eyes==="yellow"&&o.light==="flashlight"&&!C1([o],r);if(u||d){if(a<E1){R1(e,r,o,u?"pounce":"snatch");continue}if(a>7.5&&r.fuse===null){Dl(e,r,o,Op,i,n),r.mood="running";continue}if(r.fuse??=Yn(e,1,2.4),r.fuse-=i,r.fuse>0){r.mood="crouching";continue}if(Dl(e,r,o,HA,i,n),r.mood="pouncing",Math.hypot(o.x-r.x,o.z-r.z)<E1){R1(e,r,o,u?"pounce":"snatch");continue}r.fuse<-3&&Object.assign(r,{fuse:null,rest:Yn(e,4,8),goal:null});continue}if(r.fuse=null,r.seen=c?r.seen+i:0,r.goal||Object.assign(r,{goal:$A(e,r,o,n),stay:Yn(e,2,6)}),!r.goal){r.mood="staring";continue}if(Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.4){let p=r.x,x=r.z;Dl(e,r,r.goal,a>24?GA:r.eyes==="red"&&!c?Op:VA,i,n),r.mood="darting",Math.hypot(r.x-p,r.z-x)<.1&&(r.stay-=i)<0&&(r.goal=null);continue}r.stay-=i,r.mood=r.seen>1.1?"hiding":"staring",(r.stay<=0||r.seen>4.5)&&(r.goal=null)}}function Dl(e,t,n,i,r,s=[]){let o=n.x-t.x,a=n.z-t.z,l=Math.hypot(o,a);if(l<.01)return;let c=Math.min(l,i*r),h=t.x,u=t.z;En(t,o/l*c,a/l*c,e.walls),(!Gp(e,t.x,t.z)||ca(s,t,.4))&&Object.assign(t,{x:h,z:u});let d=Math.hypot(t.x-h,t.z-u);t.pace=d/r}function KA(e,t,n,i,r,{pieces:s=[],walls:o=[]}={}){if(!NA(r)){e.list=[],e.caught=[],e.wait=8;return}e.pieces=s,e.walls=o;let a=t.filter(c=>!c.swimming),l=[...n.map(c=>({x:c.x,z:c.z,r:FA(c.reach)})),...t.filter(c=>c.light==="torch").map(c=>({x:c.x,z:c.z,r:UA}))];if(!a.length)return void(e.list=[]);for(e.left+=Math.min(i,2);e.left>=.25;)e.left-=.25,jA(e,a,l,.25)}var I1="me";function L1(e,t,n,i,r,{busy:s=!1,...o}={}){return KA(e,[{id:I1,x:t.x,z:t.z,y:t.y,yaw:t.yaw,look:t.look,light:t.light,gentle:t.gentle||s,swimming:t.swimming||t.under||!!t.afloat||!!t.wing?.up}],n,i,r,o),QA(e,I1)}var Du=e=>Math.round(e*100)/100,QA=(e,t)=>e.caught.filter(n=>n.who===t).map(({n,how:i,eyes:r})=>({n,how:i,eyes:r})),U1=e=>e.list.map(t=>({id:t.id,n:t.n,x:Du(t.x),z:Du(t.z),yaw:Du(t.yaw),size:Du(t.size),eyes:t.eyes,mood:t.mood}));var tE=new Kt({color:461066,roughness:.16,metalness:.25}),eE=new Ce({color:16769597}),nE=new Ce({color:16722450}),iE=new Ce({color:329220}),Hp=new He(1,18,14),Lu={yellow:Fs(16765498),red:Fs(16726556)};Lu.yellow.opacity=.2;Lu.red.opacity=.26;function rE({n:e,size:t,eyes:n}){let i=new vt,r=new vt,s=[];i.add(r);let o=(h,u,d,f,p,x)=>{let g=new gt(Hp,tE);return g.position.set(h,u,d),g.scale.set(f,p,x),r.add(g),g};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],l=n==="red",c=(h,u,d)=>{let f=new vt,p=new gt(Hp,l?nE:eE),x=new gt(Hp,iE),g=new mn(Lu[n]||Lu.yellow);p.scale.set(d*(l?1.12:.86),d*(l?.66:1.22),d*.5),x.position.z=-d*.4,f.rotation.z=l?h<0?-.42:.42:0,f.r=d,g.scale.setScalar(d*5),g.renderOrder=3,f.add(p,x,g),f.position.set(h,u,-.27),r.add(f),s.push(f),f.pupil=x};return c(-.135,.8,.125),c(.135,.82,.112),e%6===2&&c(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,u,d)=>{let f=u*1.7+e*2.1,p=d||h.mood==="frozen",x=p?1:{hiding:.3,crouching:.55+.05*Math.sin(u*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!p){let g=1/Math.sqrt(i.tall);r.scale.set(g*(1+.05*Math.sin(f)),i.tall*(1+.07*Math.sin(f*1.3+1)),g*(1+.05*Math.cos(f))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(f*.7),a.forEach((m,M)=>m.position.y=.42-.3*((u*.13+M*.5+e*.37)%1))}s.forEach((g,m)=>{let M=(u*.23+e*.31+m*.013)%1;g.scale.y=p?1.25:M<.03?.08:1;let v=g.r*(p?.4:1);g.pupil.scale.set(v*(l?.17:.4),v*(l?.62:.5),g.r*.3)})},i}function F1(e,t,n,{world:i,caught:r}){let s=xn(10),o=new Map,a=null,l=0,c=[],h=null,u=()=>1,d=0;function f(m){let M=h.currentTime,v=h.createOscillator(),y=h.createGain(),S=h.createStereoPanner(),b=Math.hypot(m.x-t.x,m.z-t.z),w=70+60*Math.random(),C=.3*u()/(1+(b/4)**2);C<.002||(S.pan.value=.8*((m.x-t.x)*Math.cos(t.yaw)-(m.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,b),v.frequency.setValueAtTime(w,M),v.frequency.exponentialRampToValueAtTime(w*2.6,M+.13),y.gain.setValueAtTime(0,M),y.gain.linearRampToValueAtTime(C,M+.02),y.gain.exponentialRampToValueAtTime(1e-4,M+.17),v.connect(y).connect(S).connect(h.destination),v.start(M),v.stop(M+.2))}let p=document.createElement("div");p.id="got",p.innerHTML="<i></i><i></i>",document.body.append(p);function x(){if(h?.state!=="running")return;let m=h.currentTime,M=h.createOscillator(),v=h.createGain();M.frequency.setValueAtTime(52,m),M.frequency.exponentialRampToValueAtTime(210,m+.16),M.frequency.exponentialRampToValueAtTime(45,m+.5),v.gain.setValueAtTime(0,m),v.gain.linearRampToValueAtTime(.75*u(),m+.03),v.gain.exponentialRampToValueAtTime(1e-4,m+.62),M.connect(v).connect(h.destination),M.start(m),M.stop(m+.65)}let g=null;return{start(m){m||(a=P1({seed:Date.now()>>>0}))},listen(m,M){h=m,u=M},got(m=[]){let M=m.at(-1)?.n??0,v=g!==null&&M>g?m.at(-1):null;return g=Math.max(g??0,M),v?(x(),v.how==="pounce"&&(p.className="",p.offsetWidth,p.className=v.eyes),v.how):null},update(m,M=performance.now()){s.feed(m||[],M)},get stamp(){return l},get list(){return c},lurking:()=>a?.list??[],hunger:()=>Vp(c,t),draw(m,M,v=0){if(a){let{flames:S,time:b,...w}=i();r(L1(a,{...t,look:v},S,m,b,w)),s.feed(U1(a),performance.now()-a.left*1e3)}let y=new Set;c=s.list();for(let S of c){y.add(S.id);let b=o.get(S.id),w=!b;w&&(b=rE(S),o.set(S.id,b),e.add(b));let C=!w&&Bp({...t,look:v},b.position);(w||!C||Math.hypot(S.x-b.position.x,S.z-b.position.z)>1.5)&&b.position.set(S.x,n(S.x,S.z),S.z),b.rotation.y=S.yaw,b.pose(S,M,C)}for(let[S,b]of o)y.has(S)||(e.remove(b),o.delete(S));if(h?.state==="running"&&o.size&&M>d){d=M+1.2+4*Math.random();let S=[...o.values()];f(S[Math.floor(Math.random()*S.length)].position)}l=o.size?Math.floor(M*12):0}}}var sE=150,oE=82,Wp=(e,t,n,i,r)=>Qr(e).some(s=>{let o=oa(t.get(s.id),r);return o>0&&Math.hypot(s.x-n,s.z-i)<Math.max(3,o*.6)});function aE({ground:e,wet:t,night:n=0,fire:i,roof:r,torch:s}){let o=(l,c)=>l+(c-l)*n;if(t)return-o(.28,.5);if(i)return 2.2;let a=e>sE?o(.12,.3):e>oE?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function N1(e,t,n){let i=e.warmth??100;return e.hardy?(e.warmth=100,""):(e.warmth=Math.max(0,Math.min(100,i+aE(n)*t)),e.warmth<=0?"frozen":i>20&&e.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&e.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}var Uu=100,O1=8;function lE(e){return[[e.air<=0,12,"You ran out of air","You need air!"],[!e.hardy&&e.warmth<=0,3,"You got too cold","The cold is hurting you \xB7 Find a fire"],[e.cooties>=la,3,"Too many cooties","The cooties are hurting you \xB7 Run for the water"],[e.thirst<=0,2,"You had nothing to drink","You\u2019re parched, and it hurts \xB7 Find water"],[e.hunger<=0,1.2,"You had nothing to eat","You\u2019re starving, and it hurts \xB7 Find food"]].filter(([t])=>t)}function Ll(e,t,n){return t>0?(e.health=Math.max(0,(e.health??Uu)-t),e.sore=O1,e.hurtBy=n,e.health<=0):!1}var B1=e=>Math.max(0,(e-15)*7);function V1(e,t,{fire:n=!1,roof:i=!1}={}){let r=e.health??Uu,s=lE(e);if(e.health=r,e.sore=Math.max(0,(e.sore||0)-t),s.length?(e.health=Math.max(0,r-s.reduce((a,[,l])=>a+l,0)*t),e.sore=O1):!e.sore&&e.thirst>20&&e.hunger>20&&(e.health=Math.min(Uu,r+(n?2:i?1.2:.6)*t)),e.health<=0)return{died:s[0]?.[2]??e.hurtBy??"You were badly hurt"};if(r>25&&e.health<=25)return{say:"You\u2019re badly hurt \xB7 Get somewhere safe"};let o=e.trouble;return e.trouble=s[0]?.[2]??"",s.length&&e.trouble!==o?{say:s[0][3]}:{}}var G1=()=>({health:Uu,thirst:100,hunger:100,warmth:100,cooties:0,washed:0,sore:0,trouble:"",flask:0,sit:null});function H1(e,t,n,i=!1){let r=[];if(i)return{says:r,died:""};e.light==="torch"&&(e.lightUntil-=z1(n.thieves,e,t));let s=D1(e,t,n.wet);s&&r.push([s,3]);let o=N1(e,t,{...n,torch:e.light==="torch"});o&&o!=="frozen"&&r.push([o,4]);let{say:a,died:l}=V1(e,t,n);return a&&r.push([a,4]),{says:r,died:l||""}}var W1=18e6/24e3,cE=460,hE=600,Xp=520,qp=1500,uE=.1,fE=.3,xe=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Nu=(e,t)=>Math.atan2(-e,-t),X1=(e,t=3e3)=>{let n=new Map;return(i,r)=>{let s=i+","+r;return n.has(s)||(n.size>=t&&n.clear(),n.set(s,e(i,r))),n.get(s)}},q1=(e,t)=>Math.hypot(Y(e+3,t)-Y(e-3,t),Y(e,t+3)-Y(e,t-3))/6;function Ou(e,t,n,i,r,s){let o=null,a=0;for(let l=0;l<r;l++){let c=wt(l+i,17)*Math.PI*2,h=Math.sqrt(wt(l+i,29))*n,u={x:e+Math.sin(c)*h,z:t+Math.cos(c)*h},d=s(u.x,u.z);d>a&&([o,a]=[u,d])}return o}var dE=(e,t)=>{let n=Y(e,t);return n>1.5&&n<125&&q1(e,t)<.35?1.6-Ye(e,t):-1},Y1=(e,t)=>{let n=Y(e,t);return n>2&&n<112&&q1(e,t)<.5&&Ye(e,t)>.52?Ye(e,t):-1},Z1=(e,t)=>{let n=Math.ceil(xe(e,t)/12);for(let i=0;i<=n;i++)if(Y(e.x+(t.x-e.x)*i/n,e.z+(t.z-e.z)*i/n)<.05)return!1;return!0};function pE(e,t,n){for(let i=10;i<=n;i+=10)for(let r=0,s=Math.ceil(i/2.5);r<s;r++){let o=r/s*Math.PI*2,a={x:e+Math.sin(o)*i,z:t+Math.cos(o)*i},l=Y(a.x,a.z);if(l>.05&&l<.7&&Z1({x:e,z:t},a))return a}return null}var mE=X1((e,t)=>{if(wt(e*73+5,t*131+9)>fE)return null;let n=(e+.25+.5*wt(e,t*7+1))*Xp,i=(t+.25+.5*wt(e*7+1,t))*Xp,r=e*7349+t*9151|0;if(Math.hypot(n,i)<520)return null;let s=Ou(n,i,170,r,26,dE);if(!s)return null;let o=Ou(s.x,s.z,230,r+400,30,(l,c)=>Z1(s,{x:l,z:c})?Y1(l,c):-1),a=o&&pE(s.x,s.z,340);return a?{key:`elk:${e},${t}`,kind:"elk",salt:r,graze:s,bed:o,drink:a,early:(wt(r,41)-.5)*4,gut:.8+.5*wt(r,43),count:6+Math.floor(wt(r,3)*8)}:null}),gE=X1((e,t)=>{if(wt(e*211+3,t*97+21)>.8)return null;let n=(e+.3+.4*wt(e,t*5+2))*qp,i=(t+.3+.4*wt(e*5+2,t))*qp,r=e*6131+t*3571+77|0;if(Math.hypot(n,i)<1e3)return null;let s=Ou(n,i,260,r,30,Y1);if(!s)return null;let o=[];for(let a=0;a<6;a++){let l=a/6*Math.PI*2+wt(r,a),c=330+260*wt(r,a+9),h=Ou(s.x+Math.sin(l)*c,s.z+Math.cos(l)*c,90,r+50*a,14,(u,d)=>Y(u,d)>1.5&&Y(u,d)<170?1+wt(u|0,d|0):-1);h&&o.push(h)}return o.length>2?{key:`wolf:${e},${t}`,kind:"wolf",salt:r,den:s,round:o,early:(wt(r,41)-.5)*3,gut:.8+.5*wt(r,43),count:3+Math.floor(wt(r,3)*3)}:null}),ts=(e,t,n)=>t<n?e>=t&&e<n:e>=t||e<n;function xE(e,t){let n=(t+e.home.early+24)%24;if(e.home.kind==="wolf")return e.hunger<28||e.tired>30&&ts(n,9,17)&&e.hunger<80||e.tired>92?"rest":"roam";let i={graze:e.hunger+(ts(n,4.5,9)||ts(n,16,20)?24:0),drink:e.thirst*1.15+(ts(n,18,20.5)||ts(n,5,6.5)?12:0),rest:e.tired+(ts(n,10.5,15)?26:0)+(ts(n,21,4)?34:0)};return e.doing&&(i[e.doing]+=16),Object.entries(i).sort((r,s)=>s[1]-r[1])[0][0]}var yE=e=>e.home.kind==="wolf"?e.doing==="rest"?e.home.den:e.home.round[e.leg%e.home.round.length]:{graze:e.home.graze,drink:e.home.drink,rest:e.home.bed}[e.doing],vE=e=>e.home.kind==="wolf"?1.9:1.15;function Yp(e,t,n){let i=xE(e,n);i!==e.doing&&(e.doing=i);let r=yE(e),s=xe(e,r),o=Math.min(s,vE(e)*t*W1);s>.01&&(e.x+=(r.x-e.x)/s*o,e.z+=(r.z-e.z)/s*o),e.there=s-o<4;let a=e.home.kind==="wolf",l=e.there?e.doing:"walk";a?(e.there&&e.doing==="roam"&&e.leg++,e.hunger+=3*e.home.gut*t,e.tired+=(l==="rest"?-13:4.5)*t,e.asleep&&e.hunger>62&&wt(e.home.salt+Math.floor(e.total*10),5)<.02&&(e.hunger=4)):(e.hunger+=(l==="graze"?-15:6.5*e.home.gut)*t,e.thirst+=(l==="drink"?-260:l==="walk"?8:5.5)*t,e.tired+=(l==="rest"?-14:6)*t);for(let c of["hunger","thirst","tired"])e[c]=bt(e[c],0,100);e.total+=t}var $1=({day:e,hour:t})=>e*24+t;function ME(e,t){let n=$1(t),i=(Math.floor(n/24)-1)*24,r=e.salt+i,s=e.graze??e.den,o={home:e,asleep:!0,x:s.x,z:s.z,total:i,leg:Math.floor(wt(r,1)*6),hunger:wt(r,2)*60,thirst:wt(r,3)*50,tired:wt(r,4)*50,doing:null,there:!1};return J1(o,n),o}function J1(e,t){for(;e.total<t-1e-6;)Yp(e,Math.min(uE,t-e.total),e.total%24)}var j1=({seed:e=1}={})=>({seed:e,groups:new Map,next:1,left:0,bites:[],times:0,scent:0,resting:new Map}),qs=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296);function _E(e,t){if(t.asleep=!1,t.members){for(let n of t.members)Object.assign(n,Bu(t,n),{pace:0,mood:"calm",stamina:100,yaw:qs(e)*6.28});return}t.members=Array.from({length:t.home.count},(n,i)=>{let r=t.home.kind==="wolf",s=r?"wolf":i===0?"bull":i>t.home.count-3?"calf":"cow",o={id:1e5+e.next++,kind:s,n:i,a:i*2.4+wt(t.home.salt,i),r:(r?2.2:3.4)*Math.sqrt(i+.6),hp:100,stamina:100,old:!r&&i===1,pace:0,mood:"calm",yaw:qs(e)*6.28,size:.92+.16*wt(t.home.salt+i,8),rest:0};return Object.assign(o,Bu(t,o))})}var Bu=(e,t)=>({x:e.x+Math.sin(t.a)*t.r,z:e.z+Math.cos(t.a)*t.r});function wE(e,t){for(let[n,i,r]of[[Xp,mE,520],[qp,gE,1100]])for(let s=Math.floor((e.x-r)/n);s<=Math.floor((e.x+r)/n);s++)for(let o=Math.floor((e.z-r)/n);o<=Math.floor((e.z+r)/n);o++){let a=i(s,o);a&&t.set(a.key,a)}}function Xs(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return void(e.pace=0);let l=Math.min(a,n*i),c=e.snag>0?e.lean:0;e.snag=Math.max(0,(e.snag||0)-i);for(let h of[c,0,.7,-.7,1.4,-1.4,2.2,-2.2]){let u=Math.atan2(s,o)+h*(e.n%2?1:-1),d=Math.sin(u)*l,f=Math.cos(u)*l;if(Y(e.x+d,e.z+f)<(e.mood==="leaving"?-.8:.02))continue;let p={x:e.x,z:e.z};En(e,d,f,r);let x=xe(e,p);if(x<l*.35&&h!==-2.2){Object.assign(e,p);continue}h&&h!==c&&Object.assign(e,{snag:.8,lean:h}),e.pace=x/i,x>.02&&(e.yaw=Nu(e.x-p.x,e.z-p.z));return}e.pace=0}var Fl=e=>({x:e.reduce((t,n)=>t+n.x,0)/e.length,z:e.reduce((t,n)=>t+n.z,0)/e.length}),bE=e=>e.under?0:e.seated?13:e.crouch>.5?17:e.pace>5?62:e.pace>.3?40:30;function SE(e,t,n,i,r,s,o,a){let l=Fl(t.members),c=null,h=1/0,u=null,d=(f,p)=>{let x=1/0;for(let g of t.members)x=Math.min(x,xe(g,f));x<p&&x<h?[c,h]=[f,x]:x<p*1.8&&Yo(l.x,l.z,f.x,f.z)&&(u=f)};t.ran=t.flee?(t.ran||0)+r:Math.max(0,(t.ran||0)-r*.5);for(let f of n)d(f,bE(f)*(t.ran>14&&!(f.pace>.3)?.3:1));for(let f of i)d(f,f.hunting?62:20);if(c&&(t.flee={from:{x:c.x,z:c.z},left:5}),t.flee){t.flee.left-=r;let f=Math.atan2(l.x-t.flee.from.x,l.z-t.flee.from.z);for(let p of t.members){let x=Math.atan2(p.x-t.flee.from.x,p.z-t.flee.from.z),g=xe(p,t.flee.from)<48,m=g?x:f+.45*Math.sin(x-f),M=g?0:.5,v=(p.stamina>20?11:p.stamina>2?8:5)*(p.kind==="calf"?.94:p.old?.93:1)*(.7+.3*(p.hp/100));p.stamina=Math.max(0,p.stamina-3.4*r),p.mood="leaving",p.lying=!1,Xs(p,{x:p.x+Math.sin(m)*30+(l.x-p.x)*M,z:p.z+Math.cos(m)*30+(l.z-p.z)*M},v,r,a)}Object.assign(t,Fl(t.members)),t.tired=Math.min(100,t.tired+.4*r),t.thirst=Math.min(100,t.thirst+.3*r),t.flee.left<=0&&(t.flee=null),t.total+=s;return}u?t.total+=s:Yp(t,s,o);for(let f of t.members){f.stamina=Math.min(100,f.stamina+3*r),f.hp=Math.min(100,f.hp+.05*r);let p=Bu(t,f),x=xe(f,p);if(u){f.pace=0,f.mood="watching",f.yaw=Nu(u.x-f.x,u.z-f.z);continue}t.there&&t.doing==="graze"&&(f.rest-=r)<0&&(f.rest=6+qs(e)*16,f.a+=(qs(e)-.5)*.9,f.r=bt(f.r+(qs(e)-.5)*4,1.5,17)),x>(t.there?1.2:3)?(Xs(f,p,t.there?1:Math.min(3.2,1.25+x*.12),r,a),f.lying=!1,f.mood="walking"):(f.pace=0,f.lying=t.there&&t.doing==="rest"&&f.n%6!==5,f.mood=t.there?t.doing==="drink"?"drinking":t.doing==="graze"||f.lying?"grazing":"alert":"walking")}}var Fu=e=>!e.gentle&&!e.safe&&!e.under&&!e.swimming;function TE(e,t,n,i,r,s,o,a){let l=Fl(t.members),c=ts(o,19.5,5);t.weary=Math.max(0,(t.weary||0)-r);for(let f of t.members)f.hp=Math.min(100,f.hp+.1*r);if(t.spooked>0){t.spooked-=r,t.hunt=null;let f=Math.atan2(l.x-t.fled.x,l.z-t.fled.z);for(let p of t.members)p.mood="uneasy",p.lying=!1,xe(p,t.fled)<150?Xs(p,{x:p.x+Math.sin(f+(p.n-1)*.2)*30,z:p.z+Math.cos(f+(p.n-1)*.2)*30},10,r,a):p.pace=0;Object.assign(t,Fl(t.members)),t.total+=s;return}let h=n.filter(f=>!f.under&&xe(f,l)<130).sort((f,p)=>xe(f,l)-xe(p,l)),u=h.find(f=>Fu(f)&&xe(f,l)<85);if(t.hunt?.who&&!n.some(f=>f.id===t.hunt.who&&xe(f,l)<140&&Fu(f))&&(t.hunt=null),t.hunt?.elk&&(t.hunt.elk.hp<=0||xe(t.hunt.elk,l)>190||n.some(f=>xe(f,t.hunt.elk)<55))&&(t.hunt=null),t.hunt&&(t.hunt.left-=r)<0&&(t.hunt=null,t.weary=100),!t.hunt&&!t.weary){let f=c?52:74;if(u&&t.hunger>f)t.hunt={who:u.id,left:80,lunge:9};else if(t.hunger>48){let p=null,x=150;for(let g of i)for(let m of g.members){let M=xe(m,l)+m.hp*.25+m.stamina*.2-(m.kind==="calf"||m.old?12:0);M<x&&!n.some(v=>xe(v,m)<70)&&([p,x]=[m,M])}p&&(t.hunt={elk:p,left:48})}}if(t.hunt){let f=t.hunt.who&&n.find(x=>x.id===t.hunt.who),p=f||t.hunt.elk;if(f){let x=n.filter(m=>m!==f&&xe(m,f)<14).length,g=f.light==="torch"?9:6.5;if(t.hunt.lunge-=r/(1+x*.8),t.hunt.lunge<=0&&f.light!=="torch"&&!t.members.some(m=>m.lunging)){let m=t.members.reduce((M,v)=>xe(M,f)<xe(v,f)?M:v);xe(m,f)<14&&(m.lunging=2.4),t.hunt.lunge=3.6+qs(e)*2.6}for(let m of t.members){if(m.mood="uneasy",m.lying=!1,m.lunging>0){m.lunging-=r,Xs(m,f,12,r,a),xe(m,f)<1.5&&(e.bites.push({n:++e.times,who:f.id,amount:13,left:8}),m.lunging=0),m.lunging<=0&&(m.lunging=0);continue}let M=m.a+(t.hunt.turn=(t.hunt.turn||0)+r*.02),v={x:f.x+Math.sin(M)*g,z:f.z+Math.cos(M)*g},y=xe(m,v);y>.8?Xs(m,v,y>12?11:y>4?8:3,r,a):(m.pace=0,m.yaw=Nu(f.x-m.x,f.z-m.z))}}else for(let x of t.members){x.lying=!1,x.mood="alert",x.stamina=Math.max(0,x.stamina-2*r);let g={x:p.x+Math.sin(x.a)*1.2,z:p.z+Math.cos(x.a)*1.2};if(Xs(x,g,x.stamina>5?9.15:5,r,a),(x.rest-=r)<0&&xe(x,p)<2){if(x.rest=1.2,p.kind==="calf"&&i.flatMap(M=>M.members).find(M=>M.kind==="cow"&&xe(M,p)<10)&&qs(e)<.62){x.rest=5,x.stamina=Math.max(0,x.stamina-35);continue}p.hp-=24,p.stamina=Math.max(0,p.stamina-15),p.hp<=0&&(t.hunger=3,t.fed={x:p.x,z:p.z,left:90})}}Object.assign(t,Fl(t.members)),t.total+=s,t.hunger=Math.min(100,t.hunger+3*s);return}for(let f of t.members)f.lunging=0,f.stamina=Math.min(100,f.stamina+4*r);if(t.fed&&(t.fed.left-=r)>0)t.total+=s;else if(h.some(Fu)&&t.hunger>34&&!t.weary){let f=h.find(Fu),p=xe(t,f),x=38;if(t.fed=null,t.following=f.id,Math.abs(p-x)>5){let g=Math.min(Math.abs(p-x),(p>60?6:3)*r)*Math.sign(x-p);t.x+=(t.x-f.x)/(p||1)*g,t.z+=(t.z-f.z)/(p||1)*g}t.there=!1,t.total+=s,t.hunger=Math.min(100,t.hunger+3*s)}else t.fed=t.following=null,Yp(t,s,o);let d=t.fed||t.there&&t.doing==="rest";for(let f of t.members){let p=Bu(t,f),x=xe(f,p);if(x>1.5)Xs(f,p,Math.min(9,2+x*.35),r,a),f.lying=!1,f.mood="calm";else{f.pace=0,f.lying=!!d,f.mood=d?"lying down":t.following?"alert":"calm";let g=t.following&&h.find(m=>m.id===t.following);g&&(f.yaw=Nu(g.x-f.x,g.z-f.z))}}}function K1(e,t,n,i,{walls:r=[]}={}){e.left+=Math.min(n,2);for(let s of e.bites)s.left-=n;if(e.bites=e.bites.filter(s=>s.left>0),e.scent-=n,e.scent<=0){e.scent=1.5;let s=$1(i),o=new Map;for(let a of t)wE(a,o);for(let[a,l]of o){let c=e.groups.get(a);c&&!c.asleep||(!c||s-c.total>24||s<c.total?c={...ME(l,i),members:c?.members}:J1(c,s),t.some(h=>xe(h,c)<cE)?(e.groups.set(a,c),_E(e,c)):c.members&&e.groups.set(a,c))}for(let a of e.groups.values())!a.asleep&&!t.some(l=>xe(l,a)<hE)&&Object.assign(a,{asleep:!0,hunt:null,flee:null,spooked:0,fed:null,total:s});if(e.groups.size>300)for(let[a,l]of e.groups)l.asleep&&e.groups.delete(a)}for(;e.left>=.25;){e.left-=.25;let s=.25/W1,o=[...e.groups.values()].filter(h=>!h.asleep&&h.members.length),a=o.filter(h=>h.home.kind==="wolf"),l=o.filter(h=>h.home.kind==="elk"),c=a.flatMap(h=>h.members.map(u=>({x:u.x,z:u.z,hunting:!!h.hunt?.elk})));for(let h of l)SE(e,h,t,c,.25,s,i.hour,r);for(let h of a)TE(e,h,t,l,.25,s,i.hour,r);for(let h of l)h.members=h.members.filter(u=>u.hp>0)}}var AE=11;function Q1(e,t){let n=0;for(let i of e.groups.values()){if(i.asleep||i.home.kind!=="wolf")continue;let r=i.members.filter(s=>{let o=xe(s,t),a=Math.atan2(-(s.x-t.x),-(s.z-t.z))-t.yaw;return o<AE&&(o<1.5||Math.cos(a)>.75)});r.length&&(n+=r.length,Object.assign(i,{spooked:110,fled:{x:t.x,z:t.z},hunt:null,weary:330}))}return n}var Ul=e=>Math.round(e*100)/100,tv=(e,t)=>e.bites.filter(n=>n.who===t).map(({n,amount:i})=>({n,amount:i})),ev=e=>[...e.groups.values()].filter(t=>!t.asleep).flatMap(t=>t.members.map(n=>({g:t,m:n}))),nv=(e,t,n=520)=>ev(e).filter(({m:i})=>xe(i,t)<n).map(({m:i})=>({id:i.id,kind:i.kind,x:Ul(i.x),z:Ul(i.z),y:0,yaw:Ul(i.yaw),pace:Ul(i.pace),mood:i.mood,size:Ul(i.size),...i.lying&&{lying:!0}})),iv=e=>ev(e).filter(({m:t})=>t.kind==="wolf").map(({g:t,m:n})=>({x:n.x,z:n.z,threat:t.spooked>0?"leaving":t.hunt?.who?"hunting":n.lying?"resting":"about"}));var rv=9398855,Zp=13481361,Vu=3877408,Gu=15327179,dr=13218959,EE=new Kt({vertexColors:!0,roughness:.92});function $p(e,t){let n=new xt(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)n.toArray(r,s*3);return e.setAttribute("color",new he(r,3)),e}var Zn=(e,t,n,i,r,s,o)=>$p(new He(1,14,10),e).scale(r,s,o).translate(t,n,i),sv=(e,t,n,i,r,s)=>$p(new He(1,10,8),e).scale(n,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function $n(e,t,n,i,r=i){let s=new O(...t),o=new O(...n),a=o.clone().sub(s),l=$p(new ee(r,i,a.length(),7),e);return l.applyQuaternion(new Sn().setFromUnitVectors(new O(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function Hu(e,t){let n=new gt(an(t),EE);n.layers.set(1),e.add(n)}function Wu({kind:e,mark:t,elk:n}){let i=n?11111011:rv,r=n?4928292:rv,s=new vt,o=new vt;s.add(o);let a=[Zn(i,0,.88,.02,.2,.225,.5),Zn(r,0,.92,-.32,.175,.23,.24),Zn(i,0,.91,.36,.195,.23,.23),Zn(Zp,0,.77,.02,.15,.13,.4),Zn(Gu,0,.93,.51,.115,.15,.09)];if(t&&a.push(Zn(Gu,.158,.99,-.3,.03,.055,.045)),e==="fawn")for(let g=0;g<14;g++)a.push(Zn(Gu,(g%2?1:-1)*.183,.92+.05*Math.sin(g*2.1),-.28+.045*g,.022,.022,.024));Hu(o,a);let l=new vt;l.position.set(0,1.02,.55),o.add(l),Hu(l,[$n(Gu,[0,0,0],[0,-.13,.03],.022),Zn(Vu,0,-.17,.035,.024,.045,.024)]);let c=new vt;c.position.set(0,1,-.42),o.add(c);let h=[$n(r,[0,-.08,.06],[0,.42,-.2],n?.15:.125,n?.09:.075),Zn(r,0,.48,-.26,.082,.092,.125),Zn(Zp,0,.44,-.39,.052,.054,.1),Zn(Vu,0,.45,-.482,.033,.028,.022)];for(let g of[-1,1])h.push(Zn(Vu,g*.073,.5,-.31,.014,.018,.02),sv(i,g,.046,.125,.02,-.19),sv(Zp,g,.03,.095,.014,-.203)),e==="buck"&&h.push($n(dr,[g*.045,.55,-.22],[g*.2,.78,-.17],.017,.014),$n(dr,[g*.2,.78,-.17],[g*.18,.99,-.26],.014,.006),$n(dr,[g*.2,.78,-.17],[g*.33,.95,-.1],.014,.01),$n(dr,[g*.33,.95,-.1],[g*.32,1.08,-.2],.01,.005),$n(dr,[g*.33,.95,-.1],[g*.42,1.06,-.02],.01,.005)),e==="buck"&&n&&h.push($n(dr,[g*.33,.95,-.1],[g*.4,1.2,.14],.016,.01),$n(dr,[g*.4,1.2,.14],[g*.34,1.42,.12],.01,.004),$n(dr,[g*.4,1.2,.14],[g*.46,1.34,.34],.01,.004),$n(dr,[g*.12,.66,-.2],[g*.15,.8,-.42],.012,.004));Hu(c,h);let u=new le;u.name="nose",u.position.set(0,.45,-.482),c.add(u);let d=[];for(let[g,m]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let M=new vt,v=m>0?1:0;M.position.set(g,.82,m),o.add(M),Hu(M,[$n(n?r:i,[0,.06,0],[0,-.38,v*.07],v?.085:.062,.032),$n(i,[0,-.38,v*.07],[0,-.76,v*.02],.03,.02),Zn(Vu,0,-.785,v*.02-.012,.029,.035,.042)]),d.push(M)}s.scale.setScalar((e==="fawn"?.58:e==="buck"?1.12:1)*(n?1.42:1));let f=0,p=0,x=null;return s.pose=(g,m,M)=>{let v=g.pace||0,y=g.mood==="leaving"&&v>3;p+=m*(y?9:v*5.2),x=x===null?g.lying?1:0:x+((g.lying?1:0)-x)*(1-Math.exp(-m*1.6));let S=!g.lying&&(g.mood==="drinking"||g.mood==="grazing"&&v<.1),b=S&&Math.sin(M*.37+g.id*2.3)>.86,w=S&&!b?-2.05+.05*Math.sin(M*5+g.id):y?-.12:g.mood==="watching"||g.mood==="alert"?.12:-.35;f+=(w-f)*(1-Math.exp(-m*3.2)),c.rotation.x=f;let C=Math.max(0,Math.min(1,(-f-.5)/1.5)),_=g.mood==="drinking"?.33:.27;if(c.position.set(0,1-_*C,-.42-.07*C),g.lying&&g.mood==="grazing"&&(c.rotation.x+=.02*Math.sin(M*7+g.id)*(Math.sin(M*.5+g.id)>-.7?1:0)),l.rotation.x=y?-1.5:.18*Math.max(0,Math.sin(M*2.7+g.id*4))**12,y){let T=Math.abs(Math.sin(p/2));x=0,d.forEach(A=>A.scale.y=1),o.position.y=.52*T,o.rotation.x=.13*Math.cos(p),d.forEach((A,z)=>A.rotation.x=(z<2?1:-1)*.32*T)}else{o.position.y=0,o.rotation.x=0;let T=Math.min(1,v)*.34;if(d.forEach((A,z)=>A.rotation.x=T*Math.sin(p+[0,Math.PI,Math.PI*1.5,Math.PI/2][z])),x>.001){let A=Math.min(1,x*1.5),z=Math.max(0,x*1.5-.5);o.position.y=-.31*(A+z),o.rotation.x=-.35*(A-z),d.forEach((R,U)=>{let k=U<2?A:z;R.rotation.x+=(U<2?-1.35:1.35)*k,R.scale.y=1-.55*k})}else d.forEach(A=>A.scale.y=1)}},s}var CE={bull:"buck",cow:"doe",calf:"fawn"};function ov(e,t,{walls:n,time:i,safe:r}){let s=xn(16),o=new Map,a=[],l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),h=c.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"#ffffffff"),h.addColorStop(.45,"#ffffff66"),h.addColorStop(1,"#ffffff00"),c.fillStyle=h,c.fillRect(0,0,64,64);let u=new Pn(l),d=null,f=[],p=null,x=null,g=()=>0,m=0,M=null,v=0,y=!1;function S(w){let C=g()/(1+(w/6)**2);if(!x||x.state!=="running"||C<.002)return;let _=x.currentTime,T=x.createOscillator(),A=x.createOscillator(),z=x.createGain(),R=x.createBiquadFilter(),U=x.createGain(),k=1.3+Math.random()*.9;T.type="sawtooth",T.frequency.setValueAtTime(62+Math.random()*14,_),T.frequency.linearRampToValueAtTime(48,_+k),A.frequency.value=23+Math.random()*6,z.gain.value=26,A.connect(z).connect(T.frequency),R.type="lowpass",R.frequency.value=420,U.gain.setValueAtTime(1e-4,_),U.gain.exponentialRampToValueAtTime(.5*C,_+.25),U.gain.exponentialRampToValueAtTime(1e-4,_+k),T.connect(R).connect(U).connect(x.destination);for(let F of[T,A])F.start(_),F.stop(_+k)}let b=w=>{let C=w.kind==="wolf"?fu(w.id):Wu({kind:CE[w.kind],elk:!0});return C.scale.multiplyScalar((w.kind==="wolf"?2.3:1)*(w.size||1)),w.kind==="wolf"&&C.scale.multiply(new O(.82,1.1,1.08)),C.position.set(w.x,Y(w.x,w.z),w.z),C.rotation.y=w.yaw,e.add(C),C};return{get hunting(){return y},get stamp(){return v},wolves:()=>d?iv(d):[],start(w){w||(d=j1({seed:Date.now()>>>0}))},listen(w,C){x=w,g=C},update(w,C,_){d||(s.feed(w||[],_),f=C||[])},bitten(){let w=f.at(-1)?.n??0,C=p===null?[]:f.filter(_=>_.n>p);return p=Math.max(p??0,w),C.reduce((_,T)=>_+T.amount,0)},spray(){let w=new vt;for(let C=0;C<34;C++){let _=new mn(new Bi({map:u,color:C%3?14256718:15773818,transparent:!0,opacity:.4,depthWrite:!1}));_.userData={out:1.2+C*.28,side:(Math.random()-.5)*(.3+C*.17),up:(Math.random()-.35)*(.3+C*.05),big:.5+C*.06},w.add(_)}return w.position.set(t.x,(t.y??Y(t.x,t.z))+1.2,t.z),w.rotation.y=t.yaw,w.userData.age=0,e.add(w),a.push(w),d?Q1(d,t):0},draw(w,C){if(d){let z=M&&w>0?Math.hypot(t.x-M.x,t.z-M.z)/w:0;M={x:t.x,z:t.z},K1(d,[{id:"me",x:t.x,z:t.z,under:t.under,swimming:t.swimming,seated:Number.isFinite(t.sit),crouch:t.crouch,pace:z,gentle:t.gentle,light:t.light,safe:r()}],w,i(),{walls:n()}),s.feed(nv(d,t),performance.now()-d.left*1e3),f=tv(d,"me")}let _=new Set,T=1/0,A=!1;for(let z of s.list()){_.add(z.id);let R=o.get(z.id);R||o.set(z.id,R=b(z)),R.position.set(z.x,Y(z.x,z.z),z.z);let U=Math.atan2(Math.sin(z.yaw-R.rotation.y),Math.cos(z.yaw-R.rotation.y));R.rotation.y+=bt(U,-1.4,1.4)*(1-Math.exp(-w*6));let k=Math.hypot(z.x-t.x,z.z-t.z);R.visible=k<480,A||=R.visible,z.kind==="wolf"&&z.mood==="uneasy"&&(T=Math.min(T,k)),R.visible&&R.pose({...z,id:z.id%97},w,C)}for(let[z,R]of o)_.has(z)||(e.remove(R),R.traverse(U=>U.geometry?.dispose()),o.delete(z));v=a.length?"puff"+Math.floor(C*12):A?Math.floor(C*4):0,y=T<60,T<22&&C>m&&(m=C+1.6+Math.random()*2,S(T));for(let z of[...a]){let R=z.userData.age+=w,U=Math.min(1,R/.5);for(let k of z.children){let F=k.userData;k.position.set(F.side*U,F.up*U,-F.out*U),k.scale.setScalar(F.big*(.4+U+R*.5)),k.material.opacity=.4*Math.max(0,1-R/2.6)}if(!(R<2.6)){e.remove(z);for(let k of z.children)k.material.dispose();a.splice(a.indexOf(z),1)}}}}}function av(e){let t=e.spray??5;return e.under||t<1?"":(e.spray=t-1,t-1?`Bear spray \xB7 ${t-1} left`:"That was the last of your spray \xB7 Orange supply boxes have more")}var lv="Your spray is empty \xB7 Orange supply boxes have more";var RE={wood:'<path d="M6 22 34 10a7 7 0 0 1 6 13L13 36a7 7 0 0 1-7-14Z" fill="#8a5a34"/><ellipse cx="10" cy="29" rx="5.5" ry="7.2" transform="rotate(-24 10 29)" fill="#d9b27a"/><ellipse cx="10" cy="29" rx="2.6" ry="3.6" transform="rotate(-24 10 29)" fill="none" stroke="#a87c48"/>',stone:'<path d="M6 30 11 17 22 10 35 15 41 28 34 37 14 38Z" fill="#8f938f"/><path d="M11 17 22 10 35 15 24 21Z" fill="#b4b8b2"/><path d="M24 21 35 15 41 28 34 37Z" fill="#767b78"/>',flask:'<path d="M19 6h10v6c6 2 9 7 9 14v11a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V26c0-7 3-12 9-14Z" fill="#4f7f86"/><path d="M18 5h12v5H18Z" fill="#2c4146"/><path d="M14 27h20v9H14Z" fill="#a6e4ff"/>',spray:'<path d="M16 16h16v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#d9542b"/><path d="M18 10h12v6H18Z" fill="#2b2b2b"/><path d="M30 6v6H20V8Z" fill="#444"/><path d="M16 25h16v8H16Z" fill="#ffe5af"/>',glass:'<path d="M8 40 13 12h9l2 28ZM40 40 35 12h-9l-2 28Z" fill="#3b4247"/><path d="M20 18h8v8h-8Z" fill="#22282b"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#8fc7d8"/><ellipse cx="32" cy="40" rx="8" ry="4" fill="#8fc7d8"/>',flashlight:'<path d="M6 18h20l8-6v24l-8-6H6Z" fill="#53585c"/><path d="M34 12h5v24h-5Z" fill="#ffe59a"/><path d="M13 16h7v3h-7Z" fill="#c5413a"/>',torch:'<path d="m21 20 6 0-1 24h-4Z" fill="#7a5232"/><path d="M24 3c2 6 9 8 8 15a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-3 2-7 1-11Z" fill="#ff9a38"/>'};function cv(e,t,n,i){return[{kind:"flask",name:"Canteen",count:`${t.flask}/${n}`,note:"F to drink"},i&&{kind:"spray",name:"Bear spray",count:`${t.spray}/${i}`,note:"R to spray"},{kind:"flashlight",name:"Flashlight",count:"",note:"L to switch on"},t.light==="torch"&&{kind:"torch",name:"Torch",count:"",note:"Burning"},{kind:"glass",name:"Binoculars",count:"",note:"Hold Z"},e.wood>0&&{kind:"wood",name:"Wood",count:e.wood,note:"From firs"},e.stone>0&&{kind:"stone",name:"Stone",count:e.stone,note:"From the ground"}].filter(Boolean)}function hv(e,t){e.replaceChildren(...Array.from({length:18},(n,i)=>{let r=document.createElement("div"),s=t[i];if(!s)return r;r.className="held",r.title=s.name+" \xB7 "+s.note,r.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${RE[s.kind]}</svg>`;let o=document.createElement("small"),a=document.createElement("b");return o.textContent=s.name,a.textContent=s.count,r.append(o,a),r}))}var vn=new Set,IE=(e,t)=>Math.round(e*100)+","+Math.round(t*100);function Jp(e,t,n,i=140){let r=[],s=e*we,o=t*we;for(let a=0;a<i;a++){let l=s+n()*96,c=o+n()*96,h=.1+Math.pow(n(),5)*1.7,u=Y(l,c);if(u<-1||Math.hypot(l,c)<4||u>2&&u<58&&a%3)continue;let d={id:IE(l,c),x:l,y:u-.1*h,z:c,w:h,tall:h*(.45+n()*.59),deep:h*(.52+n()*.5),turn:n()*6};(h<.3||Math.hypot(l+3,c+8)>5)&&r.push(d)}return r}var PE=e=>e.w<=.42,ha=new Map,uv=140,fv=e=>{uv=e,ha.clear()};function zE(e,t){let n=e+","+t,i=ha.get(n);if(!i){let r=Bn(e+658,t);ro(e,t,r),i=Jp(e,t,r,uv).filter(PE),ha.size>=16&&ha.delete(ha.keys().next().value),ha.set(n,i)}return i}function jp(e,t,n){let i=[];for(let r=Math.floor((e-n)/we);r<=Math.floor((e+n)/we);r++)for(let s=Math.floor((t-n)/we);s<=Math.floor((t+n)/we);s++)for(let o of zE(r,s)){let a=Math.hypot(o.x-e,o.z-t);a<=n&&!vn.has(o.id)&&o.y>-.3&&i.push({...o,d:a,yields:o.w<.16?1:o.w<.28?2:3})}return i.sort((r,s)=>r.d-s.d)}var kE=10*3600*1e3,Xu=200,mv=1.3,dv=2*3600*1e3,gv=1.7,DE=350,Kp=()=>({wood:0,stone:0}),qu=e=>!!e&&e.wood+e.stone>0,pv=e=>Math.max(2,Math.min(5,Math.ceil(e.size/3.6))),LE=e=>Math.round(e.size*.6),UE=e=>Math.max(2,Math.min(4,Math.round(e.size/4)));function FE(e,t,n){let i=Math.atan2(e.x-t.x,e.z-t.z),r=UE(e),s=[];for(let o=0;o<r;o++){let a=1.7+o*2.1,l=e.x+Math.sin(i)*a,c=e.z+Math.cos(i)*a,h=Y(l,c)<.2;s.push({id:e.id+"/"+o,tree:e.id,x:h?e.x+.9*Math.cos(o*2):l,z:h?e.z+.9*Math.sin(o*2):c,turn:i+(wt(o,Math.round(e.x*10))-.5)*.35,r:.11+e.radius*.45*(1-o/(r+2)),wood:Math.ceil(LE(e)/r),at:n})}return s}var xv=e=>!!e.planted||Math.hypot(e.x,e.z)<45||Math.hypot(e.x+11,e.z-136)<14;function Qp(e={}){let t={packs:new Map(e.packs||[]),lost:e.lost||[],logs:e.logs||[],swung:new Map,next:e.next||1,revision:1};en.clear(),vn.clear();for(let[n,i]of e.felled||[])en.set(n,i);for(let n of e.taken||[])vn.add(n);return t}var t0=e=>({packs:[...e.packs].filter(([,t])=>qu(t)),lost:e.lost,logs:e.logs,next:e.next,felled:[...en],taken:[...vn]}),pr=(e,t)=>e.packs.get(t)||Kp(),NE=e=>e.split(",").map(t=>t/100);function yv(e,t,n=()=>!1){for(let[i,r]of en)t-r>=kE&&!n(...NE(i))&&(en.delete(i),e.revision++);e.logs.some(i=>t-i.at>dv)&&(e.logs=e.logs.filter(i=>t-i.at<=dv),e.revision++)}function Nl(e,t,n,i){let r={...pr(e,t)},s=Math.min(i,Xu-r[n]);return r[n]+=s,e.packs.set(t,r),s}function vv(e,t,n,i){let r=pr(e,t);return r[n]<i?!1:(e.packs.set(t,{...r,[n]:r[n]-i}),e.revision++,!0)}var Mv=(e,t,n)=>e.lost.find(i=>i.who===t&&Math.hypot(i.x-n.x,i.z-n.z)<2.4),_v=(e,t)=>{let n=null,i=1.6;for(let r of e.logs){let s=Math.hypot(r.x-t.x,r.z-t.z);s<i&&([n,i]=[r,s])}return n};function wv(e,t,n){if(n.under||n.swimming||n.airborne)return null;let i=Mv(e,t,n);if(i)return{what:"recover",pack:i};let r=_v(e,n);if(r)return{what:"log",log:r};let[s]=jp(n.x,n.z,1.5);if(s)return{what:"stone",stone:s};let o=ln(n.x,n.z,mv);return o&&!xv(o)?{what:"chop",tree:o}:null}function bv(e,t,n,i,r){if(i==="drop"){let s=pr(e,t);return qu(s)?(e.lost.push({id:"pack-"+e.next++,who:t,x:n.x,z:n.z,...s}),e.packs.delete(t),e.revision++,"Your pack is where you fell"):""}if(n.under||n.swimming||n.airborne)return"Find your feet first";if(i==="recover"){let s=Mv(e,t,n);return s?(e.lost=e.lost.filter(o=>o!==s),Nl(e,t,"wood",s.wood),Nl(e,t,"stone",s.stone),e.revision++,`You have your pack back \xB7 ${s.wood} wood, ${s.stone} stone`):"Your pack isn\u2019t here"}if(i==="log"){let s=_v(e,n);return s?pr(e,t).wood>=Xu?"You can\u2019t carry any more wood":(e.logs=e.logs.filter(o=>o!==s),e.revision++,`You shoulder a log \xB7 ${Nl(e,t,"wood",s.wood)} wood`):"No log in reach"}if(i==="stone"){let[s]=jp(n.x,n.z,1.5);return s?pr(e,t).stone>=Xu?"You can\u2019t carry any more stone":(vn.add(s.id),e.revision++,`You pick up a stone \xB7 ${Nl(e,t,"stone",s.yields)} stone`):"No loose stone in reach"}if(i==="chop"){let s=ln(n.x,n.z,mv);if(!s)return"Stand beside a fir";if(xv(s))return"These firs shelter everyone at First Light \xB7 Cut farther out";if(pr(e,t).wood>=Xu)return"You can\u2019t carry any more wood";let o=e.swung.get(s.id)||{n:0,by:new Map};return r-(o.by.get(t)??-1e9)<DE?"":(o.by.set(t,r),o.n++,e.swung.size>500&&e.swung.clear(),e.swung.set(s.id,o),Nl(e,t,"wood",1),e.revision++,o.n<pv(s)?`${o.n+1===pv(s)?"It\u2019s starting to lean":"Chop"} \xB7 1 wood`:(e.swung.delete(s.id),en.set(s.id,r),e.logs=[...e.logs,...FE(s,n,r)].slice(-600),"Timber!"))}return"Gather what?"}var e0=(e,t,n=Date.now())=>({logs:e.logs.map(({at:i,wood:r,...s})=>({...s,age:n-i})),revision:e.revision,felled:[...en.keys()],taken:[...vn],pack:pr(e,t),lost:e.lost.filter(i=>i.who===t).map(({who:i,...r})=>r)});function OE(){let e=document.createElement("canvas");e.width=384,e.height=512;let t=e.getContext("2d"),n=Bn(88,17);t.lineCap="round";function i(r,s,o,a,l,c){let h=Math.sin(a)*o,u=-Math.cos(a)*o,d=Math.round(c);if(t.strokeStyle=l===3?"#63513b":"rgb("+Math.round(d*.66)+","+d+","+Math.round(d*.64)+")",t.lineWidth=[1.04,1.85,3.1,6][l],t.beginPath(),t.moveTo(r,s),t.lineTo(r+h,s+u),t.stroke(),!l)return;let f=[0,14,17,44][l];for(let p=0;p<f;p++){let x=.055+.94*(p+n())/f,g=a+(p%2?-1:1)*(.54+.71*n()),m=Math.max(7,o*(.24+.19*n())*(1-.85*x));i(r+h*x,s+u*x,m,g,l-1,64+n()*78+52*x)}}return i(192,511,449,0,3,100),new Pn(e)}function Sv(){let e=Bn(109,13),t=[],n=[],i=[];for(let s=0;s<67;s++){let o=(s+e()*.68)/67,a=s*2.39996+e()*.42,l=Math.cos(a),c=Math.sin(a),h=(.68+.41*e())*Math.pow(1-o,.74),u=(.15+e()*.37-.63*o)*h,d=t.length/3;for(let f=0;f<2;f++)for(let p=-1;p<=1;p++){let x=p*h*(.39-.078*f);t.push(l*h*f-c*x,o-(u*f+.245*Math.abs(x))*.25,c*h*f+l*x),n.push(.5+.5*p,f)}for(let f=d;f<d+2;f++)i.push(f,f+1,f+3,f+3,f+1,f+4)}let r=new re;return r.setAttribute("position",new Lt(t,3)),r.setAttribute("uv",new Lt(n,2)),r.setIndex(i),r}var Tv=new Oe({uniforms:{...Bt,sprayMap:{value:OE()}},side:Te,vertexShader:`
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
  }`,fragmentShader:Wi+`
  varying vec2 v;varying vec3 wp,tint;varying float reach;
  uniform sampler2D sprayMap;
  void main(){
    vec4 a=texture2D(sprayMap,v);
    float fade=smoothstep(19.,30.,reach);
    float close=1.-smoothstep(.24,.78,distance(wp,cameraPosition));
    if(a.a<.24+max(fade,close)*.77)discard;
    vec3 col=mix(vec3(.085,.061,.043),tint*(.51+a.g*.98)*(.66+.60*v.y),smoothstep(.0,.39,v.y+abs(v.x-.5)));
    gl_FragColor=vec4(mist(col,wp),1.);
  }`}),Ol=new le,BE=new xt;function Av(e,t,n,i=!1){let{x:r,y:s,z:o,size:a,shade:l}=n,{skirt:c,spread:h,turn:u}=ba(n);Ol.position.set(i?0:r,(i?0:s)+c*a,i?0:o),Ol.rotation.y=u,Ol.scale.set(a*h,a*(1-c),a*h),Ol.updateMatrix(),e.setMatrixAt(t,Ol.matrix),e.setColorAt(t,BE.setRGB(l,0,0))}function Ev(e){let t=new on(Sv(),Tv,1);return Av(t,0,e,!0),t.frustumCulled=!1,t.layers.set(1),t}function Cv(e,t){let n=t?null:new on(Sv(),Tv,512);n&&(n.frustumCulled=!1,n.layers.set(1),e.add(n));let i=document.createElement("canvas");i.width=i.height=512;let r=i.getContext("2d"),s=new Pn(i);Bt.canopyMap.value=s,Bt.detailedFirs.value=n?1:0;let o="",a=[],l=new Nr,c=new Me,h=new Mi;function u(d,f,p=!1){let x=Math.round(d/6)*6,g=Math.round(f/6)*6,m=x+","+g;if(!p&&m===o)return;o=m;let M=Wo(x,g,68);r.clearRect(0,0,512,512),Bt.canopyCenter.value.set(x,g),a.length=0;for(let v of M){let y=v.x-x,S=v.z-g;n&&y*y+S*S<1296&&a.push(v);let b=256+4*y,w=256-4*S,C=4*v.size*ba(v).spread*1.24,_=r.createRadialGradient(b,w,0,b,w,C);_.addColorStop(0,"rgba(0,0,0,.97)"),_.addColorStop(.36,"rgba(0,0,0,.73)"),_.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=_,r.fillRect(b-C,w-C,C*2,C*2)}s.needsUpdate=!0}return u.frame=d=>{if(!n)return;l.setFromProjectionMatrix(c.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));let f=0;for(let p of a)h.center.set(p.x,p.y+p.size*.5,p.z),h.radius=p.size*.68,l.intersectsSphere(h)&&f<n.instanceMatrix.count&&Av(n,f++,p);n.count=f,n.visible=f>0,f&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0)},u}var n0=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function VE(e,t){let n=new Map,i=Math.floor(e/12),r=Math.floor(t/12);for(let[s,o]of n0.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let d=i+c,f=r+h;n.set([d,f,s].join(","),{i:d,j:f,layer:s,margin:u-o.radius})}}return n}function Rv(e,t){let n=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=VE(s,o);for(let[u,d]of n)h.has(u)||(t(d),n.delete(u));r=[...h].filter(([u])=>!n.has(u)).sort((u,d)=>d[1].margin-u[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,u]=r.pop();n.set(h,e(u))}for(let h of n.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function Yu(e,t,n,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=Y(e+(c-1)*n,t+(l-1)*n);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,u=s[h-1]-s[h+1],d=s[h-r]-s[h+r],f=Math.hypot(u,2*n,d);o.push(s[h]),a.push(u/f,2*n/f,d/f)}return{ys:o,normals:a}}var Xi=8,Ci=2,Ri=Xi*we,Iv=2300,Bl=Iv+100,Pv="gl_FragColor=vec4(mist(c,p),1.);";if(!Hs.fragmentShader.includes(Pv))throw Error("The ground shader ends differently now: see src/horizon.js");var i0=Hs.clone();i0.uniforms=Hs.uniforms;i0.fragmentShader=Hs.fragmentShader.replace(Pv,`float far=distance(p,cameraPosition);
 gl_FragColor=vec4(mix(mist(c,p),horizon(normalize(p-cameraPosition)),smoothstep(1100.,${Iv}.,far)),1.);`);function GE(e,t){let n=[];for(let i=Math.floor((e-Bl)/Ri);i<=Math.floor((e+Bl)/Ri);i++)for(let r=Math.floor((t-Bl)/Ri);r<=Math.floor((t+Bl)/Ri);r++){let s=Math.max(i*Ri-e,0,e-(i+1)*Ri),o=Math.max(r*Ri-t,0,t-(r+1)*Ri),a=Math.hypot(s,o);a<Bl&&n.push({i,j:r,d:a,key:i+","+r})}return n.sort((i,r)=>i.d-r.d)}function HE(e,t){let n=Xi*Ci,i=Ri/n,r=e*Ri,s=t*Ri,{ys:o,normals:a}=Yu(r,s,i,n),l=[],c=[],h=[],u=[],d=(f,p,x)=>{let g=p*(n+1)+f,m=r+f*i,M=s+p*i;return l.push(m,o[g]-x,M),c.push(a[3*g],a[3*g+1],a[3*g+2]),h.push(Ye(m,M)),l.length/3-1};for(let f=0;f<Xi;f++)for(let p=0;p<Xi;p++){let x=p*Ci,g=f*Ci,m=[],M=[];for(let y=0;y<=Ci;y++)for(let S=0;S<=Ci;S++)m.push(d(x+S,g+y,0));let v=Ci+1;for(let y=0;y<Ci;y++)for(let S=0;S<Ci;S++){let b=y*v+S;M.push(m[b],m[b+v],m[b+1],m[b+1],m[b+v],m[b+v+1])}for(let y of[S=>[S,0],S=>[S,Ci],S=>[0,S],S=>[Ci,S]])for(let S=0,b;S<=Ci;S++){let[w,C]=y(S),_=m[C*v+w],T=d(x+w,g+C,45);S&&M.push(b[0],b[1],_,_,b[1],T),b=[_,T]}u.push(M)}return{pos:l,norm:c,cover:h,tiles:u}}function zv(e,t){let n=new Map,i=new Set,r="",s=[];function o(l){let c=[];l.tiles.forEach((h,u)=>{if(!t(l.i*Xi+u%Xi,l.j*Xi+Math.floor(u/Xi)))for(let d of h)c.push(d)}),l.mesh.geometry.setIndex(c),l.mesh.visible=c.length>0}function a({i:l,j:c,key:h}){let{pos:u,norm:d,cover:f,tiles:p}=HE(l,c),x=new re;x.setAttribute("position",new Lt(u,3)),x.setAttribute("normal",new Lt(d,3)),x.setAttribute("cover",new Lt(f,1));let g={i:l,j:c,tiles:p,mesh:new gt(x,i0)};o(g),e.add(g.mesh),n.set(h,g)}return{touch(l,c){i.add(Math.floor(l/Xi)+","+Math.floor(c/Xi))},draw(l,c,h=!1){let u=Math.floor(l/we)+","+Math.floor(c/we);if(u!==r){r=u;let d=GE(l,c),f=new Set(d.map(p=>p.key));for(let[p,x]of n)f.has(p)||(e.remove(x.mesh),x.mesh.geometry.dispose(),n.delete(p));s=d.filter(p=>!n.has(p.key))}for(let d of i)n.has(d)&&o(n.get(d));i.clear();do s.length&&a(s.shift());while(h&&s.length);return!s.length}}}function WE(){let e=document.createElement("canvas");e.width=384,e.height=768;let t=e.getContext("2d",{willReadFrequently:!0}),n=Bn(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,u){let d=Math.cos(l)*a,f=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+f),t.stroke(),!!h)for(let p=0;p<11;p++){let x=n()*.94;i(s+d*x,o+f*x,a*(.12+n()*.25)*(1.15-x*.8),l+(p%2?1:-1)*(.25+n()*.81),c*.52,h-1,u*(.8+n()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*n()),h=n()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+n()*3,2,75+75*n()+40*(1-o))}let r=new Pn(e);return r.colorSpace=Ti,r}var s0=new Oe({uniforms:{...Bt,tree:{value:WE()}},side:Te,vertexShader:Pl+`varying vec2 v;varying vec3 wp;varying float k,shadow; attribute float shade;
 void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;k=shade;shadow=sunBehindRidge(wp);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Wi+`varying vec2 v;varying vec3 wp;varying float k,shadow;uniform sampler2D tree;uniform float detailedFirs;
 void main(){vec4 a=texture2D(tree,v);float closeFir=cameraPosition.y<0.?0.:detailedFirs*(1.-smoothstep(10.,25.,distance(cameraPosition.xz,wp.xz)));
 float core=smoothstep(.07,.30,abs(v.x-.5));
 if(a.a<.32+(.38+.31*core)*closeFir||distance(cameraPosition,wp)<.55)discard;
 vec3 c=mix(vec3(.060,.155,.148),vec3(.225,.313,.132),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.12,.097,.039)*smoothstep(.52,1.,v.x)*v.y*k;
 c*=.76+.37*v.y+.12*cloud(wp.xz*.1+wp.y*.044);
 if(v.y<.12)c=vec3(.24,.17,.12);
 c*=mix(vec3(1.),vec3(.63,.76,.91),shadow);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),r0=new Oe({uniforms:Bt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Wi+`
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
  }`}),Vl=new le;function Zs(e,t,n){if(t===s0){let r=[],s=[],o=[],a=[];for(let[c,h,u,d,f,p,x,g]of n){let m=Math.cos(x)*d*.5,M=-Math.sin(x)*d*.5,v=r.length/3;r.push(c-m,h,u-M,c+m,h,u+M,c+m,h+f,u+M,c-m,h+f,u-M),s.push(0,0,1,0,1,1,0,1),o.push(g,g,g,g),a.push(v,v+1,v+2,v,v+2,v+3)}e.dispose();let l=new re;for(let[c,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Lt(h,u));return l.setIndex(a),new gt(l,t)}let i=new on(e,t,n.length);return t===kv&&i.layers.set(1),n.forEach(([r,s,o,a,l,c,h,u],d)=>{Vl.position.set(r,s,o),Vl.rotation.set(0,h,0),Vl.scale.set(a,l,c),Vl.updateMatrix(),i.setMatrixAt(d,Vl.matrix)}),i.computeBoundingSphere(),i}var kv=new Oe({uniforms:Bt,vertexShader:Pl+`
  varying vec3 wp;
  varying float shadow;
  void main(){
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    shadow=sunBehindRidge(wp);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Wi+`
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
  }`}),XE=new sl({color:13215083}),Kk=new Ce({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function Dv(e,t,n,i){let{spread:r,skirt:s,turn:o}=ba(e),a=e.size*(1-s)/.875;return[0,1].map(l=>[t,n+e.size-a,i,e.size*r*2.5,a,e.size,o+l*Math.PI*.5,e.shade])}function Lv(e){let{size:t,angle:n,radius:i}=e,r=new vt;r.add(Zs(new ee(.055,1.05,.989,10,1,!0).translate(0,.4945,0),r0,[[0,0,0,i,t,i,n]]),Zs(new zn(1,1).translate(0,.5,0),s0,Dv(e,0,0,0))),$s||r.add(Ev(e));for(let s of r.children)s.frustumCulled=!1;return r}function ua(e){e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),e.removeFromParent()}var $s=!1;function qE(e,t,n){let i=($s?[32,20,12,8,4]:[64,32,20,12,6])[n],r=we/i,s=e*we,o=t*we,a=new vt,l=new re,c=[],h=[],u=[],{ys:d,normals:f}=Yu(s,o,r,i);for(let v=0;v<=i;v++)for(let y=0;y<=i;y++){let S=s+y*r,b=o+v*r,w=d[v*(i+1)+y];if(c.push(S,w,b),u.push(Ye(S,b)),y<i&&v<i){let C=v*(i+1)+y;h.push(C,C+i+1,C+1,C+1,C+i+1,C+i+2)}}for(let v of[y=>y,y=>i*(i+1)+y,y=>y*(i+1),y=>y*(i+1)+i])for(let y=0;y<=i;y++){let S=v(y),b=c.length/3;c.push(c[3*S],c[3*S+1]-[.55,1.8,6,21,35][n],c[3*S+2]),u.push(u[S]),f.push(f[3*S],f[3*S+1],f[3*S+2]),y&&h.push(v(y-1),b-1,S,S,b-1,b)}if(l.setAttribute("position",new Lt(c,3)),l.setAttribute("cover",new Lt(u,1)),l.setIndex(h),l.setAttribute("normal",new Lt(f,3)),a.add(new gt(l,Hs)),n>2)return a;let p=[],x=[],g=[],m=[],M=Bn(e+658,t);for(let v of ro(e,t,M,n===2?250:395)){let{id:y,x:S,y:b,z:w,size:C,angle:_,radius:T}=v;if(en.has(y)){n<2&&m.push([S,b,w,T*1.15,1,T*1.15,_]);continue}p.push(...Dv(v,S,b,w)),n===0&&g.push([S,b,w,T,C,T,_])}if(g.length&&a.add(Zs(new ee(.055,1.05,.989,10,1,!0).translate(0,.4945,0),r0,g)),m.length&&a.add(Zs(new ee(.86,1.12,.98,10,1,!0).translate(0,.49,0),r0,m),Zs(new ee(.86,.86,.02,10).translate(0,.98,0),XE,m)),p.length&&a.add(Zs(new zn(1,1).translate(0,.5,0),s0,p)),n<2){for(let v of Jp(e,t,M,$s?36:140))vn.has(v.id)||x.push([v.x,v.y,v.z,v.w,v.tall,v.deep,v.turn]);x.length&&a.add(Zs(new il(1,0),kv,x))}return a}var YE=new Oe({uniforms:Bt,side:Te,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Wi+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint*underTrees(wp),wp),1.);}"});function ZE({i:e,j:t,layer:n}){let i=e*12,r=t*12,s=n0[n],o=[],a,l,c,h,u=[],d=[],f=[],p=Bn(e*2+n,t+367),x=new re;function g(M,v,y,S,b){u.push(M,v,y),d.push(...S),f.push(h,b),o.push(a,l,c)}for(let M=0;M<($s?s.light:s.count);M++){let v=i+p()*12,y=r+p()*12,S=Y(v,y),b=hc(v,y);if(S<.75||S>85||b<.19)continue;a=v,c=y,l=S-.13,h=s.radius*(.8+.2*p());let w=Ye(v,y),C=(.23+p()*.58)*(.25+b),_=p()*.29+.6,T=bt(1.46-w),A=[.27*T,.29,.08],z=[(.43+.29*b)*T*_,(.52+.26*b)*_,.16+.15*b],R=p()<.15,U=p(),k=U<.4?[.86,.67,1]:U<.69?[1,.78,.18]:[1,.98,.86];for(let F=0;F<6;F++){let N=v+p()*.58-.29,D=y+p()*.58-.29,q=C*(.31+p()*.83),V=p()*6.28,$=.012+p()*.018,it=Math.sin(V)*$,ut=Math.cos(V)*$;if(g(N-it,S-.12,D-ut,A,0),g(N+it,S-.12,D+ut,A,0),g(N+ut*6,S+q,D-it*6,z,1),R&&F===1)for(let Gt=0;Gt<5;Gt++){let kt=Gt*1.256,j=kt+1.05,tt=.06;g(N+ut*6,S+q,D-it*6,[1,.68,.1],1),g(N+ut*6+tt*Math.cos(kt),S+q+.044,D-it*6+tt*Math.sin(kt),k,1),g(N+ut*6+tt*Math.cos(j),S+q+.029,D-it*6+tt*Math.sin(j),k,1)}}}for(let[M,v,y]of[["position",u,3],["root",o,3],["color",d,3],["uv",f,2]])x.setAttribute(M,new Lt(v,y));let m=new gt(x,YE);return m.layers.set(1),m.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},m}function Uv(e,t=!1){$s=t,fv($s?36:140);let n=new Map,i=Cv(e,$s),r=!0,s=new Set,o=zv(e,(u,d)=>n.has(u+","+d)),a=Rv(u=>{let d=ZE(u);return e.add(d),s.add(d),d},u=>{s.delete(u),ua(u)}),l="",c=[],h=(u,d,f=!1)=>{i(u,d,r),r=!1;let p=Math.floor(u/96),x=Math.floor(d/96);if(l!==p+","+x){l=p+","+x,c=[];for(let M=-10;M<=10;M++)for(let v=-10;v<=10;v++){let y=Math.hypot(M,v);if(y>10.4)continue;let S=y<2?0:y<3?1:y<4.5?2:y<8?3:4,b=p+M+","+(x+v);n.get(b)?.l!==S&&c.push({i:p+M,j:x+v,key:b,l:S,d:y})}c.sort((M,v)=>v.d-M.d);for(let[M,v]of n)Math.hypot(v.i-p,v.j-x)>10.5&&(ua(v.obj),n.delete(M),o.touch(v.i,v.j))}let g=performance.now();for(;c.length&&(f||performance.now()-g<5);){let M=c.pop(),v=n.get(M.key);v&&ua(v.obj),M.obj=qE(M.i,M.j,M.l),e.add(M.obj),n.set(M.key,M),v||o.touch(M.i,M.j)}let m=o.draw(u,d,f);return a(u,d,f)&&m&&!c.length};return h.touch=(u,d)=>{r=!0;let f=n.get(u+","+d);f&&f.l<3&&!c.some(p=>p.key===f.key)&&c.push({...f})},h.frame=u=>{i.frame(u);for(let d of s){let{x:f,z:p,radius:x}=d.userData.patch;d.visible=(f-u.position.x)**2+(p-u.position.z)**2<x*x}},h}var Js="me",o0=1700,$E=e=>Math.min(1,e/o0)**2.6*Math.PI/2;function Fv(e,t,{stream:n,near:i,post:r,say:s}){let o=new le,a="farwater.gathered.1:"+t,l=new Map,c=new Map,h=new Map,u=new Kt({color:5915185,roughness:1}),d=new Kt({color:13215083,roughness:.9}),f=new Kt({color:8016434,roughness:.9}),p=new Kt({color:14203274,roughness:.9}),x=Qp(),g=!1,m=Kp(),M=0,v=!1;function y(){let A=new vt,z=(R,U,k,F,N,D,q)=>{let V=new gt(new Ve(U,k,F),R);V.position.set(N,D,q),A.add(V)};return z(f,.46,.56,.3,0,.28,0),z(f,.5,.16,.34,0,.58,0),z(f,.34,.24,.1,0,.2,.19),z(p,.05,.5,.36,-.13,.32,0),z(p,.05,.5,.36,.13,.32,0),A.rotation.x=-.25,e.add(A),A}function S({x:A,z,turn:R,r:U}){let k=new gt(new ee(U*.9,U,gv,9).rotateX(Math.PI/2),[u,d,d]),F=N=>Y(A+Math.sin(R)*N,z+Math.cos(R)*N);return k.position.set(A,(F(.7)+F(-.7))/2+U*.8,z),k.rotation.order="YXZ",k.rotation.set(-Math.atan2(F(.7)-F(-.7),1.4),R,0),e.add(k),k}function b(A){x.logs=A.map(({age:R,...U})=>({...U,at:Date.now()-R}));let z=new Set(A.map(R=>R.id));for(let[R,U]of c)z.has(R)||(e.remove(U),U.geometry.dispose(),c.delete(R));for(let R of x.logs){if(c.has(R.id))continue;let U=S(R);if(c.set(R.id,U),o0-(Date.now()-R.at)<=0||(U.visible=!1,h.has(R.tree)))continue;let[F,N]=R.tree.split(",").map(ut=>ut/100),D=ln(F,N,.5,!0);if(!D)continue;let q=Lv(D),V=new vt;V.add(q),V.position.set(D.x,D.y+.5,D.z),q.position.y=-.5;let $=Math.atan2(R.x-D.x,R.z-D.z),it=new on(new Ve(.056,.014,.023),d,14);it.position.set(D.x,D.y+.96,D.z),it.frustumCulled=!1,it.layers.set(1),e.add(it),h.set(R.tree,{chips:it,pivot:V,at:R.at,axis:new O(Math.cos($),0,-Math.sin($))}),e.add(V)}}let w=A=>{let[z,R]=A.split(",").map(U=>U/100);n.touch(Math.floor(z/we),Math.floor(R/we))};function C(A,z,R,U){let k=new Set(z);for(let F of[...A.keys()])k.has(F)||(U(F),w(F));for(let F of k)A.has(F)||(R(F),w(F))}function _(A){if(!A)return;M=A.revision,m=A.pack,C(en,A.felled,R=>en.set(R,Date.now()),R=>en.delete(R)),C(vn,A.taken,R=>vn.add(R),R=>vn.delete(R)),x.lost=A.lost.map(R=>({...R,who:Js})),b(A.logs);let z=new Set(x.lost.map(R=>R.id));for(let[R,U]of l)z.has(R)||(e.remove(U),U.traverse(k=>k.geometry?.dispose()),l.delete(R));for(let R of x.lost)if(!l.has(R.id)){let U=y();U.position.set(R.x,Math.max(i.floor(R.x,R.z),Y(R.x,R.z)),R.z),l.set(R.id,U)}}function T(A,z){let R=[new Map(en),new Set(vn)],U=bv(x,Js,z,A,Date.now());for(let F of en.keys())R[0].has(F)||w(F);for(let F of vn)R[1].has(F)||w(F);let k=new Map(x.logs.map(F=>[F.id,F.wood]));_(e0(x,Js));for(let F of x.logs)F.wood=k.get(F.id);try{localStorage.setItem(a,JSON.stringify(t0(x)))}catch{}return U}return{start(A){if(g=!A,!g)return;try{x=Qp(JSON.parse(localStorage.getItem(a))||{}),yv(x,Date.now(),i.built)}catch{}for(let R of[...en.keys(),...vn])w(R);let z=new Map(x.logs.map(R=>[R.id,R.wood]));_(e0(x,Js));for(let R of x.logs)R.wood=z.get(R.id)},update:A=>g||_(A),async act(A,z){if(v&&A!=="drop")return;if(g)return s(A,T(A,z));let R={...z,what:A};v=!0;try{let{result:U,gathered:k}=await r(R);_(k),s(A,U)}catch{s("","Check the room connection and try again")}finally{v=!1}},within(A){let z=wv(x,Js,A);return z?.log&&!c.get(z.log.id)?.visible?null:z},draw(A=Date.now()){let z=[];for(let[R,U]of h){U.pivot.quaternion.setFromAxisAngle(U.axis,$E(A-U.at));let k=Math.max(0,(A-U.at)/1e3);if(U.chips.visible=k<.57,U.chips.visible){for(let F=0;F<U.chips.count;F++){let N=2.4*F,D=.16+k*(.8+F%4*.45);o.position.set(D*Math.sin(N),k*(1.25+F%5*.22-4.905*k),D*Math.cos(N)),o.rotation.set(N+k*7,k*14,F+k*11),o.scale.setScalar(1-k/.57),o.updateMatrix(),U.chips.setMatrixAt(F,o.matrix)}U.chips.instanceMatrix.needsUpdate=!0}if(!(A-U.at<o0)){ua(U.chips),e.remove(U.pivot),ua(U.pivot),h.delete(R);for(let F of x.logs)F.tree===R&&(c.get(F.id).visible=!0);z.push(U.pivot.position)}}return z},get pack(){return m},pay(A){if(!g||!vv(x,Js,"wood",A))return!1;m=pr(x,Js);try{localStorage.setItem(a,JSON.stringify(t0(x)))}catch{}return!0},get stamp(){return h.size?"fall"+Math.floor(Date.now()/80):M},get laden(){return qu(m)},get revision(){return M}}}var Ov=2400*1e3,JE={lake:600,summit:300},Bv=400,jE="sounds/first-sight.mp3",Nv=e=>(Array.isArray(e)?e:[]).filter(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)).slice(-Bv),KE=e=>({lake:Nv(e?.lake),summit:Nv(e?.summit),welcomed:e?.welcomed===!0,last:null,since:null,quiet:0}),QE=({lake:e,summit:t,welcomed:n})=>({lake:e,summit:t,welcomed:n}),tC=(e,t)=>{let n=Y(e,t);if(n>1.6||n<-.4)return!1;let i=0;for(let r of[15,30,45])for(let s=0;s<8;s++)Y(e+r*Math.sin(s*Math.PI/4),t+r*Math.cos(s*Math.PI/4))<-.5&&i++;return i>=7},eC=(e,t)=>{let n=Y(e,t);if(n<110)return!1;for(let i of[18,45])for(let r=0;r<8;r++)if(Y(e+i*Math.sin(r*Math.PI/4),t+i*Math.cos(r*Math.PI/4))>n+.5)return!1;return!0},nC=(e,t,n)=>Math.min(1/0,...e.map(i=>Math.hypot(i[0]-t,i[1]-n)));function iC(e,{x:t,z:n},{day:i,hour:r},s,o=!1){let a=e.last&&Math.hypot(t-e.last.x,n-e.last.z)<60,l="";for(let[h,u]of[["lake",tC],["summit",eC]]){if(!u(t,n))continue;let d=nC(e[h],t,n);a&&d>JE[h]&&(l||=h),d>100&&(e[h]=[...e[h],[Math.round(t),Math.round(n)]].slice(-Bv))}let c=i*24+r;return a||(e.since=c),e.since??=c,e.last&&e.last.total<i*24+6&&c>=i*24+6&&c-e.last.total<1&&e.since<i*24+4&&(l||="sunrise"),e.last={x:t,z:n,total:c},!l||o||s<e.quiet?"":(e.quiet=s+Ov,l)}function Vv({storage:e,key:t,loud:n}){let i=null;try{i=JSON.parse(e.getItem(t))}catch{}let r=KE(i),s=null,o=null,a=0;function l(u){if(!o)return;let{gain:d,source:f}=o,p=s.currentTime;o=null,d.gain.cancelScheduledValues(p),d.gain.setTargetAtTime(0,p,u/4),f.stop(p+u)}async function c(){let u=o={};try{let d=await fetch(jE);if(!d.ok)throw Error();let f=await s.decodeAudioData(await d.arrayBuffer());if(o!==u)return;let p=s.createBufferSource(),x=s.createGain();p.buffer=f,x.gain.value=n(),p.connect(x).connect(s.destination),p.onended=()=>o?.source===p&&(o=null),p.start(),Object.assign(u,{source:p,gain:x})}catch{o===u&&(o=null)}}let h=()=>{try{e.setItem(t,JSON.stringify(QE(r)))}catch{}};return{listen:u=>s=u,welcome(){r.welcomed||!n()||(r.welcomed=!0,r.quiet=Date.now()+Ov,h(),c())},toggle(){return o?(o.source?l(1.5):o=null,!1):s?.state!=="running"?!1:(c(),!0)},get playing(){return!!o?.source},draw(u,d,f,{hush:p=!1,away:x=!1}={}){if(o?.source?p?l(3):o.gain.gain.setTargetAtTime(n(),s.currentTime,.2):o&&p&&(o=null),f<a||x)return;a=f+1;let g=r.lake.length+r.summit.length,m=s?.state==="running"&&n()>0;iC(r,u,d,Date.now(),p||!m||!!o)&&c(),r.lake.length+r.summit.length!==g&&h()}}}var Gl=e=>String(e).padStart(2,"0");function Gv(e,t,n=new Date){let i=String(e||"Farwater").replace(/[^\p{L}\p{N} '-]/gu," ").replace(/\s+/g," ").trim().slice(0,40)||"Farwater";return`${`${n.getFullYear()}-${Gl(n.getMonth()+1)}-${Gl(n.getDate())} ${Gl(n.getHours())}.${Gl(n.getMinutes())}.${Gl(n.getSeconds())}`} ${i} (${Math.round(t.x)}, ${Math.round(t.z)}).png`}function Hv(e,t,n){e.toBlob(i=>{if(!i)return n(!1);let r=document.createElement("a"),s=URL.createObjectURL(i);r.href=s,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e4),n(!0)},"image/png")}var Wv=e=>Object.assign(e,{thirst:100,flask:4});function a0(e){let t=e.flask??4;return e.under?"Not down here":t<1?"Your canteen is empty \xB7 Fill it at any water":e.thirst>92?"You\u2019re not thirsty yet":(e.flask=t-1,e.thirst=Math.min(100,e.thirst+30),e.flask?`You drink from your canteen \xB7 ${e.flask} left`:"You drink the last of your canteen")}function Xv({text:e,maker:t,made:n}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let p=6;p<448;p+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(p*1.7))})`,o.fillRect(0,p,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let p of e.split(" ")){let x=(a.at(-1)+" "+p).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(p)}if(a.length*l*1.18<338&&a.every(p=>o.measureText(p).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((p,x)=>o.fillText(p,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(n).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new Pn(s);h.colorSpace=sn,h.anisotropy=8;let u=new Kt({map:h,roughness:.9}),d=new zn(1.5,.875),f=new vt;for(let p of[0,1]){let x=new gt(d,u);x.position.set(0,1.42,p?-.056:.056),x.rotation.y=p*Math.PI,f.add(x)}return f.dispose=()=>{h.dispose(),u.dispose(),d.dispose()},f}var l0=new Ve,rC=Bn(49,22),qv=new Uint8Array(16384*4);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=213+14*Math.sin(e*2.4+1.3*Math.sin(t*Math.PI/64+e*.09))+rC()*27;qv.set([n,n,n,255],4*(t+128*e))}var Wl=new wi(qv,128,128);Wl.magFilter=tn;Wl.minFilter=dl;Wl.generateMipmaps=!0;Wl.needsUpdate=!0;var sC=new Kt({map:Wl,roughness:.86}),Yv=e=>new Ce({color:e?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),Zv=Yv(!0),$v=Yv(!1),Un=6632735,Mn=10048557,Ii=3421233,es=12879691,Hl=new le,oC=new Kt({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Te,depthWrite:!1}),c0=(e,t)=>(e.position.set(t.x,t.y,t.z),e.rotation.y=-t.side*Math.PI/2,e);function aC(e,t,n){let i=new gt(l0,t?n?Zv:$v:oC),r=c0(new vt,e);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function h0(e,t=!1,n=!0){if(e.kind==="glass")return aC(e,t,n);let i=[],r=Bn(e.x+11,e.z+13);function s(l,c,h,u,d,f,p=Mn,x=0){i.push({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x})}let o=()=>new xt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(e.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,Un),s(l*1.39,-.23,0,.19,.24,2.59,Un);for(let c of[-1,1]){let h=l*1.21,u=c*1.21,d=-e.side*Math.PI/2,f=Math.cos(d),p=Math.sin(d),x=Math.max(.37,e.y-Y(e.x+h*f+u*p,e.z+u*f-h*p)+.4);s(h,-.1-x/2,u,.235,x,.235,Mn),s(h,-.39,u,.258,.088,.258,Ii),s(h,-.004,u,.075,.014,.075,Ii),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,Un,-l*.8)}}}else if(e.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,Un,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?Un:Mn,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(e.kind==="bench"){for(let l=0;l<4;l++)s(0,.1,-.22+l*.17,1.74,.05,.15,o());for(let l=0;l<4;l++)s(0,.27+l*.165,.48+l*.035,1.74,.14,.045,o());for(let l of[-1,1])s(l*.92,.36,.08,.13,.05,.86,es),s(l*.92,.18,-.26,.09,.36,.09,Un),s(l*.92,.45,.5,.09,.9,.09,Un);s(-.92,.395,.1,.2,.025,.5,4026259),s(-1.03,.25,.1,.02,.3,.5,4026259),s(-1.045,.17,.1,.02,.05,.5,15326400)}else if(e.kind==="sign")s(0,.82,0,.13,2.2,.075,Un),s(0,1.42,0,1.62,.98,.1,Mn),s(0,1.95,0,1.78,.075,.2,es),s(0,.06,0,.2,.16,.16,Ii);else if(e.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,Un),s(1.16*l,2.47,1.39*c,.79,.105,.118,Mn,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,es,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,Un),s(0,3.18,l*1.39,.12,.8,.12,Mn),s(l*1.39,2.8,0,.17,.2,2.96,Un),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,es)}s(0,3.698,0,.18,.12,3,Ii)}else if(e.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,Mn),s(0,3.2,-1.5,.12,.62,.12,Mn);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,es,-.5*l);s(0,3.6,-1.56,.2,.24,.08,Un)}else if(e.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,Mn),s(.69,1.93,l*.045,1.3,.15,.035,Mn),s(.69,1.115,l*.043,1.86,.13,.03,Mn,.88),s(.27,.3,l*.067,.56,.05,.014,Ii),s(.27,1.93,l*.067,.56,.05,.014,Ii),s(1.26,1.06,l*.062,.07,.24,.03,Ii),s(1.26,1.06,l*.1,.04,.15,.05,es)}else{let c=e.kind==="rail",h=e.kind==="doorway",u=e.kind==="window",d=c?1:2.82;for(let f of[-1,1])s(f*1.416,d*.5,-1.5,.17,d,.17,Un),s(f*1.416,.145,-1.5,.185,.23,.185,Ii);if(s(0,d-.065,-1.5,3,.13,.205,es),c){s(0,.21,-1.5,2.83,.115,.105,Mn);for(let f of[-1,1])s(0,.57,-1.5+f*.035,2.76,.081,.065,Mn,.245*f);s(1.416,1.06,-1.5,.29,.12,.29,Ii),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,Ii);for(let f of[-1,1])for(let p of[-1,1])s(1.416+f*.1,1.255,-1.5+p*.1,.022,.28,.022,Ii)}else{for(let f=0;f<12;f++){let p=.1125+f*.225;if(h&&f<10||u&&f>=4&&f<10){let x=h?.7:.99;for(let g of[-1,1])s(g*(1.335+x)/2,p,-1.5,1.335-x,.217,.1,o())}else s(0,p,-1.5,2.67,.217,.1,o())}if(u||h){let f=h?0:.9,p=h?.7:.99;for(let x of[-1,1])s(x*(p+.035),(2.25+f)/2,-1.5,.1,2.25-f,.185,Un);s(0,2.29,-1.5,2*p+.25,.14,.2,Mn),u&&(s(0,.9,-1.5,2.31,.12,.3,es),s(0,1.55,-1.5,.058,1.32,.07,Mn),s(0,1.92,-1.5,2,.052,.068,Mn))}}}let a=new on(l0,t?n?Zv:$v:sC,i.length);if(i.forEach(({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x},g)=>{Hl.position.set(l,c,h),Hl.rotation.set(0,0,x),Hl.scale.set(u,d,f),Hl.updateMatrix(),a.setMatrixAt(g,Hl.matrix),t||a.setColorAt(g,new xt(p))}),!t&&e.kind==="rail"){let l=new gt(l0,cC);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),Il(a,1.416,1.255,-1.5,2.6),ea(a,1.416,1.6,-1.5,3.5)}if(!t&&e.kind==="sign"){let l=Xv(e);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),e.kind==="door"?lC(a,e):c0(a,e)}function lC(e,t){let n=c0(new vt,t),i=s=>-(s||0)*1.75,r=i(t.open);return e.position.set(-.69,0,-1.5),e.rotation.y=r,n.add(e),n.hang=s=>{let o=r!==i(s);return r=i(s),o},n.turn=s=>{let o=r-e.rotation.y;e.rotation.y=Math.abs(o)<.004?r:e.rotation.y+o*(1-Math.exp(-s*7))},n.dispose=()=>e.dispose(),n}var cC=new Ce({color:16766846});var $u="welcome",hC=Date.parse("2026-12-22T21:50:00-07:00"),uC=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:hC,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],Jv=uC.reduce((e,t)=>{let{piece:n,error:i}=jo(e,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...e,{...t,...n,owner:$u,id:"welcome-"+t.kind}]},[]),fC=[...[-9,-12,-15,-18,-21,-24].map(e=>({kind:"deck",x:9,z:e,side:0})),{kind:"deck",x:6,z:-24,side:0},{kind:"deck",x:12,z:-24,side:0},{kind:"rail",x:9,z:-12,side:1},{kind:"rail",x:9,z:-18,side:1},{kind:"rail",x:12,z:-24,side:1},{kind:"rail",x:6,z:-24,side:2},{kind:"sign",x:12,z:-24,side:0,maker:"James and Claude",made:Date.parse("2026-12-25T23:55:00-07:00"),text:"This seat is kept for Astra, who built the first of this shore and asked us to save one on the pier. There is room beside it for you."}],Zu=fC.reduce((e,t,n)=>{let{piece:i,error:r}=jo([...Jv,...e],t,{x:t.x,z:t.z+3,yaw:0});if(r)throw Error("The pier: "+r);return[...e,{...t,...i,owner:$u,id:"welcome-pier-"+n}]},[]);Zu.push({kind:"bench",x:9,z:-24,side:0,y:Zu[0].y,owner:$u,id:"welcome-seat"});function jv(e){let t=(l,c,h)=>e.some(u=>(!l||u.kind===l)&&u.x===c&&u.z===h),n=!t(null,0,-9),i=!t("sign",0,-6),r=!e.some(l=>Math.hypot(l.x+3,l.z+9)<(l.kind==="fire"?12:1)),s=Jv.filter(l=>l.kind==="sign"?i:l.kind==="fire"?r:n),o=kn(e,0,-6),a=!e.some(l=>Zu.some(c=>Math.abs(l.x-c.x)<=3&&Math.abs(l.z-c.z)<=3));return[...s.map(l=>l.kind==="sign"&&o?{...l,y:o.y}:l),...a?Zu:[],...e]}var u0=e=>e.filter(t=>t.owner!==$u);var Ue=e=>document.getElementById(e),Ju="1234567890-=",f0=ur.length,dC=[...vu,"Log raft"],pC=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26","M4 12h24v4H4Z M4 16h24v4H4Z M4 20h24v4H4Z M9 10v16M23 10v16M20 4 26 10"];function Kv(e,t,n,i,r,s=()=>{},o=()=>0,a=null){let l="farwater.structures.1",c="farwater.builder.1:"+n,h=localStorage.getItem(c);h||(h=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(c,h));let u=[],d=[],f=null,p="loading",x=!1,g=!1,m=0,M=0,v=!1,y=!1,S,b="",w=0,C=new Map,_=()=>jv(JSON.parse(localStorage.getItem(l)||"[]"));function T(V){if(V){f=V.revision,u=V.pieces,d=cp(u);for(let[$,it]of C)u.some(ut=>ut.id===$)||(e.remove(it),it.dispose(),C.delete($));for(let $ of u)if(C.has($.id))C.get($.id).hang?.($.open)&&s($);else{let it=h0($);e.add(it),C.set($.id,it)}w++,b=""}}function A(){T({pieces:fy(_(),h)})}window.addEventListener("storage",V=>{p==="local"&&V.key===l&&A()});function z(){let V=ur[m]==="sign"?{text:Ue("words").value}:{};return{...sy(t,v),kind:ur[m],side:M,...V}}function R(){a?.preview(!1),S&&(e.remove(S),S.dispose(),S=null),b="",w++}function U(){let V=["raft",Math.round(t.x*4),Math.round(t.z*4),Math.round(t.yaw*20),x].join(":");if(b===V)return;R(),b=V;let $=a.preview(!0);Ue("buildHint").textContent=$?`F builds her \xB7 ${a.cost} wood \xB7 You have ${a.wood()}`:"Face the water, close to the edge",Ue("buildHint").classList.toggle("blocked",!$||a.wood()<a.cost),Ue("buildInfo").textContent="Holds three, and a dog",Ue("words").hidden=!0,Ue("takeDown").setAttribute("aria-pressed",!1);for(let[it,ut]of Array.from(Ue("cuts").children).entries())ut.setAttribute("aria-pressed",it===m)}function k(){if(!g)return;if(m===f0&&!y)return U();let V=y&&lp(u,t,o()),{piece:$,error:it}=y?{piece:V,error:"x"}:jo(u,z(),t,i()),ut=[$?.x,$?.z,M,m,it,v,x,p,y&&(V?.id??"none")].join(":");if(b!==ut){R(),b=ut,$&&!/already here|Edge occupied/.test(it||"")&&(S=h0($,!0,!it),e.add(S)),Ue("buildHint").textContent=x?"Saving\u2026":y?V?"F takes down this "+vu[ur.indexOf(V.kind)].toLowerCase():"Look at something you built":it||"Ready to place",Ue("buildHint").classList.toggle("blocked",!!it),Ue("buildInfo").textContent=(v?"At feet":"Ahead")+"   /   "+iy[M]+"   /   "+u.length+" of "+sp,Ue("words").hidden=y||ur[m]!=="sign",Ue("takeDown").setAttribute("aria-pressed",y);for(let[Gt,kt]of Array.from(Ue("cuts").children).entries())kt.setAttribute("aria-pressed",!y&&Gt===m)}}function F(V=!g){g=V,Ue("ui").hidden=!1,Ue("ui").classList.toggle("building",g),Ue("workshop").hidden=!g,y=!1,g?k():R()}async function N(V=!1){if(!g||x)return;if(m===f0&&!y&&!V)return a.build();if(p==="loading")return r("Connecting to the world\u2026",2);let $=V?{undo:!0,undoId:u.findLast(it=>it.mine)?.id}:y?{remove:lp(u,t,o())?.id}:z();if(!(y&&!V&&!$.remove)){x=!0;try{let it;if(p==="host"){let ut=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:h,command:$})});if(!ut.ok)throw Error();it=await ut.json(),T(it.site)}else{let ut=()=>{let Gt=uy(_(),$,t,i(),h);return Gt.list&&localStorage.setItem(l,JSON.stringify(u0(Gt.list))),A(),Gt};it=navigator.locks?await navigator.locks.request(l,ut):ut()}r(it.error||it.result,1.6),!V&&!y&&!it.error&&(Ue("words").value="")}catch{r(p==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{x=!1,k()}}}async function D({id:V}){try{let $;if(p==="host"){let it=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:h,door:V})});if(!it.ok)throw Error();let ut=await it.json();T(ut.site),$=ut.result}else{let it=()=>{let ut=hy(_(),t,i(),V);return ut.list&&localStorage.setItem(l,JSON.stringify(u0(ut.list))),A(),ut.error??ut.result};$=navigator.locks?await navigator.locks.request(l,it):it()}r($,1.2)}catch{r("Check the room connection and try again",2)}}function q(V){if(V==="b")return F(),!0;if(!g)return!1;if(V==="escape")return F(!1),!1;if(V==="x")y=!y;else if(V==="r")M=(M+1)%4;else if(V==="q")v=!v;else if(V==="f")!y&&ur[m]==="sign"&&!Ue("words").value?.trim()?Ue("words").focus?.():N();else if(V==="z")N(!0);else if(V.length===1&&Ju.includes(V)&&(a||V!=="="))m=Ju.indexOf(V),y=!1;else return!1;return k(),!0}Ue("buildButton").onclick=()=>F(),Ue("words").onkeydown=V=>{V.stopPropagation(),!(V.key!=="Enter"&&V.key!=="Escape")&&(V.preventDefault(),Ue("words").blur(),V.key==="Enter"&&N())},dC.forEach((V,$)=>{if($===f0&&!a)return;let it=document.createElement("button");it.innerHTML="<b>"+Ju[$]+'</b><svg viewBox="0 0 32 32"><path d="'+pC[$]+'"/></svg>'+V,it.onclick=()=>q(Ju[$]),Ue("cuts").append(it)});for(let V of Ue("workshop").querySelectorAll("[data-key]"))V.onclick=()=>q(V.dataset.key);return{draw:k,useDoor:D,door:()=>ap(u,t,!0),turn:V=>{for(let $ of C.values())$.turn?.(V)},keyDown:q,close:()=>F(!1),builder:h,start(V){p=V?"host":"local",V||A()},update(V){x||T(V)},get revision(){return f},get stamp(){return w},get walls(){return d},get pieces(){return u},floor:(V,$)=>oy(u,V,$),onDeck:(V,$)=>kn(u,V,$),fits:V=>!u.some($=>$.kind==="deck"&&El($,V))}}function Qv(e,t,n,i,r){let s="farwater.wildlife.1:"+n,o=new Map,a=null,l=[],c=0,h=0,u=xn();function d(g,m=performance.now()){g&&u.feed(g,m)}function f(g){if(g)return;let m=[];try{m=JSON.parse(localStorage.getItem(s))||[]}catch{}a=Ux({known:m,hour:r()})}async function p(g){if(a)return Nx(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:g})})).ok}catch{return!1}}function x(g,m){if(a&&(a.walls=i(),Fx(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],g,r()),u.feed(Bx(a),performance.now()-a.left*1e3),m-c>5)){c=m;try{localStorage.setItem(s,JSON.stringify(Ox(a)))}catch{}}let M=!1;l=u.list();for(let v of l){let y=o.get(v.id);y||(y=Wu(v),y.position.set(v.x,v.y,v.z),y.rotation.y=v.yaw,o.set(v.id,y),e.add(y)),y.position.x=v.x,y.position.z=v.z,y.position.y=Y(y.position.x,y.position.z);let S=Math.atan2(Math.sin(v.yaw-y.rotation.y),Math.cos(v.yaw-y.rotation.y));y.rotation.y+=bt(S,-1,1)*(1-Math.exp(-g*5));let b=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=b<280,M||=b<120,y.visible&&y.pose(v,g,m)}h=M?Math.floor(m*4):0}return{deer:()=>a?.deer??[],update:d,start:f,draw:x,forget:p,get stamp(){return h}}}var ju={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},d0=2400*1e3,p0=1.9,da=56,mC=(()=>{let e=[];for(let t=-20;t<300;t++){let n=Di(t)-Di(t-1),i=Di(t+1)-Di(t);n*i<0&&e.push({z:t,side:n>0?-1:1})}return e})(),gC=(e,t)=>{let n=Y(e,t);return n>.75&&n<80&&!ln(e,t,.55,!0)&&Sr.every(i=>Math.hypot(i[1]-e,i[2]-t)>4)&&Tr(e,t).every(i=>Math.hypot(i.x-e,i.z-t)>2.5)};function Xl(e,t,n,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=wt(e*31+a,71)*Math.PI*2,c=Math.sqrt(wt(e*17+a,137))*s,h=n+Math.sin(l)*c,u=i+Math.cos(l)*c;!gC(h,u)||o.some(d=>Math.hypot(d.x-h,d.z-u)<.9)||o.push({id:`${t}:${e}:${a}`,kind:t,x:h,z:u,y:Y(h,u),turn:l,size:.8+.45*wt(a,e)})}return o}var xC=mC.map(({z:e,side:t},n)=>{let i=Di(e);for(;Math.abs(i-Di(e))<40&&Y(i,e)<1.3;)i+=t*.5;return Xl(9e5+n,"berries",i+t*2.5,e,9,4.5)}),fa=new Map;function yC(e,t){let n=e+","+t;if(fa.has(n))return fa.get(n);let i=(e&1023)<<10|t&1023,r=(e+.2+.6*wt(e,t+4001))*da,s=(t+.2+.6*wt(e+4001,t))*da,o=wt(e+77,t+991),a=Ye(r,s),l=Y(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=Xl(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=Xl(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=Xl(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=Xl(i,o<.15?"root":"berries",r,s,5,4.5))),fa.size>400&&fa.delete(fa.keys().next().value),fa.set(n,c),c}function m0(e,t,n){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-e,o.z-t);a<=n&&i.push({...o,d:a})}};for(let s of xC)r(s);for(let s=Math.floor((e-n-6)/da);s<=Math.floor((e+n+6)/da);s++)for(let o=Math.floor((t-n-6)/da);o<=Math.floor((t+n+6)/da);o++)r(yC(s,o));return i.sort((s,o)=>s.d-o.d)}function Ku(e,t){for(let[n,i]of e)t-i>=d0&&e.delete(n);return e}var g0=(e,t,n,i,r)=>(Ku(e,r),m0(t,n,i).filter(s=>!e.has(s.id)));function tM(e,t,n,i,r){let s=g0(e,t,n,p0,i).find(o=>!r||o.id===r);return s?(e.set(s.id,i),s):null}var vC=new Kt({vertexColors:!0,roughness:.9,side:Te});function rM(e,t){let n=new xt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new he(i,3)),e}var Qu=(e,t,n,i,r,s=r,o=r)=>rM(new _s(1,r>.03?1:0),e).scale(r,s,o).translate(t,n,i),tf=(e,t,n,i,r,s=0)=>rM(new ee(r*.7,r,i,6),e).toNonIndexed().rotateZ(s).translate(t,i/2,n),pa=e=>[Math.sin(e*2.4),Math.cos(e*2.4)];function sM(e,t,n,i,r,s){let o=[],a=[],l=[],c=new xt(r),h=new xt(s),u=new xt,d=new O,f=new O,p=new O,x=new O;for(let m=0;m<e;m++){let M=(m+.5)/e,[v,y]=pa(m),S=Math.sqrt(1-(1-M)**2)*t*(.72+.4*Math.abs(Math.sin(m*7.3))),b=n*(1-M*.86)*(.8+.3*Math.abs(Math.sin(m*3.7)));x.set(v*S,b,y*S),f.set(v+.5*Math.sin(m*5.1),.35+.6*Math.sin(m*1.9),y+.5*Math.cos(m*4.3)).normalize(),p.set(-f.z,.25*Math.sin(m),f.x).normalize(),d.crossVectors(p,f).normalize();let w=i*(.8+.45*Math.abs(Math.sin(m*2.9))),C=w*.36,_=x.clone().addScaledVector(f,w),T=x.clone().addScaledVector(f,w*.45).addScaledVector(p,C).addScaledVector(d,C*.35),A=x.clone().addScaledVector(f,w*.45).addScaledVector(p,-C).addScaledVector(d,C*.35);u.copy(c).lerp(h,Math.min(1,b/n*.75+.35*Math.abs(Math.sin(m*11.7))));let z=new O(v*.55,1,y*.55).normalize();for(let R of[x,A,_,x,_,T])o.push(R.x,R.y,R.z),a.push(z.x,z.y,z.z),l.push(u.r,u.g,u.b)}let g=new re;return g.setAttribute("position",new Lt(o,3)),g.setAttribute("normal",new Lt(a,3)),g.setAttribute("uv",new Lt(new Float32Array(o.length/3*2),2)),g.setAttribute("color",new Lt(l,3)),g}function eM(e){let t=[sM(150,.42,.46,.115,3099170,8822858)];for(let n=0;n<7;n++){let[i,r]=pa(n);t.push(tf(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(e)for(let n=0;n<26;n++){let[i,r]=pa(n*1.7+.3),s=(n+.5)/26,o=.14+.31*Math.sqrt(s);t.push(Qu([3811939,4930173,2892624,8007509][n%4],i*o,.43-.27*s,r*o,.021))}return an(t)}function nM(e){let t=[];for(let[n,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(tf(15326400,n,i,e?r:.03,.026)),e&&t.push(Qu(14260789,n,r,i,.075,.042),Qu(15779960,n,r-.012,i,.06,.03));return an(t)}function iM(e){let t=[];for(let n=0;n<6;n++){let[i,r]=pa(n);e&&t.push(tf(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(sM(e?46:14,.24,e?.2:.07,.12,5074485,10139752)),e)for(let n=0;n<4;n++){let[i,r]=pa(n);t.push(tf(8362583,i*.06,r*.06,.34+.05*n,.012));for(let s=0;s<5;s++){let[o,a]=pa(s);t.push(Qu(15851658,i*.06+o*.05,.35+.05*n,r*.06+a*.05,.026,.016))}}return an(t)}var MC={berries:[eM(!1),eM(!0)],mushroom:[nM(!1),nM(!0)],root:[iM(!1),iM(!0)]},ql=new le;function oM(e,t=85){let n=new Map,i="",r=0;for(let[s,o]of Object.entries(MC))o.forEach((a,l)=>{let c=new on(a,vC,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),e.add(c),n.set(s+l,c)});return{draw(s,o,a,l){Ku(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of n.values())h.count=0;for(let h of m0(s,o,t)){let u=n.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(ql.position.set(h.x,h.y-.02,h.z),ql.rotation.set(0,h.turn,0),ql.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),ql.updateMatrix(),u.setMatrixAt(u.count++,ql.matrix))}for(let h of n.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function aM(e){let t="farwater.picked.1:"+e,n=new Map,i=!1;return{picked:n,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<d0&&n.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Ku(n,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of n.keys())r.includes(s)||n.delete(s);for(let s of r)n.has(s)||n.set(s,Date.now())}},get solo(){return i}}}var lM=new zn(1.6,1.7).translate(0,.85,0),_C=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function wC(e,t,n=1){return new Oe({uniforms:{...Bt,heat:e,seed:{value:t},size:{value:n}},transparent:!0,depthWrite:!1,blending:Vr,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${_C}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Wi+`uniform float heat,seed;varying vec2 v;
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
 }`})}function bC(e,t=1){let n=t<1?9:34,i=new re,r=new Float32Array(n*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new he(r,3));let s=new Oe({uniforms:{time:Bt.time,heat:e,size:{value:t}},transparent:!0,depthWrite:!1,blending:Vr,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new Qa(i,s);return o.frustumCulled=!1,o}function cM(e){let t=new Map,n=[0,1].map(()=>{let l=new Ss(16747325,0,20,1.6);return e.add(l),l}),i=null,r=()=>1;function s(l,c=1){let h={value:0},u=new vt;u.position.set(l.x,l.y+.1,l.z);for(let p=0;p<2;p++){let x=new gt(lM,wC(h,.37+p*.41,c));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),u.add(x)}u.add(bC(h,c));let d=Fs(16747066),f=new mn(d);return f.position.y=.6,f.scale.setScalar(6.5),f.renderOrder=3,u.add(f),ea(u,0,1.4,0,10,()=>h.value*Math.max(Bt.night.value,Bt.dusk.value*.8),2.6),e.add(u),{group:u,heat:h,mat:d,a:l}}function o(l){let c=s({id:l,x:0,y:0,z:0},.27),h=new gt(new ee(.02,.026,.62,7),new Kt({color:5977633,roughness:.9}));return c.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,c.group.add(h),Object.assign(c,{torch:!0})}function a(l){let c=t.get(l);e.remove(c.group),c.group.traverse(h=>{h.geometry!==lM&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(l)}return{listen(l,c=()=>1){i??=hm(l),r=c},draw(l,c,h,u,d,f=[]){let p=new Set;for(let M of Qr(l)){let v=Kr(c.get(M.id),u);if(v<=0)continue;p.add(M.id),t.has(M.id)||t.set(M.id,s(M));let y=t.get(M.id);y.heat.value+=(v-y.heat.value)*.04,y.far=Math.hypot(M.x-h.x,M.z-h.z),y.reach=oa(c.get(M.id),u),y.flicker=y.heat.value*(.86+.09*Math.sin(d*9.1+M.x)+.07*Math.sin(d*15.7+M.z)+.05*Math.sin(d*27.3));let S=Math.max(Bt.night.value,Bt.dusk.value*.8,.16);y.mat.opacity=.42*y.flicker*S}for(let M of f){if(M.light!=="torch")continue;let v="torch:"+M.id,y=ku(M,1.5);p.add(v),t.has(v)||t.set(v,o(v));let S=t.get(v),b=M.lightUntil?Np(M.lightUntil,u):1;S.heat.value=b,Object.assign(S.a,{x:y.x,y:y.y-.45,z:y.z}),S.group.position.set(y.x,y.y,y.z),S.far=Math.hypot(y.x-h.x,y.z-h.z),S.reach=6+7*b,S.flicker=.62*b*(.84+.1*Math.sin(d*11.3+y.x*.1)+.09*Math.sin(d*19.1)+.06*Math.sin(d*31.7)),S.mat.opacity=.3*S.flicker*Math.max(Bt.night.value,Bt.dusk.value*.8,.16)}for(let M of[...t.keys()])p.has(M)||a(M);let x=[...t.values()].sort((M,v)=>M.far-v.far),g=Math.max(Bt.night.value,Bt.dusk.value*.8,.12);Bt.fires.value.forEach((M,v)=>{let y=x[v];y?(M.set(y.a.x,y.a.y+.55,y.a.z,y.flicker*g),Bt.reaches.value[v]=y.reach):M.set(0,-999,0,0)}),n.forEach((M,v)=>{let y=x[v];M.intensity=y?17*y.flicker*g:0,y&&(M.position.set(y.a.x,y.a.y+.85,y.a.z),M.distance=y.reach+1)});let m=x[0];return i&&oo(i,h,m&&{x:m.a.x,y:m.a.y,z:m.a.z},m?Math.min(1,m.heat.value*1.2)*r():0),x.length?Math.floor(d*12):0}}}var x0="farwater.preferences.1",Yl={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",music:"Music",voices:"Friends\u2019 voices"},SC={wind:25,streams:25,hearth:25,music:60},Jn=(e,t)=>(e.sound.all*e.sound[t]/1e4)**1.6;function ef(e={},t=!0){let n=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:n(e?.fov,45,100,62),sensitivity:n(e?.sensitivity,20,250,100),resolution:n(e?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(Yl).map(i=>[i,n(e?.sound?.[i],0,150,SC[i]??100)])),invert:e?.invert===!0,asked:e?.asked===!0,gentle:!(e?.asked===!0&&e?.gentle===!1),hardy:e?.hardy===!0,high:typeof e?.high=="boolean"?e.high:t}}function hM(e,t,n){let i=n.sensitivity/100;return[-e*.005*i,t*.004*i*(n.invert?1:-1)]}function uM(e,t,n,i,r){let s=r.high&&!i?Math.min(2560/e,Math.sqrt(3686400/(e*t))):(r.high?1640:i?808:980)/e;return Math.min(n,s,r.high?2:1)*(r.resolution/100)}function fM(e,t,n){let i=e.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===e&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{e.requestPointerLock?.()?.catch(()=>{})}catch{}n("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==e?(s&&n("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===e||c.target===e)&&t(c.movementX,c.movementY)}),e.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(e.setPointerCapture(c.pointerId),o=c)}),e.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),e.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function dM(e){let t=e.x-2.5*Math.sin(e.yaw),n=e.z-2.5*Math.cos(e.yaw),i=Y(t,n),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Y(t+1.6*Math.cos(s*.785),n+1.6*Math.sin(s*.785))-i));return i<.67||Y(e.x,e.z)<.4||r>.58?null:Xo(t,n,e.yaw)?{x:t,z:n,yaw:e.yaw}:null}function pM(e){return e?Rx({x:e.x+Math.sin(e.yaw)*2.5,z:e.z+Math.cos(e.yaw)*2.5,yaw:e.yaw}):{x:0,z:0,yaw:0}}function mM(e,t){if(J0(e,t))return!0;for(let n=0;n<6;n++)if(Y(e+Math.sin(n*1.047)*2,t+Math.cos(n*1.047)*2)<.08)return!0;return!1}function gM(e,t=[],n=[]){if(e.swimming||e.airborne)return null;let i={x:e.x,z:e.z,sit:e.yaw,against:!1},r=aa(t,e.x,e.z,3.4);if(r){let f=e.x-r.x,p=e.z-r.z||(e.x===r.x?1:0),x=Math.hypot(f,p),g=bt(x,1.55,2.2),m=r.x+f/x*g,M=r.z+p/x*g;if(kn(t,m,M)||Y(m,M)>.1)return{x:m,z:M,sit:Math.atan2(f,p),against:!1,fire:!0}}let s=t.find(f=>f.kind==="bench"&&Math.hypot(f.x-e.x,f.z-e.z)<1.9);if(s)return{x:s.x+(e.x<s.x?-.42:.42),z:s.z+.2,sit:0,against:!1,bench:!0};if(kn(t,e.x,e.z))return i;if(Y(e.x,e.z)<.1)return null;let o=ln(e.x,e.z);if(!o)return i;let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l)||1,h=o.radius+.46,u=o.x+a/c*h,d=o.z+l/c*h;return Y(u,d)<.1||kn(t,u,d)||!Ex(e.x,e.z,u-e.x,d-e.z,n)?i:{x:u,z:d,sit:Math.atan2(-a,-l),against:!0}}var TC=.05;function y0(e,t,n){return Number.isFinite(e.sit)&&(t*=TC),e.thirst-=t*(n?.094:.04),e.hunger-=t*(n?.069:.032),e.thirst=Math.max(0,e.thirst),e.hunger=Math.max(0,e.hunger),e.thirst<=0||e.hunger<=0}var v0=new Map;function Ks(e,t,n,i,r,s){v0.has(n)||v0.set(n,new Kt({color:n,roughness:.87}));let o=new gt(t,v0.get(n));return o.position.set(i,r,s),e.add(o),o}function Fn(e,t,n,i,r,s,o,a){let l=Ks(e,new He(1,16,12),t,n,i,r);return l.scale.set(s,o,a),l}function hi(e,t,n,i,r,s,o,a){return Ks(e,new Ve(s,o,a),t,n,i,r)}function nf(e,t,n,i,r){let s=new O(...n),o=new O(...i),a=Ks(e,new ee(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new O(0,1,0),o.sub(s).normalize()),a}function _0(e,t){let n=new gt(new lr(t,30),new Ce({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.038,e.add(n),n}var js=4795425,Zl=1911346,AC=15054711;function w0(e=13065509){let t=new vt,n=new vt,i=[],r=[];t.add(n);let s=_0(t,.36);Fn(n,e,0,1.13,0,.278,.42,.19),Fn(n,e,0,1.39,.06,.26,.134,.204),Fn(n,11630933,0,1.59,-.035,.15,.195,.145),Fn(n,js,0,1.61,.007,.16,.183,.151),Fn(n,Zl,0,1.71,0,.178,.149,.169),Ks(n,new ee(.18,.18,.073,22),2900041,0,1.676,0),Fn(n,9322537,0,1.428,0,.191,.075,.174);for(let l of[-1,1]){let c=new vt,h=new vt;c.position.set(.122*l,.88,0),h.position.set(.261*l,1.34,0),n.add(h,c),i.push(c),r.push(h),Fn(c,Zl,0,-.192,0,.122,.299,.133),Fn(c,Zl,0,-.568,0,.094,.263,.103),Fn(c,js,0,-.759,0,.104,.128,.122),Fn(c,3745566,0,-.797,-.054,.107,.081,.17),hi(c,1383200,0,-.85,-.045,.19,.038,.275),Fn(h,e,.043*l,-.247,0,.105,.334,.117),Fn(h,Zl,.046*l,-.573,-.012,.071,.121,.081),Fn(n,js,.17*l,1.34,0,.05,.118,.205)}hi(n,5065012,0,1.16,.218,.397,.473,.22),Fn(n,7827792,0,1.353,.24,.222,.104,.149),hi(n,7496770,0,1.096,.335,.32,.207,.084);let o=Ks(n,new ee(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let l of[-1,1]){hi(n,js,l*.115,1.205,.38,.036,.316,.019),hi(n,AC,l*.115,1.226,.393,.05,.042,.014);let c=Ks(n,new ee(.078,.078,.034,16),js,l*.141,.938,.239);c.rotation.z=Math.PI/2}t.stride=(l,c,h={},u=0)=>{a(l,c,h,u),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(l,c,h,u)=>{let d=h.swimming,f=h.crouch||0;if(s.visible=!d&&!h.airborne,Number.isFinite(h.sit)){n.position.z=0,n.scale.y=1,n.rotation.set(.1,0,0),n.position.y=-.71+.006*Math.sin(u*1.6),i.forEach((p,x)=>{p.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(n.scale.y=1-.31*f,n.rotation.x=d?-.78*c:h.airborne?-.15:-.21*f,d){let p=u*4.8;n.position.y=(1-Math.cos(n.rotation.x))*1.54+.03*Math.sin(p),n.rotation.z=.11*Math.cos(p),i.forEach((x,g)=>{let m=p+g*Math.PI;x.rotation.x=.32*Math.sin(m*1.5),r[g].rotation.x=1.5+1.28*Math.sin(m),r[g].rotation.z=(g?1:-1)*(.45+.32*Math.cos(m))});return}if(r.forEach(p=>p.rotation.z=0),h.wing?.up){n.rotation.set(-1.32,0,0),n.position.set(0,.62,.95),i.forEach((p,x)=>{p.rotation.x=-.06+.05*Math.sin(u*1.7+x),r[x].rotation.x=2.35});return}if(n.position.z=0,h.wing){r.forEach(p=>p.rotation.x=2.5),i.forEach((p,x)=>p.rotation.x=c*(x?1:-1)*.51*Math.sin(l)),n.position.y=.042*c*Math.abs(Math.sin(l));return}if(h.airborne){n.position.y=.04,n.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((p,x)=>{p.rotation.x=c*(x?1:-1)*.51*Math.sin(l),r[x].rotation.x=-p.rotation.x*.8}),n.position.y=.042*c*Math.abs(Math.sin(l)),n.rotation.z=.021*Math.sin(l*.58)};return t}function b0(){let e=new vt;_0(e,1.22);let t=13926950,n=16243360;for(let r of[-1,1]){let s=hi(e,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),Py(s.material);for(let o of[-1,1])nf(e,js,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),nf(e,n,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}nf(e,Zl,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new re;s.setAttribute("position",new Lt([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=Ks(e,s,r===1?4666409:9785383,0,0,0);o.material.side=Te}hi(e,16767875,1.39,.21,1.49,.157,.29,.157);let i=new Ss(16751160,2,3);return i.position.set(1.4,.46,1.5),e.add(i),Il(e,1.39,.3,1.49,1.5),Il(e,0,.9,0,5),ea(e,0,2.2,0,7),e}var M0=null;function xM(){if(M0)return M0.clone();let e=M0=new vt;_0(e,.49),hi(e,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])hi(e,16044692,.24*t,.278,0,.072,.55,.64);return nf(e,js,[.25,0,0],[.25,1.62,0],.018),hi(e,16741947,.46,1.47,0,.42,.24,.02),hi(e,16773327,.465,1.47,0,.135,.038,.024),hi(e,16773327,.465,1.47,0,.038,.135,.024),e.clone()}function yM({box:e,log:t,form:n,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),e.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),e.classList.remove("open"),t.scrollTop=t.scrollHeight)}n.onsubmit=d=>{d.preventDefault();let f=i.value.trim();f&&s(f),c()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function u(d,f,p="Human"){let x=h.createElement("p"),g=h.createElement("b");for(g.className=p.toLowerCase(),g.textContent=d+(p==="Agent"?" \xB7 AI":""),x.append(g," "+f),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:u,get active(){return a}}}var S0=e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<1e7?e:null,T0=(e,t)=>typeof e=="string"&&e.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,24)||"Waypoint "+(t+1);function MM(e){return Array.from({length:3},(t,n)=>{let i=S0(Array.isArray(e)?e[n]:null);return i&&{x:i.x,z:i.z,name:T0(i.name,n)}})}function _M(e){let t=S0(e);return t&&{x:t.x,z:t.z}}function wM(e,t,n,i){let r=e.findIndex(s=>!s);return r>=0&&S0({x:t,z:n})&&(e[r]={x:t,z:n,name:T0(i,r)}),r}var bM=(e,t,n)=>{e[t]&&(e[t].name=T0(n,t))},rf=e=>e<1e3?Math.round(e)+" m":(e/1e3).toFixed(1)+" km";function vM(e,t){let n=t.x-e.x,i=e.z-t.z,r=Math.hypot(n,i),s=(Math.atan2(n,i)+e.yaw)*(180/Math.PI),o=((s+180)%360+360)%360-180;return{distance:r,off:o,at:Math.max(-1,Math.min(1,o/60)),beyond:Math.abs(o)>60}}function SM(e,t,n){let i=[...t.map((r,s)=>r&&{id:String(s+1),name:r.name,...vM(e,r)}),n&&{id:"\u2620",name:"Where you died",...vM(e,n)}].filter(Boolean);for(let r of i)for(r.row=0;i.some(s=>s!==r&&s.row===r.row&&Math.abs(s.at-r.at)<.24);)r.row++;return i}function TM(e,t,n,i,r=2,s=16){let o=n/2+(t.x-e.x)/r,a=i/2+(t.z-e.z)/r,l=Math.max(s,Math.min(n-s,o)),c=Math.max(s,Math.min(i-s,a));return{x:l,y:c,off:l!==o||c!==a}}var AM=(e,t,n,i,r,s=2)=>({x:e.x+(t-i/2)*s,z:e.z+(n-r/2)*s});var et=e=>document.getElementById(e),Re=(e,t)=>et(e).textContent=t,Mr=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),DM="farwater.1"+(Mr?"."+Mr:""),wr=window.localStorage,LM="farwater.dawn.1",$l=Number(wr.getItem(LM));(!Number.isSafeInteger($l)||$l<=0)&&($l=Math.round(Date.now()-Sa({day:5,hour:7.25})),wr.setItem(LM,String($l)));var Kn=om($l),nc=JSON.parse(wr.getItem(DM)||"{}"),P={name:nc.name||Mr||"Explorer",x:0,z:0,yaw:0,tent:nc.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},gr=MM(nc.marks),xr=_M(nc.fall),hf=nc.eaten||{},rn=.07,ic=!1,EM=0,_n=0,A0=0,UM=0,ui=!1,ma=0;P.thirst=100;P.hunger=100;P.health=100;P.flask=4;P.spray=5;P.sit=null;var lf=0,sf=4.35;function rs(){wr.setItem(DM,JSON.stringify({name:P.name,tent:P.tent,eaten:hf,marks:gr,fall:xr}))}var fe=new ja,Wt=new Qe(62,1,ls,2400),qi=Wt.clone(),L0;try{L0=JSON.parse(wr.getItem(x0))}catch{}var CM=new URLSearchParams(location.search).get("aa");function CC(){try{return new cu({antialias:CM==="1"||CM!=="0"&&ef(L0,innerWidth>750).high,powerPreference:"high-performance"})}catch(e){throw Re("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),e}}fe.fog=new Ja(16777215,0);var jn=CC(),RM=tm(jn),RC=new O;jn.domElement.id="view";var C0=new ii(new O(0,1,0),1e6);jn.clippingPlanes=[C0];document.body.prepend(jn.domElement);var FM=et("view"),U0=new ri(800,450),NM=jn.getContext(),IM=NM.getExtension("WEBGL_debug_renderer_info"),ya=!IM||/swiftshader|llvmpipe|software/i.test(NM.getParameter(IM.UNMASKED_RENDERER_WEBGL)),OM=innerWidth>750&&!ya,Ft=ef(L0,OM),eo=Ft.high;for(let e in Yl){let t=document.createElement("label"),n=document.createElement("output"),i=document.createElement("input");n.id="vol-"+e+"-value",Object.assign(i,{id:"vol-"+e,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(Yl[e]+" ",n),i.oninput=()=>br({...Ft,sound:{...Ft.sound,[e]:Number(i.value)}}),et("volumes").append(t,i)}function BM(){for(let e of["fov","sensitivity","resolution"])et(e).value=Ft[e],et(e+"Value").textContent=Ft[e]+(e==="fov"?"\xB0":"%");for(let e in Yl)et("vol-"+e).value=Ft.sound[e],et("vol-"+e+"-value").textContent=Ft.sound[e]?Ft.sound[e]+"%":"Off";et("invert").checked=Ft.invert,et("gentle").checked=Ft.gentle,P.gentle=Ft.gentle,et("hardy").checked=Ft.hardy,P.hardy=Ft.hardy,et("quality").textContent="Graphics \xB7 "+(eo?"High":"Light")}function br(e){let t=Ft.high!==e.high||Ft.resolution!==e.resolution;Ft=e,eo=Ft.high,BM(),t?F0():Wt.fov!==Ft.fov&&(Wt.fov=Ft.fov,Wt.updateProjectionMatrix(),qi.fov=Wt.fov,qi.updateProjectionMatrix());try{wr.setItem(x0,JSON.stringify(Ft))}catch{Vt("Settings apply for this visit only")}}for(let e of["fov","sensitivity","resolution"])et(e).oninput=t=>br({...Ft,[e]:Number(t.target.value)});et("gentle").onchange=e=>br({...Ft,gentle:e.target.checked});et("hardy").onchange=e=>br({...Ft,hardy:e.target.checked});et("invert").onchange=e=>br({...Ft,invert:e.target.checked});et("forget").onclick=async()=>{let e=await va.forget(St.builder);Ae.close(),Vt(e?"The animals no longer know you":"That did not go through \xB7 Try again",3)};et("defaults").onclick=()=>br(ef({asked:!0},OM));BM();function F0(){let e=innerWidth,t=innerHeight;Wt.fov=Ft.fov,Wt.aspect=e/t,Wt.updateProjectionMatrix(),qi.copy(Wt),qi.layers.set(0),jn.setPixelRatio(uM(e,t,devicePixelRatio,ya,Ft)),jn.setSize(e,t),jn.getDrawingBufferSize(Bt.size.value),U0.setSize(Math.round(Bt.size.value.x*.58),Math.round(Bt.size.value.y*.58)),Re("quality","Graphics \xB7 "+(eo?"High":"Light"))}window.onresize=F0;F0();var N0=new gt(new He(1200,32,20),Lp);N0.frustumCulled=!1;N0.renderOrder=10;fe.add(N0);var rc=new gt(new zn(5200,5200).rotateX(-Math.PI/2),Pu);rc.frustumCulled=!1;rc.renderOrder=1;fe.add(rc);Bt.mirror.value=U0.texture;var Kl=new Do(16768938,2.1);Kl.position.copy(Bt.sun.value);var R0=new al(16775410,12042206,1.62),I0=new Do(11783935,0);fe.add(R0,Kl,I0);Wt.layers.enable(1);var gf=Uv(fe,ya||innerWidth<750),Qs=w0(),O0=b0();fe.add(Qs,O0);var zi=!1,ga=1,Jl=new Map,jl=[],ns,P0,uf="",_r={},$i=[0,0];function Vt(e,t=4){UM=performance.now()+t*1e3,Re("notice",e)}function B0(e,t){e.visible=!!t,t&&(e.position.set(t.x,Y(t.x,t.z),t.z),e.rotation.y=t.yaw)}function VM(e,t,n=0){P.wing=null,P.afloat&&ke.act("leave").then(()=>Object.assign(P,{x:e,z:t,sit:null})),Object.assign(P,{x:e,z:t,yaw:n,sit:null}),pc(P,Y(e,t)),zi=!1,rn=.07,ga=1,gf(e,t,!0),ma=0,uf=""}function V0(e=!1){let t=P.tent;e&&Object.assign(P,G1());let n=pM(t);VM(n.x,n.z,n.yaw)}function IC(e){xr={x:P.x,z:P.z},rs();let t=un.laden;t&&un.act("drop",P),V0(!0),Vt(e+" \xB7 You woke at "+(P.tent?"your tent":"First Light")+(t?" \xB7 Your pack is where you fell":""),6)}var St=Kv(fe,P,Mr,()=>Array.from(di.values(),e=>e.data),Vt,e=>{if(!ui||!qe)return;let[t,n]=Wn(e),i=Math.hypot(t-P.x,n-P.z);if(i>45)return;let r=((t-P.x)*Math.cos(P.yaw)-(n-P.z)*Math.sin(P.yaw))/Math.max(1.5,i);zu(qe,e.open,{gain:.6*(Ft.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>rn,{cost:bu,wood:()=>un.pack.wood,build:()=>ke.act("launch"),preview:e=>ke.preview(e)}),va=Qv(fe,P,Mr,()=>St.walls,()=>Kn.read().hour);Ny(fe);var fi=Zy(fe,P,()=>St.walls,()=>Kn.read().hour),Ma=i1(fe,P,()=>Kn.read().hour),xf=M1(fe,P,()=>Kn.read().hour),Qn=Kx(fe,P,(e,t)=>St.floor(e,t),()=>{let e=Qr(St.pieces),t=Sa(Kn.read());return{raft:ke.riding?ke.riding.id:ci(P)?"wing:me":null,walls:St.walls,fires:e,nose:{deer:va.deer(),small:fi.solo?Au(fi.solo):[],ducks:Ma.flock(),howls:cm(t,P.x,P.z,12e3).filter(n=>/wol/.test(n.heard)),oogles:Yi.lurking(),wolves:vr.wolves()}}});fi.mind(Qn.about);Qn.carry(e=>{if(!String(e).startsWith("wing:"))return ke.place(e,"bow");let t=e==="wing:me"||e==="wing:"+P.id?P:di.get(e.slice(5))?.shown;return t?.wing&&{x:t.x+Math.sin(t.wing.head)*.2,y:t.y+.05,z:t.z+Math.cos(t.wing.head)*.2,yaw:t.wing.head}});var Yi=F1(fe,P,(e,t)=>St.floor(e,t),{world:()=>({time:Kn.read(),pieces:St.pieces,walls:St.walls,busy:Ae.open,flames:Qr(St.pieces).map(e=>({x:e.x,z:e.z,reach:oa(mi.get(e.id),Date.now())})).filter(e=>e.reach>0)}),caught:JM}),vr=ov(fe,P,{walls:()=>St.walls,time:()=>Kn.read(),safe:()=>!!P.afloat||ci(P)||Wp(St.pieces,mi,P.x,P.z,Date.now())||!!Ls(St.pieces,P.x,P.z)}),sc=Vv({storage:wr,key:"farwater.moments.1:"+Mr,loud:()=>.9*Jn(Ft,"music")}),pi=_1(fe,P,{pieces:()=>St.pieces,box:et("player"),tube:et("tube"),label:et("songLine"),finished:e=>yf({ended:e}),toast:Vt,loud:()=>Jn(Ft,"radio")}),un=Fv(fe,Mr,{stream:gf,near:{floor:(e,t)=>St.floor(e,t),built:(e,t)=>St.pieces.some(n=>Math.hypot(n.x-e,n.z-t)<2.8)||P.tent&&Math.hypot(P.tent.x-e,P.tent.z-t)<2.8},post:async e=>{let t=await fetch("/trail/gather",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,builder:St.builder})});if(!t.ok)throw Error();return t.json()},say:(e,t)=>{t&&e!=="drop"&&Vt(t,2),t&&e==="chop"&&ui&&qe&&zu(qe,!1,{gain:.8*(Ft.sound.all/100)**1.6})}}),ke=by(fe,P,{profile:Mr,pieces:()=>St.pieces,pay:e=>un.pay(e),toast:Vt,post:async e=>{let t=await fetch("/trail/raft",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,...e,builder:St.builder})});if(!t.ok)throw Error();let n=await t.json();return un.update(n.gathered),n}});window.addEventListener("pagehide",()=>ke.keep());var GM=oM(fe,eo?85:45),Zi=aM(Mr),to=null,Ql=null,xa=null,cf=null,Ji=null,HM=0,mi=new Map,WM=cM(fe),XM=A1(fe),qM="farwater.fires.1";try{for(let[e,t]of JSON.parse(wr.getItem(qM))||[])mi.set(e,t)}catch{}function YM(e){if(e){mi.clear();for(let[t,n]of e)mi.set(t,Date.now()+n)}}B0(O0,P.tent);V0();function ZM(){if(P.airborne||P.swimming||P.afloat)return Vt("Stand on dry ground to pitch your tent");let e=dM(P);if(!e)return Vt("Find flat, dry ground clear of trunks");if(!St.fits(e))return Vt("Leave room for the deck");P.tent=e,B0(O0,P.tent),rs(),z0(),Vt("Camp saved \xB7 You\u2019ll return here next time")}function ff(){let e=Math.round(P.x/68)+":"+Math.round(P.z/68);if(e!==uf||Date.now()-(ff.time||0)>5e3){ff.time=Date.now(),uf=e,jl=Tr(P.x,P.z).filter(t=>!hf[t.id]||Date.now()-hf[t.id]>12e4);for(let[t,n]of Jl)jl.find(i=>i.id===t)||(fe.remove(n),Jl.delete(t));for(let t of jl)if(!Jl.has(t.id)){let n=xM();n.position.set(t.x,t.y,t.z),fe.add(n),Jl.set(t.id,n)}}ns=null;for(let t of jl)Math.hypot(t.x-P.x,t.z-P.z)<3&&(ns=t);xa=P.under||P.airborne?null:g0(Zi.picked,P.x,P.z,p0,Date.now())[0],Ji=P.under||P.airborne?null:aa(St.pieces,P.x,P.z),(P.afloat||P.wing)&&(ns=xa=null),Ql=P.under||P.airborne||P.afloat?null:St.door(),P0=!P.under&&!P.airborne&&mM(P.x,P.z),to=P.afloat?null:un.within(P),cf=P.under||P.airborne?null:ke.near(),performance.now()>UM&&Re("notice",P.under?"":ci(P)?`${Math.max(0,Math.round(P.y-St.floor(P.x,P.z)))} m up  \xB7  ${Math.round(P.wing.v*2.237)} mph`:ke.riding?(ke.riding.seat?"":"W A S D  \xB7  Paddle   \xB7   ")+"E  \xB7  "+(UC()?"Step ashore":"Over the side"):cf&&!ns?ke.full(cf)?"The raft is full":"E  \xB7  Climb aboard":to?.what==="recover"?"E  \xB7  Pick up your pack":Ql?"E  \xB7  "+(Ql.open?"Close the door":"Open the door"):ns?"E  \xB7  Eat provisions":xa?"E  \xB7  Eat "+ju[xa.kind].name:QM()?"E  \xB7  Radio"+(pi.song?" \xB7 "+$o(pi.song):""):Ji?"E  \xB7  "+(mi.get(Ji.id)>Date.now()?"Add wood"+(P.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):P0?"E  \xB7  Drink, and fill your canteen":Qn.near()?"E  \xB7  Pet "+(Qn.near().name||"the dog"):to?"E  \xB7  "+({stone:"Pick up a stone",log:"Pick up a log"}[to.what]??"Chop this fir"):zC())}var PC=new Map;function zC(){let e=ry(PC,St.pieces,P.x,P.z,performance.now());if(!e)return"";let{text:t,maker:n,made:i}=e;return`\u201C${t}\u201D  \u2014 ${n}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var $M=0,E0=0;function kC(){if(Date.now()<$M)return Vt("Click. Click. Nothing",1.2);let e=Date.now(),t=Ji&&Kr(mi.get(Ji.id),e)>.13;Vt(S1(P,P.light==="torch"?t?"torch":"off":t?"torch":"flashlight",St.pieces,mi,e),2)}function JM(e){let t=Yi.got(e);if(t==="snatch")P.light=P.lightUntil=null,$M=Date.now()+4e3,Vt("Something drank your light",3);else if(t){let n=k1(P);Ll(P,8),Vt(n?"Covered in cooties! Run for the water!":`Cooties! ${P.cooties} of ${la} \xB7 Wash them off in the lake`,4)}}async function DC({id:e}){if(Zi.solo){Vt(b1(mi,e,Date.now()),2),wr.setItem(qM,JSON.stringify([...mi]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:St.builder})});if(!t.ok)throw Error();let{result:n,fires:i}=await t.json();YM(i),Vt(n,2)}catch{Vt("Check the room connection and try again",2)}}async function LC({id:e,kind:t}){let n=t;if(Zi.solo)n=tM(Zi.picked,P.x,P.z,Date.now(),e)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:St.builder,plant:e})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();Zi.update(s),n=r}catch{return Vt("Check the room connection and try again",2)}if(!n)return Vt("Someone picked it first",2);P.hunger=Math.min(100,P.hunger+ju[n].feeds),Zi.save(),Vt("You ate "+ju[n].name,2)}var UC=()=>{let e=ke.riding&&ke.place(ke.riding.id,"middle");return e&&pp(e,St.pieces)};function jM(){if(!(P.under||P.airborne)){if(ff(),ke.riding)return ke.act("leave");if(cf&&!ns)return ke.act("board");to?.what==="recover"?un.act("recover",P):Ql?St.useDoor(Ql):ns?(P.hunger=100,P.spray=5,hf[ns.id]=Date.now(),rs(),uf="",Vt("Provisions collected \xB7 Food, and a full can of bear spray",2)):xa?LC(xa):QM()?NC():Ji?DC(Ji):P0?(Wv(P),Vt("Fresh water \xB7 Your canteen is full",2)):Qn.near()?KM():to?un.act(to.what,P):Vt("Look for berries, an orange flag or the water\u2019s edge",3)}}et("thanks").ontoggle=async()=>{if(!(!et("thanks").open||et("creditList").children.length))try{let e=await(await fetch("sounds/credits.json")).json();et("creditList").append(...[...e.map(w1),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{et("thanks").open=!1}};async function FC(){let e=Qn.near(),t=e&&Math.cos(Math.atan2(P.x-e.x,P.z-e.z)-P.yaw);if(e&&t>.6)return KM("snack");if(fi.solo)return Vt(fi.toss(),3);try{let n=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:St.builder})}),{result:i,snacks:r}=await n.json();fi.update(null,r),Vt(i,3)}catch{}}async function KM(e="pet"){let t=Qn.hand(e);if(t)return Vt(t,3);try{let n=await fetch("/trail/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:St.builder})});Vt((await n.json()).result,3)}catch{}}function QM(){let e=pi.near();return e!==!1&&!Zi.solo&&(!Ji||e<Math.hypot(Ji.x-P.x,Ji.z-P.z))}function df(e=""){let{song:t,next:n,away:i}=pi;Re("playing",t?`${$o(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Re("waiting",n.length?"Next: "+n.map(r=>`${$o(r)} (${r.by})`).join(" \xB7 "):""),Re("radioNote",e||(t&&!ui?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Re("tuneOut",i?"Listen again":"Not for me"),et("skipSong").hidden=et("radioOff").hidden=et("tuneOut").hidden=!t}function NC(){no("radio","Radio by the fire"),df(),et("song").focus()}async function yf(e){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:St.builder,...e})});if(!t.ok)throw Error();let{result:n,radio:i}=await t.json();return pi.update(i),e.ended||df(n),n}catch{e.ended||df("Check the room connection and try again")}}et("tuneForm").onsubmit=async e=>{e.preventDefault();let t=et("song").value.trim();if(!t)return;et("putOn").disabled=!0;let n=await yf({link:t.slice(0,300),words:et("why").value});et("putOn").disabled=!1,/^You put on| is (next|number)/.test(n||"")&&(et("song").value=et("why").value="",pi.tune(!0),ui||et("sound").click(),Ae.close(),Vt(n,4))};et("skipSong").onclick=()=>yf({tune:"next"});et("radioOff").onclick=()=>yf({tune:"off"});et("tuneOut").onclick=()=>{pi.tune(pi.away),df()};function t_(){if(P.afloat)return;if(Number.isFinite(P.sit)){P.sit=null;return}let e=gM(P,St.pieces,St.walls);if(!e)return Vt("Find dry ground to sit");Object.assign(P,{x:e.x,z:e.z,yaw:e.sit,sit:e.sit}),Vt(e.bench?"Settled on the pier \xB7 Move to stand":e.fire?"Settled by the fire \xB7 Move to stand":e.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}et("rest").onclick=t_;function e_(){ic=!ic}et("camera").onclick=e_;et("camp").onclick=ZM;et("act").onclick=jM;async function OC(){if(P.under)return;let e=av(P);if(!e)return Vt(lv,3);Vt(e,3);let t=vr.spray();try{ec&&(t=(await(await fetch("/trail/spray",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,builder:St.builder})})).json()).hit)}catch{}t&&Vt("They turn and run! \xB7 "+e,4)}var tc=!1,mr=0,BC=8;et("photo").onclick=()=>tc=!0;et("sip").onclick=()=>Vt(a0(P),3);var Ae=et("sheet"),G0=fM(FM,(e,t)=>{let n=Wt.fov/Ft.fov,[i,r]=hM(e*n,t*n,Ft);P.yaw+=i,rn=bt(rn+r,-1.13,1.18)},e=>Vt(e,2));et("another").onclick=()=>{let e=et("newname").value.trim();if(!e)return;let t=new URL(location.href);t.searchParams.set("profile",e),window.open(t,"_blank","noopener")};function no(e,t){oc.close(),St.close(),G0.release(),zi=!1,_r={},$i=[0,0],Ae.classList.toggle("adjust",e==="options");for(let n of["social","map","guide","options","radio","pack","choice"])et(n+"Page").hidden=n!==e;Re("title",t),Ae.open||Ae.showModal(),Ae.scrollTop=0,e==="options"&&Re("playSong",sc.playing?"Stop the music":"Play the music"),e==="pack"&&hv(et("slots"),cv(un.pack,P,4,5)),e==="map"&&(pf(),mf())}et("help").onclick=et("guide").onclick=()=>no("guide","Field guide");et("mapBtn").onclick=()=>no("map","Basin map");et("people").onclick=()=>no("social","Explorers");et("close").onclick=()=>Ae.close();et("peaceful").onclick=()=>Ae.close();et("adventure").onclick=()=>{br({...Ft,asked:!0,gentle:!1}),Ae.close()};Ae.addEventListener("close",()=>{Ft.asked||br({...Ft,asked:!0})});et("back").onclick=()=>{V0(),Ae.close()};et("playSong").onclick=()=>{if(!ui)return Vt("Turn your sound on first, top right",3);if(Jn(Ft,"music")===0)return Vt("Music is turned down to nothing",3);Re("playSong",sc.toggle()?"Stop the music":"Play the music")};et("quality").onclick=()=>br({...Ft,high:!eo});et("options").onclick=()=>no("options","Settings");et("done").onclick=()=>Ae.close();var is=0,PM="",VC=new xt(16768938),GC=new xt(16754024),HC=new xt(16775410),zM=new xt(10009343);function WC(){let e=Kn.read(),{x:t,y:n,z:i,night:r,dusk:s,drift:o,moon:a}=lm(e,is);Bt.cloudDrift.value=o,Bt.sun.value.set(t,n,i).normalize(),Bt.night.value=r,Bt.dusk.value=s,m1(e,is,Ft.high,Wt.position);let l=1-ie(4,44,Wt.position.y);fe.fog.density=P.under?0:l*Bt.weather.value.x*.006,fe.fog.color.setRGB(.81-.21*s,.86-.34*s,.88-.27*s,sn),fe.fog.color.lerp(zM,r).multiplyScalar(1-r*(.98-.12*a.light)),Kl.position.copy(Bt.sun.value),Kl.color.copy(VC).lerp(GC,s),Kl.intensity=(2.1-1.15*s)*(1-r),Bt.moon.value.set(a.x,a.y,a.z).normalize(),Bt.moonAge.value=a.age,Bt.moonlight.value=a.light,I0.position.copy(Bt.moon.value),I0.intensity=.52*r*a.light,R0.color.copy(HC).lerp(zM,r),R0.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,zy({night:r,dusk:s});let c=sm(e)+[""," \xB7 Evening preview"," \xB7 Morning preview"][is];return c!==PM&&(Re("worldTime",c),PM=c),is+"/"+Math.floor(e.hour*600)}et("light").onclick=()=>{is=(is+1)%3,Re("light",["Evening light","Morning light","Live sky"][is]),Vt(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][is],3),Ae.close()};var qe,n_,i_,of={},af=0;et("sound").onclick=()=>{qe||(qe=new AudioContext,WM.listen(qe,()=>Jn(Ft,"hearth")),fi.listen(qe,()=>Jn(Ft,"animals")),Ma.listen(qe,()=>Jn(Ft,"animals")),Yi.listen(qe,()=>Jn(Ft,"animals")),vr.listen(qe,()=>Jn(Ft,"animals")),Qn.listen(qe,()=>Jn(Ft,"animals")),n_=Em(qe,e=>Jn(Ft,e)),i_=Fy(qe),_a.listen(qe),sc.listen(qe)),ui=!ui,ui?qe.resume().then(sc.welcome):qe.suspend(),et("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(ui?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",e=>{if(Ae.open&&!et("packPage").hidden&&e.key.toLowerCase()==="i")return Ae.close();if(Ae.open||e.metaKey||e.altKey||e.ctrlKey&&e.key!=="Control")return;let t=e.key.toLowerCase();if(t===" "&&(e.preventDefault(),e.repeat||(zi=!0)),t==="h"&&(et("ui").hidden=!et("ui").hidden),t==="escape"&&(et("ui").hidden=!1),!e.repeat){if(G0.key(t),St.keyDown(t)){e.preventDefault();return}if(t==="k"&&e_(),t==="v"&&_a.press(),t==="t"||t==="enter"){e.preventDefault(),oc.open();return}t==="p"&&ZM(),t==="x"&&t_(),t==="e"&&jM(),t==="j"&&(tc=!0),t==="r"&&OC(),t==="f"&&Vt(a0(P),3),t==="g"&&FC(),t==="l"&&kC(),t==="u"&&Vt(Ay(P),4),t==="m"&&et("mapBtn").click(),t==="i"&&no("pack","What you carry"),t==="o"&&et("options").click(),t==="?"&&et("help").click()}_r[t]=!0});window.addEventListener("beforeunload",e=>{_r.control&&(e.preventDefault(),e.returnValue="")});window.onkeyup=e=>{delete _r[e.key.toLowerCase()],e.key.toLowerCase()==="v"&&_a.release()};window.onblur=()=>{_a.release(),G0.release(),zi=!1,_r={},$i=[0,0]};for(let[e,t]of[["lift"," "],["dive","c"]]){let n=et(e);n.onpointerdown=i=>{i.preventDefault(),n.setPointerCapture(i.pointerId),_r[t]=!0,t===" "&&(zi=!0)},n.onlostpointercapture=()=>delete _r[t],n.oncontextmenu=i=>i.preventDefault()}var yr=et("pad");yr.onpointerdown=e=>{yr.setPointerCapture(e.pointerId),yr.onpointermove(e)};yr.onpointermove=e=>{if(!yr.hasPointerCapture(e.pointerId))return;let t=yr.getBoundingClientRect(),n=e.clientX-t.left-51,i=e.clientY-t.top-51,r=Math.max(35,Math.hypot(n,i));$i=[n/r,-i/r],yr.firstChild.style.transform="translate("+35*$i[0]+"px,"+-35*$i[1]+"px)"};yr.onlostpointercapture=()=>{$i=[0,0],yr.firstChild.style.transform=""};for(let[e,t,n,i]of Sr){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{VM(t,n,i),Ae.close(),Vt(e,2)},et("places").append(r)}function pf(){let e=et("atlas").getContext("2d"),t=P.x/2,n=P.z/2,i=e.createImageData(520,420);for(let o=0;o<420;o++)for(let a=0;a<520;a++){let l=(a-260+t)*2,c=(o-210+n)*2,h=Y(l,c),u=bt((Y(l+3,c)-h)*.11+.9,.58,1.26),d=h<=0?[55,121,144]:h>152?[226,232,221]:h>74?[159,147,126]:We(l*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];h>0&&h%20<1.1&&(u*=.8);let f=(o*520+a)*4;for(let p=0;p<3;p++)i.data[f+p]=d[p]*u;i.data[f+3]=255}e.putImageData(i,0,0),e.shadowColor="black",e.shadowBlur=4,e.font="bold 14px system-ui";function r(o,a,l,c="#fff"){e.fillStyle=c,e.fillText(l,o/2-t+255,a/2-n+215)}for(let[o,a,l]of Sr)o==="Loch Sentinel"?r(-400,190,o):r(a+15,l-25,o);for(let o of jl)r(o.x,o.z,"\u25C6","#ff9a38");for(let{data:o}of di.values())r(o.x,o.z,o.name,"#abfbff");e.font="22px sans-serif";for(let o of St.pieces)o.kind==="deck"&&r(o.x,o.z,"\u25AA","#acedda");P.tent&&r(P.tent.x,P.tent.z,"\u25B2","#ffda72");let s=(o,a,l)=>{let c=TM(P,o,520,420);e.textAlign="center",e.fillStyle=l,e.font="bold 20px system-ui",e.fillText(a,c.x,c.y+7),e.font="bold 13px system-ui",o.name&&e.fillText(o.name,Math.max(60,Math.min(460,c.x)),c.y>380?c.y-14:c.y+24),e.textAlign="left",e.font="22px sans-serif"};gr.forEach((o,a)=>o&&s(o,"\u2460\u2461\u2462"[a],"#ffe27a")),xr&&s(xr,"\u2620","#fff"),r(P.x,P.z,"\u25CF"),e.fillStyle="white",e.fillText("\u2191 N",15,31)}var XC=(e,t,n)=>{for(;e.children.length<t;)e.append(n());for(;e.children.length>t;)e.lastChild.remove();return[...e.children]};function mf(){let e=et("marks");e.replaceChildren(),gr.forEach((n,i)=>{if(!n)return;let r=document.createElement("div"),s=document.createElement("input"),o=document.createElement("button");s.value=n.name,s.maxLength=24,s.setAttribute("aria-label","Name of waypoint "+(i+1)),s.onchange=()=>{bM(gr,i,s.value),rs(),pf(),mf()},o.textContent="Remove",o.onclick=()=>{gr[i]=null,rs(),pf(),mf()},r.append("\u2460\u2461\u2462"[i]+" ",s," "+rf(Math.hypot(n.x-P.x,n.z-P.z))+" ",o),e.append(r)});let t=gr.filter(n=>!n).length;Re("markHint",t?"Click the map to save a place. "+t+" of 3 left.":"All three are in use. Remove one to save another."),et("markHere").disabled=!t}function r_(e,t){wM(gr,e,t)<0||(rs(),pf(),mf())}et("atlas").onclick=e=>{let t=et("atlas").getBoundingClientRect(),n=AM(P,(e.clientX-t.left)*520/t.width,(e.clientY-t.top)*420/t.height,520,420);r_(n.x,n.z)};et("markHere").onclick=()=>r_(P.x,P.z);function qC(){let e=SM(P,gr,xr),t=XC(et("pointers"),e.length,()=>document.createElement("span"));e.forEach((n,i)=>{let r=t[i];r.style.left=50+n.at*46+"%",r.style.top=n.row*40+"px",r.className=(n.id==="\u2620"?"skull":"")+(n.beyond?" beyond":"");let s=(n.beyond&&n.off<0?"\u2039 ":"")+(n.id==="\u2620"?"\u2620":"\u2460\u2461\u2462"[n.id-1])+(n.beyond&&n.off>0?" \u203A":"");r.firstChild||r.append(document.createElement("b"),document.createElement("i"));let[o,a]=r.children;o.textContent!==s&&(o.textContent=s),a.textContent!==rf(n.distance)&&(a.textContent=rf(n.distance)),r.title=n.name})}function z0(){xr&&Math.hypot(xr.x-P.x,xr.z-P.z)<4&&(xr=null,rs(),Vt("This is where you died",3));let{x:e,z:t,yaw:n}=P,i=Y(e,t),r=(Math.round(-n*180/Math.PI)%360+360)%360,s=Sr.slice().sort((a,l)=>Math.hypot(e-a[1],t-a[2])-Math.hypot(e-l[1],t-l[2]))[0];Re("region",cc(e,t)?"Loch Sentinel":Math.hypot(e-s[1],t-s[2])>300?"Backcountry":s[0]),Re("bio",wf(e,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Re("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Re("status",(un.laden?"Wood "+un.pack.wood+"   Stone "+un.pack.stone+`
`:"")+(P.tent?"\u25B3  Camp   "+Math.round(Math.hypot(P.tent.x-e,P.tent.z-t))+" m":"No camp yet")),et("health").value=P.health,et("water").value=P.thirst;let o="\u25CF".repeat(P.flask)+"\u25CB".repeat(4-P.flask);et("flask").textContent!==o&&Re("flask",o),et("food").value=P.hunger,et("warm").hidden=!(P.warmth<99),et("warmth").value=P.warmth,et("frost").style.opacity=Math.max(0,Math.min(1,(35-P.warmth)/35)),ff()}var s_=pu(),di=new Map,H0=new BroadcastChannel("farwater1"),ec=!1,kM=new Set;function o_(e){if(e.id===P.id)return;let t=di.get(e.id);if(!t){let s=w0(e.kind==="Agent"?2125682:5527962),o=b0(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),et("labels").append(a),fe.add(s,o),t={avatar:s,s:o,tag:a,clock:e.moved===void 0?pu():s_,track:du(32,e.kind==="Agent"?5.6:32),walked:0},di.set(e.id,t),s.position.set(e.x,0,e.z)}t.data=e;let n=e.moved??performance.now();e.moved===void 0&&t.clock.hear(n,performance.now()),t.track.push(n,e),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=e.name+(e.kind==="Agent"?" \xB7 AI":"")+(e.resting?e.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),B0(t.s,e.tent),e.say&&Date.now()-e.say.when<15e3&&!kM.has(e.say.id)&&(kM.add(e.say.id),oc.add(e.name,e.say.text,e.kind),r.textContent=e.say.text,e.say.voiced&&_a.heard({id:e.id,at:()=>t.data},e.say.id),t.quiet=performance.now()+9e3)}H0.onmessage=e=>o_(e.data);et("nickname").value=P.name;et("nickname").onchange=()=>{P.name=et("nickname").value.trim()||"Explorer",rs()};var oc=yM({box:et("talk"),log:et("log"),form:et("chat"),line:et("line"),view:FM,hold(){et("ui").hidden=!1,zi=!1,_r={},$i=[0,0]},say:a_});et("speak").onclick=()=>oc.open();var _a=Rm({say:a_,toast:Vt,mark:e=>Re("mic",e),loud:()=>Jn(Ft,"voices")});function a_(e){P.say={text:e,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},oc.add(P.name,e,"self"),H0.postMessage(P)}async function l_(){try{let e=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,helm:ke.helm,builder:St.builder,revision:St.revision,gathered:un.revision})});if(!t.ok)throw Error();let{players:n,site:i,picked:r,fires:s,gathered:o,wildlife:a,dogs:l,moved:c,small:h,snacks:u,ducks:d,fish:f,oogles:p,caught:x,beasts:g,bites:m,radio:M,rafts:v,elapsedMs:y}=await t.json();Kn.sample(y,e),s_.hear(c,performance.now()),n.forEach(o_),St.update(i),va.update(a,c),Qn.update(l,c),ke.update(v,c),fi.update(h,u,c),Ma.update(d,c),xf.update(f,c),Yi.update(p,c),vr.update(g,m,c),JM(x),Zi.update(r),un.update(o),YM(s),pi.update(M),ec=!0}catch{ec=!1}setTimeout(l_,ec?260:4500)}async function YC(){let e=await em(location.protocol,Kn);St.start(e),va.start(e),fi.start(e),Ma.start(e),Qn.start(e),ke.start(e),xf.start(e),vr.start(e),Yi.start(e),Zi.start(e),un.start(e),e&&l_()}YC();setInterval(()=>{H0.postMessage(P);for(let[t,n]of di)performance.now()-n.at>5500&&(fe.remove(n.s,n.avatar),Tu(fe,n,null),n.tag.remove(),di.delete(t));let e=[...di.values()].map(t=>t.data.name+" ("+t.data.kind+")");Re("count",e.length+1),Re("roster",[P.name+" (you)",...e].join(" \xB7 ")),Re("mode",ec?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function ZC(e){let{air:t,airborne:n}=e;n||pc(e,St.floor(e.x,e.z)),e.air=t}function $C(e){let t=N=>_r[N]?1:0;P.yaw+=(t("arrowleft")-t("arrowright"))*e*1.55;let n=t("w")-t("s")+t("arrowup")-t("arrowdown")+$i[1],i=t("d")-t("a")+$i[0],r=Math.hypot(n,i),s=ke.ride(e,Ae.open?{}:{f:bt(n,-1,1),a:bt(i,-1,1)});s!==null&&(r=0,zi=!1),P.wing&&(P.swimming||P.afloat||Number.isFinite(P.sit))&&(P.wing=null);let o=ci(P);o&&(r=0,zi=!1);let a=Math.sin(P.yaw),l=Math.cos(P.yaw),c=s??St.floor(P.x,P.z),h=0,u=0,d=s===null&&(t("c")||t("control"));if((r>.01||zi)&&!Ae.open&&(P.sit=null),r>.01&&!Ae.open){let N=(i*l-n*a)/r,D=(-i*a-n*l)/r,q=Y(P.x+N,P.z+D)-c,V=e*(c<-.75?3.9:d?1.85:t("shift")||Math.hypot(...$i)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,P.swimming||P.airborne?0:q),{distance:$}=En(P,V*N,V*D,St.walls,St.onDeck);u=V,h=V>0?Math.min(1,r)*$/V:0,EM+=$*2.56,c=St.floor(P.x,P.z)}if(!Ae.open){let N=P.wing?.head;if(o){let D=Cy(P,{nose:bt(n,-1,1),lean:bt(i,-1,1)},e,St.floor,(q,V,$)=>{if(q.y-Y(V,$)>9)return!1;let it={x:q.x,z:q.z,airborne:!0};return En(it,V-q.x,$-q.z,St.walls,St.onDeck).blocked});D?(Vt(D.says,4),Ll(P,D.pain,"You flew into the ground"),ZC(P)):P.yaw+=P.wing.head-N,P.air=Math.min(ao,P.air+e*8),y0(P,e,0)}else Ey(P,c,h*u/Math.max(e,.001))?Vt("You\u2019re flying! \xB7 W dive \xB7 S slow \xB7 A D lean \xB7 U let go",5):gm(P,c,e,{jump:zi,up:t(" "),down:d,crouch:d});if(zi=!1,o||y0(P,e,h),P.landed){let D=B1(P.landed);D&&Vt("That was a long way down",3),Ll(P,D),P.landed=0}}ke.draw(e,_n),St.draw(),qC();for(let N of un.draw()){let D=Math.hypot(N.x-P.x,N.z-P.z);if(ui&&qe&&D<160)for(let q of[0,90,210])setTimeout(()=>zu(qe,!1,{gain:1.6*(Ft.sound.all/100)**1.6/(1+(D/14)**2)}),q)}St.turn(e),va.draw(e,_n),fi.draw(e,_n),Ma.draw(e,_n,fi.others),xf.draw(e,_n,Qn.about()),Qn.draw(e,_n),Yi.draw(e,_n,rn),vr.draw(e,_n);let f=vr.bitten();f&&!Ae.open&&(Ll(P,f,"Wolves got you"),Vt("A wolf bit you! \xB7 Fire, a roof, water, or R for your spray",3)),GM.draw(P.x,P.z,Zi.picked,Date.now());let p=T1(P,Date.now());p&&Vt(p,3);let{says:x,died:g}=H1(P,e,{ground:Y(P.x,P.z),wet:!P.afloat&&(P.swimming||St.floor(P.x,P.z)<-.35),night:uc(Kn.read().hour).night,fire:Wp(St.pieces,mi,P.x,P.z,Date.now()),roof:Ls(St.pieces,P.x,P.z),thieves:Yi.list},Ae.open);for(let[N,D]of x)Vt(N,D);P.cooties!==E0&&(E0=P.cooties,et("goo").style.opacity=(E0||0)*.2),g&&IC(g),et("pain").style.opacity=Math.max(P.sore>7.4?.7:0,Math.min(1,(40-P.health)/40)),P.look=rn;let m=[{id:"me",x:P.x,y:P.y,z:P.z,yaw:P.yaw,sit:P.sit,crouch:P.crouch,look:rn,light:P.light,lightUntil:P.lightUntil},...[...di].map(([N,D])=>({id:N,x:D.avatar.position.x,y:D.avatar.position.y,z:D.avatar.position.z,yaw:D.avatar.rotation.y,sit:null,crouch:D.data.crouch,look:D.data.look,light:D.data.light}))];HM=WM.draw(St.pieces,mi,P,Date.now(),_n,m),XM.draw(m,P,Yi.hunger(),_n),n_?.draw(P,Kn.read()),pi.draw(e,_n,ui),sc.draw(P,Kn.read(),_n,{hush:vr.hunting||Yi.list.length>0||!!pi.song,away:Ae.open||P.under}),_a.draw(P);let M=gf(P.x,P.z),v=Math.max(0,-P.y-Fi),y=et("airPanel");if(y.hidden=!(P.swimming||P.air<ao),!y.hidden){et("oxygen").value=P.air;let N=P.air<9&&P.under;y.classList.toggle("urgent",N);let D=P.under?(N?"Low air \xB7 ":"")+"Air "+Math.ceil(P.air)+" s \xB7 "+v.toFixed(1)+" m \xB7 Hold Space / Rise":P.air<ao?"Breathing \xB7 "+Math.ceil(P.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";et("airText").textContent!==D&&Re("airText",D)}et("lift").textContent!==(P.swimming?"Rise":"Jump")&&(Re("lift",P.swimming?"Rise":"Jump"),Re("dive",P.swimming?"Dive":"Duck")),Bt.under.value=P.under?1:0;let S=P.y;Qs.position.set(P.x,S,P.z);let b=Number.isFinite(P.sit);Qs.rotation.y=b?P.sit:ci(P)?P.wing.head:P.yaw,af+=((ci(P)?P.wing.bank:0)-af)*(1-Math.exp(-e*6)),Tu(fe,of,P.wing,P),Qs.rotation.order="YXZ",Qs.rotation.z=-af,of.sail&&(of.sail.visible=!(ic&&!ci(P))),i_?.(ci(P)?P.wing.v:P.airborne?Math.min(24,Math.abs(P.vy||0)):0,ui?Jn(Ft,"wind"):0),lf+=((b?.72:0)-lf)*(1-Math.exp(-e*5)),Qs.stride(EM,h,P,_n);let w=t("z")&&!Ae.open&&!P.under;mr+=((w?1:0)-mr)*(1-Math.exp(-e*11)),mr<.004&&(mr=0);let C=Ft.fov*(BC/Ft.fov)**mr;Math.abs(Wt.fov-C)>.01&&(Wt.fov=qi.fov=C,Wt.updateProjectionMatrix(),qi.updateProjectionMatrix()),et("glasses").style.opacity=mr,et("ui").style.opacity=mr?1-mr:"";let _=ic||mr>.03||P.under||Ls(St.pieces,P.x,P.z);sf+=((P.wing?8.5:4.35)-sf)*(1-Math.exp(-e*3));let T=sf*Math.cos(rn),A=_||ci(P)&&P.y-Y(P.x,P.z)>9?1:Cx(P.x,P.z,T*a,T*l,St.walls);ga=Math.min(A,ga+(1-ga)*(1-Math.exp(-e*7)));let z=_?0:sf*ga,R=1-ie(.65,2.6,z);if(Qs.visible=!_&&z>.85,S-=Math.max(P.crouch*.54,lf),Wt.position.set(P.x+z*a*Math.cos(rn),P.under?Math.min(-.07,S+Fi):Math.max(.09,S+(_?Fi:2.08)-z*Math.sin(rn)),P.z+z*l*Math.cos(rn)),!_){for(let D=1;D<=9;D++){let q=z*D/9,V=P.x+q*a*Math.cos(rn),$=P.z+q*l*Math.cos(rn);if(Y(V,$)+.42-(S+2.08-q*Math.sin(rn))>.36&&D>2){Wt.position.x=V,Wt.position.z=$;break}}let N=Math.hypot(Wt.position.x-P.x,Wt.position.z-P.z);Wt.position.y=Math.max(.44,St.floor(Wt.position.x,Wt.position.z)+.44,S+2.08-R*(2.08-Fi)-N*Math.tan(rn))}Wt.rotation.order="YXZ";let U=Math.hypot(Wt.position.x-P.x,Wt.position.z-P.z),k=_?rn:Math.atan2(S+1.25-Wt.position.y,U)+Math.atan2(.83,z);_||(k-=.15*(1-ie(2.8,3.4,U)),k+=(rn-k)*R);let F=ls;if(ci(P)){let N=P.y-Math.max(0,St.floor(P.x,P.z)),D=Wt.position.y-Math.max(0,St.floor(Wt.position.x,Wt.position.z));F=j0(Math.min(N,D),Wt.position.distanceTo(of.sail.position),_)}Wt.near!==F&&(Wt.near=qi.near=F,Wt.updateProjectionMatrix(),qi.updateProjectionMatrix()),Wt.rotation.set(k,P.yaw,-af*.4),Wt.updateMatrixWorld();for(let N of di.values()){let{avatar:D,tag:q}=N,V=N.track.read(N.clock.then(performance.now())),$=1-Math.exp(-e*14),it=ke.seatOf(N.data.id),ut=it&&ke.place(it.id,it.seat);ut&&Object.assign(V,ut,{sit:ut.yaw,pace:0}),N.shown=V,D.position.x=V.x,D.position.z=V.z;let Gt=Y(D.position.x,D.position.z),kt=Number.isFinite(N.data.y)?Math.max(Gt,V.y):Math.max(-1.31,Gt);D.position.y+=(kt-D.position.y)*$;let j=Number.isFinite(V.sit)?V.sit:V.wing?.up?V.wing.head:V.yaw;D.rotation.y+=Math.atan2(Math.sin(j-D.rotation.y),Math.cos(j-D.rotation.y))*$,N.walked+=V.pace*e*2.56,D.stride(N.walked,Math.min(1,V.pace/2.2),{...V,light:N.data.light},_n),D.rotation.order="YXZ",D.rotation.z=V.wing?.up?-V.wing.bank:0,Tu(fe,N,ut?null:V.wing,{x:V.x,y:D.position.y,z:V.z,yaw:V.yaw});let tt=D.position.clone();tt.y+=2.13,tt.project(Wt),q.hidden=Math.abs(tt.z)>1||D.position.distanceTo(Wt.position)>80,q.style.left=(tt.x+1)*50+"%",q.style.top=(1-tt.y)*50+"%"}return M}function Pi(e){let t=A0?Math.min(.1,(e-A0)*.001):0;A0=e,_n+=t,Bt.time.value=_n;let n=$C(t),i=[P.x,P.z,P.yaw,Math.round(ga*1e3),P.y,Math.round(P.crouch*100),Math.round(lf*50),n,rn,ic,P.tent?.x,P.tent?.z,WC(),innerWidth,innerHeight,eo,Ft.resolution,Wt.fov,Wt.near,di.size,Jl.size,St.stamp,va.stamp,fi.stamp,Ma.stamp,xf.stamp,Qn.stamp,ke.stamp,pi.stamp,GM.stamp,XM.stamp,Yi.stamp,vr.stamp,un.stamp,HM].join("|");if(ya&&!tc&&i===Pi.sig&&ma>=1&&(!di.size||e-Pi.at<460)){e-(Pi.lastHud||0)>300&&(z0(),Pi.lastHud=e),requestAnimationFrame(Pi);return}Pi.at=e,Pi.sig=i,RM?.begin();let r=!1;Wt.updateMatrixWorld(),gf.frame(Wt);let s=Wt.matrixWorld.elements;if((ma%6===0||ya)&&z0(),!P.under&&Q0(-s[9],s[5],s[1],1/Wt.projectionMatrix.elements[5],Wt.aspect)&&(eo||ci(P)||ya||Ae.open||ma%2===0||Math.abs(P.yaw-(Pi.lastYaw||0))>.05)&&(Pi.lastYaw=P.yaw,r=!0,K0(Wt,qi,RC),rc.visible=!1,jn.setRenderTarget(U0),C0.constant=0,jn.render(fe,qi),C0.constant=1e6,jn.setRenderTarget(null),rc.visible=!0),jn.render(fe,Wt),RM?.end(e,r,Wt.near),tc){tc=!1;let[o]=gr.filter(a=>a&&Math.hypot(a.x-P.x,a.z-P.z)<60);Hv(jn.domElement,Gv(o?.name??et("region").textContent,P),a=>{Vt(a?"Photo saved to your Downloads":"That photo didn\u2019t come out",3),et("flash").classList.remove("on"),et("flash").offsetWidth,a&&et("flash").classList.add("on")})}ma++,ma===1&&(et("load").style.display="none",Ft.asked||no("choice","How would you like to explore?")),requestAnimationFrame(Pi)}requestAnimationFrame(Pi);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
