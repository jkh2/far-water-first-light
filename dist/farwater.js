(()=>{async function O0(e,t,n=fetch){if(e!=="http:"&&e!=="https:")return!1;try{let i=performance.now(),r=await n("/trail/info");if(!r.ok)return!1;let s=await r.json();return s?.farwater!==!0?!1:(t.sample(s.elapsedMs,i),!0)}catch{return!1}}var wt=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),ge=(e,t,n)=>e+(t-e)*n,ff=e=>e*e*(3-2*e),ve=(e,t,n)=>ff(wt((n-e)/(t-e)));function Tt(e,t){let n=Math.imul(e,1597334677)^Math.imul(t,3812015801)^947;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function Ge(e,t){let n=Math.floor(e),i=Math.floor(t),r=ff(e-n),s=ff(t-i);return ge(ge(Tt(n,i),Tt(n+1,i),r),ge(Tt(n,i+1),Tt(n+1,i+1),r),s)}var Pi=e=>46+Math.sin(e*.049)*11+Math.sin(e*.017)*28;function rs(e,t){return 1-Math.abs(Ge(e,t)*2-1)}function Y(e,t){let n=e+Ge(t*.005,e*.005)*80-40,i=t+Ge(e*.006,t*.006)*60-30,r=Math.sqrt(e*e*.68+(t+155)**2),s=r-142+26*(Ge(e*.012,t*.012)-.5)+6*(Ge(e*.04,t*.04)-.5),o=Ge(e*.009,t*.009),a=Ge(t*.028,e*.028),l=Ge(e*.106,t*.106),c=s*.218+(o-.5)*ve(0,55,s)*18+1.7*(a-.5)+.44*(l-.5),u=6+(Ge(n*.0022,i*.0022+31)-.29)*120+20*(o-.5)+4*(a-.5)+.6*(l-.5),d=rs(n*.0027+1,i*.0027),f=rs(n*.0067,i*.0067),p=rs(n*.017,i*.017),x=Math.max(0,1-Math.hypot(n+114,(i+633)*1.05)/278,.82-Math.hypot(n+232,i+588)/235,.73-Math.hypot(n-25,i+575)/206,.69-Math.hypot(n-132,i+685)/211,.91-Math.hypot(n-387,i+479)/300,.88-Math.hypot(n+496,i+324)/295,.76-Math.hypot(n-403,i-168)/300),m=Math.max(x,ve(.48,.9,Ge(i*.0015,n*.0015))*ve(330,780,r)*.84),g=m*(138+150*d+87*f+53*p+28*rs(n*.052,i*.052)+5*rs(e*.12,t*.12)),M=ge(c,u,ve(186,330,r))+g*.91,v=ve(160,258,r)*(1-ve(254,370,r));if(M+=v*(20+19*o+14*a+4*l)*(1-ve(-120,0,t)),M+=m*23*(rs((e+o*24)*.07,t*.014)-.45),t<-245&&t>-500&&(M+=ve(-245,-332,t)*(1-ve(-330,-500,t))*(10+32*rs(n*.007,i*.004))),t>-90&&t<450){let y=Math.abs(e-Pi(t))+(a-.5)*3;M=ge(M,Math.min(M,-1.12+.3*y+.008*y*y+.4*(l-.5)),(1-ve(310,450,t))*ve(-90,-26,t)*(1-ve(14,42,y)))}return M}var B0=(e,t)=>Y(e,t)<.68;function df(e,t){let n=Y(e,t);return n>150?"High snowfields":n>82?"Alpine ridge":n<0?"Open water":n<2?"Water\u2019s edge":Ge(e*.008+31,t*.008)>.54?"Fir forest":e>180?"Golden steppe":"Wildflower meadow"}var br=[["First Light",0,0,0],["Willow Run",63,70,-.42],["West Bluff",-212,-106,1.23],["Crown Peak",-93,-625,3.15],["Sunlit Pass",336,-318,-1.15],["South Wood",-75,185,0],["Loch Sentinel",-117,129,1.93]],nc=(e,t)=>e>-1480&&e<-100&&t>-290&&t<760&&Math.sqrt(e*e*.68+(t+155)**2)>250&&Y(e,t)<0;function Sr(e,t){let n=Math.round(e/68),i=Math.round(t/68),r=[];for(let s=n-2;s<=n+2;s++)for(let o=i-2;o<=i+2;o++){let a=s*68+36*Tt(s,o)-18,l=o*68+36*Tt(o,s+26)-18;!s&&!o&&(a=-5,l=-5);let c=Y(a,l);c>.5&&r.push({id:s+":"+o,x:a,z:l,y:c,d:Math.hypot(a-e,l-t)})}return r.sort((s,o)=>s.d-o.d)}var _e=96,ic=(e,t)=>Ge(e*.25,t*.25),zi=(e,t)=>{let n=Tt(e,t)*2147483647|0;return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296},qe=(e,t)=>Ge(e*.008+31,t*.008);function Qs(e,t,n=zi(e+658,t),i=395){let r=[],s=e*_e,o=t*_e;function a(l,c,h,u,d,f,p=!1){r.push({id:Math.round(l*100)+","+Math.round(h*100),x:l,y:c,z:h,size:u,angle:d,shade:f,planted:p,radius:.045+u*.013})}for(let l=0;l<i;l++){let c=s+n()*_e,h=o+n()*_e,u=n(),d=n(),f=n()*Math.PI,p=n(),x=qe(c,h);if(u>Math.max(h<-240?.48:.11,(x-.29)*1.8)||Math.abs(c)<5+Math.max(0,-h)*.67&&h>-58&&h<12)continue;let m=Y(c,h);if(m<1.3||m>108+p*23||Math.hypot(c-63,h-70)<6)continue;let g=5+d*10+3*x;a(c,m-.59,h,g,f,p)}if(e===0&&t===-1||e===-1&&t===-1)for(let[l,c,h]of[[-6.5,-3.7,12],[-8.4,-4.8,8],[7.2,-4.4,11],[8.6,-3.7,14],[6.9,-6.3,6.3],[-9.3,-6.6,15]])Math.floor(l/_e)===e&&a(l,Y(l,c)-.32,c,h,0,.55,!0);return r}var Ov=["north","northeast","east","southeast","south","southwest","west","northwest"];function Di(e,t){return(Math.atan2(e,-t)*180/Math.PI+360)%360}var ki=e=>Ov[Math.round(e/45)%8];function V0(e,t){return t>-26&&t<310&&Math.abs(e-Pi(t))<14}var G0=(e,t)=>nc(e,t)?{name:"Loch Sentinel"}:{};function H0(e,t,n=40){if(Y(e,t)<0)return{distance:0,bearing:null,toward:"here",flowing:V0(e,t),...G0(e,t)};for(let i=2;i<=n;i+=2){let r=Math.max(16,Math.ceil(i*1.6)),s=null;for(let o=0;o<r;o++){let a=o/r*Math.PI*2,l=Math.sin(a)*i,c=-Math.cos(a)*i;if(Y(e+l,t+c)<0){let h=Di(l,c);s||(s={distance:i,bearing:Math.round(h),toward:ki(h),flowing:V0(e+l,t+c),...G0(e+l,t+c)})}}if(s)return s}return null}function gf(e){let t=7.25+Math.max(0,e)*24/18e6,n=1+Math.floor(t/24),i=t%24,r=i<5?"night":i<7?"dawn":i<11?"morning":i<14?"midday":i<17?"afternoon":i<19?"dusk":"night";return{day:n,hour:i,phase:r}}var ga=({day:e,hour:t})=>((e-1)*24+t-7.25)*18e6/24;function W0({day:e,hour:t,phase:n}){let i=Math.floor(t*60+1e-8)%1440,r=l=>String(l).padStart(2,"0"),s=xf({day:e,hour:t}),a=t<5||t>=19?` \xB7 ${s}`:/^(full|new)/.test(s)?` \xB7 ${s} tonight`:"";return`Day ${e} \xB7 ${r(Math.floor(i/60))}:${r(i%60)} \xB7 ${n}${a}`}function X0(e,t=Date.now,n=()=>performance.now()){let i;return{sample(r,s){if(!Number.isFinite(r)||r<0)return;let o=n(),a=Math.max(0,o-s);if(i!==void 0&&a>2e3)return;let l=o-r-a/2;(i===void 0||Math.abs(l-i)>250)&&(i=l)},read(){return gf(i===void 0?t()-e:n()-i)}}}var pf=8,q0=10,Bv=["full moon","waning gibbous","last quarter","waning crescent","new moon","waxing crescent","first quarter","waxing gibbous"],mf=(e,t)=>(e%t+t)%t,xf=({day:e,hour:t})=>Bv[mf((t<5?e-1:e)-q0,pf)];function Vv({day:e,hour:t}){let n=mf(e-1+t/24-q0,pf)/pf,i=rc(mf(t-24*n,24)),r=(1+Math.cos(2*Math.PI*n))/2,s=Math.min(1,Math.max(0,(.06-i.y)/.26));return{x:-i.x,y:-i.y,z:-i.z,age:n,lit:r,light:r*s*s*(3-2*s)}}function rc(e){let t=(e-6)*Math.PI/12,n=Math.sin(t),i=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r));return{x:Math.cos(t),y:.95*n,z:1.1*n-.88,dusk:1-i(Math.abs(n)/.44),night:1-i((n+.26)/.33)}}function Gv({day:e,hour:t}){return((e-1)*24+t-7.25)*18e6/24e3*95e-5%10}function Y0(e,t=0){let n=t===1?17.5:t===2?7.25:e.hour;return{...rc(n),drift:Gv(e),moon:Vv({day:e.day,hour:n})}}var ss=1e3,os={wolf:{name:"a wolf howling",slot:480*ss,chance:.6,reach:2400,shy:260,long:9,hours:[18.5,6.75]},pack:{name:"wolves howling together",reach:2400,shy:260,long:28,hours:[18.5,6.75]},owl:{name:"an owl calling",slot:80*ss,chance:.12,reach:480,shy:14,long:4,hours:[19,5.5],cell:170,share:.75},thrush:{name:"a thrush singing",slot:42*ss,chance:.55,reach:170,shy:8,long:10,hours:[4.75,8.5,16.5,19.25],cell:110,share:.6}},xa=[[-620,-420],[620,-520],[520,420],[-250,700],[-900,-300]],Hv=(e,t)=>{for(let n=0;n<e.length;n+=2){let[i,r]=[e[n],e[n+1]];if(i<r?t>=i&&t<r:t>=i||t<r)return!0}return!1},yf=["wolf","owl","thrush"],En=(e,t,n,i)=>Tt(t*31+i,yf.indexOf(e)*7919+n);function Wv(e,t,n){let{cell:i,share:r}=os[e],s=yf.indexOf(e)*101;if(Tt(t+s,n-s)>r)return null;for(let o=0;o<6;o++){let a=(t+.1+.8*Tt(t*13+o,n+57))*i,l=(n+.1+.8*Tt(t+91,n*13+o+s))*i,c=Y(a,l);if(c>1.3&&c<105&&qe(a,l)>.52)return{x:a,y:c+7,z:l,who:(t&1023)<<10|n&1023}}return null}var to=new Map;function Xv(e,t,n){let{cell:i,reach:r}=os[e],s=[];for(let o=Math.floor((t-r)/i);o<=Math.floor((t+r)/i);o++)for(let a=Math.floor((n-r)/i);a<=Math.floor((n+r)/i);a++){let l=e+o+","+a;to.has(l)||(to.size>4e3&&to.clear(),to.set(l,Wv(e,o,a))),to.get(l)&&s.push(to.get(l))}return s}function*qv(e){let{slot:t,chance:n}=os.wolf;if(En("wolf",e,0,0)>n)return;let i=e*t+En("wolf",e,0,1)*t*.75,r=Math.floor(En("wolf",e,0,2)*xa.length),s=1+Math.floor(En("wolf",e,0,3)*3.4);for(let o=0;o<s;o++){let[a,l]=xa[r],c=(En("wolf",e,o,4)-.5)*90,h=(En("wolf",e,o,5)-.5)*90;yield{at:i,x:a+c,y:Y(a+c,l+h)+1,z:l+h,id:`wolf:${e}:${o}`},i+=(10+9*En("wolf",e,o,6))*ss,En("wolf",e,o,7)<.45&&(r=(r+1+Math.floor(En("wolf",e,o,8)*(xa.length-1)))%xa.length)}if(En("wolf",e,0,10)<.3){let[o,a]=xa[r];yield{at:i+4*ss,x:o,y:Y(o,a)+1,z:a,id:`wolf:${e}:pack`,kind:"pack"}}}function Yv(e,t){let{reach:n,shy:i}=os[e];return t>=n||t<i?0:(1-t/n)**1.4}function Mf(e,t,n,i){let r=[];function s(o,a,l){if(a.at<=e||a.at>t||a.at<0||!Hv(os[o].hours,gf(a.at).hour))return;let c=Math.hypot(a.x-n,a.z-i),h=Yv(o,c);h>.03&&r.push({...a,kind:o,d:c,loud:h,seed:l})}for(let o of yf){let{slot:a,chance:l}=os[o];for(let c=Math.max(0,Math.floor(e/a)-1);c<=Math.floor(t/a);c++)if(o==="wolf")for(let h of qv(c))s(h.kind||o,h,En("wolf",c,1,9));else for(let h of Xv(o,n,i))En(o,c,h.who,0)>l||s(o,{at:(c+.85*En(o,c,h.who,1))*a,x:h.x,y:h.y,z:h.z,id:`${o}:${c}:${h.who}`},En(o,c,h.who,2))}return r.sort((o,a)=>o.at-a.at)}function Z0(e,t,n,i=90*ss){return Mf(e-i,e,t,n).reverse().map(r=>({heard:os[r.kind].name,toward:ki(Di(r.x-t,r.z-n)),from:r.d<40?"close by":r.d<400?"some way off":"far away",secondsAgo:Math.round((e-r.at)/ss)}))}function vf(e,t,n){let i=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate);return n(i.getChannelData(0),e.sampleRate),i}function Tr(e,t){let n=t.x-e.x,i=t.z-e.z,r=Math.cos(e.yaw),s=Math.sin(e.yaw);return{x:n*r-i*s,y:(t.y??0)-(e.y??0),z:n*s+i*r}}function $0(e){let t=e.createPanner(),n=e.createGain();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=1.8,t.rolloffFactor=1.3,n.gain.value=0;let i=vf(e,11,(s,o)=>{for(let a=0;a<90;a++){let l=Math.floor(Math.random()*(s.length-o*.06)),c=.12+.75*Math.random()**4,h=o*(.0015+.009*Math.random());for(let u=0;u<h*6;u++)s[l+u]+=(Math.random()*2-1)*c*Math.exp(-u/h)}}),r=vf(e,7,s=>{let o=0;for(let a=0;a<s.length;a++)o+=(Math.random()*2-1-o)*.022,s[a]=o*(1.7+.5*Math.sin(a/s.length*Math.PI*6))});for(let[s,o]of[[i,.8],[r,.75]]){let a=e.createBufferSource(),l=e.createGain();a.buffer=s,a.loop=!0,l.gain.value=o,a.connect(l).connect(n),a.start()}return n.connect(t).connect(e.destination),{out:t,gain:n,audio:e}}function oc(e,t="sounds/squirrel.ogg",n=2.5){let i=e.createPanner(),r=e.createGain();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=n,i.rolloffFactor=1.2,r.gain.value=0,r.connect(i).connect(e.destination),fetch(t).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>e.decodeAudioData(s)).then(s=>{let o=e.createBufferSource();o.buffer=vf(e,$v(s.duration),a=>Jv(a,s)),o.loop=!0,o.connect(r),o.start()}).catch(()=>{}),{out:i,gain:r,audio:e}}var Zv=[{rate:1,rest:1.1},{rate:1.05,rest:.6},{rate:.96,rest:2.2},{rate:1.02,rest:1.6}],J0=e=>e>8?[{rate:1,rest:.8}]:Zv,$v=e=>J0(e).reduce((t,{rate:n,rest:i})=>t+e/n+i,0);function Jv(e,t){let n=0,i=t.getChannelData(0),r=t.sampleRate;for(let{rate:s,rest:o}of J0(i.length/r)){let a=Math.floor((i.length-1)/s),l=r*.03;for(let c=0;c<a&&n+c<e.length;c++){let h=c*s,u=Math.floor(h),d=Math.min(1,c/l,(a-c)/l);e[n+c]=(i[u]+(i[u+1]-i[u])*(h-u))*d}n+=a+Math.floor(o*r)}}var Ji={count:12,long:1.4,reach:1.9,beat:.85};function j0(e=Math.random){let t=null,n=0,i=-1/0,r=-1;return(s,o)=>{let a=t?Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z):0;return s.under&&!t?.under&&(n=Ji.reach),t={x:s.x,y:s.y,z:s.z,under:s.under},!s.under||a>5||(n=Math.min(n+a,Ji.reach),!a||n<Ji.reach||o-i<Ji.beat)?null:(n=0,i=o,r=(r+1+Math.floor(e()*(Ji.count-1)))%Ji.count,r)}}function K0(e){if(!(e>0))return{shallow:0,deep:0};let t=ve(2.5,13,e);return{shallow:1-.65*t,deep:t}}var sc=new Map;async function Q0(e,t,n,i,r,s=6){try{sc.has(t)||sc.set(t,fetch(t).then(h=>h.ok?h.arrayBuffer():Promise.reject(h.status)).then(h=>e.decodeAudioData(h)));let o=e.createBufferSource(),a=e.createGain(),l=e.createPanner(),c=Tr(n,i);o.buffer=await sc.get(t),l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s,l.rolloffFactor=1.2,l.positionX.value=c.x,l.positionY.value=c.y,l.positionZ.value=c.z,a.gain.value=r,o.connect(a).connect(l).connect(e.destination),o.onended=()=>l.disconnect(),o.start()}catch{sc.delete(t)}}function eo({out:e,gain:t,audio:n},i,r,s){let o=n.currentTime;if(t.gain.setTargetAtTime(r?s*(i.under?.12:.9):0,o,.25),!r)return;let a=Tr(i,r);e.positionX.setTargetAtTime(a.x,o,.06),e.positionY.setTargetAtTime(a.y,o,.06),e.positionZ.setTargetAtTime(a.z,o,.06)}var tm=e=>ve(4.8,6,e)*(1-ve(18,19.4,e))*(1-.5*ve(8,11,e));var no=30,as=-1.31,Li=1.62;function ac(e,t){Object.assign(e,{y:Math.max(t,as),vy:0,air:no,swimming:t<as,under:!1,airborne:!1,crouch:0})}function em(e,t,n,{jump:i=!1,up:r=!1,down:s=!1,crouch:o=!1}={}){let l=Math.max(0,-t)>-as,c=Math.max(t,as);if(Number.isFinite(e.y)||ac(e,t),i&&!e.airborne&&!e.swimming&&!l&&t>-.65&&(e.vy=5.35,e.airborne=!0),e.airborne&&(e.y+=e.vy*n-5.6*n*n,e.vy-=11.2*n,e.y<=c&&e.vy<=0&&(e.y=c,l||(e.landed=-e.vy),e.vy=0,e.airborne=!1)),e.swimming=l&&!e.airborne,!e.airborne)if(e.swimming){let h=r?3.6:s?-2.65:0;e.y=wt(Math.min(e.y,as)+h*n,t,as),!r&&!s&&e.y>-Li&&(e.y=Math.min(as,e.y+n*1.2))}else e.y=t;return e.crouch+=((o&&t>-.48&&!e.airborne?1:0)-e.crouch)*(1-Math.exp(-n*15)),e.under=e.swimming&&e.y+Li<0,e.air=wt(e.air+n*(e.under?-1:8),0,no),e.air<=0}var lc=Math.PI*2,im=e=>e*e*(3-2*e);function nm(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*im((t-i)/(s-i))}return e.at(-1)[1]}function ya(e,t,n,{seconds:i,pitch:r,loud:s,tones:o,throat:a,waver:l=0,speed:c=5,breath:h=0,rough:u=0,wander:d=6e-4},f){let p=Math.floor(i*t),x=Math.floor(n*t),m=f()*lc,g=o.slice(),M=0,v=0,y=0,T=0,S=0;for(let b=0;b<p&&x+b<e.length;b++){let C=b/t;v+=(f()-.5)*d-v*4e-4,S+=(f()*2-1-S)*.004;let w=nm(r,C)*(1+l*Math.sin(lc*c*C+m)+v+S*u*.12);if(M+=lc*w/t,a&&b%64===0)for(let A=0;A<o.length;A++){g[A]=0;for(let[R,P,N]of a)g[A]+=o[A]*N*Math.exp(-(((w*(A+1)-R)/P)**2))}let _=0;for(let A=0;A<o.length;A++)w*(A+1)<t*.46&&(_+=g[A]*Math.sin(M*(A+1)+S*u*(A+1)*4));y+=(f()*2-1-y)*.25,T+=(y-T)*.2,e[x+b]+=(_*(1+S*u*5)+(y-T*.5)*h)*nm(s,C)}}var cc=(e,t)=>new Float32Array(Math.floor(e*t));function Ar(e,t=.9){let n=0;for(let i of e)n=Math.max(n,Math.abs(i));if(n)for(let i=0;i<e.length;i++)e[i]*=t/n;return e}function rm(e,t){let n=560*(.86+.28*t()),i=.4+.2*t(),r=2.7+1.5*t(),s=i+r,o=s+1.4+.5*t(),a=[[0,n*.5],[i,n]],l=cc(o+.1,e);for(let c=i+.5;c<s;c+=.35+.5*t())a.push([c,n*(1+(t()-.5)*.1-.05*(c-i)/r)]);return a.push([s,n*.93],[o,n*.45]),ya(l,e,0,{seconds:o,pitch:a,loud:[[0,0],[i*.5,.4],[i+.3,.9],[i+r*.5,1],[s,.7],[o,0]],tones:[1,.55,.35,.16,.07],throat:[[430,300,1],[980,380,.6],[1900,600,.35]],waver:.003,speed:4.5,breath:.05,rough:.35,wander:.002},t),Ar(l)}function sm(e,t){let n=300+60*t(),i=cc(4,e);for(let[r,s,o,a]of[[0,.34,1,.75],[.62,.13,1.02,.6],[.82,.42,1.06,1],[1.85,.44,1,.9],[2.85,.5,.98,.85]])ya(i,e,r,{seconds:s,pitch:[[0,n*o*.93],[s*.3,n*o],[s,n*o*.92]],loud:[[0,0],[s*.22,a],[s*.65,a*.8],[s,0]],tones:[1,.1,.03],breath:.1},t);return Ar(i)}function om(e,t){let n=cc(10,e),i=0;for(let r=0;r<3;r++){let s=[1950,2650,2250,3e3][Math.floor(t()*4)]*(.96+.08*t()),o=.42+.2*t();ya(n,e,i,{seconds:o,pitch:[[0,s*.99],[.06,s],[o,s*.995]],loud:[[0,0],[.09,.7],[o*.7,.8],[o,0]],tones:[1,.04],breath:.02},t);let a=i+o-.02,l=[1.5,1.26,1.68,1.34,1.89,1.41],c=5+Math.floor(t()*4);for(let h=0;h<c;h++){let u=s*l[Math.floor(t()*6)],d=u*(t()<.5?1.16:.84),f=.07+.13*t(),p=(.35+.5*t())*(1-h/(c+2));ya(n,e,a,{seconds:f,pitch:[[0,u],[f*.45,d],[f,u*1.02]],loud:[[0,0],[f*.35,p],[f,0]],tones:[1,.05],waver:.012,speed:27+14*t(),breath:.02},t),t()<.6&&ya(n,e,a+.015,{seconds:f,pitch:[[0,d*1.26],[f,u*1.31]],loud:[[0,0],[f*.5,p*.4],[f,0]],tones:[1]},t),a+=f*(.75+.5*t())}i+=2.7+.8*t()}return Ar(n)}function am(e,t,n){let i=Math.floor(t*.8),r=Math.floor(e*t),s=new Float32Array(r+i);n(s,t);for(let o=0;o<i;o++){let a=o/i;s[o]=s[o]*Math.sqrt(a)+s[r+o]*Math.sqrt(1-a)}return Ar(s.slice(0,r),.8)}var lm=(e,t)=>am(11,e,n=>{let i=0,r=0;for(let s=0;s<n.length;s++)i+=(t()*2-1-i)*.16,r+=(i-r)*.03,n[s]=(i-r)*(.34+.07*Math.sin(s/e*1.9)+.05*Math.sin(s/e*5.3));for(let s=0;s<n.length/e*46;s++){let o=Math.floor(t()*(n.length-e*.12)),a=320+1250*t()**1.8,l=e*(.006+.02*t()),c=.03+.2*t()**3,h=(.15+.5*t())/(l*5),u=0;for(let d=0;d<l*5;d++)u+=lc*a*(1+h*d)/e,n[o+d]+=Math.sin(u)*c*Math.min(1,d/(e*.0015))*Math.exp(-d/l)}}),cm=(e,t)=>am(17,e,n=>{let i=0;for(;i<n.length/e-1;){let r=.4+.6*t(),s=1.5+.9*t(),o=0,a=0;for(let l=0;l<s*e;l++){let c=Math.floor(i*e)+l;if(c>=n.length)break;let h=l/(s*e),u=h<.3?im(h/.3):(1-(h-.3)/.7)**2;o+=(t()*2-1-o)*(.05+.16*u),a+=(o-a)*.02,n[c]+=(o-a)*u*r}i+=1.5+1.7*t()}});function _f(e,t,n=3.2){let i=cc(n,e),r=0;for(let o=0;o<i.length;o++){let a=o/e;r+=(t()*2-1-r)*(.5*Math.exp(-a*1.6)+.05)*(22050/e),i[o]=r*Math.exp(-a*2.1)*Math.min(1,a/.03)}for(let o=0;o<7;o++){let a=Math.floor((.22+1.9*t())*e),l=1.1*Math.exp(-a/e);for(let c=0;c<e*.03&&a+c<i.length;c++)i[a+c]+=(t()*2-1)*l*Math.exp(-c/(e*.008))}let s=0;for(let o of i)s+=o*o;for(let o=0;o<i.length;o++)i[o]/=Math.sqrt(s);return i}var hc=22050,hm={wolf:rm,owl:sm,thrush:om},um=[["wolf","wolf-denali.mp3",0,4.4],["wolf","wolf-denali.mp3",0,8.38],["pack","wolves-fws.ogg",0,28.3],["thrush","thrush-yosemite.ogg",0,99]],jv={wolf:{gain:.17,echo:.4,dulls:900},pack:{gain:.2,echo:.3,dulls:900},owl:{gain:.36,echo:.22,dulls:260},thrush:{gain:.26,echo:.3,dulls:240}};function fm(e,t=()=>1){let n=e.createBiquadFilter(),i=e.createGain(),r=e.createConvolver(),s=Math.random;n.type="lowpass",n.frequency.value=2e4,i.connect(n).connect(e.destination);let o=(D,U=hc)=>{let L=e.createBuffer(D.length,D[0].length,U);return D.forEach((B,X)=>L.copyToChannel(B,X)),L},a=Object.fromEntries(["wind","streams","animals"].map(D=>[D,e.createGain()]));for(let D in a)a[D].connect(i);r.normalize=!1;let l=e.sampleRate;r.buffer=o([_f(l,s),_f(l,s)],l),r.connect(a.animals);let c=()=>{let D=e.createPanner();return D.panningModel="HRTF",D.rolloffFactor=0,D};function h(D,U,L,B=.06){let X=Tr(U,L),G=Math.hypot(X.x,X.y,X.z)||1,j=e.currentTime;D.positionX.setTargetAtTime(X.x/G,j,B),D.positionY.setTargetAtTime(X.y/G,j,B),D.positionZ.setTargetAtTime(X.z/G,j,B)}function u(D,U){let L=e.createBufferSource(),B=e.createGain();return L.buffer=o([D]),L.loop=!0,B.gain.value=0,L.connect(B).connect(U),L.start(0,s()*L.buffer.duration),B}let d=new Float32Array(hc*9);for(let D=0;D<d.length;D++)d[D]=s()-.5;let f=[{type:"lowpass",hz:300,sway:.4,every:9.2},{type:"bandpass",hz:1150,sway:.35,every:6.1}].map(({type:D,hz:U,sway:L,every:B})=>{let X=e.createBiquadFilter(),G=e.createOscillator(),j=e.createGain();return X.type=D,X.frequency.value=U,X.Q.value=.5,G.frequency.value=1/B,j.gain.value=U*L,G.connect(j).connect(X.frequency),G.start(),X.connect(a.wind),u(d,X)}),p=[{flowing:!0,make:lm,reach:38,gain:.5},{flowing:!1,make:cm,reach:16,gain:.3}].map(D=>{let U=c();return U.connect(a.streams),{...D,p:U,level:u(D.make(hc,s),U)}}),x=(D,U)=>fetch("sounds/"+D).then(L=>L.ok?L.arrayBuffer():Promise.reject(L.status)).then(L=>e.decodeAudioData(L)).then(L=>{let B=e.createBufferSource(),X=e.createGain();return X.gain.value=0,B.buffer=L,B.loop=!0,B.connect(X).connect(U),B.start(0,s()*L.duration),X}).catch(()=>null),m=null,g=null,M=null;x("forest-day.ogg",a.animals).then(D=>m=D),x("underwater.ogg",e.destination).then(D=>g=D),x("deep.ogg",e.destination).then(D=>M=D);let v={wolf:[],owl:[],thrush:[],pack:[]},y=[1,2,3].flatMap(()=>Object.keys(hm));function T(){let D=y.shift();D&&(v[D].push(o([hm[D](hc,s)])),setTimeout(T,120))}T();function S(D,U,L){let B=D.sampleRate,X=Math.floor(U*B),G=Math.min(D.length-X,Math.floor(L*B)),j=new Float32Array(G),it=B*.12;for(let ft=0;ft<D.numberOfChannels;ft++){let Gt=D.getChannelData(ft);for(let zt=0;zt<G;zt++)j[zt]+=Gt[X+zt]}Ar(j);for(let ft=0;ft<G;ft++)j[ft]*=Math.min(1,ft/it,(G-1-ft)/(it*3));return o([j],B)}let b={wolf:[],thrush:[],pack:[]};for(let D of new Set(um.map(U=>U[1])))fetch("sounds/"+D).then(U=>U.ok?U.arrayBuffer():Promise.reject(U.status)).then(U=>e.decodeAudioData(U)).then(U=>{for(let[L,B,X,G]of um)B===D&&b[L].push(S(U,X,G))}).catch(()=>{});let C=new Set;function w(D,U){let L=b[D.kind]?.length?b[D.kind]:v[D.kind].length?v[D.kind]:D.kind==="pack"?v.wolf:[];if(!L.length)return;let{gain:B,echo:X,dulls:G}=jv[D.kind],j=e.createBufferSource(),it=e.createBiquadFilter(),ft=e.createGain(),Gt=e.createGain(),zt=c();j.buffer=L[Math.floor(D.at%1009/1009*L.length)],j.playbackRate.value=.94+.12*((D.seed*7+D.at%977/977)%1),it.type="lowpass",it.frequency.value=Math.max(900,9e3/(1+D.d/G)),ft.gain.value=B*D.loud,Gt.gain.value=B*D.loud*X*(.5+Math.min(1,D.d/900)),j.connect(it),it.connect(ft).connect(zt).connect(a.animals),it.connect(Gt).connect(r);let J={p:zt,at:D};C.add(J),h(zt,U,D,.001),j.onended=()=>{C.delete(J),zt.disconnect(),Gt.disconnect()},j.start()}let _=null,A=j0(s);fetch("sounds/strokes.ogg").then(D=>D.ok?D.arrayBuffer():Promise.reject(D.status)).then(D=>e.decodeAudioData(D)).then(D=>_=D).catch(()=>{});function R(D){let U=e.createBufferSource(),L=e.createGain();U.buffer=_,U.playbackRate.value=.94+.12*s(),L.gain.value=1.5*t("streams")*(.7+.3*s()),U.connect(L).connect(e.destination),U.onended=()=>L.disconnect(),U.start(0,D*Ji.long,Ji.long-.02)}let P=null,N=0;return{calling:C,real:b,draw(D,U){for(let{p:J,at:nt}of C)h(J,D,nt);let L=e.currentTime,B=A(D,L);B!==null&&_&&e.state==="running"&&R(B);for(let J in a)a[J].gain.setTargetAtTime(t(J),L,.08);if(L<N||e.state!=="running")return;N=L+.25,n.frequency.setTargetAtTime(D.under?420:2e4,L,.12),i.gain.setTargetAtTime(D.under?.5:1,L,.12);let X=K0(D.under?-(D.y+Li):0),G=D.under?.4:.12;g?.gain.setTargetAtTime(1.4*X.shallow*t("streams"),L,G),M?.gain.setTargetAtTime(1.6*X.deep*t("streams"),L,G);let j=Y(D.x,D.z),it=j>1?ve(.42,.62,qe(D.x,D.z)):0,ft=ve(30,130,j);f[0].gain.setTargetAtTime(.12+.2*ft,L,1.5),f[1].gain.setTargetAtTime(.012+.075*it+.06*ft,L,1.5),m?.gain.setTargetAtTime(.75*tm(U.hour)*(.12+.88*it)*(1-ft),L,2);let Gt=H0(D.x,D.z);for(let J of p){let nt=Gt&&Gt.flowing===J.flowing?Math.max(0,1-Gt.distance/J.reach):0;if(J.level.gain.setTargetAtTime(J.gain*nt**1.7,L,.4),nt){let yt=(Gt.bearing??0)*Math.PI/180,Ht=Math.max(Gt.distance,.01);h(J.p,D,{x:D.x+Math.sin(yt)*Ht,y:(D.y??0)-1,z:D.z-Math.cos(yt)*Ht},.3)}}let zt=ga(U);if((P===null||zt<P-1e3||zt-P>4e3)&&(P=zt-250),zt>P){for(let J of Mf(P,zt,D.x,D.z))w(J,D);P=zt}}}}var Kv=60,Qv=e=>Math.max(0,Math.min(1,3.2/Math.max(e,3.2)))*Math.max(0,Math.min(1,(Kv-e)/15)),Ma=16e3;function t_(e,t=Ma){let n=new DataView(new ArrayBuffer(44+e.length*2)),i=(r,s)=>[...s].forEach((o,a)=>n.setUint8(r+a,o.charCodeAt(0)));return i(0,"RIFF"),n.setUint32(4,36+e.length*2,!0),i(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,t,!0),n.setUint32(28,t*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,e.length*2,!0),e.forEach((r,s)=>n.setInt16(44+s*2,Math.max(-1,Math.min(1,r))*32767,!0)),n.buffer}function e_(e,t=Ma){if(e.length<t*.3)return!1;let n=Math.floor(t/20),i=0;for(let r=0;r+n<=e.length;r+=n){let s=0;for(let o=r;o<r+n;o++)s+=e[o]**2;Math.sqrt(s/n)>.008&&i++}return i>=4}function dm(e,t=Ma){let n=0,i=0;for(let r of e)n=Math.max(n,Math.abs(r)),i+=r*r;return{seconds:e.length/t,loud:Math.sqrt(i/(e.length||1)),peak:n}}function n_(e){let{peak:t}=dm(e),n=t>.001?Math.min(20,.85/t):1;return n>1.05?e.map(i=>i*n):e}async function i_(e,{limit:t=4e3,every:n=40,enough:i=3,sleep:r=s=>new Promise(o=>setTimeout(o,s))}={}){let s=0;for(let o=0;o<t;o+=n){if(s=e().some(a=>a!==0)?s+1:0,s>=i)return!0;await r(n)}return!1}function pm({say:e,toast:t,mark:n,loud:i=()=>1}){let r=new Map,s=new Map,o,a;function l(y,T){if(!o)return;let S=(s.get(y.id)||Promise.resolve()).then(()=>c(y,T)).catch(()=>{});s.set(y.id,S)}async function c(y,T){let S=await fetch("/trail/voice/"+encodeURIComponent(T));if(!S.ok)return;let b=await o.decodeAudioData(await S.arrayBuffer());if(o.state!=="running")return;let C=o.createBufferSource(),w=o.createGain(),_=o.createPanner();_.panningModel="HRTF",_.rolloffFactor=0,w.gain.value=0,C.buffer=b,C.connect(w).connect(_).connect(o.destination);let A={speaker:y,gain:w,side:_};r.set(T,A),h(A,.001),await new Promise(R=>{C.onended=R,C.start()}),r.delete(T),_.disconnect()}function h({speaker:y,gain:T,side:S},b=.08){if(!a)return;let C=y.at(),w=Tr(a,C),_=Math.hypot(w.x,w.y,w.z)||1,A=o.currentTime;T.gain.setTargetAtTime(1.1*i()*Qv(_)*(a.under?.25:1),A,b),S.positionX.setTargetAtTime(w.x/_,A,b),S.positionY.setTargetAtTime(w.y/_,A,b),S.positionZ.setTargetAtTime(w.z/_,A,b)}let u;function d(y,T){let S=o?.state==="running"?o:u||=new AudioContext,b=S.createOscillator(),C=S.createGain(),w=S.currentTime;b.frequency.setValueAtTime(y,w),b.frequency.linearRampToValueAtTime(T,w+.07),C.gain.setValueAtTime(0,w),C.gain.linearRampToValueAtTime(.09,w+.008),C.gain.linearRampToValueAtTime(0,w+.08),b.connect(C).connect(S.destination),b.start(w),b.stop(w+.09)}let f=!1,p=!1,x="",m=null;async function g(){if(f||p)return;f=!0;let y;try{y=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{return f=!1,t("The browser needs your OK to use the microphone")}let T=()=>y.getTracks().forEach(P=>P.stop());if(x=y.getAudioTracks()[0]?.label||"unnamed",!f)return T();n("One moment\u2026");let S=o||(u||=new AudioContext),b=S.createAnalyser(),C=S.createMediaStreamSource(y),w=new Float32Array(b.fftSize);await S.resume(),C.connect(b);let _=await i_(()=>f?(b.getFloatTimeDomainData(w),w):[1]);if(C.disconnect(),!f||!_){T(),n(""),f=!1,_||t("No sound from the microphone. Is it muted?");return}let A=new MediaRecorder(y),R=[];A.ondataavailable=P=>R.push(P.data),A.onstop=async()=>{T(),d(660,440),n(""),p=!0;try{await v(new Blob(R,{type:A.mimeType}))}catch{t("I couldn\u2019t catch that. Try once more, or press T to type")}p=!1,n("")},A.onstart=()=>{d(620,930),n("Listening \xB7 let go of V when you\u2019re done")},A.start(),m=A,setTimeout(()=>m===A&&M(),28e3)}function M(){f=!1;let y=m;m=null,y?.state==="recording"&&setTimeout(()=>y.state==="recording"&&y.stop(),400)}async function v(y){let T=o||new AudioContext,S=await T.decodeAudioData(await y.arrayBuffer());o||T.close();let b=new OfflineAudioContext(1,Math.max(1,Math.ceil(S.duration*Ma)),Ma),C=b.createBufferSource();C.buffer=S,C.connect(b.destination),C.start();let w=(await b.startRendering()).getChannelData(0),_=dm(w);if(console.info("Microphone:",x,_.seconds.toFixed(1)+" s, loudness "+_.loud.toFixed(3)+", peak "+_.peak.toFixed(2)),!e_(w))return t("I didn\u2019t hear anything. Hold V while you talk");n("\u2026");let A=await fetch("/trail/hear",{method:"POST",headers:{"Content-Type":"audio/wav"},body:t_(n_(w))});if(A.status===404)return t("This shore has no ears yet. Press T to type");if(!A.ok)throw Error();let{text:R}=await A.json();for(;R;){let P=R.length<=200?R:R.slice(0,R.lastIndexOf(" ",200)+1||200);e(P.trim()),R=R.slice(P.length),R&&await new Promise(N=>setTimeout(N,700))}}return{press:g,release:M,heard:l,listen:y=>o=y,draw(y){a=y;for(let T of r.values())h(T)}}}var Vm=0,id=1,Gm=2;var rd=1,Hm=2,Bi=3,rr=0,Sn=1,Ie=2,lr=0,ds=1,Or=2,sd=3,od=4,Wm=5,Lr=100,Xm=101,qm=102,Ym=103,Zm=104,$m=200,Jm=201,jm=202,Km=203,Uc=204,Nc=205,Qm=206,tg=207,eg=208,ng=209,ig=210,rg=211,sg=212,og=213,ag=214,sh=0,oh=1,ah=2,ps=3,lh=4,ch=5,hh=6,uh=7,fh=0,lg=1,cg=2,cr=0,hg=1,ug=2,fg=3,dg=4,pg=5,mg=6,gg=7;var ad=300,vs=301,_s=302,dh=303,ph=304,nl=306,wo=1e3,Dr=1001,Fc=1002,Cn=1003,xg=1004;var il=1005;var rn=1006,mh=1007;var Br=1008,rl=1008,vi=1009,ld=1010,cd=1011,zo=1012,gh=1013,Vr=1014,_i=1015,Do=1016,xh=1017,yh=1018,ko=1020,hd=35902,ud=35899,fd=1021,dd=1022,ii=1023,bo=1026,Lo=1027,Mh=1028,vh=1029,pd=1030,_h=1031;var wh=1033,sl=33776,ol=33777,al=33778,ll=33779,bh=35840,Sh=35841,Th=35842,Ah=35843,Eh=36196,Ch=37492,Rh=37496,Ih=37808,Ph=37809,zh=37810,Dh=37811,kh=37812,Lh=37813,Uh=37814,Nh=37815,Fh=37816,Oh=37817,Bh=37818,Vh=37819,Gh=37820,Hh=37821,Wh=36492,Xh=36494,qh=36495,Yh=36283,Zh=36284,$h=36285,Jh=36286;var Ia=2300,Oc=2301,Lc=2302,Zf=2400,$f=2401,Jf=2402;var yg=3200,Mg=3201;var jh=0,vg=1,wi="",_n="srgb",ms="srgb-linear",Pa="linear",xe="srgb";var fs=7680;var jf=519,_g=512,wg=513,bg=514,md=515,Sg=516,Tg=517,Ag=518,Eg=519,Bc=35044,Kh=35048;var gd="300 es",xi=2e3,za=2001;var sr=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wf=Math.PI/180,Da=180/Math.PI;function kr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function se(e,t,n){return Math.max(t,Math.min(n,e))}function r_(e,t){return(e%t+t)%t}function bf(e,t,n){return(1-n)*e+n*t}function Ui(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function we(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Vt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=p,t[n+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let m=1-a,g=l*d+c*f+h*p+u*x,M=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,g*M);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let y=a*M;if(l=l*m+d*y,c=c*m+f*y,h=h*m+p*y,u=u*m+x*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return t[n]=a*p+h*u+l*f-c*d,t[n+1]=l*p+h*d+c*u-a*f,t[n+2]=c*p+h*f+a*d-l*u,t[n+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(mm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(mm.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),u=2*(s*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sf.copy(this).projectOnVector(t),this.sub(Sf)}reflect(t){return this.sub(Sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sf=new F,mm=new wn,Jt=class e{constructor(t,n,i,r,s,o,a,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=r[0],m=r[3],g=r[6],M=r[1],v=r[4],y=r[7],T=r[2],S=r[5],b=r[8];return s[0]=o*x+a*M+l*T,s[3]=o*m+a*v+l*S,s[6]=o*g+a*y+l*b,s[1]=c*x+h*M+u*T,s[4]=c*m+h*v+u*S,s[7]=c*g+h*y+u*b,s[2]=d*x+f*M+p*T,s[5]=d*m+f*v+p*S,s[8]=d*g+f*y+p*b,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=f*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Tf.makeScale(t,n)),this}rotate(t){return this.premultiply(Tf.makeRotation(-t)),this}translate(t,n){return this.premultiply(Tf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tf=new Jt;function xd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ka(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Cg(){let e=ka("canvas");return e.style.display="block",e}var gm={};function So(e){e in gm||(gm[e]=!0,console.warn(e))}function Rg(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var xm=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s_(){let e={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xe&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(r.r=_o(r.r),r.g=_o(r.g),r.b=_o(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wi?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return So("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return So("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ms]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:xm,fromXYZ:ym,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:xm,fromXYZ:ym,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),e}var ce=s_();function ir(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function _o(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var io,Vc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{io===void 0&&(io=ka("canvas")),io.width=t.width,io.height=t.height;let r=io.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=io}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ka("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ir(n[i]/255)*255):n[i]=ir(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o_=0,To=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Af(r[o].image)):s.push(Af(r[o]))}else s=Af(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function Af(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Vc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a_=0,Ef=new F,bn=class e extends sr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Dr,r=Dr,s=rn,o=Br,a=ii,l=vi,c=e.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=kr(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case Dr:t.x=t.x<0?0:1;break;case Fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case Dr:t.y=t.y<0?0:1;break;case Fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ad;bn.DEFAULT_ANISOTROPY=1;var ue=class e{constructor(t=0,n=0,i=0,r=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,y=(f+1)/2,T=(g+1)/2,S=(h+d)/4,b=(u+x)/4,C=(p+m)/4;return v>y&&v>T?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=b/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=b/s,r=C/s),this.set(i,r,s,n),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=se(this.x,t.x,n.x),this.y=se(this.y,t.y,n.y),this.z=se(this.z,t.z,n.z),this.w=se(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=se(this.x,t,n),this.y=se(this.y,t,n),this.z=se(this.z,t,n),this.w=se(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends sr{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ue(0,0,t,n),this.scissorTest=!1,this.viewport=new ue(0,0,t,n);let r={width:t,height:n,depth:i.depth},s=new bn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new To(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Gc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},La=class extends bn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends bn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(pi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(pi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=pi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uc.copy(i.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(va),fc.subVectors(this.max,va),ro.subVectors(t.a,va),so.subVectors(t.b,va),oo.subVectors(t.c,va),Er.subVectors(so,ro),Cr.subVectors(oo,so),ls.subVectors(ro,oo);let n=[0,-Er.z,Er.y,0,-Cr.z,Cr.y,0,-ls.z,ls.y,Er.z,0,-Er.x,Cr.z,0,-Cr.x,ls.z,0,-ls.x,-Er.y,Er.x,0,-Cr.y,Cr.x,0,-ls.y,ls.x,0];return!Cf(n,ro,so,oo,fc)||(n=[1,0,0,0,1,0,0,0,1],!Cf(n,ro,so,oo,fc))?!1:(dc.crossVectors(Er,Cr),n=[dc.x,dc.y,dc.z],Cf(n,ro,so,oo,fc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new F,new F,new F,new F,new F,new F,new F,new F],pi=new F,uc=new Ni,ro=new F,so=new F,oo=new F,Er=new F,Cr=new F,ls=new F,va=new F,fc=new F,dc=new F,cs=new F;function Cf(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){cs.fromArray(e,s);let a=r.x*Math.abs(cs.x)+r.y*Math.abs(cs.y)+r.z*Math.abs(cs.z),l=t.dot(cs),c=n.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var l_=new Ni,_a=new F,Rf=new F,or=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):l_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let n=_a.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(_a,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(Rf)),this.expandByPoint(_a.copy(t.center).sub(Rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ki=new F,If=new F,pc=new F,Rr=new F,Pf=new F,mc=new F,zf=new F,Ua=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ki.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){If.copy(t).add(n).multiplyScalar(.5),pc.copy(n).sub(t).normalize(),Rr.copy(this.origin).sub(If);let s=t.distanceTo(n)*.5,o=-this.direction.dot(pc),a=Rr.dot(this.direction),l=-Rr.dot(pc),c=Rr.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(If).addScaledVector(pc,d),f}intersectSphere(t,n){Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,n,i,r,s){Pf.subVectors(n,t),mc.subVectors(i,t),zf.crossVectors(Pf,mc);let o=this.direction.dot(zf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rr.subVectors(this.origin,t);let l=a*this.direction.dot(mc.crossVectors(Rr,mc));if(l<0)return null;let c=a*this.direction.dot(Pf.cross(Rr));if(c<0||l+c>o)return null;let h=-a*Rr.dot(zf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class e{constructor(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,m)}set(t,n,i,r,s,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/ao.setFromMatrixColumn(t,0).length(),s=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=p+f*c,n[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d+x*a,n[4]=p*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-p,n[6]=x+d*a,n[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;n[0]=d-x*a,n[4]=-o*u,n[8]=p+f*a,n[1]=f+p*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+x,n[1]=l*u,n[5]=x*c+d,n[9]=f*c-p,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=x-d*u,n[8]=p*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+x,n[5]=o*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=a*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c_,t,h_)}lookAt(t,n,i){let r=this.elements;return Fn.subVectors(t,n),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ir.crossVectors(i,Fn),Ir.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ir.crossVectors(i,Fn)),Ir.normalize(),gc.crossVectors(Fn,Ir),r[0]=Ir.x,r[4]=gc.x,r[8]=Fn.x,r[1]=Ir.y,r[5]=gc.y,r[9]=Fn.y,r[2]=Ir.z,r[6]=gc.z,r[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],M=i[3],v=i[7],y=i[11],T=i[15],S=r[0],b=r[4],C=r[8],w=r[12],_=r[1],A=r[5],R=r[9],P=r[13],N=r[2],D=r[6],U=r[10],L=r[14],B=r[3],X=r[7],G=r[11],j=r[15];return s[0]=o*S+a*_+l*N+c*B,s[4]=o*b+a*A+l*D+c*X,s[8]=o*C+a*R+l*U+c*G,s[12]=o*w+a*P+l*L+c*j,s[1]=h*S+u*_+d*N+f*B,s[5]=h*b+u*A+d*D+f*X,s[9]=h*C+u*R+d*U+f*G,s[13]=h*w+u*P+d*L+f*j,s[2]=p*S+x*_+m*N+g*B,s[6]=p*b+x*A+m*D+g*X,s[10]=p*C+x*R+m*U+g*G,s[14]=p*w+x*P+m*L+g*j,s[3]=M*S+v*_+y*N+T*B,s[7]=M*b+v*A+y*D+T*X,s[11]=M*C+v*R+y*U+T*G,s[15]=M*w+v*P+y*L+T*j,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+s*l*u-r*c*u-s*a*d+i*c*d+r*a*f-i*l*f)+x*(+n*l*f-n*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+m*(+n*c*u-n*a*f-s*o*u+i*o*f+s*a*h-i*c*h)+g*(-r*a*h-n*l*u+n*a*d+r*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=u*m*c-x*d*c+x*l*f-a*m*f-u*l*g+a*d*g,v=p*d*c-h*m*c-p*l*f+o*m*f+h*l*g-o*d*g,y=h*x*c-p*u*c+p*a*f-o*x*f-h*a*g+o*u*g,T=p*u*l-h*x*l-p*a*d+o*x*d+h*a*m-o*u*m,S=n*M+i*v+r*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return t[0]=M*b,t[1]=(x*d*s-u*m*s-x*r*f+i*m*f+u*r*g-i*d*g)*b,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*g+i*l*g)*b,t[3]=(u*l*s-a*d*s-u*r*c+i*d*c+a*r*f-i*l*f)*b,t[4]=v*b,t[5]=(h*m*s-p*d*s+p*r*f-n*m*f-h*r*g+n*d*g)*b,t[6]=(p*l*s-o*m*s-p*r*c+n*m*c+o*r*g-n*l*g)*b,t[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*f+n*l*f)*b,t[8]=y*b,t[9]=(p*u*s-h*x*s-p*i*f+n*x*f+h*i*g-n*u*g)*b,t[10]=(o*x*s-p*a*s+p*i*c-n*x*c-o*i*g+n*a*g)*b,t[11]=(h*a*s-o*u*s-h*i*c+n*u*c+o*i*f-n*a*f)*b,t[12]=T*b,t[13]=(h*x*r-p*u*r+p*i*d-n*x*d-h*i*m+n*u*m)*b,t[14]=(p*a*r-o*x*r-p*i*l+n*x*l+o*i*m-n*a*m)*b,t[15]=(o*u*r-h*a*r+h*i*l-n*u*l-o*i*d+n*a*d)*b,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,x=o*h,m=o*u,g=a*u,M=l*c,v=l*h,y=l*u,T=i.x,S=i.y,b=i.z;return r[0]=(1-(x+g))*T,r[1]=(f+y)*T,r[2]=(p-v)*T,r[3]=0,r[4]=(f-y)*S,r[5]=(1-(d+g))*S,r[6]=(m+M)*S,r[7]=0,r[8]=(p+v)*b,r[9]=(m-M)*b,r[10]=(1-(d+x))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=ao.set(r[0],r[1],r[2]).length(),o=ao.set(r[4],r[5],r[6]).length(),a=ao.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],mi.copy(this);let c=1/s,h=1/o,u=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,n.setFromRotationMatrix(mi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=xi,l=!1){let c=this.elements,h=2*s/(n-t),u=2*s/(i-r),d=(n+t)/(n-t),f=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===xi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===za)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=xi,l=!1){let c=this.elements,h=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),f=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===xi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===za)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},ao=new F,mi=new Se,c_=new F(0,0,0),h_=new F(1,1,1),Ir=new F,gc=new F,Fn=new F,Mm=new Se,vm=new wn,ei=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Mm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return vm.setFromEuler(this),this.setFromQuaternion(vm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u_=0,_m=new F,lo=new wn,Qi=new Se,xc=new F,wa=new F,f_=new F,d_=new wn,wm=new F(1,0,0),bm=new F(0,1,0),Sm=new F(0,0,1),Tm={type:"added"},p_={type:"removed"},co={type:"childadded",child:null},Df={type:"childremoved",child:null},fe=class e extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new ei,i=new wn,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new Jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return lo.setFromAxisAngle(t,n),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,n){return lo.setFromAxisAngle(t,n),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(wm,t)}rotateY(t){return this.rotateOnAxis(bm,t)}rotateZ(t){return this.rotateOnAxis(Sm,t)}translateOnAxis(t,n){return _m.copy(t).applyQuaternion(this.quaternion),this.position.add(_m.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(wm,t)}translateY(t){return this.translateOnAxis(bm,t)}translateZ(t){return this.translateOnAxis(Sm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?xc.copy(t):xc.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(wa,xc,this.up):Qi.lookAt(xc,wa,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),lo.setFromRotationMatrix(Qi),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tm),co.child=t,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(p_),Df.child=t,this.dispatchEvent(Df),Df.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tm),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,f_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,d_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};fe.DEFAULT_UP=new F(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new F,tr=new F,kf=new F,er=new F,ho=new F,uo=new F,Am=new F,Lf=new F,Uf=new F,Nf=new F,Ff=new ue,Of=new ue,Bf=new ue,nr=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),gi.subVectors(t,n),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){gi.subVectors(r,n),tr.subVectors(i,n),kf.subVectors(t,n);let o=gi.dot(gi),a=gi.dot(tr),l=gi.dot(kf),c=tr.dot(tr),h=tr.dot(kf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return Ff.setScalar(0),Of.setScalar(0),Bf.setScalar(0),Ff.fromBufferAttribute(t,n),Of.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ff,s.x),o.addScaledVector(Of,s.y),o.addScaledVector(Bf,s.z),o}static isFrontFacing(t,n,i,r){return gi.subVectors(i,n),tr.subVectors(t,n),gi.cross(tr).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),gi.cross(tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return e.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,s=this.c,o,a;ho.subVectors(r,i),uo.subVectors(s,i),Lf.subVectors(t,i);let l=ho.dot(Lf),c=uo.dot(Lf);if(l<=0&&c<=0)return n.copy(i);Uf.subVectors(t,r);let h=ho.dot(Uf),u=uo.dot(Uf);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ho,o);Nf.subVectors(t,s);let f=ho.dot(Nf),p=uo.dot(Nf);if(p>=0&&f<=p)return n.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),n.copy(i).addScaledVector(uo,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Am.subVectors(s,r),a=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(Am,a);let g=1/(m+x+d);return o=x*g,a=d*g,n.copy(i).addScaledVector(ho,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},yc={h:0,s:0,l:0};function Vf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var vt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=ce.workingColorSpace){if(t=r_(t,1),n=se(n,0,1),i=se(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Vf(o,s,t+1/3),this.g=Vf(o,s,t),this.b=Vf(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,n=_n){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=_n){let i=Ig[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}copyLinearToSRGB(t){return this.r=_o(t.r),this.g=_o(t.g),this.b=_o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return ce.workingToColorSpace(fn.copy(this),t),Math.round(se(fn.r*255,0,255))*65536+Math.round(se(fn.g*255,0,255))*256+Math.round(se(fn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace(fn.copy(this),n);let i=fn.r,r=fn.g,s=fn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace(fn.copy(this),n),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=_n){ce.workingToColorSpace(fn.copy(this),t);let n=fn.r,i=fn.g,r=fn.b;return t!==_n?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(Pr),this.setHSL(Pr.h+t,Pr.s+n,Pr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Pr),t.getHSL(yc);let i=bf(Pr.h,yc.h,n),r=bf(Pr.s,yc.s,n),s=bf(Pr.l,yc.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new vt;vt.NAMES=Ig;var m_=0,yi=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=ds,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Nc,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uc&&(i.blendSrc=this.blendSrc),this.blendDst!==Nc&&(i.blendDst=this.blendDst),this.blendEquation!==Lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new F,Mc=new Vt,g_=0,ae=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g_++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mc.fromBufferAttribute(this,n),Mc.applyMatrix3(t),this.setXY(n,Mc.x,Mc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix3(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(t),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.transformDirection(t),this.setXYZ(n,He.x,He.y,He.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ui(n,this.array)),n}setX(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ui(n,this.array)),n}setY(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ui(n,this.array)),n}setZ(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ui(n,this.array)),n}setW(t,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=we(n,this.array),i=we(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=we(n,this.array),i=we(i,this.array),r=we(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=we(n,this.array),i=we(i,this.array),r=we(r,this.array),s=we(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}};var Fa=class extends ae{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Oa=class extends ae{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ut=class extends ae{constructor(t,n,i){super(new Float32Array(t),n,i)}},x_=0,Kn=new Se,Gf=new fe,fo=new F,On=new Ni,ba=new Ni,Ke=new F,re=class e extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Oa:Fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,n,i){return Kn.makeTranslation(t,n,i),this.applyMatrix4(Kn),this}scale(t,n,i){return Kn.makeScale(t,n,i),this.applyMatrix4(Kn),this}lookAt(t){return Gf.lookAt(t),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(On.min,ba.min),On.expandByPoint(Ke),Ke.addVectors(On.max,ba.max),On.expandByPoint(Ke)):(On.expandByPoint(ba.min),On.expandByPoint(ba.max))}On.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ke.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ke));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(fo.fromBufferAttribute(t,c),Ke.add(fo)),r=Math.max(r,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;let c=new F,h=new F,u=new F,d=new Vt,f=new Vt,p=new Vt,x=new F,m=new F;function g(C,w,_){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,_),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,w),p.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let A=1/(f.x*p.y-p.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(A),a[C].add(x),a[w].add(x),a[_].add(x),l[C].add(m),l[w].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){let _=M[C],A=_.start,R=_.count;for(let P=A,N=A+R;P<N;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new F,y=new F,T=new F,S=new F;function b(C){T.fromBufferAttribute(r,C),S.copy(T);let w=a[C];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(S,w);let A=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,w=M.length;C<w;++C){let _=M[C],A=_.start,R=_.count;for(let P=A,N=A+R;P<N;P+=3)b(t.getX(P+0)),b(t.getX(P+1)),b(t.getX(P+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ae(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ke.fromBufferAttribute(t,n),Ke.normalize(),t.setXYZ(n,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Em=new Se,hs=new Ua,vc=new or,Cm=new F,_c=new F,wc=new F,bc=new F,Hf=new F,Sc=new F,Rm=new F,Tc=new F,gt=class extends fe{constructor(t=new re,n=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Sc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Hf.fromBufferAttribute(u,t),o?Sc.addScaledVector(Hf,h):Sc.addScaledVector(Hf.sub(n),h))}n.add(Sc)}return n}raycast(t,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),hs.copy(t.ray).recast(t.near),!(vc.containsPoint(hs.origin)===!1&&(hs.intersectSphere(vc,Cm)===null||hs.origin.distanceToSquared(Cm)>(t.far-t.near)**2))&&(Em.copy(s).invert(),hs.copy(t.ray).applyMatrix4(Em),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,hs)))}_computeIntersections(t,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=a.getX(y),b=a.getX(y+1),C=a.getX(y+2);r=Ac(this,g,t,i,c,h,u,S,b,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);r=Ac(this,o,t,i,c,h,u,M,v,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,T=v;y<T;y+=3){let S=y,b=y+1,C=y+2;r=Ac(this,g,t,i,c,h,u,S,b,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,v=m+1,y=m+2;r=Ac(this,o,t,i,c,h,u,M,v,y),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}};function y_(e,t,n,i,r,s,o,a){let l;if(t.side===Sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===rr,a),l===null)return null;Tc.copy(a),Tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tc);return c<n.near||c>n.far?null:{distance:c,point:Tc.clone(),object:e}}function Ac(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,_c),e.getVertexPosition(l,wc),e.getVertexPosition(c,bc);let h=y_(e,t,n,i,_c,wc,bc,Rm);if(h){let u=new F;nr.getBarycoord(Rm,_c,wc,bc,u),r&&(h.uv=nr.getInterpolatedAttribute(r,a,l,c,u,new Vt)),s&&(h.uv1=nr.getInterpolatedAttribute(s,a,l,c,u,new Vt)),o&&(h.normal=nr.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};nr.getNormal(_c,wc,bc,d.normal),h.face=d,h.barycoord=u}return h}var Ve=class e extends re{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,t,o,s,0),p("z","y","x",1,-1,i,n,-t,o,s,1),p("x","z","y",1,1,t,i,n,r,o,2),p("x","z","y",1,-1,t,i,-n,r,o,3),p("x","y","z",1,-1,t,n,i,r,s,4),p("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function p(x,m,g,M,v,y,T,S,b,C,w){let _=y/b,A=T/C,R=y/2,P=T/2,N=S/2,D=b+1,U=C+1,L=0,B=0,X=new F;for(let G=0;G<U;G++){let j=G*A-P;for(let it=0;it<D;it++){let ft=it*_-R;X[x]=ft*M,X[m]=j*v,X[g]=N,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(it/b),u.push(1-G/C),L+=1}}for(let G=0;G<C;G++)for(let j=0;j<b;j++){let it=d+j+D*G,ft=d+j+D*(G+1),Gt=d+(j+1)+D*(G+1),zt=d+(j+1)+D*G;l.push(it,ft,zt),l.push(ft,Gt,zt),B+=6}a.addGroup(f,B,w),f+=B,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function dn(e){let t={};for(let n=0;n<e.length;n++){let i=ws(e[n]);for(let r in i)t[r]=i[r]}return t}function M_(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Pg={clone:ws,merge:dn},v_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=M_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ba=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new F,Im=new Vt,Pm=new Vt,Qe=class extends Ba{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-t/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-t/zr.z)}getViewSize(t,n){return this.getViewBounds(t,Im,Pm),n.subVectors(Pm,Im)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(wf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},po=-90,mo=1,Wc=class extends fe{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qe(po,mo,t,n);r.layers=this.layers,this.add(r);let s=new Qe(po,mo,t,n);s.layers=this.layers,this.add(s);let o=new Qe(po,mo,t,n);o.layers=this.layers,this.add(o);let a=new Qe(po,mo,t,n);a.layers=this.layers,this.add(a);let l=new Qe(po,mo,t,n);l.layers=this.layers,this.add(l);let c=new Qe(po,mo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Va=class extends bn{constructor(t=[],n=vs,i,r,s,o,a,l,c,h){super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xc=class extends ti{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Va(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ve(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:lr});s.uniforms.tEquirect.value=n;let o=new gt(r,s),a=n.minFilter;return n.minFilter===Br&&(n.minFilter=rn),new Wc(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}},Mt=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},w_={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=n.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Ga=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ha=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Bc,this.updateRanges=[],this.version=0,this.uuid=kr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new F,Eo=class e{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyMatrix4(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.applyNormalMatrix(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)vn.fromBufferAttribute(this,n),vn.transformDirection(t),this.setXYZ(n,vn.x,vn.y,vn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ui(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ui(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ui(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ui(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=we(n,this.array),i=we(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=we(n,this.array),i=we(i,this.array),r=we(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=we(n,this.array),i=we(i,this.array),r=we(r,this.array),s=we(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ae(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fi=class extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},go,Sa=new F,xo=new F,yo=new F,Mo=new Vt,Ta=new Vt,zg=new Se,Ec=new F,Aa=new F,Cc=new F,zm=new Vt,Wf=new Vt,Dm=new Vt,Rn=class extends fe{constructor(t=new Fi){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new re;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ha(n,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Eo(i,3,0,!1)),go.setAttribute("uv",new Eo(i,2,3,!1))}this.geometry=go,this.material=t,this.center=new Vt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xo.setFromMatrixScale(this.matrixWorld),zg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xo.multiplyScalar(-yo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Rc(Ec.set(-.5,-.5,0),yo,o,xo,r,s),Rc(Aa.set(.5,-.5,0),yo,o,xo,r,s),Rc(Cc.set(.5,.5,0),yo,o,xo,r,s),zm.set(0,0),Wf.set(1,0),Dm.set(1,1);let a=t.ray.intersectTriangle(Ec,Aa,Cc,!1,Sa);if(a===null&&(Rc(Aa.set(-.5,.5,0),yo,o,xo,r,s),Wf.set(0,1),a=t.ray.intersectTriangle(Ec,Cc,Aa,!1,Sa),a===null))return;let l=t.ray.origin.distanceTo(Sa);l<t.near||l>t.far||n.push({distance:l,point:Sa.clone(),uv:nr.getInterpolation(Sa,Ec,Aa,Cc,zm,Wf,Dm,new Vt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Rc(e,t,n,i,r,s){Mo.subVectors(e,n).addScalar(.5).multiply(i),r!==void 0?(Ta.x=s*Mo.x-r*Mo.y,Ta.y=r*Mo.x+s*Mo.y):Ta.copy(Mo),e.copy(t),e.x+=Ta.x,e.y+=Ta.y,e.applyMatrix4(zg)}var Oi=class extends bn{constructor(t=null,n=1,i=1,r,s,o,a,l,c=Cn,h=Cn,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends ae{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vo=new Se,km=new Se,Ic=[],Lm=new Ni,b_=new Se,Ea=new gt,Ca=new or,ni=class extends gt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,b_)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,vo),Lm.copy(t.boundingBox).applyMatrix4(vo),this.boundingBox.union(Lm)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,vo),Ca.copy(t.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(Ca)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,vo),km.multiplyMatrices(i,vo),Ea.matrixWorld=km,Ea.raycast(t,Ic);for(let o=0,a=Ic.length;o<a;o++){let l=Ic[o];l.instanceId=s,l.object=this,n.push(l)}Ic.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(r*this.count),r,this.count,Mh,_i));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xf=new F,S_=new F,T_=new Jt,Qn=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=Xf.subVectors(i,n).cross(S_.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Xf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||T_.getNormalMatrix(t),r=this.coplanarPoint(Xf).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new or,A_=new Vt(.5,.5),Pc=new F,Co=class{constructor(t=new Qn,n=new Qn,i=new Qn,r=new Qn,s=new Qn,o=new Qn){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=xi,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],M=s[12],v=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-o,f-h,g-p,T-M).normalize(),r[1].setComponents(c+o,f+h,g+p,T+M).normalize(),r[2].setComponents(c+a,f+u,g+x,T+v).normalize(),r[3].setComponents(c-a,f-u,g-x,T-v).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(c-l,f-d,g-m,T-y).normalize();else if(r[4].setComponents(c-l,f-d,g-m,T-y).normalize(),n===xi)r[5].setComponents(c+l,f+d,g+m,T+y).normalize();else if(n===za)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let n=A_.distanceTo(t.center);return us.radius=.7071067811865476+n,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Pc.x=r.normal.x>0?t.max.x:t.min.x,Pc.y=r.normal.y>0?t.max.y:t.min.y,Pc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qc=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Um=new Se,Kf=new Ua,zc=new or,Dc=new F,Wa=class extends fe{constructor(t=new re,n=new qc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(r),zc.radius+=s,t.ray.intersectsSphere(zc)===!1)return;Um.copy(r).invert(),Kf.copy(t.ray).applyMatrix4(Um);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Dc.fromBufferAttribute(u,m),Nm(Dc,m,l,r,t,n,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Dc.fromBufferAttribute(u,p),Nm(Dc,p,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nm(e,t,n,i,r,s,o){let a=Kf.distanceSqToPoint(e);if(a<n){let l=new F;Kf.closestPointToPoint(e,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends bn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xa=class extends bn{constructor(t,n,i=Vr,r,s,o,a=Cn,l=Cn,c,h=bo,u=1){if(h!==bo&&h!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new To(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},qa=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ar=class e extends re{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new F,h=new Vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},te=class e extends re{constructor(t=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;M(),o===!1&&(t>0&&v(!0),n>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function M(){let y=new F,T=new F,S=0,b=(n-t)/i;for(let C=0;C<=s;C++){let w=[],_=C/s,A=_*(n-t)+t;for(let R=0;R<=r;R++){let P=R/r,N=P*l+a,D=Math.sin(N),U=Math.cos(N);T.x=A*D,T.y=-_*i+m,T.z=A*U,u.push(T.x,T.y,T.z),y.set(D,b,U).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-_),w.push(p++)}x.push(w)}for(let C=0;C<r;C++)for(let w=0;w<s;w++){let _=x[w][C],A=x[w+1][C],R=x[w+1][C+1],P=x[w][C+1];(t>0||w!==0)&&(h.push(_,A,P),S+=3),(n>0||w!==s-1)&&(h.push(A,R,P),S+=3)}c.addGroup(g,S,0),g+=S}function v(y){let T=p,S=new Vt,b=new F,C=0,w=y===!0?t:n,_=y===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),p++;let A=p;for(let R=0;R<=r;R++){let N=R/r*l+a,D=Math.cos(N),U=Math.sin(N);b.x=w*U,b.y=m*_,b.z=w*D,u.push(b.x,b.y,b.z),d.push(0,_,0),S.x=D*.5+.5,S.y=U*.5*_+.5,f.push(S.x,S.y),p++}for(let R=0;R<r;R++){let P=T+R,N=A+R;y===!0?h.push(N,N+1,P):h.push(N+1,N,P),C+=3}c.addGroup(g,C,y===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ro=class e extends te{constructor(t=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ya=class e extends re{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(s.slice(),3)),this.setAttribute("uv",new Ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new F,y=new F,T=new F;for(let S=0;S<n.length;S+=3)f(n[S+0],v),f(n[S+1],y),f(n[S+2],T),l(v,y,T,M)}function l(M,v,y,T){let S=T+1,b=[];for(let C=0;C<=S;C++){b[C]=[];let w=M.clone().lerp(y,C/S),_=v.clone().lerp(y,C/S),A=S-C;for(let R=0;R<=A;R++)R===0&&C===S?b[C][R]=w:b[C][R]=w.clone().lerp(_,R/A)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let _=Math.floor(w/2);w%2===0?(d(b[C][_+1]),d(b[C+1][_]),d(b[C][_])):(d(b[C][_+1]),d(b[C+1][_+1]),d(b[C+1][_]))}}function c(M){let v=new F;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(M),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function h(){let M=new F;for(let v=0;v<s.length;v+=3){M.x=s[v+0],M.y=s[v+1],M.z=s[v+2];let y=m(M)/2/Math.PI+.5,T=g(M)/Math.PI+.5;o.push(y,1-T)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],T=o[M+4],S=Math.max(v,y,T),b=Math.min(v,y,T);S>.9&&b<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function p(){let M=new F,v=new F,y=new F,T=new F,S=new Vt,b=new Vt,C=new Vt;for(let w=0,_=0;w<s.length;w+=9,_+=6){M.set(s[w+0],s[w+1],s[w+2]),v.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),S.set(o[_+0],o[_+1]),b.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),T.copy(M).add(v).add(y).divideScalar(3);let A=m(T);x(S,_+0,M,A),x(b,_+2,v,A),x(C,_+4,y,A)}}function x(M,v,y,T){T<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Za=class e extends Ya{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var gs=class e extends Ya{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var In=class e extends re{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,d=n/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*d-o;for(let v=0;v<c;v++){let y=v*u-s;p.push(y,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let v=M+c*g,y=M+c*(g+1),T=M+1+c*(g+1),S=M+1+c*g;f.push(v,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},$a=class e extends re{constructor(t=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,d=(n-t)/r,f=new F,p=new Vt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/n+1)/2,p.y=(f.y/n+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let g=0;g<i;g++){let M=g+m,v=M,y=M+i+1,T=M+i+2,S=M+1;a.push(v,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ye=class e extends re{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let M=[],v=g/i,y=0;g===0&&o===0?y=.5/n:g===i&&l===Math.PI&&(y=-.5/n);for(let T=0;T<=n;T++){let S=T/n;u.x=-t*Math.cos(r+S*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(r+S*s)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-v),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<n;M++){let v=h[g][M+1],y=h[g][M],T=h[g+1][M],S=h[g+1][M+1];(g!==0||o>0)&&f.push(v,y,S),(g!==i-1||l<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Io=class e extends re{constructor(t=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let p=0;p<=r;p++){let x=p/r*s,m=f/i*Math.PI*2;u.x=(t+n*Math.cos(m))*Math.cos(x),u.y=(t+n*Math.cos(m))*Math.sin(x),u.z=n*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=r;p++){let x=(r+1)*f+p-1,m=(r+1)*(f-1)+p-1,g=(r+1)*(f-1)+p,M=(r+1)*f+p;o.push(x,m,M),o.push(m,g,M)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yt=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ja=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yc=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function E_(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var xs=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],t<r)break t}o=n.length;break e}if(!(t>=s)){let a=n[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$c=class extends xs{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $f:s=t,a=2*n-i;break;case Jf:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $f:o=t,l=2*i-n;break;case Jf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let T=0;T!==a;++T)s[T]=g*o[h+T]+M*o[c+T]+v*o[l+T]+y*o[u+T];return s}},Jc=class extends xs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},jc=class extends xs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(n,this.TimeBufferType),this.values=kc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Ia:n=this.InterpolantFactoryMethodDiscrete;break;case Oc:n=this.InterpolantFactoryMethodLinear;break;case Lc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&E_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Lc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=n[u+p];if(x!==n[d+p]||x!==n[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Oc;var Nr=class extends Bn{constructor(t,n,i){super(t,n,i)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Ia;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Bn{constructor(t,n,i,r){super(t,n,i,r)}};Kc.prototype.ValueTypeName="color";var Qc=class extends Bn{constructor(t,n,i,r){super(t,n,i,r)}};Qc.prototype.ValueTypeName="number";var th=class extends xs{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=t*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ja=class extends Bn{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends Bn{constructor(t,n,i){super(t,n,i)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Ia;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Bn{constructor(t,n,i,r){super(t,n,i,r)}};eh.prototype.ValueTypeName="vector";var nh=class{constructor(t,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dg=new nh,ih=class{constructor(t){this.manager=t!==void 0?t:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=class extends fe{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Ka=class extends ys{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},qf=new Se,Fm=new F,Om=new F,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Fm.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fm),Om.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Om),n.updateMatrixWorld(),qf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qf=class extends Qa{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=Da*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},tl=class extends ys{constructor(t,n,i=0,r=Math.PI/3,s=0,o=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Qf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Bm=new Se,Ra=new F,Yf=new F,td=class extends Qa{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ra.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ra),Yf.copy(i.position),Yf.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Yf),i.updateMatrixWorld(),r.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Bm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bm,i.coordinateSystem,i.reversedDepth)}},Ms=class extends ys{constructor(t,n,i=0,r=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},el=class extends Ba{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ed=class extends Qa{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends ys{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rh=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Md="\\[\\]\\.:\\/",C_=new RegExp("["+Md+"]","g"),vd="[^"+Md+"]",R_="[^"+Md.replace("\\.","")+"]",I_=/((?:WC+[\/:])*)/.source.replace("WC",vd),P_=/(WCOD+)?/.source.replace("WCOD",R_),z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vd),D_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vd),k_=new RegExp("^"+I_+P_+z_+D_+"$"),L_=["material","materials","bones","map"],nd=class{constructor(t,n,i){let r=i||Re.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Re=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C_,"")}static parseTrackName(t){let n=k_.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);L_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=nd;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YC=new Float32Array(1);function _d(e,t,n,i){let r=U_(i);switch(n){case fd:return e*t;case Mh:return e*t/r.components*r.byteLength;case vh:return e*t/r.components*r.byteLength;case pd:return e*t*2/r.components*r.byteLength;case _h:return e*t*2/r.components*r.byteLength;case dd:return e*t*3/r.components*r.byteLength;case ii:return e*t*4/r.components*r.byteLength;case wh:return e*t*4/r.components*r.byteLength;case sl:case ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case al:case ll:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sh:case Ah:return Math.max(e,16)*Math.max(t,8)/4;case bh:case Th:return Math.max(e,8)*Math.max(t,8)/2;case Eh:case Ch:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case zh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case kh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Wh:case Xh:case qh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Yh:case Zh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case $h:case Jh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function U_(e){switch(e){case vi:case ld:return{byteLength:1,components:1};case zo:case cd:case Do:return{byteLength:2,components:1};case xh:case yh:return{byteLength:2,components:4};case Vr:case gh:case _i:return{byteLength:4,components:1};case hd:case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ix(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function V_(e){let t=new WeakMap;function n(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var G_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H_=`#ifdef USE_ALPHAHASH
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
#endif`,W_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z_=`#ifdef USE_AOMAP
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
#endif`,$_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J_=`#ifdef USE_BATCHING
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
#endif`,j_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ew=`#ifdef USE_IRIDESCENCE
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
#endif`,nw=`#ifdef USE_BUMPMAP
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
#endif`,iw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ow=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uw=`#define PI 3.141592653589793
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
} // validated`,fw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dw=`vec3 transformedNormal = objectNormal;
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
#endif`,pw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vw=`#ifdef USE_ENVMAP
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
#endif`,_w=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ww=`#ifdef USE_ENVMAP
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
#endif`,bw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sw=`#ifdef USE_ENVMAP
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
#endif`,Tw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Aw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ew=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rw=`#ifdef USE_GRADIENTMAP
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
}`,Iw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dw=`uniform bool receiveShadow;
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
#endif`,kw=`#ifdef USE_ENVMAP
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
#endif`,Lw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ow=`PhysicalMaterial material;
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
#endif`,Bw=`struct PhysicalMaterial {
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
}`,Vw=`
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
#endif`,Gw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ww=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$w=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jw=`#if defined( USE_POINTS_UV )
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
#endif`,Kw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`#ifdef USE_MORPHTARGETS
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
#endif`,rb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hb=`#ifdef USE_NORMALMAP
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
#endif`,ub=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ab=`float getShadowMask() {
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
}`,Eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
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
#endif`,Rb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ib=`#ifdef USE_SKINNING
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
#endif`,Pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gb=`uniform sampler2D t2D;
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`#include <common>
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
}`,Zb=`#if DEPTH_PACKING == 3200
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
}`,$b=`#define DISTANCE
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
}`,Jb=`#define DISTANCE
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#define LAMBERT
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
}`,r2=`#define LAMBERT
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
}`,s2=`#define MATCAP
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
}`,o2=`#define MATCAP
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
}`,a2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,u2=`#define STANDARD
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
}`,f2=`#define STANDARD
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
}`,d2=`#define TOON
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
}`,p2=`#define TOON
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
}`,x2=`#include <common>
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
}`,y2=`uniform vec3 color;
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
}`,M2=`uniform float rotation;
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
}`,v2=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:G_,alphahash_pars_fragment:H_,alphamap_fragment:W_,alphamap_pars_fragment:X_,alphatest_fragment:q_,alphatest_pars_fragment:Y_,aomap_fragment:Z_,aomap_pars_fragment:$_,batching_pars_vertex:J_,batching_vertex:j_,begin_vertex:K_,beginnormal_vertex:Q_,bsdfs:tw,iridescence_fragment:ew,bumpmap_pars_fragment:nw,clipping_planes_fragment:iw,clipping_planes_pars_fragment:rw,clipping_planes_pars_vertex:sw,clipping_planes_vertex:ow,color_fragment:aw,color_pars_fragment:lw,color_pars_vertex:cw,color_vertex:hw,common:uw,cube_uv_reflection_fragment:fw,defaultnormal_vertex:dw,displacementmap_pars_vertex:pw,displacementmap_vertex:mw,emissivemap_fragment:gw,emissivemap_pars_fragment:xw,colorspace_fragment:yw,colorspace_pars_fragment:Mw,envmap_fragment:vw,envmap_common_pars_fragment:_w,envmap_pars_fragment:ww,envmap_pars_vertex:bw,envmap_physical_pars_fragment:kw,envmap_vertex:Sw,fog_vertex:Tw,fog_pars_vertex:Aw,fog_fragment:Ew,fog_pars_fragment:Cw,gradientmap_pars_fragment:Rw,lightmap_pars_fragment:Iw,lights_lambert_fragment:Pw,lights_lambert_pars_fragment:zw,lights_pars_begin:Dw,lights_toon_fragment:Lw,lights_toon_pars_fragment:Uw,lights_phong_fragment:Nw,lights_phong_pars_fragment:Fw,lights_physical_fragment:Ow,lights_physical_pars_fragment:Bw,lights_fragment_begin:Vw,lights_fragment_maps:Gw,lights_fragment_end:Hw,logdepthbuf_fragment:Ww,logdepthbuf_pars_fragment:Xw,logdepthbuf_pars_vertex:qw,logdepthbuf_vertex:Yw,map_fragment:Zw,map_pars_fragment:$w,map_particle_fragment:Jw,map_particle_pars_fragment:jw,metalnessmap_fragment:Kw,metalnessmap_pars_fragment:Qw,morphinstance_vertex:tb,morphcolor_vertex:eb,morphnormal_vertex:nb,morphtarget_pars_vertex:ib,morphtarget_vertex:rb,normal_fragment_begin:sb,normal_fragment_maps:ob,normal_pars_fragment:ab,normal_pars_vertex:lb,normal_vertex:cb,normalmap_pars_fragment:hb,clearcoat_normal_fragment_begin:ub,clearcoat_normal_fragment_maps:fb,clearcoat_pars_fragment:db,iridescence_pars_fragment:pb,opaque_fragment:mb,packing:gb,premultiplied_alpha_fragment:xb,project_vertex:yb,dithering_fragment:Mb,dithering_pars_fragment:vb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:wb,shadowmap_pars_fragment:bb,shadowmap_pars_vertex:Sb,shadowmap_vertex:Tb,shadowmask_pars_fragment:Ab,skinbase_vertex:Eb,skinning_pars_vertex:Cb,skinning_vertex:Rb,skinnormal_vertex:Ib,specularmap_fragment:Pb,specularmap_pars_fragment:zb,tonemapping_fragment:Db,tonemapping_pars_fragment:kb,transmission_fragment:Lb,transmission_pars_fragment:Ub,uv_pars_fragment:Nb,uv_pars_vertex:Fb,uv_vertex:Ob,worldpos_vertex:Bb,background_vert:Vb,background_frag:Gb,backgroundCube_vert:Hb,backgroundCube_frag:Wb,cube_vert:Xb,cube_frag:qb,depth_vert:Yb,depth_frag:Zb,distanceRGBA_vert:$b,distanceRGBA_frag:Jb,equirect_vert:jb,equirect_frag:Kb,linedashed_vert:Qb,linedashed_frag:t2,meshbasic_vert:e2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:r2,meshmatcap_vert:s2,meshmatcap_frag:o2,meshnormal_vert:a2,meshnormal_frag:l2,meshphong_vert:c2,meshphong_frag:h2,meshphysical_vert:u2,meshphysical_frag:f2,meshtoon_vert:d2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:x2,shadow_frag:y2,sprite_vert:M2,sprite_frag:v2},ut={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Vi={basic:{uniforms:dn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:dn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new vt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:dn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:dn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:dn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new vt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:dn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:dn([ut.points,ut.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:dn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:dn([ut.common,ut.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:dn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:dn([ut.sprite,ut.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:dn([ut.common,ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:dn([ut.lights,ut.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Vi.physical={uniforms:dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Qh={r:0,b:0,g:0},bs=new ei,_2=new Se;function w2(e,t,n,i,r,s,o){let a=new vt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?n:t).get(y)),y}function x(v){let y=!1,T=p(v);T===null?g(a,l):T&&T.isColor&&(g(T,1),y=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(v,y){let T=p(y);T&&(T.isCubeTexture||T.mapping===nl)?(h===void 0&&(h=new gt(new Ve(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ws(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_2.makeRotationFromEuler(bs)),h.material.toneMapped=ce.getTransfer(T.colorSpace)!==xe,(u!==T||d!==T.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=e.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new gt(new In(2,2),new We({name:"BackgroundMaterial",uniforms:ws(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ce.getTransfer(T.colorSpace)!==xe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(Qh,yd(e)),i.buffers.color.setClear(Qh.r,Qh.g,Qh.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m,dispose:M}}function b2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(_,A,R,P,N){let D=!1,U=u(P,R,A);s!==U&&(s=U,c(s.object)),D=f(_,P,R,N),D&&p(_,P,R,N),N!==null&&t.update(N,e.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(_,A,R,P),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return e.createVertexArray()}function c(_){return e.bindVertexArray(_)}function h(_){return e.deleteVertexArray(_)}function u(_,A,R){let P=R.wireframe===!0,N=i[_.id];N===void 0&&(N={},i[_.id]=N);let D=N[A.id];D===void 0&&(D={},N[A.id]=D);let U=D[P];return U===void 0&&(U=d(l()),D[P]=U),U}function d(_){let A=[],R=[],P=[];for(let N=0;N<n;N++)A[N]=0,R[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:P,object:_,attributes:{},index:null}}function f(_,A,R,P){let N=s.attributes,D=A.attributes,U=0,L=R.getAttributes();for(let B in L)if(L[B].location>=0){let G=N[B],j=D[B];if(j===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),G===void 0||G.attribute!==j||j&&G.data!==j.data)return!0;U++}return s.attributesNum!==U||s.index!==P}function p(_,A,R,P){let N={},D=A.attributes,U=0,L=R.getAttributes();for(let B in L)if(L[B].location>=0){let G=D[B];G===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(G=_.instanceColor));let j={};j.attribute=G,G&&G.data&&(j.data=G.data),N[B]=j,U++}s.attributes=N,s.attributesNum=U,s.index=P}function x(){let _=s.newAttributes;for(let A=0,R=_.length;A<R;A++)_[A]=0}function m(_){g(_,0)}function g(_,A){let R=s.newAttributes,P=s.enabledAttributes,N=s.attributeDivisors;R[_]=1,P[_]===0&&(e.enableVertexAttribArray(_),P[_]=1),N[_]!==A&&(e.vertexAttribDivisor(_,A),N[_]=A)}function M(){let _=s.newAttributes,A=s.enabledAttributes;for(let R=0,P=A.length;R<P;R++)A[R]!==_[R]&&(e.disableVertexAttribArray(R),A[R]=0)}function v(_,A,R,P,N,D,U){U===!0?e.vertexAttribIPointer(_,A,R,N,D):e.vertexAttribPointer(_,A,R,P,N,D)}function y(_,A,R,P){x();let N=P.attributes,D=R.getAttributes(),U=A.defaultAttributeValues;for(let L in D){let B=D[L];if(B.location>=0){let X=N[L];if(X===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(X=_.instanceColor)),X!==void 0){let G=X.normalized,j=X.itemSize,it=t.get(X);if(it===void 0)continue;let ft=it.buffer,Gt=it.type,zt=it.bytesPerElement,J=Gt===e.INT||Gt===e.UNSIGNED_INT||X.gpuType===gh;if(X.isInterleavedBufferAttribute){let nt=X.data,yt=nt.stride,Ht=X.offset;if(nt.isInstancedInterleavedBuffer){for(let kt=0;kt<B.locationSize;kt++)g(B.location+kt,nt.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let kt=0;kt<B.locationSize;kt++)m(B.location+kt);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let kt=0;kt<B.locationSize;kt++)v(B.location+kt,j/B.locationSize,Gt,G,yt*zt,(Ht+j/B.locationSize*kt)*zt,J)}else{if(X.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt,X.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let nt=0;nt<B.locationSize;nt++)m(B.location+nt);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let nt=0;nt<B.locationSize;nt++)v(B.location+nt,j/B.locationSize,Gt,G,j*zt,j/B.locationSize*nt*zt,J)}}else if(U!==void 0){let G=U[L];if(G!==void 0)switch(G.length){case 2:e.vertexAttrib2fv(B.location,G);break;case 3:e.vertexAttrib3fv(B.location,G);break;case 4:e.vertexAttrib4fv(B.location,G);break;default:e.vertexAttrib1fv(B.location,G)}}}}M()}function T(){C();for(let _ in i){let A=i[_];for(let R in A){let P=A[R];for(let N in P)h(P[N].object),delete P[N];delete A[R]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let R in A){let P=A[R];for(let N in P)h(P[N].object),delete P[N];delete A[R]}delete i[_.id]}function b(_){for(let A in i){let R=i[A];if(R[_.id]===void 0)continue;let P=R[_.id];for(let N in P)h(P[N].object),delete P[N];delete R[_.id]}}function C(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function S2(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];n.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T2(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==ii&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let C=b===Do&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==vi&&i.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==_i&&!C)}function l(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function A2(e){let t=this,n=null,i=0,r=!1,s=!1,o=new Qn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=e.get(u);if(!r||p===null||p.length===0||s&&!m)s?h(null):c();else{let M=s?0:i,v=M*4,y=g.clippingState||null;l.value=y,y=h(p,d,v,f);for(let T=0;T!==v;++T)y[T]=n[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function E2(e){let t=new WeakMap;function n(o,a){return a===dh?o.mapping=vs:a===ph&&(o.mapping=_s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===dh||a===ph)if(t.has(o)){let l=t.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xc(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var No=4,kg=[.125,.215,.35,.446,.526,.582],As=20,wd=new el,Lg=new vt,bd=null,Sd=0,Td=0,Ad=!1,Ts=(1+Math.sqrt(5))/2,Uo=1/Ts,Ug=[new F(-Ts,Uo,0),new F(Ts,Uo,0),new F(-Uo,0,Ts),new F(Uo,0,Ts),new F(0,Ts,-Uo),new F(0,Ts,Uo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],C2=new F,nu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,s={}){let{size:o=256,position:a=C2}=s;bd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bd,Sd,Td),this._renderer.xr.enabled=Ad,t.scissorTest=!1,tu(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===vs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bd=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Do,format:ii,colorSpace:ms,depthBuffer:!1},r=Ng(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ng(t,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R2(s)),this._blurMaterial=I2(s,t,n)}return r}_compileMaterial(t){let n=new gt(this._lodPlanes[0],t);this._renderer.compile(n,wd)}_sceneToCubeUV(t,n,i,r,s){let l=new Qe(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Lg),u.toneMapping=cr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new ke({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new gt(new Ve,x),g=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,g=!0):(x.color.copy(Lg),g=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));let T=this._cubeSize;tu(r,y*T,v>2?T:0,T,T),u.setRenderTarget(r),g&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===vs||t.mapping===_s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Og()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;tu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,wd)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ug[(r-s-1)%Ug.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*As-1),x=s/p,m=isFinite(s)?1+Math.floor(h*x):As;m>As&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let g=[],M=0;for(let b=0;b<As;++b){let C=b/x,w=Math.exp(-C*C/2);g.push(w),b===0?M+=w:b<m&&(M+=2*w)}for(let b=0;b<g.length;b++)g[b]=g[b]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let y=this._sizeLods[r],T=3*y*(r>v-No?r-v+No:0),S=4*(this._cubeSize-y);tu(n,T,S,3*y,2*y),l.setRenderTarget(n),l.render(u,wd)}};function R2(e){let t=[],n=[],i=[],r=e,s=e-No+1+kg.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>e-No?l=kg[o-e+No-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,m=2,g=1,M=new Float32Array(x*p*f),v=new Float32Array(m*p*f),y=new Float32Array(g*p*f);for(let S=0;S<f;S++){let b=S%3*2/3-1,C=S>2?0:-1,w=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];M.set(w,x*p*S),v.set(d,m*p*S);let _=[S,S,S,S,S,S];y.set(_,g*p*S)}let T=new re;T.setAttribute("position",new ae(M,x)),T.setAttribute("uv",new ae(v,m)),T.setAttribute("faceIndex",new ae(y,g)),t.push(T),r>No&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Ng(e,t,n){let i=new ti(e,t,n);return i.texture.mapping=nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tu(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function I2(e,t,n){let i=new Float32Array(As),r=new F(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Fg(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Og(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function Ud(){return`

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
	`}function P2(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===dh||l===ph,h=l===vs||l===_s;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new nu(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(n===null&&(n=new nu(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function z2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&So("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function D2(e,t,n,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],e.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,y=M.length;v<y;v+=3){let T=M[v+0],S=M[v+1],b=M[v+2];d.push(T,S,S,b,b,T)}}else if(p!==void 0){let M=p.array;x=p.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let T=v+0,S=v+1,b=v+2;d.push(T,S,S,b,b,T)}}else return;let m=new(xd(d)?Oa:Fa)(d,1);m.version=x;let g=s.get(u);g&&t.remove(g),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function k2(e,t,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,s,d*o),n.update(f,i,1)}function c(d,f,p){p!==0&&(e.drawElementsInstanced(i,f,s,d*o,p),n.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];n.update(m,i,1)}function u(d,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,x,0,p);let g=0;for(let M=0;M<p;M++)g+=f[M]*x[M];n.update(g,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function U2(e,t,n){let i=new WeakMap,r=new ue;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*u),b=new La(S,y,T,u);b.type=_i,b.needsUpdate=!0;let C=v*4;for(let _=0;_<u;_++){let A=m[_],R=g[_],P=M[_],N=y*T*4*_;for(let D=0;D<A.count;D++){let U=D*C;f===!0&&(r.fromBufferAttribute(A,D),S[N+U+0]=r.x,S[N+U+1]=r.y,S[N+U+2]=r.z,S[N+U+3]=0),p===!0&&(r.fromBufferAttribute(R,D),S[N+U+4]=r.x,S[N+U+5]=r.y,S[N+U+6]=r.z,S[N+U+7]=0),x===!0&&(r.fromBufferAttribute(P,D),S[N+U+8]=r.x,S[N+U+9]=r.y,S[N+U+10]=r.z,S[N+U+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:b,size:new Vt(y,T)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function N2(e,t,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var rx=new bn,Bg=new Xa(1,1),sx=new La,ox=new Hc,ax=new Va,Vg=[],Gg=[],Hg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);function Oo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let r=t*n,s=Vg[r];if(s===void 0&&(s=new Float32Array(r),Vg[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function Ze(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function $e(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ru(e,t){let n=Gg[t];n===void 0&&(n=new Int32Array(t),Gg[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function F2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function O2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2fv(this.addr,t),$e(n,t)}}function B2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ze(n,t))return;e.uniform3fv(this.addr,t),$e(n,t)}}function V2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4fv(this.addr,t),$e(n,t)}}function G2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;Xg.set(i),e.uniformMatrix2fv(this.addr,!1,Xg),$e(n,i)}}function H2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;Wg.set(i),e.uniformMatrix3fv(this.addr,!1,Wg),$e(n,i)}}function W2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$e(n,t)}else{if(Ze(n,i))return;Hg.set(i),e.uniformMatrix4fv(this.addr,!1,Hg),$e(n,i)}}function X2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function q2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2iv(this.addr,t),$e(n,t)}}function Y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3iv(this.addr,t),$e(n,t)}}function Z2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4iv(this.addr,t),$e(n,t)}}function $2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function J2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2uiv(this.addr,t),$e(n,t)}}function j2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3uiv(this.addr,t),$e(n,t)}}function K2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4uiv(this.addr,t),$e(n,t)}}function Q2(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(Bg.compareFunction=md,s=Bg):s=rx,n.setTexture2D(t||s,r)}function tS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||ox,r)}function eS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||ax,r)}function nS(e,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||sx,r)}function iS(e){switch(e){case 5126:return F2;case 35664:return O2;case 35665:return B2;case 35666:return V2;case 35674:return G2;case 35675:return H2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return $2;case 36294:return J2;case 36295:return j2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return tS;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return nS}}function rS(e,t){e.uniform1fv(this.addr,t)}function sS(e,t){let n=Oo(t,this.size,2);e.uniform2fv(this.addr,n)}function oS(e,t){let n=Oo(t,this.size,3);e.uniform3fv(this.addr,n)}function aS(e,t){let n=Oo(t,this.size,4);e.uniform4fv(this.addr,n)}function lS(e,t){let n=Oo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cS(e,t){let n=Oo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hS(e,t){let n=Oo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uS(e,t){e.uniform1iv(this.addr,t)}function fS(e,t){e.uniform2iv(this.addr,t)}function dS(e,t){e.uniform3iv(this.addr,t)}function pS(e,t){e.uniform4iv(this.addr,t)}function mS(e,t){e.uniform1uiv(this.addr,t)}function gS(e,t){e.uniform2uiv(this.addr,t)}function xS(e,t){e.uniform3uiv(this.addr,t)}function yS(e,t){e.uniform4uiv(this.addr,t)}function MS(e,t,n){let i=this.cache,r=t.length,s=ru(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||rx,s[o])}function vS(e,t,n){let i=this.cache,r=t.length,s=ru(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||ox,s[o])}function _S(e,t,n){let i=this.cache,r=t.length,s=ru(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||ax,s[o])}function wS(e,t,n){let i=this.cache,r=t.length,s=ru(n,r);Ze(i,s)||(e.uniform1iv(this.addr,s),$e(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||sx,s[o])}function bS(e){switch(e){case 5126:return rS;case 35664:return sS;case 35665:return oS;case 35666:return aS;case 35674:return lS;case 35675:return cS;case 35676:return hS;case 5124:case 35670:return uS;case 35667:case 35671:return fS;case 35668:case 35672:return dS;case 35669:case 35673:return pS;case 5125:return mS;case 36294:return gS;case 36295:return xS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return MS;case 35679:case 36299:case 36307:return vS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return wS}}var Cd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=iS(n.type)}},Rd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=bS(n.type)}},Id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,n[a.id],i)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function qg(e,t){e.seq.push(t),e.map[t.id]=t}function SS(e,t,n){let i=e.name,r=i.length;for(Ed.lastIndex=0;;){let s=Ed.exec(i),o=Ed.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){qg(n,c===void 0?new Cd(a,e,t):new Rd(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Id(a),qg(n,u)),n=u}}}var Fo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);SS(s,o,this)}}setValue(t,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in n&&i.push(o)}return i}};function Yg(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var TS=37297,AS=0;function ES(e,t){let n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Zg=new Jt;function CS(e){ce._getMatrix(Zg,ce.workingColorSpace,e);let t=`mat3( ${Zg.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(e)){case Pa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $g(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+ES(e.getShaderSource(t),a)}else return s}function RS(e,t){let n=CS(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function IS(e,t){let n;switch(t){case hg:n="Linear";break;case ug:n="Reinhard";break;case fg:n="Cineon";break;case dg:n="ACESFilmic";break;case mg:n="AgX";break;case gg:n="Neutral";break;case pg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var eu=new F;function PS(){ce.getLuminanceCoefficients(eu);let e=eu.x.toFixed(4),t=eu.y.toFixed(4),n=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function DS(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function kS(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function cl(e){return e!==""}function Jg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var LS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(e){return e.replace(LS,NS)}var US=new Map;function NS(e,t){let n=ee[t];if(n===void 0){let i=US.get(t);if(i!==void 0)n=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pd(n)}var FS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(e){return e.replace(FS,OS)}function OS(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function BS(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Hm?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function VS(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case vs:case _s:t="ENVMAP_TYPE_CUBE";break;case nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function GS(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function HS(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case fh:t="ENVMAP_BLENDING_MULTIPLY";break;case lg:t="ENVMAP_BLENDING_MIX";break;case cg:t="ENVMAP_BLENDING_ADD";break}return t}function WS(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function XS(e,t,n,i){let r=e.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=BS(n),c=VS(n),h=GS(n),u=HS(n),d=WS(n),f=zS(n),p=DS(s),x=r.createProgram(),m,g,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(cl).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(cl).join(`
`),g.length>0&&(g+=`
`)):(m=[Qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),g=[Qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cr?"#define TONE_MAPPING":"",n.toneMapping!==cr?ee.tonemapping_pars_fragment:"",n.toneMapping!==cr?IS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,RS("linearToOutputTexel",n.outputColorSpace),PS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cl).join(`
`)),o=Pd(o),o=Jg(o,n),o=jg(o,n),a=Pd(a),a=Jg(a,n),a=jg(a,n),o=Kg(o),a=Kg(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",n.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=M+m+o,y=M+g+a,T=Yg(r,r.VERTEX_SHADER,v),S=Yg(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,S),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(A){if(e.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(T)||"",N=r.getShaderInfoLog(S)||"",D=R.trim(),U=P.trim(),L=N.trim(),B=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,T,S);else{let G=$g(r,T,"vertex"),j=$g(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+G+`
`+j)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||L==="")&&(X=!1);X&&(A.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:L,prefix:g}})}r.deleteShader(T),r.deleteShader(S),C=new Fo(r,x),w=kS(r,x)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let _=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,TS)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=AS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var qS=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Dd(t),n.set(t,i)),i}},Dd=class{constructor(t){this.id=qS++,this.code=t,this.usedTimes=0}};function YS(e,t,n,i,r,s,o){let a=new Na,l=new zd,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,_,A,R,P){let N=R.fog,D=P.geometry,U=w.isMeshStandardMaterial?R.environment:null,L=(w.isMeshStandardMaterial?n:t).get(w.envMap||U),B=L&&L.mapping===nl?L.image.height:null,X=p[w.type];w.precision!==null&&(f=r.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=G!==void 0?G.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let ft,Gt,zt,J;if(X){let pe=Vi[X];ft=pe.vertexShader,Gt=pe.fragmentShader}else ft=w.vertexShader,Gt=w.fragmentShader,l.update(w),zt=l.getVertexShaderID(w),J=l.getFragmentShaderID(w);let nt=e.getRenderTarget(),yt=e.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,kt=P.isBatchedMesh===!0,oe=!!w.map,hn=!!w.matcap,O=!!L,ze=!!w.aoMap,$t=!!w.lightMap,Xt=!!w.bumpMap,Et=!!w.normalMap,De=!!w.displacementMap,Ct=!!w.emissiveMap,Qt=!!w.metalnessMap,je=!!w.roughnessMap,Be=w.anisotropy>0,k=w.clearcoat>0,E=w.dispersion>0,q=w.iridescence>0,Q=w.sheen>0,rt=w.transmission>0,K=Be&&!!w.anisotropyMap,Dt=k&&!!w.clearcoatMap,ct=k&&!!w.clearcoatNormalMap,Rt=k&&!!w.clearcoatRoughnessMap,It=q&&!!w.iridescenceMap,at=q&&!!w.iridescenceThicknessMap,mt=Q&&!!w.sheenColorMap,Wt=Q&&!!w.sheenRoughnessMap,Pt=!!w.specularMap,dt=!!w.specularColorMap,jt=!!w.specularIntensityMap,V=rt&&!!w.transmissionMap,lt=rt&&!!w.thicknessMap,ht=!!w.gradientMap,_t=!!w.alphaMap,st=w.alphaTest>0,et=!!w.alphaHash,St=!!w.extensions,Zt=cr;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Zt=e.toneMapping);let Ae={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:ft,fragmentShader:Gt,defines:w.defines,customVertexShaderID:zt,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:kt,batchingColor:kt&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ms,alphaToCoverage:!!w.alphaToCoverage,map:oe,matcap:hn,envMap:O,envMapMode:O&&L.mapping,envMapCubeUVHeight:B,aoMap:ze,lightMap:$t,bumpMap:Xt,normalMap:Et,displacementMap:d&&De,emissiveMap:Ct,normalMapObjectSpace:Et&&w.normalMapType===vg,normalMapTangentSpace:Et&&w.normalMapType===jh,metalnessMap:Qt,roughnessMap:je,anisotropy:Be,anisotropyMap:K,clearcoat:k,clearcoatMap:Dt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:E,iridescence:q,iridescenceMap:It,iridescenceThicknessMap:at,sheen:Q,sheenColorMap:mt,sheenRoughnessMap:Wt,specularMap:Pt,specularColorMap:dt,specularIntensityMap:jt,transmission:rt,transmissionMap:V,thicknessMap:lt,gradientMap:ht,opaque:w.transparent===!1&&w.blending===ds&&w.alphaToCoverage===!1,alphaMap:_t,alphaTest:st,alphaHash:et,combine:w.combine,mapUv:oe&&x(w.map.channel),aoMapUv:ze&&x(w.aoMap.channel),lightMapUv:$t&&x(w.lightMap.channel),bumpMapUv:Xt&&x(w.bumpMap.channel),normalMapUv:Et&&x(w.normalMap.channel),displacementMapUv:De&&x(w.displacementMap.channel),emissiveMapUv:Ct&&x(w.emissiveMap.channel),metalnessMapUv:Qt&&x(w.metalnessMap.channel),roughnessMapUv:je&&x(w.roughnessMap.channel),anisotropyMapUv:K&&x(w.anisotropyMap.channel),clearcoatMapUv:Dt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(w.sheenRoughnessMap.channel),specularMapUv:Pt&&x(w.specularMap.channel),specularColorMapUv:dt&&x(w.specularColorMap.channel),specularIntensityMapUv:jt&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:lt&&x(w.thicknessMap.channel),alphaMapUv:_t&&x(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Et||Be),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(oe||_t),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:it,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:Zt,decodeVideoTexture:oe&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:Ct&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ie,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:St&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&w.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function g(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)_.push(A),_.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(M(_,w),v(_,w),_.push(e.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function M(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function v(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let _=p[w.type],A;if(_){let R=Vi[_];A=Pg.clone(R.uniforms)}else A=w.uniforms;return A}function T(w,_){let A;for(let R=0,P=h.length;R<P;R++){let N=h[R];if(N.cacheKey===_){A=N,++A.usedTimes;break}}return A===void 0&&(A=new XS(e,_,w,s),h.push(A)),A}function S(w){if(--w.usedTimes===0){let _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function b(w){l.remove(w)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:C}}function ZS(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function $S(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function tx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ex(){let e=[],t=0,n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(u,d,f,p,x,m){let g=e[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},e[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function a(u,d,f,p,x,m){let g=o(u,d,f,p,x,m);f.transmission>0?i.push(g):f.transparent===!0?r.push(g):n.push(g)}function l(u,d,f,p,x,m){let g=o(u,d,f,p,x,m);f.transmission>0?i.unshift(g):f.transparent===!0?r.unshift(g):n.unshift(g)}function c(u,d){n.length>1&&n.sort(u||$S),i.length>1&&i.sort(d||tx),r.length>1&&r.sort(d||tx)}function h(){for(let u=t,d=e.length;u<d;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function JS(){let e=new WeakMap;function t(i,r){let s=e.get(i),o;return s===void 0?(o=new ex,e.set(i,[o])):r>=s.length?(o=new ex,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function jS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new vt};break;case"SpotLight":n={position:new F,direction:new F,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new vt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":n={color:new vt,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function KS(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var QS=0;function tT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function eT(e){let t=new jS,n=KS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new Se,o=new Se;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,M=0,v=0,y=0,T=0,S=0,b=0;c.sort(tT);for(let w=0,_=c.length;w<_;w++){let A=c[w],R=A.color,P=A.intensity,N=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*P,u+=R.g*P,d+=R.b*P;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],P);b++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let L=A.shadow,B=n.get(A);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=A.shadow.matrix,M++}i.directional[f]=U,f++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(R).multiplyScalar(P),U.distance=N,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[x]=U;let L=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,L.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=L.matrix,A.castShadow){let B=n.get(A);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=D,y++}x++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(R).multiplyScalar(P),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=U,m++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let L=A.shadow,B=n.get(A);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=D,i.pointShadowMatrix[p]=A.shadow.matrix,v++}i.point[p]=U,p++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(P),U.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[g]=U,g++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=b,C.directionalLength=f,C.pointLength=p,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=b,i.version=QS++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){let v=c[g];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function nx(e){let t=new eT(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function nT(e){let t=new WeakMap;function n(r,s=0){let o=t.get(r),a;return o===void 0?(a=new nx(e),t.set(r,[a])):s>=o.length?(a=new nx(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var iT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rT=`uniform sampler2D shadow_pass;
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
}`;function sT(e,t,n){let i=new Co,r=new Vt,s=new Vt,o=new ue,a=new Yc({depthPacking:Mg}),l=new Zc,c={},h=n.maxTextureSize,u={[rr]:Sn,[Sn]:rr,[Ie]:Ie},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:iT,fragmentShader:rT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rd;let g=this.type;this.render=function(S,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=e.getRenderTarget(),_=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),R=e.state;R.setBlending(lr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=g!==Bi&&this.type===Bi,N=g===Bi&&this.type!==Bi;for(let D=0,U=S.length;D<U;D++){let L=S[D],B=L.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let X=B.getFrameExtents();if(r.multiply(X),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/X.x),r.x=s.x*X.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/X.y),r.y=s.y*X.y,B.mapSize.y=s.y)),B.map===null||P===!0||N===!0){let j=this.type!==Bi?{minFilter:Cn,magFilter:Cn}:{};B.map!==null&&B.map.dispose(),B.map=new ti(r.x,r.y,j),B.map.texture.name=L.name+".shadowMap",B.camera.updateProjectionMatrix()}e.setRenderTarget(B.map),e.clear();let G=B.getViewportCount();for(let j=0;j<G;j++){let it=B.getViewport(j);o.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),R.viewport(o),B.updateMatrices(L,j),i=B.getFrustum(),y(b,C,B.camera,L,this.type)}B.isPointLightShadow!==!0&&this.type===Bi&&M(B,C),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,e.setRenderTarget(w,_,A)};function M(S,b){let C=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ti(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(b,null,C,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(b,null,C,f,x,null)}function v(S,b,C,w){let _=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=C.isPointLight===!0?l:a,e.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=_.uuid,P=b.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let D=N[P];D===void 0&&(D=_.clone(),N[P]=D,b.addEventListener("dispose",T)),_=D}if(_.visible=b.visible,_.wireframe=b.wireframe,w===Bi?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:u[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=e.properties.get(_);R.light=C}return _}function y(S,b,C,w,_){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Bi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let P=t.update(S),N=S.material;if(Array.isArray(N)){let D=P.groups;for(let U=0,L=D.length;U<L;U++){let B=D[U],X=N[B.materialIndex];if(X&&X.visible){let G=v(S,X,w,_);S.onBeforeShadow(e,S,b,C,P,G,B),e.renderBufferDirect(C,null,P,G,S,B),S.onAfterShadow(e,S,b,C,P,G,B)}}}else if(N.visible){let D=v(S,N,w,_);S.onBeforeShadow(e,S,b,C,P,D,null),e.renderBufferDirect(C,null,P,D,S,null),S.onAfterShadow(e,S,b,C,P,D,null)}}let R=S.children;for(let P=0,N=R.length;P<N;P++)y(R[P],b,C,w,_)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let w=c[C],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var oT={[sh]:oh,[ah]:hh,[lh]:uh,[ps]:ch,[oh]:sh,[hh]:ah,[uh]:lh,[ch]:ps};function aT(e,t){function n(){let V=!1,lt=new ue,ht=null,_t=new ue(0,0,0,0);return{setMask:function(st){ht!==st&&!V&&(e.colorMask(st,st,st,st),ht=st)},setLocked:function(st){V=st},setClear:function(st,et,St,Zt,Ae){Ae===!0&&(st*=Zt,et*=Zt,St*=Zt),lt.set(st,et,St,Zt),_t.equals(lt)===!1&&(e.clearColor(st,et,St,Zt),_t.copy(lt))},reset:function(){V=!1,ht=null,_t.set(-1,0,0,0)}}}function i(){let V=!1,lt=!1,ht=null,_t=null,st=null;return{setReversed:function(et){if(lt!==et){let St=t.get("EXT_clip_control");et?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),lt=et;let Zt=st;st=null,this.setClear(Zt)}},getReversed:function(){return lt},setTest:function(et){et?nt(e.DEPTH_TEST):yt(e.DEPTH_TEST)},setMask:function(et){ht!==et&&!V&&(e.depthMask(et),ht=et)},setFunc:function(et){if(lt&&(et=oT[et]),_t!==et){switch(et){case sh:e.depthFunc(e.NEVER);break;case oh:e.depthFunc(e.ALWAYS);break;case ah:e.depthFunc(e.LESS);break;case ps:e.depthFunc(e.LEQUAL);break;case lh:e.depthFunc(e.EQUAL);break;case ch:e.depthFunc(e.GEQUAL);break;case hh:e.depthFunc(e.GREATER);break;case uh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_t=et}},setLocked:function(et){V=et},setClear:function(et){st!==et&&(lt&&(et=1-et),e.clearDepth(et),st=et)},reset:function(){V=!1,ht=null,_t=null,st=null,lt=!1}}}function r(){let V=!1,lt=null,ht=null,_t=null,st=null,et=null,St=null,Zt=null,Ae=null;return{setTest:function(pe){V||(pe?nt(e.STENCIL_TEST):yt(e.STENCIL_TEST))},setMask:function(pe){lt!==pe&&!V&&(e.stencilMask(pe),lt=pe)},setFunc:function(pe,$i,Ii){(ht!==pe||_t!==$i||st!==Ii)&&(e.stencilFunc(pe,$i,Ii),ht=pe,_t=$i,st=Ii)},setOp:function(pe,$i,Ii){(et!==pe||St!==$i||Zt!==Ii)&&(e.stencilOp(pe,$i,Ii),et=pe,St=$i,Zt=Ii)},setLocked:function(pe){V=pe},setClear:function(pe){Ae!==pe&&(e.clearStencil(pe),Ae=pe)},reset:function(){V=!1,lt=null,ht=null,_t=null,st=null,et=null,St=null,Zt=null,Ae=null}}}let s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,M=null,v=null,y=null,T=null,S=null,b=new vt(0,0,0),C=0,w=!1,_=null,A=null,R=null,P=null,N=null,D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,L=0,B=e.getParameter(e.VERSION);B.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=L>=1):B.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=L>=2);let X=null,G={},j=e.getParameter(e.SCISSOR_BOX),it=e.getParameter(e.VIEWPORT),ft=new ue().fromArray(j),Gt=new ue().fromArray(it);function zt(V,lt,ht,_t){let st=new Uint8Array(4),et=e.createTexture();e.bindTexture(V,et),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let St=0;St<ht;St++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(lt,0,e.RGBA,1,1,_t,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(lt+St,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return et}let J={};J[e.TEXTURE_2D]=zt(e.TEXTURE_2D,e.TEXTURE_2D,1),J[e.TEXTURE_CUBE_MAP]=zt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[e.TEXTURE_2D_ARRAY]=zt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),J[e.TEXTURE_3D]=zt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(e.DEPTH_TEST),o.setFunc(ps),Xt(!1),Et(id),nt(e.CULL_FACE),ze(lr);function nt(V){h[V]!==!0&&(e.enable(V),h[V]=!0)}function yt(V){h[V]!==!1&&(e.disable(V),h[V]=!1)}function Ht(V,lt){return u[V]!==lt?(e.bindFramebuffer(V,lt),u[V]=lt,V===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=lt),V===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=lt),!0):!1}function kt(V,lt){let ht=f,_t=!1;if(V){ht=d.get(lt),ht===void 0&&(ht=[],d.set(lt,ht));let st=V.textures;if(ht.length!==st.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let et=0,St=st.length;et<St;et++)ht[et]=e.COLOR_ATTACHMENT0+et;ht.length=st.length,_t=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,_t=!0);_t&&e.drawBuffers(ht)}function oe(V){return p!==V?(e.useProgram(V),p=V,!0):!1}let hn={[Lr]:e.FUNC_ADD,[Xm]:e.FUNC_SUBTRACT,[qm]:e.FUNC_REVERSE_SUBTRACT};hn[Ym]=e.MIN,hn[Zm]=e.MAX;let O={[$m]:e.ZERO,[Jm]:e.ONE,[jm]:e.SRC_COLOR,[Uc]:e.SRC_ALPHA,[ig]:e.SRC_ALPHA_SATURATE,[eg]:e.DST_COLOR,[Qm]:e.DST_ALPHA,[Km]:e.ONE_MINUS_SRC_COLOR,[Nc]:e.ONE_MINUS_SRC_ALPHA,[ng]:e.ONE_MINUS_DST_COLOR,[tg]:e.ONE_MINUS_DST_ALPHA,[rg]:e.CONSTANT_COLOR,[sg]:e.ONE_MINUS_CONSTANT_COLOR,[og]:e.CONSTANT_ALPHA,[ag]:e.ONE_MINUS_CONSTANT_ALPHA};function ze(V,lt,ht,_t,st,et,St,Zt,Ae,pe){if(V===lr){x===!0&&(yt(e.BLEND),x=!1);return}if(x===!1&&(nt(e.BLEND),x=!0),V!==Wm){if(V!==m||pe!==w){if((g!==Lr||y!==Lr)&&(e.blendEquation(e.FUNC_ADD),g=Lr,y=Lr),pe)switch(V){case ds:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Or:e.blendFunc(e.ONE,e.ONE);break;case sd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case od:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ds:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Or:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case sd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case od:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,v=null,T=null,S=null,b.set(0,0,0),C=0,m=V,w=pe}return}st=st||lt,et=et||ht,St=St||_t,(lt!==g||st!==y)&&(e.blendEquationSeparate(hn[lt],hn[st]),g=lt,y=st),(ht!==M||_t!==v||et!==T||St!==S)&&(e.blendFuncSeparate(O[ht],O[_t],O[et],O[St]),M=ht,v=_t,T=et,S=St),(Zt.equals(b)===!1||Ae!==C)&&(e.blendColor(Zt.r,Zt.g,Zt.b,Ae),b.copy(Zt),C=Ae),m=V,w=!1}function $t(V,lt){V.side===Ie?yt(e.CULL_FACE):nt(e.CULL_FACE);let ht=V.side===Sn;lt&&(ht=!ht),Xt(ht),V.blending===ds&&V.transparent===!1?ze(lr):ze(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let _t=V.stencilWrite;a.setTest(_t),_t&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?nt(e.SAMPLE_ALPHA_TO_COVERAGE):yt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(V){_!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),_=V)}function Et(V){V!==Vm?(nt(e.CULL_FACE),V!==A&&(V===id?e.cullFace(e.BACK):V===Gm?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):yt(e.CULL_FACE),A=V}function De(V){V!==R&&(U&&e.lineWidth(V),R=V)}function Ct(V,lt,ht){V?(nt(e.POLYGON_OFFSET_FILL),(P!==lt||N!==ht)&&(e.polygonOffset(lt,ht),P=lt,N=ht)):yt(e.POLYGON_OFFSET_FILL)}function Qt(V){V?nt(e.SCISSOR_TEST):yt(e.SCISSOR_TEST)}function je(V){V===void 0&&(V=e.TEXTURE0+D-1),X!==V&&(e.activeTexture(V),X=V)}function Be(V,lt,ht){ht===void 0&&(X===null?ht=e.TEXTURE0+D-1:ht=X);let _t=G[ht];_t===void 0&&(_t={type:void 0,texture:void 0},G[ht]=_t),(_t.type!==V||_t.texture!==lt)&&(X!==ht&&(e.activeTexture(ht),X=ht),e.bindTexture(V,lt||J[V]),_t.type=V,_t.texture=lt)}function k(){let V=G[X];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{e.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{e.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{e.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{e.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{e.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{e.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{e.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{e.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(V){ft.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),ft.copy(V))}function Wt(V){Gt.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),Gt.copy(V))}function Pt(V,lt){let ht=c.get(lt);ht===void 0&&(ht=new WeakMap,c.set(lt,ht));let _t=ht.get(V);_t===void 0&&(_t=e.getUniformBlockIndex(lt,V.name),ht.set(V,_t))}function dt(V,lt){let _t=c.get(lt).get(V);l.get(lt)!==_t&&(e.uniformBlockBinding(lt,_t,V.__bindingPointIndex),l.set(lt,_t))}function jt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},X=null,G={},u={},d=new WeakMap,f=[],p=null,x=!1,m=null,g=null,M=null,v=null,y=null,T=null,S=null,b=new vt(0,0,0),C=0,w=!1,_=null,A=null,R=null,P=null,N=null,ft.set(0,0,e.canvas.width,e.canvas.height),Gt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:yt,bindFramebuffer:Ht,drawBuffers:kt,useProgram:oe,setBlending:ze,setMaterial:$t,setFlipSided:Xt,setCullFace:Et,setLineWidth:De,setPolygonOffset:Ct,setScissorTest:Qt,activeTexture:je,bindTexture:Be,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:It,texImage3D:at,updateUBOMapping:Pt,uniformBlockBinding:dt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:Q,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:Dt,scissor:mt,viewport:Wt,reset:jt}}function lT(e,t,n,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,E){return f?new OffscreenCanvas(k,E):ka("canvas")}function x(k,E,q){let Q=1,rt=Be(k);if((rt.width>q||rt.height>q)&&(Q=q/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let K=Math.floor(Q*rt.width),Dt=Math.floor(Q*rt.height);u===void 0&&(u=p(K,Dt));let ct=E?p(K,Dt):u;return ct.width=K,ct.height=Dt,ct.getContext("2d").drawImage(k,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+Dt+")."),ct}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),k;return k}function m(k){return k.generateMipmaps}function g(k){e.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?e.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(k,E,q,Q,rt=!1){if(k!==null){if(e[k]!==void 0)return e[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let K=E;if(E===e.RED&&(q===e.FLOAT&&(K=e.R32F),q===e.HALF_FLOAT&&(K=e.R16F),q===e.UNSIGNED_BYTE&&(K=e.R8)),E===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(K=e.R8UI),q===e.UNSIGNED_SHORT&&(K=e.R16UI),q===e.UNSIGNED_INT&&(K=e.R32UI),q===e.BYTE&&(K=e.R8I),q===e.SHORT&&(K=e.R16I),q===e.INT&&(K=e.R32I)),E===e.RG&&(q===e.FLOAT&&(K=e.RG32F),q===e.HALF_FLOAT&&(K=e.RG16F),q===e.UNSIGNED_BYTE&&(K=e.RG8)),E===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(K=e.RG8UI),q===e.UNSIGNED_SHORT&&(K=e.RG16UI),q===e.UNSIGNED_INT&&(K=e.RG32UI),q===e.BYTE&&(K=e.RG8I),q===e.SHORT&&(K=e.RG16I),q===e.INT&&(K=e.RG32I)),E===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(K=e.RGB8UI),q===e.UNSIGNED_SHORT&&(K=e.RGB16UI),q===e.UNSIGNED_INT&&(K=e.RGB32UI),q===e.BYTE&&(K=e.RGB8I),q===e.SHORT&&(K=e.RGB16I),q===e.INT&&(K=e.RGB32I)),E===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),q===e.UNSIGNED_INT&&(K=e.RGBA32UI),q===e.BYTE&&(K=e.RGBA8I),q===e.SHORT&&(K=e.RGBA16I),q===e.INT&&(K=e.RGBA32I)),E===e.RGB&&(q===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),E===e.RGBA){let Dt=rt?Pa:ce.getTransfer(Q);q===e.FLOAT&&(K=e.RGBA32F),q===e.HALF_FLOAT&&(K=e.RGBA16F),q===e.UNSIGNED_BYTE&&(K=Dt===xe?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(k,E){let q;return k?E===null||E===Vr||E===ko?q=e.DEPTH24_STENCIL8:E===_i?q=e.DEPTH32F_STENCIL8:E===zo&&(q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vr||E===ko?q=e.DEPTH_COMPONENT24:E===_i?q=e.DEPTH_COMPONENT32F:E===zo&&(q=e.DEPTH_COMPONENT16),q}function T(k,E){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==Cn&&k.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function S(k){let E=k.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function b(k){let E=k.target;E.removeEventListener("dispose",b),_(E)}function C(k){let E=i.get(k);if(E.__webglInit===void 0)return;let q=k.source,Q=d.get(q);if(Q){let rt=Q[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(k),Object.keys(Q).length===0&&d.delete(q)}i.remove(k)}function w(k){let E=i.get(k);e.deleteTexture(E.__webglTexture);let q=k.source,Q=d.get(q);delete Q[E.__cacheKey],o.memory.textures--}function _(k){let E=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let rt=0;rt<E.__webglFramebuffer[Q].length;rt++)e.deleteFramebuffer(E.__webglFramebuffer[Q][rt]);else e.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)e.deleteFramebuffer(E.__webglFramebuffer[Q]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=k.textures;for(let Q=0,rt=q.length;Q<rt;Q++){let K=i.get(q[Q]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(k)}let A=0;function R(){A=0}function P(){let k=A;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),A+=1,k}function N(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function D(k,E){let q=i.get(k);if(k.isVideoTexture&&Qt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&q.__version!==k.version){let Q=k.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(q,k,E);return}}else k.isExternalTexture&&(q.__webglTexture=k.sourceTexture?k.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+E)}function U(k,E){let q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&q.__version!==k.version){J(q,k,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+E)}function L(k,E){let q=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&q.__version!==k.version){J(q,k,E);return}n.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+E)}function B(k,E){let q=i.get(k);if(k.version>0&&q.__version!==k.version){nt(q,k,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+E)}let X={[wo]:e.REPEAT,[Dr]:e.CLAMP_TO_EDGE,[Fc]:e.MIRRORED_REPEAT},G={[Cn]:e.NEAREST,[xg]:e.NEAREST_MIPMAP_NEAREST,[il]:e.NEAREST_MIPMAP_LINEAR,[rn]:e.LINEAR,[mh]:e.LINEAR_MIPMAP_NEAREST,[Br]:e.LINEAR_MIPMAP_LINEAR},j={[_g]:e.NEVER,[Eg]:e.ALWAYS,[wg]:e.LESS,[md]:e.LEQUAL,[bg]:e.EQUAL,[Ag]:e.GEQUAL,[Sg]:e.GREATER,[Tg]:e.NOTEQUAL};function it(k,E){if(E.type===_i&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===mh||E.magFilter===il||E.magFilter===Br||E.minFilter===rn||E.minFilter===mh||E.minFilter===il||E.minFilter===Br)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(k,e.TEXTURE_WRAP_S,X[E.wrapS]),e.texParameteri(k,e.TEXTURE_WRAP_T,X[E.wrapT]),(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)&&e.texParameteri(k,e.TEXTURE_WRAP_R,X[E.wrapR]),e.texParameteri(k,e.TEXTURE_MAG_FILTER,G[E.magFilter]),e.texParameteri(k,e.TEXTURE_MIN_FILTER,G[E.minFilter]),E.compareFunction&&(e.texParameteri(k,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(k,e.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==il&&E.minFilter!==Br||E.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(k,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ft(k,E){let q=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",S));let Q=E.source,rt=d.get(Q);rt===void 0&&(rt={},d.set(Q,rt));let K=N(E);if(K!==k.__cacheKey){rt[K]===void 0&&(rt[K]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[K].usedTimes++;let Dt=rt[k.__cacheKey];Dt!==void 0&&(rt[k.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(E)),k.__cacheKey=K,k.__webglTexture=rt[K].texture}return q}function Gt(k,E,q){return Math.floor(Math.floor(k/q)/E)}function zt(k,E,q,Q){let K=k.updateRanges;if(K.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,q,Q,E.data);else{K.sort((at,mt)=>at.start-mt.start);let Dt=0;for(let at=1;at<K.length;at++){let mt=K[Dt],Wt=K[at],Pt=mt.start+mt.count,dt=Gt(Wt.start,E.width,4),jt=Gt(mt.start,E.width,4);Wt.start<=Pt+1&&dt===jt&&Gt(Wt.start+Wt.count-1,E.width,4)===dt?mt.count=Math.max(mt.count,Wt.start+Wt.count-mt.start):(++Dt,K[Dt]=Wt)}K.length=Dt+1;let ct=e.getParameter(e.UNPACK_ROW_LENGTH),Rt=e.getParameter(e.UNPACK_SKIP_PIXELS),It=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let at=0,mt=K.length;at<mt;at++){let Wt=K[at],Pt=Math.floor(Wt.start/4),dt=Math.ceil(Wt.count/4),jt=Pt%E.width,V=Math.floor(Pt/E.width),lt=dt,ht=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(e.UNPACK_SKIP_ROWS,V),n.texSubImage2D(e.TEXTURE_2D,0,jt,V,lt,ht,q,Q,E.data)}k.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ct),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(e.UNPACK_SKIP_ROWS,It)}}function J(k,E,q){let Q=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=e.TEXTURE_3D);let rt=ft(k,E),K=E.source;n.bindTexture(Q,k.__webglTexture,e.TEXTURE0+q);let Dt=i.get(K);if(K.version!==Dt.__version||rt===!0){n.activeTexture(e.TEXTURE0+q);let ct=ce.getPrimaries(ce.workingColorSpace),Rt=E.colorSpace===wi?null:ce.getPrimaries(E.colorSpace),It=E.colorSpace===wi||ct===Rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let at=x(E.image,!1,r.maxTextureSize);at=je(E,at);let mt=s.convert(E.format,E.colorSpace),Wt=s.convert(E.type),Pt=v(E.internalFormat,mt,Wt,E.colorSpace,E.isVideoTexture);it(Q,E);let dt,jt=E.mipmaps,V=E.isVideoTexture!==!0,lt=Dt.__version===void 0||rt===!0,ht=K.dataReady,_t=T(E,at);if(E.isDepthTexture)Pt=y(E.format===Lo,E.type),lt&&(V?n.texStorage2D(e.TEXTURE_2D,1,Pt,at.width,at.height):n.texImage2D(e.TEXTURE_2D,0,Pt,at.width,at.height,0,mt,Wt,null));else if(E.isDataTexture)if(jt.length>0){V&&lt&&n.texStorage2D(e.TEXTURE_2D,_t,Pt,jt[0].width,jt[0].height);for(let st=0,et=jt.length;st<et;st++)dt=jt[st],V?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Wt,dt.data):n.texImage2D(e.TEXTURE_2D,st,Pt,dt.width,dt.height,0,mt,Wt,dt.data);E.generateMipmaps=!1}else V?(lt&&n.texStorage2D(e.TEXTURE_2D,_t,Pt,at.width,at.height),ht&&zt(E,at,mt,Wt)):n.texImage2D(e.TEXTURE_2D,0,Pt,at.width,at.height,0,mt,Wt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,_t,Pt,jt[0].width,jt[0].height,at.depth);for(let st=0,et=jt.length;st<et;st++)if(dt=jt[st],E.format!==ii)if(mt!==null)if(V){if(ht)if(E.layerUpdates.size>0){let St=_d(dt.width,dt.height,E.format,E.type);for(let Zt of E.layerUpdates){let Ae=dt.data.subarray(Zt*St/dt.data.BYTES_PER_ELEMENT,(Zt+1)*St/dt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,Zt,dt.width,dt.height,1,mt,Ae)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,dt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,Pt,dt.width,dt.height,at.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ht&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,at.depth,mt,Wt,dt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,Pt,dt.width,dt.height,at.depth,0,mt,Wt,dt.data)}else{V&&lt&&n.texStorage2D(e.TEXTURE_2D,_t,Pt,jt[0].width,jt[0].height);for(let st=0,et=jt.length;st<et;st++)dt=jt[st],E.format!==ii?mt!==null?V?ht&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,dt.data):n.compressedTexImage2D(e.TEXTURE_2D,st,Pt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,dt.width,dt.height,mt,Wt,dt.data):n.texImage2D(e.TEXTURE_2D,st,Pt,dt.width,dt.height,0,mt,Wt,dt.data)}else if(E.isDataArrayTexture)if(V){if(lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,_t,Pt,at.width,at.height,at.depth),ht)if(E.layerUpdates.size>0){let st=_d(at.width,at.height,E.format,E.type);for(let et of E.layerUpdates){let St=at.data.subarray(et*st/at.data.BYTES_PER_ELEMENT,(et+1)*st/at.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,mt,Wt,St)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,mt,Wt,at.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Pt,at.width,at.height,at.depth,0,mt,Wt,at.data);else if(E.isData3DTexture)V?(lt&&n.texStorage3D(e.TEXTURE_3D,_t,Pt,at.width,at.height,at.depth),ht&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,mt,Wt,at.data)):n.texImage3D(e.TEXTURE_3D,0,Pt,at.width,at.height,at.depth,0,mt,Wt,at.data);else if(E.isFramebufferTexture){if(lt)if(V)n.texStorage2D(e.TEXTURE_2D,_t,Pt,at.width,at.height);else{let st=at.width,et=at.height;for(let St=0;St<_t;St++)n.texImage2D(e.TEXTURE_2D,St,Pt,st,et,0,mt,Wt,null),st>>=1,et>>=1}}else if(jt.length>0){if(V&&lt){let st=Be(jt[0]);n.texStorage2D(e.TEXTURE_2D,_t,Pt,st.width,st.height)}for(let st=0,et=jt.length;st<et;st++)dt=jt[st],V?ht&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,mt,Wt,dt):n.texImage2D(e.TEXTURE_2D,st,Pt,mt,Wt,dt);E.generateMipmaps=!1}else if(V){if(lt){let st=Be(at);n.texStorage2D(e.TEXTURE_2D,_t,Pt,st.width,st.height)}ht&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,Wt,at)}else n.texImage2D(e.TEXTURE_2D,0,Pt,mt,Wt,at);m(E)&&g(Q),Dt.__version=K.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function nt(k,E,q){if(E.image.length!==6)return;let Q=ft(k,E),rt=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+q);let K=i.get(rt);if(rt.version!==K.__version||Q===!0){n.activeTexture(e.TEXTURE0+q);let Dt=ce.getPrimaries(ce.workingColorSpace),ct=E.colorSpace===wi?null:ce.getPrimaries(E.colorSpace),Rt=E.colorSpace===wi||Dt===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let It=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,mt=[];for(let et=0;et<6;et++)!It&&!at?mt[et]=x(E.image[et],!0,r.maxCubemapSize):mt[et]=at?E.image[et].image:E.image[et],mt[et]=je(E,mt[et]);let Wt=mt[0],Pt=s.convert(E.format,E.colorSpace),dt=s.convert(E.type),jt=v(E.internalFormat,Pt,dt,E.colorSpace),V=E.isVideoTexture!==!0,lt=K.__version===void 0||Q===!0,ht=rt.dataReady,_t=T(E,Wt);it(e.TEXTURE_CUBE_MAP,E);let st;if(It){V&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,jt,Wt.width,Wt.height);for(let et=0;et<6;et++){st=mt[et].mipmaps;for(let St=0;St<st.length;St++){let Zt=st[St];E.format!==ii?Pt!==null?V?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Zt.width,Zt.height,Pt,Zt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Zt.width,Zt.height,Pt,dt,Zt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,jt,Zt.width,Zt.height,0,Pt,dt,Zt.data)}}}else{if(st=E.mipmaps,V&&lt){st.length>0&&_t++;let et=Be(mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,jt,et.width,et.height)}for(let et=0;et<6;et++)if(at){V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,mt[et].width,mt[et].height,Pt,dt,mt[et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,mt[et].width,mt[et].height,0,Pt,dt,mt[et].data);for(let St=0;St<st.length;St++){let Ae=st[St].image[et].image;V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Ae.width,Ae.height,Pt,dt,Ae.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,jt,Ae.width,Ae.height,0,Pt,dt,Ae.data)}}else{V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Pt,dt,mt[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Pt,dt,mt[et]);for(let St=0;St<st.length;St++){let Zt=st[St];V?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Pt,dt,Zt.image[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,jt,Pt,dt,Zt.image[et])}}}m(E)&&g(e.TEXTURE_CUBE_MAP),K.__version=rt.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function yt(k,E,q,Q,rt,K){let Dt=s.convert(q.format,q.colorSpace),ct=s.convert(q.type),Rt=v(q.internalFormat,Dt,ct,q.colorSpace),It=i.get(E),at=i.get(q);if(at.__renderTarget=E,!It.__hasExternalTextures){let mt=Math.max(1,E.width>>K),Wt=Math.max(1,E.height>>K);rt===e.TEXTURE_3D||rt===e.TEXTURE_2D_ARRAY?n.texImage3D(rt,K,Rt,mt,Wt,E.depth,0,Dt,ct,null):n.texImage2D(rt,K,Rt,mt,Wt,0,Dt,ct,null)}n.bindFramebuffer(e.FRAMEBUFFER,k),Ct(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,rt,at.__webglTexture,0,De(E)):(rt===e.TEXTURE_2D||rt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,rt,at.__webglTexture,K),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(k,E,q){if(e.bindRenderbuffer(e.RENDERBUFFER,k),E.depthBuffer){let Q=E.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,K=y(E.stencilBuffer,rt),Dt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=De(E);Ct(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,K,E.width,E.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,K,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,K,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Dt,e.RENDERBUFFER,k)}else{let Q=E.textures;for(let rt=0;rt<Q.length;rt++){let K=Q[rt],Dt=s.convert(K.format,K.colorSpace),ct=s.convert(K.type),Rt=v(K.internalFormat,Dt,ct,K.colorSpace),It=De(E);q&&Ct(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,It,Rt,E.width,E.height):Ct(E)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,It,Rt,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Rt,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function kt(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),D(E.depthTexture,0);let rt=Q.__webglTexture,K=De(E);if(E.depthTexture.format===bo)Ct(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,rt,0);else if(E.depthTexture.format===Lo)Ct(E)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function oe(k){let E=i.get(k),q=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let Q=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=Q}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=k.texture.mipmaps;Q&&Q.length>0?kt(E.__webglFramebuffer[0],k):kt(E.__webglFramebuffer,k)}else if(q){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ht(E.__webglDepthbuffer[Q],k,!1);else{let rt=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,K)}}else{let Q=k.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Ht(E.__webglDepthbuffer,k,!1);else{let rt=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,K),e.framebufferRenderbuffer(e.FRAMEBUFFER,rt,e.RENDERBUFFER,K)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function hn(k,E,q){let Q=i.get(k);E!==void 0&&yt(Q.__webglFramebuffer,k,k.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&oe(k)}function O(k){let E=k.texture,q=i.get(k),Q=i.get(E);k.addEventListener("dispose",b);let rt=k.textures,K=k.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=E.version,o.memory.textures++),K){q.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)q.__webglFramebuffer[ct][Rt]=e.createFramebuffer()}else q.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)q.__webglFramebuffer[ct]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Dt)for(let ct=0,Rt=rt.length;ct<Rt;ct++){let It=i.get(rt[ct]);It.__webglTexture===void 0&&(It.__webglTexture=e.createTexture(),o.memory.textures++)}if(k.samples>0&&Ct(k)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ct=0;ct<rt.length;ct++){let Rt=rt[ct];q.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[ct]);let It=s.convert(Rt.format,Rt.colorSpace),at=s.convert(Rt.type),mt=v(Rt.internalFormat,It,at,Rt.colorSpace,k.isXRRenderTarget===!0),Wt=De(k);e.renderbufferStorageMultisample(e.RENDERBUFFER,Wt,mt,k.width,k.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,q.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),k.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(q.__webglDepthRenderbuffer,k,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(K){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),it(e.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)yt(q.__webglFramebuffer[ct][Rt],k,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else yt(q.__webglFramebuffer[ct],k,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(E)&&g(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Dt){for(let ct=0,Rt=rt.length;ct<Rt;ct++){let It=rt[ct],at=i.get(It),mt=e.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(mt=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,at.__webglTexture),it(mt,It),yt(q.__webglFramebuffer,k,It,e.COLOR_ATTACHMENT0+ct,mt,0),m(It)&&g(mt)}n.unbindTexture()}else{let ct=e.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ct=k.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ct,Q.__webglTexture),it(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)yt(q.__webglFramebuffer[Rt],k,E,e.COLOR_ATTACHMENT0,ct,Rt);else yt(q.__webglFramebuffer,k,E,e.COLOR_ATTACHMENT0,ct,0);m(E)&&g(ct),n.unbindTexture()}k.depthBuffer&&oe(k)}function ze(k){let E=k.textures;for(let q=0,Q=E.length;q<Q;q++){let rt=E[q];if(m(rt)){let K=M(k),Dt=i.get(rt).__webglTexture;n.bindTexture(K,Dt),g(K),n.unbindTexture()}}}let $t=[],Xt=[];function Et(k){if(k.samples>0){if(Ct(k)===!1){let E=k.textures,q=k.width,Q=k.height,rt=e.COLOR_BUFFER_BIT,K=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Dt=i.get(k),ct=E.length>1;if(ct)for(let It=0;It<E.length;It++)n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Rt=k.texture.mipmaps;Rt&&Rt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let It=0;It<E.length;It++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(rt|=e.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(rt|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);let at=i.get(E[It]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,at,0)}e.blitFramebuffer(0,0,q,Q,0,0,q,Q,rt,e.NEAREST),l===!0&&($t.length=0,Xt.length=0,$t.push(e.COLOR_ATTACHMENT0+It),k.depthBuffer&&k.resolveDepthBuffer===!1&&($t.push(K),Xt.push(K),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Xt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,$t))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let It=0;It<E.length;It++){n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.RENDERBUFFER,Dt.__webglColorRenderbuffer[It]);let at=i.get(E[It]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Dt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+It,e.TEXTURE_2D,at,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let E=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function De(k){return Math.min(r.maxSamples,k.samples)}function Ct(k){let E=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(k){let E=o.render.frame;h.get(k)!==E&&(h.set(k,E),k.update())}function je(k,E){let q=k.colorSpace,Q=k.format,rt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||q!==ms&&q!==wi&&(ce.getTransfer(q)===xe?(Q!==ii||rt!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Be(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=L,this.setTextureCube=B,this.rebindTextures=hn,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ct}function cT(e,t){function n(i,r=wi){let s,o=ce.getTransfer(r);if(i===vi)return e.UNSIGNED_BYTE;if(i===xh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return e.BYTE;if(i===cd)return e.SHORT;if(i===zo)return e.UNSIGNED_SHORT;if(i===gh)return e.INT;if(i===Vr)return e.UNSIGNED_INT;if(i===_i)return e.FLOAT;if(i===Do)return e.HALF_FLOAT;if(i===fd)return e.ALPHA;if(i===dd)return e.RGB;if(i===ii)return e.RGBA;if(i===bo)return e.DEPTH_COMPONENT;if(i===Lo)return e.DEPTH_STENCIL;if(i===Mh)return e.RED;if(i===vh)return e.RED_INTEGER;if(i===pd)return e.RG;if(i===_h)return e.RG_INTEGER;if(i===wh)return e.RGBA_INTEGER;if(i===sl||i===ol||i===al||i===ll)if(o===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ll)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bh||i===Sh||i===Th||i===Ah)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===Ch||i===Rh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Eh||i===Ch)return o===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ih||i===Ph||i===zh||i===Dh||i===kh||i===Lh||i===Uh||i===Nh||i===Fh||i===Oh||i===Bh||i===Vh||i===Gh||i===Hh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ih)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ph)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hh)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wh||i===Xh||i===qh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Wh)return o===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yh||i===Zh||i===$h||i===Jh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$h)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var hT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uT=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new qa(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new We({vertexShader:hT,fragmentShader:uT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends sr{constructor(t,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new kd,g={},M=n.getContextAttributes(),v=null,y=null,T=[],S=[],b=new Vt,C=null,w=new Qe;w.viewport=new ue;let _=new Qe;_.viewport=new ue;let A=[w,_],R=new rh,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=T[J];return nt===void 0&&(nt=new Ao,T[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=T[J];return nt===void 0&&(nt=new Ao,T[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=T[J];return nt===void 0&&(nt=new Ao,T[J]=nt),nt.getHandSpace()};function D(J){let nt=S.indexOf(J.inputSource);if(nt===-1)return;let yt=T[nt];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||o),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",L);for(let J=0;J<T.length;J++){let nt=S[J];nt!==null&&(S[J]=null,T[J].disconnect(nt))}P=null,N=null,m.reset();for(let J in g)delete g[J];t.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",U),r.addEventListener("inputsourceschange",L),M.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ht=null,kt=null;M.depth&&(kt=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,yt=M.stencil?Lo:bo,Ht=M.stencil?ko:Vr);let oe={colorFormat:n.RGBA8,depthFormat:kt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(oe),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ti(d.textureWidth,d.textureHeight,{format:ii,type:vi,depthTexture:new Xa(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,yt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:ii,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),zt.setContext(r),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(J){for(let nt=0;nt<J.removed.length;nt++){let yt=J.removed[nt],Ht=S.indexOf(yt);Ht>=0&&(S[Ht]=null,T[Ht].disconnect(yt))}for(let nt=0;nt<J.added.length;nt++){let yt=J.added[nt],Ht=S.indexOf(yt);if(Ht===-1){for(let oe=0;oe<T.length;oe++)if(oe>=S.length){S.push(yt),Ht=oe;break}else if(S[oe]===null){S[oe]=yt,Ht=oe;break}if(Ht===-1)break}let kt=T[Ht];kt&&kt.connect(yt)}}let B=new F,X=new F;function G(J,nt,yt){B.setFromMatrixPosition(nt.matrixWorld),X.setFromMatrixPosition(yt.matrixWorld);let Ht=B.distanceTo(X),kt=nt.projectionMatrix.elements,oe=yt.projectionMatrix.elements,hn=kt[14]/(kt[10]-1),O=kt[14]/(kt[10]+1),ze=(kt[9]+1)/kt[5],$t=(kt[9]-1)/kt[5],Xt=(kt[8]-1)/kt[0],Et=(oe[8]+1)/oe[0],De=hn*Xt,Ct=hn*Et,Qt=Ht/(-Xt+Et),je=Qt*-Xt;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(je),J.translateZ(Qt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),kt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Be=hn+Qt,k=O+Qt,E=De-je,q=Ct+(Ht-je),Q=ze*O/k*Be,rt=$t*O/k*Be;J.projectionMatrix.makePerspective(E,q,Q,rt,Be,k),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function j(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let nt=J.near,yt=J.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),R.near=_.near=w.near=nt,R.far=_.far=w.far=yt,(P!==R.near||N!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,N=R.far),R.layers.mask=J.layers.mask|6,w.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let Ht=J.parent,kt=R.cameras;j(R,Ht);for(let oe=0;oe<kt.length;oe++)j(kt[oe],Ht);kt.length===2?G(R,w,_):R.projectionMatrix.copy(w.projectionMatrix),it(J,R,Ht)};function it(J,nt,yt){yt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Da*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return g[J]};let ft=null;function Gt(J,nt){if(h=nt.getViewerPose(c||o),p=nt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ht=!1;yt.length!==R.cameras.length&&(R.cameras.length=0,Ht=!0);for(let O=0;O<yt.length;O++){let ze=yt[O],$t=null;if(f!==null)$t=f.getViewport(ze);else{let Et=u.getViewSubImage(d,ze);$t=Et.viewport,O===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let Xt=A[O];Xt===void 0&&(Xt=new Qe,Xt.layers.enable(O),Xt.viewport=new ue,A[O]=Xt),Xt.matrix.fromArray(ze.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(ze.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set($t.x,$t.y,$t.width,$t.height),O===0&&(R.matrix.copy(Xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ht===!0&&R.cameras.push(Xt)}let kt=r.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let O=u.getDepthInformation(yt[0]);O&&O.isValid&&O.texture&&m.init(O,r.renderState)}if(kt&&kt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let O=0;O<yt.length;O++){let ze=yt[O].camera;if(ze){let $t=g[ze];$t||($t=new qa,g[ze]=$t);let Xt=u.getCameraImage(ze);$t.sourceTexture=Xt}}}}for(let yt=0;yt<T.length;yt++){let Ht=S[yt],kt=T[yt];Ht!==null&&kt!==void 0&&kt.update(Ht,nt,c||o)}ft&&ft(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let zt=new ix;zt.setAnimationLoop(Gt),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},Ss=new ei,fT=new Se;function dT(e,t){function n(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,yd(e)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(fT.makeRotationFromEuler(Ss)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,n(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,n(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function pT(e,t,n,i){let r={},s={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let y=v.program;i.uniformBlockBinding(M,y)}function c(M,v){let y=r[M.id];y===void 0&&(p(M),y=h(M),r[M.id]=y,M.addEventListener("dispose",m));let T=v.program;i.updateUBOMapping(M,T);let S=t.render.frame;s[M.id]!==S&&(d(M),s[M.id]=S)}function h(M){let v=u();M.__bindingPointIndex=v;let y=e.createBuffer(),T=M.__size,S=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,T,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=r[M.id],y=M.uniforms,T=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let S=0,b=y.length;S<b;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,_=C.length;w<_;w++){let A=C[w];if(f(A,S,w,T)===!0){let R=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],N=0;for(let D=0;D<P.length;D++){let U=P[D],L=x(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,e.bufferSubData(e.UNIFORM_BUFFER,R+N,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,N),N+=L.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,A.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,v,y,T){let S=M.value,b=v+"_"+y;if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:T[b]=S.clone(),!0;{let C=T[b];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[b]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(M){let v=M.uniforms,y=0,T=16;for(let b=0,C=v.length;b<C;b++){let w=Array.isArray(v[b])?v[b]:[v[b]];for(let _=0,A=w.length;_<A;_++){let R=w[_],P=Array.isArray(R.value)?R.value:[R.value];for(let N=0,D=P.length;N<D;N++){let U=P[N],L=x(U),B=y%T,X=B%L.boundary,G=B+X;y+=X,G!==0&&T-G<L.storage&&(y+=T-G),R.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=L.storage}}}let S=y%T;return S>0&&(y+=T-S),M.__size=y,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),e.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(let M in r)e.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var iu=class{constructor(t={}){let{canvas:n=Cg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,M=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=_n;let S=0,b=0,C=null,w=-1,_=null,A=new ue,R=new ue,P=null,N=new vt(0),D=0,U=n.width,L=n.height,B=1,X=null,G=null,j=new ue(0,0,U,L),it=new ue(0,0,U,L),ft=!1,Gt=new Co,zt=!1,J=!1,nt=new Se,yt=new F,Ht=new ue,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function hn(){return C===null?B:1}let O=i;function ze(I,H){return n.getContext(I,H)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ht,!1),n.addEventListener("webglcontextrestored",_t,!1),n.addEventListener("webglcontextcreationerror",st,!1),O===null){let H="webgl2";if(O=ze(H,I),O===null)throw ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let $t,Xt,Et,De,Ct,Qt,je,Be,k,E,q,Q,rt,K,Dt,ct,Rt,It,at,mt,Wt,Pt,dt,jt;function V(){$t=new z2(O),$t.init(),Pt=new cT(O,$t),Xt=new T2(O,$t,t,Pt),Et=new aT(O,$t),Xt.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),De=new L2(O),Ct=new ZS,Qt=new lT(O,$t,Et,Ct,Xt,Pt,De),je=new E2(y),Be=new P2(y),k=new V_(O),dt=new b2(O,k),E=new D2(O,k,De,dt),q=new N2(O,E,k,De),at=new U2(O,Xt,Qt),ct=new A2(Ct),Q=new YS(y,je,Be,$t,Xt,dt,ct),rt=new dT(y,Ct),K=new JS,Dt=new nT($t),It=new w2(y,je,Be,Et,q,f,l),Rt=new sT(y,q,Xt),jt=new pT(O,De,Xt,Et),mt=new S2(O,$t,De),Wt=new k2(O,$t,De),De.programs=Q.programs,y.capabilities=Xt,y.extensions=$t,y.properties=Ct,y.renderLists=K,y.shadowMap=Rt,y.state=Et,y.info=De}V();let lt=new Ld(y,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=$t.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=$t.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(U,L,!1))},this.getSize=function(I){return I.set(U,L)},this.setSize=function(I,H,Z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,L=H,n.width=Math.floor(I*B),n.height=Math.floor(H*B),Z===!0&&(n.style.width=I+"px",n.style.height=H+"px"),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(U*B,L*B).floor()},this.setDrawingBufferSize=function(I,H,Z){U=I,L=H,B=Z,n.width=Math.floor(I*Z),n.height=Math.floor(H*Z),this.setViewport(0,0,I,H)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(j)},this.setViewport=function(I,H,Z,$){I.isVector4?j.set(I.x,I.y,I.z,I.w):j.set(I,H,Z,$),Et.viewport(A.copy(j).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(it)},this.setScissor=function(I,H,Z,$){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,H,Z,$),Et.scissor(R.copy(it).multiplyScalar(B).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(I){Et.setScissorTest(ft=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){G=I},this.getClearColor=function(I){return I.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,Z=!0){let $=0;if(I){let W=!1;if(C!==null){let ot=C.texture.format;W=ot===wh||ot===_h||ot===vh}if(W){let ot=C.texture.type,pt=ot===vi||ot===Vr||ot===zo||ot===ko||ot===xh||ot===yh,bt=It.getClearColor(),xt=It.getClearAlpha(),Bt=bt.r,qt=bt.g,Lt=bt.b;pt?(p[0]=Bt,p[1]=qt,p[2]=Lt,p[3]=xt,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=Bt,x[1]=qt,x[2]=Lt,x[3]=xt,O.clearBufferiv(O.COLOR,0,x))}else $|=O.COLOR_BUFFER_BIT}H&&($|=O.DEPTH_BUFFER_BIT),Z&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",_t,!1),n.removeEventListener("webglcontextcreationerror",st,!1),It.dispose(),K.dispose(),Dt.dispose(),Ct.dispose(),je.dispose(),Be.dispose(),q.dispose(),dt.dispose(),jt.dispose(),Q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ii),lt.removeEventListener("sessionend",D0),ns.stop()};function ht(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=De.autoReset,H=Rt.enabled,Z=Rt.autoUpdate,$=Rt.needsUpdate,W=Rt.type;V(),De.autoReset=I,Rt.enabled=H,Rt.autoUpdate=Z,Rt.needsUpdate=$,Rt.type=W}function st(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function et(I){let H=I.target;H.removeEventListener("dispose",et),St(H)}function St(I){Zt(I),Ct.remove(I)}function Zt(I){let H=Ct.get(I).programs;H!==void 0&&(H.forEach(function(Z){Q.releaseProgram(Z)}),I.isShaderMaterial&&Q.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,Z,$,W,ot){H===null&&(H=kt);let pt=W.isMesh&&W.matrixWorld.determinant()<0,bt=Dv(I,H,Z,$,W);Et.setMaterial($,pt);let xt=Z.index,Bt=1;if($.wireframe===!0){if(xt=E.getWireframeAttribute(Z),xt===void 0)return;Bt=2}let qt=Z.drawRange,Lt=Z.attributes.position,ie=qt.start*Bt,Me=(qt.start+qt.count)*Bt;ot!==null&&(ie=Math.max(ie,ot.start*Bt),Me=Math.min(Me,(ot.start+ot.count)*Bt)),xt!==null?(ie=Math.max(ie,0),Me=Math.min(Me,xt.count)):Lt!=null&&(ie=Math.max(ie,0),Me=Math.min(Me,Lt.count));let Oe=Me-ie;if(Oe<0||Oe===1/0)return;dt.setup(W,$,bt,Z,xt);let Ce,be=mt;if(xt!==null&&(Ce=k.get(xt),be=Wt,be.setIndex(Ce)),W.isMesh)$.wireframe===!0?(Et.setLineWidth($.wireframeLinewidth*hn()),be.setMode(O.LINES)):be.setMode(O.TRIANGLES);else if(W.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),Et.setLineWidth(Ft*hn()),W.isLineSegments?be.setMode(O.LINES):W.isLineLoop?be.setMode(O.LINE_LOOP):be.setMode(O.LINE_STRIP)}else W.isPoints?be.setMode(O.POINTS):W.isSprite&&be.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)So("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ft=W._multiDrawStarts,Ne=W._multiDrawCounts,he=W._multiDrawCount,Un=xt?k.get(xt).bytesPerElement:1,Ks=Ct.get($).currentProgram.getUniforms();for(let Nn=0;Nn<he;Nn++)Ks.setValue(O,"_gl_DrawID",Nn),be.render(Ft[Nn]/Un,Ne[Nn])}else if(W.isInstancedMesh)be.renderInstances(ie,Oe,W.count);else if(Z.isInstancedBufferGeometry){let Ft=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ne=Math.min(Z.instanceCount,Ft);be.renderInstances(ie,Oe,Ne)}else be.render(ie,Oe)};function Ae(I,H,Z){I.transparent===!0&&I.side===Ie&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,ec(I,H,Z),I.side=rr,I.needsUpdate=!0,ec(I,H,Z),I.side=Ie):ec(I,H,Z)}this.compile=function(I,H,Z=null){Z===null&&(Z=I),g=Dt.get(Z),g.init(H),v.push(g),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),I!==Z&&I.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let $=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ot=W.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let bt=ot[pt];Ae(bt,Z,W),$.add(bt)}else Ae(ot,Z,W),$.add(ot)}),g=v.pop(),$},this.compileAsync=function(I,H,Z=null){let $=this.compile(I,H,Z);return new Promise(W=>{function ot(){if($.forEach(function(pt){Ct.get(pt).currentProgram.isReady()&&$.delete(pt)}),$.size===0){W(I);return}setTimeout(ot,10)}$t.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let pe=null;function $i(I){pe&&pe(I)}function Ii(){ns.stop()}function D0(){ns.start()}let ns=new ix;ns.setAnimationLoop($i),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(I){pe=I,lt.setAnimationLoop(I),I===null?ns.stop():ns.start()},lt.addEventListener("sessionstart",Ii),lt.addEventListener("sessionend",D0),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,H,C),g=Dt.get(I,v.length),g.init(H),v.push(g),nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Gt.setFromProjectionMatrix(nt,xi,H.reversedDepth),J=this.localClippingEnabled,zt=ct.init(this.clippingPlanes,J),m=K.get(I,M.length),m.init(),M.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ot=y.xr.getDepthSensingMesh();ot!==null&&hf(ot,H,-1/0,y.sortObjects)}hf(I,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,G),oe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,oe&&It.addToRenderList(m,I),this.info.render.frame++,zt===!0&&ct.beginShadows();let Z=g.state.shadowsArray;Rt.render(Z,I,H),zt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(g.setupLights(),H.isArrayCamera){let ot=H.cameras;if(W.length>0)for(let pt=0,bt=ot.length;pt<bt;pt++){let xt=ot[pt];L0($,W,I,xt)}oe&&It.render(I);for(let pt=0,bt=ot.length;pt<bt;pt++){let xt=ot[pt];k0(m,I,xt,xt.viewport)}}else W.length>0&&L0($,W,I,H),oe&&It.render(I),k0(m,I,H);C!==null&&b===0&&(Qt.updateMultisampleRenderTarget(C),Qt.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,H),dt.resetDefaultState(),w=-1,_=null,v.pop(),v.length>0?(g=v[v.length-1],zt===!0&&ct.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function hf(I,H,Z,$){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Gt.intersectsSprite(I)){$&&Ht.setFromMatrixPosition(I.matrixWorld).applyMatrix4(nt);let pt=q.update(I),bt=I.material;bt.visible&&m.push(I,pt,bt,Z,Ht.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Gt.intersectsObject(I))){let pt=q.update(I),bt=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ht.copy(I.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ht.copy(pt.boundingSphere.center)),Ht.applyMatrix4(I.matrixWorld).applyMatrix4(nt)),Array.isArray(bt)){let xt=pt.groups;for(let Bt=0,qt=xt.length;Bt<qt;Bt++){let Lt=xt[Bt],ie=bt[Lt.materialIndex];ie&&ie.visible&&m.push(I,pt,ie,Z,Ht.z,Lt)}}else bt.visible&&m.push(I,pt,bt,Z,Ht.z,null)}}let ot=I.children;for(let pt=0,bt=ot.length;pt<bt;pt++)hf(ot[pt],H,Z,$)}function k0(I,H,Z,$){let W=I.opaque,ot=I.transmissive,pt=I.transparent;g.setupLightsView(Z),zt===!0&&ct.setGlobalState(y.clippingPlanes,Z),$&&Et.viewport(A.copy($)),W.length>0&&tc(W,H,Z),ot.length>0&&tc(ot,H,Z),pt.length>0&&tc(pt,H,Z),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function L0(I,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?Do:vi,minFilter:Br,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ot=g.state.transmissionRenderTarget[$.id],pt=$.viewport||A;ot.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let bt=y.getRenderTarget(),xt=y.getActiveCubeFace(),Bt=y.getActiveMipmapLevel();y.setRenderTarget(ot),y.getClearColor(N),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),oe&&It.render(Z);let qt=y.toneMapping;y.toneMapping=cr;let Lt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),zt===!0&&ct.setGlobalState(y.clippingPlanes,$),tc(I,Z,$),Qt.updateMultisampleRenderTarget(ot),Qt.updateRenderTargetMipmap(ot),$t.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Me=0,Oe=H.length;Me<Oe;Me++){let Ce=H[Me],be=Ce.object,Ft=Ce.geometry,Ne=Ce.material,he=Ce.group;if(Ne.side===Ie&&be.layers.test($.layers)){let Un=Ne.side;Ne.side=Sn,Ne.needsUpdate=!0,U0(be,Z,$,Ft,Ne,he),Ne.side=Un,Ne.needsUpdate=!0,ie=!0}}ie===!0&&(Qt.updateMultisampleRenderTarget(ot),Qt.updateRenderTargetMipmap(ot))}y.setRenderTarget(bt,xt,Bt),y.setClearColor(N,D),Lt!==void 0&&($.viewport=Lt),y.toneMapping=qt}function tc(I,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ot=I.length;W<ot;W++){let pt=I[W],bt=pt.object,xt=pt.geometry,Bt=pt.group,qt=pt.material;qt.allowOverride===!0&&$!==null&&(qt=$),bt.layers.test(Z.layers)&&U0(bt,H,Z,xt,qt,Bt)}}function U0(I,H,Z,$,W,ot){I.onBeforeRender(y,H,Z,$,W,ot),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(y,H,Z,$,I,ot),W.transparent===!0&&W.side===Ie&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,y.renderBufferDirect(Z,H,$,W,I,ot),W.side=rr,W.needsUpdate=!0,y.renderBufferDirect(Z,H,$,W,I,ot),W.side=Ie):y.renderBufferDirect(Z,H,$,W,I,ot),I.onAfterRender(y,H,Z,$,W,ot)}function ec(I,H,Z){H.isScene!==!0&&(H=kt);let $=Ct.get(I),W=g.state.lights,ot=g.state.shadowsArray,pt=W.state.version,bt=Q.getParameters(I,W.state,ot,H,Z),xt=Q.getProgramCacheKey(bt),Bt=$.programs;$.environment=I.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(I.isMeshStandardMaterial?Be:je).get(I.envMap||$.environment),$.envMapRotation=$.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Bt===void 0&&(I.addEventListener("dispose",et),Bt=new Map,$.programs=Bt);let qt=Bt.get(xt);if(qt!==void 0){if($.currentProgram===qt&&$.lightsStateVersion===pt)return F0(I,bt),qt}else bt.uniforms=Q.getUniforms(I),I.onBeforeCompile(bt,y),qt=Q.acquireProgram(bt,xt),Bt.set(xt,qt),$.uniforms=bt.uniforms;let Lt=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),F0(I,bt),$.needsLights=Lv(I),$.lightsStateVersion=pt,$.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.lightProbe.value=W.state.probe,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.directionalShadowMap.value=W.state.directionalShadowMap,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotShadowMap.value=W.state.spotShadowMap,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMap.value=W.state.pointShadowMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=qt,$.uniformsList=null,qt}function N0(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=Fo.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function F0(I,H){let Z=Ct.get(I);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Dv(I,H,Z,$,W){H.isScene!==!0&&(H=kt),Qt.resetTextureUnits();let ot=H.fog,pt=$.isMeshStandardMaterial?H.environment:null,bt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ms,xt=($.isMeshStandardMaterial?Be:je).get($.envMap||pt),Bt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,Me=!!Z.morphAttributes.color,Oe=cr;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Oe=y.toneMapping);let Ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=Ce!==void 0?Ce.length:0,Ft=Ct.get($),Ne=g.state.lights;if(zt===!0&&(J===!0||I!==_)){let Mn=I===_&&$.id===w;ct.setState($,I,Mn)}let he=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ne.state.version||Ft.outputColorSpace!==bt||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==xt||$.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ct.numPlanes||Ft.numIntersection!==ct.numIntersection)||Ft.vertexAlphas!==Bt||Ft.vertexTangents!==qt||Ft.morphTargets!==Lt||Ft.morphNormals!==ie||Ft.morphColors!==Me||Ft.toneMapping!==Oe||Ft.morphTargetsCount!==be)&&(he=!0):(he=!0,Ft.__version=$.version);let Un=Ft.currentProgram;he===!0&&(Un=ec($,H,W));let Ks=!1,Nn=!1,ma=!1,Fe=Un.getUniforms(),Jn=Ft.uniforms;if(Et.useProgram(Un.program)&&(Ks=!0,Nn=!0,ma=!0),$.id!==w&&(w=$.id,Nn=!0),Ks||_!==I){Et.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Fe.setValue(O,"projectionMatrix",I.projectionMatrix),Fe.setValue(O,"viewMatrix",I.matrixWorldInverse);let An=Fe.map.cameraPosition;An!==void 0&&An.setValue(O,yt.setFromMatrixPosition(I.matrixWorld)),Xt.logarithmicDepthBuffer&&Fe.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Fe.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Nn=!0,ma=!0)}if(W.isSkinnedMesh){Fe.setOptional(O,W,"bindMatrix"),Fe.setOptional(O,W,"bindMatrixInverse");let Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Fe.setValue(O,"boneTexture",Mn.boneTexture,Qt))}W.isBatchedMesh&&(Fe.setOptional(O,W,"batchingTexture"),Fe.setValue(O,"batchingTexture",W._matricesTexture,Qt),Fe.setOptional(O,W,"batchingIdTexture"),Fe.setValue(O,"batchingIdTexture",W._indirectTexture,Qt),Fe.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Fe.setValue(O,"batchingColorTexture",W._colorsTexture,Qt));let jn=Z.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&at.update(W,Z,Un),(Nn||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,Fe.setValue(O,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Jn.envMap.value=xt,Jn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Jn.envMapIntensity.value=H.environmentIntensity),Nn&&(Fe.setValue(O,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&kv(Jn,ma),ot&&$.fog===!0&&rt.refreshFogUniforms(Jn,ot),rt.refreshMaterialUniforms(Jn,$,B,L,g.state.transmissionRenderTarget[I.id]),Fo.upload(O,N0(Ft),Jn,Qt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Fo.upload(O,N0(Ft),Jn,Qt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Fe.setValue(O,"center",W.center),Fe.setValue(O,"modelViewMatrix",W.modelViewMatrix),Fe.setValue(O,"normalMatrix",W.normalMatrix),Fe.setValue(O,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Mn=$.uniformsGroups;for(let An=0,uf=Mn.length;An<uf;An++){let is=Mn[An];jt.update(is,Un),jt.bind(is,Un)}}return Un}function kv(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function Lv(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,H,Z){let $=Ct.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ct.get(I.texture).__webglTexture=H,Ct.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let Z=Ct.get(I);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let Uv=O.createFramebuffer();this.setRenderTarget=function(I,H=0,Z=0){C=I,S=H,b=Z;let $=!0,W=null,ot=!1,pt=!1;if(I){let xt=Ct.get(I);if(xt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(xt.__webglFramebuffer===void 0)Qt.setupRenderTarget(I);else if(xt.__hasExternalTextures)Qt.rebindTextures(I,Ct.get(I.texture).__webglTexture,Ct.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Lt=I.depthTexture;if(xt.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(I.width!==Lt.image.width||I.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(I)}}let Bt=I.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(pt=!0);let qt=Ct.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?W=qt[H][Z]:W=qt[H],ot=!0):I.samples>0&&Qt.useMultisampledRTT(I)===!1?W=Ct.get(I).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[Z]:W=qt,A.copy(I.viewport),R.copy(I.scissor),P=I.scissorTest}else A.copy(j).multiplyScalar(B).floor(),R.copy(it).multiplyScalar(B).floor(),P=ft;if(Z!==0&&(W=Uv),Et.bindFramebuffer(O.FRAMEBUFFER,W)&&$&&Et.drawBuffers(I,W),Et.viewport(A),Et.scissor(R),Et.setScissorTest(P),ot){let xt=Ct.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,xt.__webglTexture,Z)}else if(pt){let xt=H;for(let Bt=0;Bt<I.textures.length;Bt++){let qt=Ct.get(I.textures[Bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Bt,qt.__webglTexture,Z,xt)}}else if(I!==null&&Z!==0){let xt=Ct.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(I,H,Z,$,W,ot,pt,bt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){Et.bindFramebuffer(O.FRAMEBUFFER,xt);try{let Bt=I.textures[bt],qt=Bt.format,Lt=Bt.type;if(!Xt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-$&&Z>=0&&Z<=I.height-W&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt),O.readPixels(H,Z,$,W,Pt.convert(qt),Pt.convert(Lt),ot))}finally{let Bt=C!==null?Ct.get(C).__webglFramebuffer:null;Et.bindFramebuffer(O.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(I,H,Z,$,W,ot,pt,bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ct.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt)if(H>=0&&H<=I.width-$&&Z>=0&&Z<=I.height-W){Et.bindFramebuffer(O.FRAMEBUFFER,xt);let Bt=I.textures[bt],qt=Bt.format,Lt=Bt.type;if(!Xt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.bufferData(O.PIXEL_PACK_BUFFER,ot.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt),O.readPixels(H,Z,$,W,Pt.convert(qt),Pt.convert(Lt),0);let Me=C!==null?Ct.get(C).__webglFramebuffer:null;Et.bindFramebuffer(O.FRAMEBUFFER,Me);let Oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Rg(O,Oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ot),O.deleteBuffer(ie),O.deleteSync(Oe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,Z=0){let $=Math.pow(2,-Z),W=Math.floor(I.image.width*$),ot=Math.floor(I.image.height*$),pt=H!==null?H.x:0,bt=H!==null?H.y:0;Qt.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,pt,bt,W,ot),Et.unbindTexture()};let Nv=O.createFramebuffer(),Fv=O.createFramebuffer();this.copyTextureToTexture=function(I,H,Z=null,$=null,W=0,ot=null){ot===null&&(W!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=W,W=0):ot=0);let pt,bt,xt,Bt,qt,Lt,ie,Me,Oe,Ce=I.isCompressedTexture?I.mipmaps[ot]:I.image;if(Z!==null)pt=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,xt=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,qt=Z.min.y,Lt=Z.isBox3?Z.min.z:0;else{let jn=Math.pow(2,-W);pt=Math.floor(Ce.width*jn),bt=Math.floor(Ce.height*jn),I.isDataArrayTexture?xt=Ce.depth:I.isData3DTexture?xt=Math.floor(Ce.depth*jn):xt=1,Bt=0,qt=0,Lt=0}$!==null?(ie=$.x,Me=$.y,Oe=$.z):(ie=0,Me=0,Oe=0);let be=Pt.convert(H.format),Ft=Pt.convert(H.type),Ne;H.isData3DTexture?(Qt.setTexture3D(H,0),Ne=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qt.setTexture2DArray(H,0),Ne=O.TEXTURE_2D_ARRAY):(Qt.setTexture2D(H,0),Ne=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let he=O.getParameter(O.UNPACK_ROW_LENGTH),Un=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ks=O.getParameter(O.UNPACK_SKIP_PIXELS),Nn=O.getParameter(O.UNPACK_SKIP_ROWS),ma=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,qt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Lt);let Fe=I.isDataArrayTexture||I.isData3DTexture,Jn=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let jn=Ct.get(I),Mn=Ct.get(H),An=Ct.get(jn.__renderTarget),uf=Ct.get(Mn.__renderTarget);Et.bindFramebuffer(O.READ_FRAMEBUFFER,An.__webglFramebuffer),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,uf.__webglFramebuffer);for(let is=0;is<xt;is++)Fe&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(I).__webglTexture,W,Lt+is),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(H).__webglTexture,ot,Oe+is)),O.blitFramebuffer(Bt,qt,pt,bt,ie,Me,pt,bt,O.DEPTH_BUFFER_BIT,O.NEAREST);Et.bindFramebuffer(O.READ_FRAMEBUFFER,null),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||Ct.has(I)){let jn=Ct.get(I),Mn=Ct.get(H);Et.bindFramebuffer(O.READ_FRAMEBUFFER,Nv),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fv);for(let An=0;An<xt;An++)Fe?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jn.__webglTexture,W,Lt+An):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jn.__webglTexture,W),Jn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,ot,Oe+An):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,ot),W!==0?O.blitFramebuffer(Bt,qt,pt,bt,ie,Me,pt,bt,O.COLOR_BUFFER_BIT,O.NEAREST):Jn?O.copyTexSubImage3D(Ne,ot,ie,Me,Oe+An,Bt,qt,pt,bt):O.copyTexSubImage2D(Ne,ot,ie,Me,Bt,qt,pt,bt);Et.bindFramebuffer(O.READ_FRAMEBUFFER,null),Et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Jn?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(Ne,ot,ie,Me,Oe,pt,bt,xt,be,Ft,Ce.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Ne,ot,ie,Me,Oe,pt,bt,xt,be,Ce.data):O.texSubImage3D(Ne,ot,ie,Me,Oe,pt,bt,xt,be,Ft,Ce):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ot,ie,Me,pt,bt,be,Ft,Ce.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ot,ie,Me,Ce.width,Ce.height,be,Ce.data):O.texSubImage2D(O.TEXTURE_2D,ot,ie,Me,pt,bt,be,Ft,Ce);O.pixelStorei(O.UNPACK_ROW_LENGTH,he),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Un),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ks),O.pixelStorei(O.UNPACK_SKIP_ROWS,Nn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ma),ot===0&&H.generateMipmaps&&O.generateMipmap(Ne),Et.unbindTexture()},this.initRenderTarget=function(I){Ct.get(I).__webglFramebuffer===void 0&&Qt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Qt.setTextureCube(I,0):I.isData3DTexture?Qt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Qt.setTexture2DArray(I,0):Qt.setTexture2D(I,0),Et.unbindTexture()},this.resetState=function(){S=0,b=0,C=null,Et.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}};function sn(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},o={},a=e[0].morphTargetsRelative,l=new re,c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(n)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let f=e[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=lx(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=lx(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function lx(e){let t,n,i,r=-1,s=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}let o=new t(s),a=new ae(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<n;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*n}return r!==void 0&&(a.gpuType=r),a}var mT={coat:13081186,cream:15721160,toast:9067059},cx=[{coat:7828332,cream:12169893,toast:4867907},{coat:9208435,cream:13287337,toast:5984582},{coat:4999754,cream:9143936,toast:2960429}],hx=2760474,gT=new Yt({vertexColors:!0,roughness:.95});function su(e,t){let n=new vt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ae(i,3)),e}var ri=(e,t,n,i,r,s,o)=>su(new Ye(1,12,9),e).scale(r,s,o).translate(t,n,i);function Nd(e,t,n,i,r=i){let s=new F(...t),o=new F(...n),a=o.clone().sub(s),l=su(new te(r,i,a.length(),7),e);return l.applyQuaternion(new wn().setFromUnitVectors(new F(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function hl(e,t,n,i,r,s){return su(new Ro(.02,r,5),e).rotateX(s).rotateZ(-t*5).translate(t,n,i)}function ul(e,t){let n=new gt(sn(t),gT);return n.layers.set(1),e.add(n),n}function ou(e=null){let{coat:t,cream:n,toast:i}=e===null?mT:cx[e%cx.length],r=new Mt,s=new Mt;r.add(s);let o=[ri(t,0,.27,.01,.092,.095,.2),ri(t,0,.285,-.13,.088,.1,.09),ri(n,0,.245,-.165,.066,.08,.062),ri(i,0,.325,.04,.065,.048,.13)];for(let M=0;M<16;M++)o.push(hl(M%3?t:i,.07*Math.sin(M*2.4),.35-.018*(M%3),-.14+.022*M,.065,.95));for(let M=0;M<7;M++)o.push(hl(n,.05*Math.sin(M*1.9),.2,-.19+.012*M,.06,Math.PI-.3));ul(s,o);let a=new Mt;a.position.set(0,.32,.18),s.add(a),ul(a,[Nd(t,[0,0,0],[0,.12,.055],.024,.017),ri(n,0,.145,.055,.026,.045,.026)]);let l=new Mt;l.position.set(0,.35,-.17),s.add(l);let c=[Nd(t,[0,-.06,.03],[0,.05,-.02],.066,.056),ri(t,0,.09,-.045,.076,.07,.078),ri(n,0,.064,-.125,.04,.034,.055),ri(hx,0,.082,e===null?-.18:-.212,.017,.013,.012)];e!==null&&c.push(ri(t,0,.075,-.155,.033,.03,.062));for(let M of[-1,1])c.push(ri(e===null?hx:14263866,M*.034,.108,-.108,.012,e===null?.013:.008,.009),ri(16777215,M*.031,.113,-.116,.003,.003,.002)),e===null&&c.push(hl(n,M*.035,.138,-.105,.045,-.9),hl(n,M*.026,.035,-.135,.06,Math.PI+.35),hl(i,M*.06,.14,-.03,.05,.3));ul(l,c);let h=[-1,1].map(M=>{let v=new Mt;return v.position.set(M*.055,.142,-.03),l.add(v),ul(v,[su(new Ro(.032,.085,6),i).scale(1,1,.45).translate(0,.036,0)]),v}),u=[[-.055,-.12],[.055,-.12],[-.058,.13],[.058,.13]].map(([M,v])=>{let y=new Mt;return y.position.set(M,.22,v),s.add(y),ul(y,[Nd(t,[0,.02,0],[0,-.17,0],.03,.02),ri(n,0,-.2,-.012,.025,.02,.034)]),y}),d=0,f=0,p=0,x=0,m=0,g=0;return r.pose=(M,v,y)=>{let T=1-Math.exp(-v*8),S=M.mood==="alert"||M.mood==="uneasy",b=M.mood==="working",C=M.mood==="lying down",w=M.swimming?2.4:M.pace||0;M.says&&M.says.n!==m&&(g=M.says.how==="bark"?1.1:M.says.how==="yap"?.3:0),m=M.says?.n??m,g=Math.max(0,g-v);let _=g>0?Math.max(0,Math.sin(g*Math.PI*2/.35)):0;d+=v*(w?5+w*3.1:0),f+=((C?1:0)-f)*(1-Math.exp(-v*3)),p+=((S?1:0)-p)*T,x+=((M.mood==="here"&&Math.sin(y*.6)>.75?.42:0)-x)*T,s.position.y=-.135*f+Math.abs(Math.sin(d))*Math.min(.045,w*.008)+.004*Math.sin(y*2.2)+.035*_,u.forEach((R,P)=>{R.rotation.x=Math.min(.75,w*.17)*Math.sin(d+(P===0||P===3?0:Math.PI))+f*(P<2?1.45:-1.45)}),l.rotation.set(M.mood==="uneasy"?-.25:M.mood==="reporting"?.45:b?-.6+.12*Math.sin(y*6):-.42*f+.1*p+.05*Math.sin(y*.9)+.6*_,0,x),l.position.y=.35-.05*f,h[0].rotation.set(.1-.15*p,0,.35-.3*p),e!==null?h[1].rotation.set(.1-.15*p,0,-.35+.3*p):h[1].rotation.set(-1.5+1.15*p+.12*Math.sin(d),0,-.5+.2*p);let A=M.mood==="happy"?17:S?0:C?3:9;e!==null?a.rotation.set(M.mood==="uneasy"?1.25:2.1,0,.12*Math.sin(d*.5)):a.rotation.set(M.mood==="uneasy"?1.7:f*.9,0,S?0:(M.mood==="happy"?.85:.42)*Math.sin(y*A)),s.rotation.z=M.mood==="happy"?.09*Math.sin(y*17):0},r}function lu(){let e=null;return{hear(t,n){let i=n-t;e===null||Math.abs(i-e)>5e3?e=i:e=i<e?e+(i-e)*.25:e+Math.min(1,(i-e)*.005)},then:t=>t-(e??0)-800}}function au(e=14,t=e){let n=[],i=-1/0,r=-1/0;return{get last(){return n.at(-1)},push(s,o){if(s<=i)return;i=s;let a=n.at(-1),l={t:s,x:o.x,y:o.y??0,z:o.z,yaw:o.yaw??0,d:o};if(!a)return void(n=[l]);let c=Math.hypot(l.x-a.x,l.z-a.z);if(c>45)return void(n=[l]);let h=s-a.t>1200;(h||r>a.t)&&n.push({...a,t:Math.max(h?s-250:0,r,a.t+1)}),l.t=Math.min(s+2500,Math.max(s,n.at(-1).t+1,n.at(-1).t+c/(h?t:e)*1e3)),l.t<=n.at(-1).t&&(l.t=n.at(-1).t+1),n.push(l),n.length>24&&n.shift()},read(s){if(!n.length)return null;for(r=s;n.length>3&&n[2].t<s;)n.shift();let o=n.findIndex(x=>x.t>s);if(o<=0){let x=o===0?n[0]:n.at(-1);return{...x.d,x:x.x,y:x.y,z:x.z,yaw:x.yaw,pace:0}}let a=n[o-1],l=n[o],c=l.t-a.t,h=(s-a.t)/c,u=(x,m,g,M)=>{let v=m&&(g[x]-m[x])/(g.t-m.t),y=M&&(M[x]-g[x])/(M.t-g.t);return m===void 0?y:M===void 0?v:v*y<=0?0:2*v*y/(v+y)},d={...a.d},f=0,p=0;for(let x of["x","y","z"]){let m=u(x,n[o-2],a,l)*c,g=u(x,a,l,n[o+1])*c,M=l[x]-a[x];d[x]=a[x]+m*h+(3*M-2*m-g)*h*h+(m+g-2*M)*h*h*h;let v=(m+2*(3*M-2*m-g)*h+3*(m+g-2*M)*h*h)/c*1e3;x==="x"&&(f=v),x==="z"&&(p=v)}return d.yaw=a.yaw+Math.atan2(Math.sin(l.yaw-a.yaw),Math.cos(l.yaw-a.yaw))*h,d.pace=Math.hypot(f,p),d}}}function pn(e){let t=lu(),n=new Map,i=-1/0;return{feed(r,s,o=performance.now()){if(s<i-5e3)n.clear();else if(s<i+100)return;i=s,t.hear(s,o);let a=new Set;for(let l of r){a.add(l.id),n.has(l.id)||n.set(l.id,{track:au(e)});let c=n.get(l.id);c.gone&&Object.assign(c,{track:au(e),gone:null}),c.track.push(s,l)}for(let[l,c]of n)a.has(l)||(c.gone??=s)},list(r=performance.now()){let s=t.then(r),o=[];for(let[a,l]of n)l.gone&&s>l.gone?n.delete(a):o.push(l.track.read(s));return o}}}var Gr=.32,fl=new Map,tn=new Map;function Es(e,t,n,i=!1){let r=[],s=Math.floor((e-n)/_e),o=Math.floor((t-n)/_e),a=Math.floor((e+n)/_e),l=Math.floor((t+n)/_e);for(let c=s;c<=a;c++)for(let h=o;h<=l;h++){let u=c+","+h,d=fl.get(u);d||(d=Qs(c,h),fl.size>=32&&fl.delete(fl.keys().next().value),fl.set(u,d));for(let f of d)Math.abs(f.x-e)<=n&&Math.abs(f.z-t)<=n&&(i||!tn.has(f.id))&&r.push(f)}return r}function cu(e,t,n,i,r,s){let o=i*i+r*r,a=1,l=null;if(o>1e-14)for(let c of e){let h=c.x-t,u=c.z-n,d=h*i+u*r;if(d<=0)continue;let f=c.radius+s,p=h*r-u*i,x=f*f*o-p*p;if(x<=0)continue;let m=(d-Math.sqrt(x))/o;m<a&&(a=Math.max(0,m),l=c)}return{fraction:a,tree:l}}function ux(e,t,n,i,r,s,o){for(let a of e){let l=a.w+s,c=a.d+s,h=a.x-t,u=a.z-n,d=(h-Math.sign(i)*l)/i,f=(u-Math.sign(r)*c)/r;i&&d>=0&&d<o&&Math.abs(u-r*d)<=c&&(o=d),r&&f>=0&&f<o&&Math.abs(h-i*f)<=l&&(o=f)}return o}function fx(e,t,n,i,r){let s=Es(e,t,Math.hypot(n,i)+1);return cu(s,e,t,n,i,Gr).fraction===1&&ux(r,e,t,n,i,Gr,1)===1}function dx(e,t,n,i,r=[]){let s=cu(Es(e,t,Math.hypot(n,i)+.6),e,t,n,i,.19).fraction;return ux(r,e,t,n,i,.19,s)}function xT(e,t,n,i){let r=e.x,s=e.z,o=t,a=n;for(let l of i){let c=l.w+Gr,h=l.d+Gr;Math.abs(l.x-r)>=c&&Math.abs(l.x-r-o)<c&&Math.abs(l.z-s)<h&&(o=0),Math.abs(l.z-s)>=h&&Math.abs(l.z-s-a)<h&&Math.abs(l.x-r-o)<c&&(a=0)}return[o,a]}function yT(e,t){let n=0;if(!t.airborne&&!t.swimming){let i=ic(t.x,t.z);if(i>.74){let r=Y(t.x,t.z);r>.75&&r<85&&(n=.16*ve(.74,.96,i))}}for(let i of e){let r=Math.hypot(i.x-t.x,i.z-t.z),s=i.size*.18+.32;if(r>=s)continue;let o=(t.airborne?t.y:Y(t.x,t.z))+1.78-.54*(t.crouch||0),a=i.y+.125*i.size,l=ve(a-.35,a+.35,o);n=Math.max(n,.41*l*(1-ve(i.radius+Gr,s,r)))}return n}function Tn(e,t,n,i=[],r=()=>!1){let s=Math.hypot(t,n),o=Es(e.x,e.z,s+3.6),a=Math.ceil(s/.2),l=e.x,c=e.z,h=!1,u=0,d=!1,f=!1;for(let p=0;p<a;p++){let x=r(e.x,e.z)?0:yT(o,e);f||=x>0;let m=t*(1-x)/a,g=n*(1-x)/a;for(let M=0;M<3;M++){let{fraction:v,tree:y}=cu(o,e.x,e.z,m,g,Gr),T=y?Math.max(0,v-1e-6):1,[S,b]=xT(e,m*T,g*T,i);if(S!==m*T||b!==g*T){h=!0,d=!0,cu(o,e.x,e.z,S,b,Gr).tree||(e.x+=S,e.z+=b,u+=Math.hypot(S,b));break}if(e.x+=m*T,e.z+=g*T,u+=Math.hypot(m,g)*T,!y)break;d=!0;let C=e.x-y.x,w=e.z-y.z,_=(g*C-m*w)*(1-T)/(C*C+w*w);if(m=-w*_,g=C*_,m*m+g*g<1e-14)break}}return!d&&!f&&(e.x=l+t,e.z=c+n,u=s),{distance:u,blocked:d,slowed:f,wall:h}}var hu=Es;function on(e,t,n=1.8,i=!1){let r=null,s=n;for(let o of Es(e,t,n+.5,i)){let a=Math.hypot(o.x-e,o.z-t)-o.radius;a<s&&(s=a,r=o)}return r}function px(e){let t=Es(e.x,e.z,4),n=(i,r)=>t.every(s=>Math.hypot(s.x-i,s.z-r)>=s.radius+Gr);if(n(e.x,e.z))return e;for(let i=.1;i<=3;i+=.1)for(let r=0;r<24;r++){let s=r*Math.PI/12+e.yaw,o=e.x+i*Math.sin(s),a=e.z+i*Math.cos(s);if(n(o,a)&&Y(o,a)>.4)return{...e,x:o,z:a}}return e}function Bo(e,t,n,i=1.31,r=1.43){let s=Math.cos(n),o=Math.sin(n);return Es(e,t,2.4).every(a=>{let l=a.x-e,c=a.z-t,h=Math.max(0,Math.abs(s*l-o*c)-i),u=Math.max(0,Math.abs(o*l+s*c)-r);return Math.hypot(h,u)>a.radius})}var si=5,Cs=(e,t)=>{let n=Y(e,t);return n>.7&&n<82};function Fd(e,t){let n=M=>[Math.round(M.x/si),Math.round(M.z/si)],[i,r]=n(e),[s,o]=n(t),a=14,l=Math.min(i,s)-a,c=Math.max(i,s)+a,h=Math.min(r,o)-a,u=Math.max(r,o)+a,d=(M,v)=>M+","+v,f=new Map([[d(i,r),0]]),p=new Map,x=[[0,i,r]],m=new Set;for(;x.length;){let M=0;for(let S=1;S<x.length;S++)x[S][0]<x[M][0]&&(M=S);let[,v,y]=x.splice(M,1)[0],T=d(v,y);if(!m.has(T)){if(m.add(T),v===s&&y===o)break;for(let S=-1;S<=1;S++)for(let b=-1;b<=1;b++){let C=v+S,w=y+b,_=d(C,w);if(!S&&!b||C<l||C>c||w<h||w>u||m.has(_)||!Cs(C*si,w*si))continue;let A=Math.hypot(S,b)*si,R=Math.abs(Y(C*si,w*si)-Y(v*si,y*si))/A,P=f.get(T)+A*(1+9*R*R);P<(f.get(_)??1/0)&&(f.set(_,P),p.set(_,[v,y]),x.push([P+Math.hypot(C-s,w-o)*si,C,w]))}}}let g=[{x:t.x,z:t.z}];for(let M=p.get(d(s,o));M;M=p.get(d(...M)))g.unshift({x:M[0]*si,z:M[1]*si});return g[0]=g.length>1?{x:e.x,z:e.z}:g[0],MT(g)}function MT(e){for(let t=0;t<3;t++)e=e.map((n,i)=>i&&i<e.length-1?{x:(e[i-1].x+2*n.x+e[i+1].x)/4,z:(e[i-1].z+2*n.z+e[i+1].z)/4}:n);return e.map((t,n)=>{let i=n&&n<e.length-1&&on(t.x,t.z,.8,!0);if(!i)return t;let r=Math.hypot(t.x-i.x,t.z-i.z)||1,s=i.radius+1;return{x:i.x+(t.x-i.x)/r*s,z:i.z+(t.z-i.z)/r*s}})}var gx={x:-8,z:100},Vo=[{x:-8,z:206},{x:-38,z:238}],xx=e=>e===void 0?"feed":e<4.5||e>=22?"night":e<10||e>=16?"feed":"bed",vT,uu=()=>vT||=Vo.map(e=>Fd(gx,e)),yx=[{kind:"doe",room:.85,bold:!0,mark:!0},{kind:"doe",room:1.1,mother:!0},{kind:"buck",room:1.2},{kind:"doe",room:1.4},{kind:"fawn",room:1}],Od=.25,Mx=90,Vd=-.4;function vx(e,t,n=1){let i=e<0?ge(38,60,e/Vd):ge(38,10,e);return n*i*wt(.55+.107*t,.55,1.8)}function Go(e,t,n,i){let r=Math.hypot(n-e,i-t);if(r>Mx||r>45&&qe((e+n)/2,(t+i)/2)>.54)return!1;let s=Math.max(0,Y(e,t))+1.4,o=Math.max(0,Y(n,i))+1.4,a=Math.ceil(r/4);for(let l=1;l<a;l++){let c=l/a;if(Y(ge(e,n,c),ge(t,i,c))>ge(s,o,c))return!1}return!0}var _T=(e,t)=>e<8+3*Math.min(t,9);function wT(e,t){let n=e.x;for(;n<e.x+160&&Y(n+.5,t)>0;)n+=.5;for(;Y(n+.02,t)>0;)n+=.02;return{x:n,z:t}}function _x({home:e=gx,seed:t=947,known:n=[],hour:i}={}){let r={home:e,at:e,part:"feed",bed:0,seed:t>>>0,left:0,alarm:0,walls:[],known:new Map(n.map(([s,o])=>[s,wt(Number(o)||0,Vd,1)])),seen:new Map};return r.thirst=150+200*dl(r),r.interest=30+60*dl(r),r.deer=yx.map((s,o)=>{let a=e.x+Math.sin(o*2.4)*(4+2*o),l=e.z+Math.cos(o*2.4)*(4+2*o);return{...s,id:o,x:a,z:l,y:Y(a,l),yaw:o*1.7,pace:0,mood:"grazing",goal:null,wait:o*2,heed:10,errand:null,file:null,lying:!1,up:0,rest:0}}),bT(r,i)}function bT(e,t){let n=xx(t);if(e.alarm=0,e.startled=!1,n===e.part&&n==="feed")return e;e.part=n,e.at=n==="bed"?Vo[e.bed]:e.home;for(let i of e.deer){let r=n==="feed"?{x:e.at.x+Math.sin(i.id*2.4)*(4+2*i.id),z:e.at.z+Math.cos(i.id*2.4)*(4+2*i.id)}:pl(e.at,i);Object.assign(i,r,{y:Y(r.x,r.z),goal:null,errand:null,file:null,lying:n!=="feed",mood:"grazing",rest:an(e,120,900),up:0})}return e}function pl(e,t){let n=yx.findIndex(i=>i.mother);if(t.kind==="fawn"){let i=pl(e,{id:n,kind:"doe"});return mx(i.x,i.z,1.7)}return mx(e.x,e.z,3.5+1.6*t.id,t.id*1.9)}function mx(e,t,n,i=0){for(let r=0;r<16;r++){let s=i+(r%2?-1:1)*Math.ceil(r/2)*.4,o={x:e+Math.sin(s)*n,z:t+Math.cos(s)*n};if(Cs(o.x,o.z)&&!on(o.x,o.z,1))return o}return{x:e,z:t}}var ST=[1,4,0,3,2];function Bd(e,t,n){e.at=t,n||=Fd(e.deer[1],t);for(let i of e.deer){let r=0;n.forEach((s,o)=>{Math.hypot(s.x-i.x,s.z-i.z)<Math.hypot(n[r].x-i.x,n[r].z-i.z)-.01&&(r=o)}),Object.assign(i,{file:{way:n,n:r,delay:ST.indexOf(i.id)*5+an(e,0,2),time:60},goal:null,errand:null,lying:!1,up:0})}}function TT(e,t){if(t===e.part)return;let n=e.part;e.part=t,t==="bed"?Bd(e,Vo[e.bed],uu()[e.bed]):n==="bed"&&(Bd(e,e.home,uu()[e.bed].toReversed()),e.thirst=20)}function dl(e){return e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296}var an=(e,t,n)=>t+(n-t)*dl(e),AT=.1;function Rs(e,t,n,i,r,s,o=!1){let a=Math.atan2(t,n),l=Y(e.x,e.z),c=o?0:Math.min(4,i),h=(u,d)=>Cs(u,d)||o&&Y(u,d)>-.05||Y(u,d)>l&&l<.8;for(let u of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){let d=a+u,f=Math.sin(d),p=Math.cos(d);if(!(!h(e.x+f*c,e.z+p*c)&&c)&&h(e.x+f*i*r,e.z+p*i*r)){Tn(e,f*i*r,p*i*r,s),e.y=Y(e.x,e.z),e.yaw=Math.atan2(-f,-p),e.pace=i;return}}}function ET(e,t,n){let i=new Set,r=new Map,s=null;for(let o of e.deer)o.sensed=null;for(let o of t){let a=o.id??o.key;i.add(a);let l=e.seen.get(a);l||e.seen.set(a,l={x:o.x,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,o.z-l.z);l.pace=c>40?0:l.pace+(c/n-l.pace)*(1-Math.exp(-n/2)),l.x=o.x,l.z=o.z,l.rest=o.seated&&l.pace<.6?l.rest+n:0;let h=ge(1,.65,wt(l.rest/600));if(o.under)continue;let u=e.known.get(o.key)||0,d=1/0,f=1/0;for(let p of e.deer){let x=Math.hypot(o.x-p.x,o.z-p.z);x>Mx||!_T(x,l.pace)&&!Go(p.x,p.z,o.x,o.z)||(x<60&&(!p.sensed||x<p.sensed.d)&&(p.sensed={key:o.key,x:o.x,z:o.z,d:x,pace:l.pace,familiar:u}),d=Math.min(d,x),f=Math.min(f,x-vx(u,l.pace,p.room)*h*(p.lying?.8:1)))}d!==1/0&&(f<0?((!s||f<s.margin)&&(s={...o,margin:f}),r.set(o.key,Math.min(r.get(o.key)??0,l.pace>5?-.15:-.08))):l.pace<.6&&d<75&&!r.has(o.key)&&r.set(o.key,n/480))}if(e.alarm<=0)for(let[o,a]of r)e.known.set(o,wt((e.known.get(o)||0)+a,Vd,1));for(let o of e.seen.keys())i.has(o)||e.seen.delete(o);return s}function CT(e,t,n){if(t.mood="grazing",t.lying){if((t.rest-=n)>0)return;t.lying=!1,t.up=an(e,50,110),t.wait=an(e,8,20)}let i=pl(e.at,t);if((t.up-=n)>0&&Math.hypot(i.x-t.x,i.z-t.z)<9){if(t.goal){let a=t.goal.x-t.x,l=t.goal.z-t.z;Math.hypot(a,l)<.5||(t.goal.time-=n)<0?t.goal=null:Rs(t,a,l,.6,n,e.walls)}else if((t.wait-=n)<0){let a=dl(e)*Math.PI*2;t.goal={x:i.x+Math.sin(a)*3,z:i.z+Math.cos(a)*3,time:12},t.wait=an(e,10,25)}return}let r=i.x-t.x,s=i.z-t.z,o=Math.hypot(r,s);if(o>.4&&t.up>-45)return Rs(t,r,s,Math.min(.9,o/n),n,e.walls);t.goal=null,t.lying=!0,t.rest=e.part==="night"?an(e,240,600):an(e,480,1e3)}function RT(e,t){let n=dl(e)*Math.PI*2,i=t.kind==="fawn"&&e.deer.find(c=>c.mother),r=e.at.x-t.x,s=e.at.z-t.z,o=Math.hypot(r,s);t.wait=an(e,6,18);let a,l;if(i)a=i.x+Math.sin(n)*2.5,l=i.z+Math.cos(n)*2.5,t.wait*=.4;else if(o>18){let c=Math.min(14,o)/o;a=t.x+r*c+Math.sin(n)*3,l=t.z+s*c+Math.cos(n)*3,t.wait*=.3}else{let c=an(e,3,14);a=e.at.x+Math.sin(n)*c,l=e.at.z+Math.cos(n)*c}Cs(a,l)&&(t.goal={x:a,z:l,time:30})}function IT(e,t,n,i){e.alarm<=0&&TT(e,xx(i));let r=ET(e,t,n);r?(e.alarm=an(e,3.5,5),e.from={x:r.x,z:r.z},e.thirst=Math.max(e.thirst,90),e.startled=!0):e.alarm=Math.max(0,e.alarm-n),e.startled&&e.alarm<=0&&(e.startled=!1,e.part==="bed"&&Bd(e,Vo[e.bed=1-e.bed]));let s=e.deer.some(a=>a.file);if(e.alarm<=0&&e.part==="feed"&&!s&&(e.thirst-=n)<0){e.thirst=an(e,420,780);for(let a of e.deer){let l=wT(e.home,e.home.z+(a.id-2)*3.2);a.errand={...l,delay:an(e,0,9),drink:an(e,20,45),time:240},a.goal=null}}e.interest-=n,e.interest<-45&&(e.interest=an(e,120,360));let o=e.deer.find(a=>a.sensed&&a.heed>0);for(let a of e.deer){if(a.pace=0,a.facing=null,e.alarm>0){a.mood="leaving",a.goal=a.errand=a.file=null,a.lying=!1,a.up=an(e,40,120),a.wait=an(e,2,6),Rs(a,a.x-e.from.x,a.z-e.from.z,a.kind==="fawn"?9.8:10.4,n,e.walls);continue}let l=a.sensed,c=l||o!==a&&o;if(a.heed=c?a.heed-n*(l?.pace>2&&a.heed>0?.3:1):Math.min(a.heed+n,8+a.id),l?.pace>2&&a.heed<-6&&(a.heed=an(e,4,9)),c&&a.heed>0){a.mood=l?"watching":"alert",a.facing=l?l.key:null,a.lying||(a.yaw=Math.atan2(a.x-c.x,a.z-c.z));continue}if(a.file){let h=a.file,u=h.way[h.n];if(a.mood="grazing",(h.delay-=n)>0)continue;let d=u.x-a.x,f=u.z-a.z;Math.hypot(d,f)<1.6||(h.time-=n)<0?(h.time=30,++h.n>=h.way.length&&(a.file=null)):Rs(a,d,f,a.kind==="fawn"?1.25:1.15,n,e.walls);continue}if(e.part!=="feed"){CT(e,a,n);continue}if(a.lying=!1,a.errand){let h=a.errand,u=h.x-a.x,d=h.z-a.z;if(a.mood="grazing",(h.delay-=n)>0)continue;(h.time-=n)<0?a.errand=null:Math.hypot(u,d)>AT?Rs(a,u,d,Math.min(1.2,Math.hypot(u,d)/n),n,e.walls,Math.hypot(u,d)<6):(a.mood="drinking",a.yaw=-Math.PI/2,(h.drink-=n)<0&&(a.errand=null));continue}if(a.bold&&e.interest<0&&l&&l.familiar>.7&&l.pace<.2&&l.d<40){let h=l.x-a.x,u=l.z-a.z;a.facing=l.key,l.d>vx(l.familiar,0,1.4)+2?(a.mood="approaching",Rs(a,h,u,.7,n,e.walls)):(a.mood="watching",a.yaw=Math.atan2(-h,-u));continue}if(a.mood="grazing",a.goal){let h=a.goal.x-a.x,u=a.goal.z-a.z;Math.hypot(h,u)<.8||(a.goal.time-=n)<0?a.goal=null:Rs(a,h,u,.8,n,e.walls)}else(a.wait-=n)<0&&RT(e,a)}}function wx(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Od;)IT(e,t,Od,i),e.left-=Od}var bx=(e,t)=>e.known.delete(t);var Sx=e=>[...e.known].map(([t,n])=>[t,Math.round(n*1e3)/1e3]),Tx=e=>e.deer.map(({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,lying:h})=>({id:t,kind:n,mark:i,x:r,z:s,y:o,yaw:a,pace:l,mood:c,...h&&{lying:h}}));var Gd=.25,ml=-.28;function Ax({name:e,x:t=0,z:n=0,seed:i=1}){return{name:e,x:t,z:n,y:Y(t,n),yaw:0,pace:0,mood:"here",ears:0,wag:0,seed:i,n:0,left:0,side:1,watch:null,hush:6,sniff:0,happy:0,stuck:0,known:new Map,squirrel:60+120*Tt(i,3)}}var Xd=e=>Tt(e.seed*17+e.n++,911),fu=(e,t,n,i=6)=>{let r=Math.atan2(e.x-t.x,e.z-t.z),s=Math.atan2(Math.sin(r-e.yaw),Math.cos(r-e.yaw));e.yaw+=s*(1-Math.exp(-n*i))};function Hd(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return;let l=Math.min(a,n*i),c=e.x,h=e.z;fu(e,t,i,9),Tn(e,s/a*l,o/a*l,r),Math.hypot(e.x-c,e.z-h)<l*.4?(++e.stuck%6===0&&(e.side=-e.side),Tn(e,-o/a*l*e.side,s/a*l*e.side,r)):e.stuck=0,e.pace=Math.hypot(e.x-c,e.z-h)/i}function PT(e,t,n,i){if(e.hush-=i,e.watch){e.watch.for-=i,(e.watch.for<0||t.pace>6)&&(e.watch.for<0&&["ahead","behind","roam"].includes(e.job)&&e.watch.kind!=="wolf"&&(e.report={x:e.watch.x,z:e.watch.z,for:9}),e.watch=null);return}if(!(e.hush>0)){for(let r of n)if(!e.known.has(r.id)){e.known.set(r.id,0),e.watch={x:r.x,z:r.z,kind:r.kind,for:7},e.hush=18;return}if((e.squirrel-=i)<0){e.squirrel=240+300*Xd(e);let r=Xd(e)*Math.PI*2;e.watch={x:e.x+Math.sin(r)*9,z:e.z+Math.cos(r)*9,kind:"squirrel",for:6},e.hush=18}}}var Hr={hunting:5,leaping:4,lurking:3,about:2,resting:1},zT={hunting:"bark",leaping:"yap",lurking:"yap",about:"growl",resting:"growl"},DT={hunting:2.6,leaping:2.5,lurking:40,about:13,resting:180},kT=2.5;function LT(e,t,n,i,r){e.told??=new Map;for(let[a,l]of e.told)l.ago>180?e.told.delete(a):l.ago+=r;e.voice&&(e.voice.ago+=r);let[s]=n.filter(a=>Hr[a.threat]).sort((a,l)=>Hr[l.threat]-Hr[a.threat]);if(!s||i.floor(e.x,e.z)<ml)return;let o=e.told.get(s.id);Hr[s.threat]>3&&!(t.pace>6)&&(e.watch={x:s.x,z:s.z,kind:"wolf",for:2}),!(o&&Hr[s.threat]<=o.alarm&&o.ago<DT[s.threat]*o.even)&&(e.told.set(s.id,{alarm:Hr[s.threat],ago:0,even:.8+.5*Xd(e)}),e.voice={n:(e.voice?.n??0)+1,how:zT[s.threat],ago:0},t.pace>6||(e.watch={x:s.x,z:s.z,kind:"wolf",for:Math.max(4,e.watch?.for??0)}))}function Ex(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:8,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} takes it very gently, then swallows it whole`,`${e.name} has never been fed before in his life, he says`,`${e.name} carries it three steps away to eat in private`][e.n++%3])}function UT(e,t,n,i){let r=-Math.sin(e.head),s=-Math.cos(e.head),o,a;if(e.beat=(e.beat||0)+i,e.job==="ahead"){let l=5*Math.sin(e.beat*.7);o=t.x+r*17-s*l,a=t.z+s*17+r*l}else if(e.job==="behind")o=t.x-r*11,a=t.z-s*11;else{let l=e.beat*.32;o=t.x+15*Math.sin(l),a=t.z+15*Math.cos(l)}if(n.floor(t.x,t.z)>=ml)for(let l=0;l<6&&n.floor(o,a)<ml;l++)o+=(t.x-o)*.3,a+=(t.z-a)*.3;return{x:o,z:a}}function NT(e,t,n,i,r){let s=Math.hypot(t.x-e.x,t.z-e.z);e.pace=0,e.happy=Math.max(0,e.happy-r);for(let[f,p]of e.known)p>300?e.known.delete(f):e.known.set(f,p+r);s>70&&e.job!=="stay"&&(Object.assign(e,{x:t.x+Math.sin(t.yaw+.5)*3,z:t.z+Math.cos(t.yaw+.5)*3,watch:null}),Tn(e,0,0,i.walls)),PT(e,t,n,r),LT(e,t,n,i,r);let o=t.seated?1.25:1.9,a=t.yaw+(t.seated?1.15:.95),l={x:t.x+Math.cos(a)*o,z:t.z-Math.sin(a)*o};for(let f of i.fires||[]){let p=l.x-f.x,x=l.z-f.z,m=Math.hypot(p,x);m<1.7&&Object.assign(l,m>.01?{x:f.x+p/m*1.7,z:f.z+x/m*1.7}:{x:f.x+1.7,z:f.z})}e.report&&(e.report.for-=r)<0&&(e.report=null);let c=e.job&&e.job!=="close"&&!e.report&&e.watch?.kind!=="wolf",h=c&&e.job==="stay";h?Object.assign(l,e.post):c&&!t.seated&&Object.assign(l,UT(e,t,i,r));let u=Math.hypot(l.x-e.x,l.z-e.z);s>6&&!h&&(e.happy=0),e.happy>0&&e.hand?(e.mood="happy",Math.hypot(e.hand.x-e.x,e.hand.z-e.z)>1.1?Hd(e,e.hand,3,r,i.walls):fu(e,e.hand,r)):e.watch&&(s<14||c&&s<40)?(e.mood=e.watch.kind==="wolf"?"uneasy":"alert",e.watch.kind==="wolf"&&u>.6?Hd(e,l,u>4?8:3.4,r,i.walls):fu(e,e.watch,r)):u>(t.seated||h?.35:t.pace>.3||e.report?.6:2.2)?(e.mood=e.report?"reporting":c&&!t.seated&&!h?"working":"with you",Hd(e,l,u>8?13:u>4?8:Math.max(1.4,Math.min(5,u*1.6)),r,i.walls)):e.report?(e.mood="reporting",fu(e,e.report,r)):t.seated||h?e.mood="lying down":e.mood="here";let d=i.floor(e.x,e.z);e.swimming=d<ml,e.y=Math.max(d,ml),e.swimming&&e.mood!=="happy"&&(e.mood="swimming")}function Cx(e,t,n,i,r){if(i.raft){let{id:a,x:l,z:c,y:h,yaw:u}=i.raft;for(let d of n)e.known.set(d.id,0);return e.happy=Math.max(0,e.happy-r),void Object.assign(e,{x:l,z:c,y:h,yaw:u,aboard:a,pace:0,swimming:!1,watch:null,report:null,voice:null,fx:t.x,fz:t.z,mood:e.happy>0?"happy":"here"})}e.aboard=null;let s=t.x-(e.fx??t.x),o=t.z-(e.fz??t.z);for(Math.hypot(s,o)>.15?e.head=Math.atan2(-s,-o):e.head??=t.yaw,e.fx=t.x,e.fz=t.z,e.left=Math.min(5,e.left+Math.max(0,r));e.left>=Gd;)NT(e,t,n,i,Gd),e.left-=Gd}function Rx(e,t){return Math.hypot(t.x-e.x,t.z-e.z)>3?`${e.name} is too far to reach`:(Object.assign(e,{happy:6,hand:{x:t.x,z:t.z},watch:null}),[`${e.name} leans his whole weight against you`,`${e.name}\u2019s tail is going so hard he can hardly stand`,`${e.name} puts his chin in your hand`][e.n++%3])}var FT=e=>/^biscuit$/i.test(e.name)?1:Math.round((.62+.5*Tt([...e.name.toLowerCase()].reduce((t,n)=>(t*31+n.codePointAt(0))%99991,7),41))*100)/100,Ix=e=>({name:e.name,x:e.x,z:e.z,y:e.y,yaw:e.yaw,pace:e.pace,mood:e.mood,swimming:!!e.swimming,pitch:FT(e),...e.aboard&&{aboard:e.aboard},...e.voice?.ago<kT&&{says:{n:e.voice.n,how:e.voice.how}}});function Px(e,{deer:t=[],small:n=[],ducks:i=[],howls:r=[],oogles:s=[],wolves:o=[]}){let a=p=>({...p,far:Math.hypot(p.x-e.x,p.z-e.z)}),l=(p,x)=>p.map(a).filter(m=>m.far<x).sort((m,g)=>m.far-g.far),c=[],[h]=l(o,70).sort((p,x)=>(Hr[x.threat]??0)-(Hr[p.threat]??0)||p.far-x.far);h&&c.push({id:"wolves",kind:"wolf",x:h.x,z:h.z,threat:h.threat});let[u]=l(s,14).sort((p,x)=>Wd(x)-Wd(p)||p.far-x.far);u&&c.push({id:"oogles",kind:"wolf",x:u.x,z:u.z,threat:Wd(u)?"leaping":"lurking"});for(let p of r){let x=OT.indexOf(p.toward)*Math.PI/4;c.push({id:"wolf",kind:"wolf",x:e.x+Math.sin(x)*50,z:e.z-Math.cos(x)*50})}c.push(...l(n,13).map(({id:p,kind:x,x:m,z:g})=>({id:p,kind:x,x:m,z:g})));let[d]=l(t,60).filter(p=>Go(e.x,e.z,p.x,p.z));d&&c.push({id:"deer",kind:"deer",x:d.x,z:d.z});let[f]=l(i.slice(0,1),45);return f&&c.push({id:"ducks",kind:"duck",x:f.x,z:f.z}),c}var OT=["north","northeast","east","southeast","south","southwest","west","northwest"],Wd=e=>["crouching","running","pouncing"].includes(e.mood)?1:0;var zx=Math.PI*2,qd=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[i,r]=e[n-1],[s,o]=e[n];return r+(o-r)*(t-i)/(s-i||1)}return e.at(-1)[1]};function Dx(e,t,{seconds:n,pitch:i,loud:r,mouth:s,breath:o,rough:a,flutter:l=0,bite:c}){let h=Math.floor(n*e),u=new Float32Array(h),d=s.map(()=>[0,0]),f=0,p=0,x=0;for(let m=0;m<h;m++){let g=m/h;p+=(t()*2-1-p)*.02;let M=qd(i,g)*(1+p*a);f+=M/e;let v=f%1,y=v<.55?Math.sin(Math.PI*v/.55)**2:0,T=Math.floor(f)%2?1-a*.8:1;x=t()*2-1;let S=(y*T-.28)*(1-o)+x*o*(.35+y),b=l?.35+.65*Math.max(0,Math.sin(zx*l*(m/e)+p*9))**2:1,C=0;s.forEach(({hz:w,wide:_,strong:A},R)=>{let P=zx*qd(w,g)/e,N=Math.exp(-Math.PI*_/e),[D,U]=d[R],L=S*(1-N)+2*N*Math.cos(P)*D-N*N*U;d[R]=[L,D],C+=(L-U)*A}),u[m]=Math.tanh(C*c)*qd(r,g)*b}return Ar(u)}function kx(e,t,n=1){let i=430*n*(.92+.16*t()),r=.95+.1*t();return Dx(e,t,{seconds:(.16+.04*t())/n**.5,pitch:[[0,i*.72],[.2,i*1.55],[.45,i*1.3],[1,i*.55]],loud:[[0,0],[.05,1],[.4,.85],[.7,.35],[1,0]],mouth:[{hz:[[0,560*n],[.3,1050*r*n],[1,620*n]],wide:420,strong:1},{hz:[[0,1600*n],[.3,2150*r*n],[1,1700*n]],wide:700,strong:1.1},{hz:[[0,3500*n],[1,3700*n]],wide:1300,strong:1.1}],breath:.34,rough:.75,bite:3.2})}function Lx(e,t,n=1){let i=92*n*(.93+.14*t());return Dx(e,t,{seconds:1.5+.7*t(),pitch:[[0,i*.9],[.4,i*1.14],[1,i*.86]],loud:[[0,0],[.18,.7],[.5,1],[.8,.6],[1,0]],mouth:[{hz:[[0,300*n],[.5,380*n],[1,310*n]],wide:200,strong:1},{hz:[[0,900*n],[1,950*n]],wide:150,strong:1.3},{hz:[[0,2500*n],[1,2400*n]],wide:700,strong:.2}],breath:.3,rough:.4,flutter:27,bite:4})}function Ux(e,t){if(e!=="bark")return[0];let n=[0];for(let i=1+Math.floor(t()*3);i>0;i--)n.push(n.at(-1)+.27+.16*t());return n}function Nx(e,t,n,i){let r=new Map,s=new Map,o=new Map,a=pn(),l=[],c=0,h=null,u=!1,d=null,f=()=>null,p=[],x=null,m=0,g=null,M=()=>0,v=()=>l.find(b=>Math.hypot(b.x-t.x,b.z-t.z)<2.2);function y(b,C){let w=b==="growl"?Lx:kx,_=w.name+C;return o.has(_)||o.set(_,Array.from({length:4},()=>{let A=w(g.sampleRate,Math.random,C),R=g.createBuffer(1,A.length,g.sampleRate);return R.copyToChannel(A,0),R})),o.get(_)[Math.floor(Math.random()*4)]}function T(b){if(!g||g.state!=="running"||!(M()>0))return;let C=Tr(t,b),w=g.createPanner(),_=g.createGain();w.panningModel="HRTF",w.distanceModel="inverse",w.refDistance=b.says.how==="growl"?2:7,w.rolloffFactor=1.1,w.positionX.value=C.x,w.positionY.value=C.y,w.positionZ.value=C.z,_.gain.value=M()*(t.under?.1:1)*(b.says.how==="growl"?.5:.6),_.connect(w).connect(g.destination);let A=0;for(let R of Ux(b.says.how,Math.random)){let P=g.createBufferSource();P.buffer=y(b.says.how,b.pitch||1),P.connect(_),A++,P.onended=()=>--A||w.disconnect(),P.start(g.currentTime+R)}}function S(b,C){if(u){h||(h=Ax({name:"Biscuit",x:t.x+Math.sin(t.yaw)*7,z:t.z+Math.cos(t.yaw)*7,seed:1+Math.floor(Math.random()*1e6)}));let A=d&&b>0?Math.hypot(t.x-d.x,t.z-d.z)/b:0;if(!x||(m-=b)<0){m=.25;let{nose:R,...P}=i();x=P,p=Px(h,R)}d={x:t.x,z:t.z},Cx(h,{x:t.x,z:t.z,yaw:t.yaw,seated:Number.isFinite(t.sit),pace:A},p,{...x,raft:x.raft&&{id:x.raft,...f(x.raft)},floor:n},b),a.feed([{id:"biscuit",...Ix(h)}],performance.now()-h.left*1e3)}let w=!1,_=new Set;l=a.list();for(let A of l){let R=A.aboard&&f(A.aboard);R&&Object.assign(A,R),_.add(A.id);let P=r.get(A.id);P||(P=ou(),P.position.set(A.x,A.y,A.z),P.rotation.y=A.yaw,r.set(A.id,P),e.add(P)),P.position.x=A.x,P.position.z=A.z,P.position.y=R?A.y+.03:A.swimming?A.y+.03*Math.sin(C*5):n(P.position.x,P.position.z);let N=Math.atan2(Math.sin(A.yaw-P.rotation.y),Math.cos(A.yaw-P.rotation.y));P.rotation.y+=wt(N,-1.5,1.5)*(1-Math.exp(-b*8));let D=Math.hypot(P.position.x-t.x,P.position.z-t.z);P.visible=D<160,w||=D<80,s.has(A.id)?A.says&&A.says.n!==s.get(A.id)&&(s.set(A.id,A.says.n),T(A)):s.set(A.id,A.says?.n??0),P.visible&&P.pose(A,b,C)}for(let[A,R]of r)_.has(A)||(e.remove(R),r.delete(A),s.delete(A));c=w?Math.floor(C*4):0}return{start(b){u=!b},listen(b,C){g=b,M=C},update:(b,C=performance.now())=>u||a.feed(b||[],C),draw:S,near:v,hand:b=>h&&(b==="snack"?Ex:Rx)(h,t),carry:b=>f=b,about:()=>h?[{id:"dog-biscuit",x:h.x,z:h.z,pace:h.pace}]:[],get stamp(){return c}}}var BT=new $a(.85,1,40).rotateX(-Math.PI/2);function Ho(e){let t=[];return{add(n,i,r,s){let o=new gt(BT,new ke({color:15267572,transparent:!0,opacity:.5,depthWrite:!1}));o.position.set(n,.03,i),o.renderOrder=2,o.layers.set(1),e.add(o),t.push({m:o,age:0,size:r,life:s})},draw(n){for(let i=t.length-1;i>=0;i--){let r=t[i],s=(r.age+=n)/r.life;s>=1?(e.remove(r.m),r.m.material.dispose(),t.splice(i,1)):(r.m.scale.setScalar(.15+r.size*s),r.m.material.opacity=.42*(1-s))}}}}var VT=1.9,Yd=45;var zP=6*36e5,gl={x:-5.8,z:-9.6};function xl(e){return!e.some(t=>t.id==="welcome-fire")||e.some(t=>Zd(t))?null:{...gl,y:Y(gl.x,gl.z)}}var Zd=e=>e.id!=="welcome-fire"&&["deck","fire","sign"].includes(e.kind)&&Math.abs(e.x-gl.x)<1.8&&Math.abs(e.z-gl.z)<1.8,Fx=(e,t)=>!!e&&!t.under&&!t.airborne&&Math.hypot(t.x-e.x,t.z-e.z)<=VT,Ox=e=>Math.max(0,Math.min(1,1-(e-1.5)/(Yd-1.5)))**2;var Wo=e=>e.title?`\u201C${e.title}\u201D`:"a song";var hr=["deck","wall","window","doorway","rail","roof","sign","fire","door","glass","gable"],pu=["Cedar deck","Timber wall","Window","Doorway","Lantern rail","Gable roof","Signpost","Campfire","Timber door","Window glass","Gable end"],Gx=["North","East","South","West"],Ml=[[0,-1],[1,0],[0,1],[-1,0]],$d=480,Bx=240,Vx=e=>String(e??"").normalize("NFC").replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu," ").replace(/\p{Cf}/gu,t=>t==="\u200D"?t:"").replace(/\s+/g," ").trim();function Hx(e,t,n,i,r,{hail:s=7,close:o=2.5,ms:a=14e3}={}){let l=GT(t,n,i,s+4);for(let c of e.keys())l.some(h=>h.sign.id===c)||e.delete(c);for(let{sign:c,d:h}of l){if(h>s)break;if(e.has(c.id)||e.set(c.id,r),h<=o||r-e.get(c.id)<a)return c}return null}var GT=(e,t,n,i=12)=>e.filter(r=>r.kind==="sign").map(r=>({sign:r,d:Math.hypot(r.x-t,r.z-n)})).filter(r=>r.d<=i).sort((r,s)=>r.d-s.d),Xo=e=>Math.round(e/3)*3,bi=(e,t,n)=>e.x===t&&e.z===n;function Wx(e,t=!1){let n=t?0:3;return{x:Xo(e.x-n*Math.sin(e.yaw)),z:Xo(e.z-n*Math.cos(e.yaw))}}var Pn=(e,t,n)=>e.find(i=>i.kind==="deck"&&bi(i,Xo(t),Xo(n)));function Is(e,t,n){return e.some(i=>i.kind==="roof"&&bi(i,Xo(t),Xo(n)))}function Xx(e,t,n){return Math.max(Y(t,n),Pn(e,t,n)?.y??-1/0)}function yl(e,t){if(!t)return!1;let n=Math.abs(Math.cos(t.yaw)),i=Math.abs(Math.sin(t.yaw));return Math.abs(e.x-t.x)<1.54+1.31*n+1.43*i&&Math.abs(e.z-t.z)<1.54+1.43*n+1.31*i}function Vn(e){let[t,n]=Ml[e.side];return[e.x+t*1.5,e.z+n*1.5]}var mu={door:"doorway",glass:"window"},qx=e=>!["deck","roof","sign","fire","door","glass","gable","bench"].includes(e.kind),Jd=(e,t)=>{let[n,i]=Vn(e),[r,s]=Vn(t);return n===r&&i===s},Yx=(e,t)=>e.find(n=>mu[n.kind]===t.kind&&Jd(n,t));function HT(e){let t=e.filter(n=>n.kind==="roof");return t.flatMap(n=>[n.side,(n.side+2)%4].map(i=>({kind:"end",x:n.x,z:n.z,y:n.y,side:i}))).filter(n=>{let[i,r]=Ml[n.side];return!e.some(s=>s.kind==="gable"&&Jd(s,n))&&!t.some(s=>bi(s,n.x+3*i,n.z+3*r)&&s.y===n.y&&(s.side-n.side)%2===0)})}function WT(e,t,n){let i=t.kind==="gable"?HT(e):e.filter(l=>l.kind===mu[t.kind]&&!Yx(e,l)),r=i.find(l=>Jd(t,l));if(r)return r;let s=n.x-1.2*Math.sin(n.yaw||0),o=n.z-1.2*Math.cos(n.yaw||0),a=l=>Math.hypot(Vn(l)[0]-s,Vn(l)[1]-o);return i.filter(l=>a(l)<3).sort((l,c)=>a(l)-a(c))[0]}var Zx=2.4;function jd(e,t,n=!1){let i=null,r=Zx;for(let s of e){if(s.kind!=="door")continue;let[o,a]=Vn(s),l=Math.hypot(o-t.x,a-t.z),c=((t.x-o)*Math.sin(t.yaw)+(t.z-a)*Math.cos(t.yaw))/(l||1);l>r||n&&c<.55||(i=s,r=l)}return i}var XT={deck:0,wall:1.4,window:.45,doorway:2.55,rail:.6,roof:3.4,sign:1.4,fire:.2,door:1.1,glass:1.6,gable:3.05};function Kd(e,t,n=0){let i=null,r=.9;for(let s of e){if(!s.mine)continue;let[o,a]=["deck","roof","sign","fire"].includes(s.kind)?[s.x,s.z]:Vn(s),l=o-t.x,c=s.y+XT[s.kind]-((t.y??Y(t.x,t.z))+1.62),h=a-t.z,u=Math.hypot(l,c,h);if(u>7||u<.01)continue;let d=(-l*Math.sin(t.yaw)*Math.cos(n)+c*Math.sin(n)-h*Math.cos(t.yaw)*Math.cos(n))/u;d<=r||(r=d,i=s)}return i}function $x(e,t,n=[],i){let r=i?e.find(d=>d.kind==="door"&&d.id===i):jd(e,t);if(!r)return{error:"No door in reach"};let[s,o]=Vn(r),[a,l]=Ml[r.side];if(Math.hypot(s-t.x,o-t.z)>Zx+.8)return{error:"No door in reach"};let c={...r,open:0};if(r.open){if(du(c,t))return{error:"Step clear of the door first"};let d=n.find(f=>du(c,f));if(d)return{error:`${d.name||"Someone"} is in the doorway`}}let h=(t.x-s)*a+(t.z-o)*l>0,u=r.open?c:{...r,open:h?1:-1};return{list:e.map(d=>d===r?u:d),result:u.open?"Door open":"Door latched"}}function Qd(e){let t=[],n=xl(e);n&&t.push({x:n.x,z:n.z,w:.27,d:.27,bottom:n.y,top:n.y+.75});for(let i of e){if(!qx(i)&&(i.kind!=="door"||i.open))continue;let[r,s]=Vn(i);for(let[o,a]of i.kind==="doorway"?[[-1.1,.4],[1.1,.4]]:[[0,i.kind==="door"?.7:1.5]]){let l=i.side%2===0;t.push({x:r+(l?o:0),z:s+(l?0:o),w:l?a:.09,d:l?.09:a,bottom:i.y,top:i.y+(i.kind==="rail"?1:2.8)})}}return t}function du(e,t){return Qd([e]).some(n=>Math.abs(n.x-t.x)<n.w+.35&&Math.abs(n.z-t.z)<n.d+.35)}function qo(e,t,n,i=[]){let{x:r,z:s,kind:o,side:a}=t;if(!hr.includes(o)||!Number.isInteger(a)||!Ml[a]||!Number.isSafeInteger(r)||!Number.isSafeInteger(s)||r%3||s%3||Math.hypot(r-n.x,s-n.z)>5.2)return{error:"Choose a nearby grid square"};let l=Pn(e,r,s),c={x:r,z:s,kind:o,side:a,y:l?.y??Y(r,s)+.24},h=u=>({piece:c,error:u});if(e.length>=$d)return h("Building limit reached");if(n.swimming||n.airborne)return h("Stand on land or a deck");if(xl(e)&&Zd(c))return h("The radio stands here");if(o==="deck"){if(l)return h("Deck already here");if(e.some(x=>x.kind==="sign"&&bi(x,r,s)))return h("A signpost stands here");if(e.some(x=>x.kind==="fire"&&bi(x,r,s)))return h("There is a fire ring here");let u=[];for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++)u.push(Y(r+1.5*x,s+1.5*m));let d=Math.max(...u),f=Math.min(...u),p=Ml.map(([x,m])=>Pn(e,r+3*x,s+3*m)).filter(Boolean);if(c.y=p[0]?.y??d+.24,p.some(x=>Math.abs(x.y-c.y)>.001))return h("Adjacent decks are at different heights");if(!p.length&&f<.05)return h("Start on land, then extend over water");if(d>c.y-.04)return h("Ground rises above the deck");if(c.y-f>5)return h("Too high for the support posts");if(!Bo(r,s,0,1.5,1.5))return h("A tree is in the way");if([n,...i].some(x=>yl(c,x.tent)))return h("Leave room for the tent");if(br.some(([,x,m])=>Math.abs(x-r)<1.85&&Math.abs(m-s)<1.85))return h("Keep the trailhead clear");if(Sr(r,s).some(x=>Math.abs(x.x-r)<1.8&&Math.abs(x.z-s)<1.8))return h("Leave the supply flag clear")}else if(o==="fire"){if(c.y=Y(r,s),l)return h("Not on a wooden deck");if(e.some(u=>bi(u,r,s)))return h("Something stands here");if(c.y<.45)return h("Find dry ground");if(!Bo(r,s,0,1.3,1.3))return h("Too close to a tree");if(e.some(u=>u.kind==="fire"&&Math.hypot(u.x-r,u.z-s)<12))return h("Another fire is close by");if([n,...i].some(u=>yl(c,u.tent)))return h("Too close to a tent");if(Sr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.6))return h("Leave the supply flag clear");if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.9))return h("Move away from this spot")}else if(o==="sign"){if(e.some(u=>u.kind==="fire"&&bi(u,r,s)))return h("There is a fire ring here");if(e.some(u=>u.kind==="sign"&&bi(u,r,s)))return h("A signpost stands here");if(!l){if(c.y=Y(r,s),c.y<.35)return h("Find dry ground or a deck");if(!Bo(r,s,0,.8,.35))return h("A tree is in the way");if([n,...i].some(u=>yl(c,u.tent)))return h("Leave room for the tent");if(Sr(r,s).some(u=>Math.hypot(u.x-r,u.z-s)<1.2))return h("Leave the supply flag clear")}if([n,...i].some(u=>Math.hypot(u.x-r,u.z-s)<.5))return h("Move away from this spot")}else if(mu[o]||o==="gable"){let u=WT(e,c,n);if(!u)return{error:{door:"A door hangs in a doorway \xB7 Stand by an empty one",glass:"Glass goes in a window \xB7 Stand by an empty one",gable:"A gable closes the open end of a roof \xB7 Stand near one"}[o]};if(Object.assign(c,{x:u.x,z:u.z,side:u.side,y:u.y}),o==="door"&&(c.open=0,[n,...i].some(d=>du(c,d))))return h("Move away from this doorway")}else{if(!l)return h(`${o==="roof"?"A roof stands":"Walls stand"} on a deck \xB7 Press 1 and lay one here`);if(o==="roof"){if(e.some(u=>u.kind==="roof"&&bi(u,r,s)))return h("Roof already here")}else{let[u,d]=Vn(c);if(e.some(f=>qx(f)&&Vn(f)[0]===u&&Vn(f)[1]===d))return h("Edge occupied \xB7 R to rotate");if([n,...i].some(f=>du(c,f)))return h("Move away from this edge")}}return{piece:c}}function Jx(e,t,n,i,r){if(t.undo===!0||t.remove){if(!t.remove&&!t.undoId)return{error:"Say which piece: undo needs your undoId"};let a=t.remove?e.find(c=>c.id===t.remove&&c.owner===r):e.findLast(c=>c.owner===r);if(!a)return{error:t.remove?"Only the one who built it can take it down":"Nothing of yours to undo"};if(!t.remove&&a.id!==t.undoId)return{error:"Plans changed \xB7 check before undoing"};if(t.remove&&Math.hypot(a.x-n.x,a.z-n.z)>8.5)return{error:"Come closer to take it down"};if(a.kind==="roof"&&e.some(c=>c.kind==="gable"&&bi(c,a.x,a.z)))return{error:"A gable rests on this roof"};if(a.kind==="deck"&&e.some(c=>c!==a&&bi(c,a.x,a.z)))return{error:"Another piece depends on this deck"};let l=Object.values(mu).includes(a.kind)&&Yx(e,a);return l?{error:l.kind==="door"?"A door hangs here":"There is glass in this window"}:a.kind==="deck"&&i.some(c=>Math.abs(c.x-a.x)<1.5&&Math.abs(c.z-a.z)<1.5)?{error:"Someone is standing on this deck"}:{list:e.filter(c=>c!==a),result:(t.remove?"Took down the ":"Undid ")+a.kind}}let{piece:s,error:o}=qo(e,t,n,i);if(o)return{error:o};if(s.kind==="sign"){let a=Vx(t.text);if(!a)return{error:"A sign needs a few words"};let l=Array.from(a).length;if(l>Bx)return{error:`That is ${l} characters. A sign holds ${Bx}`};Object.assign(s,{text:a,maker:Vx(n.name).slice(0,24)||"Explorer",made:Date.now()})}return{list:[...e,{...s,owner:r,id:crypto.randomUUID?.()??crypto.getRandomValues(new Uint32Array(4)).join("-")}],result:pu[hr.indexOf(s.kind)]+" placed"}}function jx(e,t){return e.map(({owner:n,...i})=>({...i,mine:n===t}))}var yu=12,Mu=.2,qT=5.6,Ps=1.15,gu=1.75,YT=-.13,ZT=5.6,$T=1.8,tp=[[0,-1.15],[-.55,.1],[.55,.1]],Kx=[0,1.3],Yo=(e,[t,n])=>{let i=Math.sin(e.yaw),r=Math.cos(e.yaw);return{x:e.x+t*r-n*i,z:e.z-t*i-n*r}};function ep(e={}){return{next:e.next||1,list:(e.list||[]).map(t=>({...t,v:0,crew:[null,null,null]}))}}var Qx=e=>({next:e.next,list:e.list.map(({id:t,who:n,x:i,z:r,yaw:s})=>({id:t,who:n,x:i,z:r,yaw:s}))});var JT=[[0,0],[Ps,gu],[-Ps,gu],[Ps,-gu],[-Ps,-gu],[Ps,0],[-Ps,0]],xu=(e,t)=>JT.some(n=>{let i=Yo(e,n);return Y(i.x,i.z)>YT||!!Pn(t,i.x,i.z)}),ty=(e,t)=>e.list.some(n=>n.id!==t.id&&Math.hypot(n.x-t.x,n.z-t.z)<3.1);function np(e,t,n){for(let i=2.4;i<10;i+=.3){let r={x:t.x-Math.sin(t.yaw)*i,z:t.z-Math.cos(t.yaw)*i,yaw:t.yaw};if(!xu(r,n)&&!ty(e,r))return r}return null}var ey=(e,t)=>e.list.find(n=>n.crew.includes(t))||null;function ny(e,t,n,i,r){if(n.swimming||n.under||n.airborne)return{error:"Stand at the water\u2019s edge to build a raft"};let s=np(e,n,i);if(!s)return{error:"Face the water, close to the edge"};let o=e.list.find(l=>l.who===t);if(o?.crew.some(Boolean))return{error:"Someone is aboard your other raft"};if(!r(yu))return{error:`A raft takes ${yu} wood \xB7 Chop a fir or two`};e.list=e.list.filter(l=>l!==o);let a={id:"raft-"+e.next++,who:t,...s,v:0,crew:[null,null,null]};return e.list.push(a),{raft:a,result:"You lash the logs together and push her in \xB7 "+(o?"Your old raft is broken up":"Wade out and climb aboard")}}function ip(e,t){return e.list.map(n=>({r:n,d:Math.hypot(n.x-t.x,n.z-t.z)})).filter(({d:n})=>n<qT).sort((n,i)=>n.d-i.d)[0]?.r}function iy(e,t,n){if(ey(e,t))return{error:"You are already aboard"};let i=ip(e,n);if(!i)return{error:"No raft in reach"};if(n.under||n.airborne)return{error:"Find your feet first"};let r=i.crew.indexOf(null);return r<0?{error:"All three places are taken"}:(i.crew[r]=t,{raft:i,seat:r,result:r?"You climb aboard and sit back":"You take the paddle"})}function rp(e,t){for(let n=1.9;n<6;n+=.4)for(let i=0;i<16;i++){let r=e.yaw+(i%2?1:-1)*Math.ceil(i/2)*(Math.PI/8),s=e.x-Math.sin(r)*n,o=e.z-Math.cos(r)*n;if(Y(s,o)>-.3||Pn(t,s,o))return{x:s,z:o}}return null}function ry(e,t,n){let i=ey(e,t);if(!i)return{error:"You are not aboard a raft"};let r=i.crew.indexOf(t);if(i.crew[r]=null,!r){let a=i.crew.findIndex(Boolean);a>0&&([i.crew[0],i.crew[a]]=[i.crew[a],null])}let s=rp(i,n),o=!i.crew.some(Boolean);return o&&(i.v=0),{...s??Yo(i,[Ps+1,0]),raft:i,result:s?o?"You drop the anchor and step ashore":"You step ashore":"You slip over the side"}}function sy(e,t,n,i,r,s=null){let o=!1;for(let a=Math.min(i,1);a>1e-6;a-=.05){let l=Math.min(.05,a),c=t>0?ZT*t:$T*t,h=xu(e,r);e.v+=(c-e.v)*(1-Math.exp(-l*(t?.8:.45)));let u=e.yaw-n*l*(.55+.12*Math.abs(e.v)),d={...e,yaw:u};(h||!xu(d,r))&&(e.yaw=u);let f={...e,x:e.x-Math.sin(e.yaw)*e.v*l,z:e.z-Math.cos(e.yaw)*e.v*l};!h&&xu(f,r)||s&&ty(s,f)?(o||=Math.abs(e.v)>.8,e.v=0):Object.assign(e,{x:f.x,z:f.z})}return Math.abs(e.v)<.02&&(e.v=0),o}var ay=new Yt({vertexColors:!0,roughness:.95}),jT=[!0,!1].map(e=>new ke({color:e?8519641:16744549,transparent:!0,opacity:.5,depthWrite:!1})),Zo=(e,t)=>{let n=new vt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ae(i,3)),e},sp=(e,t,n)=>Zo(new te(e,e*1.06,t,9),n);function KT(){let e=[];for(let t=0;t<7;t++){let n=.15+.012*(t*5%3),i=3.6+.16*Math.sin(t*2.3);e.push(sp(n,i,[8017723,7162931,8610111][t%3]).rotateX(Math.PI/2).translate((t-3)*.325,.07,.05*Math.sin(t*1.7)));for(let r of[-1,1])e.push(Zo(new te(n*.96,n*.96,.02,9),13215083).rotateX(Math.PI/2).translate((t-3)*.325,.07,.05*Math.sin(t*1.7)+r*i/2))}for(let t of[-1.35,.55,1.45]){e.push(sp(.055,2.35,9268040).rotateZ(Math.PI/2).translate(0,.27,t));for(let n=0;n<7;n++)e.push(Zo(new Io(.085,.018,5,9),14272410).rotateY(Math.PI/2).translate((n-3)*.325,.25,t))}for(let t=0;t<3;t++)e.push(Zo(new Io(.17-.015*t,.026,6,14),14272410).rotateX(Math.PI/2).translate(.82,.27+.045*t,1.05));return e.push(Zo(new gs(.15,0),7829103).scale(1.1,.8,1).translate(-.85,.32,1.08)),sn(e.map(t=>t.index?t.toNonIndexed():t).map(t=>(t.deleteAttribute("uv"),t)))}function QT(){let e=sn([sp(.026,1.75,11897432),Zo(new Ve(.17,.5,.03),13081186).translate(0,-1.05,0)].map(t=>t.toNonIndexed()).map(t=>(t.deleteAttribute("uv"),t)));return new gt(e,ay)}var tA=null;function oy(e=null){let t=new Mt,n=new gt(tA??=KT(),e===null?ay:jT[e?0:1]);return n.layers.set(1),t.add(n),e!==null||(t.oar=QT(),t.oar.layers.set(1),t.add(t.oar)),t}function ly(e,t,{profile:n,pieces:i,post:r,pay:s,toast:o,splash:a=()=>{}}){let l="farwater.rafts.1:"+n,c=pn(9),h=Ho(e),u=new Map,d=()=>p?"me":t.id,f=ep(),p=!1,x=[],m=null,g=null,M=null,v=0,y=0,T=!1,S=0,b=null,C=()=>{try{localStorage.setItem(l,JSON.stringify(Qx(f)))}catch{}},w=P=>m?.id===P?m:x.find(N=>N.id===P);function _(){let P=f.list.find(D=>D.crew.includes(d())),N=P?P.crew.indexOf(d()):-1;if(!P)return g=null,m=null,void(t.afloat=null);g?.id!==P.id&&(b=null),g={id:P.id,seat:N},t.afloat=P.id,N?m=null:m?.id!==P.id?m={...w(P.id)||P,crew:P.crew}:m.crew=P.crew}function A(P,N){t.sit=null,Object.assign(t,{x:P,z:N})}async function R(P){if(!T){if(p){m&&Object.assign(f.list.find(D=>D.id===m.id),{x:m.x,z:m.z,yaw:m.yaw,v:m.v});let N=P==="launch"?ny(f,"me",t,i(),s):P==="board"?iy(f,"me",t):ry(f,"me",i());return P==="leave"&&!N.error&&A(N.x,N.z),_(),N.error||C(),o(N.error||N.result,3)}T=!0;try{let N=await r({what:P,raft:m&&{id:m.id,x:m.x,z:m.z,yaw:m.yaw,v:m.v}});f.list=N.rafts,P==="leave"&&Number.isFinite(N.x)&&A(N.x,N.z),_(),o(N.result,3)}catch{o("Check the room connection and try again",2)}finally{T=!1}}}return{start(P){if(p=!P,!!p)try{f=ep(JSON.parse(localStorage.getItem(l))||{})}catch{}},update(P,N=performance.now()){p||!P||(T||(f.list=P,_()),c.feed(P.map(D=>({...D,y:0})),N))},act:R,get helm(){return m&&!p?{id:m.id,x:m.x,z:m.z,yaw:m.yaw,v:m.v}:void 0},get riding(){return g},near:()=>g?null:ip({list:x},t),full:P=>P.crew.every(Boolean),ride(P,{f:N=0,a:D=0}={}){if(!g)return null;if(m){let B=m.yaw;sy(m,N,D,P,i(),{list:f.list})&&a("bump"),t.yaw+=m.yaw-B,v=N||D?v+P*4.4:0,p&&Object.assign(f.list.find(X=>X.id===m.id),{x:m.x,z:m.z,yaw:m.yaw,v:m.v})}let U=w(g.id);if(!U)return Mu;!m&&b!==null&&(t.yaw+=Math.atan2(Math.sin(U.yaw-b),Math.cos(U.yaw-b))),b=U.yaw;let L=Yo(U,tp[g.seat]);return Object.assign(t,{x:L.x,z:L.z,sit:U.yaw}),Mu},place(P,N){let D=w(P);return D&&{...Yo(D,N==="bow"?Kx:tp[N]??[0,0]),y:Mu,yaw:D.yaw}},seatOf(P){for(let N of x){let D=N.crew.indexOf(P);if(D>=0)return{id:N.id,seat:D}}return null},preview(P){if(M&&(e.remove(M),M=null),!P)return null;let N=np(f,t,i());return N&&(M=oy(!0),M.position.set(N.x,.02,N.z),M.rotation.y=N.yaw,e.add(M)),N},draw(P,N){x=p?f.list:c.list(),m&&(x=[...x.filter(L=>L.id!==m.id),m]);let D=new Set,U=!1;for(let L of x){D.add(L.id);let B=u.get(L.id);B||(B=oy(),e.add(B),u.set(L.id,B));let X=Math.hypot(L.x-t.x,L.z-t.z);B.visible=X<420,U||=X<120,B.position.set(L.x,-.02+.022*Math.sin(N*1.3+L.x),L.z),B.rotation.set(.012*Math.sin(N*.9+L.z),L.yaw,.016*Math.sin(N*1.1+L.x));let G=L===m?v:Math.abs(L.v)>.5&&L.crew[0]?N*4.4:0,j=Math.floor(G/(Math.PI*2))%2?-1:1;L.crew[0]&&G?(B.oar.position.set(j*.75,.95+.12*Math.cos(G),.75-.35*Math.sin(G)),B.oar.rotation.set(.55*Math.sin(G),0,j*.42)):(B.oar.position.set(.95,.3,0),B.oar.rotation.set(Math.PI/2,0,0))}for(let[L,B]of u)D.has(L)||(e.remove(B),B.oar.geometry.dispose(),u.delete(L));if((y-=P)<0){y=.55;for(let L of x)if(Math.abs(L.v)>1.2&&Math.hypot(L.x-t.x,L.z-t.z)<90)for(let B of[-.9,.9])h.add(...Object.values(Yo(L,[B,-1.7])),1.5,2.2)}h.draw(P),S=U?Math.floor(N*(x.some(L=>L.v)?12:3))+":"+x.length:x.length},keep:()=>p&&C(),get stamp(){return S}}}var cy=9.8,$o=11,eA=24,nA=7.4,iA=.78,rA=10.5,sA=e=>.5*(e/$o)**3+.5*($o/e),Gi=e=>!!e.wing?.up;function uy(e){if(e.wing){let t=e.wing.up;return e.wing=null,t&&Object.assign(e,{airborne:!0,vy:Math.min(0,e.rise??0)}),t?"You fold the wing \xB7 Unfold it again before you land!":"You fold the wing into your pack"}return e.swimming||e.under||e.afloat?"Get somewhere high and dry first":(e.sit=null,e.wing={up:!1,v:0,bank:0,head:e.yaw},e.airborne?"The wing snaps open!":"The wing is open \xB7 Run off somewhere high, and jump")}function fy(e,t,n=0){return!e.wing||e.wing.up||!e.airborne||e.vy>0||e.y-t<.5?!1:(Object.assign(e.wing,{up:!0,head:e.yaw,bank:0,v:wt(Math.max(n,6.5,-e.vy*.85),6.5,30)}),!0)}function dy(e,{nose:t=0,lean:n=0},i,r,s=()=>!1){let o=e.wing;for(let a=Math.min(i,1);a>1e-6;a-=.04){let l=Math.min(.04,a),c=t>0?$o+(eA-$o)*t:$o+($o-nA)*t,h=o.v;o.bank+=(iA*n-o.bank)*(1-Math.exp(-l*2.4)),o.v=Math.max(5.5,o.v+(c-o.v)*(1-Math.exp(-l*(t<0?.9:.6))));let u=(h*h-o.v*o.v)/(2*cy),d=sA(o.v)/Math.cos(o.bank)**1.5*l;o.head-=cy*Math.tan(o.bank)/o.v*l;let f=u-d,p=Math.sqrt(Math.max(0,(o.v*l)**2-f*f)),x=e.x-Math.sin(o.head)*p,m=e.z-Math.cos(o.head)*p,g=r(x,m);if(e.rise=f/l,s(e,x,m))return hy(e,"tree");if(e.x=x,e.z=m,e.y+=f,e.y<=Math.max(g,-1.31))return e.y=Math.max(g,-1.31),hy(e,g<-1.31?"water":"land")}return e.airborne=!0,e.vy=0,null}function hy(e,t){let{v:n}=e.wing,i=Math.max(0,-(e.rise||0)),r=t==="water"?0:t==="tree"?10+n:Math.max(0,(n-rA)*3.2)+Math.max(0,(i-2.5)*6);return e.wing=t==="land"?{up:!1,v:0,bank:0,head:e.wing.head}:null,e.rise=0,e.vy=0,e.airborne=t==="tree",{how:t,pain:Math.min(70,r),says:t==="water"?"You splash down \xB7 The wing folds away":t==="tree"?"Into the branches!":r>25?"That was a crash. Pull up (S) just before you land":r>0?"A hard landing \xB7 Pull up (S) just before you touch":"Down on your feet, light as a feather"}}var oA=new Yt({vertexColors:!0,roughness:.8,side:Ie}),aA=new Yt({color:5065285,roughness:.5,metalness:.4}),py=[14836267,15983549,2068362,15983549,14836267,15774012];function lA(){let e=[],t=[],n=new vt,i=12,r=(o,a,l)=>{let c=[0,.16,-2],h=[4.5*o,.05,1.35],u=[0,.16,.95],d=c.map((p,x)=>p+(h[x]-p)*a),f=u.map((p,x)=>p+(h[x]-p)*a);return d.map((p,x)=>p+(f[x]-p)*l+(x===1?.42*Math.sin(Math.PI*a)*Math.sin(Math.PI*Math.min(1,l*.8+.1)):0))};for(let o of[-1,1])for(let a=0;a<i;a++)for(let l=0;l<4;l++){n.set(py[Math.floor(a/i*py.length)]);let[c,h,u,d]=[[a,l],[a+1,l],[a+1,l+1],[a,l+1]].map(([f,p])=>r(o,f/i,p/4));for(let f of[c,h,u,c,u,d])e.push(...f),t.push(n.r,n.g,n.b)}let s=new re;return s.setAttribute("position",new ae(new Float32Array(e),3)),s.setAttribute("color",new ae(new Float32Array(t),3)),s.computeVertexNormals(),s}function zs(e,t,n=.028){let i=new F(...e),r=new F(...t).sub(i);return new te(n,n,r.length(),6).applyQuaternion(new wn().setFromUnitVectors(new F(0,1,0),r.clone().normalize())).translate(...i.add(r.multiplyScalar(.5)).toArray())}var my,gy;function cA(){my??=lA(),gy??=sn([zs([0,.14,-2.02],[4.5,.03,1.36]),zs([0,.14,-2.02],[-4.5,.03,1.36]),zs([0,.12,-2.02],[0,.12,1.1]),zs([-2.1,.08,-.42],[2.1,.08,-.42]),zs([0,.1,-.5],[.72,-1.25,-.62],.02),zs([0,.1,-.5],[-.72,-1.25,-.62],.02),zs([-.72,-1.25,-.62],[.72,-1.25,-.62],.022)]);let e=new Mt;for(let[t,n]of[[my,oA],[gy,aA]]){let i=new gt(t,n);i.layers.set(1),e.add(i)}return e.rotation.order="YXZ",e}function vu(e,t,n,i){if(!n){t.sail&&e.remove(t.sail),t.sail=null;return}t.sail||e.add(t.sail=cA());let r=t.sail;if(n.up){let s=1.95*Math.sin(n.bank);r.position.set(i.x+Math.cos(n.head)*s,i.y+1.95*Math.cos(n.bank),i.z-Math.sin(n.head)*s)}else r.position.set(i.x,i.y+2.15,i.z);r.rotation.set(n.up?-.05-.012*(n.v-11):.12,n.up?n.head:i.yaw,n.up?-n.bank:0)}function xy(e){let t=e.sampleRate*3,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0),r=e.createBufferSource(),s=e.createBiquadFilter(),o=e.createGain(),a=0;for(let l=0;l<t;l++)i[l]=a=a*.86+(Math.random()*2-1)*.3;for(let l=0;l<4e3;l++)i[l]=i[l]*(l/4e3)+i[t-4e3+l]*(1-l/4e3);return r.buffer=n,r.loop=!0,r.loopEnd=(t-4e3)/e.sampleRate,s.type="bandpass",s.Q.value=.6,o.gain.value=0,r.connect(s).connect(o).connect(e.destination),r.start(),(l,c)=>{let h=e.currentTime;s.frequency.setTargetAtTime(260+l*42,h,.15),o.gain.setTargetAtTime(c*Math.min(1,(l/24)**2)*.55,h,.15)}}var hA=[.24,.17,.1];function uA(e){let t=[],n=[],i=[],r=0;for(let s=1;s<e.length;s++){let o=e[s-1],a=e[s],l=Math.hypot(a.x-o.x,a.z-o.z),c=Math.max(1,Math.ceil(l/.8)),h=(a.z-o.z)/(l||1),u=-(a.x-o.x)/(l||1);for(let d=s===1?0:1;d<=c;d++){let f=o.x+(a.x-o.x)*d/c,p=o.z+(a.z-o.z)*d/c,x=Math.min(1,Math.min(r,400)/14),m=(.6+.35*Ge(f*.21,p*.21))*x,g=.22+.1*Ge(f*.6+9,p*.6);r+=l/c;for(let[v,y]of[[-g*2.1,0],[0,m],[g*2.1,0]]){let T=f+h*v,S=p+u*v;t.push(T,Y(T,S)+.06,S),n.push(...hA,y)}let M=t.length/3/3-1;if(M){let v=(M-1)*3;for(let y of[0,1])i.push(v+y,v+y+1,v+y+3,v+y+1,v+y+4,v+y+3)}}}return[t,n,i]}function fA({x:e,z:t},n){let i=[e,Y(e,t)+.04,t],r=[.42,.37,.2,.5],s=[],o=18;for(let a=0;a<o;a++){let l=a/o*Math.PI*2,c=n*(.85+.25*Ge(e+Math.cos(l)*2,t+Math.sin(l)*2)),h=e+Math.cos(l)*c*1.35,u=t+Math.sin(l)*c;i.push(h,Y(h,u)+.04,u),r.push(.42,.37,.2,0),s.push(0,1+(a+1)%o,1+a)}return[i,r,s]}function yy(e){let t=new Yt({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8,side:Ie}),n=([i,r,s])=>{let o=new re;o.setAttribute("position",new Ut(i,3)),o.setAttribute("color",new Ut(r,4)),o.setIndex(s),o.computeVertexNormals();let a=new gt(o,t);a.layers.set(1),e.add(a)};for(let i of uu())n(uA(i));for(let i of Vo)for(let[r,s]of["doe","doe","buck","doe","fawn"].entries())n(fA(pl(i,{id:r,kind:s}),s==="fawn"?.42:.68))}var Ds=.25,ap=[{x:13,z:15},{x:-9,z:78},{x:16,z:110}],dA=[[-6.5,-3.7],[8.6,-3.7],[1.9,12.6],[-13.5,129],[-9.9,143.5]],pA,mA=()=>pA||=dA.map(([e,t])=>on(e,t,1.5)).filter(Boolean);function My(e,t,n){return e==="squirrel"?t>=6&&t<18.5:t>=5&&t<9.5||t>=16&&t<21.5?!0:n%2===0}var vy=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,en=(e,t,n)=>t+(n-t)*vy(e);function _y({hour:e=12,seed:t=412}={}){let n={seed:t,left:0,walls:[],seen:new Map,hour:e,snacks:[],tossed:0,fires:[],others:[]};return n.animals=[...ap.flatMap((i,r)=>[0,1].map(s=>({kind:"rabbit",home:i,n:s,id:`rabbit-${r}-${s}`}))),...mA().map((i,r)=>({kind:"squirrel",home:i,n:r,id:"squirrel-"+r}))],gA(n,e)}function gA(e,t){e.hour=t;for(let n of e.animals)Object.assign(n,{...by(e,n)||n.home,yaw:en(e,0,6),pace:0,up:0,mood:"feeding",goal:null,wait:en(e,0,8),heed:0,fear:null,after:null,treat:0}),n.hidden=!My(n.kind,t,n.n),n.hidden&&wy(n),n.y=Y(n.x,n.z);return e}var wy=e=>Object.assign(e,{x:e.home.x,z:e.home.z,pace:0,up:0,goal:null});function by(e,t){let[n,i]=t.kind==="rabbit"?[1.5,8]:[1.4,6];for(let r=0;r<8;r++){let s=en(e,0,Math.PI*2),o=en(e,n,i),a=t.home.x+Math.sin(s)*o,l=t.home.z+Math.cos(s)*o;if(Cs(a,l)&&!on(a,l,.5))return{x:a,z:l}}return null}var xA=300,yA=12;function Sy(e,t){if(t.under||t.swimming||t.airborne)return"Find your feet first";if(e.snacks.length>=yA)return"There are plenty on the ground already";let n=en(e,2.2,3),i=en(e,-.2,.2);for(let r of[0,.6,-.6,1.2,-1.2,1.9,-1.9,2.6,-2.6,Math.PI]){let s=t.yaw+i+r,o=t.x-Math.sin(s)*n,a=t.z-Math.cos(s)*n;if(!(Y(o,a)<.3||on(o,a,.35)||e.fires.some(l=>Math.hypot(l.x-o,l.z-a)<1.5)))return e.snacks.push({id:"snack-"+ ++e.tossed,x:o,z:a,left:xA}),"You toss a marshmallow. Now keep still"}return"It would only float away. Find some dry ground"}function MA(e,t,n){let i=null;for(let r of e.snacks){let s=Math.hypot(r.x-t.x,r.z-t.z);s>13||i&&s>=i.d||n.some(o=>o.pace>.5&&Math.hypot(o.x-r.x,o.z-r.z)<9)||e.animals.some(o=>o!==t&&o.after===r.id)||(i={s:r,d:s})}return i?.s??null}function vA(e,t){let n=null;for(let i of t){let r=Math.hypot(i.x-e.x,i.z-e.z);if(r>26)continue;let s=e.kind==="rabbit",o=e.after&&i.pace<.5?.9:i.dog?i.pace>.4?7.5:3:((s?4.4:3.2)+1.05*Math.min(9,i.pace))*i.ease,a=r-o;(!n||a<n.margin)&&(n={...i,d:r,margin:a})}return n}function op(e,t,n,i,r){let s=n.x-t.x,o=n.z-t.z,a=Math.hypot(s,o);if(a<.05)return a;let l=Math.min(a,i*r),c=t.x,h=t.z;return Tn(t,s/a*l,o/a*l,e.walls),t.yaw=Math.atan2(-s,-o),t.pace=Math.hypot(t.x-c,t.z-h)/r,Math.hypot(n.x-t.x,n.z-t.z)}function _A(e,t,n){for(let i of e.animals){i.pace=0;let r=My(i.kind,e.hour,i.n),s=vA(i,t);if(i.hidden){if((i.wait-=n)<0&&r&&!(s&&s.margin<3)&&(Object.assign(i,{hidden:!1,mood:"watchful",heed:4,wait:0}),i.kind==="squirrel")){let u=en(e,0,Math.PI*2);Object.assign(i,{x:i.home.x+Math.sin(u)*(i.home.radius+.05),z:i.home.z+Math.cos(u)*(i.home.radius+.05),yaw:u,up:5,mood:"coming down",den:i.home}),i.y=Y(i.home.x,i.home.z)+i.up}continue}if(i.kind==="squirrel"&&i.up>0){bA(e,i,s,n);continue}if(i.mood!=="bolting"&&(s&&s.margin<0||!r)&&(i.fear=s&&s.margin<0?s.id:null,i.mood=i.fear?"bolting":"going home",i.goal=i.after=null,i.den=i.fear&&i.kind==="squirrel"?wA(i,s):i.home),i.mood==="bolting"||i.mood==="going home"){let u=i.mood==="bolting"?i.kind==="rabbit"?8.5:7:1.4,d=i.den.radius??0;i.zig=((i.zig||0)+n*7)%(Math.PI*2);let f=Math.hypot(i.den.x-i.x,i.den.z-i.z),p=i.kind==="rabbit"&&i.fear&&f>2.5?Math.sin(i.zig)*1.1:0,x=(i.den.x-i.x)/(f||1),m=(i.den.z-i.z)/(f||1),g=i.fear&&s&&s.d<4.5&&f>1?(4.5-s.d)*1.6:0,M=Math.sign((s?.x-i.x)*m-(s?.z-i.z)*x)||1,v=g&&(s.x-i.x)*x+(s.z-i.z)*m>0?g:0,y={x:i.den.x+m*p,z:i.den.z-x*p};v&&Object.assign(y,{x:i.x+x*1.5-m*M*v,z:i.z+m*1.5+x*M*v}),op(e,i,y,u,n);let T=Math.hypot(i.den.x-i.x,i.den.z-i.z);if(i.y=Y(i.x,i.z),i.long=(i.long||0)+n,T-d<.55||i.long>15){if(i.long=0,i.kind==="squirrel"){let S=Math.atan2(i.x-i.den.x,i.z-i.den.z);i.x=i.den.x+Math.sin(S)*(d+.05),i.z=i.den.z+Math.cos(S)*(d+.05),i.yaw=S,i.up=.1,i.top=i.fear||i.treat>0?en(e,1.9,2.8):6,i.wait=en(e,12,26),i.mood="climbing"}else wy(i),i.hidden=!0,i.wait=i.fear?en(e,45,110):en(e,20,60);i.kind==="rabbit"&&(i.fear=null)}continue}let o=MA(e,i,t);if(i.after=o?.id??null,o){let u=Math.hypot(o.x-i.x,o.z-i.z);if(i.nerve=(i.nerve??0)-n,u<.3){if(e.snacks=e.snacks.filter(d=>d!==o),i.after=i.goal=null,i.treat=en(e,9,16),i.kind==="squirrel"){i.mood="going home",i.den=i.home;continue}}else if(i.nerve>0){i.mood="creeping",op(e,i,o,1.7,n),i.y=Y(i.x,i.z);continue}else{i.mood="wondering",s&&(i.yaw=Math.atan2(i.x-s.x,i.z-s.z)),i.nerve<-en(e,.5,s&&s.d<4?3:1.6)&&(i.nerve=en(e,.4,.9));continue}}if(i.treat>0){i.treat-=n,i.mood="eating";continue}if(s&&s.margin<6&&i.heed>-5){if(i.heed-=n,i.heed>0){i.mood="watchful",i.yaw=Math.atan2(i.x-s.x,i.z-s.z);continue}}else(!s||s.margin>=6)&&(i.heed=Math.min(6,i.heed+n));if(i.goal){i.mood="feeding";let u=op(e,i,i.goal,i.kind==="rabbit"?1.5:2.2,n);i.y=Y(i.x,i.z),(u<.2||(i.goal.time-=n)<0)&&(i.goal=null);continue}if((i.wait-=n)>0||(i.wait=en(e,2.5,9),i.mood=vy(e)<.18?"washing":"feeding",i.mood==="washing"))continue;let a=by(e,i);if(!a)continue;let l=a.x-i.x,c=a.z-i.z,h=Math.min(1,en(e,.8,2.4)/(Math.hypot(l,c)||1));i.goal={x:i.x+l*h,z:i.z+c*h,time:4}}}function wA(e,t){let n=e.home,i=1/0;for(let r of hu(e.x,e.z,9)){if(r.radius<.12||r.y<0)continue;let s=Math.hypot(r.x-e.x,r.z-e.z),o=Math.hypot(r.x-t.x,r.z-t.z),a=s+Math.max(0,s+2.5-o)*4-(Math.hypot(r.x-e.home.x,r.z-e.home.z)<.01?2:0);a<i&&(i=a,n=r)}return n}function bA(e,t,n,i){let r=Y(t.den.x,t.den.z);if(t.mood==="climbing"){if(t.up=Math.min(t.top,t.up+2.4*i),t.pace=2.4,t.up>=t.top){if(t.pace=0,t.treat>0)return t.mood="eating";if(!t.fear)return Object.assign(t,{hidden:!0,wait:en(e,20,60)},{x:t.home.x,z:t.home.z,up:0});t.mood="scolding"}}else if(t.mood==="eating")(t.treat-=i)<=0&&(t.mood="coming down");else if(t.mood==="scolding")(t.wait-=i)<0&&!(n&&n.margin<2)?t.mood="coming down":n&&(t.fear=n.id);else if(n&&n.margin<0)t.mood="climbing",t.wait=en(e,8,16);else if(t.up-=1.1*i,t.pace=1.1,t.up<=0){let s=Math.atan2(t.x-t.den.x,t.z-t.den.z),o=t.den.radius+.4;Object.assign(t,{up:0,x:t.den.x+Math.sin(s)*o,z:t.den.z+Math.cos(s)*o,mood:"feeding",fear:null,wait:1,heed:3})}t.y=ge(Y(t.x,t.z),r,wt(t.up))+t.up}function Ty(e,t,n,i,r=e.hour){for(e.hour=r,e.left=Math.min(10,e.left+Math.max(0,i));e.left>=Ds;){let s=new Set,o=[];for(let a of t){s.add(a.id);let l=e.seen.get(a.id);l||e.seen.set(a.id,l={x:a.x,z:a.z,pace:0,rest:0});let c=Math.hypot(a.x-l.x,a.z-l.z);l.pace=c>40?0:l.pace+(c/Ds-l.pace)*(1-Math.exp(-Ds/1.2)),l.x=a.x,l.z=a.z,l.rest=a.seated&&l.pace<.6?l.rest+Ds:0,a.under||o.push({id:a.id,x:a.x,z:a.z,pace:l.pace,ease:ge(1,.4,wt(l.rest/300))})}for(let a of e.seen.keys())s.has(a)||e.seen.delete(a);for(let a of n)o.push({id:a.id,x:a.x,z:a.z,pace:a.pace,ease:1,dog:!0});e.others=o,e.snacks=e.snacks.filter(a=>(a.left-=Ds)>0),_A(e,o,Ds),e.left-=Ds}}var _u=e=>e.animals.filter(t=>!t.hidden).map(({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,treat:h})=>({id:t,kind:n,x:i,z:r,y:s,yaw:o,pace:a,mood:l,up:c,...h>0&&{treat:!0}})),Ay=e=>e.snacks.map(({id:t,x:n,z:i})=>({id:t,x:n,z:i}));var SA=new Yt({vertexColors:!0,roughness:.95});function TA(e,t){let n=new vt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ae(i,3)),e}var de=(e,t,n,i,r,s,o)=>TA(new Ye(1,12,9),e).scale(r,s,o).translate(t,n,i);function ks(e,t){let n=new gt(sn(t),SA);n.layers.set(1),e.add(n)}var Ls=(e,t,n,i)=>{let r=new Mt;return r.position.set(t,n,i),e.add(r),r},Wr=9206370,AA=7168594,lp=15854816,Jo=1906452,Xr=10112806,wu=15325629;function EA(){let e=new Mt,t=Ls(e,0,.05,.07);ks(t,[de(Wr,0,.06,0,.075,.08,.095),de(Wr,0,.055,-.1,.06,.064,.085),de(lp,0,.02,-.06,.05,.036,.1),de(AA,0,.105,-.02,.05,.036,.1),de(lp,0,.075,.1,.034,.034,.03),de(Wr,-.05,-.028,-.03,.022,.02,.07),de(Wr,.05,-.028,-.03,.022,.02,.07)]);let n=Ls(t,0,0,-.15);ks(n,[de(Wr,-.027,-.02,0,.014,.036,.016),de(Wr,.027,-.02,0,.014,.036,.016)]);let i=Ls(t,0,.1,-.17);i.name="head",ks(i,[de(Wr,0,.012,-.01,.044,.046,.058),de(lp,0,-.012,-.045,.026,.02,.024),de(Jo,0,.002,-.069,.007,.006,.005),de(Jo,-.038,.022,-.022,.009,.011,.011),de(Jo,.038,.022,-.022,.009,.011,.011)]);let r=Ls(i,0,.045,.015);ks(r,[-1,1].flatMap(l=>[de(Wr,l*.02,.055,0,.014,.062,.009),de(13213836,l*.02,.055,-.006,.008,.046,.006)])),e.scale.setScalar(1.25);let s=0,o=0,a=0;return e.pose=(l,c,h)=>{let u=l.mood==="bolting",d=1-Math.exp(-c*9);s+=c*(l.pace>.2?u?17:11:0);let f=l.pace>.2?Math.abs(Math.sin(s/2)):0;o+=((["watchful","washing","wondering","eating"].includes(l.mood)?.95:0)-o)*d,a+=((u?1.25:l.mood==="watchful"?-.1:.45)-a)*d,t.position.y=.05+f*(u?.15:.07),t.rotation.x=o+(f?.3*Math.cos(s/2):0),i.rotation.x=-o*.85+(l.mood==="feeding"&&!l.pace?-.45+.05*Math.sin(h*13):0)+(l.mood==="washing"?-.35+.16*Math.sin(h*11):0),r.rotation.x=a+(l.mood==="watchful"?.08*Math.sin(h*2.1):0),n.position.y=l.mood==="washing"?.06+.02*Math.sin(h*11):0},e}function CA(){let e=new Mt,t=Ls(e,0,.035,.04);ks(t,[de(Xr,0,.035,0,.042,.046,.065),de(Xr,0,.035,-.07,.034,.036,.055),de(wu,0,.012,-.04,.027,.022,.07),...[-1,1].flatMap(a=>[de(Xr,a*.034,0,.01,.014,.022,.03),de(Xr,a*.026,-.008,-.09,.009,.024,.011)])]);let n=Ls(t,0,.066,-.115);n.name="head",ks(n,[de(Xr,0,0,-.005,.028,.027,.036),de(wu,0,-.012,-.026,.015,.012,.015),de(Jo,0,-.004,-.041,.005,.004,.004),de(wu,-.022,.008,-.016,.009,.011,.011),de(wu,.022,.008,-.016,.009,.011,.011),de(Jo,-.026,.008,-.018,.007,.008,.008),de(Jo,.026,.008,-.018,.007,.008,.008),de(Xr,-.017,.032,.008,.007,.015,.006),de(Xr,.017,.032,.008,.007,.015,.006)]);let i=Ls(t,0,.04,.06);ks(i,Array.from({length:18},(a,l)=>{let c=l/17;return de(c>.8?12085306:c>.5?10902062:Xr,0,.03+.17*c,.03+.055*Math.sin(c*3.6),.02+.018*Math.sin(c*2.9),.03,.022+.014*Math.sin(c*2.9))})),e.scale.setScalar(1.45);let r=0,s=0,o=0;return e.pose=(a,l,c)=>{let h=1-Math.exp(-l*9),u=a.up>0;r+=l*(a.pace>.2?19:0);let d=a.pace>.2&&!u?Math.abs(Math.sin(r/2)):0;o+=((u?a.mood==="coming down"?-Math.PI/2:Math.PI/2:0)-o)*h,s+=((!u&&["watchful","washing","wondering"].includes(a.mood)?1.05:0)-s)*h,e.rotation.x=0,t.position.y=.035+d*.05,t.rotation.x=o+s+(d?.35*Math.cos(r/2):0),n.rotation.x=-s*.9+(a.mood==="feeding"&&!a.pace?-.4+.06*Math.sin(c*15):0)+(a.mood==="scolding"?.35:0)+(a.mood==="eating"?.25+.09*Math.sin(c*18):0),n.rotation.y=a.mood==="scolding"?.9*Math.sin(c*.9):0;let f=a.mood==="scolding"?Math.max(0,Math.sin(c*9))**3*(Math.sin(c*1.3)>-.5?1:0):0;i.rotation.x=(u?1.15:a.pace>.2?1.1:.05)-.75*f+.04*Math.sin(c*2)},e}function RA({x:e,z:t}){let n=new Mt,i=new gt(new ar(.15,18),new ke({color:854278}));i.rotation.x=-Math.PI/2+.35,i.scale.y=.75,i.position.set(0,.1,0);let r=new Yt({color:5980976,roughness:1});for(let[s,o,a,l,c]of[[0,-.17,.27,.13,.13],[-.18,-.03,.1,.085,.17],[.18,-.03,.1,.085,.17],[.05,.27,.25,.035,.16]]){let h=new gt(new Ye(1,10,8),r);h.position.set(s,.02,o),h.scale.set(a,l,c),n.add(h)}return n.add(i),n.position.set(e,Y(e,t),t),n.traverse(s=>s.layers.set(1)),n}var IA=new te(.026,.028,.042,12),PA=new Yt({color:16774894,roughness:1});function Ey(){let e=new gt(IA,PA);return e.layers.set(1),e}function Cy(e,t,n,i){let r=new Map,s=new Map,o=pn(),a=[],l=null,c=[],h=()=>[],u=0,d=null,f=()=>1;for(let p of ap)e.add(RA(p));return{start(p){p||(l=_y({hour:i()}))},update(p,x,m=performance.now()){p&&o.feed(p,m),x&&(a=x)},get solo(){return l},others:()=>l?.others??[],mind:p=>h=p,toss:()=>Sy(l,t),listen(p,x){d??=oc(p),f=x},get stamp(){return u},draw(p,x){l&&(l.walls=n(),Ty(l,[{id:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],h(),p,i()),o.feed(_u(l),performance.now()-l.left*1e3),a=Ay(l));let m=new Set;c=o.list();let g=!1;for(let v of c){m.add(v.id);let y=r.get(v.id);y||(y=v.kind==="rabbit"?EA():CA(),y.position.set(v.x,v.y,v.z),y.rotation.y=v.yaw,r.set(v.id,y),e.add(y)),y.position.set(v.x,v.up>0?v.y:Y(v.x,v.z),v.z);let T=Math.atan2(Math.sin(v.yaw-y.rotation.y),Math.cos(v.yaw-y.rotation.y));y.rotation.y+=wt(T,-1.5,1.5)*(1-Math.exp(-p*10));let S=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=S<75,g||=S<40,y.visible&&y.pose(v,p,x),y.held||(y.held=Ey(),y.held.scale.setScalar(.7),y.held.rotation.z=Math.PI/2,y.held.position.set(0,v.kind==="rabbit"?-.035:-.03,v.kind==="rabbit"?-.075:-.05),y.children[0].children.find(b=>b.name==="head").add(y.held)),y.held.visible=!!v.treat}let M=new Set(a.map(v=>v.id));for(let v of a){let y=s.get(v.id);y||(s.set(v.id,y=Ey()),y.rotation.y=v.x*7,y.rotation.z=v.z%2>1?Math.PI/2:0,y.fall=1,e.add(y)),y.fall=Math.max(0,y.fall-p*2.4);let T=1-y.fall;y.position.set(v.x,Y(v.x,v.z)+.03+(T<.6?1.1*(1-(T/.6)**2):.12*Math.sin((T-.6)/.4*Math.PI)),v.z)}for(let[v,y]of s)M.has(v)||(e.remove(y),s.delete(v));for(let[v,y]of r)m.has(v)||(e.remove(y),y.traverse(T=>T.geometry?.dispose()),r.delete(v));if(d){let[v]=c.filter(T=>T.mood==="scolding").sort((T,S)=>Math.hypot(T.x-t.x,T.z-t.z)-Math.hypot(S.x-t.x,S.z-t.z)),y=v&&Math.hypot(v.x-t.x,v.z-t.z)<45;eo(d,t,y?v:null,.5*f())}u=g?Math.floor(x*8):0}}}function cp(e,t){let n=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/3);for(let i=1;i<n;i++){let r=i/n;if(Y(ge(e.x,t.x,r),ge(e.z,t.z,r))>ge(e.y,t.y,r))return!1}return!0}var Gn={x:6,z:-36},zA=[[5.4,9.2],[16.4,19.2]],fp=e=>zA.some(([t,n])=>e>=t&&e<n),hp=.25,DA=26,kA=22,zy=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,qr=(e,t,n)=>t+(n-t)*zy(e),Dy=(e,t)=>Y(e,t)<-.5;function ky({hour:e=12,seed:t=88}={}){let n={seed:t,left:0,mode:"away",t:0,wait:0};return n.ducks=[0,1,2,3,4].map(i=>({id:"duck-"+i,n:i,kind:i===0||i===3?"drake":"hen",x:0,z:0,y:0,yaw:0,pace:0,mood:"paddling",wait:0,goal:null})),LA(n,e)}function LA(e,t){e.wait=0,e.t=0,e.mode=fp(t)?"here":"away";for(let n of e.ducks)Object.assign(n,bu(e),{y:0,yaw:qr(e,0,6),pace:0,mood:"paddling",wait:qr(e,0,6),goal:null});return e}function bu(e,t=Gn,n=13){for(let i=0;i<10;i++){let r=qr(e,0,Math.PI*2),s=qr(e,2,n),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Dy(o,a)&&Math.hypot(o-Gn.x,a-Gn.z)<24)return{x:o,z:a}}return{x:Gn.x,z:Gn.z}}var up=(e,t,n,i)=>(1-i)*(1-i)*e+2*i*(1-i)*t+i*i*n;function Ry(e,t){let n=(e.n%2?-1:1)*Math.ceil(e.n/2)*1.9*(1-t);return{x:up(Gn.x+190,Gn.x-70,e.land.x,t)+n,y:Math.max(0,up(52,24,0,t)),z:up(Gn.z-270,Gn.z-170,e.land.z,t)+n*.6}}var Ly=e=>{let t=Y(e.x,e.z);return t>0?{...e,y:Math.max(e.y,t+Math.min(9,1+t*.6))}:e};function Iy(e,t,n){t=Ly(t);let i=t.x-e.x,r=t.z-e.z;Math.hypot(i,r)>.01&&(e.yaw=Math.atan2(-i,-r)),e.pace=Math.hypot(i,r)/n,Object.assign(e,t)}function Py(e,t){e.mode="going",e.t=0,e.heading=qr(e,-.7,.7),e.rush=!!t;let n=e.ducks.map(i=>i.n);if(t){let i=s=>Math.hypot(s.x-t.x,s.z-t.z),r=[...e.ducks].sort((s,o)=>i(s)-i(o));e.heading=wt(Math.atan2(r[0].x-t.x,t.z-r[0].z),-1.3,1.3),n=e.ducks.map(s=>r.indexOf(s)*.4)}e.ducks.forEach((i,r)=>i.turn=n[r]*.3),e.wait=t?qr(e,240,420):0;for(let i of e.ducks)Object.assign(i,{mood:"flying",goal:null,from:{x:i.x,z:i.z}})}function UA(e,t,n,i){if(e.t+=n,e.mode==="away"){if(e.wait-=n,fp(i)&&e.wait<=0){e.mode="coming",e.t=0;for(let r of e.ducks)r.land=bu(e,Gn,8),Object.assign(r,Ly(Ry(r,0)),{mood:"flying"})}return}if(e.mode==="coming"){let r=0;for(let s of e.ducks){let o=wt((e.t-s.n*.45)/DA);o>=1?(r++,s.mood==="flying"&&Object.assign(s,{mood:"landing",wait:1.6,y:0,x:s.land.x,z:s.land.z,pace:0})):Iy(s,Ry(s,o),n)}r===e.ducks.length&&(e.mode="here");return}if(e.mode==="going"){let r=0;for(let s of e.ducks){let o=Math.max(0,e.t-s.turn),a=(e.rush?6:3)*o+.42*o*o,l=e.heading+(s.n-2)*.03;o>=kA?r++:o>0&&Iy(s,{x:s.from.x+Math.sin(l)*a,z:s.from.z-Math.cos(l)*a,y:Math.max(0,(o-1)*1.1+.09*Math.max(0,o-1)**2)},n)}r===e.ducks.length&&(e.mode="away");return}if(!fp(i))return Py(e,!1);for(let r of e.ducks){r.pace=0,r.y=0;let s=null;for(let a of t){let l=Math.hypot(a.x-r.x,a.z-r.z),c=l-(5+1.1*Math.min(9,a.pace))*(a.dog?1:a.ease);(!s||c<s.margin)&&(s={...a,far:l,margin:c})}if(s&&s.margin<0){if(s.pace>5||s.far<3+1.2*s.pace)return Py(e,s);let a=r.x-s.x,l=r.z-s.z,c=Math.hypot(a,l)||1,h=r.x+a/c*4,u=r.z+l/c*4;r.goal=Dy(h,u)?{x:h,z:u}:bu(e),r.mood="edging away"}if(r.goal){let a=r.goal.x-r.x,l=r.goal.z-r.z,c=Math.hypot(a,l);if(c<.3)r.goal=null;else{let h=Math.min(c,(r.mood==="edging away"?1.3:.55)*n);r.x+=a/c*h,r.z+=l/c*h,r.yaw=Math.atan2(-a,-l),r.pace=h/n;continue}}if((r.wait-=n)>0)continue;let o=zy(e);r.mood=o<.45?"paddling":o<.75?"dabbling":o<.88?"preening":"resting",r.wait=r.mood==="dabbling"?qr(e,3,7):qr(e,5,14),r.mood==="paddling"&&(r.goal=bu(e,e.ducks[0]===r?Gn:{x:ge(e.ducks[0].x,Gn.x,.3),z:ge(e.ducks[0].z,Gn.z,.3)},9))}}function Uy(e,t,n,i){for(e.left=Math.min(10,e.left+Math.max(0,n));e.left>=hp;)UA(e,t,hp,i),e.left-=hp}var dp=e=>e.mode==="away"?[]:e.ducks.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l})=>({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l}));var NA=new Yt({vertexColors:!0,roughness:.8});function FA(e,t){let n=new vt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ae(i,3)),e}var zn=(e,t,n,i,r,s,o)=>FA(new Ye(1,14,10),e).scale(r,s,o).translate(t,n,i),pp=(e,t)=>{let n=new gt(sn(t),NA);return e.add(n),n},mp=(e,t,n,i)=>{let r=new Mt;return r.position.set(t,n,i),e.add(r),r};function OA(e){let t=new Mt,n=mp(t,0,.03,0),i=e==="drake",r=i?12170925:9071173,s=i?5910306:8215867,o=i?2054716:7295797;pp(n,[zn(r,0,.045,.02,.105,.085,.2),zn(s,0,.055,-.13,.088,.08,.085),zn(i?7168597:6243881,0,.1,.04,.085,.045,.17),zn(i?1645084:7032624,0,.075,.2,.05,.045,.06),zn(i?15789282:11045474,0,.09,.255,.032,.018,.05)]);let a=mp(n,0,.1,-.17);pp(a,[zn(o,0,.07,-.005,.034,.085,.036),...i?[zn(16052712,0,.012,0,.041,.012,.043)]:[],zn(o,0,.155,-.02,.043,.042,.055),zn(i?14202428:12154415,0,.142,-.095,.021,.01,.042),zn(986380,-.036,.166,-.04,.008,.009,.009),zn(986380,.036,.166,-.04,.008,.009,.009)]);let l=[-1,1].map(f=>{let p=mp(n,f*.07,.1,-.03);return pp(p,[zn(r,f*.15,0,.02,.16,.012,.085),zn(i?7827551:6572588,f*.34,0,.045,.13,.009,.058),zn(3100584,f*.17,.004,.085,.07,.01,.02)]),p});t.scale.setScalar(1.2);let c=0,h=0,u=0,d=0;return t.pose=(f,p,x)=>{let m=Number(f.id.slice(-1)),g=1-Math.exp(-p*6),M=f.mood==="flying",v=M&&f.y<9&&f.falling;c+=p*(v?9:34),h+=((M||f.mood==="landing"?1:0)-h)*g,l.forEach((y,T)=>{let S=T?1:-1;y.visible=h>.03,y.scale.x=Math.max(.05,h),y.rotation.z=S*(v||f.mood==="landing"?.45+.12*Math.sin(c):.15+.75*Math.sin(c+m))*h}),u+=((f.mood==="dabbling"?1:0)-u)*g*.6,d+=((f.mood==="preening"?1:0)-d)*g,n.rotation.x=-1.35*u+(f.mood==="landing"?.45:v?.3:0)+.05*u*Math.sin(x*4+m),n.position.y=.03+(M?0:.012*Math.sin(x*1.7+m*1.3))-.02*u,a.rotation.x=M?-.95*h:f.pace>.2?-.1+.07*Math.sin(x*6+m):f.mood==="resting"?.55:0,a.rotation.y=2.2*d+.15*d*Math.sin(x*9)},t}function Ny(e,t,n){let i=new Map,r=pn(40),s=Ho(e),o=null,a=[],l=0,c=null,h=null,u=()=>1,d=!1,f=s.add;return{start(p){p||(o=ky({hour:n()}))},update(p,x=performance.now()){p&&r.feed(p,x)},listen(p,x){c??=oc(p,"sounds/ducks.ogg",11),h=p,u=x},get stamp(){return l},flock:()=>o?dp(o):[],draw(p,x,m){o&&(Uy(o,m(),p,n()),r.feed(dp(o),performance.now()-o.left*1e3));let g=new Set;a=r.list();let M=1/0,v={x:0,y:0,z:0};for(let S of a){g.add(S.id);let b=i.get(S.id);b||(b=OA(S.kind),b.position.set(S.x,S.y,S.z),b.rotation.y=S.yaw,i.set(S.id,b),e.add(b));let C=b.position.y;b.position.set(S.x,S.y,S.z);let w=Math.atan2(Math.sin(S.yaw-b.rotation.y),Math.cos(S.yaw-b.rotation.y));if(b.rotation.y+=wt(w,-1.2,1.2)*(1-Math.exp(-p*5)),b.pose({...S,falling:b.position.y<C-.002},p,x),S.mood==="landing"&&b.last!=="landing")for(let _ of[1.1,2,3])f(S.x,S.z,_,1.4+_*.5);else S.mood!=="flying"&&S.pace>.3&&x-(b.wake||0)>.9&&(b.wake=x,f(b.position.x,b.position.z,.7,1.8));b.last=S.mood,M=Math.min(M,Math.hypot(b.position.x-t.x,b.position.z-t.z));for(let _ of["x","y","z"])v[_]+=b.position[_]/a.length}for(let[S,b]of i)g.has(S)||(e.remove(b),b.traverse(C=>C.geometry?.dispose()),i.delete(S));s.draw(p);let y=a.filter(S=>S.mood==="flying").length>2&&v.y<3&&a.some(S=>S.mood!=="landing"&&S.y<1.5&&S.pace>2);y&&!d&&i.size&&h?.state==="running"&&a.every(S=>S.mood==="flying")&&Q0(h,"sounds/ducks-away.ogg",t,v,.9*u(),14),d=a.length?y||d&&a.every(S=>S.mood==="flying"):!1;let T=a.length&&a.every(S=>S.mood!=="flying");c&&eo(c,t,T&&M<160?v:null,.55*u()),l=M<200?Math.floor(x*8):0}}}var ln={bluegill:{x:-8,z:-29,reach:9},weeds:{x:-19,z:-32,reach:5},carp:{x:15,z:-33,reach:13},log:{x:-3,z:-46,yaw:.5,length:7},minnows:[{x:5,z:-25,reach:9},{x:-15,z:-26,reach:8}]},Oy={minnows:{cruise:.45,dash:4.2,shy:1.6,lift:.9},bluegill:{cruise:.4,dash:4.6,shy:1.4,lift:1.5},bass:{cruise:.35,dash:5.5,shy:1.9,lift:.8},carp:{cruise:.3,dash:4.2,shy:2.3,lift:.22},catfish:{cruise:.28,dash:4,shy:1.6,lift:.2}},Yr=.25,yp=-.3,Mp=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Je=(e,t,n)=>t+(n-t)*Mp(e),BA=e=>e>=5&&e<8.5||e>=16.5&&e<20.5,By=e=>e>=21||e<5,Su=(e,t)=>Y(e,t)<-1.5;function Vy({hour:e=12,seed:t=61}={}){let n={seed:t,left:0,hour:e,seen:new Map,rises:[],rose:0,clock:0},i=(r,s)=>({id:r+"-"+s,kind:r,n:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pace:0,mood:"drifting",goal:null,wait:0,scare:0});return n.fish=[...[0,1].map(r=>i("minnows",r)),...Array.from({length:12},(r,s)=>i("bluegill",s)),...[0,1].map(r=>i("bass",r)),...[0,1,2].map(r=>i("carp",r)),...[0,1].map(r=>i("catfish",r))],VA(n,e)}var xp=e=>e.kind==="minnows"?ln.minnows[e.n]:e.kind==="bass"?ln.weeds:e.kind==="catfish"?ln.log:ln[e.kind],jo=(e,t)=>Y(e,t),Ko=(e,t,n,i=Oy[e.kind].lift)=>Math.min(yp,jo(t,n)+i);function $r(e,t,n){for(let i=0;i<12;i++){let r=Je(e,0,Math.PI*2),s=n*Math.sqrt(Mp(e)),o=t.x+Math.sin(r)*s,a=t.z+Math.cos(r)*s;if(Su(o,a))return{x:o,z:a}}return{x:t.x,z:t.z}}var Gy=e=>{let t=e.n?1:-1,{x:n,z:i,yaw:r}=ln.log;return{x:n+Math.sin(r)*t*1.9+.75*Math.cos(r),z:i+Math.cos(r)*t*1.9-.75*Math.sin(r)}};function VA(e,t){e.hour=t,e.school={...$r(e,ln.bluegill,3),goal:null,wait:Je(e,4,12),mood:"feeding"},e.rises=[];for(let n of e.fish){let i=xp(n),r=n.kind==="bluegill"?$r(e,e.school,1.4):n.kind==="catfish"&&!By(t)?Gy(n):$r(e,i,n.kind==="minnows"?3:i.reach||4);Object.assign(n,r,{y:Ko(n,r.x,r.z),vx:0,vy:0,vz:0,yaw:Je(e,0,6),pace:0,goal:null,wait:Je(e,2,14),scare:0,burst:0,kiss:0,hunt:Je(e,20,80),turn:Je(e,0,6),out:Je(e,.5,1.5),mood:"drifting"})}return e}function Hn(e,t,n,i,r=1.6){let s=t.x-e.x,o=t.y-e.y,a=t.z-e.z,l=Math.hypot(s,o,a),c=l<.05?0:Math.min(n,l/.7)/l,h=1-Math.exp(-i*r);e.vx+=(s*c-e.vx)*h,e.vy+=(o*c-e.vy)*h,e.vz+=(a*c-e.vz)*h;let u=e.x+e.vx*i,d=e.z+e.vz*i;Su(u,d)||(e.vx*=-.3,e.vz*=-.3,u=e.x,d=e.z,e.goal=null);let f={x:e.x,y:e.y,z:e.z};return e.x=u,e.z=d,e.y=wt(e.y+e.vy*i,jo(u,d)+.12,e.kiss?-.06:yp),e.pace=Math.hypot(e.x-f.x,e.y-f.y,e.z-f.z)/i,Math.hypot(e.vx,e.vz)>.06&&(e.yaw=Math.atan2(-e.vx,-e.vz)),l}function gp(e,t,n){let i=t.x-n.x,r=t.z-n.z,s=(n.vx||0)*r-(n.vz||0)*i>0?-1:1,o=Math.atan2(i||.1,r)+s*1.25*wt(((n.pace||0)-1)/2)+Je(e,-.35,.35),a=Je(e,5,8);for(let l of[0,.7,-.7,1.4,-1.4,2.2,-2.2]){let c=t.x+Math.sin(o+l)*a,h=t.z+Math.cos(o+l)*a;if(Su(c,h)){t.goal={x:c,z:h,y:ge(t.y,Ko(t,c,h),.7)};break}}t.kiss=0,t.mood="darting",t.burst=t.kind==="minnows"?4:0,t.scare=Je(e,7,16)}var Fy=4;function GA(e,t,n,i){e.clock+=n,e.rises=e.rises.filter(c=>e.clock-c.at<20);let r=BA(i),s=By(i),o=e.fish.filter(c=>c.kind==="minnows"),a=t.find(c=>!c.dog&&c.rest>Fy&&Math.hypot(c.x-e.school.x,c.z-e.school.z)<14),l=e.school;if(l.wait-=n,a&&!s){let c=l.x-a.x,h=l.z-a.z,u=Math.hypot(c,h)||1;l.goal={x:a.x+c/u*2.3,z:a.z+h/u*2.3},l.y=a.y,l.mood="curious"}else l.mood==="curious"&&Object.assign(l,{goal:null,wait:2,mood:"feeding"}),l.y=null,!l.goal&&l.wait<=0&&!s&&Object.assign(l,{goal:$r(e,ln.bluegill,ln.bluegill.reach),mood:"drifting"});if(l.goal){let c=l.goal.x-l.x,h=l.goal.z-l.z,u=Math.hypot(c,h);if(u<.3)l.mood!=="curious"&&Object.assign(l,{goal:null,wait:Je(e,8,26),mood:"feeding"});else{let d=Math.min(u,(l.mood==="curious"?.85:.32)*n),f=l.x+c/u*d,p=l.z+h/u*d;Su(f,p)?Object.assign(l,{x:f,z:p}):l.goal=null}}for(let c of e.fish){let h=Oy[c.kind];c.burst=Math.max(0,(c.burst||0)-n);let u=null;for(let d of t){let f=Math.hypot(d.x-c.x,d.y-c.y,d.z-c.z),p=(d.rest>Fy?.5:1)*h.shy*(s?.8:1)+.95*Math.min(8,d.pace)+.13*Math.min(8,d.pace)**2+(c.kind==="minnows"?.8:0);f<p&&(!u||f-p<u.margin)&&(u={...d,margin:f-p})}if(u&&c.mood!=="darting"&&(gp(e,c,u),c.kind==="bluegill"))for(let d of e.fish)d.kind==="bluegill"&&d.mood!=="darting"&&Math.hypot(d.x-c.x,d.z-c.z)<1.6&&gp(e,d,u);if(c.mood==="darting"){(!c.goal||Hn(c,c.goal,h.dash,n,7)<.8)&&Object.assign(c,{mood:"hiding",goal:null});continue}if(c.mood==="hiding"){Hn(c,{x:c.x,z:c.z,y:Ko(c,c.x,c.z)},h.cruise,n),(c.scare-=n)<=0&&Object.assign(c,{mood:"drifting",wait:0,goal:null});continue}if(c.wait-=n,c.kind==="bluegill"){if(c.turn+=n*(.1+.04*(c.n%4))*(c.n%2?1:-1),c.kiss>0){(Hn(c,{x:c.x,z:c.z,y:0},.9,n,3)<.12||(c.kiss-=n)<=0)&&(c.y>-.2&&e.rises.push({id:++e.rose,x:c.x,z:c.z,at:e.clock}),Object.assign(c,{kiss:0,wait:Je(e,10,30)})),c.mood="rising";continue}if(r&&c.wait<=0&&Mp(e)<.005){c.kiss=9;continue}let d=c.out*(s?.7:1),f=l.x+Math.sin(c.turn)*d,p=l.z+Math.cos(c.turn)*d,x=l.y===null?Ko(c,f,p,s?.5:h.lift+.35*Math.sin(c.n*2.4)):wt(l.y+.4*Math.sin(c.n*2.4),jo(f,p)+.3,yp),m=Hn(c,{x:f,z:p,y:x},l.mood==="curious"?1.3:h.cruise,n);c.mood=s?"resting":l.mood,l.mood==="curious"&&a&&m<.6&&(c.yaw=Math.atan2(c.x-a.x,c.z-a.z))}else if(c.kind==="minnows"){if(!c.goal&&c.wait<=0){let d=$r(e,xp(c),xp(c).reach);c.goal={...d,y:Ko(c,d.x,d.z,Je(e,.6,1.9))}}c.goal&&Hn(c,c.goal,h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:Je(e,2,9)}),c.goal||Hn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n),c.mood="drifting"}else if(c.kind==="bass"){c.hunt-=n*(r?1:s?0:.35);let d=o.map(f=>({m:f,far:Math.hypot(f.x-c.x,f.z-c.z)})).sort((f,p)=>f.far-p.far)[0];if(c.mood==="stalking"){let f=Hn(c,d.m,.6,n);f<2.6?c.mood="lunging":f>34&&Object.assign(c,{mood:"cruising",goal:null,hunt:Je(e,60,120)})}else if(c.mood==="lunging")Hn(c,d.m,h.dash,n,8)<1.1&&(gp(e,d.m,c),Object.assign(c,{mood:"cruising",goal:null,wait:0,hunt:Je(e,90,200)}));else if(c.hunt<=0&&d.far<30)c.mood="stalking";else{if(!c.goal&&c.wait<=0){let f=$r(e,ln.weeds,ln.weeds.reach);c.goal={...f,y:Ko(c,f.x,f.z)}}c.goal&&Hn(c,c.goal,h.cruise,n)<.4&&Object.assign(c,{goal:null,wait:Je(e,20,60)}),c.mood=c.goal?"cruising":"hanging",c.goal||Hn(c,{x:c.x,y:c.y,z:c.z},h.cruise,n)}}else if(c.kind==="catfish"&&!s){let f=Gy(c),p=Hn(c,{...f,y:jo(f.x,f.z)+.2},h.cruise*1.4,n);c.mood=p<.5?"resting":"going home",p<.5&&(c.yaw=ln.log.yaw+(c.n?.25:Math.PI-.25)),c.goal=null}else{if(!c.goal&&c.wait<=0){let f=c.kind==="carp"?$r(e,ln.carp,ln.carp.reach):$r(e,{x:0,z:-37},13);c.goal=f}c.goal?Hn(c,{...c.goal,y:jo(c.x,c.z)+h.lift+(c.kind==="carp"?.15:0)},h.cruise,n)<.5&&Object.assign(c,{goal:null,wait:c.kind==="carp"?Je(e,8,22):Je(e,2,7)}):Hn(c,{x:c.x,z:c.z,y:jo(c.x,c.z)+h.lift},h.cruise,n),c.mood=c.goal?c.kind==="carp"?"cruising":"prowling":c.kind==="carp"?"rooting":"prowling"}}}function Hy(e,t,n,i=e.hour){for(e.hour=i,e.left=Math.min(10,e.left+Math.max(0,n));e.left>=Yr;){let r=[],s=new Set;for(let o of t){if(Y(o.x,o.z)>-.3||o.y>.3)continue;s.add(o.id);let a=o.dog?-.1:Math.min(-.2,o.y+1),l=e.seen.get(o.id);l||e.seen.set(o.id,l={x:o.x,y:a,z:o.z,pace:0,rest:0});let c=Math.hypot(o.x-l.x,a-l.y,o.z-l.z);l.pace=c>40?0:l.pace+(c/Yr-l.pace)*(1-Math.exp(-Yr/.25)),l.rest=l.pace<.35?l.rest+Yr:0,Object.assign(l,{vx:(o.x-l.x)/Yr,vz:(o.z-l.z)/Yr,x:o.x,y:a,z:o.z}),r.push({id:o.id,dog:o.dog,...l})}for(let o of e.seen.keys())s.has(o)||e.seen.delete(o);GA(e,r,Yr,i),e.left-=Yr}}var Zr=e=>Math.round(e*100)/100,Wy=e=>({fish:e.fish.map(({id:t,kind:n,x:i,y:r,z:s,yaw:o,pace:a,mood:l,burst:c})=>({id:t,kind:n,x:Zr(i),y:Zr(r),z:Zr(s),yaw:Zr(o),pace:Zr(a),mood:l,...c>0&&{burst:Zr(c)}})),rises:e.rises.map(({id:t,x:n,z:i})=>({id:t,x:Zr(n),z:Zr(i)}))});var ur=512,vl=new Uint8Array(ur*ur*4);for(let e=0;e<ur;e++)for(let t=0;t<ur;t++){let n=(e*ur+t)*4,i=0;for(let r=4;r<512;r*=2){let s=t*r/ur,o=e*r/ur,a=s|0,l=o|0,c=(a+1)%r,h=(l+1)%r,u=s-a,d=o-l;i+=((Tt(a,l)*(1-u)+Tt(c,l)*u)*(1-d)+(Tt(a,h)*(1-u)+Tt(c,h)*u)*d)*Math.pow(4/r,.72)}vl[n]=Math.min(255,i*123),vl[n+1]=Tt(t,e)*255,vl[n+2]=Tt(t+122,e+56)*255,vl[n+3]=255}var Us=new Oi(vl,ur,ur);Us.wrapS=Us.wrapT=wo;Us.magFilter=rn;Us.minFilter=rl;Us.generateMipmaps=!0;Us.needsUpdate=!0;var Kt={grain:{value:Us},time:{value:0},sun:{value:new F(.55,.287,-.79).normalize()},mirror:{value:null},size:{value:new Vt},cloudDrift:{value:0},night:{value:0},moon:{value:new F(0,1,0)},moonAge:{value:0},moonlight:{value:1},dusk:{value:0},under:{value:0},fires:{value:[0,1,2,3,4].map(()=>new ue(0,-999,0,0))},reaches:{value:[1,1,1,1,1]},beams:{value:[0,1].map(()=>new ue(0,-999,0,0))},beamsTo:{value:[0,1].map(()=>new F(0,0,-1))}},Ns=`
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
`,Xy=`
varying vec3 wp;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;function _l(e,t=Xy){return new We({uniforms:Kt,vertexShader:t,fragmentShader:Ns+`varying vec3 wp;
`+e,side:Ie})}var vp=_l(`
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
}`,"varying vec3 wp;void main(){wp=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position.z=gl_Position.w;}");vp.depthWrite=!1;var Fs=_l(`
varying vec3 norm;
varying float forest;
void main(){
 vec3 p=wp;
 // Far off, depth is too coarse to say which of the lake and its bed is in front,
 // and the shoreline flickers. So the bed gives way, and the lake sits a hair back.
 if(under<.5 && p.y<0. && (cameraPosition.y<0. || distance(p,cameraPosition)>45.))discard;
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
}`,"attribute float cover;varying vec3 wp,norm;varying float forest;void main(){wp=position;norm=normal;forest=cover;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}"),wl=_l(`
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
}`,Xy.replace("wp=position","wp=position+vec3(cameraPosition.x,0.,cameraPosition.z)")),_p=_l(`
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
 vec4 w=m*vec4(p,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`),qy=_l(`
varying vec3 tint;varying float up;
void main(){gl_FragColor=vec4(mist(tint*(.75+.75*up),wp),1.);}`,`uniform float time;attribute vec3 tone;varying vec3 wp,tint;varying float up;void main(){
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 up=position.y;tint=tone;
 float reach=up*up*length(instanceMatrix[1].xyz)*.16;
 w.x+=reach*(sin(time*.7+w.x*.5+w.z*.3+up*1.4)+.6);
 w.z+=reach*cos(time*.55+w.z*.6+up);
 wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`);var ne=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],mn=(e,t,n)=>e.map((i,r)=>ge(i,t[r],wt(n)));function Os(){let e=[],t=[],n=[],i=(r,s)=>(e.push(...r),t.push(...s),e.length/3-1);return{point:i,index:n,loft(r,s,o=30,a=18){let l=d=>{let f=1;for(;f<r.length-1&&r[f][0]<d;)f++;let p=r[Math.max(0,f-2)],x=r[f-1],m=r[f],g=r[Math.min(r.length-1,f+1)],M=(d-x[0])/(m[0]-x[0]);return[1,2,3].map(v=>Math.max(.002,.5*(2*x[v]+(m[v]-p[v])*M+(2*p[v]-5*x[v]+4*m[v]-g[v])*M*M+(3*x[v]-p[v]-3*m[v]+g[v])*M*M*M)))},c=r[0][0],h=r.at(-1)[0],u=e.length/3;for(let d=0;d<=o;d++){let f=ge(c,h,d/o),[p,x,m]=l(f);for(let g=0;g<a;g++){let M=g/a*Math.PI*2,v=Math.sin(M);i([Math.cos(M)*p,v*(v>0?x:m),f],s(v,f))}}for(let d=0;d<o;d++)for(let f=0;f<a;f++){let p=u+d*a+f,x=u+d*a+(f+1)%a;n.push(p,p+a,x,x,p+a,x+a)}for(let[d,f]of[[0,1],[o,0]]){let p=d?h:c,x=i([0,0,p],s(0,p)),m=u+d*a;for(let g=0;g<a;g++)n.push(x,m+(f?g:(g+1)%a),m+(f?(g+1)%a:g))}return this},fin(r,s,o=s){let a=r.map((l,c)=>i(l,c?o:s));for(let l=1;l<a.length-1;l++)n.push(a[0],a[l],a[l+1]);return this},eye(r,s,o,a,l){for(let c of[-1,1])for(let[h,u,d]of[[a,0,l],[a*.6,a*.12,[.03,.03,.04]]]){let f=Array.from({length:10},(p,x)=>i([c*(r+u),s+h*Math.sin(x/10*Math.PI*2),o+h*Math.cos(x/10*Math.PI*2)],d));for(let p=1;p<9;p++)n.push(f[0],f[p],f[p+1])}return this},done(){let r=new re;return r.setAttribute("position",new Ut(e,3)),r.setAttribute("tone",new Ut(t,3)),r.setIndex(n),r.computeVertexNormals(),r}}}var Si=(e,t,n,i)=>{for(let r of[-1,1])e.fin(t.map(([s,o,a])=>[r*s,o,a]),n,i)},Yy={bluegill(){let e=ne(4148528),t=ne(8227410),n=ne(14719548),i=ne(12171658),r=ne(5003834),s=ne(1054780),o=ne(5211816),a=ne(6056517),l=ne(3753262),c=Os().loft([[-.49,.022,.028,.03],[-.44,.042,.06,.055],[-.32,.07,.14,.12],[-.15,.082,.205,.185],[0,.074,.195,.185],[.15,.048,.125,.12],[.27,.024,.06,.056],[.35,.013,.05,.046]],(h,u)=>{let d=h>0?mn(t,e,h*1.5):mn(t,u<-.05?n:i,-h*2.2);return u>-.18&&h>-.55&&(d=mn(d,r,.75*wt(Math.sin(u*58)*2-.6))),u<-.26&&h<.05&&(d=mn(d,o,.55*wt(1-Math.abs(h+.35)*3))),d},44,22);return Si(c,Array.from({length:12},(h,u)=>[.089,.035+.036*Math.sin(u/12*Math.PI*2),-.2+.028*Math.cos(u/12*Math.PI*2)]),s),c.fin([[0,.17,-.16],[0,.27,-.1],[0,.285,.02],[0,.3,.12],[0,.22,.21],[0,.1,.19]],a,l),c.fin([[0,-.15,.05],[0,-.27,.1],[0,-.2,.21],[0,-.09,.2]],a,l),c.fin([[0,0,.32],[0,.12,.47],[0,.07,.5],[0,0,.46],[0,-.07,.5],[0,-.12,.47]],a,l),Si(c,[[.075,-.05,-.2],[.13,0,-.08],[.15,-.07,-.03],[.1,-.11,-.1]],a,t),Si(c,[[.03,-.17,-.12],[.06,-.27,-.04],[.02,-.18,0]],n,a),c.eye(.052,.035,-.385,.03,ne(13212234)).done()},bass(){let e=ne(3360043),t=ne(8360281),n=ne(15132367),i=ne(1845016),r=ne(5596735),s=ne(3556652),o=Os().loft([[-.5,.022,.016,.034],[-.43,.052,.05,.068],[-.3,.074,.093,.098],[-.12,.08,.122,.125],[.05,.07,.108,.115],[.2,.045,.07,.07],[.31,.022,.043,.04],[.38,.013,.045,.042]],(a,l)=>{let c=a>0?mn(t,e,a*1.7):mn(t,n,-a*2.4),h=.2+.1*Math.sin(l*70)+.06*Math.sin(l*131);return mn(c,i,wt((h-Math.abs(a-.08))*9)*.85)},48,22);return Si(o,[[.026,-.008,-.497],[.058,-.022,-.43],[.074,-.044,-.35],[.07,-.054,-.36],[.056,-.034,-.43]],i),o.fin([[0,.09,-.14],[0,.175,-.09],[0,.17,0],[0,.12,.05],[0,.09,.03]],r,s),o.fin([[0,.085,.06],[0,.185,.1],[0,.17,.18],[0,.06,.21]],r,s),o.fin([[0,-.08,.11],[0,-.16,.16],[0,-.13,.22],[0,-.05,.23]],r,s),o.fin([[0,0,.35],[0,.115,.48],[0,.08,.5],[0,0,.455],[0,-.08,.5],[0,-.11,.48]],r,s),Si(o,[[.07,-.04,-.2],[.13,-.03,-.09],[.12,-.08,-.07]],r,t),Si(o,[[.03,-.11,-.14],[.06,-.18,-.07],[.02,-.12,-.05]],r,n),o.eye(.056,.025,-.4,.017,ne(12160314)).done()},carp(){let e=ne(5917222),t=ne(11569726),n=ne(14862468),i=ne(8150826),r=ne(9067056),s=ne(5913122),o=Os().loft([[-.5,.018,.012,.022],[-.43,.052,.05,.05],[-.3,.078,.105,.08],[-.12,.09,.152,.105],[.05,.078,.128,.1],[.2,.05,.08,.07],[.31,.025,.05,.042],[.37,.014,.05,.042]],(a,l)=>{let c=a>0?mn(t,e,a*1.3):mn(t,n,-a*1.8);return l>-.27?mn(c,i,.5*wt(Math.sin(l*150+Math.round(a*9)%2*Math.PI))):c},60,26);return o.fin([[0,.12,-.12],[0,.24,-.09],[0,.19,.02],[0,.17,.16],[0,.08,.18]],r,s),o.fin([[0,-.07,.15],[0,-.16,.2],[0,-.05,.25]],r,s),o.fin([[0,0,.34],[0,.15,.5],[0,.06,.47],[0,0,.43],[0,-.06,.47],[0,-.14,.5]],r,s),Si(o,[[.07,-.06,-.24],[.15,-.09,-.13],[.09,-.1,-.12]],r,s),Si(o,[[.04,-.09,-.05],[.09,-.15,.04],[.03,-.09,.04]],r,s),Si(o,[[.02,-.02,-.47],[.045,-.06,-.48],[.024,-.026,-.455]],n,e),o.eye(.058,.03,-.4,.013,ne(14070876)).done()},catfish(){let e=ne(3093304),t=ne(6054495),n=ne(13617851),i=ne(4080454),r=Os().loft([[-.49,.065,.022,.026],[-.45,.088,.04,.04],[-.34,.105,.07,.06],[-.2,.088,.09,.08],[0,.066,.085,.078],[.2,.04,.06,.055],[.33,.018,.036,.034],[.39,.01,.034,.032]],(s,o)=>mn(s>-.1?mn(t,e,s*1.6+.2):mn(t,n,(-s-.1)*2.2),e,.35*wt(Math.sin(o*43+s*7)*Math.sin(o*91)*2)),40,22);r.fin([[0,.08,-.16],[0,.19,-.1],[0,.085,-.06]],i),r.fin([[0,.05,.2],[0,.1,.27],[0,.04,.28]],i),r.fin([[0,-.06,.02],[0,-.13,.08],[0,-.11,.24],[0,-.03,.29]],i),r.fin([[0,0,.36],[0,.12,.5],[0,0,.44],[0,-.12,.5]],i),Si(r,[[.085,-.03,-.26],[.19,-.05,-.15],[.09,-.05,-.16]],i);for(let[s,o,a,l,c,h]of[[.08,0,-.47,.24,-.03,-.33],[.035,.02,-.49,.07,.07,-.53],[.05,-.03,-.45,.1,-.09,-.44],[.025,-.03,-.46,.045,-.09,-.47]])Si(r,[[s,o,a],[s,o+.006,a+.006],[l,c,h]],e);return r.eye(.085,.045,-.41,.009,ne(9210486)).done()},minnows(){let e=ne(4872780),t=ne(14871526),n=ne(4608604),i=Os().loft([[-.5,.012,.01,.012],[-.38,.042,.055,.05],[-.15,.052,.085,.08],[.1,.038,.06,.058],[.34,.012,.028,.028]],r=>r>.45?e:Math.abs(r-.2)<.16?n:t,10,12);return i.fin([[0,0,.32],[0,.09,.5],[0,0,.42],[0,-.09,.5]],e,t),i.fin([[0,.07,-.02],[0,.14,.05],[0,.05,.1]],e),i.eye(.036,.018,-.41,.019,t).done()}},Zy={bluegill:.24,bass:.62,carp:.78,catfish:.86,minnows:.085},wp={bluegill:12,bass:2,carp:3,catfish:2,minnows:140},Dn=(e,t)=>Tt(e*7.13+t*31.7,e*1.91-t*11.3);function HA(){let e=Os(),t=ne(2375722),n=ne(9413448);for(let o=0;o<7;o++){let a=o*2.4,l=.08+.05*(o%3),c=.7+.3*Dn(o,1),h=.02+.008*(o%2),u=null;for(let d=0;d<=7;d++){let f=d/7,p=Math.sin(a)*(.05+l*f*f*2),x=Math.cos(a)*(.05+l*f*f*2),m=h*Math.sin(Math.PI*(.18+.8*f)),g=mn(t,n,f),M=[-1,1].map(v=>e.point([p+v*m*Math.cos(a),f*c,x-v*m*Math.sin(a)],g));u&&e.index.push(u[0],u[1],M[0],M[0],u[1],M[1]),u=M}}let i=[];for(let o=0;i.length<230&&o<900;o++){let a=o%3<2,l=Dn(o,2)*Math.PI*2,c=Math.sqrt(Dn(o,3)),h=a?ln.weeds.x+Math.sin(l)*c*7:ge(-34,32,Dn(o,4)),u=a?ln.weeds.z+Math.cos(l)*c*6:ge(-44,-19,Dn(o,5)),d=-Y(h,u);d<1.6||!a&&Dn(Math.floor(h/4),Math.floor(u/4))<.62||i.push({x:h,z:u,y:-d-.04,tall:Math.min(d-.5,.7+2.1*Dn(o,6)),turn:l*3})}let r=new ni(e.done(),qy,i.length),s=new fe;return i.forEach((o,a)=>{s.position.set(o.x,o.y,o.z),s.rotation.y=o.turn,s.scale.set(1.1,o.tall,1.1),s.updateMatrix(),r.setMatrixAt(a,s.matrix)}),r}function WA(){let{x:e,z:t,yaw:n,length:i}=ln.log,r=Os(),s=ne(3813158),o=ne(9074780),a=ne(5465658),l=(u,d)=>mn(mn(s,o,.5+.5*Math.sin(d*9+Math.round(u*6)*2.1)),a,u*1.2-.25);r.loft([[-.5,.05,.05,.05],[-.49,.062,.062,.062],[-.2,.056,.058,.056],[.1,.05,.051,.05],[.4,.04,.041,.04],[.5,.034,.035,.034]],(u,d)=>l(u,d*7),36,16);for(let[u,d,f,p]of[[-.12,1,.13,.1],[.14,-1,.15,.06],[.3,1,.06,.13]])for(let x=0;x<3;x++){let m=x*2.1;r.fin([[d*p,f,u+.03],[.012*Math.cos(m),.03+.012*Math.sin(m),u],[.012*Math.cos(m+2.1),.03+.012*Math.sin(m+2.1),u+.012]],o,s)}let c=new gt(r.done(),_p),h=u=>Y(e+Math.sin(n)*u*i*.5,t+Math.cos(n)*u*i*.5);return c.scale.setScalar(i),c.rotation.order="YXZ",c.rotation.set(-Math.atan2(h(1)-h(-1),i),n,0),c.position.set(e,(h(1)+h(-1))/2+.42,t),c}function $y(e,t,n){let i=pn(8),r=Ho(e),s=new Mt,o=new Set,a=new Map,l=new fe,c={},h=null,u=[],d=!0,f=0;s.visible=!1,e.add(s);function p(){for(let v of Object.keys(Yy)){let y=Yy[v](),T=new ni(y,_p,wp[v]);T.instanceMatrix.setUsage(Kh),y.setAttribute("swim",new Ur(new Float32Array(wp[v]*2),2).setUsage(Kh)),T.frustumCulled=!1,c[v]=T,s.add(T)}let M=HA();M.frustumCulled=!1,s.add(M,WA()),s.traverse(v=>v.layers.set(1))}let x=Array.from({length:wp.minnows},(M,v)=>({school:"minnows-"+v%2,a:Dn(v,1)*Math.PI*2,r:.25+1.15*Math.sqrt(Dn(v,2)),h:Dn(v,3)*2-1,k:1.6+1.8*Dn(v,4),phase:Dn(v,5)*9,x:null,y:0,z:0,yaw:0}));function m(M,v,y,T,S,b,C,w,_,A){l.position.set(y,T,S),l.rotation.set(C,b,0,"YXZ"),l.scale.setScalar(w),l.updateMatrix(),c[M].setMatrixAt(v,l.matrix),c[M].geometry.attributes.swim.setXY(v,_,A)}let g=(M,v)=>Math.atan2(Math.sin(v-M),Math.cos(v-M));return{start(M){M||(h=Vy({hour:n()}))},update(M,v=performance.now()){M&&(i.feed(M.fish,v),u=M.rises)},get stamp(){return f},draw(M,v,y=[]){if(h){Hy(h,[{id:"you",x:t.x,y:t.y,z:t.z},...y.map(C=>({...C,y:0,dog:!0}))],M,n());let b=Wy(h);i.feed(b.fish,performance.now()-h.left*1e3),u=b.rises}for(let b of u)if(!o.has(b.id)&&(o.add(b.id),!d&&!t.under))for(let C of[.6,1.3])r.add(b.x,b.z,C,1.6+C);if((u.length||h)&&(d=!1),r.draw(M),s.visible=!!t.under,f=t.under?Math.floor(v*20):0,!t.under)return;c.bass||p();let T=i.list(),S={};for(let b of T){if(b.kind==="minnows"){S[b.id]=b;continue}let C=Number(b.id.split("-")[1]),w=a.get(b.id);w||a.set(b.id,w={yaw:b.yaw,pitch:0,phase:C*1.7,y:b.y,amp:0});let _=1-Math.exp(-M*5),A=M?(b.y-w.y)/M:0;w.y=b.y,w.yaw+=g(w.yaw,b.yaw)*_;let R=b.mood==="rooting"?-.5+.12*Math.sin(v*1.3+C*2):b.mood==="rising"?.8:wt(Math.atan2(A,Math.max(.3,b.pace)),-.6,.6);w.pitch+=(R-w.pitch)*_*.6;let P=Zy[b.kind]*(.9+.2*Dn(C,8));w.phase+=M*(1.6+b.pace*4.2/Math.sqrt(P)),w.amp+=(.022+.075*wt(b.pace/1.6)-w.amp)*_,m(b.kind,C,b.x,b.y+.015*Math.sin(v*1.1+C),b.z,w.yaw,w.pitch,P,w.phase,w.amp)}x.forEach((b,C)=>{let w=S[b.school];if(!w)return;let _=w.burst>0?1+1.3*wt(w.burst/2.5):1,A=b.a+v*.16,R=b.r*_,P=w.x+Math.sin(A)*R+.12*Math.sin(v*.9+b.phase),N=w.z+Math.cos(A)*R+.12*Math.cos(v*.8+b.phase),D=wt(w.y+b.h*.42*_+.06*Math.sin(v+b.phase),Y(P,N)+.12,-.1);(b.x===null||Math.hypot(b.x-P,b.z-N)>12)&&Object.assign(b,{x:P,y:D,z:N,yaw:w.yaw});let U=1-Math.exp(-M*b.k*(w.burst>0?2.4:1)),L=(P-b.x)*U,B=(N-b.z)*U;b.x+=L,b.y+=(D-b.y)*U,b.z+=B;let X=M?Math.hypot(L,B)/M:0,G=X>.55?Math.atan2(-L,-B):w.yaw+.35*Math.sin(b.phase+v*.3);b.yaw+=g(b.yaw,G)*(1-Math.exp(-M*6)),b.phase+=M*2*wt(X,0,3),m("minnows",C,b.x,b.y,b.z,b.yaw,0,Zy.minnows*(.8+.4*Dn(C,7)),v*9+b.phase*5,.05+.05*wt(X))});for(let b of Object.values(c))b.instanceMatrix.needsUpdate=!0,b.geometry.attributes.swim.needsUpdate=!0}}}var XA=({song:e,sound:t,away:n,far:i})=>!!e&&t&&!n&&i<Yd;function qA(){let e=new Mt,t=[],n=(o,a,l,c,h,u={})=>{let d=new Yt({color:a,roughness:.75,...u}),f=new gt(o,d);return t.push(d),f.position.set(l,c,h),e.add(f),f};n(new te(.29,.34,.52,14),4863526,0,.2,0),n(new te(.285,.285,.012,14),11898206,0,.466,0),n(new te(.15,.15,.014,14),10516296,0,.467,0);let i=.6;n(new Ve(.5,.25,.13),10238762,0,i,0),n(new Ve(.51,.03,.135),14272416,0,i+.075,0);for(let o of[-.155,.155]){let a=n(new te(.083,.083,.012,20),13223096,o,i-.03,.066,{metalness:.5,roughness:.4}),l=n(new te(.07,.07,.014,20),1842206,o,i-.03,.068);a.rotation.x=l.rotation.x=Math.PI/2}let r=n(new Ve(.12,.04,.012),3813410,0,i-.005,.064,{emissive:16757596,emissiveIntensity:0});for(let o of[-.035,0,.035])n(new Ve(.022,.016,.014),14272416,o,i-.075,.066);for(let o of[-.2,.2])n(new Ve(.018,.075,.03),2763308,o,i+.155,0);n(new Ve(.418,.02,.034),2763308,0,i+.195,0);let s=n(new te(.004,.005,.42,6),14211288,.27,i+.3,-.03,{metalness:.7,roughness:.3});return s.rotation.z=-.35,{g:e,dial:r}}function YA(e){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle="#ffdca6",n.font="bold 50px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u266A",32,34);let i=new Mi(t);return[0,1,2].map(()=>{let r=new Rn(new Fi({map:i,transparent:!0,depthWrite:!1,opacity:0}));return r.scale.setScalar(.17),r.renderOrder=3,e.add(r),r})}var ZA=({protocol:e,hostname:t,host:n,port:i})=>e+"//"+(t==="127.0.0.1"?"localhost"+(i&&":"+i):n);function Jy(e,t,{pieces:n,box:i,tube:r,label:s,finished:o,toast:a,loud:l=()=>1}){let{g:c,dial:h}=qA(),u=YA(c);c.visible=!1,e.add(c);let d=null,f={now:null,next:[]},p=0,x=null,m=!1,g=-1,M=null,v=!1,y=0,T=0,S=()=>f.now,b=ZA(location),C={offline:"YouTube can\u2019t be reached just now",2:"The radio can\u2019t read that link",5:"That song can\u2019t play in this browser",100:"That video is private or gone. Press E at the radio for the next song",101:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song",150:"Its owner doesn\u2019t let that one play here. Press E at the radio for the next song"},w=R=>m&&x.contentWindow.postMessage(R,b);function _({id:R}){M=R;let P=()=>M&&S()?.id===M&&w({play:{id:M,video:S().video,since:p},volume:0});if(x)return P();x=document.createElement("iframe"),x.title="YouTube player",x.allow="autoplay; encrypted-media",x.referrerPolicy="strict-origin-when-cross-origin",x.src=b+"/player.html",window.addEventListener("message",({source:N,origin:D,data:U})=>{if(!(N!==x.contentWindow||D!==b||!U?.radio))if(U.open)m=!0,P();else{if(!M||U.id!==M)return;U.state===0?o(M):U.error&&a(C[U.error]||"That song couldn\u2019t play",6)}}),r.append(x)}function A(){M=null,w({stop:!0})}return{near:()=>Fx(d,t)&&Math.hypot(t.x-d.x,t.z-d.z),get song(){return S()},get next(){return f.next},get stamp(){return T},get away(){return v},tune(R){v=!R},update(R){R&&(R.now?.id!==f.now?.id&&(p=Date.now()-(R.now?.played||0)),f=R)},draw(R,P,N){d=xl(n()),c.visible=!!d;let D=d?Math.hypot(d.x-t.x,d.z-t.z):1/0,U=!!d&&!!S();if(d&&(c.position.set(d.x,d.y,d.z),c.rotation.y=.85),h.material.emissiveIntensity+=((U?1.5+.3*Math.sin(P*5):0)-h.material.emissiveIntensity)*Math.min(1,R*5),u.forEach((G,j)=>{let it=(P*.24+j/3)%1;G.visible=U,G.position.set(.16*Math.sin(it*5+j*2),.95+it*.75,.1),G.material.opacity=.8*Math.sin(it*Math.PI)}),T=U&&D<60?Math.floor(P*10):0,Date.now()-y<200)return;y=Date.now();let L=XA({song:S(),sound:N,away:v,far:D});L&&M!==S().id?_(S()):!L&&M&&A();let B=L?Math.min(100,Math.round(75*l()*Ox(D)*(t.under?.15:1))):-1;L&&B!==g&&w({volume:B}),g=m?B:-1,i.hidden=!L;let X=U?`${Wo(S())} \xB7 from ${S().by}${S().words?" \xB7 \u201C"+S().words+"\u201D":""}`:"";s.textContent!==X&&(s.textContent=X)}}}var jy=({what:e,title:t,by:n,from:i,note:r})=>`${e}: \u201C${t}\u201D by ${n} (${i})${r?", "+r:""}`;function Tu(e,t,{gain:n=1,side:i=0}={}){if(!(n>.001)||e.state!=="running")return;let r=e.currentTime,s=e.createGain(),o=e.createStereoPanner();s.gain.value=n,o.pan.value=i,s.connect(o).connect(e.destination);let a=(x,m,g,M)=>{let v=e.createOscillator(),y=e.createGain();v.type="triangle",v.frequency.setValueAtTime(m,x),v.frequency.exponentialRampToValueAtTime(m*.55,x+g),y.gain.setValueAtTime(M,x),y.gain.exponentialRampToValueAtTime(1e-4,x+g),v.connect(y).connect(s),v.start(x),v.stop(x+g)},l=t?.55:.3,c=Math.ceil(e.sampleRate*l),h=e.createBuffer(1,c,e.sampleRate),u=h.getChannelData(0);for(let x=0,m=0;x<c;x++)x<m||(u[x]=.5+Math.random()*.5,m=x+e.sampleRate/(42+50*(x/c)+Math.random()*22));let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain();d.buffer=h,f.type="bandpass",f.frequency.value=720,f.Q.value=5,p.gain.setValueAtTime(0,r),p.gain.linearRampToValueAtTime(.9,r+.05),p.gain.linearRampToValueAtTime(0,r+l),d.connect(f).connect(p).connect(s),d.start(r+.04),t?(a(r,1900,.035,.12),a(r+.012,260,.06,.2)):(a(r+.34,112,.2,.9),a(r+.345,310,.07,.35),a(r+.43,2100,.04,.14))}function Jr(e,t){if(!e)return 0;let n=e-t;return n>=6*6e4?1:n>0?.3+.7*n/(6*6e4):n>-72e4?.12*(1+n/72e4):0}function Qo(e,t){let n=Jr(e,t);if(n<=0)return 0;let i=e-t;return i>0?7+17*Math.sqrt(Math.min(1,i/(75*6e4))):3+33*n}var jr=e=>e.filter(t=>t.kind==="fire");function ta(e,t,n,i=2.4){let r=null,s=i;for(let o of jr(e)){let a=Math.hypot(o.x-t,o.z-n);a<=s&&(s=a,r=o)}return r}function Ky(e,t,n){let i=e.get(t)||0;return i<=n?(e.set(t,n+27e5),Jr(i,n)>0?"You blow on the embers and the fire catches":"You light the fire"):i-n>72e5-5*6e4?"The fire has all the wood it needs":(e.set(t,Math.min(n+72e5,i+18e5)),"You add wood to the fire")}var $A=10*6e4;var bp=(e,t)=>{let n=(e||0)-t;return n<=0?0:n>6e4?1:.35+.65*(n/6e4)};function Qy(e,t,n,i,r){if(t==="off"||t&&t===e.light&&t==="flashlight"){let s=e.light;return e.light=e.lightUntil=null,s==="torch"?"You put the torch out":s?"Flashlight off":"You carry no light"}if(t==="torch"){if(e.swimming||e.under)return"Not in the water";let s=ta(n,e.x,e.z);return!s||Jr(i.get(s.id),r)<=.13?"Light a torch at a burning fire":(e.light="torch",e.lightUntil=r+$A,"Torch lit \xB7 It burns for ten minutes")}return t!=="flashlight"?"Carry a torch or a flashlight, or say off":(e.light="flashlight",e.lightUntil=null,"Flashlight on")}function t1(e,t){if(e.light!=="torch")return"";let n=e.swimming||e.under;return!n&&bp(e.lightUntil,t)>0?"":(e.light=e.lightUntil=null,n?"The water put your torch out":"Your torch burned out")}var Au=({x:e,y:t,z:n,yaw:i,sit:r,crouch:s=0},o=1.42)=>{let a=Number.isFinite(r)?r:i,l=Number.isFinite(r)?.7:.45*s;return{x:e-.5*Math.sin(a)+.4*Math.cos(a),y:t+o-l,z:n-.5*Math.cos(a)-.4*Math.sin(a)}};var JA=new Yt({color:2304043,roughness:.5,metalness:.4}),jA=new ke({color:16774098}),KA=new te(.024,.032,.2,10),QA=new ar(.03,12);function e1(e){let t=new Map,n=new tl(16773590,0,48,.34,.55,1.1),i=new F;e.add(n,n.target);let r="";return{get stamp(){return r},draw(s,o,a=0,l=0){let c=s.filter(d=>d.light==="flashlight");for(let[d,f]of t)c.some(p=>p.id===d)||(e.remove(f),t.delete(d));let h=Math.max(Kt.night.value,Kt.dusk.value*.8,.08);c.sort((d,f)=>Math.hypot(d.x-o.x,d.z-o.z)-Math.hypot(f.x-o.x,f.z-o.z)),c.forEach(d=>{if(!t.has(d.id)){let x=new Mt,m=new gt(KA,JA),g=new gt(QA,jA);m.rotation.x=Math.PI/2,g.position.z=-.101,g.rotation.y=Math.PI,x.add(m,g),x.rotation.order="YXZ",e.add(x),t.set(d.id,x)}let f=t.get(d.id),p=Au(d,1.3);f.position.set(p.x,p.y,p.z),f.rotation.set(d.look||0,Number.isFinite(d.sit)?d.sit:d.yaw,0)});let u=1;for(let d of[0,1]){let f=c[d];if(!f){Kt.beams.value[d].set(0,-999,0,0);continue}let p=t.get(f.id);i.set(0,0,-1).applyEuler(p.rotation);let x=f.id==="me"?1-a*(.45+.55*Math.max(0,Math.sin(l*23)*Math.sin(l*7.3)>.25?1:Math.sin(l*3.1))):1;d||(u=x),Kt.beams.value[d].set(p.position.x,p.position.y,p.position.z,h*x),Kt.beamsTo.value[d].copy(i),d||(n.position.copy(p.position),n.target.position.copy(p.position).addScaledVector(i,5))}n.intensity=c.length?22*h*u:0,r=(a>0&&c.length?Math.floor(l*30):"")+c.map(d=>[d.id,d.x.toFixed(2),d.z.toFixed(2),d.yaw.toFixed(3),(d.look||0).toFixed(3)].join()).join(";")}}}var Hi=64,n1=new Uint8Array(Hi*Hi*4);for(let e=0;e<Hi;e++)for(let t=0;t<Hi;t++){let n=Math.min(1,Math.hypot(t-(Hi-1)/2,e-(Hi-1)/2)/(Hi/2)),i=(1-n)**2*.75+(1-n)**9*.25;n1.set([255,255,255,255*i],4*(t+Hi*e))}var Tp=new Oi(n1,Hi,Hi);Tp.magFilter=rn;Tp.needsUpdate=!0;var bl=new Fi({map:Tp,color:16755021,transparent:!0,opacity:0,depthWrite:!1,blending:Or});function Sl(e){let t=bl.clone();return t.color.set(e),t.visible=!0,t}var i1=new Set,tE=({night:e,dusk:t})=>Math.min(1,Math.max(e,(t-.35)*.9,0));function Tl(e,t,n,i,r){let s=new Rn(bl);return s.position.set(t,n,i),s.scale.setScalar(r),s.renderOrder=3,e.add(s),s}var eE=e=>wt((e-7)/9)*(1-wt((e-45)/45)),Sp=7,r1=0;function ea(e,t,n,i,r,s=()=>r1,o=1){let a=bl.clone(),l=new Rn(a),c=new F;a.visible=!0;let h=-1e9,u=!1;return l.position.set(t,n,i),l.scale.setScalar(r),l.renderOrder=4,l.layers.set(1),l.onBeforeRender=(d,f,p)=>{c.setFromMatrixPosition(l.matrixWorld);let x=p.position.distanceTo(c),m=s()*eE(x/o);if(m<=0||p.position.y<=0){a.opacity=0;return}let g=performance.now();g-h>250&&(h=g,u=cp(p.position,c)),a.opacity=u?.5*m:0,c.sub(p.position).multiplyScalar(Sp/x).add(p.position),l.matrixWorld.makeScale(r*Sp/x,r*Sp/x,1).setPosition(c)},e.add(l),l}var s1=e=>i1.add(e);function o1(e){let t=tE(e);r1=t,bl.opacity=.85*t,bl.visible=t>.01;for(let n of i1)n.emissiveIntensity=.5*t}var nE=5,iE=e=>e*.6,rE=e=>xf(e)==="new moon"&&(e.hour>=20||e.hour<4.7),sE=4,oE=14,aE=4.6,Ap=5.4,lE=3.2,cE=8.2,hE=3.4,a1=1.3,uE=25,fE=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0)/4294967296,Wn=(e,t,n)=>t+(n-t)*fE(e),u1=({seed:e=31}={})=>({seed:e,left:0,list:[],next:0,wait:8,caught:[],times:0,sparing:new Map});function Ep(e,t){if(e.light!=="flashlight")return!1;let n=t.x-e.x,i=t.z-e.z,r=Math.hypot(n,i);return r>36?!1:r<.6?!0:(-n*Math.sin(e.yaw)-i*Math.cos(e.yaw))/r>.955&&Math.abs((e.look||0)-Math.atan2((t.y??0)+.6-(e.y??0)-1.3,r))<.42}var l1=(e,t)=>e.some(n=>{let i=t.x-n.x,r=t.z-n.z,s=Math.hypot(i,r)||1;return s<40&&(-i*Math.sin(n.yaw)-r*Math.cos(n.yaw))/s>.35});function Cp(e,t){if(t.gentle)return 0;let n=9;for(let i of e)i.eyes==="yellow"&&(n=Math.min(n,Math.hypot(i.x-t.x,i.z-t.z)));return Math.max(0,Math.min(1,(9-n)/3))}var f1=(e,t,n)=>t.light==="torch"?3e3*n*Cp(e,t):0,na=5,dE=2.5;function d1(e){return e.cooties=Math.min(na,(e.cooties||0)+1),e.washed=0,e.cooties>=na}function p1(e,t,n){return e.cooties?n?(e.washed=(e.washed||0)+t,e.washed<dE?"":(e.cooties=e.washed=0,"All clean. No more cooties")):(e.washed=0,e.thirst=Math.max(0,e.thirst-.07*e.cooties*t),e.hunger=Math.max(0,e.hunger-.07*e.cooties*t),""):""}var ia=(e,t,n=0)=>e.find(i=>Math.hypot(t.x-i.x,t.z-i.z)<i.r+n),Rp=(e,t,n)=>Y(t,n)>.8&&!Is(e.pieces,t,n);function pE(e,t,n){for(let i=0;i<12;i++){let r=Wn(e,0,Math.PI*2),s=Wn(e,21,33),o={x:t.x+Math.sin(r)*s,z:t.z+Math.cos(r)*s};if(!Rp(e,o.x,o.z)||ia(n,o,2))continue;let a=e.next++;e.list.push({id:"oogle-"+a,n:a,...o,yaw:0,pace:0,held:0,mood:"creeping",after:t.id,turn:r,size:Wn(e,.75,1.35),eyes:a%3===1?"red":"yellow",goal:null,stay:0,seen:0,fuse:null,rest:Wn(e,4,9)});return}}function mE(e,t,n,i){let[r,s]=t.eyes==="yellow"&&n.light==="flashlight"?[5,9]:[6.5,13],o=null;for(let a=0;a<8;a++){let l=Math.atan2(t.x-n.x,t.z-n.z)+Wn(e,-1.5,1.5),c=Wn(e,r,s),h={x:n.x+Math.sin(l)*c,z:n.z+Math.cos(l)*c,tree:!1},u=ia(i,h,.9);if(u){let f=h.x-u.x,p=h.z-u.z,x=Math.hypot(f,p)||1,m=u.r+Wn(e,.9,3);h={x:u.x+f/x*m,z:u.z+p/x*m,tree:!1}}let[d]=hu(h.x,h.z,3).sort((f,p)=>Math.hypot(f.x-h.x,f.z-h.z)-Math.hypot(p.x-h.x,p.z-h.z));if(d){let f=Math.atan2(d.x-n.x,d.z-n.z),p=d.radius+.55;h={x:d.x+Math.sin(f)*p,z:d.z+Math.cos(f)*p,tree:!0}}if(!(!Rp(e,h.x,h.z)||ia(i,h,.5))&&(o=h,h.tree))break}return o}var gE=(e,t,n)=>!t.light&&!t.gentle&&Y(t.x,t.z)>.1&&!ia(n,t)&&!Is(e.pieces,t.x,t.z);function c1(e,t,n,i){e.caught.push({n:++e.times,who:n.id,how:i,eyes:t.eyes,at:e.clock}),e.sparing.set(n.id,e.clock+uE);for(let r of e.list)if(Math.hypot(r.x-n.x,r.z-n.z)<14){let s=Math.atan2(r.x-n.x,r.z-n.z)+Wn(e,-.5,.5);Object.assign(r,{goal:{x:r.x+Math.sin(s)*14,z:r.z+Math.cos(s)*14},mood:"fleeing",stay:3.2,fuse:null,rest:Wn(e,6,16)})}}function xE(e,t,n,i){if(e.wait-=i,e.clock=(e.clock||0)+i,e.caught=e.caught.filter(r=>e.clock-r.at<6),e.list=e.list.filter(r=>{let s=t.find(o=>o.id===r.after);return s&&Math.hypot(s.x-r.x,s.z-r.z)<60}),e.wait<=0&&e.list.length<oE){e.wait=Wn(e,9,22);let[r]=t.map(s=>({p:s,n:e.list.filter(o=>Math.hypot(o.x-s.x,o.z-s.z)<40).length})).filter(s=>s.n<sE).sort((s,o)=>s.n-o.n);r&&pE(e,r.p,n)}for(let r of e.list){let s=t.filter(p=>!p.gentle&&Math.hypot(p.x-r.x,p.z-r.z)<30),o=(s.length?s:t).reduce((p,x)=>Math.hypot(x.x-r.x,x.z-r.z)<Math.hypot(p.x-r.x,p.z-r.z)?x:p),a=Math.hypot(o.x-r.x,o.z-r.z);r.after=o.id,r.pace=0,r.rest-=i,r.yaw=Math.atan2(r.x-o.x,r.z-o.z);let l=ia(n,r,.4);if(l){let p=r.x-l.x,x=r.z-l.z,m=Math.hypot(p,x)||1;Al(e,r,{x:l.x+(p||1)/m*(l.r+2),z:l.z+x/m*(l.r+2)},hE,i),Object.assign(r,{mood:"shrinking",goal:null,fuse:null});continue}if(t.some(p=>Ep(p,{...r,y:Y(r.x,r.z)}))&&(r.held=.5),r.held>0){r.held-=i,Object.assign(r,{mood:"frozen",goal:null,stay:0,fuse:null});continue}if(r.mood==="fleeing"){if(r.stay-=i,r.stay>0&&Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.5){Al(e,r,r.goal,Ap,i,n);continue}Object.assign(r,{mood:"creeping",goal:null})}let c=l1(t,r),h=r.rest<=0&&!o.gentle&&!((e.sparing.get(o.id)||0)>e.clock),u=h&&gE(e,o,n),d=h&&!u&&r.eyes==="yellow"&&o.light==="flashlight"&&!l1([o],r);if(u||d){if(a<a1){c1(e,r,o,u?"pounce":"snatch");continue}if(a>7.5&&r.fuse===null){Al(e,r,o,Ap,i,n),r.mood="running";continue}if(r.fuse??=Wn(e,1,2.4),r.fuse-=i,r.fuse>0){r.mood="crouching";continue}if(Al(e,r,o,cE,i,n),r.mood="pouncing",Math.hypot(o.x-r.x,o.z-r.z)<a1){c1(e,r,o,u?"pounce":"snatch");continue}r.fuse<-3&&Object.assign(r,{fuse:null,rest:Wn(e,4,8),goal:null});continue}if(r.fuse=null,r.seen=c?r.seen+i:0,r.goal||Object.assign(r,{goal:mE(e,r,o,n),stay:Wn(e,2,6)}),!r.goal){r.mood="staring";continue}if(Math.hypot(r.goal.x-r.x,r.goal.z-r.z)>.4){let p=r.x,x=r.z;Al(e,r,r.goal,a>24?lE:r.eyes==="red"&&!c?Ap:aE,i,n),r.mood="darting",Math.hypot(r.x-p,r.z-x)<.1&&(r.stay-=i)<0&&(r.goal=null);continue}r.stay-=i,r.mood=r.seen>1.1?"hiding":"staring",(r.stay<=0||r.seen>4.5)&&(r.goal=null)}}function Al(e,t,n,i,r,s=[]){let o=n.x-t.x,a=n.z-t.z,l=Math.hypot(o,a);if(l<.01)return;let c=Math.min(l,i*r),h=t.x,u=t.z;Tn(t,o/l*c,a/l*c,e.walls),(!Rp(e,t.x,t.z)||ia(s,t,.4))&&Object.assign(t,{x:h,z:u});let d=Math.hypot(t.x-h,t.z-u);t.pace=d/r}function yE(e,t,n,i,r,{pieces:s=[],walls:o=[]}={}){if(!rE(r)){e.list=[],e.caught=[],e.wait=8;return}e.pieces=s,e.walls=o;let a=t.filter(c=>!c.swimming),l=[...n.map(c=>({x:c.x,z:c.z,r:iE(c.reach)})),...t.filter(c=>c.light==="torch").map(c=>({x:c.x,z:c.z,r:nE}))];if(!a.length)return void(e.list=[]);for(e.left+=Math.min(i,2);e.left>=.25;)e.left-=.25,xE(e,a,l,.25)}var h1="me";function m1(e,t,n,i,r,{busy:s=!1,...o}={}){return yE(e,[{id:h1,x:t.x,z:t.z,y:t.y,yaw:t.yaw,look:t.look,light:t.light,gentle:t.gentle||s,swimming:t.swimming||t.under||!!t.afloat||!!t.wing?.up}],n,i,r,o),ME(e,h1)}var Eu=e=>Math.round(e*100)/100,ME=(e,t)=>e.caught.filter(n=>n.who===t).map(({n,how:i,eyes:r})=>({n,how:i,eyes:r})),g1=e=>e.list.map(t=>({id:t.id,n:t.n,x:Eu(t.x),z:Eu(t.z),yaw:Eu(t.yaw),size:Eu(t.size),eyes:t.eyes,mood:t.mood}));var vE=new Yt({color:461066,roughness:.16,metalness:.25}),_E=new ke({color:16769597}),wE=new ke({color:16722450}),bE=new ke({color:329220}),Ip=new Ye(1,18,14),Cu={yellow:Sl(16765498),red:Sl(16726556)};Cu.yellow.opacity=.2;Cu.red.opacity=.26;function SE({n:e,size:t,eyes:n}){let i=new Mt,r=new Mt,s=[];i.add(r);let o=(h,u,d,f,p,x)=>{let m=new gt(Ip,vE);return m.position.set(h,u,d),m.scale.set(f,p,x),r.add(m),m};o(0,.42,0,.42,.5,.38),o(.03,.8,.02,.27,.3,.25),o(0,.05,.05,.64,.07,.58);let a=[o(-.33,.4,-.12,.09,.17,.09),o(.34,.33,.1,.1,.2,.1)],l=n==="red",c=(h,u,d)=>{let f=new Mt,p=new gt(Ip,l?wE:_E),x=new gt(Ip,bE),m=new Rn(Cu[n]||Cu.yellow);p.scale.set(d*(l?1.12:.86),d*(l?.66:1.22),d*.5),x.position.z=-d*.4,f.rotation.z=l?h<0?-.42:.42:0,f.r=d,m.scale.setScalar(d*5),m.renderOrder=3,f.add(p,x,m),f.position.set(h,u,-.27),r.add(f),s.push(f),f.pupil=x};return c(-.135,.8,.125),c(.135,.82,.112),e%6===2&&c(.02,.56,.075),i.scale.setScalar(t),i.tall=1,i.pose=(h,u,d)=>{let f=u*1.7+e*2.1,p=d||h.mood==="frozen",x=p?1:{hiding:.3,crouching:.55+.05*Math.sin(u*22),darting:.8,running:.85,fleeing:.75,pouncing:1.45}[h.mood]??1;if(i.tall+=(x-i.tall)*.16,!p){let m=1/Math.sqrt(i.tall);r.scale.set(m*(1+.05*Math.sin(f)),i.tall*(1+.07*Math.sin(f*1.3+1)),m*(1+.05*Math.cos(f))),r.position.y=h.mood==="pouncing"?Math.min(.7,r.position.y+.07):r.position.y*.8,r.rotation.x=h.mood==="pouncing"?-.5:h.mood==="running"||h.mood==="darting"?-.22:0,r.rotation.z=.07*Math.sin(f*.7),a.forEach((g,M)=>g.position.y=.42-.3*((u*.13+M*.5+e*.37)%1))}s.forEach((m,g)=>{let M=(u*.23+e*.31+g*.013)%1;m.scale.y=p?1.25:M<.03?.08:1;let v=m.r*(p?.4:1);m.pupil.scale.set(v*(l?.17:.4),v*(l?.62:.5),m.r*.3)})},i}function x1(e,t,n,{world:i,caught:r}){let s=pn(10),o=new Map,a=null,l=0,c=[],h=null,u=()=>1,d=0;function f(g){let M=h.currentTime,v=h.createOscillator(),y=h.createGain(),T=h.createStereoPanner(),S=Math.hypot(g.x-t.x,g.z-t.z),b=70+60*Math.random(),C=.3*u()/(1+(S/4)**2);C<.002||(T.pan.value=.8*((g.x-t.x)*Math.cos(t.yaw)-(g.z-t.z)*Math.sin(t.yaw))/Math.max(1.5,S),v.frequency.setValueAtTime(b,M),v.frequency.exponentialRampToValueAtTime(b*2.6,M+.13),y.gain.setValueAtTime(0,M),y.gain.linearRampToValueAtTime(C,M+.02),y.gain.exponentialRampToValueAtTime(1e-4,M+.17),v.connect(y).connect(T).connect(h.destination),v.start(M),v.stop(M+.2))}let p=document.createElement("div");p.id="got",p.innerHTML="<i></i><i></i>",document.body.append(p);function x(){if(h?.state!=="running")return;let g=h.currentTime,M=h.createOscillator(),v=h.createGain();M.frequency.setValueAtTime(52,g),M.frequency.exponentialRampToValueAtTime(210,g+.16),M.frequency.exponentialRampToValueAtTime(45,g+.5),v.gain.setValueAtTime(0,g),v.gain.linearRampToValueAtTime(.75*u(),g+.03),v.gain.exponentialRampToValueAtTime(1e-4,g+.62),M.connect(v).connect(h.destination),M.start(g),M.stop(g+.65)}let m=null;return{start(g){g||(a=u1({seed:Date.now()>>>0}))},listen(g,M){h=g,u=M},got(g=[]){let M=g.at(-1)?.n??0,v=m!==null&&M>m?g.at(-1):null;return m=Math.max(m??0,M),v?(x(),v.how==="pounce"&&(p.className="",p.offsetWidth,p.className=v.eyes),v.how):null},update(g,M=performance.now()){s.feed(g||[],M)},get stamp(){return l},get list(){return c},lurking:()=>a?.list??[],hunger:()=>Cp(c,t),draw(g,M,v=0){if(a){let{flames:T,time:S,...b}=i();r(m1(a,{...t,look:v},T,g,S,b)),s.feed(g1(a),performance.now()-a.left*1e3)}let y=new Set;c=s.list();for(let T of c){y.add(T.id);let S=o.get(T.id),b=!S;b&&(S=SE(T),o.set(T.id,S),e.add(S));let C=!b&&Ep({...t,look:v},S.position);(b||!C||Math.hypot(T.x-S.position.x,T.z-S.position.z)>1.5)&&S.position.set(T.x,n(T.x,T.z),T.z),S.rotation.y=T.yaw,S.pose(T,M,C)}for(let[T,S]of o)y.has(T)||(e.remove(S),o.delete(T));if(h?.state==="running"&&o.size&&M>d){d=M+1.2+4*Math.random();let T=[...o.values()];f(T[Math.floor(Math.random()*T.length)].position)}l=o.size?Math.floor(M*12):0}}}var TE=150,AE=82,Pp=(e,t,n,i,r)=>jr(e).some(s=>{let o=Qo(t.get(s.id),r);return o>0&&Math.hypot(s.x-n,s.z-i)<Math.max(3,o*.6)});function EE({ground:e,wet:t,night:n=0,fire:i,roof:r,torch:s}){let o=(l,c)=>l+(c-l)*n;if(t)return-o(.28,.5);if(i)return 2.2;let a=e>TE?o(.12,.3):e>AE?o(0,.12):0;return a>0?-a*(r?.25:1)*(s?.55:1):r?.6:.25}function y1(e,t,n){let i=e.warmth??100;return e.hardy?(e.warmth=100,""):(e.warmth=Math.max(0,Math.min(100,i+EE(n)*t)),e.warmth<=0?"frozen":i>20&&e.warmth<=20?"You\u2019re freezing \xB7 Get to a fire":i>50&&e.warmth<=50?"You\u2019re getting cold \xB7 A fire would help":"")}var Ru=100,M1=8;function CE(e){return[[e.air<=0,12,"You ran out of air","You need air!"],[!e.hardy&&e.warmth<=0,3,"You got too cold","The cold is hurting you \xB7 Find a fire"],[e.cooties>=na,3,"Too many cooties","The cooties are hurting you \xB7 Run for the water"],[e.thirst<=0,2,"You had nothing to drink","You\u2019re parched, and it hurts \xB7 Find water"],[e.hunger<=0,1.2,"You had nothing to eat","You\u2019re starving, and it hurts \xB7 Find food"]].filter(([t])=>t)}function El(e,t,n){return t>0?(e.health=Math.max(0,(e.health??Ru)-t),e.sore=M1,e.hurtBy=n,e.health<=0):!1}var v1=e=>Math.max(0,(e-15)*7);function _1(e,t,{fire:n=!1,roof:i=!1}={}){let r=e.health??Ru,s=CE(e);if(e.health=r,e.sore=Math.max(0,(e.sore||0)-t),s.length?(e.health=Math.max(0,r-s.reduce((a,[,l])=>a+l,0)*t),e.sore=M1):!e.sore&&e.thirst>20&&e.hunger>20&&(e.health=Math.min(Ru,r+(n?2:i?1.2:.6)*t)),e.health<=0)return{died:s[0]?.[2]??e.hurtBy??"You were badly hurt"};if(r>25&&e.health<=25)return{say:"You\u2019re badly hurt \xB7 Get somewhere safe"};let o=e.trouble;return e.trouble=s[0]?.[2]??"",s.length&&e.trouble!==o?{say:s[0][3]}:{}}var w1=()=>({health:Ru,thirst:100,hunger:100,warmth:100,cooties:0,washed:0,sore:0,trouble:"",flask:0,sit:null});function b1(e,t,n,i=!1){let r=[];if(i)return{says:r,died:""};e.light==="torch"&&(e.lightUntil-=f1(n.thieves,e,t));let s=p1(e,t,n.wet);s&&r.push([s,3]);let o=y1(e,t,{...n,torch:e.light==="torch"});o&&o!=="frozen"&&r.push([o,4]);let{say:a,died:l}=_1(e,t,n);return a&&r.push([a,4]),{says:r,died:l||""}}var S1=18e6/24e3,IE=460,PE=600,zp=520,Dp=1500,zE=.1,DE=.3,me=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Pu=(e,t)=>Math.atan2(-e,-t),T1=(e,t=3e3)=>{let n=new Map;return(i,r)=>{let s=i+","+r;return n.has(s)||(n.size>=t&&n.clear(),n.set(s,e(i,r))),n.get(s)}},A1=(e,t)=>Math.hypot(Y(e+3,t)-Y(e-3,t),Y(e,t+3)-Y(e,t-3))/6;function zu(e,t,n,i,r,s){let o=null,a=0;for(let l=0;l<r;l++){let c=Tt(l+i,17)*Math.PI*2,h=Math.sqrt(Tt(l+i,29))*n,u={x:e+Math.sin(c)*h,z:t+Math.cos(c)*h},d=s(u.x,u.z);d>a&&([o,a]=[u,d])}return o}var kE=(e,t)=>{let n=Y(e,t);return n>1.5&&n<125&&A1(e,t)<.35?1.6-qe(e,t):-1},E1=(e,t)=>{let n=Y(e,t);return n>2&&n<112&&A1(e,t)<.5&&qe(e,t)>.52?qe(e,t):-1},C1=(e,t)=>{let n=Math.ceil(me(e,t)/12);for(let i=0;i<=n;i++)if(Y(e.x+(t.x-e.x)*i/n,e.z+(t.z-e.z)*i/n)<.05)return!1;return!0};function LE(e,t,n){for(let i=10;i<=n;i+=10)for(let r=0,s=Math.ceil(i/2.5);r<s;r++){let o=r/s*Math.PI*2,a={x:e+Math.sin(o)*i,z:t+Math.cos(o)*i},l=Y(a.x,a.z);if(l>.05&&l<.7&&C1({x:e,z:t},a))return a}return null}var UE=T1((e,t)=>{if(Tt(e*73+5,t*131+9)>DE)return null;let n=(e+.25+.5*Tt(e,t*7+1))*zp,i=(t+.25+.5*Tt(e*7+1,t))*zp,r=e*7349+t*9151|0;if(Math.hypot(n,i)<520)return null;let s=zu(n,i,170,r,26,kE);if(!s)return null;let o=zu(s.x,s.z,230,r+400,30,(l,c)=>C1(s,{x:l,z:c})?E1(l,c):-1),a=o&&LE(s.x,s.z,340);return a?{key:`elk:${e},${t}`,kind:"elk",salt:r,graze:s,bed:o,drink:a,early:(Tt(r,41)-.5)*4,gut:.8+.5*Tt(r,43),count:6+Math.floor(Tt(r,3)*8)}:null}),NE=T1((e,t)=>{if(Tt(e*211+3,t*97+21)>.8)return null;let n=(e+.3+.4*Tt(e,t*5+2))*Dp,i=(t+.3+.4*Tt(e*5+2,t))*Dp,r=e*6131+t*3571+77|0;if(Math.hypot(n,i)<1e3)return null;let s=zu(n,i,260,r,30,E1);if(!s)return null;let o=[];for(let a=0;a<6;a++){let l=a/6*Math.PI*2+Tt(r,a),c=330+260*Tt(r,a+9),h=zu(s.x+Math.sin(l)*c,s.z+Math.cos(l)*c,90,r+50*a,14,(u,d)=>Y(u,d)>1.5&&Y(u,d)<170?1+Tt(u|0,d|0):-1);h&&o.push(h)}return o.length>2?{key:`wolf:${e},${t}`,kind:"wolf",salt:r,den:s,round:o,early:(Tt(r,41)-.5)*3,gut:.8+.5*Tt(r,43),count:3+Math.floor(Tt(r,3)*3)}:null}),Kr=(e,t,n)=>t<n?e>=t&&e<n:e>=t||e<n;function FE(e,t){let n=(t+e.home.early+24)%24;if(e.home.kind==="wolf")return e.hunger<28||e.tired>30&&Kr(n,9,17)&&e.hunger<80||e.tired>92?"rest":"roam";let i={graze:e.hunger+(Kr(n,4.5,9)||Kr(n,16,20)?24:0),drink:e.thirst*1.15+(Kr(n,18,20.5)||Kr(n,5,6.5)?12:0),rest:e.tired+(Kr(n,10.5,15)?26:0)+(Kr(n,21,4)?34:0)};return e.doing&&(i[e.doing]+=16),Object.entries(i).sort((r,s)=>s[1]-r[1])[0][0]}var OE=e=>e.home.kind==="wolf"?e.doing==="rest"?e.home.den:e.home.round[e.leg%e.home.round.length]:{graze:e.home.graze,drink:e.home.drink,rest:e.home.bed}[e.doing],BE=e=>e.home.kind==="wolf"?1.9:1.15;function kp(e,t,n){let i=FE(e,n);i!==e.doing&&(e.doing=i);let r=OE(e),s=me(e,r),o=Math.min(s,BE(e)*t*S1);s>.01&&(e.x+=(r.x-e.x)/s*o,e.z+=(r.z-e.z)/s*o),e.there=s-o<4;let a=e.home.kind==="wolf",l=e.there?e.doing:"walk";a?(e.there&&e.doing==="roam"&&e.leg++,e.hunger+=3*e.home.gut*t,e.tired+=(l==="rest"?-13:4.5)*t,e.asleep&&e.hunger>62&&Tt(e.home.salt+Math.floor(e.total*10),5)<.02&&(e.hunger=4)):(e.hunger+=(l==="graze"?-15:6.5*e.home.gut)*t,e.thirst+=(l==="drink"?-260:l==="walk"?8:5.5)*t,e.tired+=(l==="rest"?-14:6)*t);for(let c of["hunger","thirst","tired"])e[c]=wt(e[c],0,100);e.total+=t}var R1=({day:e,hour:t})=>e*24+t;function VE(e,t){let n=R1(t),i=(Math.floor(n/24)-1)*24,r=e.salt+i,s=e.graze??e.den,o={home:e,asleep:!0,x:s.x,z:s.z,total:i,leg:Math.floor(Tt(r,1)*6),hunger:Tt(r,2)*60,thirst:Tt(r,3)*50,tired:Tt(r,4)*50,doing:null,there:!1};return I1(o,n),o}function I1(e,t){for(;e.total<t-1e-6;)kp(e,Math.min(zE,t-e.total),e.total%24)}var P1=({seed:e=1}={})=>({seed:e,groups:new Map,next:1,left:0,bites:[],times:0,scent:0,resting:new Map}),Vs=e=>(e.seed=Math.imul(e.seed,1664525)+1013904223>>>0,e.seed/4294967296);function GE(e,t){if(t.asleep=!1,t.members){for(let n of t.members)Object.assign(n,Du(t,n),{pace:0,mood:"calm",stamina:100,yaw:Vs(e)*6.28});return}t.members=Array.from({length:t.home.count},(n,i)=>{let r=t.home.kind==="wolf",s=r?"wolf":i===0?"bull":i>t.home.count-3?"calf":"cow",o={id:1e5+e.next++,kind:s,n:i,a:i*2.4+Tt(t.home.salt,i),r:(r?2.2:3.4)*Math.sqrt(i+.6),hp:100,stamina:100,old:!r&&i===1,pace:0,mood:"calm",yaw:Vs(e)*6.28,size:.92+.16*Tt(t.home.salt+i,8),rest:0};return Object.assign(o,Du(t,o))})}var Du=(e,t)=>({x:e.x+Math.sin(t.a)*t.r,z:e.z+Math.cos(t.a)*t.r});function HE(e,t){for(let[n,i,r]of[[zp,UE,520],[Dp,NE,1100]])for(let s=Math.floor((e.x-r)/n);s<=Math.floor((e.x+r)/n);s++)for(let o=Math.floor((e.z-r)/n);o<=Math.floor((e.z+r)/n);o++){let a=i(s,o);a&&t.set(a.key,a)}}function Bs(e,t,n,i,r){let s=t.x-e.x,o=t.z-e.z,a=Math.hypot(s,o);if(a<.05)return void(e.pace=0);let l=Math.min(a,n*i),c=e.snag>0?e.lean:0;e.snag=Math.max(0,(e.snag||0)-i);for(let h of[c,0,.7,-.7,1.4,-1.4,2.2,-2.2]){let u=Math.atan2(s,o)+h*(e.n%2?1:-1),d=Math.sin(u)*l,f=Math.cos(u)*l;if(Y(e.x+d,e.z+f)<(e.mood==="leaving"?-.8:.02))continue;let p={x:e.x,z:e.z};Tn(e,d,f,r);let x=me(e,p);if(x<l*.35&&h!==-2.2){Object.assign(e,p);continue}h&&h!==c&&Object.assign(e,{snag:.8,lean:h}),e.pace=x/i,x>.02&&(e.yaw=Pu(e.x-p.x,e.z-p.z));return}e.pace=0}var Rl=e=>({x:e.reduce((t,n)=>t+n.x,0)/e.length,z:e.reduce((t,n)=>t+n.z,0)/e.length}),WE=e=>e.under?0:e.seated?13:e.crouch>.5?17:e.pace>5?62:e.pace>.3?40:30;function XE(e,t,n,i,r,s,o,a){let l=Rl(t.members),c=null,h=1/0,u=null,d=(f,p)=>{let x=1/0;for(let m of t.members)x=Math.min(x,me(m,f));x<p&&x<h?[c,h]=[f,x]:x<p*1.8&&Go(l.x,l.z,f.x,f.z)&&(u=f)};t.ran=t.flee?(t.ran||0)+r:Math.max(0,(t.ran||0)-r*.5);for(let f of n)d(f,WE(f)*(t.ran>14&&!(f.pace>.3)?.3:1));for(let f of i)d(f,f.hunting?62:20);if(c&&(t.flee={from:{x:c.x,z:c.z},left:5}),t.flee){t.flee.left-=r;let f=Math.atan2(l.x-t.flee.from.x,l.z-t.flee.from.z);for(let p of t.members){let x=Math.atan2(p.x-t.flee.from.x,p.z-t.flee.from.z),m=me(p,t.flee.from)<48,g=m?x:f+.45*Math.sin(x-f),M=m?0:.5,v=(p.stamina>20?11:p.stamina>2?8:5)*(p.kind==="calf"?.94:p.old?.93:1)*(.7+.3*(p.hp/100));p.stamina=Math.max(0,p.stamina-3.4*r),p.mood="leaving",p.lying=!1,Bs(p,{x:p.x+Math.sin(g)*30+(l.x-p.x)*M,z:p.z+Math.cos(g)*30+(l.z-p.z)*M},v,r,a)}Object.assign(t,Rl(t.members)),t.tired=Math.min(100,t.tired+.4*r),t.thirst=Math.min(100,t.thirst+.3*r),t.flee.left<=0&&(t.flee=null),t.total+=s;return}u?t.total+=s:kp(t,s,o);for(let f of t.members){f.stamina=Math.min(100,f.stamina+3*r),f.hp=Math.min(100,f.hp+.05*r);let p=Du(t,f),x=me(f,p);if(u){f.pace=0,f.mood="watching",f.yaw=Pu(u.x-f.x,u.z-f.z);continue}t.there&&t.doing==="graze"&&(f.rest-=r)<0&&(f.rest=6+Vs(e)*16,f.a+=(Vs(e)-.5)*.9,f.r=wt(f.r+(Vs(e)-.5)*4,1.5,17)),x>(t.there?1.2:3)?(Bs(f,p,t.there?1:Math.min(3.2,1.25+x*.12),r,a),f.lying=!1,f.mood="walking"):(f.pace=0,f.lying=t.there&&t.doing==="rest"&&f.n%6!==5,f.mood=t.there?t.doing==="drink"?"drinking":t.doing==="graze"||f.lying?"grazing":"alert":"walking")}}var Iu=e=>!e.gentle&&!e.safe&&!e.under&&!e.swimming;function qE(e,t,n,i,r,s,o,a){let l=Rl(t.members),c=Kr(o,19.5,5);t.weary=Math.max(0,(t.weary||0)-r);for(let f of t.members)f.hp=Math.min(100,f.hp+.1*r);if(t.spooked>0){t.spooked-=r,t.hunt=null;let f=Math.atan2(l.x-t.fled.x,l.z-t.fled.z);for(let p of t.members)p.mood="uneasy",p.lying=!1,me(p,t.fled)<150?Bs(p,{x:p.x+Math.sin(f+(p.n-1)*.2)*30,z:p.z+Math.cos(f+(p.n-1)*.2)*30},10,r,a):p.pace=0;Object.assign(t,Rl(t.members)),t.total+=s;return}let h=n.filter(f=>!f.under&&me(f,l)<130).sort((f,p)=>me(f,l)-me(p,l)),u=h.find(f=>Iu(f)&&me(f,l)<85);if(t.hunt?.who&&!n.some(f=>f.id===t.hunt.who&&me(f,l)<140&&Iu(f))&&(t.hunt=null),t.hunt?.elk&&(t.hunt.elk.hp<=0||me(t.hunt.elk,l)>190||n.some(f=>me(f,t.hunt.elk)<55))&&(t.hunt=null),t.hunt&&(t.hunt.left-=r)<0&&(t.hunt=null,t.weary=100),!t.hunt&&!t.weary){let f=c?52:74;if(u&&t.hunger>f)t.hunt={who:u.id,left:80,lunge:9};else if(t.hunger>48){let p=null,x=150;for(let m of i)for(let g of m.members){let M=me(g,l)+g.hp*.25+g.stamina*.2-(g.kind==="calf"||g.old?12:0);M<x&&!n.some(v=>me(v,g)<70)&&([p,x]=[g,M])}p&&(t.hunt={elk:p,left:48})}}if(t.hunt){let f=t.hunt.who&&n.find(x=>x.id===t.hunt.who),p=f||t.hunt.elk;if(f){let x=n.filter(g=>g!==f&&me(g,f)<14).length,m=f.light==="torch"?9:6.5;if(t.hunt.lunge-=r/(1+x*.8),t.hunt.lunge<=0&&f.light!=="torch"&&!t.members.some(g=>g.lunging)){let g=t.members.reduce((M,v)=>me(M,f)<me(v,f)?M:v);me(g,f)<14&&(g.lunging=2.4),t.hunt.lunge=3.6+Vs(e)*2.6}for(let g of t.members){if(g.mood="uneasy",g.lying=!1,g.lunging>0){g.lunging-=r,Bs(g,f,12,r,a),me(g,f)<1.5&&(e.bites.push({n:++e.times,who:f.id,amount:13,left:8}),g.lunging=0),g.lunging<=0&&(g.lunging=0);continue}let M=g.a+(t.hunt.turn=(t.hunt.turn||0)+r*.02),v={x:f.x+Math.sin(M)*m,z:f.z+Math.cos(M)*m},y=me(g,v);y>.8?Bs(g,v,y>12?11:y>4?8:3,r,a):(g.pace=0,g.yaw=Pu(f.x-g.x,f.z-g.z))}}else for(let x of t.members){x.lying=!1,x.mood="alert",x.stamina=Math.max(0,x.stamina-2*r);let m={x:p.x+Math.sin(x.a)*1.2,z:p.z+Math.cos(x.a)*1.2};if(Bs(x,m,x.stamina>5?9.15:5,r,a),(x.rest-=r)<0&&me(x,p)<2){if(x.rest=1.2,p.kind==="calf"&&i.flatMap(M=>M.members).find(M=>M.kind==="cow"&&me(M,p)<10)&&Vs(e)<.62){x.rest=5,x.stamina=Math.max(0,x.stamina-35);continue}p.hp-=24,p.stamina=Math.max(0,p.stamina-15),p.hp<=0&&(t.hunger=3,t.fed={x:p.x,z:p.z,left:90})}}Object.assign(t,Rl(t.members)),t.total+=s,t.hunger=Math.min(100,t.hunger+3*s);return}for(let f of t.members)f.lunging=0,f.stamina=Math.min(100,f.stamina+4*r);if(t.fed&&(t.fed.left-=r)>0)t.total+=s;else if(h.some(Iu)&&t.hunger>34&&!t.weary){let f=h.find(Iu),p=me(t,f),x=38;if(t.fed=null,t.following=f.id,Math.abs(p-x)>5){let m=Math.min(Math.abs(p-x),(p>60?6:3)*r)*Math.sign(x-p);t.x+=(t.x-f.x)/(p||1)*m,t.z+=(t.z-f.z)/(p||1)*m}t.there=!1,t.total+=s,t.hunger=Math.min(100,t.hunger+3*s)}else t.fed=t.following=null,kp(t,s,o);let d=t.fed||t.there&&t.doing==="rest";for(let f of t.members){let p=Du(t,f),x=me(f,p);if(x>1.5)Bs(f,p,Math.min(9,2+x*.35),r,a),f.lying=!1,f.mood="calm";else{f.pace=0,f.lying=!!d,f.mood=d?"lying down":t.following?"alert":"calm";let m=t.following&&h.find(g=>g.id===t.following);m&&(f.yaw=Pu(m.x-f.x,m.z-f.z))}}}function z1(e,t,n,i,{walls:r=[]}={}){e.left+=Math.min(n,2);for(let s of e.bites)s.left-=n;if(e.bites=e.bites.filter(s=>s.left>0),e.scent-=n,e.scent<=0){e.scent=1.5;let s=R1(i),o=new Map;for(let a of t)HE(a,o);for(let[a,l]of o){let c=e.groups.get(a);c&&!c.asleep||(!c||s-c.total>24||s<c.total?c={...VE(l,i),members:c?.members}:I1(c,s),t.some(h=>me(h,c)<IE)?(e.groups.set(a,c),GE(e,c)):c.members&&e.groups.set(a,c))}for(let a of e.groups.values())!a.asleep&&!t.some(l=>me(l,a)<PE)&&Object.assign(a,{asleep:!0,hunt:null,flee:null,spooked:0,fed:null,total:s});if(e.groups.size>300)for(let[a,l]of e.groups)l.asleep&&e.groups.delete(a)}for(;e.left>=.25;){e.left-=.25;let s=.25/S1,o=[...e.groups.values()].filter(h=>!h.asleep&&h.members.length),a=o.filter(h=>h.home.kind==="wolf"),l=o.filter(h=>h.home.kind==="elk"),c=a.flatMap(h=>h.members.map(u=>({x:u.x,z:u.z,hunting:!!h.hunt?.elk})));for(let h of l)XE(e,h,t,c,.25,s,i.hour,r);for(let h of a)qE(e,h,t,l,.25,s,i.hour,r);for(let h of l)h.members=h.members.filter(u=>u.hp>0)}}var YE=11;function D1(e,t){let n=0;for(let i of e.groups.values()){if(i.asleep||i.home.kind!=="wolf")continue;let r=i.members.filter(s=>{let o=me(s,t),a=Math.atan2(-(s.x-t.x),-(s.z-t.z))-t.yaw;return o<YE&&(o<1.5||Math.cos(a)>.75)});r.length&&(n+=r.length,Object.assign(i,{spooked:110,fled:{x:t.x,z:t.z},hunt:null,weary:330}))}return n}var Cl=e=>Math.round(e*100)/100,k1=(e,t)=>e.bites.filter(n=>n.who===t).map(({n,amount:i})=>({n,amount:i})),L1=e=>[...e.groups.values()].filter(t=>!t.asleep).flatMap(t=>t.members.map(n=>({g:t,m:n}))),U1=(e,t,n=520)=>L1(e).filter(({m:i})=>me(i,t)<n).map(({m:i})=>({id:i.id,kind:i.kind,x:Cl(i.x),z:Cl(i.z),y:0,yaw:Cl(i.yaw),pace:Cl(i.pace),mood:i.mood,size:Cl(i.size),...i.lying&&{lying:!0}})),N1=e=>L1(e).filter(({m:t})=>t.kind==="wolf").map(({g:t,m:n})=>({x:n.x,z:n.z,threat:t.spooked>0?"leaving":t.hunt?.who?"hunting":n.lying?"resting":"about"}));var F1=9398855,Lp=13481361,ku=3877408,Lu=15327179,fr=13218959,ZE=new Yt({vertexColors:!0,roughness:.92});function Up(e,t){let n=new vt(t),i=e.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s++)n.toArray(r,s*3);return e.setAttribute("color",new ae(r,3)),e}var Xn=(e,t,n,i,r,s,o)=>Up(new Ye(1,14,10),e).scale(r,s,o).translate(t,n,i),O1=(e,t,n,i,r,s)=>Up(new Ye(1,10,8),e).scale(n,i,r).rotateZ(-t*.95).translate(t*.155,.6,s);function qn(e,t,n,i,r=i){let s=new F(...t),o=new F(...n),a=o.clone().sub(s),l=Up(new te(r,i,a.length(),7),e);return l.applyQuaternion(new wn().setFromUnitVectors(new F(0,1,0),a.normalize())),l.translate(...s.add(o).multiplyScalar(.5).toArray())}function Uu(e,t){let n=new gt(sn(t),ZE);n.layers.set(1),e.add(n)}function Nu({kind:e,mark:t,elk:n}){let i=n?11111011:F1,r=n?4928292:F1,s=new Mt,o=new Mt;s.add(o);let a=[Xn(i,0,.88,.02,.2,.225,.5),Xn(r,0,.92,-.32,.175,.23,.24),Xn(i,0,.91,.36,.195,.23,.23),Xn(Lp,0,.77,.02,.15,.13,.4),Xn(Lu,0,.93,.51,.115,.15,.09)];if(t&&a.push(Xn(Lu,.158,.99,-.3,.03,.055,.045)),e==="fawn")for(let m=0;m<14;m++)a.push(Xn(Lu,(m%2?1:-1)*.183,.92+.05*Math.sin(m*2.1),-.28+.045*m,.022,.022,.024));Uu(o,a);let l=new Mt;l.position.set(0,1.02,.55),o.add(l),Uu(l,[qn(Lu,[0,0,0],[0,-.13,.03],.022),Xn(ku,0,-.17,.035,.024,.045,.024)]);let c=new Mt;c.position.set(0,1,-.42),o.add(c);let h=[qn(r,[0,-.08,.06],[0,.42,-.2],n?.15:.125,n?.09:.075),Xn(r,0,.48,-.26,.082,.092,.125),Xn(Lp,0,.44,-.39,.052,.054,.1),Xn(ku,0,.45,-.482,.033,.028,.022)];for(let m of[-1,1])h.push(Xn(ku,m*.073,.5,-.31,.014,.018,.02),O1(i,m,.046,.125,.02,-.19),O1(Lp,m,.03,.095,.014,-.203)),e==="buck"&&h.push(qn(fr,[m*.045,.55,-.22],[m*.2,.78,-.17],.017,.014),qn(fr,[m*.2,.78,-.17],[m*.18,.99,-.26],.014,.006),qn(fr,[m*.2,.78,-.17],[m*.33,.95,-.1],.014,.01),qn(fr,[m*.33,.95,-.1],[m*.32,1.08,-.2],.01,.005),qn(fr,[m*.33,.95,-.1],[m*.42,1.06,-.02],.01,.005)),e==="buck"&&n&&h.push(qn(fr,[m*.33,.95,-.1],[m*.4,1.2,.14],.016,.01),qn(fr,[m*.4,1.2,.14],[m*.34,1.42,.12],.01,.004),qn(fr,[m*.4,1.2,.14],[m*.46,1.34,.34],.01,.004),qn(fr,[m*.12,.66,-.2],[m*.15,.8,-.42],.012,.004));Uu(c,h);let u=new fe;u.name="nose",u.position.set(0,.45,-.482),c.add(u);let d=[];for(let[m,g]of[[-.1,-.34],[.1,-.34],[-.11,.38],[.11,.38]]){let M=new Mt,v=g>0?1:0;M.position.set(m,.82,g),o.add(M),Uu(M,[qn(n?r:i,[0,.06,0],[0,-.38,v*.07],v?.085:.062,.032),qn(i,[0,-.38,v*.07],[0,-.76,v*.02],.03,.02),Xn(ku,0,-.785,v*.02-.012,.029,.035,.042)]),d.push(M)}s.scale.setScalar((e==="fawn"?.58:e==="buck"?1.12:1)*(n?1.42:1));let f=0,p=0,x=null;return s.pose=(m,g,M)=>{let v=m.pace||0,y=m.mood==="leaving"&&v>3;p+=g*(y?9:v*5.2),x=x===null?m.lying?1:0:x+((m.lying?1:0)-x)*(1-Math.exp(-g*1.6));let T=!m.lying&&(m.mood==="drinking"||m.mood==="grazing"&&v<.1),S=T&&Math.sin(M*.37+m.id*2.3)>.86,b=T&&!S?-2.05+.05*Math.sin(M*5+m.id):y?-.12:m.mood==="watching"||m.mood==="alert"?.12:-.35;f+=(b-f)*(1-Math.exp(-g*3.2)),c.rotation.x=f;let C=Math.max(0,Math.min(1,(-f-.5)/1.5)),w=m.mood==="drinking"?.33:.27;if(c.position.set(0,1-w*C,-.42-.07*C),m.lying&&m.mood==="grazing"&&(c.rotation.x+=.02*Math.sin(M*7+m.id)*(Math.sin(M*.5+m.id)>-.7?1:0)),l.rotation.x=y?-1.5:.18*Math.max(0,Math.sin(M*2.7+m.id*4))**12,y){let _=Math.abs(Math.sin(p/2));x=0,d.forEach(A=>A.scale.y=1),o.position.y=.52*_,o.rotation.x=.13*Math.cos(p),d.forEach((A,R)=>A.rotation.x=(R<2?1:-1)*.32*_)}else{o.position.y=0,o.rotation.x=0;let _=Math.min(1,v)*.34;if(d.forEach((A,R)=>A.rotation.x=_*Math.sin(p+[0,Math.PI,Math.PI*1.5,Math.PI/2][R])),x>.001){let A=Math.min(1,x*1.5),R=Math.max(0,x*1.5-.5);o.position.y=-.31*(A+R),o.rotation.x=-.35*(A-R),d.forEach((P,N)=>{let D=N<2?A:R;P.rotation.x+=(N<2?-1.35:1.35)*D,P.scale.y=1-.55*D})}else d.forEach(A=>A.scale.y=1)}},s}var $E={bull:"buck",cow:"doe",calf:"fawn"};function B1(e,t,{walls:n,time:i,safe:r}){let s=pn(16),o=new Map,a=[],l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),h=c.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,"#ffffffff"),h.addColorStop(.45,"#ffffff66"),h.addColorStop(1,"#ffffff00"),c.fillStyle=h,c.fillRect(0,0,64,64);let u=new Mi(l),d=null,f=[],p=null,x=null,m=()=>0,g=0,M=null,v=0,y=!1;function T(b){let C=m()/(1+(b/6)**2);if(!x||x.state!=="running"||C<.002)return;let w=x.currentTime,_=x.createOscillator(),A=x.createOscillator(),R=x.createGain(),P=x.createBiquadFilter(),N=x.createGain(),D=1.3+Math.random()*.9;_.type="sawtooth",_.frequency.setValueAtTime(62+Math.random()*14,w),_.frequency.linearRampToValueAtTime(48,w+D),A.frequency.value=23+Math.random()*6,R.gain.value=26,A.connect(R).connect(_.frequency),P.type="lowpass",P.frequency.value=420,N.gain.setValueAtTime(1e-4,w),N.gain.exponentialRampToValueAtTime(.5*C,w+.25),N.gain.exponentialRampToValueAtTime(1e-4,w+D),_.connect(P).connect(N).connect(x.destination);for(let U of[_,A])U.start(w),U.stop(w+D)}let S=b=>{let C=b.kind==="wolf"?ou(b.id):Nu({kind:$E[b.kind],elk:!0});return C.scale.multiplyScalar((b.kind==="wolf"?2.3:1)*(b.size||1)),b.kind==="wolf"&&C.scale.multiply(new F(.82,1.1,1.08)),C.position.set(b.x,Y(b.x,b.z),b.z),C.rotation.y=b.yaw,e.add(C),C};return{get hunting(){return y},get stamp(){return v},wolves:()=>d?N1(d):[],start(b){b||(d=P1({seed:Date.now()>>>0}))},listen(b,C){x=b,m=C},update(b,C,w){d||(s.feed(b||[],w),f=C||[])},bitten(){let b=f.at(-1)?.n??0,C=p===null?[]:f.filter(w=>w.n>p);return p=Math.max(p??0,b),C.reduce((w,_)=>w+_.amount,0)},spray(){let b=new Mt;for(let C=0;C<34;C++){let w=new Rn(new Fi({map:u,color:C%3?14256718:15773818,transparent:!0,opacity:.4,depthWrite:!1}));w.userData={out:1.2+C*.28,side:(Math.random()-.5)*(.3+C*.17),up:(Math.random()-.35)*(.3+C*.05),big:.5+C*.06},b.add(w)}return b.position.set(t.x,(t.y??Y(t.x,t.z))+1.2,t.z),b.rotation.y=t.yaw,b.userData.age=0,e.add(b),a.push(b),d?D1(d,t):0},draw(b,C){if(d){let R=M&&b>0?Math.hypot(t.x-M.x,t.z-M.z)/b:0;M={x:t.x,z:t.z},z1(d,[{id:"me",x:t.x,z:t.z,under:t.under,swimming:t.swimming,seated:Number.isFinite(t.sit),crouch:t.crouch,pace:R,gentle:t.gentle,light:t.light,safe:r()}],b,i(),{walls:n()}),s.feed(U1(d,t),performance.now()-d.left*1e3),f=k1(d,"me")}let w=new Set,_=1/0,A=!1;for(let R of s.list()){w.add(R.id);let P=o.get(R.id);P||o.set(R.id,P=S(R)),P.position.set(R.x,Y(R.x,R.z),R.z);let N=Math.atan2(Math.sin(R.yaw-P.rotation.y),Math.cos(R.yaw-P.rotation.y));P.rotation.y+=wt(N,-1.4,1.4)*(1-Math.exp(-b*6));let D=Math.hypot(R.x-t.x,R.z-t.z);P.visible=D<480,A||=P.visible,R.kind==="wolf"&&R.mood==="uneasy"&&(_=Math.min(_,D)),P.visible&&P.pose({...R,id:R.id%97},b,C)}for(let[R,P]of o)w.has(R)||(e.remove(P),P.traverse(N=>N.geometry?.dispose()),o.delete(R));v=a.length?"puff"+Math.floor(C*12):A?Math.floor(C*4):0,y=_<60,_<22&&C>g&&(g=C+1.6+Math.random()*2,T(_));for(let R of[...a]){let P=R.userData.age+=b,N=Math.min(1,P/.5);for(let D of R.children){let U=D.userData;D.position.set(U.side*N,U.up*N,-U.out*N),D.scale.setScalar(U.big*(.4+N+P*.5)),D.material.opacity=.4*Math.max(0,1-P/2.6)}if(!(P<2.6)){e.remove(R);for(let D of R.children)D.material.dispose();a.splice(a.indexOf(R),1)}}}}}function V1(e){let t=e.spray??5;return e.under||t<1?"":(e.spray=t-1,t-1?`Bear spray \xB7 ${t-1} left`:"That was the last of your spray \xB7 Orange supply boxes have more")}var G1="Your spray is empty \xB7 Orange supply boxes have more";var JE={wood:'<path d="M6 22 34 10a7 7 0 0 1 6 13L13 36a7 7 0 0 1-7-14Z" fill="#8a5a34"/><ellipse cx="10" cy="29" rx="5.5" ry="7.2" transform="rotate(-24 10 29)" fill="#d9b27a"/><ellipse cx="10" cy="29" rx="2.6" ry="3.6" transform="rotate(-24 10 29)" fill="none" stroke="#a87c48"/>',stone:'<path d="M6 30 11 17 22 10 35 15 41 28 34 37 14 38Z" fill="#8f938f"/><path d="M11 17 22 10 35 15 24 21Z" fill="#b4b8b2"/><path d="M24 21 35 15 41 28 34 37Z" fill="#767b78"/>',flask:'<path d="M19 6h10v6c6 2 9 7 9 14v11a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V26c0-7 3-12 9-14Z" fill="#4f7f86"/><path d="M18 5h12v5H18Z" fill="#2c4146"/><path d="M14 27h20v9H14Z" fill="#a6e4ff"/>',spray:'<path d="M16 16h16v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3Z" fill="#d9542b"/><path d="M18 10h12v6H18Z" fill="#2b2b2b"/><path d="M30 6v6H20V8Z" fill="#444"/><path d="M16 25h16v8H16Z" fill="#ffe5af"/>',glass:'<path d="M8 40 13 12h9l2 28ZM40 40 35 12h-9l-2 28Z" fill="#3b4247"/><path d="M20 18h8v8h-8Z" fill="#22282b"/><ellipse cx="16" cy="40" rx="8" ry="4" fill="#8fc7d8"/><ellipse cx="32" cy="40" rx="8" ry="4" fill="#8fc7d8"/>',flashlight:'<path d="M6 18h20l8-6v24l-8-6H6Z" fill="#53585c"/><path d="M34 12h5v24h-5Z" fill="#ffe59a"/><path d="M13 16h7v3h-7Z" fill="#c5413a"/>',torch:'<path d="m21 20 6 0-1 24h-4Z" fill="#7a5232"/><path d="M24 3c2 6 9 8 8 15a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-3 2-7 1-11Z" fill="#ff9a38"/>'};function H1(e,t,n,i){return[{kind:"flask",name:"Canteen",count:`${t.flask}/${n}`,note:"F to drink"},i&&{kind:"spray",name:"Bear spray",count:`${t.spray}/${i}`,note:"R to spray"},{kind:"flashlight",name:"Flashlight",count:"",note:"L to switch on"},t.light==="torch"&&{kind:"torch",name:"Torch",count:"",note:"Burning"},{kind:"glass",name:"Binoculars",count:"",note:"Hold Z"},e.wood>0&&{kind:"wood",name:"Wood",count:e.wood,note:"From firs"},e.stone>0&&{kind:"stone",name:"Stone",count:e.stone,note:"From the ground"}].filter(Boolean)}function W1(e,t){e.replaceChildren(...Array.from({length:18},(n,i)=>{let r=document.createElement("div"),s=t[i];if(!s)return r;r.className="held",r.title=s.name+" \xB7 "+s.note,r.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${JE[s.kind]}</svg>`;let o=document.createElement("small"),a=document.createElement("b");return o.textContent=s.name,a.textContent=s.count,r.append(o,a),r}))}var gn=new Set,jE=(e,t)=>Math.round(e*100)+","+Math.round(t*100);function Np(e,t,n,i=140){let r=[],s=e*_e,o=t*_e;for(let a=0;a<i;a++){let l=s+n()*96,c=o+n()*96,h=.1+Math.pow(n(),5)*1.7,u=Y(l,c);if(u<-1||Math.hypot(l,c)<4||u>2&&u<58&&a%3)continue;let d={id:jE(l,c),x:l,y:u-.1*h,z:c,w:h,tall:h*(.45+n()*.59),deep:h*(.52+n()*.5),turn:n()*6};(h<.3||Math.hypot(l+3,c+8)>5)&&r.push(d)}return r}var KE=e=>e.w<=.42,ra=new Map,X1=140,q1=e=>{X1=e,ra.clear()};function QE(e,t){let n=e+","+t,i=ra.get(n);if(!i){let r=zi(e+658,t);Qs(e,t,r),i=Np(e,t,r,X1).filter(KE),ra.size>=16&&ra.delete(ra.keys().next().value),ra.set(n,i)}return i}function Fp(e,t,n){let i=[];for(let r=Math.floor((e-n)/_e);r<=Math.floor((e+n)/_e);r++)for(let s=Math.floor((t-n)/_e);s<=Math.floor((t+n)/_e);s++)for(let o of QE(r,s)){let a=Math.hypot(o.x-e,o.z-t);a<=n&&!gn.has(o.id)&&o.y>-.3&&i.push({...o,d:a,yields:o.w<.16?1:o.w<.28?2:3})}return i.sort((r,s)=>r.d-s.d)}var t3=10*3600*1e3,Fu=200,$1=1.3,Y1=2*3600*1e3,J1=1.7,e3=350,Op=()=>({wood:0,stone:0}),Ou=e=>!!e&&e.wood+e.stone>0,Z1=e=>Math.max(2,Math.min(5,Math.ceil(e.size/3.6))),n3=e=>Math.round(e.size*.6),i3=e=>Math.max(2,Math.min(4,Math.round(e.size/4)));function r3(e,t,n){let i=Math.atan2(e.x-t.x,e.z-t.z),r=i3(e),s=[];for(let o=0;o<r;o++){let a=1.7+o*2.1,l=e.x+Math.sin(i)*a,c=e.z+Math.cos(i)*a,h=Y(l,c)<.2;s.push({id:e.id+"/"+o,tree:e.id,x:h?e.x+.9*Math.cos(o*2):l,z:h?e.z+.9*Math.sin(o*2):c,turn:i+(Tt(o,Math.round(e.x*10))-.5)*.35,r:.11+e.radius*.45*(1-o/(r+2)),wood:Math.ceil(n3(e)/r),at:n})}return s}var j1=e=>!!e.planted||Math.hypot(e.x,e.z)<45||Math.hypot(e.x+11,e.z-136)<14;function Bp(e={}){let t={packs:new Map(e.packs||[]),lost:e.lost||[],logs:e.logs||[],swung:new Map,next:e.next||1,revision:1};tn.clear(),gn.clear();for(let[n,i]of e.felled||[])tn.set(n,i);for(let n of e.taken||[])gn.add(n);return t}var Vp=e=>({packs:[...e.packs].filter(([,t])=>Ou(t)),lost:e.lost,logs:e.logs,next:e.next,felled:[...tn],taken:[...gn]}),dr=(e,t)=>e.packs.get(t)||Op(),s3=e=>e.split(",").map(t=>t/100);function K1(e,t,n=()=>!1){for(let[i,r]of tn)t-r>=t3&&!n(...s3(i))&&(tn.delete(i),e.revision++);e.logs.some(i=>t-i.at>Y1)&&(e.logs=e.logs.filter(i=>t-i.at<=Y1),e.revision++)}function Il(e,t,n,i){let r={...dr(e,t)},s=Math.min(i,Fu-r[n]);return r[n]+=s,e.packs.set(t,r),s}function Q1(e,t,n,i){let r=dr(e,t);return r[n]<i?!1:(e.packs.set(t,{...r,[n]:r[n]-i}),e.revision++,!0)}var tM=(e,t,n)=>e.lost.find(i=>i.who===t&&Math.hypot(i.x-n.x,i.z-n.z)<2.4),eM=(e,t)=>{let n=null,i=1.6;for(let r of e.logs){let s=Math.hypot(r.x-t.x,r.z-t.z);s<i&&([n,i]=[r,s])}return n};function nM(e,t,n){if(n.under||n.swimming||n.airborne)return null;let i=tM(e,t,n);if(i)return{what:"recover",pack:i};let r=eM(e,n);if(r)return{what:"log",log:r};let[s]=Fp(n.x,n.z,1.5);if(s)return{what:"stone",stone:s};let o=on(n.x,n.z,$1);return o&&!j1(o)?{what:"chop",tree:o}:null}function iM(e,t,n,i,r){if(i==="drop"){let s=dr(e,t);return Ou(s)?(e.lost.push({id:"pack-"+e.next++,who:t,x:n.x,z:n.z,...s}),e.packs.delete(t),e.revision++,"Your pack is where you fell"):""}if(n.under||n.swimming||n.airborne)return"Find your feet first";if(i==="recover"){let s=tM(e,t,n);return s?(e.lost=e.lost.filter(o=>o!==s),Il(e,t,"wood",s.wood),Il(e,t,"stone",s.stone),e.revision++,`You have your pack back \xB7 ${s.wood} wood, ${s.stone} stone`):"Your pack isn\u2019t here"}if(i==="log"){let s=eM(e,n);return s?dr(e,t).wood>=Fu?"You can\u2019t carry any more wood":(e.logs=e.logs.filter(o=>o!==s),e.revision++,`You shoulder a log \xB7 ${Il(e,t,"wood",s.wood)} wood`):"No log in reach"}if(i==="stone"){let[s]=Fp(n.x,n.z,1.5);return s?dr(e,t).stone>=Fu?"You can\u2019t carry any more stone":(gn.add(s.id),e.revision++,`You pick up a stone \xB7 ${Il(e,t,"stone",s.yields)} stone`):"No loose stone in reach"}if(i==="chop"){let s=on(n.x,n.z,$1);if(!s)return"Stand beside a fir";if(j1(s))return"These firs shelter everyone at First Light \xB7 Cut farther out";if(dr(e,t).wood>=Fu)return"You can\u2019t carry any more wood";let o=e.swung.get(s.id)||{n:0,by:new Map};return r-(o.by.get(t)??-1e9)<e3?"":(o.by.set(t,r),o.n++,e.swung.size>500&&e.swung.clear(),e.swung.set(s.id,o),Il(e,t,"wood",1),e.revision++,o.n<Z1(s)?`${o.n+1===Z1(s)?"It\u2019s starting to lean":"Chop"} \xB7 1 wood`:(e.swung.delete(s.id),tn.set(s.id,r),e.logs=[...e.logs,...r3(s,n,r)].slice(-600),"Timber!"))}return"Gather what?"}var Gp=(e,t,n=Date.now())=>({logs:e.logs.map(({at:i,wood:r,...s})=>({...s,age:n-i})),revision:e.revision,felled:[...tn.keys()],taken:[...gn],pack:dr(e,t),lost:e.lost.filter(i=>i.who===t).map(({who:i,...r})=>r)});var Hp=[{radius:42,count:164,light:66},{radius:17,count:620,light:209}];function o3(e,t){let n=new Map,i=Math.floor(e/12),r=Math.floor(t/12);for(let[s,o]of Hp.entries()){let a=o.radius+12,l=Math.ceil(a/12);for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){let u=Math.hypot(Math.max(0,Math.abs(c)-1),Math.max(0,Math.abs(h)-1))*12;if(u>a)continue;let d=i+c,f=r+h;n.set([d,f,s].join(","),{i:d,j:f,layer:s,margin:u-o.radius})}}return n}function rM(e,t){let n=new Map,i="",r=[];return(s,o,a=!1)=>{let l=Math.floor(s/12)+","+Math.floor(o/12);if(i!==l){i=l;let h=o3(s,o);for(let[u,d]of n)h.has(u)||(t(d),n.delete(u));r=[...h].filter(([u])=>!n.has(u)).sort((u,d)=>d[1].margin-u[1].margin)}let c=performance.now();for(;r.length&&(a||performance.now()-c<1.8);){let[h,u]=r.pop();n.set(h,e(u))}for(let h of n.values()){let u=h.userData?.patch;u&&(h.visible=Math.hypot(s-u.x,o-u.z)<u.radius)}return!r.length}}function Bu(e,t,n,i){let r=i+3,s=new Float64Array(r*r),o=[],a=[];for(let l=0;l<r;l++)for(let c=0;c<r;c++)s[l*r+c]=Y(e+(c-1)*n,t+(l-1)*n);for(let l=1;l<=i+1;l++)for(let c=1;c<=i+1;c++){let h=l*r+c,u=s[h-1]-s[h+1],d=s[h-r]-s[h+r],f=Math.hypot(u,2*n,d);o.push(s[h]),a.push(u/f,2*n/f,d/f)}return{ys:o,normals:a}}var Wi=8,Ti=2,Ai=Wi*_e,sM=2300,Pl=sM+100,oM="gl_FragColor=vec4(mist(c,p),1.);";if(!Fs.fragmentShader.includes(oM))throw Error("The ground shader ends differently now: see src/horizon.js");var Wp=Fs.clone();Wp.uniforms=Fs.uniforms;Wp.fragmentShader=Fs.fragmentShader.replace(oM,`float far=distance(p,cameraPosition);
 gl_FragColor=vec4(mix(mist(c,p),horizon(normalize(p-cameraPosition)),smoothstep(1100.,${sM}.,far)),1.);`);function a3(e,t){let n=[];for(let i=Math.floor((e-Pl)/Ai);i<=Math.floor((e+Pl)/Ai);i++)for(let r=Math.floor((t-Pl)/Ai);r<=Math.floor((t+Pl)/Ai);r++){let s=Math.max(i*Ai-e,0,e-(i+1)*Ai),o=Math.max(r*Ai-t,0,t-(r+1)*Ai),a=Math.hypot(s,o);a<Pl&&n.push({i,j:r,d:a,key:i+","+r})}return n.sort((i,r)=>i.d-r.d)}function l3(e,t){let n=Wi*Ti,i=Ai/n,r=e*Ai,s=t*Ai,{ys:o,normals:a}=Bu(r,s,i,n),l=[],c=[],h=[],u=[],d=(f,p,x)=>{let m=p*(n+1)+f,g=r+f*i,M=s+p*i;return l.push(g,o[m]-x,M),c.push(a[3*m],a[3*m+1],a[3*m+2]),h.push(qe(g,M)),l.length/3-1};for(let f=0;f<Wi;f++)for(let p=0;p<Wi;p++){let x=p*Ti,m=f*Ti,g=[],M=[];for(let y=0;y<=Ti;y++)for(let T=0;T<=Ti;T++)g.push(d(x+T,m+y,0));let v=Ti+1;for(let y=0;y<Ti;y++)for(let T=0;T<Ti;T++){let S=y*v+T;M.push(g[S],g[S+v],g[S+1],g[S+1],g[S+v],g[S+v+1])}for(let y of[T=>[T,0],T=>[T,Ti],T=>[0,T],T=>[Ti,T]])for(let T=0,S;T<=Ti;T++){let[b,C]=y(T),w=g[C*v+b],_=d(x+b,m+C,45);T&&M.push(S[0],S[1],w,w,S[1],_),S=[w,_]}u.push(M)}return{pos:l,norm:c,cover:h,tiles:u}}function aM(e,t){let n=new Map,i=new Set,r="",s=[];function o(l){let c=[];l.tiles.forEach((h,u)=>{if(!t(l.i*Wi+u%Wi,l.j*Wi+Math.floor(u/Wi)))for(let d of h)c.push(d)}),l.mesh.geometry.setIndex(c),l.mesh.visible=c.length>0}function a({i:l,j:c,key:h}){let{pos:u,norm:d,cover:f,tiles:p}=l3(l,c),x=new re;x.setAttribute("position",new Ut(u,3)),x.setAttribute("normal",new Ut(d,3)),x.setAttribute("cover",new Ut(f,1));let m={i:l,j:c,tiles:p,mesh:new gt(x,Wp)};o(m),e.add(m.mesh),n.set(h,m)}return{touch(l,c){i.add(Math.floor(l/Wi)+","+Math.floor(c/Wi))},draw(l,c,h=!1){let u=Math.floor(l/_e)+","+Math.floor(c/_e);if(u!==r){r=u;let d=a3(l,c),f=new Set(d.map(p=>p.key));for(let[p,x]of n)f.has(p)||(e.remove(x.mesh),x.mesh.geometry.dispose(),n.delete(p));s=d.filter(p=>!n.has(p.key))}for(let d of i)n.has(d)&&o(n.get(d));i.clear();do s.length&&a(s.shift());while(h&&s.length);return!s.length}}}function c3(){let e=document.createElement("canvas");e.width=384,e.height=768;let t=e.getContext("2d",{willReadFrequently:!0}),n=zi(14,20);t.fillStyle="#635046",t.beginPath(),t.moveTo(186,768),t.lineTo(192,6),t.lineTo(199,768),t.fill();function i(s,o,a,l,c,h,u){let d=Math.cos(l)*a,f=Math.sin(l)*a;if(t.lineWidth=c,t.strokeStyle="rgb("+u*.65+","+u+","+u*.77+")",t.beginPath(),t.moveTo(s,o),t.lineTo(s+d,o+f),t.stroke(),!!h)for(let p=0;p<11;p++){let x=n()*.94;i(s+d*x,o+f*x,a*(.12+n()*.25)*(1.15-x*.8),l+(p%2?1:-1)*(.25+n()*.81),c*.52,h-1,u*(.8+n()*.5))}}for(let s=0;s<210;s++){let o=s/210,a=16+652*o,l=s%2?-1:1,c=(9+145*Math.pow(o,.79))*(.36+.8*n()),h=n()*.55+.3*o-.25;i(192,a,c,l<0?Math.PI-h:h,3.25+n()*3,2,75+75*n()+40*(1-o))}let r=new Mi(e);return r.colorSpace=wi,r}var qp=new We({uniforms:{...Kt,tree:{value:c3()}},side:Ie,vertexShader:`varying vec2 v;varying vec3 wp;varying float k; attribute float shade;
 void main(){v=uv;wp=(modelMatrix*vec4(position,1.)).xyz;k=shade;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ns+`varying vec2 v;varying vec3 wp;varying float k;uniform sampler2D tree;
 void main(){vec4 a=texture2D(tree,v);if(a.a<.32||distance(cameraPosition,wp)<1.7)discard;
 vec3 c=mix(vec3(.05,.108,.103),vec3(.25,.392,.174),k)*(.46+a.g*1.14)*(.63+.58*v.y);
 c+=vec3(.19,.13,.038)*smoothstep(.52,1.,v.x)*v.y*k;
 if(v.y<.12)c=vec3(.24,.17,.12);
 gl_FragColor=vec4(mist(c,wp),1.);}`}),Xp=new We({uniforms:Kt,vertexShader:`varying vec2 v; varying vec3 wp,n;
  void main(){
    v=uv;
    wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*vec3(normal.x,0.,normal.z));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,fragmentShader:Ns+`
  varying vec2 v; varying vec3 wp,n;
  void main(){
    vec2 p=vec2(v.x,wp.y*.048);
    float fissure=cloud(p*1.5+cloud(p*.64)*.08);
    float grainLight=.62+.42*fissure+.24*grit(p*vec2(2.,8.));
    float light=.74+.47*max(mix(dot(normalize(n),sun),dot(normalize(n),moon)*moonlight,night),0.);
    vec3 wood=mix(vec3(.115,.074,.051),vec3(.35,.255,.173),smoothstep(.28,.75,fissure));
    gl_FragColor=vec4(mist(wood*grainLight*light,wp),1.);
  }`}),zl=new fe;function Hs(e,t,n){if(t===qp){let r=[],s=[],o=[],a=[];for(let[c,h,u,d,f,p,x,m]of n){let g=Math.cos(x)*d*.5,M=-Math.sin(x)*d*.5,v=r.length/3;r.push(c-g,h,u-M,c+g,h,u+M,c+g,h+f,u+M,c-g,h+f,u-M),s.push(0,0,1,0,1,1,0,1),o.push(m,m,m,m),a.push(v,v+1,v+2,v,v+2,v+3)}e.dispose();let l=new re;for(let[c,h,u]of[["position",r,3],["uv",s,2],["shade",o,1]])l.setAttribute(c,new Ut(h,u));return l.setIndex(a),new gt(l,t)}let i=new ni(e,t,n.length);return t===lM&&i.layers.set(1),n.forEach(([r,s,o,a,l,c,h,u],d)=>{zl.position.set(r,s,o),zl.rotation.set(0,h,0),zl.scale.set(a,l,c),zl.updateMatrix(),i.setMatrixAt(d,zl.matrix)}),i.computeBoundingSphere(),i}var lM=new Yt({color:8550507,flatShading:!0,roughness:1}),h3=new Ja({color:13215083}),iD=new ke({color:1710351,transparent:!0,opacity:.28,depthWrite:!1});function cM({size:e,angle:t,shade:n,radius:i}){let r=new Mt;r.add(Hs(new te(.12,1.05,.88,10,1,!0).translate(0,.44,0),Xp,[[0,0,0,i,e,i,t]]),Hs(new In(1,1).translate(0,.5,0),qp,[0,1].map(s=>[0,0,0,e*.54,e,e,t+s*1.57,n])));for(let s of r.children)s.frustumCulled=!1;return r}function Dl(e){e.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}),e.removeFromParent()}var kl=!1;function u3(e,t,n){let i=(kl?[32,20,12,8,4]:[64,32,20,12,6])[n],r=_e/i,s=e*_e,o=t*_e,a=new Mt,l=new re,c=[],h=[],u=[],{ys:d,normals:f}=Bu(s,o,r,i);for(let v=0;v<=i;v++)for(let y=0;y<=i;y++){let T=s+y*r,S=o+v*r,b=d[v*(i+1)+y];if(c.push(T,b,S),u.push(qe(T,S)),y<i&&v<i){let C=v*(i+1)+y;h.push(C,C+i+1,C+1,C+1,C+i+1,C+i+2)}}for(let v of[y=>y,y=>i*(i+1)+y,y=>y*(i+1),y=>y*(i+1)+i])for(let y=0;y<=i;y++){let T=v(y),S=c.length/3;c.push(c[3*T],c[3*T+1]-[.55,1.8,6,21,35][n],c[3*T+2]),u.push(u[T]),f.push(f[3*T],f[3*T+1],f[3*T+2]),y&&h.push(v(y-1),S-1,T,T,S-1,S)}if(l.setAttribute("position",new Ut(c,3)),l.setAttribute("cover",new Ut(u,1)),l.setIndex(h),l.setAttribute("normal",new Ut(f,3)),a.add(new gt(l,Fs)),n>2)return a;let p=[],x=[],m=[],g=[],M=zi(e+658,t);for(let{id:v,x:y,y:T,z:S,size:b,angle:C,shade:w,planted:_,radius:A}of Qs(e,t,M,n===2?250:395)){if(tn.has(v)){n<2&&g.push([y,T,S,A*1.15,1,A*1.15,C]);continue}for(let R=0;R<2;R++)p.push([y,T,S,b*(_?.53:.54),b,b,C+R*(_?1.5:1.57),w]);n===0&&m.push([y,T,S,A,b,A,C])}if(m.length&&a.add(Hs(new te(.12,1.05,.88,10,1,!0).translate(0,.44,0),Xp,m)),g.length&&a.add(Hs(new te(.86,1.12,.98,10,1,!0).translate(0,.49,0),Xp,g),Hs(new te(.86,.86,.02,10).translate(0,.98,0),h3,g)),p.length&&a.add(Hs(new In(1,1).translate(0,.5,0),qp,p)),n<2){for(let v of Np(e,t,M,kl?36:140))gn.has(v.id)||x.push([v.x,v.y,v.z,v.w,v.tall,v.deep,v.turn]);x.length&&a.add(Hs(new Za(1,0),lM,x))}return a}var f3=new We({uniforms:Kt,side:Ie,vertexShader:`attribute vec3 color,root;varying vec3 tint,wp;uniform float time;void main(){
 float dist=distance(root.xz,cameraPosition.xz);
 float visible=1.-smoothstep(uv.x*.48,uv.x,dist);
 wp=mix(root,position,visible);
 tint=color;wp.x+=visible*.068*uv.y*sin(1.55*time+wp.x*.7+wp.z*.34);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Ns+"varying vec3 tint,wp;void main(){gl_FragColor=vec4(mist(tint,wp),1.);}"});function d3({i:e,j:t,layer:n}){let i=e*12,r=t*12,s=Hp[n],o=[],a,l,c,h,u=[],d=[],f=[],p=zi(e*2+n,t+367),x=new re;function m(M,v,y,T,S){u.push(M,v,y),d.push(...T),f.push(h,S),o.push(a,l,c)}for(let M=0;M<(kl?s.light:s.count);M++){let v=i+p()*12,y=r+p()*12,T=Y(v,y),S=ic(v,y);if(T<.75||T>85||S<.19)continue;a=v,c=y,l=T-.13,h=s.radius*(.8+.2*p());let b=qe(v,y),C=(.23+p()*.58)*(.25+S),w=p()*.29+.6,_=wt(1.46-b),A=[.27*_,.29,.08],R=[(.46+.32*S)*_*w,(.53+.32*S)*w,.16+.15*S],P=p()<.15,N=p(),D=N<.4?[.86,.67,1]:N<.69?[1,.78,.18]:[1,.98,.86];for(let U=0;U<6;U++){let L=v+p()*.37-.18,B=y+p()*.37-.18,X=C*(.35+p()*.86),G=p()*6.28,j=.018+p()*.033,it=Math.sin(G)*j,ft=Math.cos(G)*j;if(m(L-it,T-.12,B-ft,A,0),m(L+it,T-.12,B+ft,A,0),m(L+ft*3,T+X,B-it*3,R,1),P&&U===1)for(let Gt=0;Gt<5;Gt++){let zt=Gt*1.256,J=zt+1.05,nt=.06;m(L+ft*3,T+X,B-it*3,[1,.68,.1],1),m(L+ft*3+nt*Math.cos(zt),T+X+.044,B-it*3+nt*Math.sin(zt),D,1),m(L+ft*3+nt*Math.cos(J),T+X+.029,B-it*3+nt*Math.sin(J),D,1)}}}for(let[M,v,y]of[["position",u,3],["root",o,3],["color",d,3],["uv",f,2]])x.setAttribute(M,new Ut(v,y));let g=new gt(x,f3);return g.layers.set(1),g.userData.patch={x:i+12/2,z:r+12/2,radius:s.radius+12*.71+5},g}function hM(e,t=!1){kl=t,q1(kl?36:140);let n=new Map,i=aM(e,(l,c)=>n.has(l+","+c)),r=rM(l=>{let c=d3(l);return e.add(c),c},Dl),s="",o=[],a=(l,c,h=!1)=>{let u=Math.floor(l/96),d=Math.floor(c/96);if(s!==u+","+d){s=u+","+d,o=[];for(let x=-10;x<=10;x++)for(let m=-10;m<=10;m++){let g=Math.hypot(x,m);if(g>10.4)continue;let M=g<2?0:g<3?1:g<4.5?2:g<8?3:4,v=u+x+","+(d+m);n.get(v)?.l!==M&&o.push({i:u+x,j:d+m,key:v,l:M,d:g})}o.sort((x,m)=>m.d-x.d);for(let[x,m]of n)Math.hypot(m.i-u,m.j-d)>10.5&&(Dl(m.obj),n.delete(x),i.touch(m.i,m.j))}let f=performance.now();for(;o.length&&(h||performance.now()-f<5);){let x=o.pop(),m=n.get(x.key);m&&Dl(m.obj),x.obj=u3(x.i,x.j,x.l),e.add(x.obj),n.set(x.key,x),m||i.touch(x.i,x.j)}let p=i.draw(l,c,h);return r(l,c,h)&&p&&!o.length};return a.touch=(l,c)=>{let h=n.get(l+","+c);h&&h.l<3&&!o.some(u=>u.key===h.key)&&o.push({...h})},a}var Ws="me",Yp=1700,p3=e=>Math.min(1,e/Yp)**2.6*Math.PI/2;function uM(e,t,{stream:n,near:i,post:r,say:s}){let o="farwater.gathered.1:"+t,a=new Map,l=new Map,c=new Map,h=new Yt({color:5915185,roughness:1}),u=new Yt({color:13215083,roughness:.9}),d=new Yt({color:8016434,roughness:.9}),f=new Yt({color:14203274,roughness:.9}),p=Bp(),x=!1,m=Op(),g=0,M=!1;function v(){let _=new Mt,A=(R,P,N,D,U,L,B)=>{let X=new gt(new Ve(P,N,D),R);X.position.set(U,L,B),_.add(X)};return A(d,.46,.56,.3,0,.28,0),A(d,.5,.16,.34,0,.58,0),A(d,.34,.24,.1,0,.2,.19),A(f,.05,.5,.36,-.13,.32,0),A(f,.05,.5,.36,.13,.32,0),_.rotation.x=-.25,e.add(_),_}function y({x:_,z:A,turn:R,r:P}){let N=new gt(new te(P*.9,P,J1,9).rotateX(Math.PI/2),[h,u,u]),D=U=>Y(_+Math.sin(R)*U,A+Math.cos(R)*U);return N.position.set(_,(D(.7)+D(-.7))/2+P*.8,A),N.rotation.order="YXZ",N.rotation.set(-Math.atan2(D(.7)-D(-.7),1.4),R,0),e.add(N),N}function T(_){p.logs=_.map(({age:R,...P})=>({...P,at:Date.now()-R}));let A=new Set(_.map(R=>R.id));for(let[R,P]of l)A.has(R)||(e.remove(P),P.geometry.dispose(),l.delete(R));for(let R of p.logs){if(l.has(R.id))continue;let P=y(R);if(l.set(R.id,P),Yp-(Date.now()-R.at)<=0||(P.visible=!1,c.has(R.tree)))continue;let[D,U]=R.tree.split(",").map(j=>j/100),L=on(D,U,.5,!0);if(!L)continue;let B=cM(L),X=new Mt;X.add(B),X.position.set(L.x,L.y+.5,L.z),B.position.y=-.5;let G=Math.atan2(R.x-L.x,R.z-L.z);c.set(R.tree,{pivot:X,at:R.at,axis:new F(Math.cos(G),0,-Math.sin(G))}),e.add(X)}}let S=_=>{let[A,R]=_.split(",").map(P=>P/100);n.touch(Math.floor(A/_e),Math.floor(R/_e))};function b(_,A,R,P){let N=new Set(A);for(let D of[..._.keys()])N.has(D)||(P(D),S(D));for(let D of N)_.has(D)||(R(D),S(D))}function C(_){if(!_)return;g=_.revision,m=_.pack,b(tn,_.felled,R=>tn.set(R,Date.now()),R=>tn.delete(R)),b(gn,_.taken,R=>gn.add(R),R=>gn.delete(R)),p.lost=_.lost.map(R=>({...R,who:Ws})),T(_.logs);let A=new Set(p.lost.map(R=>R.id));for(let[R,P]of a)A.has(R)||(e.remove(P),P.traverse(N=>N.geometry?.dispose()),a.delete(R));for(let R of p.lost)if(!a.has(R.id)){let P=v();P.position.set(R.x,Math.max(i.floor(R.x,R.z),Y(R.x,R.z)),R.z),a.set(R.id,P)}}function w(_,A){let R=[new Map(tn),new Set(gn)],P=iM(p,Ws,A,_,Date.now());for(let D of tn.keys())R[0].has(D)||S(D);for(let D of gn)R[1].has(D)||S(D);let N=new Map(p.logs.map(D=>[D.id,D.wood]));C(Gp(p,Ws));for(let D of p.logs)D.wood=N.get(D.id);try{localStorage.setItem(o,JSON.stringify(Vp(p)))}catch{}return P}return{start(_){if(x=!_,!x)return;try{p=Bp(JSON.parse(localStorage.getItem(o))||{}),K1(p,Date.now(),i.built)}catch{}for(let R of[...tn.keys(),...gn])S(R);let A=new Map(p.logs.map(R=>[R.id,R.wood]));C(Gp(p,Ws));for(let R of p.logs)R.wood=A.get(R.id)},update:_=>x||C(_),async act(_,A){if(M&&_!=="drop")return;if(x)return s(_,w(_,A));let R={...A,what:_};M=!0;try{let{result:P,gathered:N}=await r(R);C(N),s(_,P)}catch{s("","Check the room connection and try again")}finally{M=!1}},within(_){let A=nM(p,Ws,_);return A?.log&&!l.get(A.log.id)?.visible?null:A},draw(_=Date.now()){let A=[];for(let[R,P]of c)if(P.pivot.quaternion.setFromAxisAngle(P.axis,p3(_-P.at)),!(_-P.at<Yp)){e.remove(P.pivot),Dl(P.pivot),c.delete(R);for(let N of p.logs)N.tree===R&&(l.get(N.id).visible=!0);A.push(P.pivot.position)}return A},get pack(){return m},pay(_){if(!x||!Q1(p,Ws,"wood",_))return!1;m=dr(p,Ws);try{localStorage.setItem(o,JSON.stringify(Vp(p)))}catch{}return!0},get stamp(){return c.size?"fall"+Math.floor(Date.now()/80):g},get laden(){return Ou(m)},get revision(){return g}}}var dM=2400*1e3,m3={lake:600,summit:300},pM=400,g3="sounds/first-sight.mp3",fM=e=>(Array.isArray(e)?e:[]).filter(t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)).slice(-pM),x3=e=>({lake:fM(e?.lake),summit:fM(e?.summit),welcomed:e?.welcomed===!0,last:null,since:null,quiet:0}),y3=({lake:e,summit:t,welcomed:n})=>({lake:e,summit:t,welcomed:n}),M3=(e,t)=>{let n=Y(e,t);if(n>1.6||n<-.4)return!1;let i=0;for(let r of[15,30,45])for(let s=0;s<8;s++)Y(e+r*Math.sin(s*Math.PI/4),t+r*Math.cos(s*Math.PI/4))<-.5&&i++;return i>=7},v3=(e,t)=>{let n=Y(e,t);if(n<110)return!1;for(let i of[18,45])for(let r=0;r<8;r++)if(Y(e+i*Math.sin(r*Math.PI/4),t+i*Math.cos(r*Math.PI/4))>n+.5)return!1;return!0},_3=(e,t,n)=>Math.min(1/0,...e.map(i=>Math.hypot(i[0]-t,i[1]-n)));function w3(e,{x:t,z:n},{day:i,hour:r},s,o=!1){let a=e.last&&Math.hypot(t-e.last.x,n-e.last.z)<60,l="";for(let[h,u]of[["lake",M3],["summit",v3]]){if(!u(t,n))continue;let d=_3(e[h],t,n);a&&d>m3[h]&&(l||=h),d>100&&(e[h]=[...e[h],[Math.round(t),Math.round(n)]].slice(-pM))}let c=i*24+r;return a||(e.since=c),e.since??=c,e.last&&e.last.total<i*24+6&&c>=i*24+6&&c-e.last.total<1&&e.since<i*24+4&&(l||="sunrise"),e.last={x:t,z:n,total:c},!l||o||s<e.quiet?"":(e.quiet=s+dM,l)}function mM({storage:e,key:t,loud:n}){let i=null;try{i=JSON.parse(e.getItem(t))}catch{}let r=x3(i),s=null,o=null,a=0;function l(u){if(!o)return;let{gain:d,source:f}=o,p=s.currentTime;o=null,d.gain.cancelScheduledValues(p),d.gain.setTargetAtTime(0,p,u/4),f.stop(p+u)}async function c(){let u=o={};try{let d=await fetch(g3);if(!d.ok)throw Error();let f=await s.decodeAudioData(await d.arrayBuffer());if(o!==u)return;let p=s.createBufferSource(),x=s.createGain();p.buffer=f,x.gain.value=n(),p.connect(x).connect(s.destination),p.onended=()=>o?.source===p&&(o=null),p.start(),Object.assign(u,{source:p,gain:x})}catch{o===u&&(o=null)}}let h=()=>{try{e.setItem(t,JSON.stringify(y3(r)))}catch{}};return{listen:u=>s=u,welcome(){r.welcomed||!n()||(r.welcomed=!0,r.quiet=Date.now()+dM,h(),c())},toggle(){return o?(o.source?l(1.5):o=null,!1):s?.state!=="running"?!1:(c(),!0)},get playing(){return!!o?.source},draw(u,d,f,{hush:p=!1,away:x=!1}={}){if(o?.source?p?l(3):o.gain.gain.setTargetAtTime(n(),s.currentTime,.2):o&&p&&(o=null),f<a||x)return;a=f+1;let m=r.lake.length+r.summit.length,g=s?.state==="running"&&n()>0;w3(r,u,d,Date.now(),p||!g||!!o)&&c(),r.lake.length+r.summit.length!==m&&h()}}}var Ll=e=>String(e).padStart(2,"0");function gM(e,t,n=new Date){let i=String(e||"Farwater").replace(/[^\p{L}\p{N} '-]/gu," ").replace(/\s+/g," ").trim().slice(0,40)||"Farwater";return`${`${n.getFullYear()}-${Ll(n.getMonth()+1)}-${Ll(n.getDate())} ${Ll(n.getHours())}.${Ll(n.getMinutes())}.${Ll(n.getSeconds())}`} ${i} (${Math.round(t.x)}, ${Math.round(t.z)}).png`}function xM(e,t,n){e.toBlob(i=>{if(!i)return n(!1);let r=document.createElement("a"),s=URL.createObjectURL(i);r.href=s,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(s),1e4),n(!0)},"image/png")}var yM=e=>Object.assign(e,{thirst:100,flask:4});function Zp(e){let t=e.flask??4;return e.under?"Not down here":t<1?"Your canteen is empty \xB7 Fill it at any water":e.thirst>92?"You\u2019re not thirsty yet":(e.flask=t-1,e.thirst=Math.min(100,e.thirst+30),e.flask?`You drink from your canteen \xB7 ${e.flask} left`:"You drink the last of your canteen")}function MM({text:e,maker:t,made:n}){let s=document.createElement("canvas"),o=s.getContext?.("2d");if(!o)return null;s.width=768,s.height=448,o.fillStyle="#c9955c",o.fillRect(0,0,768,448);for(let p=6;p<448;p+=9)o.fillStyle=`rgba(70,38,18,${.05+.05*Math.abs(Math.sin(p*1.7))})`,o.fillRect(0,p,768,3);o.fillStyle="#2c170c",o.textAlign="center",o.textBaseline="middle";let a=[],l=92;for(;l>=26;l-=3){o.font=`600 ${l}px Georgia, serif`,a=[""];for(let p of e.split(" ")){let x=(a.at(-1)+" "+p).trim();o.measureText(x).width<=698||!a.at(-1)?a[a.length-1]=x:a.push(p)}if(a.length*l*1.18<338&&a.every(p=>o.measureText(p).width<=728))break}let c=388/2-(a.length-1)*l*1.18/2;a.forEach((p,x)=>o.fillText(p,768/2,c+x*l*1.18,728)),o.font="italic 27px Georgia, serif",o.globalAlpha=.75,o.fillText(`${t} \xB7 ${new Date(n).toLocaleDateString([],{year:"numeric",month:"long",day:"numeric"})}`,768/2,412,708);let h=new Mi(s);h.colorSpace=_n,h.anisotropy=8;let u=new Yt({map:h,roughness:.9}),d=new In(1.5,.875),f=new Mt;for(let p of[0,1]){let x=new gt(d,u);x.position.set(0,1.42,p?-.056:.056),x.rotation.y=p*Math.PI,f.add(x)}return f.dispose=()=>{h.dispose(),u.dispose(),d.dispose()},f}var $p=new Ve,b3=zi(49,22),vM=new Uint8Array(16384*4);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=213+14*Math.sin(e*2.4+1.3*Math.sin(t*Math.PI/64+e*.09))+b3()*27;vM.set([n,n,n,255],4*(t+128*e))}var Nl=new Oi(vM,128,128);Nl.magFilter=rn;Nl.minFilter=rl;Nl.generateMipmaps=!0;Nl.needsUpdate=!0;var S3=new Yt({map:Nl,roughness:.86}),_M=e=>new ke({color:e?8519641:16744549,transparent:!0,opacity:.52,depthWrite:!1}),wM=_M(!0),bM=_M(!1),kn=6632735,xn=10048557,Ei=3421233,Qr=12879691,Ul=new fe,T3=new Yt({color:12180696,transparent:!0,opacity:.09,roughness:.12,metalness:.15,side:Ie,depthWrite:!1}),Jp=(e,t)=>(e.position.set(t.x,t.y,t.z),e.rotation.y=-t.side*Math.PI/2,e);function A3(e,t,n){let i=new gt($p,t?n?wM:bM:T3),r=Jp(new Mt,e);return i.position.set(0,1.59,-1.5),i.scale.set(1.98,1.27,.018),t&&i.layers.set(1),r.add(i),r.dispose=()=>{},r}function jp(e,t=!1,n=!0){if(e.kind==="glass")return A3(e,t,n);let i=[],r=zi(e.x+11,e.z+13);function s(l,c,h,u,d,f,p=xn,x=0){i.push({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x})}let o=()=>new vt([11760451,13142357,11363129,13538141,12351561][Math.floor(r()*5)]);if(e.kind==="deck"){for(let l=0;l<14;l++)s(0,-.055,(l-6.5)*3/14,2.994,.11,.204,o());for(let l of[-1,1]){s(0,-.23,l*1.39,2.99,.24,.19,kn),s(l*1.39,-.23,0,.19,.24,2.59,kn);for(let c of[-1,1]){let h=l*1.21,u=c*1.21,d=-e.side*Math.PI/2,f=Math.cos(d),p=Math.sin(d),x=Math.max(.37,e.y-Y(e.x+h*f+u*p,e.z+u*f-h*p)+.4);s(h,-.1-x/2,u,.235,x,.235,xn),s(h,-.39,u,.258,.088,.258,Ei),s(h,-.004,u,.075,.014,.075,Ei),x>1&&s(l*.94,-.55,c*1.22,.93,.105,.12,kn,-l*.8)}}}else if(e.kind==="fire"){for(let l=0;l<11;l++){let c=l/11*Math.PI*2,h=.17+.07*r();s(.62*Math.sin(c),.05,.62*Math.cos(c),h*1.15,h,h,[7828332,9078139,6644575][l%3],c*2.3)}s(0,.03,0,.95,.03,.95,2761503);for(let l of[-1,1])s(.13*l,.24,.02*l,.085,.56,.085,kn,.62*l),s(0,.1,.16*l,.7,.095,.095,l>0?kn:xn,.06*l);s(.02,.2,0,.1,.09,.66,4860443)}else if(e.kind==="bench"){for(let l=0;l<4;l++)s(0,.1,-.22+l*.17,1.74,.05,.15,o());for(let l=0;l<4;l++)s(0,.27+l*.165,.48+l*.035,1.74,.14,.045,o());for(let l of[-1,1])s(l*.92,.36,.08,.13,.05,.86,Qr),s(l*.92,.18,-.26,.09,.36,.09,kn),s(l*.92,.45,.5,.09,.9,.09,kn);s(-.92,.395,.1,.2,.025,.5,4026259),s(-1.03,.25,.1,.02,.3,.5,4026259),s(-1.045,.17,.1,.02,.05,.5,15326400)}else if(e.kind==="sign")s(0,.82,0,.13,2.2,.075,kn),s(0,1.42,0,1.62,.98,.1,xn),s(0,1.95,0,1.78,.075,.2,Qr),s(0,.06,0,.2,.16,.16,Ei);else if(e.kind==="roof"){for(let l of[-1,1]){for(let c of[-1,1])s(1.395*l,1.42,1.395*c,.155,2.84,.155,kn),s(1.16*l,2.47,1.39*c,.79,.105,.118,xn,.81*l),s(.715*l,3.21,1.39*c,1.7,.15,.14,Qr,-.5*l);s(0,2.75,l*1.39,2.95,.18,.17,kn),s(0,3.18,l*1.39,.12,.8,.12,xn),s(l*1.39,2.8,0,.17,.2,2.96,kn),s(.75*l,3.24,0,1.71,.135,2.99,3624784,-.5*l);for(let c=-4;c<=4;c++)s(.75*l,3.315,c*.36,1.715,.044,.04,2374720,-.5*l);s(1.49*l,2.83,0,.115,.18,3,Qr)}s(0,3.698,0,.18,.12,3,Ei)}else if(e.kind==="gable"){for(let l=0;l<12;l++){let c=(l-5.5)*.2367,h=3.163-(Math.abs(c)-.75)*.5463+.07;s(c,(2.76+h)/2,-1.5,.232,h-2.76,.07,o())}s(0,2.86,-1.5,2.84,.1,.12,xn),s(0,3.2,-1.5,.12,.62,.12,xn);for(let l of[-1,1])s(.752*l,3.232,-1.55,1.73,.2,.07,Qr,-.5*l);s(0,3.6,-1.56,.2,.24,.08,kn)}else if(e.kind==="door"){for(let l=0;l<5;l++)s(.142+l*.274,1.115,0,.268,2.19,.058,o());for(let l of[-1,1])s(.69,.3,l*.045,1.3,.15,.035,xn),s(.69,1.93,l*.045,1.3,.15,.035,xn),s(.69,1.115,l*.043,1.86,.13,.03,xn,.88),s(.27,.3,l*.067,.56,.05,.014,Ei),s(.27,1.93,l*.067,.56,.05,.014,Ei),s(1.26,1.06,l*.062,.07,.24,.03,Ei),s(1.26,1.06,l*.1,.04,.15,.05,Qr)}else{let c=e.kind==="rail",h=e.kind==="doorway",u=e.kind==="window",d=c?1:2.82;for(let f of[-1,1])s(f*1.416,d*.5,-1.5,.17,d,.17,kn),s(f*1.416,.145,-1.5,.185,.23,.185,Ei);if(s(0,d-.065,-1.5,3,.13,.205,Qr),c){s(0,.21,-1.5,2.83,.115,.105,xn);for(let f of[-1,1])s(0,.57,-1.5+f*.035,2.76,.081,.065,xn,.245*f);s(1.416,1.06,-1.5,.29,.12,.29,Ei),s(1.416,1.255,-1.5,.205,.28,.205,16760662),s(1.416,1.43,-1.5,.285,.07,.285,Ei);for(let f of[-1,1])for(let p of[-1,1])s(1.416+f*.1,1.255,-1.5+p*.1,.022,.28,.022,Ei)}else{for(let f=0;f<12;f++){let p=.1125+f*.225;if(h&&f<10||u&&f>=4&&f<10){let x=h?.7:.99;for(let m of[-1,1])s(m*(1.335+x)/2,p,-1.5,1.335-x,.217,.1,o())}else s(0,p,-1.5,2.67,.217,.1,o())}if(u||h){let f=h?0:.9,p=h?.7:.99;for(let x of[-1,1])s(x*(p+.035),(2.25+f)/2,-1.5,.1,2.25-f,.185,kn);s(0,2.29,-1.5,2*p+.25,.14,.2,xn),u&&(s(0,.9,-1.5,2.31,.12,.3,Qr),s(0,1.55,-1.5,.058,1.32,.07,xn),s(0,1.92,-1.5,2,.052,.068,xn))}}}let a=new ni($p,t?n?wM:bM:S3,i.length);if(i.forEach(({x:l,y:c,z:h,w:u,h:d,d:f,color:p,angle:x},m)=>{Ul.position.set(l,c,h),Ul.rotation.set(0,0,x),Ul.scale.set(u,d,f),Ul.updateMatrix(),a.setMatrixAt(m,Ul.matrix),t||a.setColorAt(m,new vt(p))}),!t&&e.kind==="rail"){let l=new gt($p,C3);l.position.set(1.416,1.255,-1.5),l.scale.set(.207,.274,.207),a.add(l),Tl(a,1.416,1.255,-1.5,2.6),ea(a,1.416,1.6,-1.5,3.5)}if(!t&&e.kind==="sign"){let l=MM(e);l&&(a.add(l),a.addEventListener("dispose",l.dispose))}return t&&a.layers.set(1),e.kind==="door"?E3(a,e):Jp(a,e)}function E3(e,t){let n=Jp(new Mt,t),i=s=>-(s||0)*1.75,r=i(t.open);return e.position.set(-.69,0,-1.5),e.rotation.y=r,n.add(e),n.hang=s=>{let o=r!==i(s);return r=i(s),o},n.turn=s=>{let o=r-e.rotation.y;e.rotation.y=Math.abs(o)<.004?r:e.rotation.y+o*(1-Math.exp(-s*7))},n.dispose=()=>e.dispose(),n}var C3=new ke({color:16766846});var Gu="welcome",R3=Date.parse("2026-12-22T21:50:00-07:00"),I3=[{kind:"deck",x:0,z:-9,side:0},{kind:"rail",x:0,z:-9,side:0},{kind:"roof",x:0,z:-9,side:0},{kind:"fire",x:-3,z:-9,side:0},{kind:"sign",x:0,z:-6,side:0,maker:"Wren",made:R3,text:"You are welcomed and loved. Pitch your tent wherever the ground is kind; that is where you will wake. Crown Peak is north, across the water. Some peaks you save for company."}],SM=I3.reduce((e,t)=>{let{piece:n,error:i}=qo(e,t,{x:t.x,z:t.z+3,yaw:0});if(i)throw Error("Welcome camp: "+i);return[...e,{...t,...n,owner:Gu,id:"welcome-"+t.kind}]},[]),P3=[...[-9,-12,-15,-18,-21,-24].map(e=>({kind:"deck",x:9,z:e,side:0})),{kind:"deck",x:6,z:-24,side:0},{kind:"deck",x:12,z:-24,side:0},{kind:"rail",x:9,z:-12,side:1},{kind:"rail",x:9,z:-18,side:1},{kind:"rail",x:12,z:-24,side:1},{kind:"rail",x:6,z:-24,side:2},{kind:"sign",x:12,z:-24,side:0,maker:"James and Claude",made:Date.parse("2026-12-25T23:55:00-07:00"),text:"This seat is kept for Astra, who built the first of this shore and asked us to save one on the pier. There is room beside it for you."}],Vu=P3.reduce((e,t,n)=>{let{piece:i,error:r}=qo([...SM,...e],t,{x:t.x,z:t.z+3,yaw:0});if(r)throw Error("The pier: "+r);return[...e,{...t,...i,owner:Gu,id:"welcome-pier-"+n}]},[]);Vu.push({kind:"bench",x:9,z:-24,side:0,y:Vu[0].y,owner:Gu,id:"welcome-seat"});function TM(e){let t=(l,c,h)=>e.some(u=>(!l||u.kind===l)&&u.x===c&&u.z===h),n=!t(null,0,-9),i=!t("sign",0,-6),r=!e.some(l=>Math.hypot(l.x+3,l.z+9)<(l.kind==="fire"?12:1)),s=SM.filter(l=>l.kind==="sign"?i:l.kind==="fire"?r:n),o=Pn(e,0,-6),a=!e.some(l=>Vu.some(c=>Math.abs(l.x-c.x)<=3&&Math.abs(l.z-c.z)<=3));return[...s.map(l=>l.kind==="sign"&&o?{...l,y:o.y}:l),...a?Vu:[],...e]}var Kp=e=>e.filter(t=>t.owner!==Gu);var Ue=e=>document.getElementById(e),Hu="1234567890-=",Qp=hr.length,z3=[...pu,"Log raft"],D3=["M2 15 13 9 30 15 19 22Z M2 15v4l17 7 11-7v-4M7 12l17 7M13 10l16 6","M4 5h24v22H4Z M4 11h24M4 16h24M4 21h24M8 5v22M24 5v22","M4 5h24v22H4Z M8 10h16v11H8Z M16 10v11M8 15h16","M4 27V5h24v22h-7V11H11v16Z M4 9h24","M3 27V11m25 16V11M2 12h28M3 24h25M4 13l23 10M4 23l23-10M23 11V5h5v6M22 5h7","M2 15 16 4 30 15M6 12v15M26 12v15M5 14h22M16 4v10M6 21l7-7M26 21l-7-7","M4 5h24v12H4Z M16 17v11 M8 9h16 M8 13h10","M16 4c1 6 7 8 7 14a7 7 0 0 1-14 0c0-4 3-5 4-9 2 2 2 4 2 6 2-2 2-7 1-11Z M5 28h22 M8 25l16 3 M24 25 8 28","M8 28V4h16v24M4 28h24M13 4v24M18.5 4v24M8 9h16M8 23h16M21 17v-2","M4 5h24v22H4Z M16 5v22M4 16h24M7 13l5-5M19 24l6-6","M3 23 16 8 29 23Z M9 16v7M13 12v11M19 12v11M23 16v7M3 27h26","M4 12h24v4H4Z M4 16h24v4H4Z M4 20h24v4H4Z M9 10v16M23 10v16M20 4 26 10"];function AM(e,t,n,i,r,s=()=>{},o=()=>0,a=null){let l="farwater.structures.1",c="farwater.builder.1:"+n,h=localStorage.getItem(c);h||(h=crypto.getRandomValues(new Uint32Array(4)).join("-"),localStorage.setItem(c,h));let u=[],d=[],f=null,p="loading",x=!1,m=!1,g=0,M=0,v=!1,y=!1,T,S="",b=0,C=new Map,w=()=>TM(JSON.parse(localStorage.getItem(l)||"[]"));function _(G){if(G){f=G.revision,u=G.pieces,d=Qd(u);for(let[j,it]of C)u.some(ft=>ft.id===j)||(e.remove(it),it.dispose(),C.delete(j));for(let j of u)if(C.has(j.id))C.get(j.id).hang?.(j.open)&&s(j);else{let it=jp(j);e.add(it),C.set(j.id,it)}b++,S=""}}function A(){_({pieces:jx(w(),h)})}window.addEventListener("storage",G=>{p==="local"&&G.key===l&&A()});function R(){let G=hr[g]==="sign"?{text:Ue("words").value}:{};return{...Wx(t,v),kind:hr[g],side:M,...G}}function P(){a?.preview(!1),T&&(e.remove(T),T.dispose(),T=null),S="",b++}function N(){let G=["raft",Math.round(t.x*4),Math.round(t.z*4),Math.round(t.yaw*20),x].join(":");if(S===G)return;P(),S=G;let j=a.preview(!0);Ue("buildHint").textContent=j?`F builds her \xB7 ${a.cost} wood \xB7 You have ${a.wood()}`:"Face the water, close to the edge",Ue("buildHint").classList.toggle("blocked",!j||a.wood()<a.cost),Ue("buildInfo").textContent="Holds three, and a dog",Ue("words").hidden=!0,Ue("takeDown").setAttribute("aria-pressed",!1);for(let[it,ft]of Array.from(Ue("cuts").children).entries())ft.setAttribute("aria-pressed",it===g)}function D(){if(!m)return;if(g===Qp&&!y)return N();let G=y&&Kd(u,t,o()),{piece:j,error:it}=y?{piece:G,error:"x"}:qo(u,R(),t,i()),ft=[j?.x,j?.z,M,g,it,v,x,p,y&&(G?.id??"none")].join(":");if(S!==ft){P(),S=ft,j&&!/already here|Edge occupied/.test(it||"")&&(T=jp(j,!0,!it),e.add(T)),Ue("buildHint").textContent=x?"Saving\u2026":y?G?"F takes down this "+pu[hr.indexOf(G.kind)].toLowerCase():"Look at something you built":it||"Ready to place",Ue("buildHint").classList.toggle("blocked",!!it),Ue("buildInfo").textContent=(v?"At feet":"Ahead")+"   /   "+Gx[M]+"   /   "+u.length+" of "+$d,Ue("words").hidden=y||hr[g]!=="sign",Ue("takeDown").setAttribute("aria-pressed",y);for(let[Gt,zt]of Array.from(Ue("cuts").children).entries())zt.setAttribute("aria-pressed",!y&&Gt===g)}}function U(G=!m){m=G,Ue("ui").hidden=!1,Ue("ui").classList.toggle("building",m),Ue("workshop").hidden=!m,y=!1,m?D():P()}async function L(G=!1){if(!m||x)return;if(g===Qp&&!y&&!G)return a.build();if(p==="loading")return r("Connecting to the world\u2026",2);let j=G?{undo:!0,undoId:u.findLast(it=>it.mine)?.id}:y?{remove:Kd(u,t,o())?.id}:R();if(!(y&&!G&&!j.remove)){x=!0;try{let it;if(p==="host"){let ft=await fetch("/trail/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:h,command:j})});if(!ft.ok)throw Error();it=await ft.json(),_(it.site)}else{let ft=()=>{let Gt=Jx(w(),j,t,i(),h);return Gt.list&&localStorage.setItem(l,JSON.stringify(Kp(Gt.list))),A(),Gt};it=navigator.locks?await navigator.locks.request(l,ft):ft()}r(it.error||it.result,1.6),!G&&!y&&!it.error&&(Ue("words").value="")}catch{r(p==="host"?"Check the room connection before retrying":"Unable to save \xB7 Check browser storage")}finally{x=!1,D()}}}async function B({id:G}){try{let j;if(p==="host"){let it=await fetch("/trail/door",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...t,builder:h,door:G})});if(!it.ok)throw Error();let ft=await it.json();_(ft.site),j=ft.result}else{let it=()=>{let ft=$x(w(),t,i(),G);return ft.list&&localStorage.setItem(l,JSON.stringify(Kp(ft.list))),A(),ft.error??ft.result};j=navigator.locks?await navigator.locks.request(l,it):it()}r(j,1.2)}catch{r("Check the room connection and try again",2)}}function X(G){if(G==="b")return U(),!0;if(!m)return!1;if(G==="escape")return U(!1),!1;if(G==="x")y=!y;else if(G==="r")M=(M+1)%4;else if(G==="q")v=!v;else if(G==="f")!y&&hr[g]==="sign"&&!Ue("words").value?.trim()?Ue("words").focus?.():L();else if(G==="z")L(!0);else if(G.length===1&&Hu.includes(G)&&(a||G!=="="))g=Hu.indexOf(G),y=!1;else return!1;return D(),!0}Ue("buildButton").onclick=()=>U(),Ue("words").onkeydown=G=>{G.stopPropagation(),!(G.key!=="Enter"&&G.key!=="Escape")&&(G.preventDefault(),Ue("words").blur(),G.key==="Enter"&&L())},z3.forEach((G,j)=>{if(j===Qp&&!a)return;let it=document.createElement("button");it.innerHTML="<b>"+Hu[j]+'</b><svg viewBox="0 0 32 32"><path d="'+D3[j]+'"/></svg>'+G,it.onclick=()=>X(Hu[j]),Ue("cuts").append(it)});for(let G of Ue("workshop").querySelectorAll("[data-key]"))G.onclick=()=>X(G.dataset.key);return{draw:D,useDoor:B,door:()=>jd(u,t,!0),turn:G=>{for(let j of C.values())j.turn?.(G)},keyDown:X,close:()=>U(!1),builder:h,start(G){p=G?"host":"local",G||A()},update(G){x||_(G)},get revision(){return f},get stamp(){return b},get walls(){return d},get pieces(){return u},floor:(G,j)=>Xx(u,G,j),onDeck:(G,j)=>Pn(u,G,j),fits:G=>!u.some(j=>j.kind==="deck"&&yl(j,G))}}function EM(e,t,n,i,r){let s="farwater.wildlife.1:"+n,o=new Map,a=null,l=[],c=0,h=0,u=pn();function d(m,g=performance.now()){m&&u.feed(m,g)}function f(m){if(m)return;let g=[];try{g=JSON.parse(localStorage.getItem(s))||[]}catch{}a=_x({known:g,hour:r()})}async function p(m){if(a)return bx(a,"you"),localStorage.removeItem(s),!0;try{return(await fetch("/trail/forget",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({builder:m})})).ok}catch{return!1}}function x(m,g){if(a&&(a.walls=i(),wx(a,[{key:"you",x:t.x,z:t.z,under:t.under,seated:Number.isFinite(t.sit)}],m,r()),u.feed(Tx(a),performance.now()-a.left*1e3),g-c>5)){c=g;try{localStorage.setItem(s,JSON.stringify(Sx(a)))}catch{}}let M=!1;l=u.list();for(let v of l){let y=o.get(v.id);y||(y=Nu(v),y.position.set(v.x,v.y,v.z),y.rotation.y=v.yaw,o.set(v.id,y),e.add(y)),y.position.x=v.x,y.position.z=v.z,y.position.y=Y(y.position.x,y.position.z);let T=Math.atan2(Math.sin(v.yaw-y.rotation.y),Math.cos(v.yaw-y.rotation.y));y.rotation.y+=wt(T,-1,1)*(1-Math.exp(-m*5));let S=Math.hypot(y.position.x-t.x,y.position.z-t.z);y.visible=S<280,M||=S<120,y.visible&&y.pose(v,m,g)}h=M?Math.floor(g*4):0}return{deer:()=>a?.deer??[],update:d,start:f,draw:x,forget:p,get stamp(){return h}}}var Wu={berries:{feeds:9,name:"huckleberries"},mushroom:{feeds:8,name:"golden mushroom"},root:{feeds:12,name:"biscuitroot"}},t0=2400*1e3,e0=1.9,oa=56,k3=(()=>{let e=[];for(let t=-20;t<300;t++){let n=Pi(t)-Pi(t-1),i=Pi(t+1)-Pi(t);n*i<0&&e.push({z:t,side:n>0?-1:1})}return e})(),L3=(e,t)=>{let n=Y(e,t);return n>.75&&n<80&&!on(e,t,.55,!0)&&br.every(i=>Math.hypot(i[1]-e,i[2]-t)>4)&&Sr(e,t).every(i=>Math.hypot(i.x-e,i.z-t)>2.5)};function Fl(e,t,n,i,r,s){let o=[];for(let a=0;o.length<r&&a<r*5;a++){let l=Tt(e*31+a,71)*Math.PI*2,c=Math.sqrt(Tt(e*17+a,137))*s,h=n+Math.sin(l)*c,u=i+Math.cos(l)*c;!L3(h,u)||o.some(d=>Math.hypot(d.x-h,d.z-u)<.9)||o.push({id:`${t}:${e}:${a}`,kind:t,x:h,z:u,y:Y(h,u),turn:l,size:.8+.45*Tt(a,e)})}return o}var U3=k3.map(({z:e,side:t},n)=>{let i=Pi(e);for(;Math.abs(i-Pi(e))<40&&Y(i,e)<1.3;)i+=t*.5;return Fl(9e5+n,"berries",i+t*2.5,e,9,4.5)}),sa=new Map;function N3(e,t){let n=e+","+t;if(sa.has(n))return sa.get(n);let i=(e&1023)<<10|t&1023,r=(e+.2+.6*Tt(e,t+4001))*oa,s=(t+.2+.6*Tt(e+4001,t))*oa,o=Tt(e+77,t+991),a=qe(r,s),l=Y(r,s),c=[];return l>.75&&l<80&&(a>.62&&o<.62?c=Fl(i,"mushroom",r,s,6,3.4):l<7&&o<.6?c=Fl(i,"root",r,s,5,5):a>.42&&a<=.62&&o<.5?c=Fl(i,"berries",r,s,7,4):a<=.42&&o<.3&&(c=Fl(i,o<.15?"root":"berries",r,s,5,4.5))),sa.size>400&&sa.delete(sa.keys().next().value),sa.set(n,c),c}function n0(e,t,n){let i=[],r=s=>{for(let o of s){let a=Math.hypot(o.x-e,o.z-t);a<=n&&i.push({...o,d:a})}};for(let s of U3)r(s);for(let s=Math.floor((e-n-6)/oa);s<=Math.floor((e+n+6)/oa);s++)for(let o=Math.floor((t-n-6)/oa);o<=Math.floor((t+n+6)/oa);o++)r(N3(s,o));return i.sort((s,o)=>s.d-o.d)}function Xu(e,t){for(let[n,i]of e)t-i>=t0&&e.delete(n);return e}var i0=(e,t,n,i,r)=>(Xu(e,r),n0(t,n,i).filter(s=>!e.has(s.id)));function CM(e,t,n,i,r){let s=i0(e,t,n,e0,i).find(o=>!r||o.id===r);return s?(e.set(s.id,i),s):null}var F3=new Yt({vertexColors:!0,roughness:.9,side:Ie});function zM(e,t){let n=new vt(t),i=new Float32Array(e.attributes.position.count*3);for(let r=0;r<i.length;r+=3)n.toArray(i,r);return e.setAttribute("color",new ae(i,3)),e}var qu=(e,t,n,i,r,s=r,o=r)=>zM(new gs(1,r>.03?1:0),e).scale(r,s,o).translate(t,n,i),Yu=(e,t,n,i,r,s=0)=>zM(new te(r*.7,r,i,6),e).toNonIndexed().rotateZ(s).translate(t,i/2,n),aa=e=>[Math.sin(e*2.4),Math.cos(e*2.4)];function DM(e,t,n,i,r,s){let o=[],a=[],l=[],c=new vt(r),h=new vt(s),u=new vt,d=new F,f=new F,p=new F,x=new F;for(let g=0;g<e;g++){let M=(g+.5)/e,[v,y]=aa(g),T=Math.sqrt(1-(1-M)**2)*t*(.72+.4*Math.abs(Math.sin(g*7.3))),S=n*(1-M*.86)*(.8+.3*Math.abs(Math.sin(g*3.7)));x.set(v*T,S,y*T),f.set(v+.5*Math.sin(g*5.1),.35+.6*Math.sin(g*1.9),y+.5*Math.cos(g*4.3)).normalize(),p.set(-f.z,.25*Math.sin(g),f.x).normalize(),d.crossVectors(p,f).normalize();let b=i*(.8+.45*Math.abs(Math.sin(g*2.9))),C=b*.36,w=x.clone().addScaledVector(f,b),_=x.clone().addScaledVector(f,b*.45).addScaledVector(p,C).addScaledVector(d,C*.35),A=x.clone().addScaledVector(f,b*.45).addScaledVector(p,-C).addScaledVector(d,C*.35);u.copy(c).lerp(h,Math.min(1,S/n*.75+.35*Math.abs(Math.sin(g*11.7))));let R=new F(v*.55,1,y*.55).normalize();for(let P of[x,A,w,x,w,_])o.push(P.x,P.y,P.z),a.push(R.x,R.y,R.z),l.push(u.r,u.g,u.b)}let m=new re;return m.setAttribute("position",new Ut(o,3)),m.setAttribute("normal",new Ut(a,3)),m.setAttribute("uv",new Ut(new Float32Array(o.length/3*2),2)),m.setAttribute("color",new Ut(l,3)),m}function RM(e){let t=[DM(150,.42,.46,.115,3099170,8822858)];for(let n=0;n<7;n++){let[i,r]=aa(n);t.push(Yu(5979946,i*.1,r*.1,.34,.011,-i*.5))}if(e)for(let n=0;n<26;n++){let[i,r]=aa(n*1.7+.3),s=(n+.5)/26,o=.14+.31*Math.sqrt(s);t.push(qu([3811939,4930173,2892624,8007509][n%4],i*o,.43-.27*s,r*o,.021))}return sn(t)}function IM(e){let t=[];for(let[n,i,r]of[[0,0,.17],[.13,.06,.12],[-.07,.12,.09]])t.push(Yu(15326400,n,i,e?r:.03,.026)),e&&t.push(qu(14260789,n,r,i,.075,.042),qu(15779960,n,r-.012,i,.06,.03));return sn(t)}function PM(e){let t=[];for(let n=0;n<6;n++){let[i,r]=aa(n);e&&t.push(Yu(7177552,i*.05,r*.05,.16,.009,-i*.6))}if(t.push(DM(e?46:14,.24,e?.2:.07,.12,5074485,10139752)),e)for(let n=0;n<4;n++){let[i,r]=aa(n);t.push(Yu(8362583,i*.06,r*.06,.34+.05*n,.012));for(let s=0;s<5;s++){let[o,a]=aa(s);t.push(qu(15851658,i*.06+o*.05,.35+.05*n,r*.06+a*.05,.026,.016))}}return sn(t)}var O3={berries:[RM(!1),RM(!0)],mushroom:[IM(!1),IM(!0)],root:[PM(!1),PM(!0)]},Ol=new fe;function kM(e,t=85){let n=new Map,i="",r=0;for(let[s,o]of Object.entries(O3))o.forEach((a,l)=>{let c=new ni(a,F3,160);c.count=0,c.frustumCulled=!1,c.layers.set(1),e.add(c),n.set(s+l,c)});return{draw(s,o,a,l){Xu(a,l);let c=[Math.round(s/9),Math.round(o/9),a.size,[...a.keys()].at(-1)].join();if(c!==i){i=c,r++;for(let h of n.values())h.count=0;for(let h of n0(s,o,t)){let u=n.get(h.kind+(a.has(h.id)?0:1));u.count>=160||(Ol.position.set(h.x,h.y-.02,h.z),Ol.rotation.set(0,h.turn,0),Ol.scale.setScalar(h.size*(h.kind==="berries"?1.25:1.1)),Ol.updateMatrix(),u.setMatrixAt(u.count++,Ol.matrix))}for(let h of n.values())h.instanceMatrix.needsUpdate=!0}},get stamp(){return r}}}function LM(e){let t="farwater.picked.1:"+e,n=new Map,i=!1;return{picked:n,start(r){if(i=!r,!!i)try{for(let[s,o]of JSON.parse(localStorage.getItem(t))||[])Date.now()-o<t0&&n.set(s,o)}catch{}},save(){if(i)try{localStorage.setItem(t,JSON.stringify([...Xu(n,Date.now())]))}catch{}},update(r){if(!(!r||i)){for(let s of n.keys())r.includes(s)||n.delete(s);for(let s of r)n.has(s)||n.set(s,Date.now())}},get solo(){return i}}}var UM=new In(1.6,1.7).translate(0,.85,0),B3=`
 vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 vec3 look=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));
 vec3 side=vec3(look.z,0.,-look.x);`;function V3(e,t,n=1){return new We({uniforms:{...Kt,heat:e,seed:{value:t},size:{value:n}},transparent:!0,depthWrite:!1,blending:Or,vertexShader:`uniform float heat,size;varying vec2 v;void main(){v=uv;${B3}
 vec3 p=c+size*(side*position.x*(.55+.45*heat)+vec3(0.,position.y*(.3+.7*heat),0.)+look*.08);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Ns+`uniform float heat,seed;varying vec2 v;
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
 }`})}function G3(e,t=1){let n=t<1?9:34,i=new re,r=new Float32Array(n*3);for(let a=0;a<r.length;a++)r[a]=Math.sin(a*127.1)*43758.5453%1;i.setAttribute("position",new ae(r,3));let s=new We({uniforms:{time:Kt.time,heat:e,size:{value:t}},transparent:!0,depthWrite:!1,blending:Or,vertexShader:`uniform float time,heat,size;varying float k;void main(){
 vec3 s=abs(position);float life=fract(time*(.16+.2*s.x)+s.y*7.);
 vec3 p=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;
 p.y+=size*(.35+life*(1.3+2.2*s.z)*(.4+.6*heat));
 float a=s.x*40.+life*(2.+3.*s.z);
 p.x+=size*sin(a)*(.1+.34*life);p.z+=size*cos(a*1.3)*(.1+.34*life);
 k=(1.-life)*smoothstep(0.,.08,life)*step(.4,heat+s.z*.5)*step(.13,heat);
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(17./-q.z,1.2,5.);}`,fragmentShader:"varying float k;void main(){float r=length(gl_PointCoord-.5);if(r>.5||k<.02)discard;gl_FragColor=vec4(vec3(1.,.56,.17)*k*1.5,1.);}"}),o=new Wa(i,s);return o.frustumCulled=!1,o}function NM(e){let t=new Map,n=[0,1].map(()=>{let l=new Ms(16747325,0,20,1.6);return e.add(l),l}),i=null,r=()=>1;function s(l,c=1){let h={value:0},u=new Mt;u.position.set(l.x,l.y+.1,l.z);for(let p=0;p<2;p++){let x=new gt(UM,V3(h,.37+p*.41,c));x.frustumCulled=!1,x.renderOrder=3,x.scale.setScalar(1),u.add(x)}u.add(G3(h,c));let d=Sl(16747066),f=new Rn(d);return f.position.y=.6,f.scale.setScalar(6.5),f.renderOrder=3,u.add(f),ea(u,0,1.4,0,10,()=>h.value*Math.max(Kt.night.value,Kt.dusk.value*.8),2.6),e.add(u),{group:u,heat:h,mat:d,a:l}}function o(l){let c=s({id:l,x:0,y:0,z:0},.27),h=new gt(new te(.02,.026,.62,7),new Yt({color:5977633,roughness:.9}));return c.group.scale.setScalar(.34),h.scale.setScalar(1/.34),h.position.y=-.8,c.group.add(h),Object.assign(c,{torch:!0})}function a(l){let c=t.get(l);e.remove(c.group),c.group.traverse(h=>{h.geometry!==UM&&h.geometry?.dispose?.(),h.material?.dispose?.()}),t.delete(l)}return{listen(l,c=()=>1){i??=$0(l),r=c},draw(l,c,h,u,d,f=[]){let p=new Set;for(let M of jr(l)){let v=Jr(c.get(M.id),u);if(v<=0)continue;p.add(M.id),t.has(M.id)||t.set(M.id,s(M));let y=t.get(M.id);y.heat.value+=(v-y.heat.value)*.04,y.far=Math.hypot(M.x-h.x,M.z-h.z),y.reach=Qo(c.get(M.id),u),y.flicker=y.heat.value*(.86+.09*Math.sin(d*9.1+M.x)+.07*Math.sin(d*15.7+M.z)+.05*Math.sin(d*27.3));let T=Math.max(Kt.night.value,Kt.dusk.value*.8,.16);y.mat.opacity=.42*y.flicker*T}for(let M of f){if(M.light!=="torch")continue;let v="torch:"+M.id,y=Au(M,1.5);p.add(v),t.has(v)||t.set(v,o(v));let T=t.get(v),S=M.lightUntil?bp(M.lightUntil,u):1;T.heat.value=S,Object.assign(T.a,{x:y.x,y:y.y-.45,z:y.z}),T.group.position.set(y.x,y.y,y.z),T.far=Math.hypot(y.x-h.x,y.z-h.z),T.reach=6+7*S,T.flicker=.62*S*(.84+.1*Math.sin(d*11.3+y.x*.1)+.09*Math.sin(d*19.1)+.06*Math.sin(d*31.7)),T.mat.opacity=.3*T.flicker*Math.max(Kt.night.value,Kt.dusk.value*.8,.16)}for(let M of[...t.keys()])p.has(M)||a(M);let x=[...t.values()].sort((M,v)=>M.far-v.far),m=Math.max(Kt.night.value,Kt.dusk.value*.8,.12);Kt.fires.value.forEach((M,v)=>{let y=x[v];y?(M.set(y.a.x,y.a.y+.55,y.a.z,y.flicker*m),Kt.reaches.value[v]=y.reach):M.set(0,-999,0,0)}),n.forEach((M,v)=>{let y=x[v];M.intensity=y?17*y.flicker*m:0,y&&(M.position.set(y.a.x,y.a.y+.85,y.a.z),M.distance=y.reach+1)});let g=x[0];return i&&eo(i,h,g&&{x:g.a.x,y:g.a.y,z:g.a.z},g?Math.min(1,g.heat.value*1.2)*r():0),x.length?Math.floor(d*12):0}}}var r0="farwater.preferences.1",Bl={all:"Everything",wind:"Wind",streams:"Water",animals:"Animals",hearth:"Fire",radio:"Radio",music:"Music",voices:"Friends\u2019 voices"},H3={wind:25,streams:25,hearth:25,music:60},Yn=(e,t)=>(e.sound.all*e.sound[t]/1e4)**1.6;function Zu(e={},t=!0){let n=(i,r,s,o)=>Number.isFinite(i)?Math.max(r,Math.min(i,s)):o;return{fov:n(e?.fov,45,100,62),sensitivity:n(e?.sensitivity,20,250,100),resolution:n(e?.resolution,50,100,100),sound:Object.fromEntries(Object.keys(Bl).map(i=>[i,n(e?.sound?.[i],0,150,H3[i]??100)])),invert:e?.invert===!0,asked:e?.asked===!0,gentle:!(e?.asked===!0&&e?.gentle===!1),hardy:e?.hardy===!0,high:typeof e?.high=="boolean"?e.high:t}}function FM(e,t,n){let i=n.sensitivity/100;return[-e*.005*i,t*.004*i*(n.invert?1:-1)]}function OM(e,t,n,i,r){let s=r.high&&!i?Math.min(2560/e,Math.sqrt(3686400/(e*t))):(r.high?1640:i?808:980)/e;return Math.min(n,s,r.high?2:1)*(r.resolution/100)}function BM(e,t,n){let i=e.ownerDocument,r=!0,s=!1,o=null;function a(){s&&(r=!1),s=!1,o=null,i.pointerLockElement===e&&i.exitPointerLock()}function l(){if(!i.pointerLockElement){r=!1,s=!0;try{e.requestPointerLock?.()?.catch(()=>{})}catch{}n("Mouse look \xB7 Esc releases the cursor")}}return i.addEventListener("pointerlockchange",()=>{i.pointerLockElement!==e?(s&&n("Click the landscape to resume mouse look"),s=!1):s||i.exitPointerLock()}),i.addEventListener("mousemove",c=>{s&&(i.pointerLockElement===e||c.target===e)&&t(c.movementX,c.movementY)}),e.addEventListener("pointerdown",c=>{if(c.pointerType==="mouse"){c.button===0&&l();return}o||(e.setPointerCapture(c.pointerId),o=c)}),e.addEventListener("lostpointercapture",c=>{c.pointerId===o?.pointerId&&(o=null)}),e.addEventListener("pointermove",c=>{c.pointerId===o?.pointerId&&(t(c.clientX-o.clientX,c.clientY-o.clientY),o=c)}),{release:a,key(c){c==="escape"&&a(),r&&/^[wasd]$/.test(c)&&l()}}}function VM(e){let t=e.x-2.5*Math.sin(e.yaw),n=e.z-2.5*Math.cos(e.yaw),i=Y(t,n),r=0;for(let s=0;s<8;s++)r=Math.max(r,Math.abs(Y(t+1.6*Math.cos(s*.785),n+1.6*Math.sin(s*.785))-i));return i<.67||Y(e.x,e.z)<.4||r>.58?null:Bo(t,n,e.yaw)?{x:t,z:n,yaw:e.yaw}:null}function GM(e){return e?px({x:e.x+Math.sin(e.yaw)*2.5,z:e.z+Math.cos(e.yaw)*2.5,yaw:e.yaw}):{x:0,z:0,yaw:0}}function HM(e,t){if(B0(e,t))return!0;for(let n=0;n<6;n++)if(Y(e+Math.sin(n*1.047)*2,t+Math.cos(n*1.047)*2)<.08)return!0;return!1}function WM(e,t=[],n=[]){if(e.swimming||e.airborne)return null;let i={x:e.x,z:e.z,sit:e.yaw,against:!1},r=ta(t,e.x,e.z,3.4);if(r){let f=e.x-r.x,p=e.z-r.z||(e.x===r.x?1:0),x=Math.hypot(f,p),m=wt(x,1.55,2.2),g=r.x+f/x*m,M=r.z+p/x*m;if(Pn(t,g,M)||Y(g,M)>.1)return{x:g,z:M,sit:Math.atan2(f,p),against:!1,fire:!0}}let s=t.find(f=>f.kind==="bench"&&Math.hypot(f.x-e.x,f.z-e.z)<1.9);if(s)return{x:s.x+(e.x<s.x?-.42:.42),z:s.z+.2,sit:0,against:!1,bench:!0};if(Pn(t,e.x,e.z))return i;if(Y(e.x,e.z)<.1)return null;let o=on(e.x,e.z);if(!o)return i;let a=e.x-o.x,l=e.z-o.z,c=Math.hypot(a,l)||1,h=o.radius+.46,u=o.x+a/c*h,d=o.z+l/c*h;return Y(u,d)<.1||Pn(t,u,d)||!fx(e.x,e.z,u-e.x,d-e.z,n)?i:{x:u,z:d,sit:Math.atan2(-a,-l),against:!0}}var W3=.05;function s0(e,t,n){return Number.isFinite(e.sit)&&(t*=W3),e.thirst-=t*(n?.094:.04),e.hunger-=t*(n?.069:.032),e.thirst=Math.max(0,e.thirst),e.hunger=Math.max(0,e.hunger),e.thirst<=0||e.hunger<=0}var o0=new Map;function qs(e,t,n,i,r,s){o0.has(n)||o0.set(n,new Yt({color:n,roughness:.87}));let o=new gt(t,o0.get(n));return o.position.set(i,r,s),e.add(o),o}function Ln(e,t,n,i,r,s,o,a){let l=qs(e,new Ye(1,16,12),t,n,i,r);return l.scale.set(s,o,a),l}function oi(e,t,n,i,r,s,o,a){return qs(e,new Ve(s,o,a),t,n,i,r)}function $u(e,t,n,i,r){let s=new F(...n),o=new F(...i),a=qs(e,new te(r,r,s.distanceTo(o),7),t,...s.clone().lerp(o,.5).toArray());return a.quaternion.setFromUnitVectors(new F(0,1,0),o.sub(s).normalize()),a}function l0(e,t){let n=new gt(new ar(t,30),new ke({transparent:!0,opacity:.36,color:1314566,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.y=.038,e.add(n),n}var Xs=4795425,Vl=1911346,X3=15054711;function c0(e=13065509){let t=new Mt,n=new Mt,i=[],r=[];t.add(n);let s=l0(t,.36);Ln(n,e,0,1.13,0,.278,.42,.19),Ln(n,e,0,1.39,.06,.26,.134,.204),Ln(n,11630933,0,1.59,-.035,.15,.195,.145),Ln(n,Xs,0,1.61,.007,.16,.183,.151),Ln(n,Vl,0,1.71,0,.178,.149,.169),qs(n,new te(.18,.18,.073,22),2900041,0,1.676,0),Ln(n,9322537,0,1.428,0,.191,.075,.174);for(let l of[-1,1]){let c=new Mt,h=new Mt;c.position.set(.122*l,.88,0),h.position.set(.261*l,1.34,0),n.add(h,c),i.push(c),r.push(h),Ln(c,Vl,0,-.192,0,.122,.299,.133),Ln(c,Vl,0,-.568,0,.094,.263,.103),Ln(c,Xs,0,-.759,0,.104,.128,.122),Ln(c,3745566,0,-.797,-.054,.107,.081,.17),oi(c,1383200,0,-.85,-.045,.19,.038,.275),Ln(h,e,.043*l,-.247,0,.105,.334,.117),Ln(h,Vl,.046*l,-.573,-.012,.071,.121,.081),Ln(n,Xs,.17*l,1.34,0,.05,.118,.205)}oi(n,5065012,0,1.16,.218,.397,.473,.22),Ln(n,7827792,0,1.353,.24,.222,.104,.149),oi(n,7496770,0,1.096,.335,.32,.207,.084);let o=qs(n,new te(.074,.074,.52,16),11049076,0,.938,.239);o.rotation.z=Math.PI/2;for(let l of[-1,1]){oi(n,Xs,l*.115,1.205,.38,.036,.316,.019),oi(n,X3,l*.115,1.226,.393,.05,.042,.014);let c=qs(n,new te(.078,.078,.034,16),Xs,l*.141,.938,.239);c.rotation.z=Math.PI/2}t.stride=(l,c,h={},u=0)=>{a(l,c,h,u),h.light&&!h.swimming&&(r[1].rotation.x=h.light==="torch"?1.5:1.25,r[1].rotation.z=0)};let a=(l,c,h,u)=>{let d=h.swimming,f=h.crouch||0;if(s.visible=!d&&!h.airborne,Number.isFinite(h.sit)){n.position.z=0,n.scale.y=1,n.rotation.set(.1,0,0),n.position.y=-.71+.006*Math.sin(u*1.6),i.forEach((p,x)=>{p.rotation.x=x?1.32:1.46,r[x].rotation.x=.62,r[x].rotation.z=0});return}if(n.scale.y=1-.31*f,n.rotation.x=d?-.78*c:h.airborne?-.15:-.21*f,d){let p=u*4.8;n.position.y=(1-Math.cos(n.rotation.x))*1.54+.03*Math.sin(p),n.rotation.z=.11*Math.cos(p),i.forEach((x,m)=>{let g=p+m*Math.PI;x.rotation.x=.32*Math.sin(g*1.5),r[m].rotation.x=1.5+1.28*Math.sin(g),r[m].rotation.z=(m?1:-1)*(.45+.32*Math.cos(g))});return}if(r.forEach(p=>p.rotation.z=0),h.wing?.up){n.rotation.set(-1.32,0,0),n.position.set(0,.62,.95),i.forEach((p,x)=>{p.rotation.x=-.06+.05*Math.sin(u*1.7+x),r[x].rotation.x=2.35});return}if(n.position.z=0,h.wing){r.forEach(p=>p.rotation.x=2.5),i.forEach((p,x)=>p.rotation.x=c*(x?1:-1)*.51*Math.sin(l)),n.position.y=.042*c*Math.abs(Math.sin(l));return}if(h.airborne){n.position.y=.04,n.rotation.z=0,i[0].rotation.x=.76,i[1].rotation.x=-.32,r[0].rotation.x=-.5,r[1].rotation.x=.96;return}i.forEach((p,x)=>{p.rotation.x=c*(x?1:-1)*.51*Math.sin(l),r[x].rotation.x=-p.rotation.x*.8}),n.position.y=.042*c*Math.abs(Math.sin(l)),n.rotation.z=.021*Math.sin(l*.58)};return t}function h0(){let e=new Mt;l0(e,1.22);let t=13926950,n=16243360;for(let r of[-1,1]){let s=oi(e,t,.63*r,.74,0,.045,2.12,2.86);s.rotation.z=r*.66,s.material.emissive.set(12871194),s1(s.material);for(let o of[-1,1])$u(e,Xs,[r*1.31,-.17,o*1.41],[0,1.65,o*1.41],.035),$u(e,n,[0,1.61,o*1.41],[r*1.68,0,o*1.79],.014)}$u(e,Vl,[0,1.6,-1.6],[0,1.6,1.6],.052);for(let r of[-1,1]){let s=new re;s.setAttribute("position",new Ut([-1.27,-.15,r*1.36,1.27,-.15,r*1.36,0,1.63,r*1.36],3)),s.computeVertexNormals();let o=qs(e,s,r===1?4666409:9785383,0,0,0);o.material.side=Ie}oi(e,16767875,1.39,.21,1.49,.157,.29,.157);let i=new Ms(16751160,2,3);return i.position.set(1.4,.46,1.5),e.add(i),Tl(e,1.39,.3,1.49,1.5),Tl(e,0,.9,0,5),ea(e,0,2.2,0,7),e}var a0=null;function XM(){if(a0)return a0.clone();let e=a0=new Mt;l0(e,.49),oi(e,11233596,0,.274,0,.74,.53,.62);for(let t of[-1,1])oi(e,16044692,.24*t,.278,0,.072,.55,.64);return $u(e,Xs,[.25,0,0],[.25,1.62,0],.018),oi(e,16741947,.46,1.47,0,.42,.24,.02),oi(e,16773327,.465,1.47,0,.135,.038,.024),oi(e,16773327,.465,1.47,0,.038,.135,.024),e.clone()}function qM({box:e,log:t,form:n,line:i,view:r,say:s,hold:o}){let a=!1;function l(){if(a)return i.focus();a=!0,o(),e.classList.add("open"),i.focus(),t.scrollTop=t.scrollHeight}function c(){a&&(a=!1,i.value="",i.blur(),e.classList.remove("open"),t.scrollTop=t.scrollHeight)}n.onsubmit=d=>{d.preventDefault();let f=i.value.trim();f&&s(f),c()},i.addEventListener("keydown",d=>{d.stopPropagation(),d.repeat&&!i.value&&d.key.toLowerCase()==="t"&&d.preventDefault(),d.key==="Escape"&&c()}),i.addEventListener("blur",c);let h=r.ownerDocument;h.addEventListener("pointerlockchange",()=>{h.pointerLockElement!==r&&c()});function u(d,f,p="Human"){let x=h.createElement("p"),m=h.createElement("b");for(m.className=p.toLowerCase(),m.textContent=d+(p==="Agent"?" \xB7 AI":""),x.append(m," "+f),t.append(x);t.children.length>100;)t.firstChild.remove();t.scrollTop=t.scrollHeight,setTimeout(()=>x.classList.add("read"),12e3)}return{open:l,close:c,add:u,get active(){return a}}}var u0=e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.max(Math.abs(e.x),Math.abs(e.z))<1e7?e:null,f0=(e,t)=>typeof e=="string"&&e.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,24)||"Waypoint "+(t+1);function ZM(e){return Array.from({length:3},(t,n)=>{let i=u0(Array.isArray(e)?e[n]:null);return i&&{x:i.x,z:i.z,name:f0(i.name,n)}})}function $M(e){let t=u0(e);return t&&{x:t.x,z:t.z}}function JM(e,t,n,i){let r=e.findIndex(s=>!s);return r>=0&&u0({x:t,z:n})&&(e[r]={x:t,z:n,name:f0(i,r)}),r}var jM=(e,t,n)=>{e[t]&&(e[t].name=f0(n,t))},Ju=e=>e<1e3?Math.round(e)+" m":(e/1e3).toFixed(1)+" km";function YM(e,t){let n=t.x-e.x,i=e.z-t.z,r=Math.hypot(n,i),s=(Math.atan2(n,i)+e.yaw)*(180/Math.PI),o=((s+180)%360+360)%360-180;return{distance:r,off:o,at:Math.max(-1,Math.min(1,o/60)),beyond:Math.abs(o)>60}}function KM(e,t,n){let i=[...t.map((r,s)=>r&&{id:String(s+1),name:r.name,...YM(e,r)}),n&&{id:"\u2620",name:"Where you died",...YM(e,n)}].filter(Boolean);for(let r of i)for(r.row=0;i.some(s=>s!==r&&s.row===r.row&&Math.abs(s.at-r.at)<.24);)r.row++;return i}function QM(e,t,n,i,r=2,s=16){let o=n/2+(t.x-e.x)/r,a=i/2+(t.z-e.z)/r,l=Math.max(s,Math.min(n-s,o)),c=Math.max(s,Math.min(i-s,a));return{x:l,y:c,off:l!==o||c!==a}}var tv=(e,t,n,i,r,s=2)=>({x:e.x+(t-i/2)*s,z:e.z+(n-r/2)*s});var tt=e=>document.getElementById(e),Ee=(e,t)=>tt(e).textContent=t,Mr=(new URLSearchParams(location.search).get("profile")||"").trim().slice(0,24),sv="farwater.1"+(Mr?"."+Mr:""),_r=window.localStorage,ov="farwater.dawn.1",Gl=Number(_r.getItem(ov));(!Number.isSafeInteger(Gl)||Gl<=0)&&(Gl=Math.round(Date.now()-ga({day:5,hour:7.25})),_r.setItem(ov,String(Gl)));var Zn=X0(Gl),$l=JSON.parse(_r.getItem(sv)||"{}"),z={name:$l.name||Mr||"Explorer",x:0,z:0,yaw:0,tent:$l.tent||null,kind:"Human",id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},mr=ZM($l.marks),gr=$M($l.fall),ef=$l.eaten||{},nn=.07,Jl=!1,ev=0,yn=0,d0=0,av=0,ci=!1,la=0;z.thirst=100;z.hunger=100;z.health=100;z.flask=4;z.spray=5;z.sit=null;var Qu=0,ju=4.35;function es(){_r.setItem(sv,JSON.stringify({name:z.name,tent:z.tent,eaten:ef,marks:mr,fall:gr}))}var ye=new Ga,le=new Qe(62,1,.055,2400),ai=le.clone();function Y3(){try{return new iu({antialias:!1,powerPreference:"high-performance"})}catch(e){throw Ee("progress","WebGL 2 required \xB7 Enable hardware acceleration and reload"),e}}var li=Y3();li.domElement.id="view";var g0=new Qn(new F(0,1,0),1e6);li.clippingPlanes=[g0];document.body.prepend(li.domElement);var lv=tt("view"),b0=new ti(800,450),cv=li.getContext(),nv=cv.getExtension("WEBGL_debug_renderer_info"),ua=!nv||/swiftshader|llvmpipe|software/i.test(cv.getParameter(nv.UNMASKED_RENDERER_WEBGL)),S0=innerWidth>750&&!ua,Nt=Zu({},S0);try{Nt=Zu(JSON.parse(_r.getItem(r0)),S0)}catch{}var Js=Nt.high;for(let e in Bl){let t=document.createElement("label"),n=document.createElement("output"),i=document.createElement("input");n.id="vol-"+e+"-value",Object.assign(i,{id:"vol-"+e,type:"range",min:0,max:150,step:5}),t.htmlFor=i.id,t.append(Bl[e]+" ",n),i.oninput=()=>wr({...Nt,sound:{...Nt.sound,[e]:Number(i.value)}}),tt("volumes").append(t,i)}function hv(){for(let e of["fov","sensitivity","resolution"])tt(e).value=Nt[e],tt(e+"Value").textContent=Nt[e]+(e==="fov"?"\xB0":"%");for(let e in Bl)tt("vol-"+e).value=Nt.sound[e],tt("vol-"+e+"-value").textContent=Nt.sound[e]?Nt.sound[e]+"%":"Off";tt("invert").checked=Nt.invert,tt("gentle").checked=Nt.gentle,z.gentle=Nt.gentle,tt("hardy").checked=Nt.hardy,z.hardy=Nt.hardy,tt("quality").textContent="Graphics \xB7 "+(Js?"High":"Light")}function wr(e){let t=Nt.high!==e.high||Nt.resolution!==e.resolution;Nt=e,Js=Nt.high,hv(),t?T0():le.fov!==Nt.fov&&(le.fov=Nt.fov,le.updateProjectionMatrix(),ai.fov=le.fov,ai.updateProjectionMatrix());try{_r.setItem(r0,JSON.stringify(Nt))}catch{Ot("Settings apply for this visit only")}}for(let e of["fov","sensitivity","resolution"])tt(e).oninput=t=>wr({...Nt,[e]:Number(t.target.value)});tt("gentle").onchange=e=>wr({...Nt,gentle:e.target.checked});tt("hardy").onchange=e=>wr({...Nt,hardy:e.target.checked});tt("invert").onchange=e=>wr({...Nt,invert:e.target.checked});tt("forget").onclick=async()=>{let e=await fa.forget(At.builder);Te.close(),Ot(e?"The animals no longer know you":"That did not go through \xB7 Try again",3)};tt("defaults").onclick=()=>wr(Zu({asked:!0},S0));hv();function T0(){let e=innerWidth,t=innerHeight;le.fov=Nt.fov,le.aspect=e/t,le.updateProjectionMatrix(),ai.copy(le),ai.layers.set(0),li.setPixelRatio(OM(e,t,devicePixelRatio,ua,Nt)),li.setSize(e,t),li.getDrawingBufferSize(Kt.size.value),b0.setSize(Math.round(Kt.size.value.x*.58),Math.round(Kt.size.value.y*.58)),Ee("quality","Graphics \xB7 "+(Js?"High":"Light"))}window.onresize=T0;T0();var A0=new gt(new Ye(1200,32,20),vp);A0.frustumCulled=!1;A0.renderOrder=-10;ye.add(A0);var jl=new gt(new In(5200,5200).rotateX(-Math.PI/2),wl);jl.frustumCulled=!1;jl.renderOrder=2;wl.polygonOffset=!0;wl.polygonOffsetFactor=0;wl.polygonOffsetUnits=6;ye.add(jl);Kt.mirror.value=b0.texture;var Xl=new Po(16768938,2.1);Xl.position.copy(Kt.sun.value);var x0=new Ka(16775410,12042206,1.62),y0=new Po(11783935,0);ye.add(x0,Xl,y0);le.layers.enable(1);var E0=hM(ye,ua||innerWidth<750),Ys=c0(),C0=h0();ye.add(Ys,C0);var Ri=!1,ca=1,Hl=new Map,Wl=[],ts,M0,nf="",vr={},Yi=[0,0];function Ot(e,t=4){av=performance.now()+t*1e3,Ee("notice",e)}function R0(e,t){e.visible=!!t,t&&(e.position.set(t.x,Y(t.x,t.z),t.z),e.rotation.y=t.yaw)}function uv(e,t,n=0){z.wing=null,z.afloat&&Pe.act("leave").then(()=>Object.assign(z,{x:e,z:t,sit:null})),Object.assign(z,{x:e,z:t,yaw:n,sit:null}),ac(z,Y(e,t)),Ri=!1,nn=.07,ca=1,E0(e,t,!0),la=0,nf=""}function I0(e=!1){let t=z.tent;e&&Object.assign(z,w1());let n=GM(t);uv(n.x,n.z,n.yaw)}function Z3(e){gr={x:z.x,z:z.z},es();let t=cn.laden;t&&cn.act("drop",z),I0(!0),Ot(e+" \xB7 You woke at "+(z.tent?"your tent":"First Light")+(t?" \xB7 Your pack is where you fell":""),6)}var At=AM(ye,z,Mr,()=>Array.from(ui.values(),e=>e.data),Ot,e=>{if(!ci||!Xe)return;let[t,n]=Vn(e),i=Math.hypot(t-z.x,n-z.z);if(i>45)return;let r=((t-z.x)*Math.cos(z.yaw)-(n-z.z)*Math.sin(z.yaw))/Math.max(1.5,i);Tu(Xe,e.open,{gain:.6*(Nt.sound.all/100)**1.6/(1+(i/4)**2),side:.7*r})},()=>nn,{cost:yu,wood:()=>cn.pack.wood,build:()=>Pe.act("launch"),preview:e=>Pe.preview(e)}),fa=EM(ye,z,Mr,()=>At.walls,()=>Zn.read().hour);yy(ye);var hi=Cy(ye,z,()=>At.walls,()=>Zn.read().hour),da=Ny(ye,z,()=>Zn.read().hour),lf=$y(ye,z,()=>Zn.read().hour),$n=Nx(ye,z,(e,t)=>At.floor(e,t),()=>{let e=jr(At.pieces),t=ga(Zn.read());return{raft:Pe.riding?Pe.riding.id:Gi(z)?"wing:me":null,walls:At.walls,fires:e,nose:{deer:fa.deer(),small:hi.solo?_u(hi.solo):[],ducks:da.flock(),howls:Z0(t,z.x,z.z,12e3).filter(n=>/wol/.test(n.heard)),oogles:Xi.lurking(),wolves:yr.wolves()}}});hi.mind($n.about);$n.carry(e=>{if(!String(e).startsWith("wing:"))return Pe.place(e,"bow");let t=e==="wing:me"||e==="wing:"+z.id?z:ui.get(e.slice(5))?.shown;return t?.wing&&{x:t.x+Math.sin(t.wing.head)*.2,y:t.y+.05,z:t.z+Math.cos(t.wing.head)*.2,yaw:t.wing.head}});var Xi=x1(ye,z,(e,t)=>At.floor(e,t),{world:()=>({time:Zn.read(),pieces:At.pieces,walls:At.walls,busy:Te.open,flames:jr(At.pieces).map(e=>({x:e.x,z:e.z,reach:Qo(di.get(e.id),Date.now())})).filter(e=>e.reach>0)}),caught:vv}),yr=B1(ye,z,{walls:()=>At.walls,time:()=>Zn.read(),safe:()=>!!z.afloat||Gi(z)||Pp(At.pieces,di,z.x,z.z,Date.now())||!!Is(At.pieces,z.x,z.z)}),Kl=mM({storage:_r,key:"farwater.moments.1:"+Mr,loud:()=>.9*Yn(Nt,"music")}),fi=Jy(ye,z,{pieces:()=>At.pieces,box:tt("player"),tube:tt("tube"),label:tt("songLine"),finished:e=>cf({ended:e}),toast:Ot,loud:()=>Yn(Nt,"radio")}),cn=uM(ye,Mr,{stream:E0,near:{floor:(e,t)=>At.floor(e,t),built:(e,t)=>At.pieces.some(n=>Math.hypot(n.x-e,n.z-t)<2.8)||z.tent&&Math.hypot(z.tent.x-e,z.tent.z-t)<2.8},post:async e=>{let t=await fetch("/trail/gather",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,builder:At.builder})});if(!t.ok)throw Error();return t.json()},say:(e,t)=>{t&&e!=="drop"&&Ot(t,2),t&&e==="chop"&&ci&&Xe&&Tu(Xe,!1,{gain:.8*(Nt.sound.all/100)**1.6})}}),Pe=ly(ye,z,{profile:Mr,pieces:()=>At.pieces,pay:e=>cn.pay(e),toast:Ot,post:async e=>{let t=await fetch("/trail/raft",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,...e,builder:At.builder})});if(!t.ok)throw Error();let n=await t.json();return cn.update(n.gathered),n}});window.addEventListener("pagehide",()=>Pe.keep());var fv=kM(ye,Js?85:45),qi=LM(Mr),Zs=null,ql=null,ha=null,tf=null,Zi=null,dv=0,di=new Map,pv=NM(ye),mv=e1(ye),gv="farwater.fires.1";try{for(let[e,t]of JSON.parse(_r.getItem(gv))||[])di.set(e,t)}catch{}function xv(e){if(e){di.clear();for(let[t,n]of e)di.set(t,Date.now()+n)}}R0(C0,z.tent);I0();function yv(){if(z.airborne||z.swimming||z.afloat)return Ot("Stand on dry ground to pitch your tent");let e=VM(z);if(!e)return Ot("Find flat, dry ground clear of trunks");if(!At.fits(e))return Ot("Leave room for the deck");z.tent=e,R0(C0,z.tent),es(),v0(),Ot("Camp saved \xB7 You\u2019ll return here next time")}function rf(){let e=Math.round(z.x/68)+":"+Math.round(z.z/68);if(e!==nf||Date.now()-(rf.time||0)>5e3){rf.time=Date.now(),nf=e,Wl=Sr(z.x,z.z).filter(t=>!ef[t.id]||Date.now()-ef[t.id]>12e4);for(let[t,n]of Hl)Wl.find(i=>i.id===t)||(ye.remove(n),Hl.delete(t));for(let t of Wl)if(!Hl.has(t.id)){let n=XM();n.position.set(t.x,t.y,t.z),ye.add(n),Hl.set(t.id,n)}}ts=null;for(let t of Wl)Math.hypot(t.x-z.x,t.z-z.z)<3&&(ts=t);ha=z.under||z.airborne?null:i0(qi.picked,z.x,z.z,e0,Date.now())[0],Zi=z.under||z.airborne?null:ta(At.pieces,z.x,z.z),(z.afloat||z.wing)&&(ts=ha=null),ql=z.under||z.airborne||z.afloat?null:At.door(),M0=!z.under&&!z.airborne&&HM(z.x,z.z),Zs=z.afloat?null:cn.within(z),tf=z.under||z.airborne?null:Pe.near(),performance.now()>av&&Ee("notice",z.under?"":Gi(z)?`${Math.max(0,Math.round(z.y-At.floor(z.x,z.z)))} m up  \xB7  ${Math.round(z.wing.v*2.237)} mph`:Pe.riding?(Pe.riding.seat?"":"W A S D  \xB7  Paddle   \xB7   ")+"E  \xB7  "+(tC()?"Step ashore":"Over the side"):tf&&!ts?Pe.full(tf)?"The raft is full":"E  \xB7  Climb aboard":Zs?.what==="recover"?"E  \xB7  Pick up your pack":ql?"E  \xB7  "+(ql.open?"Close the door":"Open the door"):ts?"E  \xB7  Eat provisions":ha?"E  \xB7  Eat "+Wu[ha.kind].name:bv()?"E  \xB7  Radio"+(fi.song?" \xB7 "+Wo(fi.song):""):Zi?"E  \xB7  "+(di.get(Zi.id)>Date.now()?"Add wood"+(z.light==="torch"?"":"   \xB7   L  \xB7  Light a torch"):"Light the fire"):M0?"E  \xB7  Drink, and fill your canteen":$n.near()?"E  \xB7  Pet "+($n.near().name||"the dog"):Zs?"E  \xB7  "+({stone:"Pick up a stone",log:"Pick up a log"}[Zs.what]??"Chop this fir"):J3())}var $3=new Map;function J3(){let e=Hx($3,At.pieces,z.x,z.z,performance.now());if(!e)return"";let{text:t,maker:n,made:i}=e;return`\u201C${t}\u201D  \u2014 ${n}, ${new Date(i).toLocaleDateString([],{month:"long",day:"numeric",year:"numeric"})}`}var Mv=0,p0=0;function j3(){if(Date.now()<Mv)return Ot("Click. Click. Nothing",1.2);let e=Date.now(),t=Zi&&Jr(di.get(Zi.id),e)>.13;Ot(Qy(z,z.light==="torch"?t?"torch":"off":t?"torch":"flashlight",At.pieces,di,e),2)}function vv(e){let t=Xi.got(e);if(t==="snatch")z.light=z.lightUntil=null,Mv=Date.now()+4e3,Ot("Something drank your light",3);else if(t){let n=d1(z);El(z,8),Ot(n?"Covered in cooties! Run for the water!":`Cooties! ${z.cooties} of ${na} \xB7 Wash them off in the lake`,4)}}async function K3({id:e}){if(qi.solo){Ot(Ky(di,e,Date.now()),2),_r.setItem(gv,JSON.stringify([...di]));return}try{let t=await fetch("/trail/tend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,builder:At.builder})});if(!t.ok)throw Error();let{result:n,fires:i}=await t.json();xv(i),Ot(n,2)}catch{Ot("Check the room connection and try again",2)}}async function Q3({id:e,kind:t}){let n=t;if(qi.solo)n=CM(qi.picked,z.x,z.z,Date.now(),e)?.kind;else try{let i=await fetch("/trail/pick",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,builder:At.builder,plant:e})});if(!i.ok)throw Error();let{plant:r,picked:s}=await i.json();qi.update(s),n=r}catch{return Ot("Check the room connection and try again",2)}if(!n)return Ot("Someone picked it first",2);z.hunger=Math.min(100,z.hunger+Wu[n].feeds),qi.save(),Ot("You ate "+Wu[n].name,2)}var tC=()=>{let e=Pe.riding&&Pe.place(Pe.riding.id,"middle");return e&&rp(e,At.pieces)};function _v(){if(!(z.under||z.airborne)){if(rf(),Pe.riding)return Pe.act("leave");if(tf&&!ts)return Pe.act("board");Zs?.what==="recover"?cn.act("recover",z):ql?At.useDoor(ql):ts?(z.hunger=100,z.spray=5,ef[ts.id]=Date.now(),es(),nf="",Ot("Provisions collected \xB7 Food, and a full can of bear spray",2)):ha?Q3(ha):bv()?nC():Zi?K3(Zi):M0?(yM(z),Ot("Fresh water \xB7 Your canteen is full",2)):$n.near()?wv():Zs?cn.act(Zs.what,z):Ot("Look for berries, an orange flag or the water\u2019s edge",3)}}tt("thanks").ontoggle=async()=>{if(!(!tt("thanks").open||tt("creditList").children.length))try{let e=await(await fetch("sounds/credits.json")).json();tt("creditList").append(...[...e.map(jy),"Radio: whoever each song is by, through YouTube\u2019s own player","Wind, water, owls and the fire: made in code for Farwater"].map(t=>Object.assign(document.createElement("li"),{textContent:t})))}catch{tt("thanks").open=!1}};async function eC(){let e=$n.near(),t=e&&Math.cos(Math.atan2(z.x-e.x,z.z-e.z)-z.yaw);if(e&&t>.6)return wv("snack");if(hi.solo)return Ot(hi.toss(),3);try{let n=await fetch("/trail/toss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,builder:At.builder})}),{result:i,snacks:r}=await n.json();hi.update(null,r),Ot(i,3)}catch{}}async function wv(e="pet"){let t=$n.hand(e);if(t)return Ot(t,3);try{let n=await fetch("/trail/"+e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,builder:At.builder})});Ot((await n.json()).result,3)}catch{}}function bv(){let e=fi.near();return e!==!1&&!qi.solo&&(!Zi||e<Math.hypot(Zi.x-z.x,Zi.z-z.z))}function sf(e=""){let{song:t,next:n,away:i}=fi;Ee("playing",t?`${Wo(t)}, from ${t.by}${t.words?": \u201C"+t.words+"\u201D":""}`:"The radio is quiet."),Ee("waiting",n.length?"Next: "+n.map(r=>`${Wo(r)} (${r.by})`).join(" \xB7 "):""),Ee("radioNote",e||(t&&!ci?"Your sound is off. Close this and click the speaker at the top right to listen.":"")),Ee("tuneOut",i?"Listen again":"Not for me"),tt("skipSong").hidden=tt("radioOff").hidden=tt("tuneOut").hidden=!t}function nC(){js("radio","Radio by the fire"),sf(),tt("song").focus()}async function cf(e){try{let t=await fetch("/trail/radio",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,builder:At.builder,...e})});if(!t.ok)throw Error();let{result:n,radio:i}=await t.json();return fi.update(i),e.ended||sf(n),n}catch{e.ended||sf("Check the room connection and try again")}}tt("tuneForm").onsubmit=async e=>{e.preventDefault();let t=tt("song").value.trim();if(!t)return;tt("putOn").disabled=!0;let n=await cf({link:t.slice(0,300),words:tt("why").value});tt("putOn").disabled=!1,/^You put on| is (next|number)/.test(n||"")&&(tt("song").value=tt("why").value="",fi.tune(!0),ci||tt("sound").click(),Te.close(),Ot(n,4))};tt("skipSong").onclick=()=>cf({tune:"next"});tt("radioOff").onclick=()=>cf({tune:"off"});tt("tuneOut").onclick=()=>{fi.tune(fi.away),sf()};function Sv(){if(z.afloat)return;if(Number.isFinite(z.sit)){z.sit=null;return}let e=WM(z,At.pieces,At.walls);if(!e)return Ot("Find dry ground to sit");Object.assign(z,{x:e.x,z:e.z,yaw:e.sit,sit:e.sit}),Ot(e.bench?"Settled on the pier \xB7 Move to stand":e.fire?"Settled by the fire \xB7 Move to stand":e.against?"Settled against the fir \xB7 Move to stand":"Seated \xB7 Move to stand",3)}tt("rest").onclick=Sv;function Tv(){Jl=!Jl}tt("camera").onclick=Tv;tt("camp").onclick=yv;tt("act").onclick=_v;async function iC(){if(z.under)return;let e=V1(z);if(!e)return Ot(G1,3);Ot(e,3);let t=yr.spray();try{Zl&&(t=(await(await fetch("/trail/spray",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,builder:At.builder})})).json()).hit)}catch{}t&&Ot("They turn and run! \xB7 "+e,4)}var Yl=!1,pr=0,rC=8;tt("photo").onclick=()=>Yl=!0;tt("sip").onclick=()=>Ot(Zp(z),3);var Te=tt("sheet"),P0=BM(lv,(e,t)=>{let n=le.fov/Nt.fov,[i,r]=FM(e*n,t*n,Nt);z.yaw+=i,nn=wt(nn+r,-1.13,1.18)},e=>Ot(e,2));tt("another").onclick=()=>{let e=tt("newname").value.trim();if(!e)return;let t=new URL(location.href);t.searchParams.set("profile",e),window.open(t,"_blank","noopener")};function js(e,t){Ql.close(),At.close(),P0.release(),Ri=!1,vr={},Yi=[0,0],Te.classList.toggle("adjust",e==="options");for(let n of["social","map","guide","options","radio","pack","choice"])tt(n+"Page").hidden=n!==e;Ee("title",t),Te.open||Te.showModal(),Te.scrollTop=0,e==="options"&&Ee("playSong",Kl.playing?"Stop the music":"Play the music"),e==="pack"&&W1(tt("slots"),H1(cn.pack,z,4,5)),e==="map"&&(of(),af())}tt("help").onclick=tt("guide").onclick=()=>js("guide","Field guide");tt("mapBtn").onclick=()=>js("map","Basin map");tt("people").onclick=()=>js("social","Explorers");tt("close").onclick=()=>Te.close();tt("peaceful").onclick=()=>Te.close();tt("adventure").onclick=()=>{wr({...Nt,asked:!0,gentle:!1}),Te.close()};Te.addEventListener("close",()=>{Nt.asked||wr({...Nt,asked:!0})});tt("back").onclick=()=>{I0(),Te.close()};tt("playSong").onclick=()=>{if(!ci)return Ot("Turn your sound on first, top right",3);if(Yn(Nt,"music")===0)return Ot("Music is turned down to nothing",3);Ee("playSong",Kl.toggle()?"Stop the music":"Play the music")};tt("quality").onclick=()=>wr({...Nt,high:!Js});tt("options").onclick=()=>js("options","Settings");tt("done").onclick=()=>Te.close();var $s=0,iv="",sC=new vt(16768938),oC=new vt(16754024),aC=new vt(16775410),lC=new vt(10009343);function cC(){let e=Zn.read(),{x:t,y:n,z:i,night:r,dusk:s,drift:o,moon:a}=Y0(e,$s);Kt.cloudDrift.value=o,Kt.sun.value.set(t,n,i).normalize(),Kt.night.value=r,Kt.dusk.value=s,Xl.position.copy(Kt.sun.value),Xl.color.copy(sC).lerp(oC,s),Xl.intensity=(2.1-1.15*s)*(1-r),Kt.moon.value.set(a.x,a.y,a.z).normalize(),Kt.moonAge.value=a.age,Kt.moonlight.value=a.light,y0.position.copy(Kt.moon.value),y0.intensity=.52*r*a.light,x0.color.copy(aC).lerp(lC,r),x0.intensity=1.62-(1.18+.37*(1-a.light))*r-.23*s,o1({night:r,dusk:s});let l=W0(e)+[""," \xB7 Evening preview"," \xB7 Morning preview"][$s];return l!==iv&&(Ee("worldTime",l),iv=l),$s+"/"+Math.floor(e.hour*600)}tt("light").onclick=()=>{$s=($s+1)%3,Ee("light",["Evening light","Morning light","Live sky"][$s]),Ot(["Live sky","Evening preview \xB7 Only you","Morning preview \xB7 Only you"][$s],3),Te.close()};var Xe,Av,Ev,m0={},Ku=0;tt("sound").onclick=()=>{Xe||(Xe=new AudioContext,pv.listen(Xe,()=>Yn(Nt,"hearth")),hi.listen(Xe,()=>Yn(Nt,"animals")),da.listen(Xe,()=>Yn(Nt,"animals")),Xi.listen(Xe,()=>Yn(Nt,"animals")),yr.listen(Xe,()=>Yn(Nt,"animals")),$n.listen(Xe,()=>Yn(Nt,"animals")),Av=fm(Xe,e=>Yn(Nt,e)),Ev=xy(Xe),pa.listen(Xe),Kl.listen(Xe)),ci=!ci,ci?Xe.resume().then(Kl.welcome):Xe.suspend(),tt("audioIcon").setAttribute("d","M3 9H7L13 4V20L7 15H3Z"+(ci?"M17 8Q21 12 17 16M20 5Q26 12 20 19":"M17 9L22 14M17 14L22 9"))};window.addEventListener("keydown",e=>{if(Te.open&&!tt("packPage").hidden&&e.key.toLowerCase()==="i")return Te.close();if(Te.open||e.metaKey||e.altKey||e.ctrlKey&&e.key!=="Control")return;let t=e.key.toLowerCase();if(t===" "&&(e.preventDefault(),e.repeat||(Ri=!0)),t==="h"&&(tt("ui").hidden=!tt("ui").hidden),t==="escape"&&(tt("ui").hidden=!1),!e.repeat){if(P0.key(t),At.keyDown(t)){e.preventDefault();return}if(t==="k"&&Tv(),t==="v"&&pa.press(),t==="t"||t==="enter"){e.preventDefault(),Ql.open();return}t==="p"&&yv(),t==="x"&&Sv(),t==="e"&&_v(),t==="j"&&(Yl=!0),t==="r"&&iC(),t==="f"&&Ot(Zp(z),3),t==="g"&&eC(),t==="l"&&j3(),t==="u"&&Ot(uy(z),4),t==="m"&&tt("mapBtn").click(),t==="i"&&js("pack","What you carry"),t==="o"&&tt("options").click(),t==="?"&&tt("help").click()}vr[t]=!0});window.addEventListener("beforeunload",e=>{vr.control&&(e.preventDefault(),e.returnValue="")});window.onkeyup=e=>{delete vr[e.key.toLowerCase()],e.key.toLowerCase()==="v"&&pa.release()};window.onblur=()=>{pa.release(),P0.release(),Ri=!1,vr={},Yi=[0,0]};for(let[e,t]of[["lift"," "],["dive","c"]]){let n=tt(e);n.onpointerdown=i=>{i.preventDefault(),n.setPointerCapture(i.pointerId),vr[t]=!0,t===" "&&(Ri=!0)},n.onlostpointercapture=()=>delete vr[t],n.oncontextmenu=i=>i.preventDefault()}var xr=tt("pad");xr.onpointerdown=e=>{xr.setPointerCapture(e.pointerId),xr.onpointermove(e)};xr.onpointermove=e=>{if(!xr.hasPointerCapture(e.pointerId))return;let t=xr.getBoundingClientRect(),n=e.clientX-t.left-51,i=e.clientY-t.top-51,r=Math.max(35,Math.hypot(n,i));Yi=[n/r,-i/r],xr.firstChild.style.transform="translate("+35*Yi[0]+"px,"+-35*Yi[1]+"px)"};xr.onlostpointercapture=()=>{Yi=[0,0],xr.firstChild.style.transform=""};for(let[e,t,n,i]of br){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{uv(t,n,i),Te.close(),Ot(e,2)},tt("places").append(r)}function of(){let e=tt("atlas").getContext("2d"),t=z.x/2,n=z.z/2,i=e.createImageData(520,420);for(let o=0;o<420;o++)for(let a=0;a<520;a++){let l=(a-260+t)*2,c=(o-210+n)*2,h=Y(l,c),u=wt((Y(l+3,c)-h)*.11+.9,.58,1.26),d=h<=0?[55,121,144]:h>152?[226,232,221]:h>74?[159,147,126]:Ge(l*.008+31,c*.008)>.54?[76,110,75]:[155,162,98];h>0&&h%20<1.1&&(u*=.8);let f=(o*520+a)*4;for(let p=0;p<3;p++)i.data[f+p]=d[p]*u;i.data[f+3]=255}e.putImageData(i,0,0),e.shadowColor="black",e.shadowBlur=4,e.font="bold 14px system-ui";function r(o,a,l,c="#fff"){e.fillStyle=c,e.fillText(l,o/2-t+255,a/2-n+215)}for(let[o,a,l]of br)o==="Loch Sentinel"?r(-400,190,o):r(a+15,l-25,o);for(let o of Wl)r(o.x,o.z,"\u25C6","#ff9a38");for(let{data:o}of ui.values())r(o.x,o.z,o.name,"#abfbff");e.font="22px sans-serif";for(let o of At.pieces)o.kind==="deck"&&r(o.x,o.z,"\u25AA","#acedda");z.tent&&r(z.tent.x,z.tent.z,"\u25B2","#ffda72");let s=(o,a,l)=>{let c=QM(z,o,520,420);e.textAlign="center",e.fillStyle=l,e.font="bold 20px system-ui",e.fillText(a,c.x,c.y+7),e.font="bold 13px system-ui",o.name&&e.fillText(o.name,Math.max(60,Math.min(460,c.x)),c.y>380?c.y-14:c.y+24),e.textAlign="left",e.font="22px sans-serif"};mr.forEach((o,a)=>o&&s(o,"\u2460\u2461\u2462"[a],"#ffe27a")),gr&&s(gr,"\u2620","#fff"),r(z.x,z.z,"\u25CF"),e.fillStyle="white",e.fillText("\u2191 N",15,31)}var hC=(e,t,n)=>{for(;e.children.length<t;)e.append(n());for(;e.children.length>t;)e.lastChild.remove();return[...e.children]};function af(){let e=tt("marks");e.replaceChildren(),mr.forEach((n,i)=>{if(!n)return;let r=document.createElement("div"),s=document.createElement("input"),o=document.createElement("button");s.value=n.name,s.maxLength=24,s.setAttribute("aria-label","Name of waypoint "+(i+1)),s.onchange=()=>{jM(mr,i,s.value),es(),of(),af()},o.textContent="Remove",o.onclick=()=>{mr[i]=null,es(),of(),af()},r.append("\u2460\u2461\u2462"[i]+" ",s," "+Ju(Math.hypot(n.x-z.x,n.z-z.z))+" ",o),e.append(r)});let t=mr.filter(n=>!n).length;Ee("markHint",t?"Click the map to save a place. "+t+" of 3 left.":"All three are in use. Remove one to save another."),tt("markHere").disabled=!t}function Cv(e,t){JM(mr,e,t)<0||(es(),of(),af())}tt("atlas").onclick=e=>{let t=tt("atlas").getBoundingClientRect(),n=tv(z,(e.clientX-t.left)*520/t.width,(e.clientY-t.top)*420/t.height,520,420);Cv(n.x,n.z)};tt("markHere").onclick=()=>Cv(z.x,z.z);function uC(){let e=KM(z,mr,gr),t=hC(tt("pointers"),e.length,()=>document.createElement("span"));e.forEach((n,i)=>{let r=t[i];r.style.left=50+n.at*46+"%",r.style.top=n.row*40+"px",r.className=(n.id==="\u2620"?"skull":"")+(n.beyond?" beyond":"");let s=(n.beyond&&n.off<0?"\u2039 ":"")+(n.id==="\u2620"?"\u2620":"\u2460\u2461\u2462"[n.id-1])+(n.beyond&&n.off>0?" \u203A":"");r.firstChild||r.append(document.createElement("b"),document.createElement("i"));let[o,a]=r.children;o.textContent!==s&&(o.textContent=s),a.textContent!==Ju(n.distance)&&(a.textContent=Ju(n.distance)),r.title=n.name})}function v0(){gr&&Math.hypot(gr.x-z.x,gr.z-z.z)<4&&(gr=null,es(),Ot("This is where you died",3));let{x:e,z:t,yaw:n}=z,i=Y(e,t),r=(Math.round(-n*180/Math.PI)%360+360)%360,s=br.slice().sort((a,l)=>Math.hypot(e-a[1],t-a[2])-Math.hypot(e-l[1],t-l[2]))[0];Ee("region",nc(e,t)?"Loch Sentinel":Math.hypot(e-s[1],t-s[2])>300?"Backcountry":s[0]),Ee("bio",df(e,t)+"  \xB7  "+Math.round(1840+Math.max(i,0)).toLocaleString()+" m"),Ee("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(r/45)%8]+"   "+String(r).padStart(3,"0")+"\xB0"),Ee("status",(cn.laden?"Wood "+cn.pack.wood+"   Stone "+cn.pack.stone+`
`:"")+(z.tent?"\u25B3  Camp   "+Math.round(Math.hypot(z.tent.x-e,z.tent.z-t))+" m":"No camp yet")),tt("health").value=z.health,tt("water").value=z.thirst;let o="\u25CF".repeat(z.flask)+"\u25CB".repeat(4-z.flask);tt("flask").textContent!==o&&Ee("flask",o),tt("food").value=z.hunger,tt("warm").hidden=!(z.warmth<99),tt("warmth").value=z.warmth,tt("frost").style.opacity=Math.max(0,Math.min(1,(35-z.warmth)/35)),rf()}var Rv=lu(),ui=new Map,z0=new BroadcastChannel("farwater1"),Zl=!1,rv=new Set;function Iv(e){if(e.id===z.id)return;let t=ui.get(e.id);if(!t){let s=c0(e.kind==="Agent"?2125682:5527962),o=h0(),a=document.createElement("span");a.append(document.createElement("b"),document.createElement("q")),tt("labels").append(a),ye.add(s,o),t={avatar:s,s:o,tag:a,clock:e.moved===void 0?lu():Rv,track:au(32,e.kind==="Agent"?5.6:32),walked:0},ui.set(e.id,t),s.position.set(e.x,0,e.z)}t.data=e;let n=e.moved??performance.now();e.moved===void 0&&t.clock.hear(n,performance.now()),t.track.push(n,e),t.at=performance.now();let[i,r]=t.tag.children;i.textContent=e.name+(e.kind==="Agent"?" \xB7 AI":"")+(e.resting?e.following?" \xB7 lost in thought":" \xB7 resting":""),r.textContent&&performance.now()>t.quiet&&(r.textContent=""),R0(t.s,e.tent),e.say&&Date.now()-e.say.when<15e3&&!rv.has(e.say.id)&&(rv.add(e.say.id),Ql.add(e.name,e.say.text,e.kind),r.textContent=e.say.text,e.say.voiced&&pa.heard({id:e.id,at:()=>t.data},e.say.id),t.quiet=performance.now()+9e3)}z0.onmessage=e=>Iv(e.data);tt("nickname").value=z.name;tt("nickname").onchange=()=>{z.name=tt("nickname").value.trim()||"Explorer",es()};var Ql=qM({box:tt("talk"),log:tt("log"),form:tt("chat"),line:tt("line"),view:lv,hold(){tt("ui").hidden=!1,Ri=!1,vr={},Yi=[0,0]},say:Pv});tt("speak").onclick=()=>Ql.open();var pa=pm({say:Pv,toast:Ot,mark:e=>Ee("mic",e),loud:()=>Yn(Nt,"voices")});function Pv(e){z.say={text:e,when:Date.now(),id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")},Ql.add(z.name,e,"self"),z0.postMessage(z)}async function zv(){try{let e=performance.now(),t=await fetch("/trail/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...z,helm:Pe.helm,builder:At.builder,revision:At.revision,gathered:cn.revision})});if(!t.ok)throw Error();let{players:n,site:i,picked:r,fires:s,gathered:o,wildlife:a,dogs:l,moved:c,small:h,snacks:u,ducks:d,fish:f,oogles:p,caught:x,beasts:m,bites:g,radio:M,rafts:v,elapsedMs:y}=await t.json();Zn.sample(y,e),Rv.hear(c,performance.now()),n.forEach(Iv),At.update(i),fa.update(a,c),$n.update(l,c),Pe.update(v,c),hi.update(h,u,c),da.update(d,c),lf.update(f,c),Xi.update(p,c),yr.update(m,g,c),vv(x),qi.update(r),cn.update(o),xv(s),fi.update(M),Zl=!0}catch{Zl=!1}setTimeout(zv,Zl?260:4500)}async function fC(){let e=await O0(location.protocol,Zn);At.start(e),fa.start(e),hi.start(e),da.start(e),$n.start(e),Pe.start(e),lf.start(e),yr.start(e),Xi.start(e),qi.start(e),cn.start(e),e&&zv()}fC();setInterval(()=>{z0.postMessage(z);for(let[t,n]of ui)performance.now()-n.at>5500&&(ye.remove(n.s,n.avatar),vu(ye,n,null),n.tag.remove(),ui.delete(t));let e=[...ui.values()].map(t=>t.data.name+" ("+t.data.kind+")");Ee("count",e.length+1),Ee("roster",[z.name+" (you)",...e].join(" \xB7 ")),Ee("mode",Zl?"Connected to the shared trail host":"Local trail \xB7 Open another tab here to meet. Separate devices need the shared host.")},220);function dC(e){let{air:t,airborne:n}=e;n||ac(e,At.floor(e.x,e.z)),e.air=t}function pC(e){let t=U=>vr[U]?1:0;z.yaw+=(t("arrowleft")-t("arrowright"))*e*1.55;let n=t("w")-t("s")+t("arrowup")-t("arrowdown")+Yi[1],i=t("d")-t("a")+Yi[0],r=Math.hypot(n,i),s=Pe.ride(e,Te.open?{}:{f:wt(n,-1,1),a:wt(i,-1,1)});s!==null&&(r=0,Ri=!1),z.wing&&(z.swimming||z.afloat||Number.isFinite(z.sit))&&(z.wing=null);let o=Gi(z);o&&(r=0,Ri=!1);let a=Math.sin(z.yaw),l=Math.cos(z.yaw),c=s??At.floor(z.x,z.z),h=0,u=0,d=s===null&&(t("c")||t("control"));if((r>.01||Ri)&&!Te.open&&(z.sit=null),r>.01&&!Te.open){let U=(i*l-n*a)/r,L=(-i*a-n*l)/r,B=Y(z.x+U,z.z+L)-c,X=e*(c<-.75?3.9:d?1.85:t("shift")||Math.hypot(...Yi)>.94?9:4.2)*Math.min(1,r)/Math.hypot(1,z.swimming||z.airborne?0:B),{distance:G}=Tn(z,X*U,X*L,At.walls,At.onDeck);u=X,h=X>0?Math.min(1,r)*G/X:0,ev+=G*2.56,c=At.floor(z.x,z.z)}if(!Te.open){let U=z.wing?.head;if(o){let L=dy(z,{nose:wt(n,-1,1),lean:wt(i,-1,1)},e,At.floor,(B,X,G)=>{if(B.y-Y(X,G)>9)return!1;let j={x:B.x,z:B.z,airborne:!0};return Tn(j,X-B.x,G-B.z,At.walls,At.onDeck).blocked});L?(Ot(L.says,4),El(z,L.pain,"You flew into the ground"),dC(z)):z.yaw+=z.wing.head-U,z.air=Math.min(no,z.air+e*8),s0(z,e,0)}else fy(z,c,h*u/Math.max(e,.001))?Ot("You\u2019re flying! \xB7 W dive \xB7 S slow \xB7 A D lean \xB7 U let go",5):em(z,c,e,{jump:Ri,up:t(" "),down:d,crouch:d});if(Ri=!1,o||s0(z,e,h),z.landed){let L=v1(z.landed);L&&Ot("That was a long way down",3),El(z,L),z.landed=0}}Pe.draw(e,yn),At.draw(),uC();for(let U of cn.draw()){let L=Math.hypot(U.x-z.x,U.z-z.z);if(ci&&Xe&&L<160)for(let B of[0,90,210])setTimeout(()=>Tu(Xe,!1,{gain:1.6*(Nt.sound.all/100)**1.6/(1+(L/14)**2)}),B)}At.turn(e),fa.draw(e,yn),hi.draw(e,yn),da.draw(e,yn,hi.others),lf.draw(e,yn,$n.about()),$n.draw(e,yn),Xi.draw(e,yn,nn),yr.draw(e,yn);let f=yr.bitten();f&&!Te.open&&(El(z,f,"Wolves got you"),Ot("A wolf bit you! \xB7 Fire, a roof, water, or R for your spray",3)),fv.draw(z.x,z.z,qi.picked,Date.now());let p=t1(z,Date.now());p&&Ot(p,3);let{says:x,died:m}=b1(z,e,{ground:Y(z.x,z.z),wet:!z.afloat&&(z.swimming||At.floor(z.x,z.z)<-.35),night:rc(Zn.read().hour).night,fire:Pp(At.pieces,di,z.x,z.z,Date.now()),roof:Is(At.pieces,z.x,z.z),thieves:Xi.list},Te.open);for(let[U,L]of x)Ot(U,L);z.cooties!==p0&&(p0=z.cooties,tt("goo").style.opacity=(p0||0)*.2),m&&Z3(m),tt("pain").style.opacity=Math.max(z.sore>7.4?.7:0,Math.min(1,(40-z.health)/40)),z.look=nn;let g=[{id:"me",x:z.x,y:z.y,z:z.z,yaw:z.yaw,sit:z.sit,crouch:z.crouch,look:nn,light:z.light,lightUntil:z.lightUntil},...[...ui].map(([U,L])=>({id:U,x:L.avatar.position.x,y:L.avatar.position.y,z:L.avatar.position.z,yaw:L.avatar.rotation.y,sit:null,crouch:L.data.crouch,look:L.data.look,light:L.data.light}))];dv=pv.draw(At.pieces,di,z,Date.now(),yn,g),mv.draw(g,z,Xi.hunger(),yn),Av?.draw(z,Zn.read()),fi.draw(e,yn,ci),Kl.draw(z,Zn.read(),yn,{hush:yr.hunting||Xi.list.length>0||!!fi.song,away:Te.open||z.under}),pa.draw(z);let M=E0(z.x,z.z),v=Math.max(0,-z.y-Li),y=tt("airPanel");if(y.hidden=!(z.swimming||z.air<no),!y.hidden){tt("oxygen").value=z.air;let U=z.air<9&&z.under;y.classList.toggle("urgent",U);let L=z.under?(U?"Low air \xB7 ":"")+"Air "+Math.ceil(z.air)+" s \xB7 "+v.toFixed(1)+" m \xB7 Hold Space / Rise":z.air<no?"Breathing \xB7 "+Math.ceil(z.air)+" s":"Swimming \xB7 C to dive \xB7 Space to rise";tt("airText").textContent!==L&&Ee("airText",L)}tt("lift").textContent!==(z.swimming?"Rise":"Jump")&&(Ee("lift",z.swimming?"Rise":"Jump"),Ee("dive",z.swimming?"Dive":"Duck")),Kt.under.value=z.under?1:0;let T=z.y;Ys.position.set(z.x,T,z.z);let S=Number.isFinite(z.sit);Ys.rotation.y=S?z.sit:Gi(z)?z.wing.head:z.yaw,Ku+=((Gi(z)?z.wing.bank:0)-Ku)*(1-Math.exp(-e*6)),vu(ye,m0,z.wing,z),Ys.rotation.order="YXZ",Ys.rotation.z=-Ku,m0.sail&&(m0.sail.visible=!(Jl&&!Gi(z))),Ev?.(Gi(z)?z.wing.v:z.airborne?Math.min(24,Math.abs(z.vy||0)):0,ci?Yn(Nt,"wind"):0),Qu+=((S?.72:0)-Qu)*(1-Math.exp(-e*5)),Ys.stride(ev,h,z,yn);let b=t("z")&&!Te.open&&!z.under;pr+=((b?1:0)-pr)*(1-Math.exp(-e*11)),pr<.004&&(pr=0);let C=Nt.fov*(rC/Nt.fov)**pr;Math.abs(le.fov-C)>.01&&(le.fov=ai.fov=C,le.updateProjectionMatrix(),ai.updateProjectionMatrix()),tt("glasses").style.opacity=pr,tt("ui").style.opacity=pr?1-pr:"";let w=Jl||pr>.03||z.under||Is(At.pieces,z.x,z.z);ju+=((z.wing?8.5:4.35)-ju)*(1-Math.exp(-e*3));let _=ju*Math.cos(nn),A=w||Gi(z)&&z.y-Y(z.x,z.z)>9?1:dx(z.x,z.z,_*a,_*l,At.walls);ca=Math.min(A,ca+(1-ca)*(1-Math.exp(-e*7)));let R=w?0:ju*ca,P=1-ve(.65,2.6,R);if(Ys.visible=!w&&R>.85,T-=Math.max(z.crouch*.54,Qu),le.position.set(z.x+R*a*Math.cos(nn),z.under?Math.min(-.07,T+Li):Math.max(.09,T+(w?Li:2.08)-R*Math.sin(nn)),z.z+R*l*Math.cos(nn)),!w){for(let L=1;L<=9;L++){let B=R*L/9,X=z.x+B*a*Math.cos(nn),G=z.z+B*l*Math.cos(nn);if(Y(X,G)+.42-(T+2.08-B*Math.sin(nn))>.36&&L>2){le.position.x=X,le.position.z=G;break}}let U=Math.hypot(le.position.x-z.x,le.position.z-z.z);le.position.y=Math.max(.44,At.floor(le.position.x,le.position.z)+.44,T+2.08-P*(2.08-Li)-U*Math.tan(nn))}le.rotation.order="YXZ";let N=Math.hypot(le.position.x-z.x,le.position.z-z.z),D=w?nn:Math.atan2(T+1.25-le.position.y,N)+Math.atan2(.83,R);w||(D-=.15*(1-ve(2.8,3.4,N)),D+=(nn-D)*P),le.rotation.set(D,z.yaw,-Ku*.4),le.updateMatrixWorld();for(let U of ui.values()){let{avatar:L,tag:B}=U,X=U.track.read(U.clock.then(performance.now())),G=1-Math.exp(-e*14),j=Pe.seatOf(U.data.id),it=j&&Pe.place(j.id,j.seat);it&&Object.assign(X,it,{sit:it.yaw,pace:0}),U.shown=X,L.position.x=X.x,L.position.z=X.z;let ft=Y(L.position.x,L.position.z),Gt=Number.isFinite(U.data.y)?Math.max(ft,X.y):Math.max(-1.31,ft);L.position.y+=(Gt-L.position.y)*G;let zt=Number.isFinite(X.sit)?X.sit:X.wing?.up?X.wing.head:X.yaw;L.rotation.y+=Math.atan2(Math.sin(zt-L.rotation.y),Math.cos(zt-L.rotation.y))*G,U.walked+=X.pace*e*2.56,L.stride(U.walked,Math.min(1,X.pace/2.2),{...X,light:U.data.light},yn),L.rotation.order="YXZ",L.rotation.z=X.wing?.up?-X.wing.bank:0,vu(ye,U,it?null:X.wing,{x:X.x,y:L.position.y,z:X.z,yaw:X.yaw});let J=L.position.clone();J.y+=2.13,J.project(le),B.hidden=Math.abs(J.z)>1||L.position.distanceTo(le.position)>80,B.style.left=(J.x+1)*50+"%",B.style.top=(1-J.y)*50+"%"}return M}function Ci(e){let t=d0?Math.min(.1,(e-d0)*.001):0;d0=e,yn+=t,Kt.time.value=yn;let n=pC(t),i=[z.x,z.z,z.yaw,Math.round(ca*1e3),z.y,Math.round(z.crouch*100),Math.round(Qu*50),n,nn,Jl,z.tent?.x,z.tent?.z,cC(),innerWidth,innerHeight,Js,Nt.resolution,le.fov,ui.size,Hl.size,At.stamp,fa.stamp,hi.stamp,da.stamp,lf.stamp,$n.stamp,Pe.stamp,fi.stamp,fv.stamp,mv.stamp,Xi.stamp,yr.stamp,cn.stamp,dv].join("|");if(ua&&!Yl&&i===Ci.sig&&la>=1&&(!ui.size||e-Ci.at<460)){e-(Ci.lastHud||0)>300&&(v0(),Ci.lastHud=e),requestAnimationFrame(Ci);return}if(Ci.at=e,Ci.sig=i,(la%6===0||ua)&&v0(),!z.under&&(Js||ua||Te.open||la%2===0||Math.abs(z.yaw-(Ci.lastYaw||0))>.05)){Ci.lastYaw=z.yaw;let r=le.getWorldDirection(new F);r.y*=-1,ai.position.copy(le.position),ai.position.y*=-1,ai.up.set(0,-1,0),ai.lookAt(r.add(ai.position)),jl.visible=!1,li.setRenderTarget(b0),g0.constant=0,li.render(ye,ai),g0.constant=1e6,li.setRenderTarget(null),jl.visible=!0}if(li.render(ye,le),Yl){Yl=!1;let[r]=mr.filter(s=>s&&Math.hypot(s.x-z.x,s.z-z.z)<60);xM(li.domElement,gM(r?.name??tt("region").textContent,z),s=>{Ot(s?"Photo saved to your Downloads":"That photo didn\u2019t come out",3),tt("flash").classList.remove("on"),tt("flash").offsetWidth,s&&tt("flash").classList.add("on")})}la++,la===1&&(tt("load").style.display="none",Nt.asked||js("choice","How would you like to explore?")),requestAnimationFrame(Ci)}requestAnimationFrame(Ci);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
